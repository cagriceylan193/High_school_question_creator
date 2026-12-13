// FİZİK · momentum (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42-12.js) yeniden hesaplar.
(function () {
  "use strict";
  // çeldiriciler (ve cevap) k ondalıkta birbirinden ayrı olsun
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };

  // ---------- fiz12-momentum-toplam-vektor-kolay: iki cismin momentumlarının vektörel toplamı (dik, zıt, aynı yön); tersi: toplamdan hız ----------
  { // aile momentum-toplam-vektor
    const { X, FC } = QB.ORTAK;
    const pusula = (f, x, y) => f.arrow(x, y + 14, x, y - 12, "ln", 6) + f.text(x, y - 20, FC(f, "K", "N", "N"), { size: 11, cls: "b" }) +
      f.arrow(x - 12, y + 14, x + 14, y + 14, "ln", 6) + f.text(x + 22, y + 14, FC(f, "D", "E", "O"), { size: 11, cls: "b" });
    const dronUst = (f, x, y) => f.line(x - 12, y - 12, x + 12, y + 12) + f.line(x - 12, y + 12, x + 12, y - 12) + f.rect(x - 6, y - 6, 12, 12, "obj", 2) +
      [[-12, -12], [12, -12], [-12, 12], [12, 12]].map(([a, b]) => f.circle(x + a, y + b, 6, "ghost")).join("");
    const figs = {
      1: (v, f) => { // kavşağa yaklaşan otomobil (doğu) ve minibüs (kuzey), üstten
        const s = f.svg(340, 220), cx = 176, cy = 102;
        s.add(f.line(10, cy - 18, cx - 18, cy - 18, "thin"), f.line(10, cy + 18, cx - 18, cy + 18, "thin"), f.line(cx + 18, cy - 18, 330, cy - 18, "thin"), f.line(cx + 18, cy + 18, 330, cy + 18, "thin"),
          f.line(cx - 18, 8, cx - 18, cy - 18, "thin"), f.line(cx + 18, 8, cx + 18, cy - 18, "thin"), f.line(cx - 18, cy + 18, cx - 18, 212, "thin"), f.line(cx + 18, cy + 18, cx + 18, 212, "thin"),
          f.rect(36, cy - 8, 36, 16, "obj", 3), f.arrow(76, cy, 122, cy, "acc", 8), f.text(54, cy + 32, "m_1 = " + f.n(v.m1) + " kg", { halo: true, size: 12 }), f.text(96, cy - 30, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 12 }),
          f.rect(cx - 9, 164, 18, 40, "obj", 3), f.arrow(cx, 160, cx, 128, "acc", 8), f.text(cx + 26, 190, "m_2 = " + f.n(v.m2) + " kg", { a: "start", halo: true, size: 12 }), f.text(cx + 26, 146, "v_2 = " + f.n(v.v2) + " m/s", { a: "start", halo: true, size: 12 }),
          f.text(70, 36, FC(f, "p_{top}", "p_{tot}", "p_{ges}") + " = ?", { halo: true }), pusula(f, 296, 34));
        return s;
      },
      2: (v, f) => { // buz pistinde karşılıklı kayan iki patenci (yandan)
        const s = f.svg(340, 166);
        s.add(f.zemin("buz", 10, 330, 130), f.kisi(70, 130, 52, 1), f.kisi(270, 130, 52, -1),
          f.arrow(92, 72, 136, 72, "acc", 8), f.arrow(248, 72, 204, 72, "acc", 8),
          f.text(70, 30, "m_1 = " + f.n(v.m1) + " kg", { halo: true }), f.text(114, 56, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 12 }),
          f.text(270, 30, "m_2 = " + f.n(v.m2) + " kg", { halo: true }), f.text(226, 56, "v_2 = " + f.n(v.v2) + " m/s", { halo: true, size: 12 }),
          f.text(170, 104, FC(f, "p_{top}", "p_{tot}", "p_{ges}") + " = ?", { halo: true }));
        return s;
      },
      3: (v, f) => { // masada aynı yönde yuvarlanan iki bilye (yandan)
        const s = f.svg(340, 150), yz = 92;
        s.add(f.arabaDizisi({ x1: 14, x2: 326, yz, zemin: "plain", araclar: [
          { x: 90, tur: "ball", r: 6 + v.m1 / 10, v: "v_1 = " + f.n(v.v1) + " m/s", yon: 1 },
          { x: 230, tur: "ball", r: 6 + v.m2 / 10, v: "v_2 = " + f.n(v.v2) + " m/s", yon: 1 }] }),
          f.line(34, yz + 8, 34, 146), f.line(306, yz + 8, 306, 146),
          f.text(90, 116, "m_1 = " + f.n(v.m1) + " g", { halo: true, size: 12 }), f.text(230, 116, "m_2 = " + f.n(v.m2) + " g", { halo: true, size: 12 }),
          f.text(160, 18, FC(f, "p_{top}", "p_{tot}", "p_{ges}") + " = ?", { halo: true }));
        return s;
      },
      4: (v, f) => { // aynı yükseklikte uçan iki dron (üstten); toplam momentum ölçülmüş
        const s = f.svg(340, 220);
        s.add(dronUst(f, 70, 110), f.arrow(90, 110, 140, 110, "acc", 8), f.text(70, 140, "m_A = " + f.n(v.m1) + " kg", { halo: true, size: 12 }), f.text(118, 94, "v_A = " + f.n(v.v1) + " m/s", { halo: true, size: 12 }),
          dronUst(f, 210, 180), f.arrow(210, 160, 210, 112, "acc", 8), f.text(232, 186, "m_B = " + f.n(v.m2) + " kg", { a: "start", halo: true, size: 12 }), f.text(222, 134, "v_B = ?", { a: "start", halo: true, size: 12 }),
          f.text(140, 30, FC(f, "p_{top}", "p_{tot}", "p_{ges}") + " = " + f.n(v.P) + " kg·m/s", { halo: true }), pusula(f, 296, 34),
          f.text(170, 212, FC(f, "(üstten görünüş)", "(top view)", "(Draufsicht)"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // robot futbolu: robot sağa, top sola; toplam momentum sağa verilmiş
        const s = f.svg(340, 170), yz = 132;
        s.add(f.zemin("cimen", 10, 330, yz), f.nesne("robot", 50, yz - 42, 46, 42, ""), f.arrow(102, 104, 148, 104, "acc", 8),
          f.circle(252, yz - 9, 9, "obj"), f.arrow(264, 104, 218, 104, "acc", 8),
          f.text(73, 74, "m = " + f.n(v.mr) + " kg", { halo: true, size: 12 }), f.text(125, 88, "v = " + f.n(v.vr) + " m/s", { halo: true, size: 12 }),
          f.text(252, 74, f.n(0.45) + " kg", { halo: true, size: 12 }), f.text(241, 88, FC(f, "v_{top}", "v_{ball}", "v_{Ball}") + " = ?", { halo: true, size: 12 }),
          f.text(170, 24, FC(f, "toplam: p = ", "total: p = ", "gesamt: p = ") + f.n(v.P) + FC(f, " kg·m/s (sağa)", " kg·m/s (to the right)", " kg·m/s (nach rechts)"), { halo: true, size: 12 }),
          f.text(170, 156, FC(f, "robot futbolu", "robot football", "Roboterfußball"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-toplam-vektor-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-toplam-vektor", outcome: "FİZ.12.1.3",
      celdiriciIsaret: true,
      unit: "kg·m/s", decimals: 0,
      scenarios: [
        { // k1: kavşağa yaklaşan iki araç (dik) — toplam momentumun büyüklüğü
          vars: { m1: { values: [1000, 1200, 1500] }, v1: { values: [10, 12, 15, 20] }, m2: { values: [1500, 2000, 2500] }, v2: { values: [6, 8, 10] }, p1: "m1 * v1", p2: "m2 * v2", P: "sqrt(p1 * p1 + p2 * p2)" },
          where: ["p1 != p2", ...ayri(["P", "p1 + p2", "abs(p1 - p2)", "(m1 + m2) * sqrt(v1 * v1 + v2 * v2)", "max(p1, p2)"], 0)],
          answer: "P", unit: "kg·m/s", decimals: 0,
          distractors: ["p1 + p2", "abs(p1 - p2)", "(m1 + m2) * sqrt(v1 * v1 + v2 * v2)", "max(p1, p2)"],
          figure: figs[1],
          text: X((w) => w("Doğu–batı doğrultusundaki yolda bir otomobil (m<sub>1</sub> = {m1} kg) doğuya doğru v<sub>1</sub> = {v1} m/s ile, kuzey–güney doğrultusundaki yolda bir minibüs (m<sub>2</sub> = {m2} kg) kuzeye doğru v<sub>2</sub> = {v2} m/s ile aynı kavşağa yaklaşıyor. Henüz çarpışmamış iki aracın oluşturduğu sistemin bu andaki toplam momentumunun büyüklüğü kaç kg·m/s'dir?",
            "On the east–west road a car (m<sub>1</sub> = {m1} kg) moves east at v<sub>1</sub> = {v1} m/s, and on the north–south road a minibus (m<sub>2</sub> = {m2} kg) moves north at v<sub>2</sub> = {v2} m/s; both approach the same junction. What is the magnitude of the total momentum of the two vehicles (not yet collided) at this moment, in kg·m/s?",
            "Auf der Ost-West-Straße fährt ein Auto (m<sub>1</sub> = {m1} kg) mit v<sub>1</sub> = {v1} m/s nach Osten, auf der Nord-Süd-Straße ein Kleinbus (m<sub>2</sub> = {m2} kg) mit v<sub>2</sub> = {v2} m/s nach Norden; beide nähern sich derselben Kreuzung. Wie groß ist der Betrag des Gesamtimpulses der beiden (noch nicht zusammengestoßenen) Fahrzeuge in diesem Moment, in kg·m/s?")),
          steps: X((w) => [
            w("Momentum vektördür: p<sub>1</sub> = {m1} · {v1} = {p1} kg·m/s (doğu), p<sub>2</sub> = {m2} · {v2} = {p2} kg·m/s (kuzey).", "Momentum is a vector: p<sub>1</sub> = {m1} · {v1} = {p1} kg·m/s (east), p<sub>2</sub> = {m2} · {v2} = {p2} kg·m/s (north).", "Der Impuls ist ein Vektor: p<sub>1</sub> = {m1} · {v1} = {p1} kg·m/s (Osten), p<sub>2</sub> = {m2} · {v2} = {p2} kg·m/s (Norden)."),
            w("Dik vektörler Pisagor bağıntısıyla toplanır: p = √(p<sub>1</sub>² + p<sub>2</sub>²) = {P:0} kg·m/s.", "Perpendicular vectors add by Pythagoras: p = √(p<sub>1</sub>² + p<sub>2</sub>²) = {P:0} kg·m/s.", "Senkrechte Vektoren addiert man mit dem Satz des Pythagoras: p = √(p<sub>1</sub>² + p<sub>2</sub>²) = {P:0} kg·m/s."),
          ]),
        },
        { // k2: buzda karşılıklı kayan iki patenci (zıt yön) — toplam momentumun büyüklüğü
          vars: { m1: { values: [45, 50, 55, 60, 65, 70] }, v1: { values: [2, 2.5, 3, 4] }, m2: { values: [45, 50, 55, 60, 65, 70] }, v2: { values: [2, 2.5, 3, 4] }, p1: "m1 * v1", p2: "m2 * v2", P: "abs(p1 - p2)" },
          where: ["P >= 20", "v1 != v2", "m1 != m2", ...ayri(["P", "p1 + p2", "sqrt(p1 * p1 + p2 * p2)", "(m1 + m2) * abs(v1 - v2)", "abs(m1 - m2) * (v1 + v2)"], 1)],
          answer: "P", unit: "kg·m/s", decimals: 1,
          distractors: ["p1 + p2", "sqrt(p1 * p1 + p2 * p2)", "(m1 + m2) * abs(v1 - v2)", "abs(m1 - m2) * (v1 + v2)"],
          figure: figs[2],
          text: X((w) => w("Buz pistinde iki patenci aynı doğru üzerinde karşılıklı kayıyor: soldaki patencinin kütlesi m<sub>1</sub> = {m1} kg, sürati v<sub>1</sub> = {v1} m/s (sağa); sağdakinin kütlesi m<sub>2</sub> = {m2} kg, sürati v<sub>2</sub> = {v2} m/s (sola). İki patenciden oluşan sistemin toplam momentumunun büyüklüğü kaç kg·m/s'dir?",
            "On an ice rink two skaters glide towards each other along the same line: the one on the left has mass m<sub>1</sub> = {m1} kg and speed v<sub>1</sub> = {v1} m/s (to the right); the one on the right has mass m<sub>2</sub> = {m2} kg and speed v<sub>2</sub> = {v2} m/s (to the left). What is the magnitude of the total momentum of the two skaters, in kg·m/s?",
            "Auf einer Eisbahn gleiten zwei Eisläufer auf derselben Geraden aufeinander zu: der linke hat die Masse m<sub>1</sub> = {m1} kg und die Geschwindigkeit v<sub>1</sub> = {v1} m/s (nach rechts), der rechte die Masse m<sub>2</sub> = {m2} kg und v<sub>2</sub> = {v2} m/s (nach links). Wie groß ist der Betrag des Gesamtimpulses der beiden Eisläufer in kg·m/s?")),
          steps: X((w) => [
            w("Sağ yön (+) seçilir: p<sub>1</sub> = +{m1} · {v1} = +{p1} kg·m/s, p<sub>2</sub> = −{m2} · {v2} = −{p2} kg·m/s.", "Take right as (+): p<sub>1</sub> = +{m1} · {v1} = +{p1} kg·m/s, p<sub>2</sub> = −{m2} · {v2} = −{p2} kg·m/s.", "Rechts sei (+): p<sub>1</sub> = +{m1} · {v1} = +{p1} kg·m/s, p<sub>2</sub> = −{m2} · {v2} = −{p2} kg·m/s."),
            w("Zıt yönlü momentumlar birbirinden çıkar: |p| = {=max(p1,p2)} − {=min(p1,p2)} = {P:1} kg·m/s ({if:p1 > p2|sağa|sola} doğru).", "Opposite momenta subtract: |p| = {=max(p1,p2)} − {=min(p1,p2)} = {P:1} kg·m/s ({if:p1 > p2|to the right|to the left}).", "Entgegengesetzte Impulse werden subtrahiert: |p| = {=max(p1,p2)} − {=min(p1,p2)} = {P:1} kg·m/s ({if:p1 > p2|nach rechts|nach links})."),
          ]),
        },
        { // k3: masada aynı yönde yuvarlanan iki bilye — toplam momentum (g → kg)
          vars: { m1: { values: [20, 25, 30, 40, 50] }, v1: { values: [0.4, 0.5, 0.6, 0.8, 1] }, m2: { values: [20, 25, 30, 40, 50] }, v2: { values: [0.4, 0.5, 0.6, 0.8, 1] }, p1: "m1 * v1 / 1000", p2: "m2 * v2 / 1000", P: "p1 + p2" },
          where: ["abs(p1 - p2) >= 0.003", "abs(round(1000 * p1) - 1000 * p1) < 0.000001", "abs(round(1000 * p2) - 1000 * p2) < 0.000001", ...ayri(["P", "abs(p1 - p2)", "sqrt(p1 * p1 + p2 * p2)", "1000 * P", "(m1 + m2) * (v1 + v2) / 1000"], 3)],
          answer: "P", unit: "kg·m/s", decimals: 3,
          distractors: ["abs(p1 - p2)", "sqrt(p1 * p1 + p2 * p2)", "1000 * P", "(m1 + m2) * (v1 + v2) / 1000"],
          figure: figs[3],
          text: X((w) => w("Yatay bir masada m<sub>1</sub> = {m1} g kütleli bir bilye v<sub>1</sub> = {v1} m/s, m<sub>2</sub> = {m2} g kütleli ikinci bir bilye ise aynı doğrultuda ve aynı yönde v<sub>2</sub> = {v2} m/s süratle ilerliyor. İki bilyenin toplam momentumunun büyüklüğü kaç kg·m/s'dir?",
            "On a horizontal table a marble of mass m<sub>1</sub> = {m1} g moves at v<sub>1</sub> = {v1} m/s, and a second marble of mass m<sub>2</sub> = {m2} g moves along the same line in the same direction at v<sub>2</sub> = {v2} m/s. What is the magnitude of the total momentum of the two marbles, in kg·m/s?",
            "Auf einem waagerechten Tisch bewegt sich eine Murmel der Masse m<sub>1</sub> = {m1} g mit v<sub>1</sub> = {v1} m/s, eine zweite Murmel der Masse m<sub>2</sub> = {m2} g auf derselben Geraden in dieselbe Richtung mit v<sub>2</sub> = {v2} m/s. Wie groß ist der Betrag des Gesamtimpulses der beiden Murmeln in kg·m/s?")),
          steps: X((w) => [
            w("Kütleler kilograma çevrilir: p<sub>1</sub> = {=m1/1000} · {v1} = {p1:3} kg·m/s, p<sub>2</sub> = {=m2/1000} · {v2} = {p2:3} kg·m/s.", "Convert the masses to kilograms: p<sub>1</sub> = {=m1/1000} · {v1} = {p1:3} kg·m/s, p<sub>2</sub> = {=m2/1000} · {v2} = {p2:3} kg·m/s.", "Massen in Kilogramm: p<sub>1</sub> = {=m1/1000} · {v1} = {p1:3} kg·m/s, p<sub>2</sub> = {=m2/1000} · {v2} = {p2:3} kg·m/s."),
            w("Aynı yönlü momentumlar toplanır: p = {p1:3} + {p2:3} = {P:3} kg·m/s.", "Momenta in the same direction add: p = {p1:3} + {p2:3} = {P:3} kg·m/s.", "Gleichgerichtete Impulse addieren sich: p = {p1:3} + {p2:3} = {P:3} kg·m/s."),
          ]),
        },
        { // k4: iki dron (dik) — toplam momentumdan B dronunun sürati (ters)
          vars: { m1: { values: [1.2, 1.5, 2] }, v1: { values: [4, 5, 6] }, m2: { values: [0.9, 1.2, 1.5, 2] }, P: { values: [12, 14, 15, 16, 18, 20] }, p1: "m1 * v1", v2: "sqrt(P * P - p1 * p1) / m2" },
          where: ["P >= 1.2 * p1", "v2 >= 3", "v2 <= 16", ...ayri(["v2", "(P - p1) / m2", "sqrt(P * P + p1 * p1) / m2", "P / m2", "sqrt(P * P - p1 * p1)"], 1)],
          answer: "v2", unit: "m/s", decimals: 1,
          distractors: ["(P - p1) / m2", "sqrt(P * P + p1 * p1) / m2", "P / m2", "sqrt(P * P - p1 * p1)"],
          figure: figs[4],
          text: X((w) => w("Aynı yükseklikte yatay uçan iki dron gözlemleniyor: m<sub>A</sub> = {m1} kg kütleli A dronu doğuya doğru v<sub>A</sub> = {v1} m/s, m<sub>B</sub> = {m2} kg kütleli B dronu kuzeye doğru sabit süratle uçuyor. İki dronun toplam momentumunun büyüklüğü {P} kg·m/s olduğuna göre B dronunun sürati kaç m/s'dir?",
            "Two drones flying horizontally at the same height are observed: drone A (m<sub>A</sub> = {m1} kg) flies east at v<sub>A</sub> = {v1} m/s, and drone B (m<sub>B</sub> = {m2} kg) flies north at constant speed. The magnitude of the total momentum of the two drones is {P} kg·m/s. What is the speed of drone B, in m/s?",
            "Zwei Drohnen fliegen waagerecht in gleicher Höhe: Drohne A (m<sub>A</sub> = {m1} kg) fliegt mit v<sub>A</sub> = {v1} m/s nach Osten, Drohne B (m<sub>B</sub> = {m2} kg) mit konstanter Geschwindigkeit nach Norden. Der Betrag des Gesamtimpulses beider Drohnen ist {P} kg·m/s. Wie schnell fliegt Drohne B in m/s?")),
          steps: X((w) => [
            w("p<sub>A</sub> = {m1} · {v1} = {p1} kg·m/s (doğu). Momentumlar dik olduğundan p² = p<sub>A</sub>² + p<sub>B</sub>².", "p<sub>A</sub> = {m1} · {v1} = {p1} kg·m/s (east). The momenta are perpendicular, so p² = p<sub>A</sub>² + p<sub>B</sub>².", "p<sub>A</sub> = {m1} · {v1} = {p1} kg·m/s (Osten). Die Impulse stehen senkrecht, also p² = p<sub>A</sub>² + p<sub>B</sub>²."),
            w("p<sub>B</sub> = √({P}² − {p1}²) = {=sqrt(P*P-p1*p1):2} kg·m/s ⇒ v<sub>B</sub> = p<sub>B</sub> / m<sub>B</sub> = {v2:1} m/s.", "p<sub>B</sub> = √({P}² − {p1}²) = {=sqrt(P*P-p1*p1):2} kg·m/s ⇒ v<sub>B</sub> = p<sub>B</sub> / m<sub>B</sub> = {v2:1} m/s.", "p<sub>B</sub> = √({P}² − {p1}²) = {=sqrt(P*P-p1*p1):2} kg·m/s ⇒ v<sub>B</sub> = p<sub>B</sub> / m<sub>B</sub> = {v2:1} m/s."),
          ]),
        },
        { // k5: robot futbolu — robot ve top karşılıklı; toplamdan topun sürati (ters)
          vars: { mr: { values: [3, 4, 5] }, vr: { values: [1, 1.5, 2] }, vt: { values: [2, 3, 4, 5, 6] }, pr: "mr * vr", P: "pr - 0.45 * vt" },
          where: ["P >= 0.3", ...ayri(["vt", "(pr + P) / 0.45", "P / 0.45", "pr / 0.45", "(pr - P) / mr"], 1)],
          answer: "vt", unit: "m/s", decimals: 1,
          distractors: ["(pr + P) / 0.45", "P / 0.45", "pr / 0.45", "(pr - P) / mr"],
          figure: figs[5],
          text: X((w) => w("Bir robot futbolu maçında m = {mr} kg kütleli bir robot oyuncu v = {vr} m/s süratle sağa doğru giderken, 0,45 kg kütleli top aynı doğru üzerinde ona doğru (sola) yuvarlanıyor. Robot ile toptan oluşan sistemin toplam momentumu sağa doğru {P} kg·m/s olduğuna göre topun sürati kaç m/s'dir?",
            "In a robot football match, a robot player of mass m = {mr} kg moves to the right at v = {vr} m/s while the 0.45 kg ball rolls towards it (to the left) along the same line. The total momentum of the robot–ball system is {P} kg·m/s to the right. What is the speed of the ball, in m/s?",
            "Bei einem Roboterfußballspiel bewegt sich ein Roboterspieler der Masse m = {mr} kg mit v = {vr} m/s nach rechts, während der 0,45 kg schwere Ball auf derselben Geraden auf ihn zu (nach links) rollt. Der Gesamtimpuls des Systems aus Roboter und Ball beträgt {P} kg·m/s nach rechts. Wie schnell ist der Ball in m/s?")),
          steps: X((w) => [
            w("Sağ (+): p<sub>robot</sub> = {mr} · {vr} = {pr} kg·m/s; topun momentumu sola doğrudur: −0,45·v<sub>top</sub>.", "Right (+): p<sub>robot</sub> = {mr} · {vr} = {pr} kg·m/s; the ball's momentum points left: −0.45·v<sub>ball</sub>.", "Rechts (+): p<sub>Roboter</sub> = {mr} · {vr} = {pr} kg·m/s; der Impuls des Balls zeigt nach links: −0,45·v<sub>Ball</sub>."),
            w("{P} = {pr} − 0,45·v<sub>top</sub> ⇒ v<sub>top</sub> = ({pr} − {P}) / 0,45 = {vt:1} m/s.", "{P} = {pr} − 0.45·v<sub>ball</sub> ⇒ v<sub>ball</sub> = ({pr} − {P}) / 0.45 = {vt:1} m/s.", "{P} = {pr} − 0,45·v<sub>Ball</sub> ⇒ v<sub>Ball</sub> = ({pr} − {P}) / 0,45 = {vt:1} m/s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-yuk-dusme-vagon-kolay: yatay giden araca düşey düşen yük; yatay momentum korunur ----------
  { // aile momentum-yuk-dusme
    const { X, FC } = QB.ORTAK;
    const figs = {
      1: (v, f) => { // silodan yük vagonuna kum dökülüyor
        const s = f.svg(340, 200), yz = 170;
        s.add(f.zemin("ray", 14, 326, yz), f.nesne("wagon", 60, 110, 150, 60, ""), f.text(135, 136, "M = " + f.n(v.M) + " t", { halo: true }),
          f.rect(96, 8, 78, 32, "obj"), f.poly([[96, 40], [174, 40], [146, 62], [124, 62]], "obj"),
          f.line(130, 64, 130, 106, "dash"), f.line(135, 64, 135, 106, "dash"), f.line(140, 64, 140, 106, "dash"),
          f.text(150, 86, FC(f, "kum: m = ", "sand: m = ", "Sand: m = ") + f.n(v.m) + " t", { a: "start", halo: true, size: 12 }),
          f.arrow(216, 128, 258, 128, "acc", 8), f.text(260, 110, "v = " + f.n(v.v) + " m/s", { halo: true }), f.text(286, 150, "v' = ?", { halo: true }),
          f.text(36, 24, FC(f, "silo", "silo", "Silo"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // üst geçitten bırakılan çanta kaykaycıya düşüyor
        const s = f.svg(340, 210), yz = 196;
        s.add(f.rect(150, 60, 190, 10, "obj"), f.rect(302, 70, 14, 126, "obj"), f.kisi(196, 60, 40, -1), f.ground(10, 330, yz),
          f.nesne("bag", 160, 78, 22, 20, ""), f.line(171, 100, 171, 124, "dash"),
          f.kisi(171, 186, 52, 1), f.rect(147, 186, 48, 4, "obj", 2), f.circle(155, 192, 3), f.circle(187, 192, 3),
          f.arrow(206, 150, 250, 150, "acc", 8), f.text(232, 136, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }),
          f.text(140, 150, "M = " + f.n(v.mk) + " kg", { a: "end", halo: true, size: 12 }), f.text(190, 88, "m = " + f.n(v.mc) + " kg", { a: "start", halo: true, size: 12 }),
          f.text(250, 176, "v' = ?", { halo: true, size: 12 }), f.text(70, 30, FC(f, "üst geçit", "overpass", "Fußgängerbrücke"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // maden arabasına oluktan kömür düşüyor
        const s = f.svg(340, 190), yz = 160;
        s.add(f.line(10, 20, 330, 20, "ln thick"), f.zemin("ray", 14, 326, yz), f.poly([[230, 20], [262, 20], [214, 62], [190, 62]], "obj"),
          f.circle(200, 76, 4, "obj"), f.circle(208, 88, 4, "obj"), f.circle(198, 98, 4, "obj"),
          f.nesne("wagon", 140, 112, 120, 48, ""), f.text(200, 134, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }),
          f.text(222, 86, FC(f, "kömür: m = ?", "coal: m = ?", "Kohle: m = ?"), { a: "start", halo: true, size: 12 }),
          f.arrow(266, 136, 306, 136, "acc", 8),
          f.text(20, 48, FC(f, "önce: v_1 = ", "before: v_1 = ", "vorher: v_1 = ") + f.n(v.v1) + " m/s", { a: "start", halo: true, size: 12 }),
          f.text(20, 70, FC(f, "sonra: v_2 = ", "after: v_2 = ", "nachher: v_2 = ") + f.n(v.v2) + " m/s", { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // markette alışveriş arabasına raftan su kolisi bırakılıyor
        const s = f.svg(340, 180), yz = 160;
        s.add(f.rect(100, 6, 140, 6, "obj"), f.nesne("crate", 130, 16, 40, 30, ""), f.line(150, 48, 150, 66, "dash"),
          f.poly([[90, 70], [210, 70], [196, 128], [104, 128]], "ghost"), f.line(90, 70, 210, 70), f.line(210, 70, 236, 50), f.line(236, 50, 250, 50, "ln thick"),
          f.line(110, 128, 112, 146), f.line(190, 128, 190, 146), f.circle(112, 152, 7), f.circle(190, 152, 7), f.ground(10, 330, yz),
          f.text(150, 100, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }), f.text(180, 30, "m = " + f.n(v.m) + " kg", { a: "start", halo: true, size: 12 }),
          f.arrow(256, 104, 298, 104, "acc", 8), f.text(276, 88, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }), f.text(276, 128, FC(f, "v' = ?", "v' = ?", "v' = ?"), { halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // buzda kayan kızağa çitten atlayan kedi (düşey)
        const s = f.svg(340, 180), yz = 150;
        s.add(f.zemin("buz", 10, 330, yz), ...[24, 54, 84].map((x) => f.line(x, 54, x, yz, "ln thick")), f.line(18, 66, 92, 66), f.line(18, 100, 92, 100),
          f.nesne("sled", 120, 114, 96, 36, "M = " + f.n(v.M) + " kg"),
          f.rect(148, 54, 36, 16, "obj", 8), f.circle(190, 52, 8, "obj"), f.poly([[185, 46], [188, 38], [192, 45]], "obj"), f.poly([[192, 45], [196, 38], [197, 48]], "obj"),
          f.path("M 148 60 Q 132 50 138 36", "ln"), f.line(166, 74, 166, 108, "dash"),
          f.text(206, 64, FC(f, "kedi: m = ", "cat: m = ", "Katze: m = ") + f.n(v.m) + " kg", { a: "start", halo: true, size: 12 }),
          f.arrow(226, 126, 266, 126, "acc", 8), f.text(276, 104, "v = ?", { halo: true, size: 12 }),
          f.text(240, 24, FC(f, "sonra: v' = ", "after: v' = ", "nachher: v' = ") + f.n(v.v2) + " m/s", { halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-yuk-dusme-vagon-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-yuk-dusme", outcome: "FİZ.12.1.4",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1: silodan vagona kum dökülüyor → yeni hız
          vars: { M: { values: [20, 25, 30, 40] }, v: { values: [2, 2.5, 3, 4] }, m: { values: [5, 10, 15] }, v2: "M * v / (M + m)" },
          where: [...ayri(["v2", "v", "M * v / (M - m)", "m * v / (M + m)", "(M + m) * v / M"], 2)],
          answer: "v2", unit: "m/s", decimals: 2,
          distractors: ["v", "M * v / (M - m)", "m * v / (M + m)", "(M + m) * v / M"],
          figure: figs[1],
          text: X((w) => w("Yatay raylarda v = {v} m/s süratle giden M = {M} ton kütleli boş bir yük vagonu, bir silonun altından geçerken üstüne düşey olarak m = {m} ton kum dökülüyor. Kum vagonda kaldığına ve sürtünmeler ihmal edildiğine göre vagonun yeni sürati kaç m/s olur?",
            "An empty goods wagon of mass M = {M} t runs on horizontal rails at v = {v} m/s. As it passes under a silo, m = {m} t of sand is poured vertically into it. The sand stays in the wagon and friction is neglected. What is the new speed of the wagon, in m/s?",
            "Ein leerer Güterwagen der Masse M = {M} t fährt auf waagerechten Schienen mit v = {v} m/s. Unter einem Silo werden m = {m} t Sand senkrecht in ihn geschüttet. Der Sand bleibt im Wagen, Reibung wird vernachlässigt. Wie groß ist die neue Geschwindigkeit des Wagens in m/s?")),
          steps: X((w) => [
            w("Kum düşey düştüğü için yatay momentumu yoktur; yatayda dış kuvvet olmadığından sistemin yatay momentumu korunur.", "The sand falls vertically, so it has no horizontal momentum; with no horizontal external force, the horizontal momentum of the system is conserved.", "Der Sand fällt senkrecht und hat keinen waagerechten Impuls; ohne waagerechte äußere Kraft bleibt der waagerechte Impuls des Systems erhalten."),
            w("{M} · {v} = ({M} + {m}) · v' ⇒ v' = {=M*v} / {=M+m} = {v2:2} m/s.", "{M} · {v} = ({M} + {m}) · v' ⇒ v' = {=M*v} / {=M+m} = {v2:2} m/s.", "{M} · {v} = ({M} + {m}) · v' ⇒ v' = {=M*v} / {=M+m} = {v2:2} m/s."),
          ]),
        },
        { // k2: üst geçitten bırakılan çantayı yakalayan kaykaycı → yeni hız
          vars: { mk: { values: [45, 50, 55, 60, 70] }, v: { values: [3, 4, 5, 6] }, mc: { values: [3, 4, 5, 6, 8] }, v2: "mk * v / (mk + mc)" },
          where: [...ayri(["v2", "v", "mk * v / (mk - mc)", "mc * v / (mk + mc)", "(mk + mc) * v / mk"], 2)],
          answer: "v2", unit: "m/s", decimals: 2,
          distractors: ["v", "mk * v / (mk - mc)", "mc * v / (mk + mc)", "(mk + mc) * v / mk"],
          figure: figs[2],
          text: X((w) => w("Kaykayıyla birlikte kütlesi M = {mk} kg olan bir genç düz bir yolda v = {v} m/s süratle kayarken, üst geçitteki arkadaşı m = {mc} kg kütleli bir çantayı tam üstüne bırakıyor; genç, düşey doğrultuda gelen çantayı yakalıyor. Sürtünmeler ihmal edildiğine göre gencin çantayla birlikte sürati kaç m/s olur?",
            "A teenager, whose mass together with the skateboard is M = {mk} kg, rolls along a level road at v = {v} m/s. A friend on an overpass drops a bag of mass m = {mc} kg right above, and the teenager catches the bag as it comes down vertically. Neglecting friction, what is the speed of the teenager with the bag, in m/s?",
            "Ein Jugendlicher, der mit Skateboard die Masse M = {mk} kg hat, rollt auf einer ebenen Straße mit v = {v} m/s. Ein Freund auf einer Fußgängerbrücke lässt eine Tasche der Masse m = {mc} kg genau über ihm fallen; der Jugendliche fängt die senkrecht herabfallende Tasche. Wie schnell ist er mit der Tasche, wenn Reibung vernachlässigt wird, in m/s?")),
          steps: X((w) => [
            w("Çanta düşey geldiği için yatay momentum getirmez; yakalama sırasında yatay momentum korunur.", "The bag arrives vertically, so it brings no horizontal momentum; horizontal momentum is conserved during the catch.", "Die Tasche kommt senkrecht und bringt keinen waagerechten Impuls mit; beim Fangen bleibt der waagerechte Impuls erhalten."),
            w("{mk} · {v} = ({mk} + {mc}) · v' ⇒ v' = {=mk*v} / {=mk+mc} = {v2:2} m/s.", "{mk} · {v} = ({mk} + {mc}) · v' ⇒ v' = {=mk*v} / {=mk+mc} = {v2:2} m/s.", "{mk} · {v} = ({mk} + {mc}) · v' ⇒ v' = {=mk*v} / {=mk+mc} = {v2:2} m/s."),
          ]),
        },
        { // k3: maden arabası — hızın azalmasından düşen kömürün kütlesi (ters)
          vars: { M: { values: [200, 250, 300, 400] }, v1: { values: [2, 2.5, 3] }, m: { values: [50, 100, 150, 200] }, v2: "M * v1 / (M + m)" },
          where: ["abs(round(100 * v2) - 100 * v2) < 0.000001", ...ayri(["m", "M * v1 / v2", "M * (v1 - v2) / v1", "M * v2 / v1", "M * (v1 - v2)"], 0)],
          answer: "m", unit: "kg", decimals: 0,
          distractors: ["M * v1 / v2", "M * (v1 - v2) / v1", "M * v2 / v1", "M * (v1 - v2)"],
          figure: figs[3],
          text: X((w) => w("Bir maden ocağında, yatay raylarda v<sub>1</sub> = {v1} m/s süratle giden M = {M} kg kütleli boş bir maden arabası, bir oluğun altından geçerken üstüne düşey olarak kömür düşüyor. Kömür yüklendikten sonra arabanın sürati v<sub>2</sub> = {v2} m/s oluyor. Sürtünmeler ihmal edildiğine göre arabaya kaç kg kömür düşmüştür?",
            "In a mine, an empty mine cart of mass M = {M} kg runs on horizontal rails at v<sub>1</sub> = {v1} m/s. As it passes under a chute, coal falls vertically into it. After loading, the speed of the cart is v<sub>2</sub> = {v2} m/s. Neglecting friction, how many kg of coal fell into the cart?",
            "In einem Bergwerk fährt ein leerer Grubenwagen der Masse M = {M} kg auf waagerechten Schienen mit v<sub>1</sub> = {v1} m/s. Unter einer Rutsche fällt Kohle senkrecht in ihn. Danach fährt der Wagen mit v<sub>2</sub> = {v2} m/s. Wie viel kg Kohle sind (ohne Reibung) in den Wagen gefallen?")),
          steps: X((w) => [
            w("Düşey düşen kömürün yatay momentumu yoktur; yatay momentum korunur: {M} · {v1} = ({M} + m) · {v2}.", "The vertically falling coal has no horizontal momentum; horizontal momentum is conserved: {M} · {v1} = ({M} + m) · {v2}.", "Die senkrecht fallende Kohle hat keinen waagerechten Impuls; der waagerechte Impuls bleibt erhalten: {M} · {v1} = ({M} + m) · {v2}."),
            w("{M} + m = {=M*v1} / {v2} = {=M*v1/v2:0} kg ⇒ m = {m:0} kg.", "{M} + m = {=M*v1} / {v2} = {=M*v1/v2:0} kg ⇒ m = {m:0} kg.", "{M} + m = {=M*v1} / {v2} = {=M*v1/v2:0} kg ⇒ m = {m:0} kg."),
          ]),
        },
        { // k4: alışveriş arabasına su kolisi bırakılıyor — süratin yüzde azalması
          vars: { M: { values: [12, 15, 18, 20] }, v: { values: [1, 1.2, 1.5, 2] }, m: { values: [6, 9, 12] }, pct: "100 * m / (M + m)" },
          where: [...ayri(["pct", "100 * m / M", "100 * M / (M + m)", "50 * m / (M + m)", "100 * (1 - M * M / ((M + m) * (M + m)))"], 1)],
          answer: "pct", unit: "%", decimals: 1,
          distractors: ["100 * m / M", "100 * M / (M + m)", "50 * m / (M + m)", "100 * (1 - M * M / ((M + m) * (M + m)))"],
          figure: figs[4],
          text: X((w) => w("Markette M = {M} kg kütleli bir alışveriş arabası itilip bırakılıyor ve v = {v} m/s süratle kendi kendine ilerliyor. Raftan, arabanın içine düşey olarak m = {m} kg kütleli bir su kolisi bırakılıyor. Sürtünmeler ihmal edildiğine göre arabanın sürati yüzde kaç azalır?",
            "In a supermarket a shopping trolley of mass M = {M} kg is pushed and released, and it rolls on by itself at v = {v} m/s. A pack of water bottles of mass m = {m} kg is dropped vertically from a shelf into the trolley. Neglecting friction, by what percentage does the trolley's speed decrease?",
            "Im Supermarkt wird ein Einkaufswagen der Masse M = {M} kg angeschoben und losgelassen; er rollt mit v = {v} m/s weiter. Aus einem Regal wird ein Wasserkasten der Masse m = {m} kg senkrecht in den Wagen fallen gelassen. Um wie viel Prozent nimmt die Geschwindigkeit des Wagens (ohne Reibung) ab?")),
          steps: X((w) => [
            w("Yatay momentum korunur: {M} · {v} = ({M} + {m}) · v' ⇒ v' = {=M*v/(M+m):2} m/s.", "Horizontal momentum is conserved: {M} · {v} = ({M} + {m}) · v' ⇒ v' = {=M*v/(M+m):2} m/s.", "Der waagerechte Impuls bleibt erhalten: {M} · {v} = ({M} + {m}) · v' ⇒ v' = {=M*v/(M+m):2} m/s."),
            w("Azalma oranı (v − v') / v = m / (M + m) = {m} / {=M+m} ⇒ % {pct:1}.", "Fractional decrease (v − v') / v = m / (M + m) = {m} / {=M+m} ⇒ {pct:1} %.", "Relative Abnahme (v − v') / v = m / (M + m) = {m} / {=M+m} ⇒ {pct:1} %."),
          ]),
        },
        { // k5: buzdaki kızağa düşey atlayan kedi — sonraki hızdan önceki hız (ters)
          vars: { M: { values: [8, 10, 12, 15] }, m: { values: [3, 4, 5] }, v2: { values: [0.8, 1, 1.2, 1.5, 2] }, v: "v2 * (M + m) / M" },
          where: [...ayri(["v", "v2 * M / (M + m)", "v2 * (M + m) / m", "v2 * (M - m) / M", "2 * v2"], 2)],
          answer: "v", unit: "m/s", decimals: 2,
          distractors: ["v2 * M / (M + m)", "v2 * (M + m) / m", "v2 * (M - m) / M", "2 * v2"],
          figure: figs[5],
          text: X((w) => w("Donmuş bir gölün sürtünmesiz kabul edilen buzunda M = {M} kg kütleli bir kızak kendi kendine kayarken, çitin üstünden atlayan m = {m} kg kütleli bir kedi düşey doğrultuda kızağın üstüne iniyor ve orada kalıyor. Kedi indikten sonra kızağın sürati v' = {v2} m/s olduğuna göre kedi inmeden önce kızağın sürati kaç m/s idi?",
            "A sled of mass M = {M} kg glides by itself on the (frictionless) ice of a frozen lake. A cat of mass m = {m} kg jumps from a fence and lands vertically on the sled, where it stays. After the cat lands, the speed of the sled is v' = {v2} m/s. What was the speed of the sled before the cat landed, in m/s?",
            "Ein Schlitten der Masse M = {M} kg gleitet von selbst über das (reibungsfreie) Eis eines zugefrorenen Sees. Eine Katze der Masse m = {m} kg springt von einem Zaun und landet senkrecht auf dem Schlitten, wo sie bleibt. Danach fährt der Schlitten mit v' = {v2} m/s. Wie schnell war der Schlitten, bevor die Katze landete, in m/s?")),
          steps: X((w) => [
            w("Kedinin yatay hızı yoktur; iniş sırasında yatay momentum korunur: M · v = (M + m) · v'.", "The cat has no horizontal velocity; horizontal momentum is conserved during the landing: M · v = (M + m) · v'.", "Die Katze hat keine waagerechte Geschwindigkeit; beim Landen bleibt der waagerechte Impuls erhalten: M · v = (M + m) · v'."),
            w("v = (M + m) · v' / M = {=M+m} · {v2} / {M} = {v:2} m/s.", "v = (M + m) · v' / M = {=M+m} · {v2} / {M} = {v:2} m/s.", "v = (M + m) · v' / M = {=M+m} · {v2} / {M} = {v:2} m/s."),
          ]),
        },
      ],
    });
  }
})();
