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

  // ---------- fiz12-bhh-yay-olcum-kolay: yay sabitini bir ölçümden bul (statik uzama, F–x grafiği, çökme, dinamometre, tablo), sonra salınım ----------
  { // aile bhh-yay-olcum (π = 3, g = 10 m/s²)
    const { X, FC } = QB.ORTAK;
    // çiftler farklı görünsün (k ondalıkta)
    const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const figs = {
      1: (v, f) => { // ayakta yay: ayar ağırlığıyla statik uzama, sonra başka kütle düşey salınıyor
        const s = f.svg(340, 200), sx = v.x1 * 4, yN = 72;
        s.add(f.tavan(40, 300, 14),
          f.yayCiz(90, 14, 90, yN + sx, 8, 7), f.line(66, yN, 134, yN, "dash"), f.nesne("weight", 72, yN + sx, 36, 30, ""),
          f.dimV(140, yN, yN + sx, "", false, false), f.text(146, yN + sx / 2, "x = " + f.n(v.x1) + " cm", { a: "start", halo: true }),
          f.text(90, yN + sx + 46, "m_1 = " + f.n(v.m1) + " kg", { halo: true }),
          f.yayCiz(250, 14, 250, 104, 9, 7), f.nesne("weight", 232, 104, 36, 30, ""), f.arrow(292, 112, 292, 90, "acc", 8), f.arrow(292, 126, 292, 148, "acc", 8),
          f.text(250, 150, "m_2 = " + f.n(v.m2) + " kg", { halo: true }),
          f.text(90, 186, FC(f, "1) dengede", "1) at rest", "1) in Ruhe"), { cls: "mut", size: 11 }), f.text(250, 186, FC(f, "2) salınım", "2) oscillation", "2) Schwingung"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // kuvvet algılayıcısından F–x grafiği
        const s = f.svg(340, 196), F = (x) => (v.k * x) / 100;
        s.add(f.graph({ x: 62, y: 30, w: 210, h: 130, xmax: 10, ymin: 0, ymax: F(10), xticks: [2, 4, 6, 8], yticks: [F(2), F(4), F(6), F(8)],
          xLabel: "x (cm)", yLabel: "F (N)", xLabelDx: 22, pts: [[0, 0], [9.5, F(9.5)]], fx: (t) => f.n(t), fy: (t) => f.n(t) }),
        f.dot(62 + 0.8 * 210, 30 + 130 - (F(8) / F(10)) * 130, 3));
        return s;
      },
      3: (v, f) => { // sürücü binince gövde çöküyor
        const s = f.svg(340, 210), dy = 8, body = (d, cls) => f.path(`M 40 ${88 + d} L 70 ${88 + d} L 100 ${52 + d} L 230 ${52 + d} L 268 ${88 + d} L 300 ${88 + d} L 300 ${112 + d} L 40 ${112 + d} Z`, cls);
        s.add(body(0, "ghost"), body(dy, "obj"), f.kisi(165, 90 + dy, 32),
          f.yayCiz(90, 112 + dy, 90, 154, 6, 7), f.yayCiz(250, 112 + dy, 250, 154, 6, 7), f.line(70, 156, 110, 156, "ln thick"), f.line(230, 156, 270, 156, "ln thick"),
          f.circle(90, 170, 14), f.circle(250, 170, 14), f.ground(20, 320, 184),
          f.dimV(318, 112, 112 + dy, "", false, false), f.line(318, 104, 318, 80, "thin"), f.text(336, 70, "x = " + f.n(v.x) + " cm", { a: "end", halo: true }),
          f.text(165, 34, FC(f, "sürücü: ", "driver: ", "Fahrer: ") + f.n(v.ms) + " kg", { halo: true }),
          f.text(170, 134, "M = " + f.n(v.M) + " kg", { halo: true }),
          f.text(170, 202, FC(f, "(kesikli: sürücü binmeden önce)", "(dashed: before the driver gets in)", "(gestrichelt: bevor der Fahrer einsteigt)"), { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // dinamometreyle yatay çekme, sonra buz üstünde salınım
        const s = f.svg(340, 218), xN = 150, sx = v.x * 4, y1 = 52, y2 = 166;
        s.add(f.rect(14, 22, 10, 60, "obj"), f.yayCiz(24, y1, xN + sx, y1, 9, 7), f.line(xN, 28, xN, 76, "dash"),
          f.line(xN + sx, y1, xN + sx + 10, y1), f.rect(xN + sx + 10, y1 - 9, 54, 18, "obj", 4), f.line(xN + sx + 20, y1, xN + sx + 54, y1, "thin"),
          f.arrow(xN + sx + 66, y1, xN + sx + 100, y1, "acc", 8), f.text(xN + sx + 37, y1 - 22, "F = " + f.n(v.F) + " N", { halo: true }),
          f.dimH(xN, xN + sx, 84, "", false, false), f.text(xN + sx / 2, 98, "x = " + f.n(v.x) + " cm", { halo: true }),
          f.rect(14, 128, 10, 52, "obj"), f.zemin("buz", 24, 320, 180), f.yayCiz(24, y2, 150, y2, 9, 7), f.nesne("block", 150, 152, 44, 28, ""),
          f.text(172, 124, "m = " + f.n(v.m) + " kg", { halo: true }), f.arrow(180, 140, 214, 140, "ln", 7), f.arrow(164, 140, 130, 140, "ln", 7),
          f.text(280, 206, FC(f, "buz (sürtünmesiz)", "ice (frictionless)", "Eis (reibungsfrei)"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // ölçüm tablosu + asılı yay
        const s = f.svg(340, 190);
        s.add(f.table(24, 44, [76, 76], 30, [["m (kg)", "L (cm)"], [f.n(v.m1), f.n(v.L1)], [f.n(v.m2), f.n(v.L2)]]),
          f.tavan(214, 300, 14), f.yayCiz(250, 14, 250, 104, 9, 7), f.nesne("weight", 232, 104, 36, 30, ""),
          f.dimV(294, 14, 104, "L", false, true), f.text(250, 150, "m", { halo: true }),
          f.text(100, 150, FC(f, "L: yayın boyu", "L: length of the spring", "L: Länge der Feder"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-yay-olcum-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-yay-olcum",
      celdiriciIsaret: true,
      unit: "s", decimals: 2,
      scenarios: [
        { // k1: laboratuvar ayağı — ayar ağırlığıyla statik uzama, sonra başka kütle düşey salınıyor → T
          vars: { m1: { values: [0.2, 0.4, 0.5] }, x1: { values: [2, 4, 5, 8] }, m2: { values: [0.5, 1, 2] }, k: "m1 * 1000 / x1", T: "6 * sqrt(m2 / k)" },
          where: ["m2 != m1", "m2 * 1000 / k <= 40", ...ayri(["T", "6 * sqrt(m1 / k)", "6 * sqrt(m2 * x1 / (m1 * 10))", "1 / T", "6 * sqrt(k / m2)"], 2)],
          answer: "T", unit: "s", decimals: 2,
          distractors: ["6 * sqrt(m1 / k)", "6 * sqrt(m2 * x1 / (m1 * 10))", "1 / T", "6 * sqrt(k / m2)"],
          figure: figs[1],
          text: X((w) => w("Laboratuvarda bir ayağa asılı hafif bir yayın ucuna m<sub>1</sub> = {m1} kg kütleli bir ayar ağırlığı takılınca yay dengede x = {x1} cm uzuyor. Ağırlık çıkarılıyor; yerine m<sub>2</sub> = {m2} kg kütleli bir cisim asılıp düşey doğrultuda küçük genlikle salındırılıyor. Salınımın periyodu kaç s'dir? (g = 10 m/s², π = 3)",
            "In the laboratory, a calibration weight of mass m<sub>1</sub> = {m1} kg is hung on a light spring attached to a stand, and at rest the spring is stretched by x = {x1} cm. The weight is removed; a body of mass m<sub>2</sub> = {m2} kg is hung in its place and set into small vertical oscillations. What is the period of the oscillation, in s? (g = 10 m/s², π = 3)",
            "Im Labor wird an eine leichte Feder an einem Stativ ein Eichgewicht der Masse m<sub>1</sub> = {m1} kg gehängt; in Ruhe ist die Feder um x = {x1} cm gedehnt. Das Gewicht wird abgenommen; stattdessen wird ein Körper der Masse m<sub>2</sub> = {m2} kg angehängt und in kleine senkrechte Schwingungen versetzt. Wie groß ist die Periodendauer der Schwingung in s? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("Dengede yay kuvveti ağırlığı dengeler: k·x = m<sub>1</sub>·g ⇒ k = {m1} · 10 / {=x1/100} = {k:0} N/m (x metreye çevrilir).", "At rest the spring force balances the weight: k·x = m<sub>1</sub>·g ⇒ k = {m1} · 10 / {=x1/100} = {k:0} N/m (x converted to metres).", "In Ruhe gleicht die Federkraft die Gewichtskraft aus: k·x = m<sub>1</sub>·g ⇒ k = {m1} · 10 / {=x1/100} = {k:0} N/m (x in Metern)."),
            w("Salınan cisim m<sub>2</sub>'dir: T = 2π√(m<sub>2</sub> / k) = 2 · 3 · √({m2} / {k:0}) = {T:2} s.", "The oscillating body is m<sub>2</sub>: T = 2π√(m<sub>2</sub> / k) = 2 · 3 · √({m2} / {k:0}) = {T:2} s.", "Es schwingt m<sub>2</sub>: T = 2π√(m<sub>2</sub> / k) = 2 · 3 · √({m2} / {k:0}) = {T:2} s."),
          ]),
        },
        { // k2: kuvvet algılayıcısıyla çizilen F–x grafiği, hava rayında kızak → f
          vars: { k: { values: [50, 100, 150, 200, 250] }, m: { values: [0.25, 0.5, 1, 2] }, fr: "sqrt(k / m) / 6" },
          where: [...ayri(["fr", "sqrt(k / m)", "6 * sqrt(m / k)", "fr / 10", "k / (6 * m)"], 2)],
          answer: "fr", unit: "Hz", decimals: 2,
          distractors: ["sqrt(k / m)", "6 * sqrt(m / k)", "fr / 10", "k / (6 * m)"],
          figure: figs[2],
          text: X((w) => w("Bir öğrenci, bir yayı kuvvet algılayıcısıyla yavaş yavaş çekip uzama–kuvvet ölçümlerini şekildeki F–x grafiğine aktarıyor. Ardından aynı yayı, sürtünmesiz bir hava rayındaki m = {m} kg kütleli kızağa bağlayıp kızağı salındırıyor. Kızağın salınım frekansı kaç Hz'dir? (π = 3)",
            "A student slowly pulls a spring with a force sensor and plots the extension–force readings as the F–x graph shown. Then the same spring is attached to a glider of mass m = {m} kg on a frictionless air track, and the glider is set oscillating. What is the oscillation frequency of the glider, in Hz? (π = 3)",
            "Eine Schülerin zieht eine Feder langsam mit einem Kraftsensor und trägt die Messwerte (Dehnung, Kraft) in das abgebildete F–x-Diagramm ein. Danach wird dieselbe Feder an einem Gleiter der Masse m = {m} kg auf einer reibungsfreien Luftkissenbahn befestigt und der Gleiter zum Schwingen gebracht. Wie groß ist die Schwingungsfrequenz des Gleiters in Hz? (π = 3)")),
          steps: X((w) => [
            w("Grafiğin eğimi yay sabitidir: x = 8 cm = 0,08 m için F = {=k*0.08} N ⇒ k = {=k*0.08} / 0,08 = {k} N/m.", "The slope of the graph is the spring constant: at x = 8 cm = 0.08 m, F = {=k*0.08} N ⇒ k = {=k*0.08} / 0.08 = {k} N/m.", "Die Steigung des Graphen ist die Federkonstante: bei x = 8 cm = 0,08 m ist F = {=k*0.08} N ⇒ k = {=k*0.08} / 0,08 = {k} N/m."),
            w("f = (1 / 2π)·√(k / m) = (1 / 6) · √({k} / {m}) = {fr:2} Hz.", "f = (1 / 2π)·√(k / m) = (1 / 6) · √({k} / {m}) = {fr:2} Hz.", "f = (1 / 2π)·√(k / m) = (1 / 6) · √({k} / {m}) = {fr:2} Hz."),
          ]),
        },
        { // k3: sürücü binince otomobil gövdesi çöküyor (eşdeğer süspansiyon yayı), yüklü gövde salınıyor → T
          vars: { ms: { values: [60, 70, 80, 90] }, x: { values: [1, 1.5, 2, 2.5] }, M: { values: [900, 1000, 1200, 1400] }, k: "ms * 1000 / x", T: "6 * sqrt(M / k)" },
          where: [...ayri(["T", "6 * sqrt(ms / k)", "sqrt(M / k)", "6 * sqrt(M * x / (ms * 10))", "1 / T"], 2)],
          answer: "T", unit: "s", decimals: 2,
          distractors: ["6 * sqrt(ms / k)", "sqrt(M / k)", "6 * sqrt(M * x / (ms * 10))", "1 / T"],
          figure: figs[3],
          text: X((w) => w("Kütlesi {ms} kg olan sürücü otomobile binince, süspansiyon yaylarının üstündeki gövde x = {x} cm aşağı çöküyor (dört yayı tek bir eşdeğer yay gibi düşününüz). Sürücüyle birlikte yaylar üzerindeki toplam kütle M = {M} kg'dır. Amortisörler sökülmüş bu otomobilin gövdesi bir tümsekten sonra düşey salınım yaparsa periyot kaç s olur? (g = 10 m/s², π = 3)",
            "When the driver, of mass {ms} kg, gets into the car, the body resting on the suspension springs sinks by x = {x} cm (treat the four springs as one equivalent spring). Together with the driver, the total mass on the springs is M = {M} kg. The shock absorbers have been removed; if the body oscillates vertically after a bump, what is the period, in s? (g = 10 m/s², π = 3)",
            "Steigt der Fahrer mit der Masse {ms} kg ins Auto, senkt sich die auf den Federn ruhende Karosserie um x = {x} cm (die vier Federn als eine Ersatzfeder betrachten). Mit Fahrer beträgt die Masse auf den Federn M = {M} kg. Die Stoßdämpfer sind ausgebaut; welche Periodendauer in s hat die senkrechte Schwingung der Karosserie nach einer Bodenwelle? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("Çökmeye yalnız sürücünün ağırlığı yol açar: k·x = m<sub>sürücü</sub>·g ⇒ k = {ms} · 10 / {=x/100} = {k:0} N/m.", "Only the driver's weight causes the extra sinking: k·x = m<sub>driver</sub>·g ⇒ k = {ms} · 10 / {=x/100} = {k:0} N/m.", "Nur das Gewicht des Fahrers bewirkt das Absinken: k·x = m<sub>Fahrer</sub>·g ⇒ k = {ms} · 10 / {=x/100} = {k:0} N/m."),
            w("Salınan kütle yaylar üzerindeki toplam kütledir: T = 2π√(M / k) = 6 · √({M} / {k:0}) = {T:2} s.", "The oscillating mass is the whole mass on the springs: T = 2π√(M / k) = 6 · √({M} / {k:0}) = {T:2} s.", "Es schwingt die gesamte Masse auf den Federn: T = 2π√(M / k) = 6 · √({M} / {k:0}) = {T:2} s."),
          ]),
        },
        { // k4: duvardaki yatay yay dinamometreyle çekiliyor; sonra buz üstündeki blok salınıyor → ω
          vars: { F: { values: [6, 8, 10, 12, 15] }, x: { values: [3, 4, 5, 6] }, m: { values: [0.5, 1, 1.5, 2] }, k: "F * 100 / x", om: "sqrt(k / m)" },
          where: [...ayri(["om", "k / m", "om / 6", "om / 10", "6 * om"], 1)],
          answer: "om", unit: "rad/s", decimals: 1,
          distractors: ["k / m", "om / 6", "om / 10", "6 * om"],
          figure: figs[4],
          text: X((w) => w("Bir ucu duvara bağlı yatay bir yay, el dinamometresiyle yavaşça çekiliyor; dinamometre F = {F} N gösterdiğinde yay x = {x} cm uzamış oluyor. Sonra yay, sürtünmesiz bir buz yüzeyindeki m = {m} kg kütleli bloğa bağlanıyor ve blok basit harmonik hareket yapacak biçimde salındırılıyor. Bloğun açısal frekansı (ω) kaç rad/s'dir?",
            "One end of a horizontal spring is fixed to a wall, and the spring is pulled slowly with a hand-held spring balance; when the balance reads F = {F} N, the spring has stretched by x = {x} cm. The spring is then attached to a block of mass m = {m} kg on a frictionless ice surface, and the block is set into simple harmonic motion. What is the angular frequency (ω) of the block, in rad/s?",
            "Eine waagerechte Feder ist mit einem Ende an einer Wand befestigt und wird langsam mit einem Handkraftmesser gezogen; zeigt er F = {F} N an, ist die Feder um x = {x} cm gedehnt. Danach wird die Feder an einem Block der Masse m = {m} kg auf reibungsfreiem Eis befestigt und der Block zu einer harmonischen Schwingung angeregt. Wie groß ist die Kreisfrequenz (ω) des Blocks in rad/s?")),
          steps: X((w) => [
            w("Hooke yasası: k = F / x = {F} / {=x/100} = {k:0} N/m.", "Hooke's law: k = F / x = {F} / {=x/100} = {k:0} N/m.", "Hookesches Gesetz: k = F / x = {F} / {=x/100} = {k:0} N/m."),
            w("ω = √(k / m) = √({k:0} / {m}) = {om:1} rad/s (2π çarpanı ω'da yoktur; o T ve f'de görülür).", "ω = √(k / m) = √({k:0} / {m}) = {om:1} rad/s (there is no factor 2π in ω; it appears in T and f).", "ω = √(k / m) = √({k:0} / {m}) = {om:1} rad/s (in ω steckt kein Faktor 2π; er tritt erst bei T und f auf)."),
          ]),
        },
        { // k5: iki kütleyle boy ölçüm tablosu; üçüncü kütle 10 salınım → süre
          vars: { m1: { values: [0.1, 0.2] }, dm: { values: [0.2, 0.3, 0.4] }, k: { values: [40, 50, 80, 100] }, L1: { values: [20, 24, 30] }, m3: { values: [0.4, 0.6, 0.9, 1.2] },
            m2: "m1 + dm", dL: "dm * 1000 / k", L2: "L1 + dL", t10: "60 * sqrt(m3 / k)" },
          where: ["abs(round(2 * dL) - 2 * dL) < 0.000001", ...ayri(["t10", "60 * sqrt(m3 * L2 / (m2 * 1000))", "6 * sqrt(m3 / k)", "60 * sqrt(m3 * dL / (m2 * 1000))", "60 * m3 / k"], 1)],
          answer: "t10", unit: "s", decimals: 1,
          distractors: ["60 * sqrt(m3 * L2 / (m2 * 1000))", "6 * sqrt(m3 / k)", "60 * sqrt(m3 * dL / (m2 * 1000))", "60 * m3 / k"],
          figure: figs[5],
          text: X((w) => w("Bir öğrenci tavana astığı hafif bir yayın ucuna önce {m1} kg, sonra {m2} kg kütle asıp her seferinde dengedeki yay boyunu ölçüyor; sonuçlar şekildeki tabloda verilmiştir. Ardından yaya m = {m3} kg kütleli bir cisim asıp cismi düşey doğrultuda küçük genlikle salındırıyor. Cisim 10 tam salınımı kaç saniyede tamamlar? (g = 10 m/s², π = 3)",
            "A student hangs first {m1} kg and then {m2} kg on a light spring fixed to the ceiling and each time measures the length of the spring at rest; the results are given in the table. Then the student hangs a body of mass m = {m3} kg on the spring and sets it into small vertical oscillations. In how many seconds does the body complete 10 full oscillations? (g = 10 m/s², π = 3)",
            "Ein Schüler hängt an eine leichte, an der Decke befestigte Feder zuerst {m1} kg und dann {m2} kg und misst jeweils die Länge der ruhenden Feder; die Ergebnisse stehen in der Tabelle. Dann hängt er einen Körper der Masse m = {m3} kg an und versetzt ihn in kleine senkrechte Schwingungen. In wie vielen Sekunden führt der Körper 10 volle Schwingungen aus? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("Fark alınır (doğal boy bilinmese de olur): k = Δm·g / ΔL = ({m2} − {m1}) · 10 / {=dL/100} = {k} N/m.", "Take the difference (the natural length is not needed): k = Δm·g / ΔL = ({m2} − {m1}) · 10 / {=dL/100} = {k} N/m.", "Man bildet die Differenz (die ungedehnte Länge wird nicht gebraucht): k = Δm·g / ΔL = ({m2} − {m1}) · 10 / {=dL/100} = {k} N/m."),
            w("T = 2π√(m / k) = 6 · √({m3} / {k}) = {=t10/10:2} s; 10 salınım: t = 10·T = {t10:1} s.", "T = 2π√(m / k) = 6 · √({m3} / {k}) = {=t10/10:2} s; 10 oscillations: t = 10·T = {t10:1} s.", "T = 2π√(m / k) = 6 · √({m3} / {k}) = {=t10/10:2} s; 10 Schwingungen: t = 10·T = {t10:1} s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-grafik-okuma-kolay: x–t, v–t, a–t grafiğinden genlik/periyot okunur, türetilmiş nicelik bulunur ----------
  { // aile bhh-grafik-okuma (π = 3)
    const { X, FC } = QB.ORTAK;
    const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const r6 = (t) => Math.round(t * 1e6) / 1e6;
    // salınım grafiği: fn(u) (u = t/T, değer −1..1), Y genlik değeri (etiket), periyot T, kaç yarım periyotta işaret
    const graf = (f, o) => {
      const s = f.svg(340, 200), nT = o.n, xmax = (nT + 0.2) * o.T, pts = [];
      for (let i = 0; i <= 240; i++) { const t = (i / 240) * (nT + 0.1) * o.T; pts.push([t, o.Y * o.fn(t / o.T)]); }
      const xt = []; for (let i = 1; i <= 2 * nT; i++) xt.push(r6((i * o.T) / 2));
      s.add(f.graph({ x: 64, y: 30, w: 206, h: 136, xmax, ymin: -1.25 * o.Y, ymax: 1.25 * o.Y, xticks: xt, yticks: [o.Y, -o.Y], xLabel: o.xEt, yLabel: o.yEt, xLabelDx: 22,
        pts, fx: (t) => f.n(r6(t)), fy: (y) => f.n(r6(y)) }));
      if (o.cap) s.add(f.text(170, 194, o.cap, { cls: "mut", size: 11 }));
      return s;
    };
    const SIN = (u) => Math.sin(2 * Math.PI * u), COS = (u) => Math.cos(2 * Math.PI * u);
    QB.add({
      id: "fiz12-bhh-grafik-okuma-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-grafik-okuma",
      celdiriciIsaret: true,
      unit: "m/s²", decimals: 2,
      scenarios: [
        { // k1: hareket algılayıcısı — yaya asılı cismin x–t grafiği → a_maks
          vars: { A: { values: [2, 3, 4, 5] }, T: { values: [0.4, 0.6, 0.8, 1.2] }, w: "6 / T", am: "A / 100 * w * w" },
          where: [...ayri(["am", "A / 100 * w", "100 * am", "4 * am", "am / 4"], 2)],
          answer: "am", unit: "m/s²", decimals: 2,
          distractors: ["A / 100 * w", "100 * am", "4 * am", "am / 4"],
          figure: (v, f) => graf(f, { fn: SIN, Y: v.A, T: v.T, n: 2, xEt: "t (s)", yEt: "x (cm)" }),
          text: X((w) => w("Düşey bir yaya asılı cismin altına yerleştirilen hareket algılayıcısı, cismin denge konumuna göre konumunu ölçüp şekildeki konum–zaman grafiğini çiziyor. Buna göre cismin ivmesinin en büyük değeri kaç m/s²'dir? (π = 3)",
            "A motion sensor placed below a body hanging on a vertical spring measures the body's position relative to equilibrium and draws the position–time graph shown. What is the greatest magnitude of the body's acceleration, in m/s²? (π = 3)",
            "Ein Bewegungssensor unter einem an einer senkrechten Feder hängenden Körper misst dessen Lage relativ zur Gleichgewichtslage und zeichnet das abgebildete Ort-Zeit-Diagramm. Wie groß ist der größte Betrag der Beschleunigung des Körpers in m/s²? (π = 3)")),
          steps: X((w) => [
            w("Grafikten: genlik A = {A} cm = {=A/100} m; eğri {T} s'de bir tam salınım yapar ⇒ T = {T} s, ω = 2π / T = 6 / {T} = {w:0} rad/s.", "From the graph: amplitude A = {A} cm = {=A/100} m; the curve completes one full cycle in {T} s ⇒ T = {T} s, ω = 2π / T = 6 / {T} = {w:0} rad/s.", "Aus dem Graphen: Amplitude A = {A} cm = {=A/100} m; eine volle Schwingung dauert {T} s ⇒ T = {T} s, ω = 2π / T = 6 / {T} = {w:0} rad/s."),
            w("a<sub>maks</sub> = ω²·A = {w:0}² · {=A/100} = {am:2} m/s² (uç noktalarda).", "a<sub>max</sub> = ω²·A = {w:0}² · {=A/100} = {am:2} m/s² (at the turning points).", "a<sub>max</sub> = ω²·A = {w:0}² · {=A/100} = {am:2} m/s² (an den Umkehrpunkten)."),
          ]),
        },
        { // k2: hava rayındaki kızağın v–t grafiği → genlik
          vars: { vm: { values: [12, 18, 24, 30, 36] }, T: { values: [1.2, 1.5, 2, 3] }, w: "6 / T", A: "vm / w" },
          where: [...ayri(["A", "vm * w", "vm * T", "2 * A", "vm / (w * w)"], 1)],
          answer: "A", unit: "cm", decimals: 1,
          distractors: ["vm * w", "vm * T", "2 * A", "vm / (w * w)"],
          figure: (v, f) => graf(f, { fn: COS, Y: v.vm, T: v.T, n: 2, xEt: "t (s)", yEt: "v (cm/s)" }),
          text: X((w) => w("Sürtünmesiz bir hava rayında iki yay arasında salınan bir kızağın hız–zaman grafiği, rayın ucundaki bir fotokapı sisteminin verileriyle şekildeki gibi çiziliyor. Buna göre kızağın salınım genliği kaç cm'dir? (π = 3)",
            "The velocity–time graph of a glider oscillating between two springs on a frictionless air track is drawn from the data of a light-gate system at the end of the track, as shown. What is the amplitude of the glider's oscillation, in cm? (π = 3)",
            "Das Geschwindigkeit-Zeit-Diagramm eines Gleiters, der auf einer reibungsfreien Luftkissenbahn zwischen zwei Federn schwingt, wurde aus den Daten einer Lichtschranken-Anlage am Bahnende gezeichnet (siehe Abbildung). Wie groß ist die Amplitude der Schwingung des Gleiters in cm? (π = 3)")),
          steps: X((w) => [
            w("Grafikten: en büyük sürat v<sub>maks</sub> = {vm} cm/s (denge konumunda), periyot T = {T} s ⇒ ω = 6 / {T} = {w:0} rad/s.", "From the graph: greatest speed v<sub>max</sub> = {vm} cm/s (at equilibrium), period T = {T} s ⇒ ω = 6 / {T} = {w:0} rad/s.", "Aus dem Graphen: größte Geschwindigkeit v<sub>max</sub> = {vm} cm/s (in der Gleichgewichtslage), Periodendauer T = {T} s ⇒ ω = 6 / {T} = {w:0} rad/s."),
            w("v<sub>maks</sub> = ω·A ⇒ A = v<sub>maks</sub> / ω = {vm} / {w:0} = {A:1} cm.", "v<sub>max</sub> = ω·A ⇒ A = v<sub>max</sub> / ω = {vm} / {w:0} = {A:1} cm.", "v<sub>max</sub> = ω·A ⇒ A = v<sub>max</sub> / ω = {vm} / {w:0} = {A:1} cm."),
          ]),
        },
        { // k3: deprem sarsma masası — ivmeölçerin a–t grafiği → v_maks
          vars: { amx: { values: [1.2, 2.4, 3, 3.6, 4.8] }, T: { values: [0.5, 0.6, 1, 1.2] }, w: "6 / T", vm: "amx / w * 100" },
          where: [...ayri(["vm", "amx * w * 100", "amx * T * 100", "2 * vm", "vm / 2"], 0)],
          answer: "vm", unit: "cm/s", decimals: 0,
          distractors: ["amx * w * 100", "amx * T * 100", "2 * vm", "vm / 2"],
          figure: (v, f) => graf(f, { fn: (u) => -SIN(u), Y: v.amx, T: v.T, n: 2, xEt: "t (s)", yEt: "a (m/s²)" }),
          text: X((w) => w("Bir deprem laboratuvarında sarsma masası yatay doğrultuda basit harmonik hareket yapıyor. Masaya yapıştırılan ivmeölçerin kaydettiği ivme–zaman grafiği şekildeki gibidir. Buna göre masanın en büyük sürati kaç cm/s'dir? (π = 3)",
            "In an earthquake laboratory a shake table performs simple harmonic motion in the horizontal direction. The acceleration–time graph recorded by an accelerometer stuck to the table is shown. What is the greatest speed of the table, in cm/s? (π = 3)",
            "In einem Erdbebenlabor führt ein Rütteltisch eine waagerechte harmonische Schwingung aus. Ein auf den Tisch geklebter Beschleunigungsmesser zeichnet das abgebildete Beschleunigung-Zeit-Diagramm auf. Wie groß ist die größte Geschwindigkeit des Tisches in cm/s? (π = 3)")),
          steps: X((w) => [
            w("Grafikten: a<sub>maks</sub> = {amx} m/s², T = {T} s ⇒ ω = 6 / {T} = {w:0} rad/s.", "From the graph: a<sub>max</sub> = {amx} m/s², T = {T} s ⇒ ω = 6 / {T} = {w:0} rad/s.", "Aus dem Graphen: a<sub>max</sub> = {amx} m/s², T = {T} s ⇒ ω = 6 / {T} = {w:0} rad/s."),
            w("a<sub>maks</sub> = ω·v<sub>maks</sub> ⇒ v<sub>maks</sub> = {amx} / {w:0} = {=amx/w:2} m/s = {vm:0} cm/s.", "a<sub>max</sub> = ω·v<sub>max</sub> ⇒ v<sub>max</sub> = {amx} / {w:0} = {=amx/w:2} m/s = {vm:0} cm/s.", "a<sub>max</sub> = ω·v<sub>max</sub> ⇒ v<sub>max</sub> = {amx} / {w:0} = {=amx/w:2} m/s = {vm:0} cm/s."),
          ]),
        },
        { // k4: diyapazon kolunun ucu (mm–ms) → f
          vars: { A: { values: [0.2, 0.4, 0.5] }, T: { values: [2, 2.5, 4, 5, 8] }, fr: "1000 / T" },
          where: [...ayri(["fr", "6000 / T", "2000 / T", "1000 / (3 * T)", "500 / T"], 0)],
          answer: "fr", unit: "Hz", decimals: 0,
          distractors: ["6000 / T", "2000 / T", "1000 / (3 * T)", "500 / T"],
          figure: (v, f) => graf(f, { fn: SIN, Y: v.A, T: v.T, n: 3, xEt: "t (ms)", yEt: "x (mm)" }),
          text: X((w) => w("Titreşen bir diyapazonun bir kolunun ucuna odaklanan lazerli bir ölçerle, kol ucunun denge konumundan uzaklığı ölçülüyor; konum–zaman grafiği şekildedir (x milimetre, t milisaniye). Diyapazonun titreşim frekansı kaç Hz'dir?",
            "A laser gauge focused on the tip of one prong of a vibrating tuning fork measures the tip's displacement from equilibrium; the position–time graph is shown (x in millimetres, t in milliseconds). What is the vibration frequency of the tuning fork, in Hz?",
            "Ein auf die Spitze einer Zinke einer schwingenden Stimmgabel gerichtetes Lasermessgerät misst die Auslenkung der Spitze aus der Ruhelage; das Ort-Zeit-Diagramm ist abgebildet (x in Millimetern, t in Millisekunden). Mit welcher Frequenz in Hz schwingt die Stimmgabel?")),
          steps: X((w) => [
            w("Grafikte bir tam titreşim (aynı yönde iki ardışık sıfırdan geçiş arası) T = {T} ms = {=T/1000} s sürer; grafikte 3 tam titreşim vardır.", "On the graph one full vibration (between two successive zero crossings in the same direction) lasts T = {T} ms = {=T/1000} s; the graph shows 3 full vibrations.", "Im Graphen dauert eine volle Schwingung (zwischen zwei aufeinanderfolgenden Nulldurchgängen in gleicher Richtung) T = {T} ms = {=T/1000} s; es sind 3 volle Schwingungen zu sehen."),
            w("f = 1 / T = 1 / {=T/1000} = {fr:0} Hz (genlik frekansı etkilemez).", "f = 1 / T = 1 / {=T/1000} = {fr:0} Hz (the amplitude does not affect the frequency).", "f = 1 / T = 1 / {=T/1000} = {fr:0} Hz (die Amplitude beeinflusst die Frequenz nicht)."),
          ]),
        },
        { // k5: dalgalarda inip çıkan şamandıra (dipten başlıyor) → ω
          vars: { A: { values: [0.4, 0.5, 0.8, 1.2] }, T: { values: [2.5, 3, 4, 5, 6, 8] }, w: "6 / T" },
          where: [...ayri(["w", "1 / T", "12 / T", "6 * T", "A * 6 / T"], 2)],
          answer: "w", unit: "rad/s", decimals: 2,
          distractors: ["1 / T", "12 / T", "6 * T", "A * 6 / T"],
          figure: (v, f) => graf(f, { fn: (u) => -COS(u), Y: v.A, T: v.T, n: 1.5, xEt: "t (s)", yEt: "y (m)" }),
          text: X((w) => w("Limandaki bir şamandıra düzgün deniz dalgalarıyla düşey doğrultuda inip çıkıyor. Şamandıranın ortalama su düzeyine göre yüksekliğinin zamana göre grafiği, gözlem t = 0'da şamandıra en alt noktadayken başlatılarak şekildeki gibi çiziliyor. Şamandıranın açısal frekansı (ω) kaç rad/s'dir? (π = 3)",
            "A buoy in a harbour moves up and down with regular sea waves. The graph of its height relative to the mean water level against time is drawn as shown, with the observation started at t = 0 when the buoy is at its lowest point. What is the angular frequency (ω) of the buoy, in rad/s? (π = 3)",
            "Eine Boje im Hafen bewegt sich mit gleichmäßigen Meereswellen auf und ab. Das Diagramm ihrer Höhe über dem mittleren Wasserstand gegen die Zeit ist abgebildet; die Beobachtung beginnt bei t = 0, wenn die Boje am tiefsten Punkt ist. Wie groß ist die Kreisfrequenz (ω) der Boje in rad/s? (π = 3)")),
          steps: X((w) => [
            w("Grafikte şamandıra en alttan ({=-A} m) en üste ({A} m) {=T/2} s'de çıkar; bu yarım periyottur ⇒ T = {T} s.", "On the graph the buoy rises from the lowest point ({=-A} m) to the highest ({A} m) in {=T/2} s; this is half a period ⇒ T = {T} s.", "Im Graphen steigt die Boje in {=T/2} s vom tiefsten ({=-A} m) zum höchsten Punkt ({A} m); das ist eine halbe Periode ⇒ T = {T} s."),
            w("ω = 2π / T = 6 / {T} = {w:2} rad/s (genlik ω'yı değiştirmez).", "ω = 2π / T = 6 / {T} = {w:2} rad/s (the amplitude does not change ω).", "ω = 2π / T = 6 / {T} = {w:2} rad/s (die Amplitude ändert ω nicht)."),
          ]),
        },
      ],
    });
  }
})();
