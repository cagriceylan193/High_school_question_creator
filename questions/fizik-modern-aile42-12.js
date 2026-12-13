// FİZİK · modern (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42-12.js) yeniden hesaplar.
(function () {
  "use strict";
  // çeldiriciler (ve cevap) k ondalıkta birbirinden ayrı olsun
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // foton: dalgalı ok (ışık)
  const foton = (f, x1, y1, x2, y2, cls = "ln") => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = [];
    for (let s = 0; s <= L - 10; s += 1.5) { const a = 3.5 * Math.sin((2 * Math.PI * s) / 11); p.push([x1 + ux * s - uy * a, y1 + uy * s + ux * a]); }
    return f.polyline(p, cls) + f.arrow(x2 - ux * 12, y2 - uy * 12, x2, y2, cls, 8);
  };
  const HC = "h·c = 1240 eV·nm";

  // ---------- fiz12-modern-esik-dalgaboyu-kolay: bağlanma enerjisi ↔ eşik dalga boyu (λ₀ = hc / W) ----------
  { // aile modern-esik-dalgaboyu
    const { X, FC } = QB.ORTAK;
    const figs = {
      1: (v, f) => { // sodyum katotlu fotosel devresi
        const s = f.svg(340, 190);
        s.add(f.fotoelektrik({ x: 90, y: 40, w: 150, h: 80, devre: true, etAlt: true, et: { katot: "Na", anot: "", isik: "λ" } }),
          f.text(170, 18, FC(f, "sodyum: W = ", "sodium: W = ", "Natrium: W = ") + f.n(v.W) + " eV", { halo: true }), f.text(292, 80, "λ_0 = ?", { halo: true }));
        return s;
      },
      2: (v, f) => { // otomatik kapı: lazer → sezyum katotlu sensör
        const s = f.svg(340, 200);
        s.add(f.rect(40, 24, 16, 166, "obj"), f.rect(284, 24, 16, 166, "obj"), f.ground(10, 330, 190), f.line(40, 24, 300, 24, "ln thick"),
          f.rect(56, 96, 30, 16, "obj", 2), f.line(86, 104, 258, 104, "acc"), f.rect(258, 92, 26, 24, "obj", 2), f.text(271, 104, "Cs", { size: 10 }),
          f.text(71, 82, FC(f, "lazer", "laser", "Laser"), { cls: "mut", size: 11 }), f.text(170, 88, "λ = ?", { halo: true }),
          f.text(232, 136, "W = " + f.n(v.W) + " eV", { halo: true }), f.text(170, 12, FC(f, "otomatik kapı", "automatic door", "automatische Tür"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // negatif yüklü elektroskop + çinko levha + UV lamba
        const s = f.svg(340, 200);
        s.add(f.elektroskop(200, 64, { yuk: "−", aci: 25 }), f.rect(166, 46, 68, 6, "obj"), f.line(200, 52, 200, 55),
          f.rect(14, 16, 62, 24, "obj", 6), f.text(45, 28, "UV", { size: 11, cls: "b" }),
          foton(f, 76, 38, 160, 46, "acc"), foton(f, 66, 44, 150, 60, "acc"),
          f.text(238, 36, "Zn: W = " + f.n(v.W) + " eV", { a: "start", halo: true, size: 12 }), f.text(70, 120, "λ_0 = ?", { halo: true }));
        return s;
      },
      4: (v, f) => { // potasyum: K_max – f grafiği (eşik frekansı kesişimde)
        const s = f.svg(340, 200);
        s.add(f.graph({ x: 56, y: 30, w: 160, h: 130, xmax: 10, ymin: 0, ymax: 2, xticks: [v.f0, 10], yticks: [1], xLabel: "f (10¹⁴ Hz)", yLabel: "K_{max} (eV)",
          pts: [[v.f0, 0], [10, (10 - v.f0) * 0.4136]], fx: f.n, fy: f.n }),
          f.text(250, 188, FC(f, "potasyum katot", "potassium cathode", "Kaliumkatode"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // bilinmeyen metal: fotoakım – dalga boyu (λ₀'da sıfır)
        const s = f.svg(340, 200), xm = Math.round(v.lam0 * 1.5);
        s.add(f.graph({ x: 56, y: 30, w: 200, h: 130, xmax: xm, ymin: 0, ymax: 1.2, xticks: [v.lam0], yticks: [], xLabel: "λ (nm)", yLabel: FC(f, "I (fotoakım)", "I (photocurrent)", "I (Photostrom)"),
          pts: [[v.lam0 * 0.35, 1], [v.lam0 * 0.7, 0.8], [v.lam0, 0], [v.lam0 * 1.45, 0]], fx: f.n, fy: f.n }),
          f.text(230, 188, FC(f, "bilinmeyen metal: W = ?", "unknown metal: W = ?", "unbekanntes Metall: W = ?"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    const lamAdim = [
      w => w("Eşik dalga boyunda fotonun enerjisi bağlanma enerjisine tam eşittir: h·c / λ<sub>0</sub> = W.", "At the threshold wavelength the photon energy equals the work function exactly: h·c / λ<sub>0</sub> = W.", "Bei der Grenzwellenlänge ist die Photonenenergie genau gleich der Austrittsarbeit: h·c / λ<sub>0</sub> = W."),
    ];
    QB.add({
      id: "fiz12-modern-esik-dalgaboyu-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-esik-dalgaboyu", outcome: "FİZ.12.4.2",
      celdiriciIsaret: true,
      unit: "nm", decimals: 0,
      scenarios: [
        { // k1: sodyum katotlu fotosel → λ₀
          vars: { W: { values: [2.25, 2.28, 2.3, 2.36] }, lam0: "1240 / W" },
          where: [...ayri(["lam0", "1240 * W", "620 / W", "2480 / W", "1240 / W * 1.6"], 0)],
          answer: "lam0", unit: "nm", decimals: 0,
          distractors: ["1240 * W", "620 / W", "2480 / W", "1240 / W * 1.6"],
          figure: figs[1],
          text: X((w) => w("Bir fotoselin katodu sodyumla kaplanmıştır; sodyumun bağlanma enerjisi (iş fonksiyonu) W = {W} eV'tur. Bu katottan elektron sökebilen ışığın eşik dalga boyu λ<sub>0</sub> kaç nm'dir? (" + HC + ")",
            "The cathode of a photocell is coated with sodium; the work function of sodium is W = {W} eV. What is the threshold wavelength λ<sub>0</sub> of light that can eject electrons from this cathode, in nm? (" + HC + ")",
            "Die Kathode einer Fotozelle ist mit Natrium beschichtet; die Austrittsarbeit von Natrium beträgt W = {W} eV. Wie groß ist die Grenzwellenlänge λ<sub>0</sub> des Lichts, das aus dieser Kathode Elektronen herauslösen kann, in nm? (" + HC + ")")),
          steps: X((w) => [lamAdim[0](w),
            w("λ<sub>0</sub> = h·c / W = 1240 / {W} = {lam0:0} nm.", "λ<sub>0</sub> = h·c / W = 1240 / {W} = {lam0:0} nm.", "λ<sub>0</sub> = h·c / W = 1240 / {W} = {lam0:0} nm."),
          ]),
        },
        { // k2: otomatik kapının sezyum sensörü — elektron sökebilecek lazerin en büyük dalga boyu
          vars: { W: { values: [1.95, 2, 2.05, 2.1, 2.14] }, lam0: "1240 / W" },
          where: [...ayri(["lam0", "1240 * W", "620 / W", "2480 / W", "1240 / W * 1.6"], 0)],
          answer: "lam0", unit: "nm", decimals: 0,
          distractors: ["1240 * W", "620 / W", "2480 / W", "1240 / W * 1.6"],
          figure: figs[2],
          text: X((w) => w("Otomatik bir kapının sensöründe, ışık düştüğünde akım veren sezyum katotlu bir fotosel bulunuyor; sezyumun bağlanma enerjisi W = {W} eV'tur. Kapının karşı direğine takılacak lazerin bu katottan elektron sökebilmesi için lazer ışığının dalga boyu en çok kaç nm olabilir? (" + HC + ")",
            "The sensor of an automatic door contains a photocell with a caesium cathode that conducts when light falls on it; the work function of caesium is W = {W} eV. A laser is to be mounted on the opposite post. What is the largest wavelength the laser light may have so that it can still eject electrons from this cathode, in nm? (" + HC + ")",
            "Der Sensor einer automatischen Tür enthält eine Fotozelle mit Cäsiumkathode, die bei Lichteinfall Strom liefert; die Austrittsarbeit von Cäsium beträgt W = {W} eV. Am gegenüberliegenden Pfosten soll ein Laser angebracht werden. Wie groß darf die Wellenlänge des Laserlichts höchstens sein, damit es aus dieser Kathode noch Elektronen herauslöst, in nm? (" + HC + ")")),
          steps: X((w) => [
            w("Elektron sökülebilmesi için fotonun enerjisi en az W olmalıdır: h·c / λ ≥ W ⇒ λ ≤ h·c / W.", "To eject an electron the photon energy must be at least W: h·c / λ ≥ W ⇒ λ ≤ h·c / W.", "Damit ein Elektron herausgelöst wird, muss die Photonenenergie mindestens W sein: h·c / λ ≥ W ⇒ λ ≤ h·c / W."),
            w("λ<sub>en büyük</sub> = 1240 / {W} = {lam0:0} nm; daha uzun dalga boylu lazer elektron sökemez.", "λ<sub>max</sub> = 1240 / {W} = {lam0:0} nm; a laser of longer wavelength cannot eject electrons.", "λ<sub>max</sub> = 1240 / {W} = {lam0:0} nm; ein Laser größerer Wellenlänge löst keine Elektronen heraus."),
          ]),
        },
        { // k3: negatif yüklü elektroskoptaki çinko levha UV ile boşalıyor → çinkonun λ₀
          vars: { W: { values: [4.2, 4.25, 4.3, 4.35] }, lam0: "1240 / W" },
          where: [...ayri(["lam0", "1240 * W", "620 / W", "2480 / W", "1240 / W * 1.6"], 0)],
          answer: "lam0", unit: "nm", decimals: 0,
          distractors: ["1240 * W", "620 / W", "2480 / W", "1240 / W * 1.6"],
          figure: figs[3],
          text: X((w) => w("Negatif yüklü bir elektroskobun topuzuna temiz bir çinko levha konuyor. Levha bir UV lambasıyla aydınlatılınca elektroskobun yaprakları kapanıyor; lamba ile levha arasına 320 nm'den kısa dalga boylarını geçirmeyen bir cam konunca yapraklar artık kapanmıyor. Çinkonun bağlanma enerjisi W = {W} eV olduğuna göre çinkonun eşik dalga boyu kaç nm'dir? (" + HC + ")",
            "A clean zinc plate is placed on the knob of a negatively charged electroscope. When the plate is lit by a UV lamp, the leaves of the electroscope collapse; when a sheet of glass that blocks wavelengths shorter than 320 nm is put between the lamp and the plate, the leaves no longer collapse. The work function of zinc is W = {W} eV. What is the threshold wavelength of zinc, in nm? (" + HC + ")",
            "Auf den Knopf eines negativ geladenen Elektroskops wird eine saubere Zinkplatte gelegt. Wird die Platte mit einer UV-Lampe beleuchtet, fallen die Blättchen zusammen; stellt man eine Glasscheibe, die Wellenlängen unter 320 nm nicht durchlässt, zwischen Lampe und Platte, fallen sie nicht mehr zusammen. Die Austrittsarbeit von Zink ist W = {W} eV. Wie groß ist die Grenzwellenlänge von Zink in nm? (" + HC + ")")),
          steps: X((w) => [lamAdim[0](w),
            w("λ<sub>0</sub> = 1240 / {W} = {lam0:0} nm. Bu değer 320 nm'den kısa olduğu için camdan geçen ışık çinkodan elektron sökemez.", "λ<sub>0</sub> = 1240 / {W} = {lam0:0} nm. This is shorter than 320 nm, so the light passing through the glass cannot eject electrons from zinc.", "λ<sub>0</sub> = 1240 / {W} = {lam0:0} nm. Das ist kürzer als 320 nm; das durch das Glas gehende Licht löst daher keine Elektronen aus Zink."),
          ]),
        },
        { // k4: potasyum — K_max–f grafiğinden eşik frekansı → λ₀ = c / f₀ (model değişir)
          vars: { f0: { values: [5.4, 5.45, 5.5, 5.55, 5.6] }, lam0: "3000 / f0" },
          where: [...ayri(["lam0", "300 / f0", "30000 / f0", "1240 / f0", "1500 / f0"], 0)],
          answer: "lam0", unit: "nm", decimals: 0,
          distractors: ["300 / f0", "30000 / f0", "1240 / f0", "1500 / f0"],
          figure: figs[4],
          text: X((w) => w("Potasyum katotlu bir fotoselde, sökülen elektronların en büyük kinetik enerjisinin gelen ışığın frekansına bağlı grafiği şekilde verilmiştir. Grafiğe göre potasyumun eşik dalga boyu kaç nm'dir? (c = 3·10⁸ m/s)",
            "For a photocell with a potassium cathode, the graph shows the maximum kinetic energy of the ejected electrons against the frequency of the incident light. According to the graph, what is the threshold wavelength of potassium, in nm? (c = 3·10⁸ m/s)",
            "Für eine Fotozelle mit Kaliumkathode zeigt das Diagramm die maximale kinetische Energie der herausgelösten Elektronen in Abhängigkeit von der Frequenz des einfallenden Lichts. Wie groß ist laut Diagramm die Grenzwellenlänge von Kalium in nm? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("Doğrunun frekans eksenini kestiği nokta eşik frekansıdır: f<sub>0</sub> = {f0}·10¹⁴ Hz.", "The point where the line meets the frequency axis is the threshold frequency: f<sub>0</sub> = {f0}·10¹⁴ Hz.", "Wo die Gerade die Frequenzachse schneidet, liegt die Grenzfrequenz: f<sub>0</sub> = {f0}·10¹⁴ Hz."),
            w("λ<sub>0</sub> = c / f<sub>0</sub> = 3·10⁸ / ({f0}·10¹⁴) = {lam0:0}·10⁻⁹ m = {lam0:0} nm.", "λ<sub>0</sub> = c / f<sub>0</sub> = 3·10⁸ / ({f0}·10¹⁴) = {lam0:0}·10⁻⁹ m = {lam0:0} nm.", "λ<sub>0</sub> = c / f<sub>0</sub> = 3·10⁸ / ({f0}·10¹⁴) = {lam0:0}·10⁻⁹ m = {lam0:0} nm."),
          ]),
        },
        { // k5: bilinmeyen metal — fotoakımın kesildiği dalga boyundan W (ters)
          vars: { lam0: { values: [248, 275, 310, 354, 400, 496, 564, 620] }, W: "1240 / lam0" },
          where: [...ayri(["W", "lam0 / 1240", "2480 / lam0", "620 / lam0", "1240 / lam0 * 1.6"], 2)],
          answer: "W", unit: "eV", decimals: 2,
          distractors: ["lam0 / 1240", "2480 / lam0", "620 / lam0", "1240 / lam0 * 1.6"],
          figure: figs[5],
          text: X((w) => w("Bilinmeyen bir metal levhaya ayarlanabilir dalga boylu bir kaynaktan ışık düşürülüyor ve dalga boyu yavaş yavaş artırılırken fotoakım ölçülüyor. Şekildeki grafikte görüldüğü gibi dalga boyu λ<sub>0</sub> = {lam0} nm değerine ulaşınca fotoakım sıfıra iniyor. Metalin bağlanma enerjisi kaç eV'tur? (" + HC + ")",
            "Light from a tunable source falls on an unknown metal plate, and the photocurrent is measured while the wavelength is slowly increased. As the graph shows, the photocurrent drops to zero when the wavelength reaches λ<sub>0</sub> = {lam0} nm. What is the work function of the metal, in eV? (" + HC + ")",
            "Licht aus einer durchstimmbaren Quelle fällt auf eine unbekannte Metallplatte; bei langsam wachsender Wellenlänge wird der Photostrom gemessen. Wie das Diagramm zeigt, sinkt der Photostrom auf null, wenn die Wellenlänge λ<sub>0</sub> = {lam0} nm erreicht. Wie groß ist die Austrittsarbeit des Metalls in eV? (" + HC + ")")),
          steps: X((w) => [
            w("Akımın sıfıra indiği dalga boyu eşik dalga boyudur; bu dalga boyundaki fotonun enerjisi bağlanma enerjisine eşittir.", "The wavelength at which the current drops to zero is the threshold wavelength; a photon of this wavelength has energy equal to the work function.", "Die Wellenlänge, bei der der Strom null wird, ist die Grenzwellenlänge; ein Photon dieser Wellenlänge hat genau die Austrittsarbeit als Energie."),
            w("W = h·c / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV.", "W = h·c / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV.", "W = h·c / λ<sub>0</sub> = 1240 / {lam0} = {W:2} eV."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-modern-foton-enerji-renk-kolay: E = hc / λ — renkli ışıkların foton enerjisi, oran, fark, dalga boyu ----------
  { // aile modern-foton-enerji-renk
    const { X, FC } = QB.ORTAK;
    const led = (f, x, y) => f.path(`M ${x - 12} ${y} L ${x - 12} ${y - 20} A 12 12 0 0 1 ${x + 12} ${y - 20} L ${x + 12} ${y} Z`, "obj") + f.rect(x - 15, y, 30, 5, "obj") +
      f.line(x - 6, y + 5, x - 6, y + 40) + f.line(x + 6, y + 5, x + 6, y + 32);
    const figs = {
      1: (v, f) => { // kırmızı ve mavi LED
        const s = f.svg(340, 190);
        s.add(led(f, 100, 96), foton(f, 100, 60, 100, 18, "ln"), foton(f, 86, 64, 56, 30, "ln"), foton(f, 114, 64, 144, 30, "ln"),
          led(f, 240, 96), foton(f, 240, 60, 240, 18, "ln"), foton(f, 226, 64, 196, 30, "ln"), foton(f, 254, 64, 284, 30, "ln"),
          f.text(100, 152, "λ_1 = " + f.n(v.l1) + " nm", { halo: true }), f.text(100, 172, FC(f, "kırmızı LED", "red LED", "rote LED"), { cls: "mut", size: 11 }),
          f.text(240, 152, "λ_2 = " + f.n(v.l2) + " nm", { halo: true }), f.text(240, 172, FC(f, "mavi LED", "blue LED", "blaue LED"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // yeşil lazer işaretçi → duvarda nokta
        const s = f.svg(340, 160);
        s.add(f.rect(24, 72, 112, 18, "obj", 9), f.rect(64, 66, 16, 6, "obj", 2), f.line(136, 81, 300, 81, "acc"), f.line(306, 20, 306, 150, "ln thick"), f.dot(304, 81, 4),
          f.text(220, 64, "λ = " + f.n(v.lam) + " nm", { halo: true }), f.text(220, 102, "E = ?", { halo: true }),
          f.text(80, 112, FC(f, "yeşil lazer işaretçi", "green laser pointer", "grüner Laserpointer"), { cls: "mut", size: 11 }), f.text(306, 11, FC(f, "duvar", "wall", "Wand"), { cls: "mut", size: 10 }));
        return s;
      },
      3: (v, f) => { // UV-A lambası (tırnak kurutucu)
        const s = f.svg(340, 200);
        s.add(f.path("M 60 160 L 60 76 Q 170 14 280 76 L 280 160", "ln thick"), f.rect(86, 66, 168, 8, "obj", 4), f.line(40, 170, 300, 170),
          foton(f, 120, 80, 120, 146, "acc"), foton(f, 170, 80, 170, 146, "acc"), foton(f, 220, 80, 220, 146, "acc"),
          f.text(170, 26, FC(f, "UV-A lambası", "UV-A lamp", "UV-A-Lampe"), { cls: "mut", size: 11 }),
          f.text(170, 186, "E = " + f.n(v.E) + " eV,  λ = ?", { halo: true }));
        return s;
      },
      4: (v, f) => { // kızılötesi uzaktan kumanda ve kırmızı sunum lazeri
        const s = f.svg(340, 200);
        s.add(f.rect(30, 34, 38, 94, "obj", 8), ...[0, 1, 2].map((i) => f.circle(42 + 7 * i, 64, 3, "ghost")), ...[0, 1, 2].map((i) => f.circle(42 + 7 * i, 80, 3, "ghost")), f.circle(49, 42, 3, "obj"),
          foton(f, 72, 46, 188, 46, "ln"), f.text(196, 46, "λ_{IR} = " + f.n(v.lIR) + " nm", { a: "start", halo: true }),
          f.text(49, 142, FC(f, "kumanda", "remote", "Fernbedienung"), { cls: "mut", size: 11 }),
          f.rect(22, 160, 74, 14, "obj", 7), f.line(96, 167, 188, 167, "acc"), f.text(196, 167, "λ_R = " + f.n(v.lR) + " nm", { a: "start", halo: true }),
          f.text(59, 190, FC(f, "kırmızı lazer", "red laser", "roter Laser"), { cls: "mut", size: 11 }), f.text(230, 106, "ΔE = ?", { halo: true }));
        return s;
      },
      5: (v, f) => { // sodyum sokak lambası
        const s = f.svg(340, 200);
        s.add(f.line(60, 190, 60, 40, "ln thick"), f.line(60, 40, 140, 40, "ln thick"), f.poly([[120, 40], [160, 40], [168, 54], [112, 54]], "obj"),
          f.line(140, 58, 96, 184, "dash"), f.line(140, 58, 140, 184, "dash"), f.line(140, 58, 184, 184, "dash"), f.ground(20, 320, 190),
          f.text(200, 40, FC(f, "sodyum lambası", "sodium lamp", "Natriumdampflampe"), { a: "start", cls: "mut", size: 11 }),
          f.text(210, 76, "λ = 589 nm", { a: "start", halo: true }), f.text(210, 100, "P = " + f.n(v.P) + " W", { a: "start", halo: true }),
          f.text(210, 124, FC(f, "N = ? (1 s'de)", "N = ? (in 1 s)", "N = ? (in 1 s)"), { a: "start", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-foton-enerji-renk-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-foton-enerji-renk", outcome: "FİZ.12.4.2",
      celdiriciIsaret: true,
      unit: "eV", decimals: 2,
      scenarios: [
        { // k1: kırmızı ve mavi LED — enerji oranı
          vars: { l1: { values: [620, 625, 630, 640, 660] }, l2: { values: [450, 460, 465, 470] }, r: "l1 / l2" },
          where: [...ayri(["r", "l2 / l1", "l1 * l1 / (l2 * l2)", "sqrt(l1 / l2)", "(l1 - l2) / l2"], 2)],
          answer: "r", unit: "", decimals: 2,
          distractors: ["l2 / l1", "l1 * l1 / (l2 * l2)", "sqrt(l1 / l2)", "(l1 - l2) / l2"],
          figure: figs[1],
          text: X((w) => w("Bir LED ekranın pikselinde kırmızı LED λ<sub>1</sub> = {l1} nm, mavi LED λ<sub>2</sub> = {l2} nm dalga boylu ışık yayıyor. Mavi LED'in yaydığı bir fotonun enerjisi, kırmızı LED'in yaydığı bir fotonun enerjisinin kaç katıdır?",
            "In a pixel of an LED screen, the red LED emits light of wavelength λ<sub>1</sub> = {l1} nm and the blue LED light of wavelength λ<sub>2</sub> = {l2} nm. How many times the energy of a photon from the red LED is the energy of a photon from the blue LED?",
            "In einem Pixel eines LED-Bildschirms sendet die rote LED Licht der Wellenlänge λ<sub>1</sub> = {l1} nm, die blaue LED Licht der Wellenlänge λ<sub>2</sub> = {l2} nm aus. Das Wievielfache der Energie eines Photons der roten LED ist die Energie eines Photons der blauen LED?")),
          steps: X((w) => [
            w("Foton enerjisi E = h·c / λ'dır; enerji dalga boyuyla ters orantılıdır.", "Photon energy is E = h·c / λ; energy is inversely proportional to wavelength.", "Die Photonenenergie ist E = h·c / λ; sie ist umgekehrt proportional zur Wellenlänge."),
            w("E<sub>2</sub> / E<sub>1</sub> = λ<sub>1</sub> / λ<sub>2</sub> = {l1} / {l2} = {r:2}.", "E<sub>2</sub> / E<sub>1</sub> = λ<sub>1</sub> / λ<sub>2</sub> = {l1} / {l2} = {r:2}.", "E<sub>2</sub> / E<sub>1</sub> = λ<sub>1</sub> / λ<sub>2</sub> = {l1} / {l2} = {r:2}."),
          ]),
        },
        { // k2: yeşil lazer işaretçi — bir fotonun enerjisi
          vars: { lam: { values: [505, 510, 515, 520, 532] }, E: "1240 / lam" },
          where: [...ayri(["E", "lam / 1240", "2480 / lam", "620 / lam", "1240 / lam * 1.6"], 2)],
          answer: "E", unit: "eV", decimals: 2,
          distractors: ["lam / 1240", "2480 / lam", "620 / lam", "1240 / lam * 1.6"],
          figure: figs[2],
          text: X((w) => w("Yeşil bir lazer işaretçi λ = {lam} nm dalga boylu ışık yayıyor. Bu ışığın bir fotonunun enerjisi kaç eV'tur? (" + HC + ")",
            "A green laser pointer emits light of wavelength λ = {lam} nm. What is the energy of one photon of this light, in eV? (" + HC + ")",
            "Ein grüner Laserpointer sendet Licht der Wellenlänge λ = {lam} nm aus. Wie groß ist die Energie eines Photons dieses Lichts in eV? (" + HC + ")")),
          steps: X((w) => [
            w("Foton enerjisi E = h·c / λ; h·c eV·nm biriminde verildiği için λ nm olarak kullanılır.", "Photon energy E = h·c / λ; since h·c is given in eV·nm, λ is used in nm.", "Photonenenergie E = h·c / λ; da h·c in eV·nm gegeben ist, wird λ in nm eingesetzt."),
            w("E = 1240 / {lam} = {E:2} eV.", "E = 1240 / {lam} = {E:2} eV.", "E = 1240 / {lam} = {E:2} eV."),
          ]),
        },
        { // k3: UV-A lambası — enerjisi bilinen fotonun dalga boyu (ters)
          vars: { E: { values: [3.2, 3.3, 3.4, 3.5, 3.6, 3.8] }, lam: "1240 / E" },
          where: [...ayri(["lam", "1240 * E", "620 / E", "2480 / E", "1240 / (E * 1.6)"], 0)],
          answer: "lam", unit: "nm", decimals: 0,
          distractors: ["1240 * E", "620 / E", "2480 / E", "1240 / (E * 1.6)"],
          figure: figs[3],
          text: X((w) => w("Tırnak jeli kurutmada kullanılan bir UV-A lambasının yaydığı fotonların enerjisi E = {E} eV'tur. Bu fotonların dalga boyu kaç nm'dir? (" + HC + ")",
            "The photons emitted by a UV-A lamp used for curing nail gel have energy E = {E} eV. What is the wavelength of these photons, in nm? (" + HC + ")",
            "Die Photonen einer UV-A-Lampe zum Aushärten von Nagelgel haben die Energie E = {E} eV. Wie groß ist ihre Wellenlänge in nm? (" + HC + ")")),
          steps: X((w) => [
            w("E = h·c / λ bağıntısından λ = h·c / E bulunur.", "From E = h·c / λ it follows that λ = h·c / E.", "Aus E = h·c / λ folgt λ = h·c / E."),
            w("λ = 1240 / {E} = {lam:0} nm (UV-A bölgesi: yaklaşık 315–400 nm).", "λ = 1240 / {E} = {lam:0} nm (UV-A range: about 315–400 nm).", "λ = 1240 / {E} = {lam:0} nm (UV-A-Bereich: etwa 315–400 nm)."),
          ]),
        },
        { // k4: kızılötesi kumanda ve kırmızı lazer — foton enerjilerinin farkı
          vars: { lIR: { values: [850, 880, 940, 950] }, lR: { values: [620, 635, 650, 660] }, dE: "1240 / lR - 1240 / lIR" },
          where: [...ayri(["dE", "1240 / (lIR - lR)", "1240 / lR", "1240 / lIR", "1240 / lR + 1240 / lIR"], 2)],
          answer: "dE", unit: "eV", decimals: 2,
          distractors: ["1240 / (lIR - lR)", "1240 / lR", "1240 / lIR", "1240 / lR + 1240 / lIR"],
          figure: figs[4],
          text: X((w) => w("Bir televizyonun uzaktan kumandası λ<sub>IR</sub> = {lIR} nm dalga boylu kızılötesi, bir sunum lazeri ise λ<sub>R</sub> = {lR} nm dalga boylu kırmızı ışık yayıyor. Lazerin bir fotonunun enerjisi, kumandanın bir fotonunun enerjisinden kaç eV fazladır? (" + HC + ")",
            "A TV remote control emits infrared light of wavelength λ<sub>IR</sub> = {lIR} nm, and a presentation laser emits red light of wavelength λ<sub>R</sub> = {lR} nm. By how many eV does the energy of one laser photon exceed that of one remote-control photon? (" + HC + ")",
            "Eine Fernbedienung sendet Infrarotlicht der Wellenlänge λ<sub>IR</sub> = {lIR} nm aus, ein Präsentationslaser rotes Licht der Wellenlänge λ<sub>R</sub> = {lR} nm. Um wie viel eV ist die Energie eines Laserphotons größer als die eines Photons der Fernbedienung? (" + HC + ")")),
          steps: X((w) => [
            w("Her fotonun enerjisi ayrı bulunur: E<sub>R</sub> = 1240 / {lR} = {=1240/lR:2} eV, E<sub>IR</sub> = 1240 / {lIR} = {=1240/lIR:2} eV.", "Find each photon energy separately: E<sub>R</sub> = 1240 / {lR} = {=1240/lR:2} eV, E<sub>IR</sub> = 1240 / {lIR} = {=1240/lIR:2} eV.", "Jede Photonenenergie wird einzeln berechnet: E<sub>R</sub> = 1240 / {lR} = {=1240/lR:2} eV, E<sub>IR</sub> = 1240 / {lIR} = {=1240/lIR:2} eV."),
            w("ΔE = E<sub>R</sub> − E<sub>IR</sub> = {dE:2} eV (dalga boylarının farkı enerjiye çevrilmez; enerjiler çıkarılır).", "ΔE = E<sub>R</sub> − E<sub>IR</sub> = {dE:2} eV (the difference of the wavelengths is not converted; the energies are subtracted).", "ΔE = E<sub>R</sub> − E<sub>IR</sub> = {dE:2} eV (nicht die Wellenlängendifferenz umrechnen, sondern die Energien subtrahieren)."),
          ]),
        },
        { // k5: sodyum sokak lambası — saniyede yayılan foton sayısı (J cinsinden foton enerjisi)
          vars: { P: { values: [10, 15, 20, 30, 45, 60] }, N: "P * 589e-9 / (6.63e-34 * 3e8) / 1e19" },
          where: [...ayri(["N", "P / (1240 / 589)", "N / 10", "10 * N", "N * 1.6"], 2)],
          answer: "N", unit: "· 10¹⁹", decimals: 2,
          distractors: ["P / (1240 / 589)", "N / 10", "10 * N", "N * 1.6"],
          figure: figs[5],
          text: X((w) => w("Bir sokak lambasındaki alçak basınçlı sodyum lambası neredeyse yalnızca λ = 589 nm dalga boylu sarı ışık yayıyor; lambanın yaydığı ışık gücü P = {P} W'tır. Lamba saniyede kaç × 10¹⁹ foton yayar? (h = 6,63·10⁻³⁴ J·s; c = 3·10⁸ m/s)",
            "The low-pressure sodium lamp in a street light emits almost only yellow light of wavelength λ = 589 nm; the light power it emits is P = {P} W. How many photons does the lamp emit per second, in units of 10¹⁹? (h = 6.63·10⁻³⁴ J·s; c = 3·10⁸ m/s)",
            "Die Natriumdampf-Niederdrucklampe einer Straßenlaterne sendet fast nur gelbes Licht der Wellenlänge λ = 589 nm aus; die abgestrahlte Lichtleistung beträgt P = {P} W. Wie viele Photonen sendet die Lampe pro Sekunde aus, in Einheiten von 10¹⁹? (h = 6,63·10⁻³⁴ J·s; c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("Bir fotonun enerjisi (joule): E = h·c / λ = 6,63·10⁻³⁴ · 3·10⁸ / (589·10⁻⁹) = {=1989/589:2}·10⁻¹⁹ J.", "Energy of one photon (in joules): E = h·c / λ = 6.63·10⁻³⁴ · 3·10⁸ / (589·10⁻⁹) = {=1989/589:2}·10⁻¹⁹ J.", "Energie eines Photons (in Joule): E = h·c / λ = 6,63·10⁻³⁴ · 3·10⁸ / (589·10⁻⁹) = {=1989/589:2}·10⁻¹⁹ J."),
            w("Saniyede yayılan enerji {P} J'dür: N = P / E = {P} / ({=1989/589:2}·10⁻¹⁹) = {N:2}·10¹⁹ foton.", "The energy emitted per second is {P} J: N = P / E = {P} / ({=1989/589:2}·10⁻¹⁹) = {N:2}·10¹⁹ photons.", "Pro Sekunde werden {P} J abgestrahlt: N = P / E = {P} / ({=1989/589:2}·10⁻¹⁹) = {N:2}·10¹⁹ Photonen."),
          ]),
        },
      ],
    });
  }
})();
