// FİZİK · modern fizik (12. sınıf) — yeni açık uçlu kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile13-modern.js) yeniden hesaplar. h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J.
(function () {
  "use strict";

  // ---------- fiz12-modern-iki-metal-acik: aynı ışık, iki farklı metal (beş düzenek) ----------
  { // aile modern-iki-metal
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const nm = (f, v) => f.n(v.lam) + " nm";
    const figs = {
      1: (v, f) => { // tek fotosel, katot iki metalden biri
        const s = f.svg(340, 190);
        s.add(f.fotoelektrik({ x: 120, y: 40, devre: true, etAlt: true, elektron: 0, et: { katot: "K", anot: "A", isik: "λ = " + nm(f, v) } }), f.text(170, 6, FC(f, "katot: önce A metali, sonra B metali", "cathode: first metal A, then metal B", "Katode: erst Metall A, dann Metall B"), { halo: true, cls: "mut" }));
        return s;
      },
      2: (v, f) => { // iki fotosel, tek lamba
        const s = f.svg(340, 190);
        s.add(f.fotoelektrik({ x: 20, y: 40, w: 140, devre: false, etAlt: true, elektron: 0, et: { katot: "K₁", anot: "A", isik: "λ = " + nm(f, v) } }), f.fotoelektrik({ x: 180, y: 40, w: 140, elektron: 0, etAlt: true, et: { katot: "K₂", anot: "A", isik: "λ = " + nm(f, v) } }),
          f.text(90, 146, FC(f, "K₁: A metali", "K₁: metal A", "K₁: Metall A"), { halo: true }), f.text(250, 146, FC(f, "K₂: B metali", "K₂: metal B", "K₂: Metall B"), { halo: true }));
        return s;
      },
      3: (v, f) => { // elektroskop + plaka, UV
        const s = f.svg(340, 222);
        s.add(f.elektroskop(110, 76, { yuk: "−", aci: 30 }), f.rect(70, 42, 80, 8, "obj", 1), f.line(110, 50, 110, 64), f.text(110, 28, FC(f, "plaka (negatif yüklü)", "plate (negatively charged)", "Platte (negativ geladen)"), { halo: true }),
          f.arrow(250, 24, 156, 44, "acc", 8), f.arrow(262, 46, 156, 50, "acc", 8), f.text(262, 14, FC(f, "UV ışık", "UV light", "UV-Licht") + ": " + nm(f, v), { a: "middle", halo: true }),
          f.text(110, 212, FC(f, "plaka: önce A, sonra B", "plate: first A, then B", "Platte: erst A, dann B"), { halo: true, cls: "mut" }));
        return s;
      },
      4: (v, f) => { // durdurma gerilimi ölçümü
        const s = f.svg(340, 190);
        s.add(f.fotoelektrik({ x: 50, y: 40, devre: true, etAlt: true, elektron: 0, et: { katot: "K", anot: "A", isik: "λ = " + nm(f, v) } }), f.text(214, 56, "V_s = " + f.n(v.Vs) + " V", { halo: true, a: "start" }),
          f.text(214, 76, FC(f, "(katot: A metali)", "(cathode: metal A)", "(Katode: Metall A)"), { halo: true, cls: "mut", a: "start", size: 11 }));
        return s;
      },
      5: (v, f) => { // eşik dalga boyları verilmiş; iki levha tek ışık
        const s = f.svg(340, 190);
        s.add(f.fotoelektrik({ x: 90, y: 40, devre: true, etAlt: true, elektron: 0, et: { katot: "K", anot: "A", isik: "λ = " + nm(f, v) } }), f.text(170, 6, FC(f, "katot: A metali, sonra B metali", "cathode: metal A, then metal B", "Katode: Metall A, dann Metall B"), { halo: true, cls: "mut" }));
        return s;
      },
    };
    const base = { E: "1240 / lam", K: "E - WA", em: "if(E > WB, 1, 2)" };
    const baseW = { WA: { values: [2.1, 2.3, 2.9] }, WB: { values: [4.1, 4.3, 4.7] }, lam: { values: [200, 248, 250, 310, 400, 500] } };
    const whereW = [ex("E", 2), "E > WA + 0.2", "abs(E - WB) >= 0.15", ex("K", 2), "WA < WB"];
    QB.add({
      id: "fiz12-modern-iki-metal-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-iki-metal", outcome: "FİZ.12.4.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "eV", answer: "E", decimals: 2,
          text: L3("Işığın bir fotonunun enerjisi kaç eV'tur? (h·c = 1240 eV·nm)", "What is the energy of one photon of the light, in eV? (h·c = 1240 eV·nm)", "Welche Energie in eV hat ein Photon des Lichts? (h·c = 1240 eV·nm)"),
          solution: L3("E = h·c / λ = 1240 / {lam} = {E:2} eV.", "E = h·c / λ = 1240 / {lam} = {E:2} eV.", "E = h·c / λ = 1240 / {lam} = {E:2} eV.") },
        { kind: "number", points: 2, unit: "eV", answer: "K", decimals: 2,
          text: L3("A metalinin iş fonksiyonu W<sub>A</sub> = {WA} eV'tur. A'dan sökülen elektronların en büyük kinetik enerjisi kaç eV'tur?", "The work function of metal A is W<sub>A</sub> = {WA} eV. What is the maximum kinetic energy of the electrons ejected from A, in eV?", "Die Austrittsarbeit von Metall A beträgt W<sub>A</sub> = {WA} eV. Wie groß ist die maximale kinetische Energie der aus A herausgelösten Elektronen, in eV?"),
          partial: [{ points: 1, text: L3("Einstein bağıntısını yazar: E = W + K<sub>maks</sub>.", "Writes Einstein's equation: E = W + K<sub>max</sub>.", "Schreibt die Einstein-Gleichung: E = W + K<sub>max</sub>.") }],
          solution: L3("K<sub>maks</sub> = E − W<sub>A</sub> = {E:2} − {WA} = {K:2} eV.", "K<sub>max</sub> = E − W<sub>A</sub> = {E:2} − {WA} = {K:2} eV.", "K<sub>max</sub> = E − W<sub>A</sub> = {E:2} − {WA} = {K:2} eV.") },
        { kind: "select", points: 2,
          text: L3("B metalinin iş fonksiyonu W<sub>B</sub> = {WB} eV'tur. Aynı ışık B metaline düşürülürse elektron sökülür mü?", "The work function of metal B is W<sub>B</sub> = {WB} eV. If the same light falls on metal B, are electrons ejected?", "Die Austrittsarbeit von Metall B beträgt W<sub>B</sub> = {WB} eV. Werden Elektronen herausgelöst, wenn dasselbe Licht auf Metall B fällt?"),
          options: [L3("Evet, sökülür", "Yes, they are ejected", "Ja, sie werden herausgelöst"), L3("Hayır, sökülmez", "No, they are not ejected", "Nein, sie werden nicht herausgelöst")], answer: "em",
          solution: L3("Foton enerjisi E = {E:2} eV, W<sub>B</sub> = {WB} eV: E {if:em == 1|> W<sub>B</sub> olduğundan elektron sökülür.|< W<sub>B</sub> olduğundan hiçbir elektron sökülmez.}", "Photon energy E = {E:2} eV and W<sub>B</sub> = {WB} eV: since E {if:em == 1|> W<sub>B</sub>, electrons are ejected.|< W<sub>B</sub>, no electrons are ejected.}", "Photonenenergie E = {E:2} eV und W<sub>B</sub> = {WB} eV: Da E {if:em == 1|> W<sub>B</sub> ist, werden Elektronen herausgelöst.|< W<sub>B</sub> ist, werden keine Elektronen herausgelöst.}") },
        { kind: "number", points: 2, unit: "nm", answer: "l0", decimals: 0,
          text: L3("A metalinin eşik dalga boyu kaç nm'dir?", "What is the threshold wavelength of metal A, in nm?", "Wie groß ist die Grenzwellenlänge von Metall A, in nm?"),
          partial: [{ points: 1, text: L3("Eşikte foton enerjisinin iş fonksiyonuna eşit olduğunu yazar (h·c/λ₀ = W).", "States that at threshold the photon energy equals the work function (h·c/λ₀ = W).", "Gibt an, dass an der Grenze die Photonenenergie gleich der Austrittsarbeit ist (h·c/λ₀ = W).") }],
          solution: L3("λ₀ = h·c / W<sub>A</sub> = 1240 / {WA} ≈ {l0:0} nm (bu dalga boyundan büyük dalga boylarında elektron sökülmez).", "λ₀ = h·c / W<sub>A</sub> = 1240 / {WA} ≈ {l0:0} nm (for longer wavelengths no electrons are ejected).", "λ₀ = h·c / W<sub>A</sub> = 1240 / {WA} ≈ {l0:0} nm (bei größeren Wellenlängen werden keine Elektronen herausgelöst).") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Işığın şiddetini (gücünü) iki katına çıkarırsak A metalinden sökülen elektronlar iki kat büyük kinetik enerjiyle çıkar.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “If we double the intensity (power) of the light, the electrons ejected from metal A leave with twice the kinetic energy.” Evaluate this claim using your results.", "Ein Schüler sagt: „Verdoppeln wir die Intensität (Leistung) des Lichts, verlassen die aus Metall A herausgelösten Elektronen mit doppelter kinetischer Energie das Metall.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Katılmam. K<sub>maks</sub> = E − W yalnızca foton enerjisine (dalga boyuna) ve metale bağlıdır; burada K<sub>maks</sub> = {K:2} eV'tur ve şiddet artınca değişmez. Şiddet yalnızca saniyede gelen foton sayısını artırır; bu da sökülen elektron sayısını (akımı) iki katına çıkarır. Her elektron bir foton soğurduğu için enerjisini foton sayısı değil, foton enerjisi belirler.", "I disagree. K<sub>max</sub> = E − W depends only on the photon energy (wavelength) and the metal; here K<sub>max</sub> = {K:2} eV and it does not change with intensity. Intensity only raises the number of photons arriving per second, which doubles the number of ejected electrons (the current). Since each electron absorbs one photon, its energy is set by the photon energy, not by the number of photons.", "Ich stimme nicht zu. K<sub>max</sub> = E − W hängt nur von der Photonenenergie (Wellenlänge) und vom Metall ab; hier ist K<sub>max</sub> = {K:2} eV, und es ändert sich nicht mit der Intensität. Die Intensität erhöht nur die Zahl der pro Sekunde eintreffenden Photonen, wodurch sich die Zahl der herausgelösten Elektronen (der Strom) verdoppelt. Da jedes Elektron ein Photon absorbiert, bestimmt die Photonenenergie, nicht die Photonenzahl seine Energie."),
          rubric: [{ points: 1, text: L3("K<sub>maks</sub>'ın foton enerjisine ve metale bağlı, şiddetten bağımsız olduğunu belirtir.", "States that K<sub>max</sub> depends on photon energy and metal, not on intensity.", "Gibt an, dass K<sub>max</sub> von Photonenenergie und Metall abhängt, nicht von der Intensität.") }, { points: 1, text: L3("Şiddetin foton sayısını (akımı) etkilediğini açıklar.", "Explains that intensity changes the number of photons (the current).", "Erklärt, dass die Intensität die Photonenzahl (den Strom) beeinflusst.") }] },
      ],
      scenarios: [
        { // k1: tek fotosel; katot sırayla A ve B
          vars: { ...baseW, ...base, lam: { values: [200, 248, 250] }, l0: "1240 / WA" }, where: [...whereW, "E > WB"], figure: figs[1], // yüksek enerjili foton: B'den de elektron söker
          text: X((w) => w("Bir fotoselin katodu önce A metalinden, sonra B metalinden yapılıyor; her iki durumda da katoda dalga boyu {lam} nm olan tek renkli ışık düşürülüyor. Aşağıdaki soruları cevaplayınız (A ve B'nin iş fonksiyonları soruların içinde verilmiştir).",
            "The cathode of a photocell is made first of metal A, then of metal B; in both cases monochromatic light of wavelength {lam} nm falls on it. Answer the questions below (the work functions of A and B are given in the questions).",
            "Die Katode einer Fotozelle wird zuerst aus Metall A, dann aus Metall B gefertigt; in beiden Fällen fällt einfarbiges Licht der Wellenlänge {lam} nm darauf. Beantworte die folgenden Fragen (die Austrittsarbeiten von A und B stehen in den Fragen).")),
        },
        { // k2: iki fotosel yan yana, aynı lamba
          vars: { ...baseW, ...base, lam: { values: [310, 400, 500] }, l0: "1240 / WA" }, where: [...whereW, "E < WB"], figure: figs[2], // düşük enerjili foton: B'den elektron sökmez
          text: X((w) => w("Yan yana duran iki özdeş fotoselden birinin katodu A, ötekininki B metalinden yapılmıştır. İkisine de aynı kaynaktan gelen, dalga boyu {lam} nm olan tek renkli ışık düşürülüyor. Aşağıdaki soruları cevaplayınız (A ve B'nin iş fonksiyonları soruların içinde verilmiştir).",
            "Of two identical photocells standing side by side, one has a cathode of metal A, the other of metal B. Monochromatic light of wavelength {lam} nm from the same source falls on both. Answer the questions below (the work functions of A and B are given in the questions).",
            "Von zwei nebeneinanderstehenden, gleichen Fotozellen hat die eine eine Katode aus Metall A, die andere aus Metall B. Auf beide fällt einfarbiges Licht der Wellenlänge {lam} nm aus derselben Quelle. Beantworte die folgenden Fragen (die Austrittsarbeiten von A und B stehen in den Fragen).")),
        },
        { // k3: UV ile elektroskop plakası (Hertz deneyi)
          vars: { WA: "4.3", WB: { values: [4.7, 5.6] }, lam: { values: [200, 248, 250] }, ...base, l0: "1240 / WA" }, where: [ex("E", 2), "abs(E - WB) >= 0.15"], figure: figs[3],
          text: X((w) => w("Negatif yüklü bir elektroskobun topuzuna bağlı çinko plakaya dalga boyu {lam} nm olan morötesi ışık düşürülüyor; elektroskobun yaprakları kapanmaya başlıyor. Deney, aynı ışıkla iş fonksiyonu W<sub>B</sub> olan başka bir metal plakayla (B) yinelenecektir. Çinkonun (A) iş fonksiyonu W<sub>A</sub> = 4,3 eV'tur; aşağıdaki soruları cevaplayınız.",
            "Ultraviolet light of wavelength {lam} nm falls on a zinc plate connected to the knob of a negatively charged electroscope; the leaves begin to close. The experiment is to be repeated with the same light and another metal plate B (work function W<sub>B</sub>). The work function of zinc (A) is W<sub>A</sub> = 4.3 eV; answer the questions below.",
            "UV-Licht der Wellenlänge {lam} nm fällt auf eine Zinkplatte, die am Knopf eines negativ geladenen Elektroskops sitzt; die Blättchen beginnen sich zu schließen. Der Versuch wird mit demselben Licht und einer anderen Metallplatte B (Austrittsarbeit W<sub>B</sub>) wiederholt. Die Austrittsarbeit von Zink (A) beträgt W<sub>A</sub> = 4,3 eV; beantworte die folgenden Fragen.")),
          parts: [{}, {}, {}, {}, {}],
        },
        { // k4: durdurma gerilimi verilmiş; A'nın iş fonksiyonu sorulur
          vars: { Vs: { values: [0.5, 0.7, 1, 1.2, 1.5] }, WB: { values: [3.1, 4.1, 4.7] }, lam: { values: [200, 248, 250, 310] }, ...base, WA: "E - Vs", K: "Vs", l0: "1240 / WA" },
          where: [ex("E", 2), ex("WA", 2), "WA < WB", "abs(E - WB) >= 0.15"], figure: figs[4],
          text: X((w) => w("Bir fotoselin katodu A metalinden yapılmıştır. Katoda dalga boyu {lam} nm olan ışık düşürülünce akımı durduran (durdurma) gerilim V<sub>s</sub> = {Vs} V ölçülüyor. Aşağıdaki soruları cevaplayınız; B, iş fonksiyonu W<sub>B</sub> olan başka bir metali göstermektedir.",
            "The cathode of a photocell is made of metal A. When light of wavelength {lam} nm falls on it, the stopping voltage that cuts off the current is measured as V<sub>s</sub> = {Vs} V. Answer the questions below; B is another metal with work function W<sub>B</sub>.",
            "Die Katode einer Fotozelle besteht aus Metall A. Fällt Licht der Wellenlänge {lam} nm darauf, wird als Gegenspannung, die den Strom unterbricht, V<sub>s</sub> = {Vs} V gemessen. Beantworte die folgenden Fragen; B ist ein anderes Metall mit der Austrittsarbeit W<sub>B</sub>.")),
          parts: [{}, { unit: "eV", answer: "WA", decimals: 2, text: L3("A metalinin iş fonksiyonu kaç eV'tur? (K<sub>maks</sub> = e·V<sub>s</sub>)", "What is the work function of metal A, in eV? (K<sub>max</sub> = e·V<sub>s</sub>)", "Wie groß ist die Austrittsarbeit von Metall A, in eV? (K<sub>max</sub> = e·V<sub>s</sub>)"),
              partial: [{ points: 1, text: L3("K<sub>maks</sub> = e·V<sub>s</sub> olduğunu yazar.", "Writes K<sub>max</sub> = e·V<sub>s</sub>.", "Schreibt K<sub>max</sub> = e·V<sub>s</sub>.") }],
              solution: L3("K<sub>maks</sub> = e·V<sub>s</sub> = {Vs} eV. W<sub>A</sub> = E − K<sub>maks</sub> = {E:2} − {Vs} = {WA:2} eV.", "K<sub>max</sub> = e·V<sub>s</sub> = {Vs} eV. W<sub>A</sub> = E − K<sub>max</sub> = {E:2} − {Vs} = {WA:2} eV.", "K<sub>max</sub> = e·V<sub>s</sub> = {Vs} eV. W<sub>A</sub> = E − K<sub>max</sub> = {E:2} − {Vs} = {WA:2} eV.") }, {}, {}, {}],
        },
        { // k5: eşik dalga boyları verilmiş
          vars: { l0A: { values: [310, 400, 500, 620] }, l0B: { values: [248, 250, 310, 400] }, lam: { values: [200, 248, 250, 310, 400, 500] }, WA: "1240 / l0A", WB: "1240 / l0B", ...base, l0: "1240 / WA" },
          where: ["l0A > l0B", ex("E", 2), ex("WA", 2), ex("WB", 2), "E > WA + 0.2", "abs(E - WB) >= 0.15", ex("K", 2)], figure: figs[5],
          text: X((w) => w("A ve B metallerinin eşik dalga boyları sırasıyla λ₀(A) = {l0A} nm ve λ₀(B) = {l0B} nm'dir. Aynı fotoselde katot sırayla bu metallerden yapılıp ikisine de dalga boyu {lam} nm olan ışık düşürülüyor. Aşağıdaki soruları cevaplayınız (soruların içindeki iş fonksiyonlarını eşik dalga boylarından kendiniz bulacaksınız).",
            "The threshold wavelengths of metals A and B are λ₀(A) = {l0A} nm and λ₀(B) = {l0B} nm. In the same photocell the cathode is made of these metals in turn and light of wavelength {lam} nm falls on it. Answer the questions below (you will find the work functions mentioned in the questions from the threshold wavelengths yourself).",
            "Die Grenzwellenlängen der Metalle A und B betragen λ₀(A) = {l0A} nm und λ₀(B) = {l0B} nm. In derselben Fotozelle wird die Katode nacheinander aus diesen Metallen gefertigt, und Licht der Wellenlänge {lam} nm fällt darauf. Beantworte die folgenden Fragen (die in den Fragen genannten Austrittsarbeiten bestimmst du selbst aus den Grenzwellenlängen).")),
          parts: [{}, { text: L3("A metalinden sökülen elektronların en büyük kinetik enerjisi kaç eV'tur? (W<sub>A</sub> = h·c / λ₀(A))", "What is the maximum kinetic energy of the electrons ejected from metal A, in eV? (W<sub>A</sub> = h·c / λ₀(A))", "Wie groß ist die maximale kinetische Energie der aus Metall A herausgelösten Elektronen, in eV? (W<sub>A</sub> = h·c / λ₀(A))"),
              solution: L3("W<sub>A</sub> = 1240 / {l0A} = {WA:2} eV; K<sub>maks</sub> = E − W<sub>A</sub> = {E:2} − {WA:2} = {K:2} eV.", "W<sub>A</sub> = 1240 / {l0A} = {WA:2} eV; K<sub>max</sub> = E − W<sub>A</sub> = {E:2} − {WA:2} = {K:2} eV.", "W<sub>A</sub> = 1240 / {l0A} = {WA:2} eV; K<sub>max</sub> = E − W<sub>A</sub> = {E:2} − {WA:2} = {K:2} eV.") },
            { text: L3("B metalinin iş fonksiyonu W<sub>B</sub> kaç eV'tur? Aynı ışık B'ye düşerse elektron sökülür mü?", "What is the work function W<sub>B</sub> of metal B, in eV? Are electrons ejected if the same light falls on B?", "Wie groß ist die Austrittsarbeit W<sub>B</sub> von Metall B, in eV? Werden Elektronen herausgelöst, wenn dasselbe Licht auf B fällt?"),
              solution: L3("W<sub>B</sub> = 1240 / {l0B} = {WB:2} eV; E = {E:2} eV {if:em == 1|> W<sub>B</sub> olduğundan elektron sökülür.|< W<sub>B</sub> olduğundan elektron sökülmez.}", "W<sub>B</sub> = 1240 / {l0B} = {WB:2} eV; E = {E:2} eV {if:em == 1|> W<sub>B</sub>, so electrons are ejected.|< W<sub>B</sub>, so no electrons are ejected.}", "W<sub>B</sub> = 1240 / {l0B} = {WB:2} eV; E = {E:2} eV {if:em == 1|> W<sub>B</sub>, also werden Elektronen herausgelöst.|< W<sub>B</sub>, also werden keine Elektronen herausgelöst.}") },
            { unit: "eV", answer: "WA", decimals: 2, text: L3("A metalinin iş fonksiyonu kaç eV'tur?", "What is the work function of metal A, in eV?", "Wie groß ist die Austrittsarbeit von Metall A, in eV?"),
              solution: L3("W<sub>A</sub> = h·c / λ₀(A) = 1240 / {l0A} = {WA:2} eV.", "W<sub>A</sub> = h·c / λ₀(A) = 1240 / {l0A} = {WA:2} eV.", "W<sub>A</sub> = h·c / λ₀(A) = 1240 / {l0A} = {WA:2} eV.") }, {}],
        },
      ],
    });
  }

  // ---------- fiz12-modern-foton-akim-acik: ışık gücü → foton akısı → fotoakım (beş düzenek) ----------
  { // aile modern-foton-akim
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const figs = {
      1: (v, f) => { // lazer işaretçi + vakumlu fotosel
        const s = f.svg(340, 170);
        s.add(f.rect(14, 50, 70, 16, "obj", 4), f.text(49, 38, FC(f, "lazer: " + f.n(v.P) + " mW", "laser: " + f.n(v.P) + " mW", "Laser: " + f.n(v.P) + " mW"), { halo: true }), f.line(84, 58, 134, 66, "acc"),
          f.fotoelektrik({ x: 160, y: 30, w: 150, h: 76, isik: 1, elektron: 0, devre: true, etAlt: true, et: { katot: "K", anot: "A" } }), f.text(150, 14, "λ = " + f.n(v.lam) + " nm", { halo: true, cls: "mut" }));
        return s;
      },
      2: (v, f) => { // güneş pili: yüzey + gelen ışınlar (ölçek: alan simgesel)
        const s = f.svg(340, 170);
        s.add(f.poly([[100, 120], [240, 120], [270, 90], [130, 90]]), f.line(140, 92, 160, 118, "thin"), f.line(180, 92, 200, 118, "thin"), f.line(220, 92, 240, 118, "thin"),
          f.arrow(120, 14, 150, 80, "acc", 8), f.arrow(170, 14, 195, 80, "acc", 8), f.arrow(220, 14, 240, 80, "acc", 8), f.text(80, 24, "λ = " + f.n(v.lam) + " nm", { halo: true, a: "end" }),
          f.text(170, 140, FC(f, "S = " + f.n(v.irr) + " W/m²,  alan " + f.n(v.alan) + " cm²", "S = " + f.n(v.irr) + " W/m²,  area " + f.n(v.alan) + " cm²", "S = " + f.n(v.irr) + " W/m²,  Fläche " + f.n(v.alan) + " cm²"), { halo: true }));
        return s;
      },
      3: (v, f) => { // fiber optik: kablo + fotodiyot
        const s = f.svg(340, 170);
        s.add(f.line(14, 70, 200, 70, "ln thick"), f.line(14, 76, 200, 76, "thin"), f.text(106, 52, FC(f, "optik fiber: " + f.n(v.P) + " mW", "optical fibre: " + f.n(v.P) + " mW", "Glasfaser: " + f.n(v.P) + " mW"), { halo: true }),
          f.rect(200, 52, 56, 40, "obj", 4), f.text(228, 72, "PD", { cls: "b" }), f.line(256, 72, 300, 72), f.text(280, 56, "I", { halo: true, cls: "b" }), f.arrow(262, 72, 300, 72, "ln", 7), f.text(106, 104, "λ = " + f.n(v.lam) + " nm", { halo: true, cls: "mut" }));
        return s;
      },
      4: (v, f) => { // UV lamba + çinko plaka + ampermetre
        const s = f.svg(340, 170);
        s.add(f.ampul(60, 50, 14), f.text(60, 78, FC(f, "UV lamba", "UV lamp", "UV-Lampe"), { halo: true }), f.arrow(76, 56, 150, 84, "acc", 8), f.arrow(76, 48, 150, 70, "acc", 8), f.rect(150, 50, 12, 80, "obj", 1),
          f.text(156, 140, FC(f, "çinko plaka", "zinc plate", "Zinkplatte"), { halo: true }), f.text(250, 40, "I = " + f.n(Math.round(v.I * 100) / 100) + " µA", { halo: true }), f.text(240, 96, "λ = " + f.n(v.lam) + " nm", { halo: true, cls: "mut" }));
        return s;
      },
      5: (v, f) => { // iki kaynak (kırmızı + mavi), tek fotosel
        const s = f.svg(340, 170);
        s.add(f.rect(14, 28, 70, 16, "obj", 4), f.text(49, 16, FC(f, "kırmızı: " + f.n(v.Pr) + " mW", "red: " + f.n(v.Pr) + " mW", "rot: " + f.n(v.Pr) + " mW"), { halo: true }), f.line(84, 36, 188, 66, "acc"),
          f.rect(14, 96, 70, 16, "obj", 4), f.text(49, 126, FC(f, "mavi: " + f.n(v.P) + " mW", "blue: " + f.n(v.P) + " mW", "blau: " + f.n(v.P) + " mW"), { halo: true }), f.line(84, 104, 188, 78, "acc"),
          f.fotoelektrik({ x: 170, y: 36, w: 140, h: 70, isik: 0, elektron: 0, devre: true, etAlt: true, et: { katot: "K", anot: "A" } }), f.text(100, 150, "λ_k = 620 nm,  λ_m = 400 nm", { halo: true, cls: "mut" }));
        return s;
      },
    };
    const base = { E: "1240 / lam", EJ: "E * 1.6", N: "P * 6.25 / E", I: "1.6 * eta * N", K: "E - W" };
    QB.add({
      id: "fiz12-modern-foton-akim-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-foton-akim", outcome: "FİZ.12.4.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "× 10⁻¹⁹ J", answer: "EJ", decimals: 2,
          text: L3("Işığın bir fotonunun enerjisi kaç × 10⁻¹⁹ J'dür? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)", "What is the energy of one photon of the light, in × 10⁻¹⁹ J? (h·c = 1240 eV·nm, 1 eV = 1.6·10⁻¹⁹ J)", "Welche Energie hat ein Photon des Lichts, in × 10⁻¹⁹ J? (h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J)"),
          partial: [{ points: 1, text: L3("E = h·c / λ ile foton enerjisini eV cinsinden bulur.", "Finds the photon energy in eV from E = h·c / λ.", "Bestimmt die Photonenenergie in eV aus E = h·c / λ.") }],
          solution: L3("E = 1240 / {lam} = {E:2} eV = {E:2} · 1,6·10⁻¹⁹ J = {EJ:2}·10⁻¹⁹ J.", "E = 1240 / {lam} = {E:2} eV = {E:2} · 1.6·10⁻¹⁹ J = {EJ:2}·10⁻¹⁹ J.", "E = 1240 / {lam} = {E:2} eV = {E:2} · 1,6·10⁻¹⁹ J = {EJ:2}·10⁻¹⁹ J.") },
        { kind: "number", points: 2, unit: "× 10¹⁵ s⁻¹", answer: "N", decimals: 2,
          text: L3("Işık kaynağından saniyede metale kaç foton gelir? (Cevabı 10¹⁵ cinsinden yazınız.)", "How many photons reach the metal per second? (Give the answer in units of 10¹⁵.)", "Wie viele Photonen treffen pro Sekunde auf das Metall? (Antwort in Einheiten von 10¹⁵.)"),
          partial: [{ points: 1, text: L3("N = P / E bağıntısını yazar.", "Writes N = P / E.", "Schreibt N = P / E.") }],
          solution: L3("N = P / E = {P}·10⁻³ / ({EJ:2}·10⁻¹⁹) ≈ {N:2}·10¹⁵ foton/s.", "N = P / E = {P}·10⁻³ / ({EJ:2}·10⁻¹⁹) ≈ {N:2}·10¹⁵ photons/s.", "N = P / E = {P}·10⁻³ / ({EJ:2}·10⁻¹⁹) ≈ {N:2}·10¹⁵ Photonen/s.") },
        { kind: "number", points: 2, unit: "µA", answer: "I", decimals: 1,
          text: L3("Her 100 fotondan {eta} tanesi bir elektron sökerse ve sökülen tüm elektronlar toplanırsa devredeki akım kaç µA olur? (e = 1,6·10⁻¹⁹ C)", "If {eta} out of every 100 photons eject an electron and all ejected electrons are collected, what is the current in the circuit, in µA? (e = 1.6·10⁻¹⁹ C)", "Wenn von je 100 Photonen {eta} ein Elektron auslösen und alle ausgelösten Elektronen gesammelt werden, wie groß ist der Strom im Stromkreis, in µA? (e = 1,6·10⁻¹⁹ C)"),
          partial: [{ points: 1, text: L3("Saniyede sökülen elektron sayısını (η·N) bulur.", "Finds the number of electrons ejected per second (η·N).", "Bestimmt die Zahl der pro Sekunde ausgelösten Elektronen (η·N).") }],
          solution: L3("Elektron sayısı = η·N = {=eta/100:2} · {N:2}·10¹⁵ s⁻¹. I = η·N·e = {=eta/100:2} · {N:2}·10¹⁵ · 1,6·10⁻¹⁹ ≈ {=I/1e6:6} A ≈ {I:1} µA.", "Electrons per second = η·N = {=eta/100:2} · {N:2}·10¹⁵ s⁻¹. I = η·N·e = {=eta/100:2} · {N:2}·10¹⁵ · 1.6·10⁻¹⁹ ≈ {=I/1e6:6} A ≈ {I:1} µA.", "Elektronen pro Sekunde = η·N = {=eta/100:2} · {N:2}·10¹⁵ s⁻¹. I = η·N·e = {=eta/100:2} · {N:2}·10¹⁵ · 1,6·10⁻¹⁹ ≈ {=I/1e6:6} A ≈ {I:1} µA.") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Işığın gücünü iki katına çıkarırsak hem akım hem de elektronların en büyük kinetik enerjisi iki katına çıkar.” diyor. Bu düzenekte iş fonksiyonu W = {W} eV olduğuna göre bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “If we double the power of the light, both the current and the maximum kinetic energy of the electrons double.” For this set-up, with work function W = {W} eV, evaluate this claim using your results.", "Ein Schüler sagt: „Verdoppeln wir die Leistung des Lichts, verdoppeln sich sowohl der Strom als auch die maximale kinetische Energie der Elektronen.“ Beurteile diese Aussage für diesen Aufbau mit der Austrittsarbeit W = {W} eV mit deinen Ergebnissen."),
          model: L3("Yalnızca akım için doğrudur: güç iki katına çıkınca saniyede gelen foton sayısı (N) ve dolayısıyla akım ≈ {=2*I:1} µA olur. Elektronların en büyük kinetik enerjisi K<sub>maks</sub> = E − W = {E:2} − {W} = {K:2} eV ise foton enerjisine bağlıdır ve güçten bağımsızdır; değişmez. Yani öğrencinin akım için söylediği doğru, kinetik enerji için söylediği yanlıştır.", "It is true only for the current: doubling the power doubles the number of photons per second (N) and hence the current to ≈ {=2*I:1} µA. The maximum kinetic energy K<sub>max</sub> = E − W = {E:2} − {W} = {K:2} eV depends on the photon energy and not on the power; it does not change. So the student is right about the current and wrong about the kinetic energy.", "Das stimmt nur für den Strom: Bei doppelter Leistung verdoppelt sich die Zahl der Photonen pro Sekunde (N) und damit der Strom auf ≈ {=2*I:1} µA. Die maximale kinetische Energie K<sub>max</sub> = E − W = {E:2} − {W} = {K:2} eV hängt von der Photonenenergie ab, nicht von der Leistung; sie ändert sich nicht. Der Schüler hat also beim Strom recht, bei der kinetischen Energie nicht."),
          rubric: [{ points: 1, text: L3("Akımın foton sayısıyla (güçle) orantılı olarak arttığını belirtir.", "States that the current grows in proportion to the photon number (power).", "Gibt an, dass der Strom proportional zur Photonenzahl (Leistung) wächst.") }, { points: 1, text: L3("K<sub>maks</sub>'ın foton enerjisine bağlı olup güçten bağımsız olduğunu belirtir.", "States that K<sub>max</sub> depends on photon energy and not on power.", "Gibt an, dass K<sub>max</sub> von der Photonenenergie, nicht von der Leistung abhängt.") }] },
      ],
      scenarios: [
        { // k1: lazer işaretçi + vakumlu fotosel
          vars: { lam: { values: [500, 620] }, P: { values: [1, 2, 3, 5] }, eta: { values: [1, 2, 4, 5] }, W: { values: [1.5, 1.8, 1.9] }, ...base },
          where: ["E > W + 0.1", ex("E", 2)], figure: figs[1],
          text: X((w) => w("Bir lazer işaretçi, dalga boyu {lam} nm ve gücü {P} mW olan ışığı, katodunun iş fonksiyonu W = {W} eV olan bir fotosele düşürüyor; ışığın tamamı katoda gelmektedir. Aşağıdaki soruları cevaplayınız.",
            "A laser pointer shines light of wavelength {lam} nm and power {P} mW onto a photocell whose cathode has work function W = {W} eV; all the light reaches the cathode. Answer the questions below.",
            "Ein Laserpointer strahlt Licht der Wellenlänge {lam} nm und der Leistung {P} mW auf eine Fotozelle, deren Katode die Austrittsarbeit W = {W} eV hat; das gesamte Licht erreicht die Katode. Beantworte die folgenden Fragen.")),
        },
        { // k2: güneş pili (şiddet × alan → güç)
          vars: { lam: { values: [500, 620] }, irr: { values: [50, 100, 200, 400] }, alan: { values: [1, 2, 5, 10] }, P: "irr * alan / 10", eta: { values: [40, 50, 60, 80] }, W: { values: [1.1, 1.5, 1.8] }, ...base },
          where: ["E > W + 0.1", ex("E", 2), ex("P", 2)], figure: figs[2],
          text: X((w) => w("Bir hesap makinesinin küçük güneş pili yüzeyine dik gelen, dalga boyu {lam} nm olan ışığın şiddeti S = {irr} W/m²'dir; pilin ışığı alan yüzeyi {alan} cm²'dir (1 cm² = 10⁻⁴ m²). Pil malzemesinin eşik enerjisi (iş fonksiyonu yerine) W = {W} eV'tur. Gelen ışığın gücü P = S·alan'dır; aşağıdaki soruları cevaplayınız (güç değerini mW cinsinden siz hesaplayacaksınız).",
            "Light of wavelength {lam} nm with intensity S = {irr} W/m² falls perpendicularly on the surface of a calculator's small solar cell; the light-collecting area is {alan} cm² (1 cm² = 10⁻⁴ m²). The threshold energy of the cell material (in place of a work function) is W = {W} eV. The incident power is P = S·area; answer the questions below (you will calculate the power in mW yourself).",
            "Licht der Wellenlänge {lam} nm mit der Intensität S = {irr} W/m² fällt senkrecht auf die Fläche der kleinen Solarzelle eines Taschenrechners; die lichtsammelnde Fläche beträgt {alan} cm² (1 cm² = 10⁻⁴ m²). Die Schwellenenergie des Zellmaterials (statt einer Austrittsarbeit) ist W = {W} eV. Die einfallende Leistung ist P = S·Fläche; beantworte die folgenden Fragen (die Leistung in mW berechnest du selbst).")),
          parts: [{}, { solution: L3("P = S·alan = {irr} · {alan}·10⁻⁴ = {=P/1000:4} W = {P:2} mW. N = P / E = {P:2}·10⁻³ / ({EJ:2}·10⁻¹⁹) ≈ {N:2}·10¹⁵ foton/s.", "P = S·area = {irr} · {alan}·10⁻⁴ = {=P/1000:4} W = {P:2} mW. N = P / E = {P:2}·10⁻³ / ({EJ:2}·10⁻¹⁹) ≈ {N:2}·10¹⁵ photons/s.", "P = S·Fläche = {irr} · {alan}·10⁻⁴ = {=P/1000:4} W = {P:2} mW. N = P / E = {P:2}·10⁻³ / ({EJ:2}·10⁻¹⁹) ≈ {N:2}·10¹⁵ Photonen/s.") }, {}, {}],
        },
        { // k3: fiber optik alıcısı (kızılötesi, E = 1 eV)
          vars: { lam: { values: [775, 1240] }, P: { values: [0.1, 0.2, 0.5, 1] }, eta: { values: [60, 70, 80, 90] }, W: { values: [0.6, 0.7, 0.8] }, ...base },
          where: ["E > W + 0.1", ex("E", 2)], figure: figs[3],
          text: X((w) => w("Bir fiber optik haberleşme hattında kızılötesi ışık sinyali, dalga boyu {lam} nm ve gücü {P} mW olarak alıcı fotodiyota (PD) ulaşıyor. Fotodiyot malzemesinin eşik enerjisi (iş fonksiyonu yerine) W = {W} eV'tur. Aşağıdaki soruları cevaplayınız.",
            "In a fibre-optic communication line an infrared light signal of wavelength {lam} nm and power {P} mW reaches the receiving photodiode (PD). The threshold energy of the photodiode material (in place of a work function) is W = {W} eV. Answer the questions below.",
            "In einer Glasfaser-Übertragungsstrecke erreicht ein Infrarot-Lichtsignal der Wellenlänge {lam} nm und der Leistung {P} mW die empfangende Fotodiode (PD). Die Schwellenenergie des Fotodiodenmaterials (statt einer Austrittsarbeit) beträgt W = {W} eV. Beantworte die folgenden Fragen.")),
        },
        { // k4: UV lamba + çinko plaka; akım verilmiş, güç sorulur
          vars: { lam: { values: [200, 248, 250] }, P: { values: [1, 2, 3, 4, 5] }, eta: { values: [2, 4, 5] }, W: "4.3", ...base },
          where: ["E > W + 0.1", ex("E", 2)], figure: figs[4],
          text: X((w) => w("Dalga boyu {lam} nm olan morötesi ışık, iş fonksiyonu W = {W} eV olan bir çinko plakaya düşüyor; ışığın her 100 fotonundan {eta} tanesi bir elektron sökmektedir ve sökülen tüm elektronlar toplanıp bir ampermetreden geçiriliyor, ampermetre I = {I:2} µA gösteriyor. Aşağıdaki soruları cevaplayınız; ışığın gücünü bilmediğinizi varsayınız.",
            "Ultraviolet light of wavelength {lam} nm falls on a zinc plate of work function W = {W} eV; {eta} out of every 100 photons of the light eject an electron, and all the ejected electrons are collected and passed through an ammeter, which reads I = {I:2} µA. Answer the questions below, assuming you do not know the power of the light.",
            "UV-Licht der Wellenlänge {lam} nm fällt auf eine Zinkplatte mit der Austrittsarbeit W = {W} eV; von je 100 Photonen des Lichts löst {eta} ein Elektron aus, und alle ausgelösten Elektronen werden gesammelt und durch ein Amperemeter geleitet, das I = {I:2} µA anzeigt. Beantworte die folgenden Fragen; nimm an, die Leistung des Lichts sei unbekannt.")),
          parts: [{}, { text: L3("Saniyede plakaya kaç foton gelmektedir? (Cevabı 10¹⁵ cinsinden yazınız.)", "How many photons reach the plate per second? (Give the answer in units of 10¹⁵.)", "Wie viele Photonen treffen pro Sekunde auf die Platte? (Antwort in Einheiten von 10¹⁵.)"),
              partial: [{ points: 1, text: L3("Saniyede sökülen elektron sayısını I / e ile bulur.", "Finds the number of electrons ejected per second from I / e.", "Bestimmt die Zahl der pro Sekunde ausgelösten Elektronen aus I / e.") }],
              solution: L3("Elektron sayısı = I / e = {I:2}·10⁻⁶ / 1,6·10⁻¹⁹ = {=I/1.6:3}·10¹³ s⁻¹; N = bu sayı / η = {=I/1.6:3}·10¹³ / {=eta/100:2} ≈ {N:2}·10¹⁵ foton/s.", "Electrons per second = I / e = {I:2}·10⁻⁶ / 1.6·10⁻¹⁹ = {=I/1.6:3}·10¹³ s⁻¹; N = this number / η = {=I/1.6:3}·10¹³ / {=eta/100:2} ≈ {N:2}·10¹⁵ photons/s.", "Elektronen pro Sekunde = I / e = {I:2}·10⁻⁶ / 1,6·10⁻¹⁹ = {=I/1.6:3}·10¹³ s⁻¹; N = diese Zahl / η = {=I/1.6:3}·10¹³ / {=eta/100:2} ≈ {N:2}·10¹⁵ Photonen/s.") },
            { unit: "mW", answer: "P", decimals: 2, text: L3("Işığın gücü kaç mW'dir?", "What is the power of the light, in mW?", "Wie groß ist die Leistung des Lichts, in mW?"),
              partial: [{ points: 1, text: L3("P = N·E bağıntısını yazar.", "Writes P = N·E.", "Schreibt P = N·E.") }],
              solution: L3("P = N·E = {N:2}·10¹⁵ · {EJ:2}·10⁻¹⁹ J/s ≈ {=N*EJ/10000:5} W = {P:2} mW.", "P = N·E = {N:2}·10¹⁵ · {EJ:2}·10⁻¹⁹ J/s ≈ {=N*EJ/10000:5} W = {P:2} mW.", "P = N·E = {N:2}·10¹⁵ · {EJ:2}·10⁻¹⁹ J/s ≈ {=N*EJ/10000:5} W = {P:2} mW.") }, {}],
        },
        { // k5: kırmızı + mavi iki kaynak; kırmızı foton yetersiz
          vars: { lam: "400", P: { values: [1, 2, 3, 5] }, Pr: { values: [2, 5, 10, 20] }, eta: { values: [2, 4, 5] }, W: { values: [2.1, 2.3, 2.5] }, ...base },
          where: [ex("E", 2)], figure: figs[5],
          text: X((w) => w("Katodunun iş fonksiyonu W = {W} eV olan bir fotosele aynı anda iki lambadan ışık düşüyor: gücü {Pr} mW olan kırmızı lamba (λ = 620 nm) ve gücü {P} mW olan mavi lamba (λ = 400 nm). Her 100 fotondan, yalnızca eşiği aşanların {eta} tanesi elektron sökmektedir. Aşağıdaki soruları cevaplayınız.",
            "Light from two lamps falls at the same time on a photocell whose cathode has work function W = {W} eV: a red lamp (λ = 620 nm) of power {Pr} mW and a blue lamp (λ = 400 nm) of power {P} mW. Of every 100 photons above the threshold only {eta} eject an electron. Answer the questions below.",
            "Auf eine Fotozelle, deren Katode die Austrittsarbeit W = {W} eV hat, fällt gleichzeitig Licht von zwei Lampen: einer roten Lampe (λ = 620 nm) der Leistung {Pr} mW und einer blauen Lampe (λ = 400 nm) der Leistung {P} mW. Von je 100 Photonen über der Schwelle löst nur {eta} ein Elektron aus. Beantworte die folgenden Fragen.")),
          parts: [{ text: L3("Mavi ışığın bir fotonunun enerjisi kaç × 10⁻¹⁹ J'dür? (λ = 400 nm)", "What is the energy of one photon of the blue light, in × 10⁻¹⁹ J? (λ = 400 nm)", "Welche Energie hat ein Photon des blauen Lichts, in × 10⁻¹⁹ J? (λ = 400 nm)") },
            { text: L3("Mavi lambadan saniyede kaç foton gelir? (Cevabı 10¹⁵ cinsinden yazınız.)", "How many photons per second come from the blue lamp? (Give the answer in units of 10¹⁵.)", "Wie viele Photonen pro Sekunde kommen von der blauen Lampe? (Antwort in Einheiten von 10¹⁵.)") },
            { text: L3("Devredeki toplam akım kaç µA'dir? (Kırmızı lambanın katkısını da değerlendiriniz; 620 nm'de foton enerjisi 2,0 eV'tur.)", "What is the total current in the circuit, in µA? (Also assess the contribution of the red lamp; at 620 nm the photon energy is 2.0 eV.)", "Wie groß ist der gesamte Strom im Stromkreis, in µA? (Beurteile auch den Beitrag der roten Lampe; bei 620 nm beträgt die Photonenenergie 2,0 eV.)"),
              solution: L3("Kırmızı foton: 1240 / 620 = 2,0 eV < W = {W} eV → hiç elektron sökmez (güç ne olursa olsun). Mavi foton: {E:2} eV > W. I = η·N·e = {=eta/100:2} · {N:2}·10¹⁵ · 1,6·10⁻¹⁹ ≈ {I:1} µA (yalnız mavi lambadan).", "Red photon: 1240 / 620 = 2.0 eV < W = {W} eV → ejects no electrons (whatever its power). Blue photon: {E:2} eV > W. I = η·N·e = {=eta/100:2} · {N:2}·10¹⁵ · 1.6·10⁻¹⁹ ≈ {I:1} µA (from the blue lamp only).", "Rotes Photon: 1240 / 620 = 2,0 eV < W = {W} eV → löst keine Elektronen aus (egal wie groß die Leistung ist). Blaues Photon: {E:2} eV > W. I = η·N·e = {=eta/100:2} · {N:2}·10¹⁵ · 1,6·10⁻¹⁹ ≈ {I:1} µA (nur von der blauen Lampe).") }, {}],
        },
      ],
    });
  }

  // ---------- fiz12-modern-kara-cisim-wien-acik: ışımanın tepe dalga boyu (Wien) (beş düzenek) ----------
  { // aile modern-wien
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const figs = {
      1: (v, f) => { // yıldız
        const s = f.svg(340, 150);
        s.add(f.gezegen(110, 72, 34, "", { yildiz: true }), f.text(110, 128, FC(f, "yıldız: T = " + f.n(v.T) + " K", "star: T = " + f.n(v.T) + " K", "Stern: T = " + f.n(v.T) + " K"), { halo: true }), f.arrow(170, 72, 250, 72, "acc", 8), f.text(262, 36, FC(f, "tayf:", "spectrum:", "Spektrum:"), { halo: true }), f.text(262, 52, FC(f, "en şiddetli dalga boyu?", "greatest-intensity wavelength?", "Wellenlänge größter Intensität?"), { halo: true, size: 11 }));
        return s;
      },
      2: (v, f) => { // akkor lamba filamanı
        const s = f.svg(340, 150);
        s.add(f.circle(110, 70, 36), f.path("M96 100 L100 62 L106 80 L112 62 L118 80 L124 62 L124 100", "ln"), f.line(100, 104, 120, 104, "thick"), f.text(110, 126, FC(f, "filaman: T = " + f.n(v.T) + " K", "filament: T = " + f.n(v.T) + " K", "Glühwendel: T = " + f.n(v.T) + " K"), { halo: true }), f.arrow(160, 70, 240, 70, "acc", 8));
        return s;
      },
      3: (v, f) => { // ısıtıcı (rezistans) + ısıl kamera
        const s = f.svg(340, 150);
        s.add(f.isitici(40, 90, 90, "plaka", ""), f.text(85, 128, FC(f, "ocak: T = " + f.n(v.T) + " K", "hotplate: T = " + f.n(v.T) + " K", "Kochplatte: T = " + f.n(v.T) + " K"), { halo: true }),
          f.rect(220, 52, 70, 38, "obj", 5), f.circle(220, 71, 12), f.text(255, 112, FC(f, "ısıl kamera", "thermal camera", "Wärmebildkamera"), { halo: true }), f.arrow(134, 72, 206, 72, "acc", 8));
        return s;
      },
      4: (v, f) => { // ksenon ark lambası (görünür bölgede tepe)
        const s = f.svg(340, 150);
        s.add(f.rect(60, 56, 46, 16, "obj", 3), f.rect(134, 56, 46, 16, "obj", 3), f.circle(120, 64, 7, "lamp"), f.text(120, 100, FC(f, "ark lambası: T = " + f.n(v.T) + " K", "arc lamp: T = " + f.n(v.T) + " K", "Bogenlampe: T = " + f.n(v.T) + " K"), { halo: true }), f.arrow(200, 64, 280, 64, "acc", 8));
        return s;
      },
      5: (v, f) => { // ters: tepe dalga boyu verilmiş, yıldızın T'si sorulur
        const s = f.svg(340, 150);
        s.add(f.gezegen(110, 72, 30, "", { yildiz: true }), f.arrow(170, 72, 250, 72, "acc", 8), f.text(250, 50, "λ_{maks} = " + f.n(v.lam) + " nm", { halo: true }), f.text(110, 124, FC(f, "yıldız: T = ?", "star: T = ?", "Stern: T = ?"), { halo: true }));
        return s;
      },
    };
    const base = { lam: "2900000 / T", Ep: "1240 / lam", bol: "if(lam > 700, 1, if(lam >= 400, 2, 3))" };
    QB.add({
      id: "fiz12-modern-kara-cisim-wien-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-wien", outcome: "FİZ.12.4.1",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "nm", answer: "lam", decimals: 0,
          text: L3("Cismin ışımasında en şiddetli yayılan ışığın dalga boyu (λ<sub>maks</sub>) kaç nm'dir? (Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁻³ m·K = 2,9·10⁶ nm·K)", "What is the wavelength of the most intense emitted light (λ<sub>max</sub>), in nm? (Wien's law: λ<sub>max</sub>·T = 2.9·10⁻³ m·K = 2.9·10⁶ nm·K)", "Welche Wellenlänge (λ<sub>max</sub>) hat das am stärksten ausgesendete Licht, in nm? (Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁻³ m·K = 2,9·10⁶ nm·K)"),
          partial: [{ points: 1, text: L3("Wien yasasını doğru yazar: λ<sub>maks</sub> = (2,9·10⁶ nm·K) / T.", "Writes Wien's law correctly: λ<sub>max</sub> = (2.9·10⁶ nm·K) / T.", "Schreibt das Wiensche Gesetz richtig: λ<sub>max</sub> = (2,9·10⁶ nm·K) / T.") }],
          solution: L3("λ<sub>maks</sub> = 2,9·10⁶ / T = 2,9·10⁶ / {T} = {lam:0} nm.", "λ<sub>max</sub> = 2.9·10⁶ / T = 2.9·10⁶ / {T} = {lam:0} nm.", "λ<sub>max</sub> = 2,9·10⁶ / T = 2,9·10⁶ / {T} = {lam:0} nm.") },
        { kind: "number", points: 2, unit: "eV", answer: "Ep", decimals: 2,
          text: L3("Bu dalga boyundaki bir fotonun enerjisi kaç eV'tur? (h·c = 1240 eV·nm)", "What is the energy of a photon of this wavelength, in eV? (h·c = 1240 eV·nm)", "Welche Energie hat ein Photon dieser Wellenlänge, in eV? (h·c = 1240 eV·nm)"),
          solution: L3("E = h·c / λ<sub>maks</sub> = 1240 / {lam:0} = {Ep:2} eV.", "E = h·c / λ<sub>max</sub> = 1240 / {lam:0} = {Ep:2} eV.", "E = h·c / λ<sub>max</sub> = 1240 / {lam:0} = {Ep:2} eV.") },
        { kind: "select", points: 1,
          text: L3("Bu dalga boyu elektromanyetik tayfın hangi bölgesindedir?", "In which region of the electromagnetic spectrum is this wavelength?", "In welchem Bereich des elektromagnetischen Spektrums liegt diese Wellenlänge?"),
          options: [L3("Kızılötesi (700 nm'den büyük)", "Infrared (longer than 700 nm)", "Infrarot (größer als 700 nm)"), L3("Görünür ışık (400–700 nm)", "Visible light (400–700 nm)", "Sichtbares Licht (400–700 nm)"), L3("Morötesi (400 nm'den küçük)", "Ultraviolet (shorter than 400 nm)", "Ultraviolett (kleiner als 400 nm)")], answer: "bol",
          solution: L3("{lam:0} nm {if:bol == 1|700 nm'den büyüktür: kızılötesi.|{if:bol == 2|400–700 nm arasındadır: görünür ışık.|400 nm'den küçüktür: morötesi.}}", "{lam:0} nm {if:bol == 1|is longer than 700 nm: infrared.|{if:bol == 2|is between 400 and 700 nm: visible light.|is shorter than 400 nm: ultraviolet.}}", "{lam:0} nm {if:bol == 1|ist größer als 700 nm: Infrarot.|{if:bol == 2|liegt zwischen 400 und 700 nm: sichtbares Licht.|ist kleiner als 400 nm: Ultraviolett.}}") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Cismi ısıttıkça yalnızca daha çok ışık yayar, yayılan ışığın rengi değişmez.” diyor. Wien yasasını ve bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “Heating a body makes it emit only more light; the colour of the light does not change.” Evaluate this claim using Wien's law and your results.", "Ein Schüler sagt: „Erhitzt man einen Körper, sendet er nur mehr Licht aus; die Farbe des Lichts ändert sich nicht.“ Beurteile diese Aussage mit dem Wienschen Gesetz und deinen Ergebnissen."),
          model: L3("Katılmam. Wien yasasına göre λ<sub>maks</sub>·T sabittir: sıcaklık arttıkça en şiddetli yayılan ışığın dalga boyu küçülür (foton enerjisi büyür). Bu cisim için T = {T} K iken λ<sub>maks</sub> = {lam:0} nm'dir; sıcaklık iki katına çıkarsa λ<sub>maks</sub> yarıya iner ({=lam/2:0} nm) ve ışımanın rengi kırmızıdan beyaza/maviye doğru kayar. Isınan demirin önce kırmızı, sonra sarı-beyaz parlaması bunun günlük örneğidir.", "I disagree. According to Wien's law λ<sub>max</sub>·T is constant: as the temperature rises the wavelength of the most intense light gets shorter (the photon energy grows). For this body, λ<sub>max</sub> = {lam:0} nm at T = {T} K; if the temperature doubles, λ<sub>max</sub> halves ({=lam/2:0} nm) and the colour of the radiation shifts from red towards white/blue. The way heated iron glows first red, then yellow-white, is an everyday example.", "Ich stimme nicht zu. Nach dem Wienschen Gesetz ist λ<sub>max</sub>·T konstant: Mit steigender Temperatur wird die Wellenlänge des am stärksten ausgesendeten Lichts kleiner (die Photonenenergie wächst). Für diesen Körper ist λ<sub>max</sub> = {lam:0} nm bei T = {T} K; verdoppelt sich die Temperatur, halbiert sich λ<sub>max</sub> ({=lam/2:0} nm), und die Farbe der Strahlung verschiebt sich von Rot Richtung Weiß/Blau. Dass erhitztes Eisen zuerst rot, dann gelbweiß glüht, ist ein Alltagsbeispiel."),
          rubric: [{ points: 1, text: L3("λ<sub>maks</sub>·T = sabit ilişkisini kullanır.", "Uses the relation λ<sub>max</sub>·T = constant.", "Verwendet die Beziehung λ<sub>max</sub>·T = konstant.") }, { points: 1, text: L3("Sıcaklık arttıkça tepe dalga boyunun küçüldüğünü (renk değişimi) açıklar.", "Explains that the peak wavelength decreases as the temperature rises (colour change).", "Erklärt, dass die Spitzenwellenlänge mit steigender Temperatur kleiner wird (Farbänderung).") }] },
      ],
      scenarios: [
        { // k1: yıldız yüzey sıcaklığı
          vars: { T: { values: [11600, 14500] }, ...base }, where: [ex("lam", 0), ex("Ep", 2)], figure: figs[1],
          text: X((w) => w("Bir yıldızın yüzeyi, yaklaşık olarak bir kara cisim gibi ışıma yapmaktadır ve yüzey sıcaklığı T = {T} K'dir. Aşağıdaki soruları cevaplayınız.",
            "The surface of a star radiates approximately like a black body, and its surface temperature is T = {T} K. Answer the questions below.",
            "Die Oberfläche eines Sterns strahlt näherungsweise wie ein schwarzer Körper, und ihre Temperatur beträgt T = {T} K. Beantworte die folgenden Fragen.")),
        },
        { // k2: akkor lamba filamanı
          vars: { T: { values: [2320, 2900, 3625] }, ...base }, where: [ex("lam", 0), ex("Ep", 2)], figure: figs[2],
          text: X((w) => w("Bir akkor lambanın tungsten filamanı, çalışırken T = {T} K sıcaklığa ulaşır ve yaklaşık olarak kara cisim gibi ışıma yapar. Aşağıdaki soruları cevaplayınız.",
            "The tungsten filament of an incandescent lamp reaches T = {T} K in operation and radiates approximately like a black body. Answer the questions below.",
            "Die Wolframwendel einer Glühlampe erreicht im Betrieb T = {T} K und strahlt näherungsweise wie ein schwarzer Körper. Beantworte die folgenden Fragen.")),
        },
        { // k3: ısıtıcı ocak + ısıl kamera (kızılötesi)
          vars: { T: { values: [290, 580, 725, 1160] }, ...base }, where: [ex("lam", 0)], figure: figs[3],
          text: X((w) => w("Bir ısıl kameranın (kızılötesi görüntüleyici) karşısında yüzey sıcaklığı T = {T} K olan bir elektrikli ocak durmaktadır; ocak yaklaşık olarak kara cisim gibi ışıma yapar. Aşağıdaki soruları cevaplayınız.",
            "An electric hotplate with surface temperature T = {T} K stands in front of a thermal (infrared) camera; the hotplate radiates approximately like a black body. Answer the questions below.",
            "Vor einer Wärmebildkamera (Infrarotkamera) steht eine Kochplatte mit der Oberflächentemperatur T = {T} K; sie strahlt näherungsweise wie ein schwarzer Körper. Beantworte die folgenden Fragen.")),
        },
        { // k4: ksenon ark lambası (sıcaklığa göre renk; görünür bölge)
          vars: { T: { values: [5000, 5800] }, ...base }, where: [ex("lam", 0)], figure: figs[4],
          text: X((w) => w("Bir film projektöründe kullanılan ksenon ark lambasının ark bölgesi, T = {T} K sıcaklığa ulaşır ve yaklaşık olarak kara cisim gibi ışıma yapar. Aşağıdaki soruları cevaplayınız.",
            "The arc region of a xenon arc lamp used in a film projector reaches T = {T} K and radiates approximately like a black body. Answer the questions below.",
            "Der Lichtbogen einer Xenon-Bogenlampe in einem Filmprojektor erreicht T = {T} K und strahlt näherungsweise wie ein schwarzer Körper. Beantworte die folgenden Fragen.")),
        },
        { // k5: ters soru: tepe dalga boyu verilmiş, sıcaklık sorulur
          vars: { lam: { values: [290, 400, 500, 580] }, T: "2900000 / lam", Ep: "1240 / lam", bol: "if(lam > 700, 1, if(lam >= 400, 2, 3))" }, where: [ex("T", 0)], figure: figs[5],
          text: X((w) => w("Astronomlar, uzak bir yıldızın tayfında ışımanın en şiddetli olduğu dalga boyunu λ<sub>maks</sub> = {lam} nm olarak ölçüyor; yıldız yaklaşık olarak kara cisim gibi ışıma yapmaktadır. Aşağıdaki soruları cevaplayınız.",
            "Astronomers measure the wavelength of greatest intensity in the spectrum of a distant star as λ<sub>max</sub> = {lam} nm; the star radiates approximately like a black body. Answer the questions below.",
            "Astronomen messen im Spektrum eines fernen Sterns die Wellenlänge größter Intensität zu λ<sub>max</sub> = {lam} nm; der Stern strahlt näherungsweise wie ein schwarzer Körper. Beantworte die folgenden Fragen.")),
          parts: [{ unit: "K", answer: "T", decimals: 0, text: L3("Yıldızın yüzey sıcaklığı kaç K'dir? (Wien yasası: λ<sub>maks</sub>·T = 2,9·10⁶ nm·K)", "What is the surface temperature of the star, in K? (Wien's law: λ<sub>max</sub>·T = 2.9·10⁶ nm·K)", "Wie groß ist die Oberflächentemperatur des Sterns, in K? (Wiensches Gesetz: λ<sub>max</sub>·T = 2,9·10⁶ nm·K)"),
              solution: L3("T = 2,9·10⁶ / λ<sub>maks</sub> = 2,9·10⁶ / {lam} = {T:0} K.", "T = 2.9·10⁶ / λ<sub>max</sub> = 2.9·10⁶ / {lam} = {T:0} K.", "T = 2,9·10⁶ / λ<sub>max</sub> = 2,9·10⁶ / {lam} = {T:0} K.") },
            { solution: L3("E = h·c / λ<sub>maks</sub> = 1240 / {lam} = {Ep:2} eV.", "E = h·c / λ<sub>max</sub> = 1240 / {lam} = {Ep:2} eV.", "E = h·c / λ<sub>max</sub> = 1240 / {lam} = {Ep:2} eV.") }, {}, {}],
        },
      ],
    });
  }
})();
