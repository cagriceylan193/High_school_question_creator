// FİZİK · bhh (12. sınıf) — yeni kalıplar (#62, aile37-12; iki mc iskeleti tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37-12.js) yeniden hesaplar.
// Yay sistemlerinde π = 3, g = 10 m/s²; sarkaçlı saatlerde (küçük farklar önemli olduğundan) π = 3,14 (metinde belirtilir).
(function () {
  "use strict";

  // ---------- fiz12-bhh-yay-sistemi-acik: seri/paralel yaylar, iki yay arasında kütle (eşdeğer k, T, v/a/x) ----------
  { // aile bhh-yay-sistemi
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const kE = (f, ad, k, u) => ad + " = " + f.n(k) + " " + (u || "N/m");
    const figs = {
      1: (v, f) => { // tavandan seri iki yay + asılı kütle
        const s = f.svg(340, 220), x = 160;
        s.add(f.tavan(x - 50, x + 50, 14), f.yayCiz(x, 14, x, 78, 8, 8), f.dot(x, 80, 3), f.yayCiz(x, 82, x, 146, 8, 8),
          f.nesne("weight", x - 22, 146, 44, 40, ""), f.text(x + 18, 47, kE(f, "k_1", v.k1), { a: "start", halo: true }), f.text(x + 18, 114, kE(f, "k_2", v.k2), { a: "start", halo: true }),
          f.text(x - 30, 172, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }));
        return s;
      },
      2: (v, f) => { // otomobil gövdesi dört yay üzerinde (yandan iki yay görünür)
        const s = f.svg(340, 212);
        s.add(f.path("M 40 88 L 70 88 L 100 52 L 230 52 L 268 88 L 300 88 L 300 112 L 40 112 Z", "obj"), f.text(170, 76, "M = " + f.n(v.M) + " kg", { halo: true }),
          f.yayCiz(90, 112, 90, 150, 6, 7), f.yayCiz(250, 112, 250, 150, 6, 7), f.line(70, 152, 110, 152, "ln thick"), f.line(230, 152, 270, 152, "ln thick"),
          f.circle(90, 166, 14), f.circle(250, 166, 14), f.ground(20, 320, 180),
          f.text(170, 134, FC(f, "her yay: ", "each spring: ", "jede Feder: ") + f.n(v.k) + " kN/m", { halo: true }), f.text(170, 204, FC(f, "(4 yay; 2'si görünüyor)", "(4 springs; 2 visible)", "(4 Federn; 2 sichtbar)"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // hava rayında iki yay arasında kızak
        const s = f.svg(340, 150), yz = 96, xc = 170;
        s.add(f.rect(14, 40, 10, 70, "obj"), f.rect(316, 40, 10, 70, "obj"), f.zemin("plain", 24, 316, yz),
          f.yayCiz(24, yz - 16, xc - 26, yz - 16, 9, 7), f.yayCiz(xc + 26, yz - 16, 316, yz - 16, 9, 7), f.nesne("block", xc - 26, yz - 30, 52, 30, ""),
          f.text(xc, yz - 44, "m = " + f.n(v.m) + " kg", { halo: true }), f.text(80, yz - 38, kE(f, "k_1", v.k1), { halo: true }), f.text(262, yz - 38, kE(f, "k_2", v.k2), { halo: true }),
          f.text(170, 130, FC(f, "hava rayı (sürtünmesiz)", "air track (frictionless)", "Luftkissenbahn (reibungsfrei)"), { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // ikiye kesilen yay → iki yarı paralel
        const s = f.svg(340, 220);
        s.add(f.tavan(40, 100, 14), f.yayCiz(70, 14, 70, 150, 14, 7), f.line(52, 82, 88, 82, "dash"), f.text(96, 82, FC(f, "kesim", "cut", "Schnitt"), { a: "start", cls: "mut", size: 11 }),
          f.text(70, 168, "k_0 = " + f.n(v.k0) + " N/m", { halo: true }), f.arrow(130, 90, 170, 90, "acc", 9),
          f.tavan(196, 292, 14), f.yayCiz(220, 14, 220, 82, 7, 7), f.yayCiz(268, 14, 268, 82, 7, 7), f.line(206, 84, 282, 84, "ln thick"), f.line(244, 84, 244, 104),
          f.nesne("weight", 222, 104, 44, 40, ""), f.text(244, 168, "m = " + f.n(v.m) + " kg", { halo: true }));
        return s;
      },
      5: (v, f) => { // vagon tampon yaylarına çarpıyor
        const s = f.svg(340, 170), yz = 130;
        s.add(f.rect(300, 40, 26, 90, "obj"), f.zemin("ray", 14, 300, yz), f.yayCiz(240, 66, 300, 66, 7, 7), f.yayCiz(240, 104, 300, 104, 7, 7),
          f.rect(234, 58, 6, 16, "obj"), f.rect(234, 96, 6, 16, "obj"),
          f.nesne("wagon", 40, 50, 150, 80, ""), f.text(115, 80, "m = " + f.n(v.mt) + " t", { halo: true }), f.arrow(196, 36, 236, 36, "acc", 9), f.text(150, 30, "v = " + f.n(v.v) + " m/s", { halo: true }),
          f.text(190, 154, FC(f, "her yay: ", "each spring: ", "jede Feder: ") + f.n(v.k) + " kN/m", { halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-yay-sistemi-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-yay-sistemi",
      type: "yazili",
      parts: [
        P("N/m", "ke", 1, ["Yay sisteminin eşdeğer yay sabiti kaç N/m'dir?", "What is the equivalent spring constant of the spring system, in N/m?", "Wie groß ist die Ersatzfederkonstante des Federsystems in N/m?"],
          ["Seri bağlı yaylarda kuvvet aynıdır, uzamalar toplanır: 1/k<sub>eş</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> ⇒ k<sub>eş</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {k1} · {k2} / {=k1+k2} = {ke:1} N/m.", "In series the force is the same and the extensions add: 1/k<sub>eq</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> ⇒ k<sub>eq</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {k1} · {k2} / {=k1+k2} = {ke:1} N/m.", "In Reihe ist die Kraft gleich, die Dehnungen addieren sich: 1/k<sub>ers</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> ⇒ k<sub>ers</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {k1} · {k2} / {=k1+k2} = {ke:1} N/m."]),
        P("s", "T", 2, ["Cisim düşey doğrultuda salındırılırsa periyodu kaç saniye olur? (π = 3)", "If the body oscillates vertically, what is its period, in seconds? (π = 3)", "Welche Periodendauer in Sekunden hat der Körper, wenn er senkrecht schwingt? (π = 3)"],
          ["T = 2π√(m / k<sub>eş</sub>) = 2 · 3 · √({m} / {ke:1}) = {T:2} s.", "T = 2π√(m / k<sub>eq</sub>) = 2 · 3 · √({m} / {ke:1}) = {T:2} s.", "T = 2π√(m / k<sub>ers</sub>) = 2 · 3 · √({m} / {ke:1}) = {T:2} s."]),
        P("cm", "x", 1, ["Cisim dengedeyken yay sistemi toplam kaç cm uzamıştır? (g = 10 m/s²)", "When the body hangs at rest, by how many cm is the spring system stretched in total? (g = 10 m/s²)", "Um wie viele cm ist das Federsystem insgesamt gedehnt, wenn der Körper ruhig hängt? (g = 10 m/s²)"],
          ["Dengede k<sub>eş</sub>·x = m·g ⇒ x = {m} · 10 / {ke:1} = {=x/100:3} m = {x:1} cm. (Her yayda da aynı {=m*10} N kuvvet vardır: x<sub>1</sub> = {=m*1000/k1:1} cm, x<sub>2</sub> = {=m*1000/k2:1} cm.)", "At equilibrium k<sub>eq</sub>·x = m·g ⇒ x = {m} · 10 / {ke:1} = {=x/100:3} m = {x:1} cm. (Each spring carries the same {=m*10} N: x<sub>1</sub> = {=m*1000/k1:1} cm, x<sub>2</sub> = {=m*1000/k2:1} cm.)", "Im Gleichgewicht gilt k<sub>ers</sub>·x = m·g ⇒ x = {m} · 10 / {ke:1} = {=x/100:3} m = {x:1} cm. (Jede Feder trägt dieselben {=m*10} N: x<sub>1</sub> = {=m*1000/k1:1} cm, x<sub>2</sub> = {=m*1000/k2:1} cm.)"]),
      ],
      scenarios: [
        { // k1: tavandan seri iki yay, asılı kütle
          vars: { k1: { values: [100, 200, 300, 400] }, k2: { values: [100, 200, 300, 600] }, m: { values: [0.5, 1, 2, 3] }, ke: "k1 * k2 / (k1 + k2)", T: "6 * sqrt(m / ke)", x: "m * 10 / ke * 100" },
          where: ["x <= 40"], figure: figs[1],
          text: X((w) => w("Yay sabitleri k<sub>1</sub> = {k1} N/m ve k<sub>2</sub> = {k2} N/m olan iki hafif yay uç uca eklenerek tavana asılmış, alttaki yayın ucuna m = {m} kg kütleli bir cisim bağlanmıştır. Aşağıdaki soruları cevaplayınız.",
            "Two light springs with spring constants k<sub>1</sub> = {k1} N/m and k<sub>2</sub> = {k2} N/m are joined end to end and hung from the ceiling; a body of mass m = {m} kg is attached to the lower spring. Answer the questions below.",
            "Zwei leichte Federn mit den Federkonstanten k<sub>1</sub> = {k1} N/m und k<sub>2</sub> = {k2} N/m sind hintereinander an der Decke aufgehängt; an der unteren Feder hängt ein Körper der Masse m = {m} kg. Beantworte die folgenden Fragen.")),
        },
        { // k2: otomobil süspansiyonu, dört paralel yay; f ve v_maks
          vars: { M: { values: [1000, 1200, 1600, 2000] }, k: { values: [20, 30, 40, 50] }, A: { values: [2, 3, 4, 5] }, ke: "4 * k", T: "6 * sqrt(M / (ke * 1000))", fr: "1 / T", vm: "6 / T * A" },
          figure: figs[2],
          text: X((w) => w("Kütlesi M = {M} kg olan bir otomobilin gövdesi, her birinin yay sabiti k = {k} kN/m olan dört süspansiyon yayı üzerinde durmaktadır (gövde dört yaya eşit biçimde yaslanır, amortisörler sökülmüştür). Gövde bir tümsekten sonra A = {A} cm genlikle düşey salınım yapıyor. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "The body of a car of mass M = {M} kg rests on four suspension springs, each with spring constant k = {k} kN/m (the body rests equally on the four springs; the shock absorbers have been removed). After a bump the body oscillates vertically with amplitude A = {A} cm. (π = 3) Answer the questions below.",
            "Die Karosserie eines Autos der Masse M = {M} kg ruht auf vier Federn mit je k = {k} kN/m (sie stützt sich gleichmäßig auf alle vier; die Stoßdämpfer sind ausgebaut). Nach einer Bodenwelle schwingt die Karosserie senkrecht mit der Amplitude A = {A} cm. (π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("kN/m", "ke", 0, ["Dört yayın eşdeğer yay sabiti kaç kN/m'dir?", "What is the equivalent spring constant of the four springs, in kN/m?", "Wie groß ist die Ersatzfederkonstante der vier Federn in kN/m?"],
              ["Yaylar yan yana (paralel) olduğundan uzamaları aynıdır, kuvvetler toplanır: k<sub>eş</sub> = 4·k = 4 · {k} = {ke} kN/m.", "The springs are side by side (parallel), so they stretch equally and their forces add: k<sub>eq</sub> = 4·k = 4 · {k} = {ke} kN/m.", "Die Federn sind parallel, also gleich gedehnt, und ihre Kräfte addieren sich: k<sub>ers</sub> = 4·k = 4 · {k} = {ke} kN/m."]),
            P("Hz", "fr", 2, ["Gövdenin salınım frekansı kaç Hz'dir?", "What is the oscillation frequency of the body, in Hz?", "Welche Schwingungsfrequenz in Hz hat die Karosserie?"],
              ["T = 2π√(M / k<sub>eş</sub>) = 6 · √({M} / {=ke*1000}) = {T:3} s; f = 1 / T = {fr:2} Hz.", "T = 2π√(M / k<sub>eq</sub>) = 6 · √({M} / {=ke*1000}) = {T:3} s; f = 1 / T = {fr:2} Hz.", "T = 2π√(M / k<sub>ers</sub>) = 6 · √({M} / {=ke*1000}) = {T:3} s; f = 1 / T = {fr:2} Hz."]),
            P("cm/s", "vm", 1, ["Gövdenin salınım sırasındaki en büyük düşey sürati kaç cm/s'dir?", "What is the greatest vertical speed of the body during the oscillation, in cm/s?", "Wie groß ist die größte senkrechte Geschwindigkeit der Karosserie beim Schwingen in cm/s?"],
              ["ω = 2π / T = 6 / {T:3} = {=6/T:2} rad/s; v<sub>maks</sub> = ω·A = {=6/T:2} · {A} = {vm:1} cm/s (denge konumundan geçerken).", "ω = 2π / T = 6 / {T:3} = {=6/T:2} rad/s; v<sub>max</sub> = ω·A = {=6/T:2} · {A} = {vm:1} cm/s (passing through equilibrium).", "ω = 2π / T = 6 / {T:3} = {=6/T:2} rad/s; v<sub>max</sub> = ω·A = {=6/T:2} · {A} = {vm:1} cm/s (beim Durchgang durch die Gleichgewichtslage)."]),
          ],
        },
        { // k3: hava rayında iki duvar arasında iki yaya bağlı kızak; a_maks
          vars: { k1: { values: [20, 30, 40, 50, 60] }, k2: { values: [20, 30, 40, 50, 60] }, m: { values: [0.2, 0.3, 0.5] }, A: { values: [4, 5, 6] }, ke: "k1 + k2", T: "6 * sqrt(m / ke)", am: "ke / m * A / 100" },
          figure: figs[3],
          text: X((w) => w("Sürtünmesiz bir hava rayındaki m = {m} kg kütleli kızak, iki yanındaki duvarlara k<sub>1</sub> = {k1} N/m ve k<sub>2</sub> = {k2} N/m yay sabitli iki yayla bağlıdır; dengede iki yay da gerilmemiştir. Kızak dengeden A = {A} cm çekilip bırakılıyor. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "A glider of mass m = {m} kg on a frictionless air track is tied to the walls on both sides by two springs with k<sub>1</sub> = {k1} N/m and k<sub>2</sub> = {k2} N/m; at equilibrium neither spring is stretched. The glider is pulled A = {A} cm from equilibrium and released. (π = 3) Answer the questions below.",
            "Ein Gleiter der Masse m = {m} kg auf einer reibungsfreien Luftkissenbahn ist mit zwei Federn (k<sub>1</sub> = {k1} N/m, k<sub>2</sub> = {k2} N/m) an den Wänden auf beiden Seiten befestigt; im Gleichgewicht ist keine Feder gespannt. Der Gleiter wird um A = {A} cm ausgelenkt und losgelassen. (π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("N/m", "ke", 0, ["Kızağa etki eden yayların eşdeğer yay sabiti kaç N/m'dir?", "What is the equivalent spring constant acting on the glider, in N/m?", "Wie groß ist die auf den Gleiter wirkende Ersatzfederkonstante in N/m?"],
              ["Kızak x kadar kayınca bir yay x kadar uzar, öteki x kadar kısalır; iki kuvvet de dengeye doğrudur: F = −(k<sub>1</sub> + k<sub>2</sub>)·x ⇒ k<sub>eş</sub> = {k1} + {k2} = {ke} N/m.", "When the glider moves by x, one spring stretches and the other is compressed by x; both forces point back to equilibrium: F = −(k<sub>1</sub> + k<sub>2</sub>)·x ⇒ k<sub>eq</sub> = {k1} + {k2} = {ke} N/m.", "Verschiebt sich der Gleiter um x, wird eine Feder um x gedehnt, die andere um x gestaucht; beide Kräfte zeigen zur Gleichgewichtslage: F = −(k<sub>1</sub> + k<sub>2</sub>)·x ⇒ k<sub>ers</sub> = {k1} + {k2} = {ke} N/m."]),
            P("s", "T", 2, ["Salınımın periyodu kaç saniyedir?", "What is the period of the oscillation, in seconds?", "Wie groß ist die Periodendauer der Schwingung in Sekunden?"],
              ["T = 2π√(m / k<sub>eş</sub>) = 6 · √({m} / {ke}) = {T:2} s.", "T = 2π√(m / k<sub>eq</sub>) = 6 · √({m} / {ke}) = {T:2} s.", "T = 2π√(m / k<sub>ers</sub>) = 6 · √({m} / {ke}) = {T:2} s."]),
            P("m/s²", "am", 2, ["Kızağın ivmesinin en büyük değeri kaç m/s²'dir?", "What is the largest value of the glider's acceleration, in m/s²?", "Wie groß ist der größte Betrag der Beschleunigung des Gleiters in m/s²?"],
              ["İvme uç noktalarda en büyüktür: a<sub>maks</sub> = k<sub>eş</sub>·A / m = {ke} · {=A/100} / {m} = {am:2} m/s².", "The acceleration is greatest at the turning points: a<sub>max</sub> = k<sub>eq</sub>·A / m = {ke} · {=A/100} / {m} = {am:2} m/s².", "Die Beschleunigung ist an den Umkehrpunkten am größten: a<sub>max</sub> = k<sub>ers</sub>·A / m = {ke} · {=A/100} / {m} = {am:2} m/s²."]),
          ],
        },
        { // k4: ikiye kesilen yayın yarıları paralel; k_yarım, T, statik uzama
          vars: { k0: { values: [100, 150, 200, 300] }, m: { values: [1, 2, 3, 4] }, kh: "2 * k0", ke: "2 * kh", T: "6 * sqrt(m / ke)", x: "m * 10 / ke * 100" },
          figure: figs[4],
          text: X((w) => w("Yay sabiti k<sub>0</sub> = {k0} N/m olan hafif ve düzgün bir yay tam ortasından kesilerek iki eşit parçaya ayrılıyor. Parçalar tavana yan yana asılıyor, alt uçları hafif bir çubukla birleştiriliyor ve çubuğun ortasına m = {m} kg kütleli bir cisim asılıyor (iki parça eşit uzar). (π = 3; g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A light uniform spring with spring constant k<sub>0</sub> = {k0} N/m is cut exactly in the middle into two equal pieces. The pieces are hung side by side from the ceiling, their lower ends are joined by a light bar, and a body of mass m = {m} kg hangs from the middle of the bar (both pieces stretch equally). (π = 3; g = 10 m/s²) Answer the questions below.",
            "Eine leichte, gleichmäßige Feder mit k<sub>0</sub> = {k0} N/m wird genau in der Mitte in zwei gleiche Stücke geteilt. Die Stücke werden nebeneinander an die Decke gehängt, ihre unteren Enden mit einer leichten Stange verbunden, und an der Stangenmitte hängt ein Körper der Masse m = {m} kg (beide Stücke dehnen sich gleich). (π = 3; g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("N/m", "kh", 0, ["Yarım yay parçalarından birinin yay sabiti kaç N/m'dir?", "What is the spring constant of one half-piece, in N/m?", "Wie groß ist die Federkonstante eines halben Stücks in N/m?"],
              ["Aynı kuvvetle yarım yay, bütün yayın yarısı kadar uzar; yay sabiti uzunlukla ters orantılıdır: k<sub>yarım</sub> = 2·k<sub>0</sub> = {kh} N/m.", "Under the same force a half-spring stretches half as much as the whole spring; the spring constant is inversely proportional to the length: k<sub>half</sub> = 2·k<sub>0</sub> = {kh} N/m.", "Bei gleicher Kraft dehnt sich eine halbe Feder nur halb so weit; die Federkonstante ist umgekehrt proportional zur Länge: k<sub>halb</sub> = 2·k<sub>0</sub> = {kh} N/m."]),
            P("s", "T", 2, ["Yeni düzenekte cismin düşey salınım periyodu kaç saniyedir?", "What is the period of vertical oscillation of the body in the new arrangement, in seconds?", "Welche Periodendauer in Sekunden hat die senkrechte Schwingung des Körpers in der neuen Anordnung?"],
              ["İki yarım paralel: k<sub>eş</sub> = 2 · {kh} = {ke} N/m. T = 2π√(m / k<sub>eş</sub>) = 6 · √({m} / {ke}) = {T:2} s.", "Two halves in parallel: k<sub>eq</sub> = 2 · {kh} = {ke} N/m. T = 2π√(m / k<sub>eq</sub>) = 6 · √({m} / {ke}) = {T:2} s.", "Zwei Hälften parallel: k<sub>ers</sub> = 2 · {kh} = {ke} N/m. T = 2π√(m / k<sub>ers</sub>) = 6 · √({m} / {ke}) = {T:2} s."]),
            P("cm", "x", 1, ["Cisim dengedeyken yay parçaları kaç cm uzamıştır?", "When the body hangs at rest, by how many cm are the spring pieces stretched?", "Um wie viele cm sind die Federstücke gedehnt, wenn der Körper ruhig hängt?"],
              ["k<sub>eş</sub>·x = m·g ⇒ x = {m} · 10 / {ke} = {=x/100:4} m = {x:1} cm.", "k<sub>eq</sub>·x = m·g ⇒ x = {m} · 10 / {ke} = {=x/100:4} m = {x:1} cm.", "k<sub>ers</sub>·x = m·g ⇒ x = {m} · 10 / {ke} = {=x/100:4} m = {x:1} cm."]),
          ],
        },
        { // k5: vagon iki paralel tampon yayına çarpıyor; temas süresi ve en büyük sıkışma
          vars: { mt: { values: [10, 15, 20] }, k: { values: [200, 300, 400, 500] }, v: { values: [0.5, 1, 1.5, 2] }, ke: "2 * k", T: "6 * sqrt(mt * 1000 / (ke * 1000))", tc: "T / 2", xm: "v * sqrt(mt / ke) * 100" },
          figure: figs[5],
          text: X((w) => w("Kütlesi m = {mt} t olan bir yük vagonu, raylı yolun sonundaki duvara takılı, her birinin yay sabiti k = {k} kN/m olan iki paralel tampon yayına v = {v} m/s süratle çarpıyor. Sürtünmeyi ve yayların kütlesini ihmal ediniz; vagon yaylara değdiği sürece basit harmonik hareket yapar. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "A freight wagon of mass m = {mt} t hits two parallel buffer springs, each with k = {k} kN/m, mounted on the wall at the end of the track, with speed v = {v} m/s. Neglect friction and the mass of the springs; while the wagon touches the springs it performs simple harmonic motion. (π = 3) Answer the questions below.",
            "Ein Güterwagen der Masse m = {mt} t prallt mit v = {v} m/s auf zwei parallele Pufferfedern mit je k = {k} kN/m, die an der Wand am Gleisende befestigt sind. Reibung und Federmasse vernachlässigen; solange der Wagen die Federn berührt, schwingt er harmonisch. (π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("kN/m", "ke", 0, ["Tampon yaylarının eşdeğer yay sabiti kaç kN/m'dir?", "What is the equivalent spring constant of the buffer springs, in kN/m?", "Wie groß ist die Ersatzfederkonstante der Pufferfedern in kN/m?"],
              ["İki yay aynı anda aynı miktar sıkışır (paralel): k<sub>eş</sub> = 2 · {k} = {ke} kN/m.", "Both springs are compressed by the same amount at the same time (parallel): k<sub>eq</sub> = 2 · {k} = {ke} kN/m.", "Beide Federn werden gleichzeitig gleich weit gestaucht (parallel): k<sub>ers</sub> = 2 · {k} = {ke} kN/m."]),
            P("s", "tc", 2, ["Vagon yaylarla kaç saniye temas hâlinde kalır?", "For how many seconds is the wagon in contact with the springs?", "Wie viele Sekunden lang berührt der Wagen die Federn?"],
              ["Vagon dengeden (yayın serbest ucundan) girer, en büyük sıkışmaya gidip geri döner ve yine dengeden ayrılır: yarım periyot. T = 2π√(m / k<sub>eş</sub>) = 6 · √({=mt*1000} / {=ke*1000}) = {T:3} s; t = T / 2 = {tc:2} s.", "The wagon enters at equilibrium (the free end of the springs), goes to maximum compression, comes back and leaves at equilibrium again: half a period. T = 2π√(m / k<sub>eq</sub>) = 6 · √({=mt*1000} / {=ke*1000}) = {T:3} s; t = T / 2 = {tc:2} s.", "Der Wagen trifft in der Gleichgewichtslage (am freien Federende) auf, läuft bis zur größten Stauchung, kehrt um und löst sich wieder in der Gleichgewichtslage: eine halbe Periode. T = 2π√(m / k<sub>ers</sub>) = 6 · √({=mt*1000} / {=ke*1000}) = {T:3} s; t = T / 2 = {tc:2} s."]),
            P("cm", "xm", 1, ["Yaylar en çok kaç cm sıkışır?", "What is the maximum compression of the springs, in cm?", "Wie stark werden die Federn höchstens gestaucht, in cm?"],
              ["Çarpma hızı, salınımın en büyük hızıdır: v = ω·A ⇒ A = v / ω = v·√(m / k<sub>eş</sub>) = {v} · √({=mt*1000} / {=ke*1000}) = {=xm/100:3} m = {xm:1} cm.", "The impact speed is the maximum speed of the oscillation: v = ω·A ⇒ A = v / ω = v·√(m / k<sub>eq</sub>) = {v} · √({=mt*1000} / {=ke*1000}) = {=xm/100:3} m = {xm:1} cm.", "Die Aufprallgeschwindigkeit ist die größte Geschwindigkeit der Schwingung: v = ω·A ⇒ A = v / ω = v·√(m / k<sub>ers</sub>) = {v} · √({=mt*1000} / {=ke*1000}) = {=xm/100:3} m = {xm:1} cm."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-bhh-sarkac-saat-acik: sarkaçlı saatler — g ve L değişince günlük geri kalma, boy düzeltmesi ----------
  { // aile bhh-sarkac-saat
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // sarkaçlı saat kasası: x orta, y üst; Lp sarkaç boyu (px)
    const saat = (f, x, y, Lp) => f.rect(x - 34, y, 68, Lp + 70, "obj", 6) + f.circle(x, y + 22, 16) + f.line(x, y + 22, x, y + 11) + f.line(x, y + 22, x + 8, y + 26) +
      f.sarkac({ px: x, py: y + 46, L: Lp, aci: 9, r: 8, tavanW: 22 });
    const figs = {
      1: (v, f) => { // deniz kıyısı → dağ evi
        const s = f.svg(340, 210);
        s.add(saat(f, 60, 20, 90), f.line(14, 196, 326, 196, "ln"), f.text(60, 190, FC(f, "deniz seviyesi", "sea level", "Meeresspiegel"), { cls: "mut", size: 11 }),
          f.poly([[186, 196], [258, 60], [330, 196]]), f.rect(244, 46, 28, 16, "obj", 2), f.arrow(102, 34, 234, 48, "acc", 9),
          f.dimV(174, 60, 196, "h = " + f.n(v.h) + " km", true, true), f.line(174, 60, 244, 60, "dash"));
        return s;
      },
      2: (v, f) => { // pirinç/çelik çubuklu sarkaç, sıcaklık artışı
        const s = f.svg(340, 210), Lp = 60 + v.L0 * 60;
        s.add(saat(f, 110, 14, Lp), f.termometre(250, 30, 100, 0.7, ""), f.text(250, 168, "ΔT = +" + f.n(v.dT) + " °C", { halo: true }),
          f.text(250, 194, FC(f, v.mt === 1 ? "çelik çubuk" : "pirinç çubuk", v.mt === 1 ? "steel rod" : "brass rod", v.mt === 1 ? "Stahlstab" : "Messingstab"), { cls: "mut" }));
        return s;
      },
      3: (v, f) => { // geri kalan saat: günde Δt saniye
        const s = f.svg(340, 210);
        s.add(saat(f, 110, 14, 110), f.dimV(160, 60, 170, "L = " + f.n(v.L) + " m", false, true), f.text(230, 40, "−" + f.n(v.d) + " s / " + FC(f, "gün", "day", "Tag"), { a: "start", halo: true }));
        return s;
      },
      4: (v, f) => { // Dünya: A yerinden B yerine
        const s = f.svg(340, 210), cx = 220, cy = 105, R = 80;
        s.add(saat(f, 50, 30, 80), f.circle(cx, cy, R), f.path(`M ${cx - R} ${cy} Q ${cx} ${cy + 28} ${cx + R} ${cy}`, "dash"), f.line(cx, cy - R - 10, cx, cy + R + 10, "thin"),
          f.dot(cx, cy - R, 4), f.dot(cx + 40, cy + 14, 4), f.text(cx, cy - R - 8, "A: g = " + f.n(v.gA) + " m/s²", { halo: true, size: 11 }),
          f.text(cx, cy + 46, "B: g = " + f.n(v.gB) + " m/s²", { halo: true, size: 11 }), f.arrow(cx + 8, cy - R + 8, cx + 36, cy + 6, "acc", 8));
        return s;
      },
      5: (v, f) => { // fazla uzun takılmış sarkaç
        const s = f.svg(340, 210);
        s.add(saat(f, 110, 14, 110), f.dimV(160, 60, 170, "L = " + f.n(v.L0) + " m + " + f.n(v.dL) + " mm", false, true),
          f.text(230, 40, "g = " + f.n(9.8) + " m/s²", { a: "start", halo: true }));
        return s;
      },
    };
    const GUN = 86400;
    QB.add({
      id: "fiz12-bhh-sarkac-saat-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-sarkac-saat",
      type: "yazili",
      parts: [
        P("m/s²", "g2", 3, ["Dağ evinde yerçekimi ivmesi kaç m/s²'dir?", "What is the gravitational acceleration at the mountain hut, in m/s²?", "Wie groß ist die Fallbeschleunigung an der Berghütte in m/s²?"],
          ["g ∝ 1/r²: g′ = g<sub>0</sub>·(R / (R + h))² = 9,8 · (6400 / {=6400+h})² = {g2:3} m/s².", "g ∝ 1/r²: g′ = g<sub>0</sub>·(R / (R + h))² = 9.8 · (6400 / {=6400+h})² = {g2:3} m/s².", "g ∝ 1/r²: g′ = g<sub>0</sub>·(R / (R + h))² = 9,8 · (6400 / {=6400+h})² = {g2:3} m/s²."]),
        P("s", "T2", 4, ["Dağ evinde sarkacın periyodu kaç saniyedir?", "What is the period of the pendulum at the mountain hut, in seconds?", "Wie groß ist die Periodendauer des Pendels an der Berghütte in Sekunden?"],
          ["T ∝ 1/√g: T′ = T<sub>0</sub>·√(g<sub>0</sub> / g′) = 2 · √(9,8 / {g2:3}) = 2 · (R + h)/R = {T2:4} s.", "T ∝ 1/√g: T′ = T<sub>0</sub>·√(g<sub>0</sub> / g′) = 2 · √(9.8 / {g2:3}) = 2 · (R + h)/R = {T2:4} s.", "T ∝ 1/√g: T′ = T<sub>0</sub>·√(g<sub>0</sub> / g′) = 2 · √(9,8 / {g2:3}) = 2 · (R + h)/R = {T2:4} s."]),
        P("s", "loss", 1, ["Saat dağ evinde bir günde (86 400 s) kaç saniye geri kalır?", "How many seconds does the clock lose at the mountain hut in one day (86 400 s)?", "Wie viele Sekunden geht die Uhr an der Berghütte an einem Tag (86 400 s) nach?"],
          ["Saat her salınımı 2 s sayar. Bir günde {=86400/T2:1} salınım olur, saat 2 · {=86400/T2:1} = {=172800/T2:1} s gösterir: geri kalma 86 400 − {=172800/T2:1} = {loss:1} s.", "The clock counts every swing as 2 s. In one day there are {=86400/T2:1} swings, so it shows 2 · {=86400/T2:1} = {=172800/T2:1} s: it loses 86 400 − {=172800/T2:1} = {loss:1} s.", "Die Uhr zählt jede Schwingung als 2 s. An einem Tag gibt es {=86400/T2:1} Schwingungen, sie zeigt also 2 · {=86400/T2:1} = {=172800/T2:1} s an: Sie geht 86 400 − {=172800/T2:1} = {loss:1} s nach."]),
      ],
      scenarios: [
        { // k1: deniz kıyısında doğru giden saat dağ evine taşınıyor (g yükseklikle azalır)
          vars: { h: { values: [1, 1.5, 2, 2.5, 3] }, g2: "9.8 * (6400 / (6400 + h)) ^ 2", T2: "2 * sqrt(9.8 / g2)", loss: `${GUN} * (1 - 2 / T2)` },
          figure: figs[1],
          text: X((w) => w("Deniz kıyısında (g<sub>0</sub> = 9,8 m/s²) tam doğru giden, periyodu T<sub>0</sub> = 2 s olan sarkaçlı bir duvar saati, h = {h} km yükseklikteki bir dağ evine taşınıyor. Dünya'nın yarıçapı R = 6400 km'dir; sıcaklık değişmiyor. Aşağıdaki soruları cevaplayınız.",
            "A pendulum wall clock with period T<sub>0</sub> = 2 s that keeps perfect time at the seaside (g<sub>0</sub> = 9.8 m/s²) is taken to a mountain hut at height h = {h} km. The radius of the Earth is R = 6400 km; the temperature does not change. Answer the questions below.",
            "Eine Pendel-Wanduhr mit der Periodendauer T<sub>0</sub> = 2 s, die an der Küste (g<sub>0</sub> = 9,8 m/s²) genau geht, wird zu einer Berghütte in h = {h} km Höhe gebracht. Der Erdradius beträgt R = 6400 km; die Temperatur ändert sich nicht. Beantworte die folgenden Fragen.")),
        },
        { // k2: yaz sıcağında sarkaç çubuğu uzuyor (ısıl genleşme)
          vars: { L0: { values: [0.5, 0.8, 1] }, mt: { values: [1, 2] }, al: "if(mt == 1, 12, 19)", dT: { values: [10, 15, 20, 25] }, T0: "2 * 3.14 * sqrt(L0 / 9.8)",
            dL: "L0 * al * dT / 1000", dTp: "T0 * (sqrt(1 + al * 1e-6 * dT) - 1) * 1000", loss: `${GUN} * (1 - 1 / sqrt(1 + al * 1e-6 * dT))` },
          figure: figs[2],
          text: X((w) => w("Bir sarkaçlı saatin {if:mt == 1|çelik|pirinç} çubuklu sarkacının boyu 20 °C'de L<sub>0</sub> = {L0} m'dir ve saat bu sıcaklıkta tam doğru gitmektedir. Yaz günü odanın sıcaklığı ΔT = {dT} °C artıyor. ({if:mt == 1|Çeliğin|Pirincin} boyca genleşme katsayısı α = {al}·10⁻⁶ 1/°C; g = 9,8 m/s²; π = 3,14) Aşağıdaki soruları cevaplayınız.",
            "The {if:mt == 1|steel|brass} rod pendulum of a pendulum clock is L<sub>0</sub> = {L0} m long at 20 °C, and at this temperature the clock keeps perfect time. On a summer day the room temperature rises by ΔT = {dT} °C. (Linear expansion coefficient of {if:mt == 1|steel|brass} α = {al}·10⁻⁶ 1/°C; g = 9.8 m/s²; π = 3.14) Answer the questions below.",
            "Das Pendel einer Pendeluhr mit {if:mt == 1|Stahlstange|Messingstange} ist bei 20 °C L<sub>0</sub> = {L0} m lang, und bei dieser Temperatur geht die Uhr genau. An einem Sommertag steigt die Raumtemperatur um ΔT = {dT} °C. (Längenausdehnungskoeffizient von {if:mt == 1|Stahl|Messing} α = {al}·10⁻⁶ 1/°C; g = 9,8 m/s²; π = 3,14) Beantworte die folgenden Fragen.")),
          parts: [
            P("mm", "dL", 3, ["Sarkacın boyu kaç mm uzar?", "By how many mm does the pendulum get longer?", "Um wie viele mm wird das Pendel länger?"],
              ["ΔL = L<sub>0</sub>·α·ΔT = {L0} · {al}·10⁻⁶ · {dT} = {=dL/1000:7} m = {dL:3} mm.", "ΔL = L<sub>0</sub>·α·ΔT = {L0} · {al}·10⁻⁶ · {dT} = {=dL/1000:7} m = {dL:3} mm.", "ΔL = L<sub>0</sub>·α·ΔT = {L0} · {al}·10⁻⁶ · {dT} = {=dL/1000:7} m = {dL:3} mm."]),
            P("ms", "dTp", 3, ["Sarkacın periyodu kaç milisaniye uzar?", "By how many milliseconds does the period of the pendulum increase?", "Um wie viele Millisekunden wird die Periodendauer länger?"],
              ["T<sub>0</sub> = 2π√(L<sub>0</sub>/g) = 2 · 3,14 · √({L0} / 9,8) = {T0:4} s. T′ = T<sub>0</sub>·√(1 + α·ΔT) olduğundan ΔT<sub>p</sub> = {T0:4} · (√(1 + {=al*dT/1000:4}·10⁻³) − 1) ≈ {dTp:3} ms.", "T<sub>0</sub> = 2π√(L<sub>0</sub>/g) = 2 · 3.14 · √({L0} / 9.8) = {T0:4} s. Since T′ = T<sub>0</sub>·√(1 + α·ΔT), the increase is {T0:4} · (√(1 + {=al*dT/1000:4}·10⁻³) − 1) ≈ {dTp:3} ms.", "T<sub>0</sub> = 2π√(L<sub>0</sub>/g) = 2 · 3,14 · √({L0} / 9,8) = {T0:4} s. Wegen T′ = T<sub>0</sub>·√(1 + α·ΔT) beträgt die Zunahme {T0:4} · (√(1 + {=al*dT/1000:4}·10⁻³) − 1) ≈ {dTp:3} ms."]),
            P("s", "loss", 1, ["Saat bir günde (86 400 s) kaç saniye geri kalır?", "How many seconds does the clock lose in one day (86 400 s)?", "Wie viele Sekunden geht die Uhr an einem Tag (86 400 s) nach?"],
              ["Saat her salınımı T<sub>0</sub> sayar; gösterdiği süre gerçek sürenin T<sub>0</sub>/T′ katıdır: geri kalma = 86 400 · (1 − 1/√(1 + α·ΔT)) ≈ {loss:1} s.", "The clock counts each swing as T<sub>0</sub>; the time it shows is T<sub>0</sub>/T′ times the real time: loss = 86 400 · (1 − 1/√(1 + α·ΔT)) ≈ {loss:1} s.", "Die Uhr zählt jede Schwingung als T<sub>0</sub>; die angezeigte Zeit ist das T<sub>0</sub>/T′-fache der wahren Zeit: Nachgang = 86 400 · (1 − 1/√(1 + α·ΔT)) ≈ {loss:1} s."]),
          ],
        },
        { // k3: geri kalan saatten gerçek periyot, yerel g ve gereken kısaltma
          vars: { L: { values: [0.99, 1, 1.01] }, d: { values: [20, 30, 45, 60, 90] }, T2: `2 * ${GUN} / (${GUN} - d)`, g: "4 * 3.14 * 3.14 * L / (T2 * T2)", dL: "L * (1 - (2 / T2) ^ 2) * 1000" },
          figure: figs[3],
          text: X((w) => w("Bir saatçi, salınım periyodu T<sub>0</sub> = 2 s olacak biçimde yapılmış, sarkaç boyu L = {L} m olan bir saati dükkânında deniyor ve saatin günde {d} s geri kaldığını görüyor. (π = 3,14) Aşağıdaki soruları cevaplayınız.",
            "A clockmaker tests a clock made so that its pendulum period is T<sub>0</sub> = 2 s, with pendulum length L = {L} m, in the workshop and finds that it loses {d} s per day. (π = 3.14) Answer the questions below.",
            "Ein Uhrmacher prüft in seiner Werkstatt eine Uhr, die für die Periodendauer T<sub>0</sub> = 2 s gebaut ist und ein Pendel der Länge L = {L} m hat; die Uhr geht pro Tag {d} s nach. (π = 3,14) Beantworte die folgenden Fragen.")),
          parts: [
            P("s", "T2", 4, ["Sarkacın gerçek periyodu kaç saniyedir?", "What is the real period of the pendulum, in seconds?", "Wie groß ist die wahre Periodendauer des Pendels in Sekunden?"],
              ["Bir günde (86 400 s) saat 86 400 − {d} = {=86400-d} s gösteriyor; her salınımı 2 s saydığına göre {=(86400-d)/2:1} salınım olmuştur. T′ = 86 400 / {=(86400-d)/2:1} = {T2:4} s.", "In one day (86 400 s) the clock shows 86 400 − {d} = {=86400-d} s; since it counts each swing as 2 s, there were {=(86400-d)/2:1} swings. T′ = 86 400 / {=(86400-d)/2:1} = {T2:4} s.", "An einem Tag (86 400 s) zeigt die Uhr 86 400 − {d} = {=86400-d} s an; da sie jede Schwingung als 2 s zählt, gab es {=(86400-d)/2:1} Schwingungen. T′ = 86 400 / {=(86400-d)/2:1} = {T2:4} s."]),
            P("m/s²", "g", 3, ["Dükkânın bulunduğu yerde yerçekimi ivmesi kaç m/s²'dir?", "What is the gravitational acceleration at the workshop, in m/s²?", "Wie groß ist die Fallbeschleunigung am Ort der Werkstatt in m/s²?"],
              ["T′ = 2π√(L/g) ⇒ g = 4π²·L / T′² = 4 · 3,14² · {L} / {T2:4}² ≈ {g:3} m/s².", "T′ = 2π√(L/g) ⇒ g = 4π²·L / T′² = 4 · 3.14² · {L} / {T2:4}² ≈ {g:3} m/s².", "T′ = 2π√(L/g) ⇒ g = 4π²·L / T′² = 4 · 3,14² · {L} / {T2:4}² ≈ {g:3} m/s²."]),
            P("mm", "dL", 2, ["Saatin doğru gitmesi için sarkaç kaç mm kısaltılmalıdır?", "By how many mm must the pendulum be shortened for the clock to keep correct time?", "Um wie viele mm muss das Pendel gekürzt werden, damit die Uhr richtig geht?"],
              ["Aynı yerde L ∝ T²: L<sub>yeni</sub> = L·(2 / T′)² = {=L*(2/T2)^2:5} m. Kısaltma {L} − {=L*(2/T2)^2:5} = {=dL/1000:5} m = {dL:2} mm.", "At the same place L ∝ T²: L<sub>new</sub> = L·(2 / T′)² = {=L*(2/T2)^2:5} m. Shortening {L} − {=L*(2/T2)^2:5} = {=dL/1000:5} m = {dL:2} mm.", "Am selben Ort gilt L ∝ T²: L<sub>neu</sub> = L·(2 / T′)² = {=L*(2/T2)^2:5} m. Kürzung {L} − {=L*(2/T2)^2:5} = {=dL/1000:5} m = {dL:2} mm."]),
          ],
        },
        { // k4: saat kutup bölgesinden ekvatora (enlem) taşınıyor
          vars: { p: { values: [1, 2, 3] }, gA: "pick(p, 9.832, 9.806, 9.832)", gB: "pick(p, 9.780, 9.780, 9.806)", T2: "2 * sqrt(gA / gB)", loss: `${GUN} * (1 - 2 / T2)`, dL: "(gA - gB) * 4 / (4 * 3.14 * 3.14) * 1000" },
          figure: figs[4],
          text: X((w) => w("Yerçekimi ivmesinin g<sub>A</sub> = {gA} m/s² olduğu A yerinde tam doğru giden (T<sub>0</sub> = 2 s) bir sarkaçlı saat, gemiyle g<sub>B</sub> = {gB} m/s² olan B yerine (ekvatora daha yakın) götürülüyor. (π = 3,14) Aşağıdaki soruları cevaplayınız.",
            "A pendulum clock that keeps perfect time (T<sub>0</sub> = 2 s) at place A, where g<sub>A</sub> = {gA} m/s², is taken by ship to place B (closer to the equator), where g<sub>B</sub> = {gB} m/s². (π = 3.14) Answer the questions below.",
            "Eine Pendeluhr, die am Ort A mit g<sub>A</sub> = {gA} m/s² genau geht (T<sub>0</sub> = 2 s), wird mit dem Schiff zum Ort B (näher am Äquator) mit g<sub>B</sub> = {gB} m/s² gebracht. (π = 3,14) Beantworte die folgenden Fragen.")),
          parts: [
            P("s", "T2", 4, ["B yerinde sarkacın periyodu kaç saniyedir?", "What is the period of the pendulum at B, in seconds?", "Wie groß ist die Periodendauer des Pendels am Ort B in Sekunden?"],
              ["L aynı kalır, T ∝ 1/√g: T<sub>B</sub> = 2 · √({gA} / {gB}) = {T2:4} s.", "L stays the same and T ∝ 1/√g: T<sub>B</sub> = 2 · √({gA} / {gB}) = {T2:4} s.", "L bleibt gleich und T ∝ 1/√g: T<sub>B</sub> = 2 · √({gA} / {gB}) = {T2:4} s."]),
            P("s", "loss", 0, ["Saat B yerinde bir günde (86 400 s) kaç saniye geri kalır?", "How many seconds does the clock lose at B in one day (86 400 s)?", "Wie viele Sekunden geht die Uhr am Ort B an einem Tag (86 400 s) nach?"],
              ["Saat her salınımı 2 s sayar: gösterilen süre 86 400 · 2 / {T2:4} = {=172800/T2:1} s. Geri kalma = 86 400 − {=172800/T2:1} ≈ {loss:0} s.", "The clock counts each swing as 2 s: it shows 86 400 · 2 / {T2:4} = {=172800/T2:1} s. Loss = 86 400 − {=172800/T2:1} ≈ {loss:0} s.", "Die Uhr zählt jede Schwingung als 2 s: Sie zeigt 86 400 · 2 / {T2:4} = {=172800/T2:1} s an. Nachgang = 86 400 − {=172800/T2:1} ≈ {loss:0} s."]),
            P("mm", "dL", 2, ["B yerinde saatin doğru gitmesi için sarkaç kaç mm kısaltılmalıdır?", "By how many mm must the pendulum be shortened so that the clock keeps correct time at B?", "Um wie viele mm muss das Pendel gekürzt werden, damit die Uhr am Ort B richtig geht?"],
              ["T<sub>0</sub> = 2 s için L = g·T<sub>0</sub>² / (4π²) = g / 3,14². L<sub>A</sub> = {=gA/3.14/3.14:5} m, L<sub>B</sub> = {=gB/3.14/3.14:5} m; kısaltma {=dL/1000:5} m = {dL:2} mm.", "For T<sub>0</sub> = 2 s, L = g·T<sub>0</sub>² / (4π²) = g / 3.14². L<sub>A</sub> = {=gA/3.14/3.14:5} m, L<sub>B</sub> = {=gB/3.14/3.14:5} m; shortening {=dL/1000:5} m = {dL:2} mm.", "Für T<sub>0</sub> = 2 s gilt L = g·T<sub>0</sub>² / (4π²) = g / 3,14². L<sub>A</sub> = {=gA/3.14/3.14:5} m, L<sub>B</sub> = {=gB/3.14/3.14:5} m; Kürzung {=dL/1000:5} m = {dL:2} mm."]),
          ],
        },
        { // k5: üretim hatası — sarkaç birkaç mm uzun takılmış; günlük geri kalma ve 1 saatlik gecikme süresi
          vars: { L0: { values: [0.25, 0.5, 1] }, dL: { values: [1, 2, 3, 5] }, T0: "2 * 3.14 * sqrt(L0 / 9.8)", T2: "2 * 3.14 * sqrt((L0 + dL / 1000) / 9.8)", loss: `${GUN} * (1 - T0 / T2)`, n: "3600 / loss" },
          figure: figs[5],
          text: X((w) => w("Bir saat fabrikasında, boyu L<sub>0</sub> = {L0} m olacak biçimde tasarlanan bir sarkaç, montaj hatası yüzünden {dL} mm uzun takılıyor. Saat bulunduğu yerde (g = 9,8 m/s²) tasarlanan boyla tam doğru gidecekti. (π = 3,14) Aşağıdaki soruları cevaplayınız.",
            "In a clock factory a pendulum designed to be L<sub>0</sub> = {L0} m long is fitted {dL} mm too long because of an assembly error. With the designed length the clock would keep perfect time where it is (g = 9.8 m/s²). (π = 3.14) Answer the questions below.",
            "In einer Uhrenfabrik wird ein Pendel, das L<sub>0</sub> = {L0} m lang sein sollte, durch einen Montagefehler {dL} mm zu lang eingebaut. Mit der geplanten Länge würde die Uhr am Aufstellort (g = 9,8 m/s²) genau gehen. (π = 3,14) Beantworte die folgenden Fragen.")),
          parts: [
            P("s", "T2", 4, ["Takılan sarkacın periyodu kaç saniyedir?", "What is the period of the fitted pendulum, in seconds?", "Wie groß ist die Periodendauer des eingebauten Pendels in Sekunden?"],
              ["Tasarım: T<sub>0</sub> = 2π√(L<sub>0</sub>/g) = {T0:4} s. Takılan: T′ = 2 · 3,14 · √({=L0+dL/1000} / 9,8) = {T2:4} s.", "Design: T<sub>0</sub> = 2π√(L<sub>0</sub>/g) = {T0:4} s. Fitted: T′ = 2 · 3.14 · √({=L0+dL/1000} / 9.8) = {T2:4} s.", "Entwurf: T<sub>0</sub> = 2π√(L<sub>0</sub>/g) = {T0:4} s. Eingebaut: T′ = 2 · 3,14 · √({=L0+dL/1000} / 9,8) = {T2:4} s."]),
            P("s", "loss", 1, ["Saat bir günde (86 400 s) kaç saniye geri kalır?", "How many seconds does the clock lose in one day (86 400 s)?", "Wie viele Sekunden geht die Uhr an einem Tag (86 400 s) nach?"],
              ["Gösterilen süre gerçek sürenin T<sub>0</sub>/T′ katıdır: geri kalma = 86 400 · (1 − {T0:4} / {T2:4}) ≈ {loss:1} s.", "The time shown is T<sub>0</sub>/T′ times the real time: loss = 86 400 · (1 − {T0:4} / {T2:4}) ≈ {loss:1} s.", "Die angezeigte Zeit ist das T<sub>0</sub>/T′-fache der wahren Zeit: Nachgang = 86 400 · (1 − {T0:4} / {T2:4}) ≈ {loss:1} s."]),
            P(L3("gün", "days", "Tage"), "n", 1, ["Saat kaç gün sonra tam 1 saat geri kalmış olur?", "After how many days will the clock be exactly 1 hour behind?", "Nach wie vielen Tagen geht die Uhr genau 1 Stunde nach?"],
              ["Günlük geri kalma sabittir: 3600 s / {loss:1} s ≈ {n:1} gün.", "The daily loss is constant: 3600 s / {loss:1} s ≈ {n:1} days.", "Der tägliche Nachgang ist konstant: 3600 s / {loss:1} s ≈ {n:1} Tage."]),
          ],
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-bhh-yay-olcum-kolay (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-bhh-yay-olcum-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-yay-olcum",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-bhh-grafik-okuma-kolay (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-bhh-grafik-okuma-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-grafik-okuma",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }
})();
