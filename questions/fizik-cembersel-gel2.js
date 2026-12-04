// FİZİK · Düzgün çembersel hareket — kalıp çeşitlendirme 2 (Maarif 2026, 11. sınıf, FİZ.11.1.9–11.1.10):
//   aynı ipe sıralı bağlı iki cisimde iç ipin gerilmesi (çok adımlı, zor), masa deliğinden geçen ipe asılı
//   cisimle dengelenen çembersel hareket (şekilli), Dünya'nın dönmesinde ekvator ve enlemdeki noktalar (yargı),
//   pist yarıçapı ve periyot değişince açısal hız / sürat / ivme (artar–azalır), dönen uzay istasyonunda yapay
//   ağırlık (yazılı, zor).
// grade: 12 → eski programdaki sınıf (repodaki diğer cembersel şablonlarıyla aynı); Maarif sınıfı _mufredat.js'te 11.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).  g = 10 m/s², π = 3.
// Çeldiriciler d1…d5 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Yargı sorusunda hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "cembersel", grade: 12, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // Masa–delik düzeneği şekli: masadaki cisim (on) ve asılı cisim (hang) kurguya göre değişir.
  const masaFig = (o) => (v, f) => {
    const s = f.svg(340, 220), hx = 170, hy = 70, ex = hx + 85;
    const on = o.on === "puck" ? f.nesne("puck", ex - 12, hy - 11, 24, 14, "") + f.text(ex + 14, hy - 14, o.onEt || "m", { a: "start", halo: true })
      : o.on === "stone" ? f.nesne("stone", ex - 13, hy - 11, 26, 16, "") + f.text(ex + 16, hy - 14, o.onEt || "m", { a: "start", halo: true })
      : f.circle(ex, hy, 7) + f.text(ex + 11, hy - 12, o.onEt || "m", { a: "start", halo: true });
    const hang = o.hang === "weight" ? f.line(hx, 88, hx, 150) + f.nesne("weight", hx - 14, 150, 28, 40, "M")
      : o.hang === "bucket" ? f.line(hx, 88, hx, 150) + f.nesne("bucket", hx - 16, 150, 32, 38, "M")
      : o.hang === "basket" ? f.line(hx, 88, hx, 148) + f.nesne("basket", hx - 17, 148, 34, 38, "M")
      : f.line(hx, 88, hx, 160) + f.rect(hx - 16, 160, 32, 28) + f.text(hx, 174, "M");
    s.add(f.poly([[40, 88], [290, 88], [320, 52], [70, 52]]),
      f.line(48, 88, 48, 205), f.line(282, 88, 282, 205), f.line(312, 58, 312, 170, "thin"),
      f.path(`M${hx - 85},${hy} A85,12 0 1 0 ${hx + 85},${hy} A85,12 0 1 0 ${hx - 85},${hy}`, "dash"),
      f.line(hx, hy, ex, hy), f.circle(hx, hy, 2.5, "dot"), on, f.text(hx + 48, hy + 14, "r = " + f.$("r") + " m", { cls: "mut", halo: true }),
      f.arrow(hx - 10, hy + 12, hx + 18, hy + 12, "acc", 8), hang);
    return s;
  };

  // ---------- 1) Aynı ipe sıralı bağlı iki cisim: iç ipin gerilmesi (çok adımlı, zor) ----------
  // Aynı ω. Dış cisim L: F_KL = m_L·ω²·r_L. İç cisim K: F_OK − F_KL = m_K·ω²·r_K → F_OK = ω²·(m_K·r_K + m_L·r_L).
  add({
    id: "fiz11-cembersel-iki-cisim-ic-ip", level: 3,
    vars: {
      m1: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 1] },
      m2: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 1] },
      r1: { values: [0.2, 0.3, 0.4, 0.5] },
      dr: { values: [0.1, 0.2, 0.3, 0.4, 0.5] },
      r2: "r1 + dr",
      Tp: { values: [0.5, 0.6, 1, 1.2, 1.5, 2, 3] },
      w: "6 / Tp",
      F: "w * w * (m1 * r1 + m2 * r2)",
      d1: "w * w * m2 * r2",             // dış ipin gerilmesi (iç cismin payı unutuldu)
      d2: "w * w * (m1 + m2) * r2",      // iki cismi de dış yarıçapta sanmak
      d3: "w * (m1 * r1 + m2 * r2)",     // ω'nın karesini almamak
      d4: "w * w * m1 * r1",             // yalnız iç cismin merkezcil kuvveti
      d5: "w * w * (m1 + m2) * r1",      // iki cismi de iç yarıçapta sanmak
    },
    where: [isInt("F", 1), "F <= 200", "F >= 1", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Sürtünmesiz yatay bir masanın üzerindeki O çivisine hafif ve esnemeyen bir ip bağlanmıştır. İpin O'dan {r1} m uzaktaki noktasına {m1} kg kütleli K cismi, O'dan {r2} m uzaktaki ucuna {m2} kg kütleli L cismi bağlıdır. Cisimler ve ip, şekildeki gibi O çevresinde aynı doğru üzerinde kalarak yatay düzlemde düzgün çembersel hareket yapıyor ve bir turu {Tp} s'de tamamlıyor. Buna göre ipin O ile K arasındaki parçasındaki gerilme kuvveti kaç N'dir? (π = 3)",
      "A light, inextensible string is tied to a peg O on a frictionless horizontal table. Object K of mass {m1} kg is fixed to the string {r1} m from O, and object L of mass {m2} kg to its end, {r2} m from O. The objects and the string turn uniformly about O in the horizontal plane, staying on one straight line as shown, and complete one revolution in {Tp} s. What is the tension, in N, in the part of the string between O and K? (π = 3)",
      "An einem Stift O auf einem reibungsfreien waagerechten Tisch ist ein leichter, undehnbarer Faden befestigt. Im Abstand {r1} m von O ist der Körper K der Masse {m1} kg am Faden befestigt, am Fadenende im Abstand {r2} m von O der Körper L der Masse {m2} kg. Körper und Faden drehen sich wie abgebildet auf einer Geraden bleibend gleichförmig um O in der waagerechten Ebene und brauchen für einen Umlauf {Tp} s. Wie groß ist die Fadenkraft in N im Fadenstück zwischen O und K? (π = 3)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 230);
      const cx = 170, cy = 115, sc = 100 / v.r2;
      const x1 = cx + v.r1 * sc, x2 = cx + v.r2 * sc;
      s.add(
        f.circle(cx, cy, v.r1 * sc, "ghost"), f.circle(cx, cy, v.r2 * sc, "ghost"),
        f.line(cx, cy, x2, cy),
        f.dot(cx, cy, 3.5), f.text(cx - 10, cy + 14, "O", { cls: "b" }),
        f.circle(x1, cy, 6), f.text(x1 - 4, cy + 18, "K", { cls: "b" }),
        f.circle(x2, cy, 7), f.text(x2 + 8, cy + 16, "L", { cls: "b", a: "start" }),
        f.arrow(x2, cy - 9, x2, cy - 38, "acc", 8),
        f.text(cx, 222, f.t({ tr: "(üstten görünüş)", en: "(top view)", de: "(Draufsicht)" }), { cls: "mut" }),
      );
      return s;
    },
  });

  // ---------- 2) Masa deliğinden geçen ip: asılı cisim dengede (şekilli) ----------
  // Asılı M dengede → ip gerilmesi = M·g; bu kuvvet masadaki m için merkezcil kuvvettir: M·g = m·v²/r → v = √(M·g·r / m).
  add({
    id: "fiz11-cembersel-masa-delik-asili-cisim", level: 2,
    vars: {
      m: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1] },
      M: { values: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 1.6, 2] },
      r: { values: [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.25, 1.5, 1.6, 2] },
      v: "sqrt(M * 10 * r / m)",
      d1: "sqrt(10 * r)",                     // kütleleri yok saymak (v² = g·r)
      d2: "sqrt(m * 10 * r / M)",             // kütleleri ters yazmak
      d3: "M * 10 * r / m",                   // karekök almamak
      d4: "sqrt((M + m) * 10 * r / m)",       // masadaki cismin ağırlığını da merkezcil kuvvete katmak
      d5: "sqrt(M * 10 * r / (M + m))",       // iki cismin birlikte ivmelendiğini sanmak
    },
    where: [isInt("v", 1), "v <= 12", "m != M", ...distinct(["v", "d1", "d2", "d3", "d4"], 1)],
    answer: "v", decimals: 1, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Sürtünmesiz yatay bir masanın ortasındaki küçük bir delikten hafif bir ip geçirilmiştir. İpin masanın üstündeki ucuna {m} kg kütleli küçük bir cisim, alttaki ucuna {M} kg kütleli bir cisim bağlıdır. Masadaki cisim, deliğin çevresinde {r} m yarıçaplı bir çember üzerinde düzgün çembersel hareket yaparken asılı cisim şekildeki gibi hareketsiz kalıyor. Buna göre masadaki cismin çizgisel sürati kaç m/s'dir? (g = 10 m/s²; delikteki sürtünme önemsizdir.)",
      "A light string passes through a small hole in the middle of a frictionless horizontal table. A small object of mass {m} kg is tied to the end on the table and an object of mass {M} kg to the hanging end. The object on the table moves uniformly on a circle of radius {r} m around the hole while the hanging object stays at rest, as shown. What is the linear speed of the object on the table, in m/s? (g = 10 m/s²; friction at the hole is negligible.)",
      "Durch ein kleines Loch in der Mitte eines reibungsfreien waagerechten Tisches ist ein leichter Faden geführt. Am Fadenende auf dem Tisch hängt ein kleiner Körper der Masse {m} kg, am unteren Ende ein Körper der Masse {M} kg. Der Körper auf dem Tisch bewegt sich gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch, während der hängende Körper wie abgebildet in Ruhe bleibt. Wie groß ist die Bahngeschwindigkeit des Körpers auf dem Tisch in m/s? (g = 10 m/s²; Reibung am Loch vernachlässigbar.)",
    ),
    figure: masaFig({ on: "ball", hang: "box" }),
    // Kurgular: masadaki cismin merkezcil kuvveti, asılı cismin ağırlığına (ip gerilmesine) eşittir; cisimler ve sorulan büyüklük değişir.
    scenarios: [
      {}, // 1: top, sürat sorulur
      { // 2: hokey diski, asılı cismin kütlesi sorulur
        figure: masaFig({ on: "puck", hang: "weight", onEt: "m" }),
        vars: { m: { values: [0.2, 0.4, 0.5, 0.8, 1] }, r: { values: [0.5, 1, 1.5, 2] }, v: { values: [2, 3, 4, 5] }, M: "m * v * v / (10 * r)" },
        where: ["abs(M * 100 - round(M * 100)) < 0.000001", "M >= 0.05"],
        answer: "M", unit: "kg", decimals: 2,
        distractors: ["m * v * v / r", "m * v / (10 * r)", "m * v * v * r / 10", "m * v * v / (20 * r)"],
        text: T("Sürtünmesiz bir hava hokeyi masasının ortasındaki delikten geçirilmiş hafif bir ipin masadaki ucuna {m} kg kütleli bir disk, alttaki ucuna bir ağırlık bağlanmıştır. Disk, deliğin çevresinde {r} m yarıçaplı çember üzerinde {v} m/s süratle düzgün dönerken ağırlık şekildeki gibi hareketsiz kalıyor. Ağırlığın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A light string passes through a hole in the middle of a frictionless air-hockey table; a puck of mass {m} kg is tied to its end on the table and a weight to the hanging end. The puck moves uniformly at {v} m/s on a circle of radius {r} m around the hole while the weight hangs at rest, as shown. What is the mass of the weight, in kg? (g = 10 m/s²)",
          "Ein leichter Faden führt durch ein Loch in der Mitte eines reibungsfreien Lufthockeytisches; auf dem Tisch hängt am Fadenende ein Puck der Masse {m} kg, am unteren Ende ein Gewicht. Der Puck bewegt sich mit {v} m/s gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch, während das Gewicht wie abgebildet ruht. Wie groß ist die Masse des Gewichts in kg? (g = 10 m/s²)"),
        steps: { tr: ["Asılı ağırlık dengededir: ip gerilmesi T = M·g.", "Disk için T merkezcil kuvvettir: T = m·v²/r.", "M·g = m·v²/r → M = {m} · {v}² / (10 · {r}) = {M:2} kg."],
          en: ["The hanging weight is in equilibrium: tension T = M·g.", "For the puck T is the centripetal force: T = m·v²/r.", "M·g = m·v²/r → M = {m} · {v}² / (10 · {r}) = {M:2} kg."],
          de: ["Das hängende Gewicht ist im Gleichgewicht: Fadenkraft T = M·g.", "Für den Puck ist T die Zentripetalkraft: T = m·v²/r.", "M·g = m·v²/r → M = {m} · {v}² / (10 · {r}) = {M:2} kg."] } },
      { // 3: kova (asılı), periyot sorulur
        figure: masaFig({ on: "ball", hang: "bucket" }),
        vars: { m: { values: [0.1, 0.2, 0.5] }, M: { values: [0.2, 0.5, 1, 2] }, r: { values: [0.2, 0.4, 0.5, 0.8, 1] }, w: "sqrt(M * 10 / (m * r))", Tp: "6 / w" },
        where: ["abs(w * 10 - round(w * 10)) < 0.000001", "abs(Tp * 100 - round(Tp * 100)) < 0.000001"],
        answer: "Tp", unit: "s", decimals: 2,
        distractors: ["6 * w", "w", "3 / w", "6 / (w * w)"],
        text: T("Sürtünmesiz yatay bir masadaki delikten geçen hafif bir ipin masadaki ucunda {m} kg'lık küçük bir bilye, alttaki ucunda içinde toplam {M} kg kütle bulunan bir kova asılıdır. Bilye deliğin çevresinde {r} m yarıçaplı çemberde düzgün dönerken kova şekildeki gibi hareketsiz kalıyor. Bilyenin periyodu kaç s'dir? (π = 3, g = 10 m/s²)",
          "A light string passes through a hole in a frictionless horizontal table, with a small marble of mass {m} kg on its table end and a bucket (total mass {M} kg) hanging from its lower end. The marble moves uniformly on a circle of radius {r} m around the hole while the bucket hangs at rest, as shown. What is the marble's period, in s? (π = 3, g = 10 m/s²)",
          "Ein leichter Faden führt durch ein Loch in einem reibungsfreien waagerechten Tisch; am Tischende hängt eine kleine Kugel der Masse {m} kg, am unteren Ende ein Eimer (Gesamtmasse {M} kg). Die Kugel bewegt sich gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch, während der Eimer wie abgebildet ruht. Wie groß ist die Umlaufdauer der Kugel in s? (π = 3, g = 10 m/s²)"),
        steps: { tr: ["Kova dengede: T = M·g = {=M*10} N. Bilye için merkezcil kuvvet T = m·ω²·r.", "ω² = T / (m·r) = {=M*10} / ({m} · {r}) = {=M*10/(m*r)} → ω = {w:1} rad/s.", "Periyot: T<sub>p</sub> = 2π / ω = 6 / {w:1} = {Tp:2} s."],
          en: ["The bucket is in equilibrium: T = M·g = {=M*10} N. For the marble the centripetal force is T = m·ω²·r.", "ω² = T / (m·r) = {=M*10} / ({m} · {r}) = {=M*10/(m*r)} → ω = {w:1} rad/s.", "Period: T<sub>p</sub> = 2π / ω = 6 / {w:1} = {Tp:2} s."],
          de: ["Der Eimer ist im Gleichgewicht: T = M·g = {=M*10} N. Für die Kugel ist die Zentripetalkraft T = m·ω²·r.", "ω² = T / (m·r) = {=M*10} / ({m} · {r}) = {=M*10/(m*r)} → ω = {w:1} rad/s.", "Umlaufdauer: T<sub>p</sub> = 2π / ω = 6 / {w:1} = {Tp:2} s."] } },
      { // 4: curling taşı, yarıçap sorulur
        figure: masaFig({ on: "stone", hang: "basket" }),
        vars: { m: { values: [0.5, 1, 2, 4] }, M: { values: [0.5, 1, 2, 4, 5] }, v: { values: [2, 3, 4, 5, 6] }, r: "m * v * v / (M * 10)" },
        where: ["abs(r * 100 - round(r * 100)) < 0.000001", "r >= 0.2", "r <= 4"],
        answer: "r", unit: "m", decimals: 2,
        distractors: ["m * v * v / M", "M * 10 / (m * v * v)", "m * v / (M * 10)", "m * v * v / (M * 5)"],
        text: T("Sürtünmesiz buz yüzeyindeki {m} kg kütleli bir taş, buzdaki delikten geçen hafif bir ipin ucuna bağlıdır; ipin alttaki ucunda {M} kg kütleli bir sepet hareketsiz asılıdır. Taş delik çevresinde {v} m/s süratle düzgün çembersel hareket yaptığına göre yörüngenin yarıçapı kaç m'dir? (g = 10 m/s²)",
          "A stone of mass {m} kg on frictionless ice is tied to a light string passing through a hole in the ice; a basket of mass {M} kg hangs at rest from the lower end. If the stone moves uniformly at {v} m/s on a circle around the hole, what is the radius of its path, in m? (g = 10 m/s²)",
          "Ein Stein der Masse {m} kg auf reibungsfreiem Eis ist an einem leichten Faden befestigt, der durch ein Loch im Eis führt; am unteren Ende hängt ein Korb der Masse {M} kg in Ruhe. Der Stein bewegt sich mit {v} m/s gleichförmig auf einem Kreis um das Loch. Wie groß ist der Bahnradius in m? (g = 10 m/s²)"),
        steps: { tr: ["Sepet dengede: T = M·g = {=M*10} N. Taş için T = m·v²/r.", "r = m·v² / T = {m} · {v}² / {=M*10}.", "r = {r:2} m."],
          en: ["The basket is in equilibrium: T = M·g = {=M*10} N. For the stone T = m·v²/r.", "r = m·v² / T = {m} · {v}² / {=M*10}.", "r = {r:2} m."],
          de: ["Der Korb ist im Gleichgewicht: T = M·g = {=M*10} N. Für den Stein gilt T = m·v²/r.", "r = m·v² / T = {m} · {v}² / {=M*10}.", "r = {r:2} m."] } },
      { // 5: ip gerilmesi ve çizgisel sürat → masadaki cismin kütlesi
        figure: masaFig({ on: "ball", hang: "weight" }),
        vars: { M: { values: [0.5, 1, 2, 3] }, r: { values: [0.5, 1, 1.5, 2] }, v: { values: [2, 3, 4, 5] }, m: "M * 10 * r / (v * v)" },
        where: ["abs(m * 100 - round(m * 100)) < 0.000001", "m >= 0.1", "m <= 3"],
        answer: "m", unit: "kg", decimals: 2,
        distractors: ["M * r / (v * v)", "M * 10 * r / v", "M * 10 * v * v / r", "M * 5 * r / (v * v)"],
        text: T("Sürtünmesiz yatay bir masanın deliğinden geçirilmiş hafif bir ipin alt ucunda {M} kg kütleli bir ağırlık hareketsiz asılıdır. İpin masadaki ucuna bağlı küçük bir cisim, deliğin çevresinde {r} m yarıçaplı çember üzerinde {v} m/s süratle düzgün dönmektedir. Bu cismin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A weight of mass {M} kg hangs at rest from the lower end of a light string passing through a hole in a frictionless horizontal table. A small object tied to the table end moves uniformly at {v} m/s on a circle of radius {r} m around the hole. What is the mass of this object, in kg? (g = 10 m/s²)",
          "An einem leichten Faden, der durch ein Loch in einem reibungsfreien waagerechten Tisch führt, hängt unten ein Gewicht der Masse {M} kg in Ruhe. Ein kleiner Körper am Tischende bewegt sich mit {v} m/s gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch. Wie groß ist die Masse dieses Körpers in kg? (g = 10 m/s²)"),
        steps: { tr: ["Ağırlık dengede: T = M·g = {=M*10} N; bu gerilme masadaki cismin merkezcil kuvvetidir: T = m·v²/r.", "m = T·r / v² = {=M*10} · {r} / {v}².", "m = {m:2} kg."],
          en: ["The weight is in equilibrium: T = M·g = {=M*10} N; this tension is the centripetal force of the object on the table: T = m·v²/r.", "m = T·r / v² = {=M*10} · {r} / {v}².", "m = {m:2} kg."],
          de: ["Das Gewicht ist im Gleichgewicht: T = M·g = {=M*10} N; diese Fadenkraft ist die Zentripetalkraft des Körpers auf dem Tisch: T = m·v²/r.", "m = T·r / v² = {=M*10} · {r} / {v}².", "m = {m:2} kg."] } },
    ],
  });

  // ---------- 3) Dünya'nın dönmesi: ekvatordaki ve φ enlemindeki noktalar (yargı) ----------
  // Aynı ω (ve aynı periyot). Dönme eksenine uzaklık: ekvatorda R, φ enleminde R·cosφ →
  //   v_L / v_K = cosφ, a_L / a_K = cosφ; v_K = 2πR / T = 2·3·6400 / 24 = 1600 km/sa.
  // Merkezcil ivme dönme eksenine dik ve eksene doğrudur (Dünya'nın merkezine doğru değil; ekvator hariç).
  // Yargı havuzu: p1 (açısal hız / periyot), q (sürat oranı / ivme oranı / L'nin sürati), p3 (ivmenin yönü / büyüklüğü).
  add({
    id: "fiz11-cembersel-dunya-enlem-yargi", level: 2,
    vars: {
      phi: { values: [37, 53, 60] },
      yar: { values: [0, 1] },                     // 0: kuzey, 1: güney yarım küre
      cphi: "if(phi == 37, 0.8, if(phi == 53, 0.6, 0.5))",
      sphi: "if(phi == 37, 0.6, if(phi == 53, 0.8, 0.87))",
      p1: { values: [0, 1] }, q: { values: [0, 1, 2] }, p3: { values: [0, 1] },
      vc: "1600 * cphi", vs: "1600 * sphi",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    statements: [
      { text: T(
          "K ve L noktalarının {if:p1|bir tam dönüş süreleri (periyotları) {if:s1|eşittir|farklıdır; L'ninki daha büyüktür}|açısal hızları {if:s1|eşittir|farklıdır; K'ninki daha büyüktür}}.",
          "{if:p1|The times for one full turn (periods) of points K and L are {if:s1|equal|different; that of L is longer}|The angular speeds of points K and L are {if:s1|equal|different; that of K is greater}}.",
          "{if:p1|Die Umlaufdauern (Perioden) der Punkte K und L sind {if:s1|gleich|verschieden; die von L ist länger}|Die Winkelgeschwindigkeiten der Punkte K und L sind {if:s1|gleich|verschieden; die von K ist größer}}."),
        truth: "s1" },
      { text: T(
          "{if:q == 2|L noktasının çizgisel sürati yaklaşık {if:s2|{vc}|{vs}} km/sa olur.|L noktasının {if:q|merkezcil ivmesinin büyüklüğü|çizgisel sürati}, K noktasınınkinin {if:s2|{cphi}|{sphi}} katıdır.}",
          "{if:q == 2|The linear speed of point L is about {if:s2|{vc}|{vs}} km/h.|The {if:q|magnitude of the centripetal acceleration|linear speed} of point L is {if:s2|{cphi}|{sphi}} times that of point K.}",
          "{if:q == 2|Die Bahngeschwindigkeit von Punkt L beträgt etwa {if:s2|{vc}|{vs}} km/h.|{if:q|Der Betrag der Zentripetalbeschleunigung|Die Bahngeschwindigkeit} von Punkt L ist das {if:s2|{cphi}|{sphi}}-Fache des Werts von Punkt K.}"),
        truth: "s2" },
      { text: T(
          "L noktasının merkezcil ivmesi {if:p3|K noktasınınkinden {if:s3|büyüktür|küçüktür}|{if:s3|Dünya'nın merkezine doğrudur|dönme eksenine dik ve eksene doğrudur}}.",
          "The centripetal acceleration of point L {if:p3|is {if:s3|greater|smaller} than that of point K|points {if:s3|towards the centre of the Earth|perpendicular to the rotation axis, towards the axis}}.",
          "Die Zentripetalbeschleunigung von Punkt L {if:p3|ist {if:s3|größer|kleiner} als die von Punkt K|zeigt {if:s3|zum Erdmittelpunkt|senkrecht zur Drehachse zur Achse hin}}."),
        truth: "1 - s3" },
    ],
    // yanılgı 1: ekvatordaki nokta daha hızlı "döner" (açısal hız da büyük) ve ivme merkeze doğru / L'de daha büyüktür;
    // yanılgı 2: eksene uzaklıkta sin/cos karıştırılır
    lures: [["1 - s1", "s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
    text: T(
      "Dünya kendi ekseni çevresinde sabit açısal hızla dönüyor. K noktası ekvator üzerinde, L noktası ise {phi}° {if:yar|güney|kuzey} enlemindedir. Dünya'yı yarıçapı 6400 km olan tam bir küre kabul ederek ve yalnız Dünya'nın 24 saatte bir tur atan kendi ekseni çevresindeki dönmesini düşünerek, (π = 3; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; sin 60° ≈ 0,87; cos 60° = 0,5)",
      "The Earth rotates about its axis with constant angular speed. Point K is on the equator and point L is at latitude {phi}° {if:yar|south|north}. Treat the Earth as a perfect sphere of radius 6400 km and consider only its rotation about its own axis, one turn every 24 hours. (π = 3; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8; sin 60° ≈ 0.87; cos 60° = 0.5)",
      "Die Erde dreht sich mit konstanter Winkelgeschwindigkeit um ihre Achse. Punkt K liegt auf dem Äquator, Punkt L auf {phi}° {if:yar|südlicher|nördlicher} Breite. Betrachte die Erde als exakte Kugel mit dem Radius 6400 km und berücksichtige nur ihre Drehung um die eigene Achse, eine Umdrehung in 24 Stunden. (π = 3; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; sin 60° ≈ 0,87; cos 60° = 0,5)",
    ),
  });

  // ---------- 4) Pist yarıçapı ve periyot değişince ω, v ve a (artar / azalır / değişmez) ----------
  // ω = 2π/T, v = 2πr/T, a = 4π²r/T² (π = 3)
  add({
    id: "fiz11-cembersel-yaricap-periyot-degisim", level: 2,
    vars: {
      r1: { values: [0.5, 1, 1.5, 2, 3] },
      kr: { values: [0.5, 1, 2, 3] },
      T1: { values: [2, 3, 4, 6] },
      kT: { values: [0.5, 1, 1.5, 2, 3] },
      r2: "r1 * kr", T2: "T1 * kT",
    },
    where: ["kr != 1 || kT != 1"],
    changes: [
      { label: T("Açısal hız", "Angular speed", "Winkelgeschwindigkeit"), before: "6 / T1", after: "6 / T2" },
      { label: T("Çizgisel sürat", "Linear speed", "Bahngeschwindigkeit"), before: "6 * r1 / T1", after: "6 * r2 / T2" },
      { label: T("Merkezcil ivme", "Centripetal acceleration", "Zentripetalbeschleunigung"), before: "36 * r1 / (T1 * T1)", after: "36 * r2 / (T2 * T2)" },
    ],
    text: T(
      "Uzaktan kumandalı bir oyuncak araba, yatay zemindeki {r1} m yarıçaplı çembersel bir pistte sabit süratle dolanıyor ve bir turunu {T1} s'de tamamlıyor. Daha sonra araba {r2} m yarıçaplı bir pistte, bir turunu {T2} s'de tamamlayacak biçimde sabit süratle dolanıyor. İkinci durumda arabanın açısal hızı, çizgisel sürati ve merkezcil ivmesinin büyüklüğü ilk duruma göre nasıl değişir?",
      "A remote-controlled toy car goes round a circular track of radius {r1} m on level ground at constant speed and completes one lap in {T1} s. Later the car goes round a track of radius {r2} m at constant speed, completing one lap in {T2} s. Compared with the first case, how do the car's angular speed, linear speed and the magnitude of its centripetal acceleration change in the second case?",
      "Ein ferngesteuertes Spielzeugauto fährt mit konstantem Tempo auf einer kreisförmigen Bahn mit dem Radius {r1} m auf ebenem Boden und braucht für eine Runde {T1} s. Danach fährt das Auto mit konstantem Tempo auf einer Bahn mit dem Radius {r2} m und braucht für eine Runde {T2} s. Wie ändern sich im zweiten Fall Winkelgeschwindigkeit, Bahngeschwindigkeit und Betrag der Zentripetalbeschleunigung gegenüber dem ersten Fall?",
    ),
  });

  // ---------- 5) Yazılı: dönen uzay istasyonunda yapay ağırlık (MEB yazılı biçimi, kısmi puanlı, FİZ.11.1.10) ----------
  // Zemin (dış duvar) merkezcil kuvveti sağlar: N = m·ω²·r. İstenen a = ω²·r → ω = √(a / r), T = 2π/ω, v = ω·r.
  QB.add({
    id: "yazili-cembersel-uzay-istasyonu",
    subject: "fizik", topic: "cembersel", grade: 12, level: 3,
    outcome: "FİZ.11.1.10",
    vars: {
      w: { values: [0.1, 0.2, 0.25, 0.5] },
      a: { values: [4, 5, 8, 10] },
      r: "a / (w * w)",
      Tp: "6 / w",
      v: "w * r",
      m: { values: [50, 60, 70, 80] },
    },
    where: ["r >= 64", "r <= 1000", isInt("r")],
    text: T(
      "Uzayda, ağırlıksız ortamda bulunan halka biçimli bir uzay istasyonu, merkezinden geçen eksen çevresinde sabit açısal hızla döndürülerek içinde “yapay ağırlık” oluşturuluyor. Astronotlar halkanın dış duvarını zemin olarak kullanıyor; zeminin dönme eksenine uzaklığı {r} m'dir. Zeminde duran astronotun, ivmesi {a} m/s² olan bir yer çekimindeymiş gibi zemine bastırılması isteniyor. (π = 3) Buna göre aşağıdaki soruları cevaplayınız.",
      "A ring-shaped space station far from any planet (weightless conditions) is spun at a constant angular speed about an axis through its centre to create “artificial gravity” inside. The astronauts use the outer wall of the ring as the floor; the floor is {r} m from the rotation axis. An astronaut standing on the floor should be pressed against it as if in a gravitational field of {a} m/s². (π = 3) Answer the following questions.",
      "Eine ringförmige Raumstation in Schwerelosigkeit wird mit konstanter Winkelgeschwindigkeit um eine Achse durch ihren Mittelpunkt gedreht, um innen „künstliche Schwerkraft“ zu erzeugen. Die Astronauten nutzen die Außenwand des Rings als Boden; der Boden ist {r} m von der Drehachse entfernt. Ein auf dem Boden stehender Astronaut soll so gegen den Boden gedrückt werden, als befände er sich in einem Schwerefeld von {a} m/s². (π = 3) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "rad/s", answer: "w", decimals: 2,
        text: T("İstasyon kaç rad/s açısal hızla döndürülmelidir?", "At what angular speed, in rad/s, must the station turn?", "Mit welcher Winkelgeschwindigkeit (in rad/s) muss sich die Station drehen?"),
        partial: [{ points: 1, text: T("Merkezcil ivmenin istenen ivmeye eşit olması gerektiğini yazar: ω²·r = {a} m/s².", "Writes that the centripetal acceleration must equal the required acceleration: ω²·r = {a} m/s².", "Schreibt, dass die Zentripetalbeschleunigung gleich der geforderten sein muss: ω²·r = {a} m/s².") }],
        solution: T("a = ω²·r → ω = √(a / r) = √({a} / {r}) = √{=a/r:4} = {w:2} rad/s", "a = ω²·r → ω = √(a / r) = √({a} / {r}) = √{=a/r:4} = {w:2} rad/s", "a = ω²·r → ω = √(a / r) = √({a} / {r}) = √{=a/r:4} = {w:2} rad/s"),
      },
      {
        kind: "number", points: 2, unit: "s", answer: "Tp", decimals: 0,
        text: T("İstasyon bir turunu kaç saniyede tamamlar?", "How many seconds does the station take for one revolution?", "Wie viele Sekunden braucht die Station für eine Umdrehung?"),
        solution: T("T = 2π / ω = 2 · 3 / {w:2} = {Tp} s", "T = 2π / ω = 2 · 3 / {w:2} = {Tp} s", "T = 2π / ω = 2 · 3 / {w:2} = {Tp} s"),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "v", decimals: 0,
        text: T("Zemindeki bir noktanın çizgisel sürati kaç m/s'dir?", "What is the linear speed of a point on the floor, in m/s?", "Wie groß ist die Bahngeschwindigkeit eines Bodenpunkts in m/s?"),
        solution: T("v = ω·r = {w:2} · {r} = {v} m/s", "v = ω·r = {w:2} · {r} = {v} m/s", "v = ω·r = {w:2} · {r} = {v} m/s"),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "m * a", decimals: 0,
        text: T("Kütlesi {m} kg olan astronota zeminin uyguladığı tepki kuvveti kaç N'dir?", "What normal force, in N, does the floor exert on an astronaut of mass {m} kg?", "Welche Normalkraft in N übt der Boden auf einen Astronauten der Masse {m} kg aus?"),
        solution: T("N = m·ω²·r = m·a = {m} · {a} = {=m*a} N", "N = m·ω²·r = m·a = {m} · {a} = {=m*a} N", "N = m·ω²·r = m·a = {m} · {a} = {=m*a} N"),
      },
      {
        kind: "select", points: 1,
        text: T("Astronot, dönme eksenine uzaklığı {=r/2} m olan iç güverteye çıkarsa (istasyonun açısal hızı aynı kalır) zemine bastırılmasını sağlayan ivme nasıl değişir?", "If the astronaut climbs to an inner deck {=r/2} m from the rotation axis (the station's angular speed stays the same), how does the acceleration pressing them to the floor change?", "Wie ändert sich die Beschleunigung, die den Astronauten gegen den Boden drückt, wenn er auf ein inneres Deck {=r/2} m von der Drehachse steigt (die Winkelgeschwindigkeit der Station bleibt gleich)?"),
        change: { before: "w * w * r", after: "w * w * r / 2" },
        solution: T("a = ω²·r; ω aynı, r yarıya iner → a = {=a/2} m/s²: azalır.", "a = ω²·r; ω is the same and r is halved → a = {=a/2} m/s²: decreases.", "a = ω²·r; ω bleibt gleich, r halbiert sich → a = {=a/2} m/s²: nimmt ab."),
      },
      {
        kind: "text",
        text: T("Astronotun dönen istasyonda zemine bastırıldığını hissetmesini açıklayınız: Astronota hangi kuvvetler etki eder, merkezcil kuvveti hangisi sağlar ve istasyon dönmeseydi ne olurdu?", "Explain why the astronaut feels pressed against the floor in the turning station: which forces act on the astronaut, which provides the centripetal force, and what would happen if the station did not turn?", "Erkläre, warum sich der Astronaut in der drehenden Station gegen den Boden gedrückt fühlt: Welche Kräfte wirken auf ihn, welche liefert die Zentripetalkraft, und was wäre, wenn sich die Station nicht drehte?"),
        model: T(
          "Ağırlıksız ortamda astronota (ihmal edilebilir kütle çekimi dışında) yalnız zeminin tepki kuvveti etki eder; bu kuvvet dönme eksenine doğrudur ve merkezcil kuvveti sağlar: N = m·ω²·r. Zemin astronotu sürekli eksene doğru ittiği için astronot, Dünya'da zeminin onu yukarı itmesine benzer bir bastırılma hisseder (yapay ağırlık). Dışarı doğru gerçek bir kuvvet yoktur; astronot eylemsizliği nedeniyle düz gitmeye çalışır, zemin onu çembersel yola zorlar. İstasyon dönmeseydi zemin kuvvet uygulamaz, astronot ağırlıksız kalır ve zeminden uzaklaşabilirdi.",
          "In weightless conditions the only force on the astronaut (apart from negligible gravity) is the normal force of the floor; it points towards the rotation axis and provides the centripetal force: N = m·ω²·r. Because the floor keeps pushing the astronaut towards the axis, the astronaut feels pressed against it, like the floor pushing up on Earth (artificial gravity). There is no real outward force; the astronaut tends to move straight on by inertia and the floor forces them onto the circular path. If the station did not turn, the floor would exert no force, the astronaut would be weightless and could drift off the floor.",
          "In der Schwerelosigkeit wirkt auf den Astronauten (abgesehen von vernachlässigbarer Gravitation) nur die Normalkraft des Bodens; sie zeigt zur Drehachse und liefert die Zentripetalkraft: N = m·ω²·r. Da der Boden ihn ständig zur Achse hin drückt, fühlt sich der Astronaut gegen den Boden gedrückt, wie wenn auf der Erde der Boden nach oben drückt (künstliche Schwerkraft). Eine echte nach außen gerichtete Kraft gibt es nicht; der Astronaut will wegen seiner Trägheit geradeaus weiter, der Boden zwingt ihn auf die Kreisbahn. Drehte sich die Station nicht, übte der Boden keine Kraft aus; der Astronaut wäre schwerelos und könnte vom Boden wegtreiben.",
        ),
        rubric: [
          { points: 2, text: T("Merkezcil kuvveti zeminin tepki kuvvetinin sağladığını ve eksene doğru olduğunu belirtir.", "States that the normal force of the floor provides the centripetal force and points towards the axis.", "Gibt an, dass die Normalkraft des Bodens die Zentripetalkraft liefert und zur Achse zeigt.") },
          { points: 1, text: T("Dışarı doğru gerçek bir kuvvet olmadığını, hissin eylemsizlikten kaynaklandığını açıklar.", "Explains that there is no real outward force and the sensation comes from inertia.", "Erklärt, dass es keine echte Kraft nach außen gibt und das Gefühl von der Trägheit herrührt.") },
          { points: 1, text: T("İstasyon dönmezse tepki kuvvetinin olmayacağını, astronotun ağırlıksız kalacağını belirtir.", "States that without rotation there would be no normal force and the astronaut would be weightless.", "Gibt an, dass ohne Drehung keine Normalkraft wirkte und der Astronaut schwerelos wäre.") },
        ],
      },
    ],
  });

  QB.solve({
    "fiz11-cembersel-iki-cisim-ic-ip": {
      tr: [
        "Açısal hız: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s. Cisimler aynı doğru üzerinde kaldığından ikisinin de açısal hızı aynıdır.",
        "Dış cisim L: ona yalnız K–L ipi etki eder ve merkezcil kuvveti sağlar: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {=d1:2} N.",
        "İç cisim K: O–K ipi içeri, K–L ipi dışarı çeker; farkları K'nin merkezcil kuvvetidir: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub> = {m1} · {w}² · {r1} = {=d4:2} N.",
        "F<sub>OK</sub> = {=d4:2} + {=d1:2} = {F:1} N. (Sık hatalar: yalnız dış ipin gerilmesini bulmak; iki cismi aynı yarıçapta sanmak; ω'nın karesini almamak.)",
      ],
      en: [
        "Angular speed: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s. The objects stay on one line, so both have the same angular speed.",
        "Outer object L: only string K–L acts on it and provides its centripetal force: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {=d1:2} N.",
        "Inner object K: string O–K pulls inwards, string K–L outwards; the difference is K's centripetal force: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub> = {m1} · {w}² · {r1} = {=d4:2} N.",
        "F<sub>OK</sub> = {=d4:2} + {=d1:2} = {F:1} N. (Common mistakes: finding only the tension in the outer string; putting both objects at the same radius; not squaring ω.)",
      ],
      de: [
        "Winkelgeschwindigkeit: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s. Die Körper bleiben auf einer Geraden, haben also dieselbe Winkelgeschwindigkeit.",
        "Äußerer Körper L: Nur der Faden K–L wirkt auf ihn und liefert die Zentripetalkraft: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {=d1:2} N.",
        "Innerer Körper K: Faden O–K zieht nach innen, Faden K–L nach außen; die Differenz ist die Zentripetalkraft von K: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub> = {m1} · {w}² · {r1} = {=d4:2} N.",
        "F<sub>OK</sub> = {=d4:2} + {=d1:2} = {F:1} N. (Häufige Fehler: nur die Kraft im äußeren Faden bestimmen; beide Körper auf denselben Radius setzen; ω nicht quadrieren.)",
      ],
    },
    "fiz11-cembersel-masa-delik-asili-cisim": {
      tr: [
        "Asılı cisim hareketsiz, yani dengededir: ipteki gerilme kuvveti ağırlığına eşittir: F = M·g = {M} · 10 = {=M*10} N.",
        "Aynı ip masadaki cismi deliğe doğru çeker; masadaki cisim için merkezcil kuvveti bu gerilme sağlar (masa sürtünmesiz, cismin ağırlığı ile masanın tepkisi birbirini dengeler): F = m·v² / r.",
        "{=M*10} = {m} · v² / {r} → v² = {=M*10} · {r} / {m} = {=M*10*r/m:2} → v = {v:1} m/s. (Sık hatalar: kütleleri ters yazmak; karekök almamak; masadaki cismin ağırlığını da merkezcil kuvvete katmak.)",
      ],
      en: [
        "The hanging object is at rest, i.e. in equilibrium: the tension equals its weight: F = M·g = {M} · 10 = {=M*10} N.",
        "The same string pulls the object on the table towards the hole; this tension provides its centripetal force (the table is frictionless; the weight of the object and the normal force of the table cancel): F = m·v² / r.",
        "{=M*10} = {m} · v² / {r} → v² = {=M*10} · {r} / {m} = {=M*10*r/m:2} → v = {v:1} m/s. (Common mistakes: swapping the masses; not taking the square root; adding the weight of the object on the table to the centripetal force.)",
      ],
      de: [
        "Der hängende Körper ruht, ist also im Gleichgewicht: Die Fadenkraft ist gleich seiner Gewichtskraft: F = M·g = {M} · 10 = {=M*10} N.",
        "Derselbe Faden zieht den Körper auf dem Tisch zum Loch; diese Fadenkraft liefert seine Zentripetalkraft (der Tisch ist reibungsfrei; Gewichtskraft und Normalkraft des Tisches heben sich auf): F = m·v² / r.",
        "{=M*10} = {m} · v² / {r} → v² = {=M*10} · {r} / {m} = {=M*10*r/m:2} → v = {v:1} m/s. (Häufige Fehler: die Massen vertauschen; die Wurzel nicht ziehen; die Gewichtskraft des Körpers auf dem Tisch zur Zentripetalkraft addieren.)",
      ],
    },
    "fiz11-cembersel-dunya-enlem-yargi": {
      tr: [
        "Dünya'nın üzerindeki bütün noktalar bir turu aynı sürede (24 saatte) tamamlar; periyotları ve açısal hızları (ω = 2π / T) eşittir → I. yargı {if:s1|doğru|yanlış}.",
        "Noktalar dönme eksenine dik çemberler çizer. K'nin çemberinin yarıçapı R = 6400 km, L'ninki R·cos {phi}° = {cphi}·R'dir. ω aynı olduğundan v = ω·r ve a = ω²·r yarıçapla orantılıdır: v<sub>L</sub> / v<sub>K</sub> = a<sub>L</sub> / a<sub>K</sub> = {cphi}. v<sub>K</sub> = 2πR / T = 2 · 3 · 6400 / 24 = 1600 km/sa → v<sub>L</sub> = {vc} km/sa. → II. yargı {if:s2|doğru|yanlış}. ({if:q == 2|{vs}|{sphi}} değeri, uzaklığı sinüsle hesaplamaktan gelir.)",
        "Merkezcil ivme, noktanın çizdiği çemberin merkezine, yani dönme eksenine dik olarak eksene doğrudur; L ekvatorda olmadığından bu yön Dünya'nın merkezine doğru değildir. Büyüklüğü a = ω²·r olduğundan L'ninki K'ninkinden küçüktür. → III. yargı {if:s3|yanlış|doğru}.",
      ],
      en: [
        "All points on the Earth complete one turn in the same time (24 hours); their periods and angular speeds (ω = 2π / T) are equal → statement I is {if:s1|true|false}.",
        "The points move on circles perpendicular to the rotation axis. K's circle has radius R = 6400 km, L's has R·cos {phi}° = {cphi}·R. Since ω is the same, v = ω·r and a = ω²·r are proportional to the radius: v<sub>L</sub> / v<sub>K</sub> = a<sub>L</sub> / a<sub>K</sub> = {cphi}. v<sub>K</sub> = 2πR / T = 2 · 3 · 6400 / 24 = 1600 km/h → v<sub>L</sub> = {vc} km/h. → statement II is {if:s2|true|false}. (The value {if:q == 2|{vs}|{sphi}} comes from using the sine for the distance.)",
        "The centripetal acceleration points to the centre of the point's circle, i.e. perpendicular to the rotation axis towards the axis; since L is not on the equator, this is not towards the centre of the Earth. Its magnitude is a = ω²·r, so L's is smaller than K's. → statement III is {if:s3|false|true}.",
      ],
      de: [
        "Alle Punkte der Erde brauchen für eine Umdrehung dieselbe Zeit (24 Stunden); ihre Perioden und Winkelgeschwindigkeiten (ω = 2π / T) sind gleich → Aussage I ist {if:s1|richtig|falsch}.",
        "Die Punkte bewegen sich auf Kreisen senkrecht zur Drehachse. Der Kreis von K hat den Radius R = 6400 km, der von L den Radius R·cos {phi}° = {cphi}·R. Da ω gleich ist, sind v = ω·r und a = ω²·r proportional zum Radius: v<sub>L</sub> / v<sub>K</sub> = a<sub>L</sub> / a<sub>K</sub> = {cphi}. v<sub>K</sub> = 2πR / T = 2 · 3 · 6400 / 24 = 1600 km/h → v<sub>L</sub> = {vc} km/h. → Aussage II ist {if:s2|richtig|falsch}. (Der Wert {if:q == 2|{vs}|{sphi}} entsteht, wenn man den Abstand mit dem Sinus berechnet.)",
        "Die Zentripetalbeschleunigung zeigt zum Mittelpunkt des Kreises des Punktes, also senkrecht zur Drehachse zur Achse hin; da L nicht auf dem Äquator liegt, zeigt sie nicht zum Erdmittelpunkt. Ihr Betrag ist a = ω²·r, also ist sie bei L kleiner als bei K. → Aussage III ist {if:s3|falsch|richtig}.",
      ],
    },
    "fiz11-cembersel-yaricap-periyot-degisim": {
      tr: [
        "Bağıntılar (π = 3): ω = 2π / T, v = 2π·r / T, a = ω²·r = 4π²·r / T².",
        "Açısal hız yalnız periyoda bağlıdır: {=6/T1:2} rad/s → {=6/T2:2} rad/s.",
        "Çizgisel sürat r / T ile orantılıdır: {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.",
        "Merkezcil ivme r / T² ile orantılıdır: {=36*r1/(T1*T1):2} m/s² → {=36*r2/(T2*T2):2} m/s². (Sık hata: yarıçap artınca açısal hızın da arttığını sanmak; ivmede T'nin karesini unutmak.)",
      ],
      en: [
        "Relations (π = 3): ω = 2π / T, v = 2π·r / T, a = ω²·r = 4π²·r / T².",
        "The angular speed depends only on the period: {=6/T1:2} rad/s → {=6/T2:2} rad/s.",
        "The linear speed is proportional to r / T: {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.",
        "The centripetal acceleration is proportional to r / T²: {=36*r1/(T1*T1):2} m/s² → {=36*r2/(T2*T2):2} m/s². (Common mistakes: thinking a larger radius also increases the angular speed; forgetting to square T in the acceleration.)",
      ],
      de: [
        "Beziehungen (π = 3): ω = 2π / T, v = 2π·r / T, a = ω²·r = 4π²·r / T².",
        "Die Winkelgeschwindigkeit hängt nur von der Periode ab: {=6/T1:2} rad/s → {=6/T2:2} rad/s.",
        "Die Bahngeschwindigkeit ist proportional zu r / T: {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.",
        "Die Zentripetalbeschleunigung ist proportional zu r / T²: {=36*r1/(T1*T1):2} m/s² → {=36*r2/(T2*T2):2} m/s². (Häufige Fehler: annehmen, ein größerer Radius erhöhe auch die Winkelgeschwindigkeit; T bei der Beschleunigung nicht quadrieren.)",
      ],
    },
  });
})();
