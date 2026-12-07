// FİZİK · modern (12. sınıf) — kolay kalıplar (K14 parti 12, aile-15, 2026-12-07). Aile adları aile-13 açık uçlularla aynı.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile15-modern.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;

  // ---------- fiz12-modern-iki-metal-kolay: aynı ışık, iki metal: K<sub>B</sub> = K<sub>A</sub> + W<sub>A</sub> − W<sub>B</sub> ----------
  { // aile modern-iki-metal
    const wEt = (f, v) => "W_A = " + f.n(v.WA) + " eV,   W_B = " + f.n(v.WB) + " eV";
    const aynı = (f) => FC(f, "aynı ışık", "same light", "gleiches Licht");
    const figs = {
      1: (v, f) => { // tek fotosel, katot sırayla A ve B
        const s = f.svg(340, 200);
        s.add(f.fotoelektrik({ x: 120, y: 40, devre: true, etAlt: true, elektron: 0, et: { katot: FC(f, "katot", "cathode", "Katode"), anot: FC(f, "anot", "anode", "Anode"), isik: aynı(f) } }), f.text(170, 8, FC(f, "katot: önce A metali, sonra B metali", "cathode: first metal A, then metal B", "Katode: erst Metall A, dann Metall B"), { halo: true, cls: "mut" }), f.text(170, 184, wEt(f, v), { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // iki fotosel yan yana
        const s = f.svg(340, 200);
        s.add(f.fotoelektrik({ x: 20, y: 40, w: 140, devre: false, etAlt: true, elektron: 0, et: { katot: "K₁", anot: FC(f, "anot", "anode", "Anode"), isik: aynı(f) } }), f.fotoelektrik({ x: 180, y: 40, w: 140, elektron: 0, etAlt: true, et: { katot: "K₂", anot: FC(f, "anot", "anode", "Anode"), isik: aynı(f) } }),
          f.text(90, 146, FC(f, "K₁: A metali", "K₁: metal A", "K₁: Metall A"), { halo: true }), f.text(250, 146, FC(f, "K₂: B metali", "K₂: metal B", "K₂: Metall B"), { halo: true }), f.text(170, 184, wEt(f, v), { halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // elektroskop + plaka (Hertz deneyi)
        const s = f.svg(340, 262);
        s.add(f.elektroskop(110, 86, { yuk: "−", aci: 30 }), f.rect(70, 52, 80, 8, "obj", 1), f.line(110, 60, 110, 74), f.text(110, 36, FC(f, "plaka (negatif yüklü)", "plate (negatively charged)", "Platte (negativ geladen)"), { halo: true }),
          f.arrow(250, 34, 156, 54, "acc", 8), f.arrow(262, 56, 156, 60, "acc", 8), f.text(262, 22, aynı(f), { a: "middle", halo: true }),
          f.text(170, 236, FC(f, "plaka: önce A, sonra B", "plate: first A, then B", "Platte: erst A, dann B"), { halo: true, cls: "mut" }), f.text(170, 254, wEt(f, v), { halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // vakum odasında iki metal şerit + elektron dedektörü
        const s = f.svg(340, 190);
        s.add(f.rect(120, 40, 190, 100, "thin", 6), f.rect(150, 62, 14, 56, "obj", 1), f.text(157, 129, "A", { cls: "b", halo: true }),
          f.rect(190, 62, 14, 56, "obj", 1), f.text(197, 129, "B", { cls: "b", halo: true }), f.arrow(20, 40, 146, 70, "acc", 8), f.arrow(20, 62, 146, 86, "acc", 8), f.text(60, 30, aynı(f), { halo: true }),
          f.circle(280, 90, 14), f.text(280, 94, "e⁻", { size: 11, halo: true }), f.text(280, 124, FC(f, "dedektör", "detector", "Detektor"), { halo: true, size: 11 }), f.text(215, 56, FC(f, "vakum odası", "vacuum chamber", "Vakuumkammer"), { halo: true, cls: "mut", size: 11 }), f.text(170, 174, wEt(f, v), { halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // döner katot tablası: yarısı A, yarısı B
        const s = f.svg(340, 200);
        s.add(f.circle(210, 90, 50), f.line(210, 40, 210, 140, "thin"), f.text(180, 94, "A", { cls: "b", halo: true }), f.text(240, 94, "B", { cls: "b", halo: true }), f.arrow(260, 56, 232, 76, "ln", 7),
          f.text(300, 40, FC(f, "dönüyor", "rotating", "dreht sich"), { halo: true, size: 11 }), f.arrow(20, 84, 140, 84, "acc", 8), f.arrow(20, 100, 140, 100, "acc", 8), f.text(80, 70, aynı(f), { halo: true }), f.text(210, 160, FC(f, "metal tablası (yarısı A, yarısı B)", "metal disc (half A, half B)", "Metallscheibe (halb A, halb B)"), { halo: true, size: 11 }), f.text(170, 190, wEt(f, v), { halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-iki-metal-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-iki-metal", outcome: "FİZ.12.4.2",
      vars: { KA: { values: [0.5, 1, 1.5, 2] }, WA: { values: [2.3, 2.9, 4.1, 4.3] }, WB: { values: [2.1, 2.3, 2.9, 4.1, 4.3, 4.7] } },
      where: ["WA != WB", "KA + WA - WB >= 0.3", ex("KA + WA - WB", 2)],
      answer: "KA + WA - WB", unit: "eV",
      distractors: ["KA", "KA + WB - WA", "KA + WA + WB", "KA * WA / WB"],
      steps: X((w) => [
        w("Işık aynı olduğundan her fotonun enerjisi aynıdır: E = K<sub>A</sub> + W<sub>A</sub> = {KA} + {WA} = {=KA+WA:2} eV.", "The light is the same, so every photon has the same energy: E = K<sub>A</sub> + W<sub>A</sub> = {KA} + {WA} = {=KA+WA:2} eV.", "Das Licht ist dasselbe, also hat jedes Photon dieselbe Energie: E = K<sub>A</sub> + W<sub>A</sub> = {KA} + {WA} = {=KA+WA:2} eV."),
        w("B metalinde K<sub>B</sub> = E − W<sub>B</sub> = {=KA+WA:2} − {WB} = {=KA+WA-WB:2} eV.", "For metal B: K<sub>B</sub> = E − W<sub>B</sub> = {=KA+WA:2} − {WB} = {=KA+WA-WB:2} eV.", "Für Metall B: K<sub>B</sub> = E − W<sub>B</sub> = {=KA+WA:2} − {WB} = {=KA+WA-WB:2} eV.")]),
      scenarios: [
        { // k1: tek fotosel
          figure: figs[1],
          text: X((w) => w("Bir fotoselin katodu önce A metalinden, sonra B metalinden yapılıyor; iki durumda da katoda aynı tek renkli ışık düşürülüyor. A metalinden sökülen elektronların en büyük kinetik enerjisi K<sub>A</sub> = {KA} eV, iş fonksiyonları W<sub>A</sub> = {WA} eV ve W<sub>B</sub> = {WB} eV'tur. B metalinden sökülen elektronların en büyük kinetik enerjisi kaç eV'tur?",
            "The cathode of a photocell is made first of metal A, then of metal B; in both cases the same monochromatic light falls on the cathode. The maximum kinetic energy of electrons ejected from metal A is K<sub>A</sub> = {KA} eV, and the work functions are W<sub>A</sub> = {WA} eV and W<sub>B</sub> = {WB} eV. What is the maximum kinetic energy of electrons ejected from metal B, in eV?",
            "Die Katode einer Fotozelle wird zuerst aus Metall A, dann aus Metall B gefertigt; in beiden Fällen fällt dasselbe einfarbige Licht auf die Katode. Die maximale kinetische Energie der aus Metall A ausgelösten Elektronen beträgt K<sub>A</sub> = {KA} eV, die Austrittsarbeiten sind W<sub>A</sub> = {WA} eV und W<sub>B</sub> = {WB} eV. Wie groß ist die maximale kinetische Energie der aus Metall B ausgelösten Elektronen, in eV?")),
        },
        { // k2: iki fotosel yan yana
          figure: figs[2],
          text: X((w) => w("Yan yana duran iki özdeş fotoselden birinin katodu A, ötekininki B metalinden yapılmıştır; ikisine de aynı kaynaktan gelen tek renkli ışık düşürülüyor. K₁ katodundan sökülen elektronların en büyük kinetik enerjisi K<sub>A</sub> = {KA} eV'tur; iş fonksiyonları W<sub>A</sub> = {WA} eV, W<sub>B</sub> = {WB} eV'tur. K₂ katodundan sökülen elektronların en büyük kinetik enerjisi kaç eV'tur?",
            "Of two identical photocells standing side by side, one has a cathode of metal A, the other of metal B; the same monochromatic light from one source falls on both. Electrons ejected from cathode K₁ have a maximum kinetic energy of K<sub>A</sub> = {KA} eV; the work functions are W<sub>A</sub> = {WA} eV and W<sub>B</sub> = {WB} eV. What is the maximum kinetic energy of electrons ejected from cathode K₂, in eV?",
            "Von zwei nebeneinanderstehenden, gleichen Fotozellen hat die eine eine Katode aus Metall A, die andere aus Metall B; auf beide fällt dasselbe einfarbige Licht derselben Quelle. Die aus Katode K₁ ausgelösten Elektronen haben die maximale kinetische Energie K<sub>A</sub> = {KA} eV; die Austrittsarbeiten sind W<sub>A</sub> = {WA} eV und W<sub>B</sub> = {WB} eV. Wie groß ist die maximale kinetische Energie der aus Katode K₂ ausgelösten Elektronen, in eV?")),
        },
        { // k3: elektroskop plakası
          figure: figs[3],
          text: X((w) => w("Negatif yüklü bir elektroskobun topuzuna bağlı metal plakaya morötesi ışık düşürülünce elektronlar sökülüyor. A metali plakadayken sökülen elektronların en büyük kinetik enerjisi K<sub>A</sub> = {KA} eV'tur. Deney aynı ışıkla B metalinden yapılmış plakayla yinelenirse sökülen elektronların en büyük kinetik enerjisi kaç eV olur? (W<sub>A</sub> = {WA} eV, W<sub>B</sub> = {WB} eV)",
            "Ultraviolet light falls on a metal plate connected to the knob of a negatively charged electroscope and electrons are ejected. With metal A as the plate, the maximum kinetic energy of the ejected electrons is K<sub>A</sub> = {KA} eV. If the experiment is repeated with the same light and a plate made of metal B, what is the maximum kinetic energy of the ejected electrons, in eV? (W<sub>A</sub> = {WA} eV, W<sub>B</sub> = {WB} eV)",
            "UV-Licht fällt auf eine Metallplatte am Knopf eines negativ geladenen Elektroskops, und Elektronen werden ausgelöst. Mit Metall A als Platte beträgt die maximale kinetische Energie der ausgelösten Elektronen K<sub>A</sub> = {KA} eV. Wird der Versuch mit demselben Licht und einer Platte aus Metall B wiederholt, wie groß ist dann die maximale kinetische Energie der ausgelösten Elektronen, in eV? (W<sub>A</sub> = {WA} eV, W<sub>B</sub> = {WB} eV)")),
        },
        { // k4: vakum odasında iki metal şerit
          figure: figs[4],
          text: X((w) => w("Vakum odasında yan yana duran A ve B metal şeritlerine aynı kaynaktan gelen tek renkli ışık düşürülüyor ve sökülen elektronlar bir dedektörle sayılıyor. A şeridinden sökülen elektronların en büyük kinetik enerjisi K<sub>A</sub> = {KA} eV, iş fonksiyonları W<sub>A</sub> = {WA} eV ve W<sub>B</sub> = {WB} eV'tur. B şeridinden sökülen elektronların en büyük kinetik enerjisi kaç eV'tur?",
            "Monochromatic light from the same source falls on metal strips A and B standing side by side in a vacuum chamber, and the ejected electrons are counted with a detector. The maximum kinetic energy of electrons ejected from strip A is K<sub>A</sub> = {KA} eV, and the work functions are W<sub>A</sub> = {WA} eV and W<sub>B</sub> = {WB} eV. What is the maximum kinetic energy of electrons ejected from strip B, in eV?",
            "Auf die in einer Vakuumkammer nebeneinanderstehenden Metallstreifen A und B fällt einfarbiges Licht derselben Quelle, und die ausgelösten Elektronen werden mit einem Detektor gezählt. Die maximale kinetische Energie der aus Streifen A ausgelösten Elektronen beträgt K<sub>A</sub> = {KA} eV, die Austrittsarbeiten sind W<sub>A</sub> = {WA} eV und W<sub>B</sub> = {WB} eV. Wie groß ist die maximale kinetische Energie der aus Streifen B ausgelösten Elektronen, in eV?")),
        },
        { // k5: döner katot tablası
          figure: figs[5],
          text: X((w) => w("Bir deneyde yarısı A, yarısı B metalinden yapılmış bir disk, dönerken aynı tek renkli ışık huzmesinin önünden geçiriliyor. Işık A yarısına düştüğünde sökülen elektronların en büyük kinetik enerjisi K<sub>A</sub> = {KA} eV'tur. W<sub>A</sub> = {WA} eV ve W<sub>B</sub> = {WB} eV olduğuna göre ışık B yarısına düştüğünde sökülen elektronların en büyük kinetik enerjisi kaç eV'tur?",
            "In an experiment a disc made half of metal A and half of metal B is rotated through the same monochromatic light beam. When the light falls on half A, the maximum kinetic energy of the ejected electrons is K<sub>A</sub> = {KA} eV. With W<sub>A</sub> = {WA} eV and W<sub>B</sub> = {WB} eV, what is the maximum kinetic energy of the ejected electrons when the light falls on half B, in eV?",
            "Bei einem Versuch wird eine Scheibe, die zur Hälfte aus Metall A und zur Hälfte aus Metall B besteht, im Drehen durch denselben einfarbigen Lichtstrahl geführt. Fällt das Licht auf die Hälfte A, beträgt die maximale kinetische Energie der ausgelösten Elektronen K<sub>A</sub> = {KA} eV. Mit W<sub>A</sub> = {WA} eV und W<sub>B</sub> = {WB} eV: Wie groß ist die maximale kinetische Energie der ausgelösten Elektronen, wenn das Licht auf die Hälfte B fällt, in eV?")),
        },
      ],
    });
  }

  // ---------- fiz12-modern-foton-akim-kolay: fotoakım I = N·e (her foton bir elektron) ----------
  { // aile modern-foton-akim
    const nEt = (f, v) => "N = " + f.n(v.n) + "·10¹⁴ " + FC(f, "foton/s", "photons/s", "Photonen/s");
    const figs = {
      1: (v, f) => { // lazer işaretçi + vakumlu fotosel
        const s = f.svg(340, 188);
        s.add(f.rect(14, 50, 70, 16, "obj", 4), f.text(49, 38, FC(f, "lazer işaretçi", "laser pointer", "Laserpointer"), { halo: true }), f.line(84, 58, 134, 66, "acc"),
          f.fotoelektrik({ x: 160, y: 30, w: 150, h: 76, isik: 1, elektron: 0, devre: true, etAlt: true, et: { katot: FC(f, "katot", "cathode", "Katode"), anot: FC(f, "anot", "anode", "Anode") } }), f.text(170, 180, nEt(f, v), { halo: true }));
        return s;
      },
      2: (v, f) => { // güneş pili: yüzey + gelen ışınlar
        const s = f.svg(340, 170);
        s.add(f.poly([[100, 120], [240, 120], [270, 90], [130, 90]]), f.line(140, 92, 160, 118, "thin"), f.line(180, 92, 200, 118, "thin"), f.line(220, 92, 240, 118, "thin"),
          f.arrow(120, 14, 150, 80, "acc", 8), f.arrow(170, 14, 195, 80, "acc", 8), f.arrow(220, 14, 240, 80, "acc", 8), f.text(60, 30, FC(f, "güneş pili", "solar cell", "Solarzelle"), { halo: true }), f.text(170, 150, nEt(f, v), { halo: true }));
        return s;
      },
      3: (v, f) => { // fiber optik: kablo + fotodiyot
        const s = f.svg(340, 170);
        s.add(f.line(14, 70, 200, 70, "ln thick"), f.line(14, 76, 200, 76, "thin"), f.text(106, 52, FC(f, "optik fiber", "optical fibre", "Glasfaser"), { halo: true }),
          f.rect(200, 52, 56, 40, "obj", 4), f.text(228, 72, "PD", { cls: "b" }), f.arrow(262, 72, 300, 72, "ln", 7), f.text(284, 56, "I", { halo: true, cls: "b" }), f.text(170, 130, nEt(f, v), { halo: true }));
        return s;
      },
      4: (v, f) => { // UV lamba + çinko plaka + ampermetre
        const s = f.svg(340, 170);
        s.add(f.ampul(60, 50, 14), f.text(60, 78, FC(f, "UV lamba", "UV lamp", "UV-Lampe"), { halo: true }), f.arrow(76, 56, 150, 84, "acc", 8), f.arrow(76, 48, 150, 70, "acc", 8), f.rect(150, 50, 12, 80, "obj", 1),
          f.text(156, 146, FC(f, "çinko plaka", "zinc plate", "Zinkplatte"), { halo: true }), f.line(162, 90, 230, 90), f.ampermetre(244, 90), f.text(244, 126, nEt(f, v), { halo: true, size: 11 }));
        return s;
      },
      5: (v, f) => { // dijital kamera: mercek + sensör
        const s = f.svg(340, 170);
        s.add(f.path("M 80 40 Q 96 80 80 120 Q 64 80 80 40", "obj"), f.arrow(14, 62, 74, 70, "acc", 8), f.arrow(14, 98, 74, 90, "acc", 8), f.line(80, 80, 200, 80, "dash"), f.rect(200, 50, 12, 60, "obj", 1),
          f.text(80, 142, FC(f, "mercek", "lens", "Linse"), { halo: true }), f.text(206, 124, FC(f, "sensör pikseli", "sensor pixel", "Sensorpixel"), { halo: true, size: 11 }), f.text(270, 40, nEt(f, v), { halo: true, size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-foton-akim-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-foton-akim", outcome: "FİZ.12.4.2",
      vars: { n: { values: [2, 5, 8, 10, 25, 50] } },
      where: [ex("16 * n", 0)],
      answer: "16 * n", unit: "µA",
      distractors: ["1.6 * n", "160 * n", "n / 16", "16 / n"],
      steps: X((w) => [
        w("Saniyede N = {n}·10¹⁴ elektron sökülür; her elektronun yükü e = 1,6·10⁻¹⁹ C olduğundan saniyede geçen yük I = N·e dir.", "N = {n}·10¹⁴ electrons are ejected per second; each electron carries e = 1.6·10⁻¹⁹ C, so the charge passing per second is I = N·e.", "Pro Sekunde werden N = {n}·10¹⁴ Elektronen ausgelöst; jedes trägt e = 1,6·10⁻¹⁹ C, also ist die pro Sekunde fließende Ladung I = N·e."),
        w("I = {n}·10¹⁴ · 1,6·10⁻¹⁹ = {=1.6*n:2}·10⁻⁵ A = {=16*n:0} µA.", "I = {n}·10¹⁴ · 1.6·10⁻¹⁹ = {=1.6*n:2}·10⁻⁵ A = {=16*n:0} µA.", "I = {n}·10¹⁴ · 1,6·10⁻¹⁹ = {=1.6*n:2}·10⁻⁵ A = {=16*n:0} µA.")]),
      scenarios: [
        { // k1: lazer işaretçi + vakumlu fotosel
          figure: figs[1],
          text: X((w) => w("Bir lazer işaretçinin ışığı vakumlu bir fotoselin katoduna düşüyor; katoda saniyede {n}·10¹⁴ foton ulaşıyor ve her foton bir fotoelektron söküyor (hepsi anoda varıyor). Devrede ölçülen fotoakım kaç µA'dir? (e = 1,6·10⁻¹⁹ C)",
            "The light of a laser pointer falls on the cathode of a vacuum photocell; {n}·10¹⁴ photons reach the cathode per second and each photon ejects one photoelectron (all reach the anode). What photocurrent is measured in the circuit, in µA? (e = 1.6·10⁻¹⁹ C)",
            "Das Licht eines Laserpointers fällt auf die Katode einer Vakuum-Fotozelle; pro Sekunde erreichen {n}·10¹⁴ Photonen die Katode, und jedes löst ein Fotoelektron aus (alle erreichen die Anode). Welcher Fotostrom wird im Stromkreis gemessen, in µA? (e = 1,6·10⁻¹⁹ C)")),
        },
        { // k2: güneş pili
          figure: figs[2],
          text: X((w) => w("Bir güneş pilinin yüzeyine saniyede {n}·10¹⁴ foton düşüyor ve her foton devreye bir elektron kazandırıyor. Pilin dış devresindeki akım kaç µA'dir? (e = 1,6·10⁻¹⁹ C)",
            "{n}·10¹⁴ photons fall on the surface of a solar cell per second and each photon supplies the circuit with one electron. What is the current in the external circuit of the cell, in µA? (e = 1.6·10⁻¹⁹ C)",
            "Pro Sekunde fallen {n}·10¹⁴ Photonen auf die Fläche einer Solarzelle, und jedes Photon liefert dem Stromkreis ein Elektron. Wie groß ist der Strom im äußeren Stromkreis der Zelle, in µA? (e = 1,6·10⁻¹⁹ C)")),
        },
        { // k3: fiber optik alıcısı
          figure: figs[3],
          text: X((w) => w("Bir fiber optik hattın ucundaki fotodiyota (PD) saniyede {n}·10¹⁴ foton ulaşıyor ve her foton bir yük taşıyıcı elektron üretiyor. Fotodiyotun verdiği akım kaç µA'dir? (e = 1,6·10⁻¹⁹ C)",
            "{n}·10¹⁴ photons per second reach the photodiode (PD) at the end of a fibre-optic line and each photon produces one charge-carrying electron. What current does the photodiode deliver, in µA? (e = 1.6·10⁻¹⁹ C)",
            "Am Ende einer Glasfaserstrecke erreichen die Fotodiode (PD) pro Sekunde {n}·10¹⁴ Photonen, und jedes Photon erzeugt ein Ladungsträger-Elektron. Welchen Strom liefert die Fotodiode, in µA? (e = 1,6·10⁻¹⁹ C)")),
        },
        { // k4: UV lamba + çinko plaka
          figure: figs[4],
          text: X((w) => w("Bir UV lambanın ışığı çinko bir plakaya düşüyor; plakadan saniyede {n}·10¹⁴ elektron sökülüp toplanarak bir ampermetreden geçiriliyor. Ampermetrenin göstereceği akım kaç µA'dir? (e = 1,6·10⁻¹⁹ C)",
            "The light of a UV lamp falls on a zinc plate; {n}·10¹⁴ electrons per second are ejected from the plate, collected and passed through an ammeter. What current does the ammeter show, in µA? (e = 1.6·10⁻¹⁹ C)",
            "Das Licht einer UV-Lampe fällt auf eine Zinkplatte; pro Sekunde werden {n}·10¹⁴ Elektronen aus der Platte ausgelöst, gesammelt und durch ein Amperemeter geleitet. Welchen Strom zeigt das Amperemeter an, in µA? (e = 1,6·10⁻¹⁹ C)")),
        },
        { // k5: kamera sensör pikseli
          figure: figs[5],
          text: X((w) => w("Bir dijital kameranın sensör pikseline poz süresince saniyede ortalama {n}·10¹⁴ foton düşüyor ve her foton bir elektron serbest bırakıyor. Pikselin devresinden geçen ortalama akım kaç µA'dir? (e = 1,6·10⁻¹⁹ C)",
            "On average {n}·10¹⁴ photons per second fall on a pixel of a digital camera sensor during exposure and each photon releases one electron. What is the average current through the pixel's circuit, in µA? (e = 1.6·10⁻¹⁹ C)",
            "Auf einen Pixel eines Kamerasensors fallen während der Belichtung im Mittel {n}·10¹⁴ Photonen pro Sekunde, und jedes Photon setzt ein Elektron frei. Wie groß ist der mittlere Strom durch den Stromkreis des Pixels, in µA? (e = 1,6·10⁻¹⁹ C)")),
        },
      ],
    });
  }

  // ---------- fiz12-modern-wien-kolay: Wien yasası λ<sub>maks</sub>·T = 2,9·10⁶ nm·K ----------
  { // aile modern-wien
    const Tet = (f, v, tr, en, de) => FC(f, tr, en, de) + ": T = " + f.n(v.T) + " K";
    const figs = {
      1: (v, f) => { // yıldız
        const s = f.svg(340, 150);
        s.add(f.gezegen(110, 72, 34, "", { yildiz: true }), f.text(110, 128, Tet(f, v, "yıldız", "star", "Stern"), { halo: true }), f.arrow(170, 72, 250, 72, "acc", 8), f.text(262, 40, FC(f, "tayf", "spectrum", "Spektrum"), { halo: true }), f.text(262, 56, "λ = ?", { halo: true }));
        return s;
      },
      2: (v, f) => { // akkor lamba filamanı
        const s = f.svg(340, 150);
        s.add(f.circle(110, 70, 36), f.path("M96 100 L100 62 L106 80 L112 62 L118 80 L124 62 L124 100", "ln"), f.line(100, 104, 120, 104, "thick"), f.text(110, 126, Tet(f, v, "filaman", "filament", "Glühwendel"), { halo: true }), f.arrow(160, 70, 240, 70, "acc", 8), f.text(200, 52, "λ = ?", { halo: true }));
        return s;
      },
      3: (v, f) => { // elektrikli ocak + ısıl kamera
        const s = f.svg(340, 150);
        s.add(f.isitici(40, 90, 90, "plaka", ""), f.text(85, 128, Tet(f, v, "ocak", "hotplate", "Kochplatte"), { halo: true }), f.rect(220, 52, 70, 38, "obj", 5), f.circle(220, 71, 12), f.text(255, 112, FC(f, "ısıl kamera", "thermal camera", "Wärmebildkamera"), { halo: true }), f.arrow(134, 72, 206, 72, "acc", 8), f.text(170, 38, "λ = ?", { halo: true }));
        return s;
      },
      4: (v, f) => { // kızdırılmış demir
        const s = f.svg(340, 150);
        s.add(f.rect(60, 60, 120, 18, "obj", 3), f.alev(120, 100, 4), f.line(90, 100, 150, 100, "ln thick"), f.text(120, 126, Tet(f, v, "demir çubuk", "iron bar", "Eisenstab"), { halo: true }), f.arrow(200, 70, 280, 70, "acc", 8), f.text(250, 50, "λ = ?", { halo: true }));
        return s;
      },
      5: (v, f) => { // toz bulutu + uzay teleskobu
        const s = f.svg(340, 150);
        [[60, 60, 26], [92, 74, 22], [70, 92, 20], [104, 50, 16]].forEach(([x, y, r]) => s.add(f.circle(x, y, r, "ghost")));
        s.add(f.text(85, 128, Tet(f, v, "toz bulutu", "dust cloud", "Staubwolke"), { halo: true }), f.arrow(140, 72, 220, 72, "acc", 8), f.rect(232, 56, 60, 32, "obj", 4), f.text(262, 108, FC(f, "kızılötesi teleskop", "infrared telescope", "Infrarotteleskop"), { halo: true, size: 11 }), f.text(180, 50, "λ = ?", { halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-wien-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-wien", outcome: "FİZ.12.4.1",
      answer: "2900000 / T", unit: "nm",
      distractors: ["2 * 2900000 / T", "2900000 / (2 * T)", "290000 / T", "29000000 / T"],
      steps: X((w) => [
        w("Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁶ nm·K; cisim yaklaşık olarak kara cisim gibi ışır.", "Wien's law: λ<sub>max</sub>·T = 2.9·10⁶ nm·K; the body radiates approximately like a black body.", "Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁶ nm·K; der Körper strahlt näherungsweise wie ein schwarzer Körper."),
        w("λ<sub>maks</sub> = 2,9·10⁶ / T = 2,9·10⁶ / {T} = {=2900000/T:0} nm.", "λ<sub>max</sub> = 2.9·10⁶ / T = 2.9·10⁶ / {T} = {=2900000/T:0} nm.", "λ<sub>max</sub> = 2,9·10⁶ / T = 2,9·10⁶ / {T} = {=2900000/T:0} nm.")]),
      scenarios: [
        { // k1: yıldız
          vars: { T: { values: [3625, 5800, 7250, 14500] } }, where: [ex("2900000 / T", 0)], figure: figs[1],
          text: X((w) => w("Bir yıldızın yüzeyi yaklaşık olarak kara cisim gibi ışıma yapmaktadır ve yüzey sıcaklığı T = {T} K'dir. Işımasının en şiddetli olduğu dalga boyu λ<sub>maks</sub> kaç nm'dir? (Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁶ nm·K)",
            "The surface of a star radiates approximately like a black body, with a surface temperature of T = {T} K. At what wavelength λ<sub>max</sub> is its radiation most intense, in nm? (Wien's law: λ<sub>max</sub>·T = 2.9·10⁶ nm·K)",
            "Die Oberfläche eines Sterns strahlt näherungsweise wie ein schwarzer Körper, die Oberflächentemperatur beträgt T = {T} K. Bei welcher Wellenlänge λ<sub>max</sub> ist die Strahlung am intensivsten, in nm? (Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁶ nm·K)")),
        },
        { // k2: akkor lamba filamanı
          vars: { T: { values: [2320, 2900, 3625] } }, where: [ex("2900000 / T", 0)], figure: figs[2],
          text: X((w) => w("Bir akkor lambanın tungsten filamanı çalışırken T = {T} K sıcaklığa ulaşır ve yaklaşık olarak kara cisim gibi ışıma yapar. Filamanın en şiddetli yaydığı ışığın dalga boyu λ<sub>maks</sub> kaç nm'dir? (Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁶ nm·K)",
            "The tungsten filament of an incandescent lamp reaches T = {T} K in operation and radiates approximately like a black body. What is the wavelength λ<sub>max</sub> of the light it emits most intensely, in nm? (Wien's law: λ<sub>max</sub>·T = 2.9·10⁶ nm·K)",
            "Die Wolframwendel einer Glühlampe erreicht im Betrieb T = {T} K und strahlt näherungsweise wie ein schwarzer Körper. Welche Wellenlänge λ<sub>max</sub> hat das am stärksten abgestrahlte Licht, in nm? (Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁶ nm·K)")),
        },
        { // k3: elektrikli ocak + ısıl kamera
          vars: { T: { values: [580, 725, 1160] } }, where: [ex("2900000 / T", 0)], figure: figs[3],
          text: X((w) => w("Bir ısıl kameranın (kızılötesi görüntüleyici) karşısında yüzey sıcaklığı T = {T} K olan bir elektrikli ocak durmaktadır; ocak yaklaşık olarak kara cisim gibi ışıma yapar. Ocağın en şiddetli ışıdığı dalga boyu λ<sub>maks</sub> kaç nm'dir? (Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁶ nm·K)",
            "An electric hotplate with a surface temperature of T = {T} K stands in front of a thermal (infrared) camera; the hotplate radiates approximately like a black body. At what wavelength λ<sub>max</sub> does it radiate most intensely, in nm? (Wien's law: λ<sub>max</sub>·T = 2.9·10⁶ nm·K)",
            "Vor einer Wärmebildkamera (Infrarotkamera) steht eine Kochplatte mit der Oberflächentemperatur T = {T} K; sie strahlt näherungsweise wie ein schwarzer Körper. Bei welcher Wellenlänge λ<sub>max</sub> strahlt sie am stärksten, in nm? (Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁶ nm·K)")),
        },
        { // k4: kızdırılmış demir
          vars: { T: { values: [1000, 1160, 1450] } }, where: [ex("2900000 / T", 0)], figure: figs[4],
          text: X((w) => w("Bir demirci, bir demir çubuğu ateşte T = {T} K sıcaklığa kadar ısıtıyor; çubuk yaklaşık olarak kara cisim gibi ışıma yapar. Çubuğun en şiddetli ışıdığı dalga boyu λ<sub>maks</sub> kaç nm'dir? (Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁶ nm·K)",
            "A blacksmith heats an iron bar in the fire to T = {T} K; the bar radiates approximately like a black body. At what wavelength λ<sub>max</sub> does the bar radiate most intensely, in nm? (Wien's law: λ<sub>max</sub>·T = 2.9·10⁶ nm·K)",
            "Ein Schmied erhitzt einen Eisenstab im Feuer auf T = {T} K; der Stab strahlt näherungsweise wie ein schwarzer Körper. Bei welcher Wellenlänge λ<sub>max</sub> strahlt der Stab am stärksten, in nm? (Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁶ nm·K)")),
        },
        { // k5: toz bulutu
          vars: { T: { values: [145, 290] } }, where: [ex("2900000 / T", 0)], figure: figs[5],
          text: X((w) => w("Bir uzay teleskobu, sıcaklığı T = {T} K olan yıldızlararası bir toz bulutunu gözlüyor; bulut yaklaşık olarak kara cisim gibi ışıma yapar. Bulutun en şiddetli ışıdığı dalga boyu λ<sub>maks</sub> kaç nm'dir? (Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁶ nm·K)",
            "A space telescope observes an interstellar dust cloud at a temperature of T = {T} K; the cloud radiates approximately like a black body. At what wavelength λ<sub>max</sub> does the cloud radiate most intensely, in nm? (Wien's law: λ<sub>max</sub>·T = 2.9·10⁶ nm·K)",
            "Ein Weltraumteleskop beobachtet eine interstellare Staubwolke mit der Temperatur T = {T} K; die Wolke strahlt näherungsweise wie ein schwarzer Körper. Bei welcher Wellenlänge λ<sub>max</sub> strahlt die Wolke am stärksten, in nm? (Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁶ nm·K)")),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
