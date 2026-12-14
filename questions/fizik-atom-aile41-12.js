// FİZİK · atom (12. sınıf) — açık uçlu kalıplar (#83, aile41-12).
//   Spektrum serileri (yazılı): hidrojen gaz tüpü, Balmer çizgileri (tayfölçer), yıldızlararası bulut (soğurma → yayınma),
//     He⁺ iyonu (Pickering serisi), kuramsal X atomu (eşit enerji farkları → aynı çizgi);
//   Işıma gücünden kütle kaybı Δm = P/c² (yazılı): Güneş, Sirius A, kırmızı cüce, nükleer santral (verimden ısıl güç), füzyon reaktörü pulsu.
// Gök cisimlerinin ışıma güçleri gerçek değerlerdir. Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const HC = ["(h·c = 1240 eV·nm)", "(h·c = 1240 eV·nm)", "(h·c = 1240 eV·nm)"];
  const OLC = (f) => f.t({ tr: "(ölçeksiz)", en: "(not to scale)", de: "(nicht maßstäblich)" });

  // ---------- fiz12-atom-spektrum-seri-acik: düzeyden inişte çizgi sayısı + en kısa/en uzun dalga boyu (E·λ = 1240 eV·nm) ----------
  { // aile atom-spektrum-seri
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const veri = (f, x, y, satirlar) => satirlar.map((t, i) => f.text(x, y + i * 18, t, { a: "start", halo: true, size: 12 })).join("");
    const EH = (f) => "E_n = −" + FC(f, "13,6", "13.6", "13,6") + "/n² eV";
    // dalgalı ışık oku (x1,y1) → (x2,y2)
    const isik = (f, x1, y1, x2, y2) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = [[x1, y1]];
      for (let t = 5; t < L - 12; t += 5) { const s = (t / 5) % 2 ? 3 : -3; p.push([x1 + ux * t - uy * s, y1 + uy * t + ux * s]); }
      return f.polyline(p, "acc") + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, "acc", 7);
    };
    const figs = {
      1: (v, f) => { // hidrojen gaz tüpü + yüksek gerilim kaynağı; tüpten çıkan ışık
        const s = f.svg(340, 200);
        s.add(f.rect(40, 62, 190, 44, "obj", 22), f.line(58, 72, 58, 96, "ln thick"), f.line(212, 72, 212, 96, "ln thick"),
          f.text(135, 84, FC(f, "hidrojen gazı", "hydrogen gas", "Wasserstoffgas"), { halo: true, size: 12 }),
          f.polyline([[58, 106], [58, 160], [104, 160]]), f.rect(104, 148, 62, 24, "obj", 3), f.text(135, 160, "U", { size: 12 }),
          f.polyline([[166, 160], [212, 160], [212, 106]]), f.text(135, 186, FC(f, "yüksek gerilim", "high voltage", "Hochspannung"), { cls: "mut", size: 11 }),
          isik(f, 236, 74, 300, 50), isik(f, 238, 84, 306, 84), isik(f, 236, 94, 300, 118),
          f.text(312, 132, FC(f, "ışık", "light", "Licht"), { cls: "mut", size: 11 }),
          veri(f, 20, 18, [EH(f), FC(f, "uyarılma: n = 1 → n = ", "excitation: n = 1 → n = ", "Anregung: n = 1 → n = ") + f.n(v.n)]));
        return s;
      },
      2: (v, f) => { // H lambası → yarık → kırınım ağı → ekran (400–700 nm ölçeği)
        const s = f.svg(360, 200), yE = (l) => 170 - ((l - 400) / 300) * 120;
        s.add(f.circle(40, 100, 16, "lamp"), f.text(40, 100, "H", { size: 12 }), f.text(40, 130, FC(f, "lamba", "lamp", "Lampe"), { cls: "mut", size: 11 }),
          f.line(84, 76, 84, 94, "ln thick"), f.line(84, 106, 84, 124, "ln thick"), f.text(84, 140, FC(f, "yarık", "slit", "Spalt"), { cls: "mut", size: 11 }),
          f.arrow(58, 100, 146, 100, "ln", 7), f.line(152, 60, 152, 140, "ln"), f.dashed(156, 64, 156, 136),
          f.text(154, 154, FC(f, "kırınım ağı", "grating", "Gitter"), { cls: "mut", size: 11 }),
          f.dashed(158, 100, 286, 50), f.dashed(158, 100, 286, 170), f.line(290, 40, 290, 180, "screen"));
        for (const l of [400, 500, 600, 700]) s.add(f.line(292, yE(l), 298, yE(l), "thin"), f.text(302, yE(l), f.n(l), { a: "start", cls: "mut", size: 11 }));
        s.add(f.text(302, 30, "λ (nm)", { a: "start", cls: "mut", size: 11 }), f.text(290, 194, FC(f, "ekran", "screen", "Schirm"), { cls: "mut", size: 11 }),
          veri(f, 14, 20, [EH(f), FC(f, "en üst düzey: n = ", "highest level: n = ", "höchstes Niveau: n = ") + f.n(v.n)]));
        return s;
      },
      3: (v, f) => { // sıcak yıldız → UV foton → H bulutu → teleskop
        const s = f.svg(340, 200);
        s.add(f.gezegen(46, 110, 22, "", { yildiz: true }), f.text(46, 150, FC(f, "sıcak yıldız", "hot star", "heißer Stern"), { cls: "mut", size: 11 }));
        for (const [x, y, r] of [[184, 112, 26], [210, 100, 24], [228, 120, 22], [200, 128, 20]]) s.add(f.circle(x, y, r, "liq"));
        s.add(f.text(208, 114, FC(f, "H bulutu", "H cloud", "H-Wolke"), { halo: true, size: 12 }),
          isik(f, 78, 112, 154, 112), f.text(114, 90, "λ = " + f.n(v.lu) + " nm", { halo: true, size: 12 }),
          isik(f, 244, 88, 280, 60), f.poly([[278, 40], [318, 20], [326, 36], [286, 56]], "obj"), f.line(296, 54, 290, 80), f.line(310, 46, 318, 80),
          f.text(300, 96, FC(f, "teleskop", "telescope", "Teleskop"), { cls: "mut", size: 11 }),
          f.text(20, 22, EH(f), { a: "start", halo: true, size: 12 }), f.text(20, 186, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // He⁺ iyonu (Bohr modeli, 4 yörünge) + bilgiler
        const s = f.svg(340, 200);
        s.add(f.atomModeli(90, 104, { n: 4, r0: 16, dr: 14, cekirdek: "2+", elektron: [[4, 40]] }),
          f.text(90, 186, "He⁺ " + FC(f, "iyonu", "ion", "Ion"), { cls: "mut", size: 12 }),
          veri(f, 180, 50, ["E_n = −" + FC(f, "54,4", "54.4", "54,4") + "/n² eV", FC(f, "en üst düzey: n = ", "highest level: n = ", "höchstes Niveau: n = ") + f.n(v.n),
            FC(f, "Pickering: … → n = 4", "Pickering: … → n = 4", "Pickering: … → n = 4")]),
          f.text(180, 140, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // kuramsal X atomunun 5 düzeyi (ölçekli); atomlar n = nt düzeyinde
        const s = f.svg(340, 240), D = [v.E1, v.E2, v.E3, v.E4, v.E5].map((E, i) => [E, "n = " + (i + 1)]);
        s.add(f.enerjiDuzeyleri({ x: 110, y: 42, w: 140, h: 160, duzeyler: D }));
        const yN = 42 + 160 - ((D[v.nt - 1][0] - v.E1) / (v.E5 - v.E1)) * 160;
        for (const x of [146, 168, 190, 212]) s.add(f.dot(x, yN, 3.5));
        s.add(f.text(170, 14, FC(f, "X atomu", "atom X", "Atom X"), { cls: "b", size: 12 }),
          f.text(110, 228, FC(f, "●: atomların bulunduğu düzey", "●: level the atoms are in", "●: Niveau, in dem die Atome sind"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
    };
    const QN = ["Yayılan ışıkta en çok kaç farklı dalga boylu çizgi bulunur?", "At most how many lines of different wavelengths are in the emitted light?", "Wie viele Linien verschiedener Wellenlänge enthält das ausgesandte Licht höchstens?"];
    QB.add({
      id: "fiz12-atom-spektrum-seri-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-spektrum-seri", outcome: "FİZ.12.4.7",
      type: "yazili",
      parts: [P("", "N", 0, QN, ["N = n(n − 1)/2", "N = n(n − 1)/2", "N = n(n − 1)/2"]),
        P("nm", "lam", 1, ["En kısa dalga boyu kaç nm'dir?", "What is the shortest wavelength, in nm?", "Wie groß ist die kürzeste Wellenlänge in nm?"], ["λ = 1240/E", "λ = 1240/E", "λ = 1240/E"])],
      scenarios: [
        { // k1: hidrojen gaz tüpü — n düzeyinden her türlü iniş: çizgi sayısı + en kısa λ (n → 1)
          vars: { n: { values: [3, 4, 5, 6] }, N: "n * (n - 1) / 2", E: "13.6 * (1 - 1 / (n * n))", lam: "1240 / E" },
          figure: figs[1],
          text: X((w) => w("Bir hidrojen gaz tüpünde elektriksel boşalma ile atomlar temel durumdan (n = 1) en çok n = {n} enerji düzeyine kadar uyarılıyor. Uyarılmış atomlar, düzeyler arasında aşağı doğru olabilecek her türlü geçişi yaparak temel duruma dönüyor. Hidrojenin enerji düzeyleri E<sub>n</sub> = −13,6/n² eV bağıntısıyla verilir. " + HC[0] + " " + SON[0],
            "In a hydrogen gas tube, an electric discharge excites the atoms from the ground state (n = 1) up to at most the energy level n = {n}. The excited atoms return to the ground state through every possible downward transition between the levels. The energy levels of hydrogen are given by E<sub>n</sub> = −13.6/n² eV. " + HC[1] + " " + SON[1],
            "In einer Wasserstoff-Gasröhre werden die Atome durch eine elektrische Entladung aus dem Grundzustand (n = 1) höchstens bis zum Energieniveau n = {n} angeregt. Die angeregten Atome kehren über alle möglichen Übergänge nach unten in den Grundzustand zurück. Die Energieniveaus des Wasserstoffs sind E<sub>n</sub> = −13,6/n² eV. " + HC[2] + " " + SON[2])),
          parts: [
            P("", "N", 0, ["Tüpün ışığında en çok kaç farklı dalga boylu tayf çizgisi gözlenebilir?", "At most how many spectral lines of different wavelengths can be observed in the light of the tube?", "Wie viele Spektrallinien verschiedener Wellenlänge können im Licht der Röhre höchstens beobachtet werden?"],
              ["n = {n} düzeyindeki bir atom kendinden aşağıdaki her düzeye inebilir; her düzey çifti bir çizgi verir (hidrojende bu çiftlerin enerji farkları birbirinden farklıdır): N = n·(n − 1)/2 = {n}·{=n-1}/2 = {N}.",
                "An atom in level n = {n} can drop to every level below it; each pair of levels gives one line (in hydrogen the energy differences of these pairs are all different): N = n·(n − 1)/2 = {n}·{=n-1}/2 = {N}.",
                "Ein Atom im Niveau n = {n} kann in jedes tiefere Niveau übergehen; jedes Niveaupaar liefert eine Linie (beim Wasserstoff sind die Energiedifferenzen dieser Paare alle verschieden): N = n·(n − 1)/2 = {n}·{=n-1}/2 = {N}."]),
            P("nm", "lam", 1, ["Bu çizgilerden dalga boyu en kısa olanı kaç nm'dir?", "What is the shortest wavelength among these lines, in nm?", "Wie groß ist die kürzeste Wellenlänge dieser Linien in nm?"],
              ["En kısa dalga boyu en büyük enerjili fotona, yani n = {n} → n = 1 geçişine aittir: E = 13,6·(1 − 1/{n}²) ≈ {E:2} eV; λ = 1240/E ≈ {lam:1} nm (morötesi).",
                "The shortest wavelength belongs to the photon with the greatest energy, i.e. to the transition n = {n} → n = 1: E = 13.6·(1 − 1/{n}²) ≈ {E:2} eV; λ = 1240/E ≈ {lam:1} nm (ultraviolet).",
                "Die kürzeste Wellenlänge gehört zum Photon mit der größten Energie, also zum Übergang n = {n} → n = 1: E = 13,6·(1 − 1/{n}²) ≈ {E:2} eV; λ = 1240/E ≈ {lam:1} nm (ultraviolett)."])],
        },
        { // k2: Balmer serisi (n → 2) tayfölçerle: seri çizgi sayısı + serinin en kısa λ'sı
          vars: { n: { values: [4, 5, 6, 7] }, N: "n - 2", E: "13.6 * (1 / 4 - 1 / (n * n))", lam: "1240 / E" },
          figure: figs[2],
          text: X((w) => w("Bir hidrojen lambasının ışığı, bir yarık ve bir kırınım ağından oluşan tayfölçerle (spektroskop) inceleniyor. Lambadaki atomlar en çok n = {n} düzeyine kadar uyarılabiliyor. Üst düzeylerden n = 2 düzeyine inen geçişlerin oluşturduğu çizgilere Balmer serisi denir; bu çizgilerin çoğu görünür bölgededir. Hidrojenin enerji düzeyleri E<sub>n</sub> = −13,6/n² eV bağıntısıyla verilir. " + HC[0] + " " + SON[0],
            "The light of a hydrogen lamp is examined with a spectroscope made of a slit and a diffraction grating. The atoms in the lamp can be excited up to at most level n = {n}. The lines produced by transitions from higher levels down to level n = 2 are called the Balmer series; most of these lines are in the visible region. The energy levels of hydrogen are given by E<sub>n</sub> = −13.6/n² eV. " + HC[1] + " " + SON[1],
            "Das Licht einer Wasserstofflampe wird mit einem Spektroskop aus einem Spalt und einem Beugungsgitter untersucht. Die Atome in der Lampe können höchstens bis zum Niveau n = {n} angeregt werden. Die Linien der Übergänge aus höheren Niveaus in das Niveau n = 2 heißen Balmer-Serie; die meisten dieser Linien liegen im sichtbaren Bereich. Die Energieniveaus des Wasserstoffs sind E<sub>n</sub> = −13,6/n² eV. " + HC[2] + " " + SON[2])),
          parts: [
            P("", "N", 0, ["Tayfölçerde Balmer serisine ait en çok kaç çizgi görülebilir?", "At most how many lines of the Balmer series can be seen in the spectroscope?", "Wie viele Linien der Balmer-Serie können im Spektroskop höchstens gesehen werden?"],
              ["Balmer çizgileri n = 2 düzeyinde biter ve n = 3, 4, …, {n} düzeylerinden başlar; her başlangıç düzeyi bir çizgi verir: N = {n} − 2 = {N}.",
                "Balmer lines end at level n = 2 and start from levels n = 3, 4, …, {n}; each starting level gives one line: N = {n} − 2 = {N}.",
                "Balmer-Linien enden im Niveau n = 2 und beginnen in den Niveaus n = 3, 4, …, {n}; jedes Anfangsniveau liefert eine Linie: N = {n} − 2 = {N}."]),
            P("nm", "lam", 0, ["Balmer çizgilerinden dalga boyu en kısa olanı kaç nm'dir?", "What is the shortest wavelength among the Balmer lines, in nm?", "Wie groß ist die kürzeste Wellenlänge der Balmer-Linien in nm?"],
              ["Serinin en enerjili fotonu en üst düzeyden gelir: n = {n} → n = 2. E = 13,6·(1/2² − 1/{n}²) ≈ {E:3} eV; λ = 1240/E ≈ {lam:0} nm.",
                "The most energetic photon of the series comes from the highest level: n = {n} → n = 2. E = 13.6·(1/2² − 1/{n}²) ≈ {E:3} eV; λ = 1240/E ≈ {lam:0} nm.",
                "Das energiereichste Photon der Serie kommt aus dem höchsten Niveau: n = {n} → n = 2. E = 13,6·(1/2² − 1/{n}²) ≈ {E:3} eV; λ = 1240/E ≈ {lam:0} nm."])],
        },
        { // k3: yıldızlararası bulut — verilen UV λ'yı soğurup uyarılma (ters adım: n bulunur); çizgi sayısı + en uzun λ (n → n−1)
          vars: { ns: { values: [3, 4, 5, 6] }, lu: "round(1240 / (13.6 * (1 - 1 / (ns * ns))), 1)", Eu: "1240 / lu", N: "ns * (ns - 1) / 2",
            EL: "13.6 * (1 / ((ns - 1) * (ns - 1)) - 1 / (ns * ns))", lamL: "1240 / EL" },
          figure: figs[3],
          text: X((w) => w("Sıcak ve genç bir yıldızın yakınındaki yıldızlararası bir hidrojen bulutunda, temel durumdaki (n = 1) atomlar yıldızdan gelen λ = {lu} nm dalga boylu morötesi fotonları soğurarak bir üst düzeye uyarılıyor. Uyarılan atomlar, aşağı doğru olabilecek her türlü geçişle temel duruma dönerken ışık yayıyor ve bulut bir teleskopla gözleniyor. Hidrojenin enerji düzeyleri E<sub>n</sub> = −13,6/n² eV bağıntısıyla verilir. " + HC[0] + " " + SON[0],
            "In an interstellar hydrogen cloud near a hot young star, atoms in the ground state (n = 1) absorb ultraviolet photons of wavelength λ = {lu} nm coming from the star and are excited to a higher level. The excited atoms emit light as they return to the ground state through every possible downward transition, and the cloud is observed with a telescope. The energy levels of hydrogen are given by E<sub>n</sub> = −13.6/n² eV. " + HC[1] + " " + SON[1],
            "In einer interstellaren Wasserstoffwolke in der Nähe eines heißen jungen Sterns absorbieren Atome im Grundzustand (n = 1) ultraviolette Photonen der Wellenlänge λ = {lu} nm vom Stern und werden in ein höheres Niveau angeregt. Die angeregten Atome senden Licht aus, während sie über alle möglichen Übergänge nach unten in den Grundzustand zurückkehren, und die Wolke wird mit einem Teleskop beobachtet. Die Energieniveaus des Wasserstoffs sind E<sub>n</sub> = −13,6/n² eV. " + HC[2] + " " + SON[2])),
          parts: [
            P("", "N", 0, ["Bu atomların yaydığı ışıkta en çok kaç farklı dalga boylu çizgi bulunur?", "At most how many lines of different wavelengths are in the light emitted by these atoms?", "Wie viele Linien verschiedener Wellenlänge enthält das von diesen Atomen ausgesandte Licht höchstens?"],
              ["Soğurulan fotonun enerjisi E = 1240/{lu} ≈ {Eu:2} eV. 13,6·(1 − 1/n²) = {Eu:2} eV eşitliğinden n = {ns} bulunur. Bu düzeyden yayılabilecek çizgi sayısı N = {ns}·{=ns-1}/2 = {N}.",
                "The absorbed photon has energy E = 1240/{lu} ≈ {Eu:2} eV. From 13.6·(1 − 1/n²) = {Eu:2} eV we get n = {ns}. The number of lines that can be emitted from this level is N = {ns}·{=ns-1}/2 = {N}.",
                "Das absorbierte Photon hat die Energie E = 1240/{lu} ≈ {Eu:2} eV. Aus 13,6·(1 − 1/n²) = {Eu:2} eV folgt n = {ns}. Aus diesem Niveau können N = {ns}·{=ns-1}/2 = {N} Linien ausgesandt werden."]),
            P("nm", "lamL", 0, ["Bu çizgilerden dalga boyu en uzun olanı kaç nm'dir?", "What is the longest wavelength among these lines, in nm?", "Wie groß ist die längste Wellenlänge dieser Linien in nm?"],
              ["En uzun dalga boyu en küçük enerji farkına, yani en üstteki iki komşu düzey arasındaki n = {ns} → n = {=ns-1} geçişine aittir: E = 13,6·(1/{=ns-1}² − 1/{ns}²) ≈ {EL:3} eV; λ = 1240/E ≈ {lamL:0} nm.",
                "The longest wavelength belongs to the smallest energy difference, i.e. to the transition n = {ns} → n = {=ns-1} between the two highest neighbouring levels: E = 13.6·(1/{=ns-1}² − 1/{ns}²) ≈ {EL:3} eV; λ = 1240/E ≈ {lamL:0} nm.",
                "Die längste Wellenlänge gehört zur kleinsten Energiedifferenz, also zum Übergang n = {ns} → n = {=ns-1} zwischen den beiden obersten benachbarten Niveaus: E = 13,6·(1/{=ns-1}² − 1/{ns}²) ≈ {EL:3} eV; λ = 1240/E ≈ {lamL:0} nm."])],
        },
        { // k4: He⁺ iyonu (Z = 2) — n → 4 Pickering serisi: çizgi sayısı + en kısa λ
          vars: { n: { values: [6, 7, 8, 9] }, N: "n - 4", E: "54.4 * (1 / 16 - 1 / (n * n))", lam: "1240 / E" },
          figure: figs[4],
          text: X((w) => w("Bir plazma lambasındaki helyum iyonlarında (He⁺) tek bir elektron kalmıştır; bu iyonun enerji düzeyleri E<sub>n</sub> = −54,4/n² eV bağıntısıyla verilir. Lambadaki iyonlar en çok n = {n} düzeyine kadar uyarılıyor. Üst düzeylerden n = 4 düzeyine inen geçişler Pickering serisini oluşturur; bu serinin çizgilerinin çoğu görünür bölgededir. " + HC[0] + " " + SON[0],
            "Helium ions (He⁺) in a plasma lamp have only one electron left; the energy levels of this ion are given by E<sub>n</sub> = −54.4/n² eV. The ions in the lamp are excited up to at most level n = {n}. Transitions from higher levels down to level n = 4 form the Pickering series; most lines of this series are in the visible region. " + HC[1] + " " + SON[1],
            "Heliumionen (He⁺) in einer Plasmalampe haben nur noch ein Elektron; die Energieniveaus dieses Ions sind E<sub>n</sub> = −54,4/n² eV. Die Ionen in der Lampe werden höchstens bis zum Niveau n = {n} angeregt. Übergänge aus höheren Niveaus in das Niveau n = 4 bilden die Pickering-Serie; die meisten Linien dieser Serie liegen im sichtbaren Bereich. " + HC[2] + " " + SON[2])),
          parts: [
            P("", "N", 0, ["Pickering serisine ait en çok kaç çizgi yayılabilir?", "At most how many lines of the Pickering series can be emitted?", "Wie viele Linien der Pickering-Serie können höchstens ausgesandt werden?"],
              ["Pickering çizgileri n = 4'te biter ve n = 5, 6, …, {n} düzeylerinden başlar: N = {n} − 4 = {N}.",
                "Pickering lines end at n = 4 and start from levels n = 5, 6, …, {n}: N = {n} − 4 = {N}.",
                "Pickering-Linien enden bei n = 4 und beginnen in den Niveaus n = 5, 6, …, {n}: N = {n} − 4 = {N}."]),
            P("nm", "lam", 0, ["Bu serinin dalga boyu en kısa çizgisi kaç nm'dir?", "What is the shortest wavelength of this series, in nm?", "Wie groß ist die kürzeste Wellenlänge dieser Serie in nm?"],
              ["En kısa dalga boyu en üst düzeyden gelen geçiştir: n = {n} → n = 4. E = 54,4·(1/4² − 1/{n}²) ≈ {E:3} eV; λ = 1240/E ≈ {lam:0} nm.",
                "The shortest wavelength is the transition from the highest level: n = {n} → n = 4. E = 54.4·(1/4² − 1/{n}²) ≈ {E:3} eV; λ = 1240/E ≈ {lam:0} nm.",
                "Die kürzeste Wellenlänge gehört zum Übergang aus dem höchsten Niveau: n = {n} → n = 4. E = 54,4·(1/4² − 1/{n}²) ≈ {E:3} eV; λ = 1240/E ≈ {lam:0} nm."])],
        },
        { // k5: kuramsal X atomu diyagramı — eşit enerji farklı geçişler aynı çizgiyi verir: farklı çizgi sayısı + en uzun λ (en küçük fark)
          vars: { s: { values: [1, 2, 3] }, nt: { values: [4, 5] },
            E1: "pick(s, -10, -12, -9)", E2: "pick(s, -6, -8.4, -5.4)", E3: "pick(s, -4, -6, -3.6)", E4: "pick(s, -2, -3.6, -1.8)", E5: "pick(s, -1.2, -2.4, -0.9)",
            N: "pick(s, if(nt == 4, 4, 8), if(nt == 4, 5, 7), if(nt == 4, 4, 8))", T: "nt * (nt - 1) / 2",
            ja: "pick(s, 4, 4, 4)", ia: "pick(s, 2, 3, 2)", jb: "pick(s, 2, 3, 2)", ib: "pick(s, 1, 2, 1)", dd: "pick(s, 4, 2.4, 3.6)",
            dm: "if(nt == 4, pick(s, 2, 2.4, 1.8), pick(s, 0.8, 1.2, 0.9))", lam: "1240 / dm" },
          figure: figs[5],
          text: X((w) => w("Kuramsal bir X atomunun ilk beş enerji düzeyi şekildeki diyagramda verilmiştir. Bir gaz örneğindeki X atomlarının hepsi n = {nt} düzeyine uyarılmıştır; atomlar bu düzeyden, aşağı doğru olabilecek her türlü geçişi yaparak temel duruma dönüyor. Enerji farkı aynı olan iki geçiş aynı dalga boylu fotonu, yani aynı çizgiyi verir. " + HC[0] + " " + SON[0],
            "The first five energy levels of a hypothetical atom X are given in the diagram. All the X atoms in a gas sample have been excited to level n = {nt}; from this level they return to the ground state through every possible downward transition. Two transitions with the same energy difference give photons of the same wavelength, i.e. the same line. " + HC[1] + " " + SON[1],
            "Die ersten fünf Energieniveaus eines gedachten Atoms X sind im Diagramm angegeben. Alle X-Atome einer Gasprobe wurden in das Niveau n = {nt} angeregt; von dort kehren sie über alle möglichen Übergänge nach unten in den Grundzustand zurück. Zwei Übergänge mit gleicher Energiedifferenz liefern Photonen gleicher Wellenlänge, also dieselbe Linie. " + HC[2] + " " + SON[2])),
          parts: [
            P("", "N", 0, QN,
              ["n = {nt} ile n = 1 arasındaki düzey çiftleri {T} geçiş verir. Enerji farkları tek tek bulunursa bazıları eşittir; örneğin E<sub>{ja}</sub> − E<sub>{ia}</sub> = E<sub>{jb}</sub> − E<sub>{ib}</sub> = {dd} eV. Eşit farklar bir kez sayılınca farklı çizgi sayısı N = {N} olur.",
                "The pairs of levels between n = {nt} and n = 1 give {T} transitions. Working out the energy differences one by one, some of them are equal; for example E<sub>{ja}</sub> − E<sub>{ia}</sub> = E<sub>{jb}</sub> − E<sub>{ib}</sub> = {dd} eV. Counting equal differences only once, the number of different lines is N = {N}.",
                "Die Niveaupaare zwischen n = {nt} und n = 1 ergeben {T} Übergänge. Berechnet man die Energiedifferenzen einzeln, sind manche gleich; zum Beispiel E<sub>{ja}</sub> − E<sub>{ia}</sub> = E<sub>{jb}</sub> − E<sub>{ib}</sub> = {dd} eV. Zählt man gleiche Differenzen nur einmal, ist die Zahl der verschiedenen Linien N = {N}."]),
            P("nm", "lam", 0, ["Yayılan çizgilerden dalga boyu en uzun olanı kaç nm'dir?", "What is the longest wavelength among the emitted lines, in nm?", "Wie groß ist die längste Wellenlänge der ausgesandten Linien in nm?"],
              ["En uzun dalga boyu en küçük enerji farkına aittir. Farklar karşılaştırılınca en küçüğü n = {nt} → n = {=nt-1} geçişinde: ΔE = {dm} eV. λ = 1240/ΔE = 1240/{dm} ≈ {lam:0} nm.",
                "The longest wavelength belongs to the smallest energy difference. Comparing the differences, the smallest is in the transition n = {nt} → n = {=nt-1}: ΔE = {dm} eV. λ = 1240/ΔE = 1240/{dm} ≈ {lam:0} nm.",
                "Die längste Wellenlänge gehört zur kleinsten Energiedifferenz. Vergleicht man die Differenzen, ist die kleinste beim Übergang n = {nt} → n = {=nt-1}: ΔE = {dm} eV. λ = 1240/ΔE = 1240/{dm} ≈ {lam:0} nm."])],
        },
      ],
    });
  }

  // ---------- fiz12-atom-gunes-kutle-kaybi-acik: ışıma gücünden kütle kaybı Δm = P·t/c²; uzun sürede toplam ya da oran ----------
  { // aile atom-gunes-kutle-kaybi
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const veri = (f, x, y, satirlar) => satirlar.map((t, i) => f.text(x, y + i * 18, t, { a: "start", halo: true, size: 12 })).join("");
    const CY = ["(c = 3·10⁸ m/s; 1 yıl ≈ 3,15·10⁷ s)", "(c = 3·10⁸ m/s; 1 year ≈ 3.15·10⁷ s)", "(c = 3·10⁸ m/s; 1 Jahr ≈ 3,15·10⁷ s)"];
    const isinlar = (f, cx, cy, R, n) => { let g = ""; for (let i = 0; i < n; i++) { const a = ((i - (n - 1) / 2) * 0.32); g += f.arrow(cx + (R + 14) * Math.cos(a), cy + (R + 14) * Math.sin(a), cx + (R + 44) * Math.cos(a), cy + (R + 44) * Math.sin(a), "acc", 7); } return g; };
    // elips çizgisi (yay komutu yok): merkez, yarı eksenler, sınıf
    const elips = (f, cx, cy, a, b, cls) => { const p = []; for (let i = 0; i <= 60; i++) { const t = (i / 60) * 2 * Math.PI; p.push([cx + a * Math.cos(t), cy + b * Math.sin(t)]); } return cls === "obj" || cls === "liq" ? f.poly(p, cls) : f.polyline(p, cls || "ln"); };
    const figs = {
      1: (v, f) => { // Güneş (ışıma) ve uzaktaki Dünya
        const s = f.svg(340, 200);
        s.add(f.gezegen(84, 104, 50, FC(f, "Güneş", "Sun", "Sonne"), { yildiz: true }), isinlar(f, 84, 104, 50, 3),
          f.circle(300, 104, 6, "obj"), f.text(300, 126, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 11 }),
          veri(f, 16, 20, ["P = " + FC(f, "3,83", "3.83", "3,83") + "·10²⁶ W"]), f.text(196, 172, "M_{" + FC(f, "Dünya", "Earth", "Erde") + "} = " + FC(f, "5,97", "5.97", "5,97") + "·10²⁴ kg", { a: "start", halo: true, size: 12 }),
          f.text(16, 188, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // Sirius A (büyük) ve yörüngesindeki beyaz cüce Sirius B
        const s = f.svg(340, 200);
        s.add(elips(f, 150, 104, 118, 40, "dash"), f.gezegen(150, 104, 34, "", { yildiz: true }), f.text(150, 104, "Sirius A", { halo: true, cls: "b", size: 12 }),
          f.circle(244, 80, 4, "obj"), f.text(252, 66, "Sirius B", { a: "start", halo: true, size: 11 }),
          veri(f, 16, 20, ["P_A = " + FC(f, "9,7", "9.7", "9,7") + "·10²⁷ W"]), f.text(16, 188, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // kırmızı cüce ve yakın yörüngede gezegen
        const s = f.svg(340, 200);
        s.add(f.yorunge(110, 108, 62), f.gezegen(110, 108, 22, "", { yildiz: true }), f.circle(158, 69, 6, "obj"),
          f.text(110, 186, FC(f, "kırmızı cüce", "red dwarf", "Roter Zwerg"), { cls: "mut", size: 11 }),
          veri(f, 196, 80, ["M = " + f.n(v.M) + "·10²⁹ kg", "P = " + f.n(v.P) + "·10²⁴ W"]), f.text(196, 140, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // nükleer santral: reaktör → türbin → jeneratör → şebeke
        const s = f.svg(360, 190);
        s.add(f.rect(20, 80, 70, 70, "obj", 4), f.poly([[20, 80], [55, 52], [90, 80]], "obj"), f.text(55, 116, FC(f, "reaktör", "reactor", "Reaktor"), { halo: true, size: 11 }),
          f.arrow(92, 110, 128, 110, "acc", 7), f.text(110, 96, FC(f, "ısı", "heat", "Wärme"), { cls: "mut", size: 11 }),
          f.poly([[132, 92], [176, 82], [176, 138], [132, 128]], "obj"), f.text(154, 150, FC(f, "türbin", "turbine", "Turbine"), { cls: "mut", size: 11 }),
          f.line(176, 110, 200, 110, "ln thick"), f.circle(222, 110, 22, "obj"), f.text(222, 110, "G", { size: 13 }),
          f.text(222, 146, FC(f, "jeneratör", "generator", "Generator"), { cls: "mut", size: 11 }), f.arrow(246, 110, 290, 110, "ln", 8),
          f.text(250, 92, "P_e = " + f.n(v.Pe) + " MW", { a: "start", halo: true, size: 12 }),
          f.text(20, 24, FC(f, "verim: %" + f.n(v.eta), "efficiency: " + f.n(v.eta) + "%", "Wirkungsgrad: " + f.n(v.eta) + " %"), { a: "start", halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // tokamak: halka biçimli (torus) vakum kabı, içinde plazma halkası, mıknatıs bobinleri
        const s = f.svg(340, 200), cx = 160, cy = 104;
        for (const a of [-150, -110, -70, -30, 10, 50, 90, 130, 170]) { const t = (a * Math.PI) / 180; s.add(f.rect(cx + 116 * Math.cos(t) - 5, cy + 56 * Math.sin(t) - 12, 10, 24, "obj", 2)); }
        s.add(elips(f, cx, cy, 110, 52, "obj"), elips(f, cx, cy, 82, 36, "liq"), elips(f, cx, cy, 44, 16, "obj"),
          f.text(cx, cy + 27, FC(f, "plazma (D–T)", "plasma (D–T)", "Plasma (D–T)"), { halo: true, size: 11 }),
          veri(f, 16, 20, ["P = " + f.n(v.P) + " MW"]), f.text(16, 186, FC(f, "puls süresi: t = ", "pulse length: t = ", "Pulsdauer: t = ") + f.n(v.tp) + " s", { a: "start", halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-gunes-kutle-kaybi-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-gunes-kutle-kaybi", outcome: "FİZ.12.4.8",
      type: "yazili",
      parts: [P("× 10⁹ kg/s", "dm", 2, ["Saniyedeki kütle kaybı kaç ·10⁹ kg'dır?", "What is the mass loss per second, in units of 10⁹ kg?", "Wie groß ist der Massenverlust pro Sekunde in Einheiten von 10⁹ kg?"], ["Δm = P/c²", "Δm = P/c²", "Δm = P/c²"]),
        P(L3("Dünya kütlesi", "Earth masses", "Erdmassen"), "nE", 1, ["Toplam kayıp kaç Dünya kütlesidir?", "How many Earth masses is the total loss?", "Wie viele Erdmassen beträgt der Gesamtverlust?"], ["Δm·t", "Δm·t", "Δm·t"])],
      scenarios: [
        { // k1: Güneş — saniyede kütle kaybı; t milyar yılda toplam kayıp kaç Dünya kütlesi
          vars: { t: { values: [1, 2, 3, 4.6, 5] }, dm: "3.83 * pow(10, 26) / (9 * pow(10, 16)) / pow(10, 9)", Mt: "dm * pow(10, 9) * t * 3.15 * pow(10, 16) / pow(10, 26)", nE: "Mt * pow(10, 26) / (5.97 * pow(10, 24))" },
          figure: figs[1],
          text: X((w) => w("Güneş'in merkezinde hidrojeni helyuma dönüştüren füzyon tepkimeleri kütlenin bir kısmını enerjiye çevirir (E = m·c²). Güneş uzaya P = 3,83·10²⁶ W güçle ışıma yapmaktadır. Güneş'in bu gücü değişmeden {t} milyar yıl ışıdığını düşünelim. Dünya'nın kütlesi 5,97·10²⁴ kg'dır. " + CY[0] + " " + SON[0],
            "Fusion reactions in the Sun's core, which turn hydrogen into helium, convert part of the mass into energy (E = m·c²). The Sun radiates into space with power P = 3.83·10²⁶ W. Suppose the Sun keeps radiating at this power for {t} billion years. The mass of the Earth is 5.97·10²⁴ kg. " + CY[1] + " " + SON[1],
            "Die Fusionsreaktionen im Sonnenkern, die Wasserstoff in Helium umwandeln, verwandeln einen Teil der Masse in Energie (E = m·c²). Die Sonne strahlt mit der Leistung P = 3,83·10²⁶ W in den Weltraum. Angenommen, die Sonne strahlt {t} Milliarden Jahre lang mit dieser Leistung. Die Masse der Erde beträgt 5,97·10²⁴ kg. " + CY[2] + " " + SON[2])),
          parts: [
            P("× 10⁹ kg/s", "dm", 2, ["Güneş ışıma nedeniyle saniyede kaç kg kütle kaybeder? (Cevabı 10⁹ kg/s biriminde yazınız.)", "How much mass, in kg, does the Sun lose per second because of its radiation? (Give the answer in units of 10⁹ kg/s.)", "Wie viel Masse in kg verliert die Sonne pro Sekunde durch ihre Strahlung? (Gib die Antwort in Einheiten von 10⁹ kg/s an.)"],
              ["1 s'de yayılan enerji ΔE = P·Δt = 3,83·10²⁶ J. Δm = ΔE/c² = 3,83·10²⁶ / (3·10⁸)² ≈ {dm:2}·10⁹ kg; yani saniyede yaklaşık {dm:2}·10⁹ kg.",
                "The energy radiated in 1 s is ΔE = P·Δt = 3.83·10²⁶ J. Δm = ΔE/c² = 3.83·10²⁶ / (3·10⁸)² ≈ {dm:2}·10⁹ kg; that is, about {dm:2}·10⁹ kg every second.",
                "Die in 1 s abgestrahlte Energie ist ΔE = P·Δt = 3,83·10²⁶ J. Δm = ΔE/c² = 3,83·10²⁶ / (3·10⁸)² ≈ {dm:2}·10⁹ kg; also etwa {dm:2}·10⁹ kg pro Sekunde."]),
            P(L3("Dünya kütlesi", "Earth masses", "Erdmassen"), "nE", 1, ["Güneş {t} milyar yılda toplam kaç Dünya kütlesi kadar kütle kaybeder?", "How many Earth masses of mass does the Sun lose in total in {t} billion years?", "Wie viele Erdmassen verliert die Sonne in {t} Milliarden Jahren insgesamt?"],
              ["Süre Δt = {t}·10⁹·3,15·10⁷ s. Toplam kayıp {dm:2}·10⁹ kg/s · {t}·3,15·10¹⁶ s ≈ {Mt:2}·10²⁶ kg. Dünya kütlesine bölünürse {Mt:2}·10²⁶ / 5,97·10²⁴ ≈ {nE:1} Dünya kütlesi.",
                "The time is Δt = {t}·10⁹·3.15·10⁷ s. Total loss {dm:2}·10⁹ kg/s · {t}·3.15·10¹⁶ s ≈ {Mt:2}·10²⁶ kg. Dividing by the Earth's mass: {Mt:2}·10²⁶ / 5.97·10²⁴ ≈ {nE:1} Earth masses.",
                "Die Zeit ist Δt = {t}·10⁹·3,15·10⁷ s. Gesamtverlust {dm:2}·10⁹ kg/s · {t}·3,15·10¹⁶ s ≈ {Mt:2}·10²⁶ kg. Geteilt durch die Erdmasse: {Mt:2}·10²⁶ / 5,97·10²⁴ ≈ {nE:1} Erdmassen."])],
        },
        { // k2: Sirius A — saniyede kayıp (10¹⁰ kg/s); t milyon yılda toplam kayıp (10²⁶ kg)
          vars: { t: { values: [50, 100, 150, 200, 240] }, dm: "9.7 * pow(10, 27) / (9 * pow(10, 16)) / pow(10, 10)", Mt: "dm * pow(10, 10) * t * pow(10, 6) * 3.15 * pow(10, 7) / pow(10, 26)" },
          figure: figs[2],
          text: X((w) => w("Gece gökyüzünün en parlak yıldızı Sirius aslında bir çift yıldızdır; büyük üyesi Sirius A, Güneş'ten yaklaşık 25 kat güçlü ışıma yapar: ışıma gücü P = 9,7·10²⁷ W olarak alınacaktır. Sirius A'nın bu gücü değişmeden {t} milyon yıl ışıdığını varsayınız. " + CY[0] + " " + SON[0],
            "Sirius, the brightest star of the night sky, is really a double star; its large member Sirius A radiates about 25 times as strongly as the Sun: take its radiated power as P = 9.7·10²⁷ W. Assume that Sirius A radiates at this power, unchanged, for {t} million years. " + CY[1] + " " + SON[1],
            "Sirius, der hellste Stern am Nachthimmel, ist in Wirklichkeit ein Doppelstern; sein großer Partner Sirius A strahlt etwa 25-mal so stark wie die Sonne: Nimm als Strahlungsleistung P = 9,7·10²⁷ W. Nimm an, dass Sirius A {t} Millionen Jahre lang unverändert mit dieser Leistung strahlt. " + CY[2] + " " + SON[2])),
          parts: [
            P("× 10¹⁰ kg/s", "dm", 2, ["Sirius A ışıma nedeniyle saniyede kaç kg kütle kaybeder? (Cevabı 10¹⁰ kg/s biriminde yazınız.)", "How much mass, in kg, does Sirius A lose per second because of its radiation? (Give the answer in units of 10¹⁰ kg/s.)", "Wie viel Masse in kg verliert Sirius A pro Sekunde durch seine Strahlung? (Gib die Antwort in Einheiten von 10¹⁰ kg/s an.)"],
              ["Δm/Δt = P/c² = 9,7·10²⁷ / (9·10¹⁶) ≈ {dm:2}·10¹⁰ kg/s.", "Δm/Δt = P/c² = 9.7·10²⁷ / (9·10¹⁶) ≈ {dm:2}·10¹⁰ kg/s.", "Δm/Δt = P/c² = 9,7·10²⁷ / (9·10¹⁶) ≈ {dm:2}·10¹⁰ kg/s."]),
            P("× 10²⁶ kg", "Mt", 2, ["Sirius A {t} milyon yılda toplam kaç ·10²⁶ kg kütle kaybeder?", "How much mass, in units of 10²⁶ kg, does Sirius A lose in total in {t} million years?", "Wie viel Masse in Einheiten von 10²⁶ kg verliert Sirius A in {t} Millionen Jahren insgesamt?"],
              ["Δt = {t}·10⁶·3,15·10⁷ s. Δm = {dm:2}·10¹⁰ kg/s · {t}·3,15·10¹³ s ≈ {Mt:2}·10²⁶ kg.", "Δt = {t}·10⁶·3.15·10⁷ s. Δm = {dm:2}·10¹⁰ kg/s · {t}·3.15·10¹³ s ≈ {Mt:2}·10²⁶ kg.", "Δt = {t}·10⁶·3,15·10⁷ s. Δm = {dm:2}·10¹⁰ kg/s · {t}·3,15·10¹³ s ≈ {Mt:2}·10²⁶ kg."])],
        },
        { // k3: kırmızı cüce — saniyede kayıp (10⁷ kg/s); 1 trilyon yılda kütlesinin yüzde kaçı
          vars: { sec: { values: [1, 2, 3, 4, 5] }, M: "pick(sec, 3, 4, 5, 6, 8)", P: "pick(sec, 1, 2, 3, 5, 8)", dm: "P * pow(10, 24) / (9 * pow(10, 16)) / pow(10, 7)",
            yuz: "dm * pow(10, 7) * pow(10, 12) * 3.15 * pow(10, 7) / (M * pow(10, 29)) * 100" },
          figure: figs[3],
          text: X((w) => w("Kırmızı cüceler küçük ve sönük yıldızlardır; yakıtlarını çok yavaş harcadıkları için trilyonlarca yıl yaşayabilirler. Kütlesi M = {M}·10²⁹ kg olan bir kırmızı cücenin ışıma gücü P = {P}·10²⁴ W olarak ölçülmüştür. Yıldızın bu gücü 1 trilyon (10¹²) yıl boyunca değişmeden ışıdığını varsayınız. " + CY[0] + " " + SON[0],
            "Red dwarfs are small, faint stars; because they use up their fuel very slowly they can live for trillions of years. A red dwarf of mass M = {M}·10²⁹ kg has a measured radiated power of P = {P}·10²⁴ W. Assume the star radiates at this power, unchanged, for 1 trillion (10¹²) years. " + CY[1] + " " + SON[1],
            "Rote Zwerge sind kleine, lichtschwache Sterne; weil sie ihren Brennstoff sehr langsam verbrauchen, können sie Billionen Jahre alt werden. Ein Roter Zwerg mit der Masse M = {M}·10²⁹ kg hat die gemessene Strahlungsleistung P = {P}·10²⁴ W. Nimm an, dass der Stern 1 Billion (10¹²) Jahre lang unverändert mit dieser Leistung strahlt. " + CY[2] + " " + SON[2])),
          parts: [
            P("× 10⁷ kg/s", "dm", 2, ["Yıldız ışıma nedeniyle saniyede kaç kg kütle kaybeder? (Cevabı 10⁷ kg/s biriminde yazınız.)", "How much mass, in kg, does the star lose per second because of its radiation? (Give the answer in units of 10⁷ kg/s.)", "Wie viel Masse in kg verliert der Stern pro Sekunde durch seine Strahlung? (Gib die Antwort in Einheiten von 10⁷ kg/s an.)"],
              ["Δm/Δt = P/c² = {P}·10²⁴ / (9·10¹⁶) ≈ {dm:2}·10⁷ kg/s.", "Δm/Δt = P/c² = {P}·10²⁴ / (9·10¹⁶) ≈ {dm:2}·10⁷ kg/s.", "Δm/Δt = P/c² = {P}·10²⁴ / (9·10¹⁶) ≈ {dm:2}·10⁷ kg/s."]),
            P("%", "yuz", 3, ["Yıldız 1 trilyon yılda kütlesinin yüzde kaçını kaybeder?", "What percentage of its mass does the star lose in 1 trillion years?", "Wie viel Prozent seiner Masse verliert der Stern in 1 Billion Jahren?"],
              ["Δt = 10¹²·3,15·10⁷ s = 3,15·10¹⁹ s. Kayıp Δm = {dm:2}·10⁷ · 3,15·10¹⁹ ≈ {=dm*3.15:2}·10²⁶ kg. Oran: Δm/M·100 = {=dm*3.15:2}·10²⁶ / {M}·10²⁹ · 100 ≈ %{yuz:3}.",
                "Δt = 10¹²·3.15·10⁷ s = 3.15·10¹⁹ s. Loss Δm = {dm:2}·10⁷ · 3.15·10¹⁹ ≈ {=dm*3.15:2}·10²⁶ kg. Fraction: Δm/M·100 = {=dm*3.15:2}·10²⁶ / {M}·10²⁹ · 100 ≈ {yuz:3}%.",
                "Δt = 10¹²·3,15·10⁷ s = 3,15·10¹⁹ s. Verlust Δm = {dm:2}·10⁷ · 3,15·10¹⁹ ≈ {=dm*3.15:2}·10²⁶ kg. Anteil: Δm/M·100 = {=dm*3.15:2}·10²⁶ / {M}·10²⁹ · 100 ≈ {yuz:3} %."])],
        },
        { // k4: nükleer santral — elektrik gücü ve verimden ısıl güç; saniyede yakıtta enerjiye dönüşen kütle (μg/s), 1 yılda toplam (kg)
          vars: { Pe: { values: [1000, 1200, 1400] }, eta: { values: [33, 34, 35, 36] }, Pth: "Pe / (eta / 100)", dm: "Pth * pow(10, 6) / (9 * pow(10, 16)) * pow(10, 9)", yil: "dm * pow(10, -9) * 3.15 * pow(10, 7)" },
          figure: figs[4],
          text: X((w) => w("Bir nükleer santral şebekeye P<sub>e</sub> = {Pe} MW elektrik gücü veriyor. Santralin verimi, yani reaktörde fisyonla açığa çıkan ısıl gücün elektriğe dönüşen kesri, %{eta} olarak alınacaktır. Isıl gücün tamamı yakıttaki kütlenin enerjiye dönüşmesinden (E = m·c²) gelir. " + CY[0] + " " + SON[0],
            "A nuclear power plant delivers an electric power of P<sub>e</sub> = {Pe} MW to the grid. Take the plant's efficiency, i.e. the fraction of the thermal power released by fission in the reactor that is turned into electricity, as {eta}%. All of the thermal power comes from mass in the fuel being converted into energy (E = m·c²). " + CY[1] + " " + SON[1],
            "Ein Kernkraftwerk liefert die elektrische Leistung P<sub>e</sub> = {Pe} MW ins Netz. Nimm als Wirkungsgrad des Kraftwerks, also als den Anteil der im Reaktor durch Spaltung frei werdenden Wärmeleistung, der in Elektrizität umgewandelt wird, {eta} %. Die gesamte Wärmeleistung stammt aus der Umwandlung von Masse im Brennstoff in Energie (E = m·c²). " + CY[2] + " " + SON[2])),
          parts: [
            P("μg/s", "dm", 1, ["Reaktör yakıtında saniyede kaç μg kütle enerjiye dönüşür? (1 μg = 10⁻⁹ kg)", "How many μg of mass in the reactor fuel are converted into energy per second? (1 μg = 10⁻⁹ kg)", "Wie viele μg Masse im Reaktorbrennstoff werden pro Sekunde in Energie umgewandelt? (1 μg = 10⁻⁹ kg)"],
              ["Isıl güç P<sub>ısıl</sub> = P<sub>e</sub>/verim = {Pe}/{=eta/100} ≈ {Pth:0} MW. Δm/Δt = P<sub>ısıl</sub>/c² = {Pth:0}·10⁶ / (9·10¹⁶) ≈ {dm:1}·10⁻⁹ kg/s = {dm:1} μg/s.",
                "Thermal power P<sub>th</sub> = P<sub>e</sub>/efficiency = {Pe}/{=eta/100} ≈ {Pth:0} MW. Δm/Δt = P<sub>th</sub>/c² = {Pth:0}·10⁶ / (9·10¹⁶) ≈ {dm:1}·10⁻⁹ kg/s = {dm:1} μg/s.",
                "Wärmeleistung P<sub>th</sub> = P<sub>e</sub>/Wirkungsgrad = {Pe}/{=eta/100} ≈ {Pth:0} MW. Δm/Δt = P<sub>th</sub>/c² = {Pth:0}·10⁶ / (9·10¹⁶) ≈ {dm:1}·10⁻⁹ kg/s = {dm:1} μg/s."]),
            P("kg", "yil", 2, ["Santral bir yıl boyunca bu güçle kesintisiz çalışırsa, yakıtta toplam kaç kg kütle enerjiye dönüşür?", "If the plant runs at this power without interruption for one year, how many kg of mass in the fuel are converted into energy in total?", "Wie viele kg Masse im Brennstoff werden insgesamt in Energie umgewandelt, wenn das Kraftwerk ein Jahr lang ununterbrochen mit dieser Leistung läuft?"],
              ["Δm = {dm:1}·10⁻⁹ kg/s · 3,15·10⁷ s ≈ {yil:2} kg. (Yakıtın tonlarca kütlesinin yalnızca çok küçük bir kesri enerjiye dönüşür.)",
                "Δm = {dm:1}·10⁻⁹ kg/s · 3.15·10⁷ s ≈ {yil:2} kg. (Only a very small fraction of the tonnes of fuel is converted into energy.)",
                "Δm = {dm:1}·10⁻⁹ kg/s · 3,15·10⁷ s ≈ {yil:2} kg. (Nur ein sehr kleiner Bruchteil der Tonnen an Brennstoff wird in Energie umgewandelt.)"])],
        },
        { // k5: deneysel füzyon reaktörü (tokamak) pulsu — saniyede kütle (μg/s), bir pulsta toplam (mg)
          vars: { P: { values: [200, 300, 400, 500] }, tp: { values: [100, 200, 300, 400] }, dm: "P * pow(10, 6) / (9 * pow(10, 16)) * pow(10, 9)", top: "dm * tp / 1000" },
          figure: figs[5],
          text: X((w) => w("Barışçıl enerji üretimi için geliştirilen deneysel bir füzyon reaktöründe (tokamak), güçlü mıknatıslarla halka biçimli bir kapta tutulan döteryum–trityum plazması bir puls boyunca P = {P} MW füzyon gücü üretiyor; bir puls t = {tp} s sürüyor. Füzyon gücünün tamamı kütlenin enerjiye dönüşmesinden (E = m·c²) gelir. (c = 3·10⁸ m/s) " + SON[0],
            "In an experimental fusion reactor (tokamak) built for peaceful energy production, a deuterium–tritium plasma held by strong magnets in a ring-shaped vessel produces a fusion power of P = {P} MW during a pulse; one pulse lasts t = {tp} s. All of the fusion power comes from mass being converted into energy (E = m·c²). (c = 3·10⁸ m/s) " + SON[1],
            "In einem experimentellen Fusionsreaktor (Tokamak) für die friedliche Energiegewinnung erzeugt ein Deuterium-Tritium-Plasma, das von starken Magneten in einem ringförmigen Gefäß gehalten wird, während eines Pulses die Fusionsleistung P = {P} MW; ein Puls dauert t = {tp} s. Die gesamte Fusionsleistung stammt aus der Umwandlung von Masse in Energie (E = m·c²). (c = 3·10⁸ m/s) " + SON[2])),
          parts: [
            P("μg/s", "dm", 2, ["Plazmada saniyede kaç μg kütle enerjiye dönüşür? (1 μg = 10⁻⁹ kg)", "How many μg of mass in the plasma are converted into energy per second? (1 μg = 10⁻⁹ kg)", "Wie viele μg Masse im Plasma werden pro Sekunde in Energie umgewandelt? (1 μg = 10⁻⁹ kg)"],
              ["Δm/Δt = P/c² = {P}·10⁶ / (9·10¹⁶) ≈ {dm:2}·10⁻⁹ kg/s = {dm:2} μg/s.", "Δm/Δt = P/c² = {P}·10⁶ / (9·10¹⁶) ≈ {dm:2}·10⁻⁹ kg/s = {dm:2} μg/s.", "Δm/Δt = P/c² = {P}·10⁶ / (9·10¹⁶) ≈ {dm:2}·10⁻⁹ kg/s = {dm:2} μg/s."]),
            P("mg", "top", 2, ["Bir puls boyunca toplam kaç mg kütle enerjiye dönüşür? (1 mg = 1000 μg)", "How many mg of mass in total are converted into energy during one pulse? (1 mg = 1000 μg)", "Wie viele mg Masse werden während eines Pulses insgesamt in Energie umgewandelt? (1 mg = 1000 μg)"],
              ["Δm = {dm:2} μg/s · {tp} s ≈ {=dm*tp:0} μg ≈ {top:2} mg.", "Δm = {dm:2} μg/s · {tp} s ≈ {=dm*tp:0} μg ≈ {top:2} mg.", "Δm = {dm:2} μg/s · {tp} s ≈ {=dm*tp:0} μg ≈ {top:2} mg."])],
        },
      ],
    });
  }
})();
