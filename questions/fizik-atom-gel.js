// FİZİK · Atom fiziği ve radyoaktivite — çeşitlendirme şablonları
// Maarif 2026, 12. sınıf Madde ve Doğası (FİZ.12.4.2 fotoelektrik, FİZ.12.4.7 modern atom teorisi);
// yarı ömür programda yok (0, AYT).
//   hidrojenden yayılan fotonla fotoelektrik (çok adımlı, zor), kalan kütle–zaman grafiğinden yarı ömür
//   (şekilli), fotonla ve elektronla uyarma yargıları (yanılgılı, zor), hidrojen geçişlerinde dalga boyu
//   sıralaması (yanılgılı), hayali bir atomun enerji düzeyleri (yazılı, şekilli).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.  h·c = 1240 eV·nm.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "atom", grade: 12, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  // hidrojende yayınım geçişleri (üst → alt), n ≤ 6
  const UP = "pick(i, 2, 3, 4, 5, 6, 3, 4, 5, 6, 4, 5, 6, 5, 6, 6)";
  const LO = "pick(i, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 5)";

  // ---------- 1) Hidrojenden yayılan foton metalden elektron koparıyor (çok adımlı, zor) ----------
  // E_foton = 13,6·(1/b² − 1/a²) ; E_k,maks = E_foton − W.
  add({
    id: "fiz12-atom-hidrojen-foton-fotoelektrik", level: 3,
    vars: {
      i: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
      a: UP, b: LO,
      E: "13.6 * (1 / (b * b) - 1 / (a * a))",
      W: { min: 1.8, max: 6.4, step: 0.1 },
      K: "E - W",
      d1: "E",                                       // bağlanma enerjisini çıkarmamak
      d2: "E + W",                                   // toplamak
      d3: "13.6 * (1 / b - 1 / a) - W",              // kareleri almamak
      d4: "13.6 / (b * b) - W",                      // fotonun enerjisini son düzeyin enerjisi sanmak
    },
    where: ["K >= 0.2", "d3 > 0", "d4 > 0", ...distinct(["K", "d1", "d2", "d3", "d4"], 2)],
    answer: "K", decimals: 2, unit: "eV",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Hidrojen atomunda n. enerji düzeyinin enerjisi E<sub>n</sub> = −13,6 / n² eV'tur. Uyarılmış bir hidrojen atomundaki elektron n = {a} düzeyinden n = {b} düzeyine geçerken bir foton yayımlıyor. Bu foton, bağlanma enerjisi (eşik enerjisi) {W} eV olan bir metal yüzeye düşerek bir elektron koparıyor. Kopan elektronun kinetik enerjisi en fazla kaç eV olur?",
      "In a hydrogen atom the energy of level n is E<sub>n</sub> = −13.6 / n² eV. The electron of an excited hydrogen atom drops from level n = {a} to level n = {b} and emits a photon. This photon falls on a metal surface with a work function of {W} eV and ejects an electron. What is the maximum kinetic energy of the ejected electron, in eV?",
      "Im Wasserstoffatom hat das n-te Energieniveau die Energie E<sub>n</sub> = −13,6 / n² eV. Das Elektron eines angeregten Wasserstoffatoms geht vom Niveau n = {a} in das Niveau n = {b} über und sendet dabei ein Photon aus. Dieses Photon trifft auf eine Metalloberfläche mit der Austrittsarbeit {W} eV und löst ein Elektron heraus. Wie groß ist die kinetische Energie des Elektrons höchstens, in eV?",
    ),
  });

  // ---------- 2) Kalan kütle–zaman grafiğinden yarı ömür (şekilli; programda yok) ----------
  // Grafikte t = j·Ty anında kalan N0/2^j işaretli → Ty ; t2 = k·Ty anında kalan N0/2^k.
  add({
    id: "fiz12-atom-yari-omur-grafik", level: 2,
    vars: {
      N0: { values: [64, 80, 96, 128, 160, 192, 256, 320] },
      Ty: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15] },
      j: { values: [1, 2, 3] },
      k: { values: [2, 3, 4, 5, 6] },
      tj: "j * Ty", Nj: "N0 / 2 ^ j", t2: "k * Ty",
      ans: "N0 / 2 ^ k",
      d1: "N0 - ans",                          // bozunan miktarı kalan sanmak
      d2: "N0 / (2 * k)",                      // her yarı ömürde N0/2 kadar azaldığını sanmak
      d3: "N0 / 2 ^ (k - 1)",
      d4: "N0 / 2 ^ (k + 1)",
    },
    where: ["k != j", exact("ans", 2), exact("d2", 2), ...distinct(["ans", "d1", "d2", "d3", "d4"], 2)],
    answer: "ans", decimals: 2, unit: "g",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Radyoaktif bir örnekte bozunmadan kalan madde kütlesinin zamana göre grafiği şekildeki gibidir. Grafikte t = 0 anındaki kütle ve t = {tj} gün anında kalan kütle işaretlenmiştir. Buna göre t = {t2} gün anında bozunmadan kalan madde kaç gramdır?",
      "The graph shows the mass of undecayed material in a radioactive sample against time. The mass at t = 0 and the mass left at t = {tj} days are marked. How many grams of undecayed material are left at t = {t2} days?",
      "Das Diagramm zeigt die Masse des noch nicht zerfallenen Stoffes einer radioaktiven Probe in Abhängigkeit von der Zeit. Markiert sind die Masse bei t = 0 und die bei t = {tj} Tagen verbliebene Masse. Wie viel Gramm sind bei t = {t2} Tagen noch nicht zerfallen?",
    ),
    figure: (v, f) => {
      const s = f.svg(350, 200);
      const xmax = (Math.max(v.j, 3) + 1.4) * v.Ty;
      const pts = [];
      for (let i = 0; i <= 60; i++) { const t = (xmax * i) / 60; pts.push([t, v.N0 * Math.pow(2, -t / v.Ty)]); }
      s.add(
        f.graph({
          x: 56, y: 26, w: 210, h: 140, xmax, ymax: v.N0 * 1.15,
          xticks: [v.tj], yticks: [v.N0, v.Nj], pts,
          fx: (t) => f.n(t), fy: (y) => f.n(y),
          xLabel: f.t(T("t (gün)", "t (days)", "t (Tage)")), yLabel: f.t(T("m (g)", "m (g)", "m (g)")),
        }),
        f.dot(56 + (v.tj / xmax) * 210, 26 + 140 - (v.Nj / (v.N0 * 1.15)) * 140, 3),
      );
      return s;
    },
  });

  // ---------- 3) Fotonla ve elektronla uyarma yargıları (yanılgılı, zor) ----------
  // Foton ancak enerjisi iki düzey arasındaki farka tam eşitse soğurulur (13,6 eV altı); elektron enerjisinin
  // bir kısmını verebilir (E ≥ 10,2 eV yeter). n düzeyinden en fazla n(n−1)/2 farklı çizgi.
  add({
    id: "fiz12-atom-foton-elektron-uyarma-yargi", level: 3,
    vars: {
      Ef: { values: [10.2, 12.09, 12.75, 13.06, 10.6, 11.4, 11.8, 12.4, 12.9, 13.0] },
      pf: "Ef == 10.2 or Ef == 12.09 or Ef == 12.75 or Ef == 13.06",
      Ee: { values: [9.4, 9.8, 10.6, 11.2, 11.9, 12.3, 12.9, 13.1] },
      a: { values: [3, 4, 5, 6] },
      s3: { values: [0, 1] },
    },
    statements: [
      { text: T("X gazındaki atomlar fotonları soğurarak uyarılır.", "The atoms in gas X absorb the photons and become excited.", "Die Atome im Gas X absorbieren die Photonen und werden angeregt."),
        truth: "pf" },
      { text: T("Y gazındaki atomların bir kısmı elektronlarla çarpışarak uyarılır.", "Some of the atoms in gas Y are excited by collisions with the electrons.", "Ein Teil der Atome im Gas Y wird durch Stöße mit den Elektronen angeregt."),
        truth: "Ee >= 10.2" },
      { text: T("n = {a} düzeyine uyarılmış hidrojen atomları temel hâle dönerken en fazla {if:s3|{=a*(a-1)/2}|{=a-1}} farklı dalga boyunda ışık yayabilir.", "Hydrogen atoms excited to level n = {a} can emit light of at most {if:s3|{=a*(a-1)/2}|{=a-1}} different wavelengths on returning to the ground state.", "Auf das Niveau n = {a} angeregte Wasserstoffatome können bei der Rückkehr in den Grundzustand Licht mit höchstens {if:s3|{=a*(a-1)/2}|{=a-1}} verschiedenen Wellenlängen aussenden."),
        truth: "s3" },
    ],
    // L1: fotonun da elektron gibi enerjisinin bir kısmını verebildiğini ve çizgi sayısını n − 1 sanan öğrenci
    // L2: yalnız çizgi sayısını n − 1 sanan öğrenci
    lures: [["1", "Ee >= 10.2", "1 - s3"], ["pf", "if(not pf and Ee < 10.2 and s3 == 1, 1, Ee >= 10.2)", "1 - s3"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1", "Ee >= 10.2", "1 - s3"], ["pf", "Ee >= 10.2", "1 - s3"]],
    },
    text: T(
      "Hidrojenin enerji düzeyleri E<sub>1</sub> = −13,6 eV, E<sub>2</sub> = −3,4 eV, E<sub>3</sub> = −1,51 eV, E<sub>4</sub> = −0,85 eV, E<sub>5</sub> = −0,54 eV'tur. Temel hâldeki hidrojen atomlarından oluşan X gazına her birinin enerjisi {Ef} eV olan fotonlar, yine temel hâldeki hidrojen atomlarından oluşan Y gazına ise her birinin kinetik enerjisi {Ee} eV olan elektronlar gönderiliyor. Buna göre,",
      "The energy levels of hydrogen are E<sub>1</sub> = −13.6 eV, E<sub>2</sub> = −3.4 eV, E<sub>3</sub> = −1.51 eV, E<sub>4</sub> = −0.85 eV, E<sub>5</sub> = −0.54 eV. Photons of energy {Ef} eV each are sent into gas X, which consists of hydrogen atoms in the ground state; electrons with a kinetic energy of {Ee} eV each are sent into gas Y, which also consists of ground-state hydrogen atoms. Therefore,",
      "Die Energieniveaus des Wasserstoffs sind E<sub>1</sub> = −13,6 eV, E<sub>2</sub> = −3,4 eV, E<sub>3</sub> = −1,51 eV, E<sub>4</sub> = −0,85 eV, E<sub>5</sub> = −0,54 eV. In das Gas X aus Wasserstoffatomen im Grundzustand werden Photonen mit je {Ef} eV geschickt, in das Gas Y, ebenfalls aus Wasserstoffatomen im Grundzustand, Elektronen mit je {Ee} eV kinetischer Energie. Damit gilt:",
    ),
  });

  // ---------- 4) Hidrojen geçişlerinde yayılan ışığın dalga boyu sıralaması (yanılgılı) ----------
  // λ = h·c / ΔE ; ΔE = 13,6·(1/l² − 1/u²).  Yanılgılar: λ'yı enerjiyle doğru orantılı sanmak; atlanan düzey sayısına bakmak.
  const tr = (p) => ({ [p + "u"]: UP.replace("pick(i", "pick(" + p), [p + "l"]: LO.replace("pick(i", "pick(" + p) });
  add({
    id: "fiz12-atom-hidrojen-gecis-dalgaboyu-siralama", level: 2,
    vars: {
      pK: { min: 1, max: 15 }, pL: { min: 1, max: 15 }, pM: { min: 1, max: 15 },
      ...tr("pK"), ...tr("pL"), ...tr("pM"),
      eK: "1 / (pKl * pKl) - 1 / (pKu * pKu)", eL: "1 / (pLl * pLl) - 1 / (pLu * pLu)", eM: "1 / (pMl * pMl) - 1 / (pMu * pMu)",
    },
    where: ["pK != pL and pK != pM and pL != pM"],
    items: { K: "1 / eK", L: "1 / eL", M: "1 / eM" },
    lures: [{ K: "eK", L: "eL", M: "eM" }, { K: "pKu - pKl", L: "pLu - pLl", M: "pMu - pMl" }],
    symbol: "λ",
    text: T(
      "Hidrojen atomlarında elektronların şu geçişleri sırasında fotonlar yayımlanıyor:<br>K: n = {pKu} → n = {pKl}, L: n = {pLu} → n = {pLl}, M: n = {pMu} → n = {pMl}.<br>Bu fotonların dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir? (E<sub>n</sub> = −13,6 / n² eV)",
      "In hydrogen atoms, photons are emitted during the following electron transitions:<br>K: n = {pKu} → n = {pKl}, L: n = {pLu} → n = {pLl}, M: n = {pMu} → n = {pMl}.<br>How are the wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> of these photons related? (E<sub>n</sub> = −13.6 / n² eV)",
      "In Wasserstoffatomen werden bei folgenden Elektronenübergängen Photonen ausgesandt:<br>K: n = {pKu} → n = {pKl}, L: n = {pLu} → n = {pLl}, M: n = {pMu} → n = {pMl}.<br>Wie verhalten sich die Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub> dieser Photonen zueinander? (E<sub>n</sub> = −13,6 / n² eV)",
    ),
  });

  // ---------- 5) Yazılı: hayali bir atomun enerji düzeyleri (MEB yazılı biçimi, şekilli) ----------
  QB.add({
    id: "yazili-atom-enerji-duzeyleri",
    subject: "fizik", topic: "atom", grade: 12, level: 3,
    outcome: "FİZ.12.4.7",
    vars: {
      e4: { values: [0.4, 0.6, 0.8, 1.0] },
      d43: { values: [0.62, 1.24] },
      d32: { values: [1.24, 1.55, 2.0, 2.48, 3.5, 4.0] },
      d21: { values: [3.9, 4.96, 5.2, 6.2] },
      E4: "-e4", E3: "E4 - d43", E2: "E3 - d32", E1: "E2 - d21",
      lam: "1240 / d32",
      bol: "if(lam > 700, 1, if(lam >= 400, 2, 3))",
      // gönderilen elektronların enerjisi: hangi aralıkta olduğuna göre en üst düzey
      z: { values: [1, 2, 3] },
      Ee: "pick(z, round(10 * (d21 + 0.3 * d32)) / 10, round(10 * (d21 + d32 + 0.4 * d43)) / 10, round(10 * (E4 - E1 + 0.2)) / 10)",
      nmax: "if(Ee >= E4 - E1, 4, if(Ee >= E3 - E1, 3, if(Ee >= d21, 2, 1)))",
      pf: { values: [0, 1] },
      Ef: "if(pf, d21, d21 + 0.3)",
    },
    where: ["Ee < -E1"],
    text: T(
      "Hayali bir X atomunun ilk dört enerji düzeyi şekildeki gibidir. Atomlar başlangıçta temel hâldedir (n = 1). Aşağıdaki soruları şekle göre cevaplayınız. (h·c = 1240 eV·nm; görünür ışığın dalga boyu yaklaşık 400 nm ile 700 nm arasındadır.)",
      "The figure shows the first four energy levels of an imaginary atom X. The atoms are initially in the ground state (n = 1). Answer the following questions using the figure. (h·c = 1240 eV·nm; visible light has wavelengths between about 400 nm and 700 nm.)",
      "Die Abbildung zeigt die ersten vier Energieniveaus eines gedachten Atoms X. Die Atome sind anfangs im Grundzustand (n = 1). Beantworte die folgenden Fragen anhand der Abbildung. (h·c = 1240 eV·nm; sichtbares Licht hat Wellenlängen zwischen etwa 400 nm und 700 nm.)",
    ),
    figure: (v, f) => {
      // enerjiyle orantılı çizim; çok yakın düzeyler arasında okunabilirlik için en az 20 px bırakılır
      const s = f.svg(330, 220);
      const top = 34, bot = 196, span = -v.E1;
      const Y = (E) => top + ((-E) / span) * (bot - top);
      const y = { 4: Math.max(Y(v.E4), top + 6) };
      y[3] = Math.max(Y(v.E3), y[4] + 20); y[2] = Math.max(Y(v.E2), y[3] + 20); y[1] = bot;
      const lv = [[1, v.E1], [2, v.E2], [3, v.E3], [4, v.E4]];
      s.add(f.line(70, top - 16, 230, top - 16, "dash"), f.text(236, top - 16, "0 eV", { cls: "mut", a: "start" }));
      for (const [n, E] of lv) s.add(f.line(70, y[n], 230, y[n], "ln thick"), f.text(62, y[n], "n = " + n, { a: "end" }), f.text(236, y[n], f.n(E) + " eV", { a: "start" }));
      s.add(f.arrow(150, y[3] + 2, 150, y[2] - 2, "acc", 8));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "eV", answer: "-E1", decimals: 2,
        text: T("Temel hâldeki bir X atomunu iyonlaştırmak için gereken en küçük enerji kaç eV'tur?", "What is the minimum energy needed to ionise an X atom in the ground state, in eV?", "Welche Energie in eV ist mindestens nötig, um ein X-Atom im Grundzustand zu ionisieren?"),
        solution: T("İyonlaşma: elektron n = 1'den 0 eV düzeyine çıkarılır → 0 − ({E1}) = {=-E1} eV", "Ionisation: the electron is raised from n = 1 to 0 eV → 0 − ({E1}) = {=-E1} eV", "Ionisierung: Das Elektron wird von n = 1 auf 0 eV gehoben → 0 − ({E1}) = {=-E1} eV"),
      },
      {
        kind: "number", points: 2, unit: "eV", answer: "d32", decimals: 2,
        text: T("Şekilde okla gösterilen n = 3 → n = 2 geçişinde yayımlanan fotonun enerjisi kaç eV'tur?", "What is the energy of the photon emitted in the n = 3 → n = 2 transition shown by the arrow, in eV?", "Welche Energie in eV hat das Photon, das beim mit dem Pfeil gezeigten Übergang n = 3 → n = 2 ausgesandt wird?"),
        partial: [{ points: 1, text: T("Foton enerjisinin iki düzeyin enerji farkı olduğunu yazar.", "States that the photon energy is the difference between the two levels.", "Gibt an, dass die Photonenenergie die Differenz der beiden Niveaus ist.") }],
        solution: T("E<sub>foton</sub> = E<sub>3</sub> − E<sub>2</sub> = ({E3}) − ({E2}) = {d32} eV", "E<sub>photon</sub> = E<sub>3</sub> − E<sub>2</sub> = ({E3}) − ({E2}) = {d32} eV", "E<sub>Photon</sub> = E<sub>3</sub> − E<sub>2</sub> = ({E3}) − ({E2}) = {d32} eV"),
      },
      {
        kind: "number", points: 2, unit: "nm", answer: "lam", decimals: 0,
        text: T("Bu fotonun dalga boyu kaç nm'dir?", "What is the wavelength of this photon, in nm?", "Welche Wellenlänge in nm hat dieses Photon?"),
        solution: T("λ = h·c / E = 1240 / {d32} {if:abs(lam - round(lam)) < 0.001|=|≈} {lam:0} nm", "λ = h·c / E = 1240 / {d32} {if:abs(lam - round(lam)) < 0.001|=|≈} {lam:0} nm", "λ = h·c / E = 1240 / {d32} {if:abs(lam - round(lam)) < 0.001|=|≈} {lam:0} nm"),
      },
      {
        kind: "select", points: 1,
        text: T("Bu foton elektromanyetik tayfın hangi bölgesindedir?", "In which region of the electromagnetic spectrum is this photon?", "In welchem Bereich des elektromagnetischen Spektrums liegt dieses Photon?"),
        options: [T("Kızılötesi", "Infrared", "Infrarot"), T("Görünür ışık", "Visible light", "Sichtbares Licht"), T("Morötesi", "Ultraviolet", "Ultraviolett")],
        answer: "bol",
        solution: T("{lam:0} nm {if:bol == 1|700 nm'den büyüktür: kızılötesi.|{if:bol == 2|400–700 nm arasındadır: görünür ışık.|400 nm'den küçüktür: morötesi.}}", "{lam:0} nm is {if:bol == 1|longer than 700 nm: infrared.|{if:bol == 2|between 400 and 700 nm: visible light.|shorter than 400 nm: ultraviolet.}}", "{lam:0} nm ist {if:bol == 1|größer als 700 nm: Infrarot.|{if:bol == 2|zwischen 400 und 700 nm: sichtbares Licht.|kleiner als 400 nm: Ultraviolett.}}"),
      },
      {
        kind: "number", points: 2, unit: "", answer: "nmax", decimals: 0,
        text: T("Temel hâldeki X atomlarına kinetik enerjisi {Ee} eV olan elektronlar gönderilirse atomlar en fazla hangi düzeye (n) uyarılabilir?", "If electrons with a kinetic energy of {Ee} eV are sent into ground-state X atoms, to which level (n) at most can the atoms be excited?", "Werden Elektronen mit {Ee} eV kinetischer Energie auf X-Atome im Grundzustand geschossen: Auf welches Niveau (n) können die Atome höchstens angeregt werden?"),
        partial: [{ points: 1, text: T("Uyarma enerjilerini (E<sub>n</sub> − E<sub>1</sub>) hesaplar.", "Calculates the excitation energies (E<sub>n</sub> − E<sub>1</sub>).", "Berechnet die Anregungsenergien (E<sub>n</sub> − E<sub>1</sub>).") }],
        solution: T(
          "Uyarma enerjileri: n = 2 için {d21} eV, n = 3 için {=E3-E1} eV, n = 4 için {=E4-E1} eV. Elektron enerjisinin bir kısmını verebilir; {Ee} eV ile en fazla n = {nmax} düzeyine çıkılır.",
          "Excitation energies: {d21} eV for n = 2, {=E3-E1} eV for n = 3, {=E4-E1} eV for n = 4. An electron can give up part of its energy; with {Ee} eV the highest level reached is n = {nmax}.",
          "Anregungsenergien: {d21} eV für n = 2, {=E3-E1} eV für n = 3, {=E4-E1} eV für n = 4. Ein Elektron kann einen Teil seiner Energie abgeben; mit {Ee} eV wird höchstens n = {nmax} erreicht.",
        ),
      },
      {
        kind: "text",
        text: T(
          "Temel hâldeki X atomlarına bu kez her birinin enerjisi {Ef} eV olan fotonlar gönderiliyor. Fotonlar atomlar tarafından soğurulur mu? Cevabınızı, elektronla uyarmadan farkını belirterek açıklayınız.",
          "This time photons of {Ef} eV each are sent into ground-state X atoms. Are the photons absorbed by the atoms? Explain your answer and state how this differs from excitation by electrons.",
          "Diesmal werden Photonen mit je {Ef} eV auf X-Atome im Grundzustand geschickt. Werden die Photonen von den Atomen absorbiert? Begründe deine Antwort und nenne den Unterschied zur Anregung durch Elektronen.",
        ),
        model: T(
          "{if:pf|Soğurulur: {Ef} eV, n = 1 ile n = 2 arasındaki farka (E<sub>2</sub> − E<sub>1</sub> = {d21} eV) tam olarak eşittir; atom n = 2 düzeyine uyarılır.|Soğurulmaz: {Ef} eV hiçbir uyarma enerjisine ({d21}, {=E3-E1}, {=E4-E1} eV) eşit değildir ve iyonlaşma enerjisinden ({=-E1} eV) küçüktür.} Foton bölünemez; ya enerjisinin tamamını verir ya da hiç vermez. Bu yüzden enerjisi iki düzey arasındaki farka tam eşit olmalıdır. Elektron ise enerjisinin yalnız gereken kısmını verip kalanıyla yoluna devam edebilir; uyarma enerjisine eşit ya da ondan büyük enerjili elektron atomu uyarabilir.",
          "{if:pf|They are absorbed: {Ef} eV is exactly the difference between n = 1 and n = 2 (E<sub>2</sub> − E<sub>1</sub> = {d21} eV); the atom is excited to n = 2.|They are not absorbed: {Ef} eV equals none of the excitation energies ({d21}, {=E3-E1}, {=E4-E1} eV) and is less than the ionisation energy ({=-E1} eV).} A photon cannot be split; it gives either all of its energy or none. So its energy must match the difference between two levels exactly. An electron, however, can give up only the part that is needed and move on with the rest; an electron with energy equal to or greater than an excitation energy can excite the atom.",
          "{if:pf|Sie werden absorbiert: {Ef} eV ist genau die Differenz zwischen n = 1 und n = 2 (E<sub>2</sub> − E<sub>1</sub> = {d21} eV); das Atom wird auf n = 2 angeregt.|Sie werden nicht absorbiert: {Ef} eV entspricht keiner Anregungsenergie ({d21}, {=E3-E1}, {=E4-E1} eV) und ist kleiner als die Ionisierungsenergie ({=-E1} eV).} Ein Photon ist unteilbar; es gibt seine ganze Energie ab oder gar keine. Seine Energie muss also genau einer Niveaudifferenz entsprechen. Ein Elektron kann dagegen nur den benötigten Teil abgeben und mit dem Rest weiterfliegen; ein Elektron, dessen Energie mindestens eine Anregungsenergie erreicht, kann das Atom anregen.",
        ),
        rubric: [
          { points: 1, text: T("Fotonların {if:pf|soğurulduğunu|soğurulmadığını} doğru gerekçeyle belirtir.", "States correctly, with a reason, that the photons {if:pf|are|are not} absorbed.", "Gibt mit richtiger Begründung an, dass die Photonen {if:pf|absorbiert|nicht absorbiert} werden.") },
          { points: 1, text: T("Fotonun enerjisinin tamamını verdiğini ya da hiç vermediğini açıklar.", "Explains that a photon gives either all of its energy or none.", "Erklärt, dass ein Photon seine ganze Energie oder gar keine abgibt.") },
          { points: 1, text: T("Elektronun enerjisinin bir kısmını verebildiğini belirtir.", "States that an electron can give up part of its energy.", "Gibt an, dass ein Elektron einen Teil seiner Energie abgeben kann.") },
        ],
      },
    ],
  });

  QB.solve({
    "fiz12-atom-hidrojen-foton-fotoelektrik": {
      tr: [
        "Yayımlanan fotonun enerjisi iki düzeyin enerji farkıdır: E = E<sub>{a}</sub> − E<sub>{b}</sub> = 13,6 · (1/{b}² − 1/{a}²) = {E:2} eV.",
        "Fotoelektrik olayda E = W + E<sub>k,maks</sub> → E<sub>k,maks</sub> = {E:2} − {W} = {K:2} eV.",
        "{E:2} eV > {W} eV olduğundan elektron kopar. (Sık hatalar: bağlanma enerjisini çıkarmamak; fotonun enerjisini yalnız son düzeyin enerjisi sanmak; kareleri almamak.)",
      ],
      en: [
        "The photon energy is the energy difference of the two levels: E = E<sub>{a}</sub> − E<sub>{b}</sub> = 13.6 · (1/{b}² − 1/{a}²) = {E:2} eV.",
        "Photoelectric effect: E = W + E<sub>k,max</sub> → E<sub>k,max</sub> = {E:2} − {W} = {K:2} eV.",
        "Since {E:2} eV > {W} eV an electron is ejected. (Common mistakes: not subtracting the work function; taking the photon energy as the energy of the final level only; not squaring n.)",
      ],
      de: [
        "Die Photonenenergie ist die Energiedifferenz der beiden Niveaus: E = E<sub>{a}</sub> − E<sub>{b}</sub> = 13,6 · (1/{b}² − 1/{a}²) = {E:2} eV.",
        "Photoeffekt: E = W + E<sub>k,max</sub> → E<sub>k,max</sub> = {E:2} − {W} = {K:2} eV.",
        "Wegen {E:2} eV > {W} eV wird ein Elektron herausgelöst. (Häufige Fehler: die Austrittsarbeit nicht abziehen; die Photonenenergie für die Energie des Endniveaus halten; n nicht quadrieren.)",
      ],
    },
    "fiz12-atom-yari-omur-grafik": {
      tr: [
        "Grafikten: başlangıçta {N0} g, t = {tj} gün anında {Nj} g kalmıştır. {N0} / {Nj} = {=2^j} = 2^{j} olduğundan bu sürede {j} yarı ömür geçmiştir.",
        "Yarı ömür: T<sub>1/2</sub> = {tj} / {j} = {Ty} gün. t = {t2} gün = {k} yarı ömür.",
        "Kalan madde: {N0} / 2^{k} = {N0} / {=2^k} = {ans:2} g. (Sık hatalar: bozunan miktarı ({=N0-ans:2} g) kalan sanmak; işaretli anı yarı ömür sanmak.)",
      ],
      en: [
        "From the graph: {N0} g at the start and {Nj} g left at t = {tj} days. Since {N0} / {Nj} = {=2^j} = 2^{j}, {j} half-lives have passed in this time.",
        "Half-life: T<sub>1/2</sub> = {tj} / {j} = {Ty} days. t = {t2} days = {k} half-lives.",
        "Mass left: {N0} / 2^{k} = {N0} / {=2^k} = {ans:2} g. (Common mistakes: taking the decayed mass ({=N0-ans:2} g) as the mass left; taking the marked time as the half-life.)",
      ],
      de: [
        "Aus dem Diagramm: anfangs {N0} g, bei t = {tj} Tagen noch {Nj} g. Wegen {N0} / {Nj} = {=2^j} = 2^{j} sind in dieser Zeit {j} Halbwertszeiten vergangen.",
        "Halbwertszeit: T<sub>1/2</sub> = {tj} / {j} = {Ty} Tage. t = {t2} Tage = {k} Halbwertszeiten.",
        "Verbleibende Masse: {N0} / 2^{k} = {N0} / {=2^k} = {ans:2} g. (Häufige Fehler: die zerfallene Masse ({=N0-ans:2} g) für den Rest halten; den markierten Zeitpunkt für die Halbwertszeit halten.)",
      ],
    },
    "fiz12-atom-foton-elektron-uyarma-yargi": {
      tr: [
        "Uyarma enerjileri: n = 2 için 10,2 eV, n = 3 için 12,09 eV, n = 4 için 12,75 eV, n = 5 için 13,06 eV.",
        "I. Foton enerjisini bölemez; ancak enerjisi bir uyarma enerjisine tam eşitse soğurulur. {Ef} eV {if:pf|bir uyarma enerjisine eşittir → I doğru.|hiçbirine eşit değildir (ve 13,6 eV'tan küçüktür) → I yanlış.}",
        "II. Elektron enerjisinin bir kısmını verebilir; enerjisi en az 10,2 eV ise atomu uyarabilir. {Ee} eV {if:Ee >= 10.2|≥ 10,2 eV → II doğru.|< 10,2 eV → II yanlış.}",
        "III. n = {a} düzeyinden temel hâle dönüşte en fazla n·(n − 1)/2 = {=a*(a-1)/2} farklı dalga boyu çıkar (her düzey çifti bir çizgi) → III {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Excitation energies: 10.2 eV for n = 2, 12.09 eV for n = 3, 12.75 eV for n = 4, 13.06 eV for n = 5.",
        "I. A photon cannot split its energy; it is absorbed only if its energy equals an excitation energy exactly. {Ef} eV {if:pf|equals an excitation energy → I is true.|equals none of them (and is below 13.6 eV) → I is false.}",
        "II. An electron can give up part of its energy; with at least 10.2 eV it can excite the atom. {Ee} eV {if:Ee >= 10.2|≥ 10.2 eV → II is true.|< 10.2 eV → II is false.}",
        "III. Returning from n = {a} to the ground state gives at most n·(n − 1)/2 = {=a*(a-1)/2} different wavelengths (one line per pair of levels) → III is {if:s3|true|false}.",
      ],
      de: [
        "Anregungsenergien: 10,2 eV für n = 2, 12,09 eV für n = 3, 12,75 eV für n = 4, 13,06 eV für n = 5.",
        "I. Ein Photon kann seine Energie nicht aufteilen; es wird nur absorbiert, wenn seine Energie genau einer Anregungsenergie entspricht. {Ef} eV {if:pf|entspricht einer Anregungsenergie → I ist richtig.|entspricht keiner (und liegt unter 13,6 eV) → I ist falsch.}",
        "II. Ein Elektron kann einen Teil seiner Energie abgeben; mit mindestens 10,2 eV kann es das Atom anregen. {Ee} eV {if:Ee >= 10.2|≥ 10,2 eV → II ist richtig.|< 10,2 eV → II ist falsch.}",
        "III. Bei der Rückkehr von n = {a} in den Grundzustand entstehen höchstens n·(n − 1)/2 = {=a*(a-1)/2} verschiedene Wellenlängen (eine Linie je Niveaupaar) → III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz12-atom-hidrojen-gecis-dalgaboyu-siralama": {
      tr: [
        "Fotonun enerjisi düzeylerin enerji farkıdır: ΔE = 13,6 · (1/n<sub>alt</sub>² − 1/n<sub>üst</sub>²). Dalga boyu enerjiyle ters orantılıdır: λ = h·c / ΔE.",
        "K: ΔE = 13,6 · {eK:4} = {=13.6*eK:2} eV, L: ΔE = 13,6 · {eL:4} = {=13.6*eL:2} eV, M: ΔE = 13,6 · {eM:4} = {=13.6*eM:2} eV.",
        "Enerjisi en küçük olan fotonun dalga boyu en büyüktür; sıralama enerjilerin tersidir. (Sık yanılgılar: dalga boyunu enerjiyle doğru orantılı sanmak; atlanan düzey sayısı arttıkça dalga boyunun arttığını sanmak.)",
      ],
      en: [
        "The photon energy is the energy difference of the levels: ΔE = 13.6 · (1/n<sub>low</sub>² − 1/n<sub>up</sub>²). The wavelength is inversely proportional to the energy: λ = h·c / ΔE.",
        "K: ΔE = 13.6 · {eK:4} = {=13.6*eK:2} eV, L: ΔE = 13.6 · {eL:4} = {=13.6*eL:2} eV, M: ΔE = 13.6 · {eM:4} = {=13.6*eM:2} eV.",
        "The photon with the smallest energy has the longest wavelength; the order is the reverse of the energies. (Common misconceptions: thinking the wavelength grows with the energy; thinking that jumping over more levels gives a longer wavelength.)",
      ],
      de: [
        "Die Photonenenergie ist die Energiedifferenz der Niveaus: ΔE = 13,6 · (1/n<sub>unten</sub>² − 1/n<sub>oben</sub>²). Die Wellenlänge ist umgekehrt proportional zur Energie: λ = h·c / ΔE.",
        "K: ΔE = 13,6 · {eK:4} = {=13.6*eK:2} eV, L: ΔE = 13,6 · {eL:4} = {=13.6*eL:2} eV, M: ΔE = 13,6 · {eM:4} = {=13.6*eM:2} eV.",
        "Das Photon mit der kleinsten Energie hat die größte Wellenlänge; die Reihenfolge ist umgekehrt wie bei den Energien. (Häufige Irrtümer: Wellenlänge wachse mit der Energie; je mehr Niveaus übersprungen werden, desto größer die Wellenlänge.)",
      ],
    },
  });
})();
