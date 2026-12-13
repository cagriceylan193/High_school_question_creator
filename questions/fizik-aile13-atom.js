// FİZİK · atom ve çekirdek (12. sınıf) — yeni açık uçlu kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile13-atom.js) yeniden hesaplar.
// Sabitler (metinde verilir): hidrojenimsi düzey enerjisi E_n = −13,6·Z²/n² eV, h·c = 1240 eV·nm, 1 u = 931,5 MeV/c², 1 MeV = 1,6·10⁻¹³ J.
(function () {
  "use strict";

  // ---------- fiz12-atom-hidrojen-bohr-acik: hidrojen benzeri atomlarda düzey geçişleri (beş düzenek) ----------
  { // aile atom-hidrojen-bohr
    const { X, FC, L3 } = QB.ORTAK;
    const nmo = (f, k) => "n = " + k;
    // şematik düzey diyagramı (düzeyler ölçekli DEĞİL; eşit aralıklı): n = 1..nTop, ok ni → nf
    const dizi = (f, nTop, ni, nf, zeyil, w) => {
      const duz = []; for (let k = 1; k <= nTop; k++) duz.push([-(nTop + 1 - k), nmo(f, k)]);
      return f.enerjiDuzeyleri({ x: 70, y: 18, w: w || 150, h: 150, duzeyler: duz, Emin: -nTop - 0.4, Emax: -0.4, gecisler: [[ni - 1, nf - 1, ""]], etDik: true, birim: "" , fmt: () => "" }) +
        f.text(150, 186, FC(f, zeyil + " (düzeyler ölçekli değil)", zeyil + " (levels not to scale)", zeyil + " (Niveaus nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 });
    };
    const figs = {
      1: (v, f) => { const s = f.svg(340, 200); s.add(dizi(f, v.ni + 1, v.ni, v.nf, "H")); return s; },
      2: (v, f) => { const s = f.svg(340, 200); s.add(dizi(f, v.ni + 1, v.ni, v.nf, "He⁺")); return s; },
      3: (v, f) => { const s = f.svg(340, 200); s.add(dizi(f, v.nf + 1, v.ni, v.nf, "H")); return s; },
      4: (v, f) => { // elektron çarpışması: Bohr atom modeli + gelen elektron
        const s = f.svg(340, 192);
        s.add(f.atomModeli(210, 90, { n: 4, cekirdek: "+", elektron: [[1, 40]], et: "" }),
          f.text(210, 184, FC(f, "temel hâlde H atomu", "H atom in the ground state", "H-Atom im Grundzustand"), { halo: true, cls: "mut" }),
          f.circle(30, 90, 7), f.text(30, 90, "−", { size: 10 }), f.arrow(42, 90, 110, 90, "acc", 8), f.text(14, 62, "e⁻: K = " + f.n(v.K) + " eV", { halo: true, a: "start" }));
        return s;
      },
      5: (v, f) => { // tayf çizgisi (görünür bölge çubuğu), λ işaretli
        const s = f.svg(340, 150), x0 = 30, x1 = 310, X2 = (l) => x0 + ((l - 380) / 400) * (x1 - x0);
        s.add(f.rect(x0, 60, x1 - x0, 24, "obj"), f.line(X2(v.lamR), 52, X2(v.lamR), 92, "ln thick"), f.text(X2(v.lamR), 38, "λ = " + f.n(v.lamR) + " nm", { halo: true }));
        for (const l of [400, 500, 600, 700]) s.add(f.line(X2(l), 84, X2(l), 92, "thin"), f.text(X2(l), 104, f.n(l), { cls: "mut", size: 11 }));
        s.add(f.text(170, 128, FC(f, "H atomu emisyon tayfında bir çizgi (nm)", "a line in the emission spectrum of H (nm)", "eine Linie im Emissionsspektrum von H (nm)"), { halo: true, cls: "mut" }));
        return s;
      },
    };
    const base = { Ei: "-13.6 * Z * Z / (ni * ni)", dE: "abs(13.6 * Z * Z * (1 / (nf * nf) - 1 / (ni * ni)))", lam: "1240 / dE", bol: "if(lam > 700, 1, if(lam >= 400, 2, 3))" };
    QB.add({
      id: "fiz12-atom-hidrojen-bohr-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-hidrojen-bohr", outcome: "FİZ.12.4.7",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "eV", answer: "Ei", decimals: 2,
          text: L3("Geçişin başladığı n = {ni} düzeyinin enerjisi kaç eV'tur? (E<sub>n</sub> = −13,6·Z²/n² eV)", "What is the energy of the level n = {ni} from which the transition starts, in eV? (E<sub>n</sub> = −13.6·Z²/n² eV)", "Welche Energie in eV hat das Niveau n = {ni}, von dem der Übergang ausgeht? (E<sub>n</sub> = −13,6·Z²/n² eV)"),
          partial: [{ points: 1, text: L3("Düzey enerjisi formülünü doğru yazar (Z² ve 1/n²).", "Writes the level-energy formula correctly (Z² and 1/n²).", "Schreibt die Niveauformel richtig (Z² und 1/n²).") }],
          solution: L3("E = −13,6·Z² / n² = −13,6 · {=Z*Z}/{=ni*ni} = {Ei:2} eV.", "E = −13.6·Z² / n² = −13.6 · {=Z*Z}/{=ni*ni} = {Ei:2} eV.", "E = −13,6·Z² / n² = −13,6 · {=Z*Z}/{=ni*ni} = {Ei:2} eV.") },
        { kind: "number", points: 2, unit: "eV", answer: "dE", decimals: 2,
          text: L3("Bu geçişte atomun yaydığı ya da soğurduğu fotonun enerjisi kaç eV'tur? (n = {ni} ile n = {nf} arası)", "What is the energy of the photon emitted or absorbed in this transition, in eV? (between n = {ni} and n = {nf})", "Welche Energie in eV hat das bei diesem Übergang ausgesendete oder absorbierte Photon? (zwischen n = {ni} und n = {nf})"),
          partial: [{ points: 1, text: L3("Foton enerjisinin iki düzeyin enerji farkı olduğunu yazar.", "States that the photon energy is the difference between the two levels.", "Gibt an, dass die Photonenenergie die Differenz der beiden Niveaus ist.") }],
          solution: L3("E<sub>foton</sub> = |E<sub>{nf}</sub> − E<sub>{ni}</sub>| = 13,6·Z²·|1/{=nf*nf} − 1/{=ni*ni}| = {dE:2} eV.", "E<sub>photon</sub> = |E<sub>{nf}</sub> − E<sub>{ni}</sub>| = 13.6·Z²·|1/{=nf*nf} − 1/{=ni*ni}| = {dE:2} eV.", "E<sub>Photon</sub> = |E<sub>{nf}</sub> − E<sub>{ni}</sub>| = 13,6·Z²·|1/{=nf*nf} − 1/{=ni*ni}| = {dE:2} eV.") },
        { kind: "number", points: 2, unit: "nm", answer: "lam", decimals: 0,
          text: L3("Bu fotonun dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)", "What is the wavelength of this photon, in nm? (h·c = 1240 eV·nm)", "Welche Wellenlänge in nm hat dieses Photon? (h·c = 1240 eV·nm)"),
          solution: L3("λ = h·c / E = 1240 / {dE:2} ≈ {lam:0} nm.", "λ = h·c / E = 1240 / {dE:2} ≈ {lam:0} nm.", "λ = h·c / E = 1240 / {dE:2} ≈ {lam:0} nm.") },
        { kind: "select", points: 1,
          text: L3("Bu foton elektromanyetik tayfın hangi bölgesindedir?", "In which region of the electromagnetic spectrum is this photon?", "In welchem Bereich des elektromagnetischen Spektrums liegt dieses Photon?"),
          options: [L3("Kızılötesi (700 nm'den büyük)", "Infrared (longer than 700 nm)", "Infrarot (größer als 700 nm)"), L3("Görünür ışık (400–700 nm)", "Visible light (400–700 nm)", "Sichtbares Licht (400–700 nm)"), L3("Morötesi (400 nm'den küçük)", "Ultraviolet (shorter than 400 nm)", "Ultraviolett (kleiner als 400 nm)")], answer: "bol",
          solution: L3("{lam:0} nm {if:bol == 1|700 nm'den büyüktür: kızılötesi.|{if:bol == 2|400–700 nm arasındadır: görünür ışık.|400 nm'den küçüktür: morötesi.}}", "{lam:0} nm {if:bol == 1|is longer than 700 nm: infrared.|{if:bol == 2|is between 400 and 700 nm: visible light.|is shorter than 400 nm: ultraviolet.}}", "{lam:0} nm {if:bol == 1|ist größer als 700 nm: Infrarot.|{if:bol == 2|liegt zwischen 400 und 700 nm: sichtbares Licht.|ist kleiner als 400 nm: Ultraviolett.}}") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Hidrojen atomu yalnızca görünür ışık yayar.” diyor. Bohr modelini ve bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “A hydrogen atom emits only visible light.” Evaluate this claim using the Bohr model and your results.", "Ein Schüler sagt: „Ein Wasserstoffatom sendet nur sichtbares Licht aus.“ Beurteile diese Aussage mit dem Bohrschen Modell und deinen Ergebnissen."),
          model: L3("Katılmam. Yayılan fotonun enerjisi, geçişin iki düzeyi arasındaki farka bağlıdır; bu yüzden farklı geçişler farklı bölgelerde ışık verir. Alt düzey n = 1 olan geçişler (Lyman) morötesinde, n = 2 olanlar (Balmer) büyük ölçüde görünürde, n = 3 ve üstü olanlar (Paschen ve ötesi) kızılötesindedir. Bu soruda bulduğumuz λ ≈ {lam:0} nm değeri, bu geçişin {if:bol == 1|kızılötesi|{if:bol == 2|görünür|morötesi}} bölgede kaldığını gösterir; görünür ışık yalnızca bir seri (Balmer) içindir.", "I disagree. The energy of the emitted photon depends on the difference between the two levels of the transition, so different transitions give light in different regions. Transitions ending on n = 1 (Lyman) are in the ultraviolet, those on n = 2 (Balmer) mostly visible, and those on n = 3 and above (Paschen and beyond) infrared. The value λ ≈ {lam:0} nm found here puts this transition in the {if:bol == 1|infrared|{if:bol == 2|visible|ultraviolet}} region; visible light belongs only to one series (Balmer).", "Ich stimme nicht zu. Die Energie des ausgesendeten Photons hängt von der Differenz der beiden Niveaus des Übergangs ab, also liefern verschiedene Übergänge Licht in verschiedenen Bereichen. Übergänge auf n = 1 (Lyman) liegen im Ultravioletten, solche auf n = 2 (Balmer) überwiegend im Sichtbaren, solche auf n = 3 und höher (Paschen und weiter) im Infraroten. Der hier gefundene Wert λ ≈ {lam:0} nm ordnet diesen Übergang dem {if:bol == 1|infraroten|{if:bol == 2|sichtbaren|ultravioletten}} Bereich zu; sichtbares Licht gehört nur zu einer Serie (Balmer)."),
          rubric: [{ points: 1, text: L3("Foton enerjisinin düzey farkına bağlı olduğunu ve farklı geçişlerin farklı bölgelerde ışık verdiğini belirtir.", "States that the photon energy depends on the level difference and that different transitions give different regions.", "Gibt an, dass die Photonenenergie von der Niveaudifferenz abhängt und verschiedene Übergänge verschiedene Bereiche liefern.") }, { points: 1, text: L3("Seri örneği (Lyman, Balmer, Paschen) ya da bu sorudaki sonucu kullanarak gerekçelendirir.", "Justifies it with the series example (Lyman, Balmer, Paschen) or the result of this question.", "Begründet es mit dem Serienbeispiel (Lyman, Balmer, Paschen) oder dem Ergebnis dieser Aufgabe.") }] },
      ],
      scenarios: [
        { // k1: hidrojen, Balmer serisine inen geçişler (yayınma)
          vars: { Z: "1", ni: { values: [3, 4, 5, 6] }, nf: "2", ...base }, figure: figs[1],
          text: X((w) => w("Uyarılmış bir hidrojen atomunda elektron n = {ni} düzeyinden n = {nf} düzeyine inerek foton yayıyor. Aşağıdaki soruları cevaplayınız (Z = 1).",
            "In an excited hydrogen atom the electron drops from the level n = {ni} to n = {nf} and emits a photon. Answer the questions below (Z = 1).",
            "In einem angeregten Wasserstoffatom fällt das Elektron vom Niveau n = {ni} auf n = {nf} und sendet ein Photon aus. Beantworte die folgenden Fragen (Z = 1).")),
        },
        { // k2: He⁺ (Z = 2) hidrojenimsi iyon
          vars: { Z: "2", ni: { values: [3, 4, 5] }, nf: { values: [2, 3] }, ...base }, where: ["ni > nf"], figure: figs[2],
          text: X((w) => w("Bir kez iyonlaşmış helyum (He⁺; Z = 2) tek elektronlu, hidrojene benzer bir sistemdir. Elektron n = {ni} düzeyinden n = {nf} düzeyine inerek foton yayıyor. Aşağıdaki soruları cevaplayınız.",
            "Singly ionised helium (He⁺; Z = 2) is a one-electron, hydrogen-like system. Its electron drops from the level n = {ni} to n = {nf} and emits a photon. Answer the questions below.",
            "Einfach ionisiertes Helium (He⁺; Z = 2) ist ein wasserstoffähnliches Ein-Elektron-System. Sein Elektron fällt vom Niveau n = {ni} auf n = {nf} und sendet ein Photon aus. Beantworte die folgenden Fragen.")),
        },
        { // k3: soğurma (H, alt düzeyden üst düzeye)
          vars: { Z: "1", ni: { values: [1, 2] }, nf: { values: [3, 4, 5, 6] }, ...base }, where: ["nf > ni"], figure: figs[3],
          text: X((w) => w("n = {ni} düzeyindeki bir hidrojen atomu, uygun enerjili bir fotonu soğurarak n = {nf} düzeyine uyarılıyor. Aşağıdaki soruları cevaplayınız (Z = 1; ilk düzey n = {ni}).",
            "A hydrogen atom in the level n = {ni} absorbs a photon of suitable energy and is excited to n = {nf}. Answer the questions below (Z = 1; the starting level is n = {ni}).",
            "Ein Wasserstoffatom im Niveau n = {ni} absorbiert ein Photon passender Energie und wird auf n = {nf} angeregt. Beantworte die folgenden Fragen (Z = 1; das Anfangsniveau ist n = {ni}).")),
        },
        { // k4: elektron çarpışması (temel hâlden uyarma)
          vars: { K: { values: [10.5, 12.4, 12.9, 13.1, 13.3] }, Z: "1", ni: "1",
            nmax: "if(K >= 13.6 * (1 - 1 / 36), 6, if(K >= 13.6 * (1 - 1 / 25), 5, if(K >= 13.6 * (1 - 1 / 16), 4, if(K >= 13.6 * (1 - 1 / 9), 3, 2))))",
            nl: "nmax * (nmax - 1) / 2", nf: "nmax - 1", ...base, Ei: "-13.6", dE: "13.6 * (1 / (nf * nf) - 1 / (nmax * nmax))", lam: "1240 / dE" },
          figure: figs[4],
          text: X((w) => w("Temel hâldeki hidrojen atomlarından oluşan seyrek bir gaza, kinetik enerjisi K = {K} eV olan elektronlar gönderiliyor. Elektron atoma enerjisinin bir kısmını verip atomu uyarabilir (verilebilecek enerji, atomun alabileceği kesikli değerlerden biridir). Uyarılan atomlar daha alt düzeylere inerek foton yayar. Aşağıdaki soruları cevaplayınız.",
            "Electrons of kinetic energy K = {K} eV are sent into a dilute gas of hydrogen atoms in the ground state. An electron can give part of its energy to an atom and excite it (the energy that can be given is one of the atom's discrete values). The excited atoms drop to lower levels and emit photons. Answer the questions below.",
            "Elektronen mit der kinetischen Energie K = {K} eV werden in ein verdünntes Gas aus Wasserstoffatomen im Grundzustand geschossen. Ein Elektron kann einen Teil seiner Energie an ein Atom abgeben und es anregen (die abgebbare Energie ist einer der diskreten Werte des Atoms). Die angeregten Atome fallen auf tiefere Niveaus und senden Photonen aus. Beantworte die folgenden Fragen.")),
          parts: [{ unit: "", answer: "nmax", decimals: 0, text: L3("Atomlar en çok hangi düzeye (n) uyarılabilir?", "To which level (n) at most can the atoms be excited?", "Auf welches Niveau (n) können die Atome höchstens angeregt werden?"),
              partial: [{ points: 1, text: L3("Uyarma enerjilerini (E<sub>n</sub> − E₁) hesaplar.", "Calculates the excitation energies (E<sub>n</sub> − E₁).", "Berechnet die Anregungsenergien (E<sub>n</sub> − E₁).") }],
              solution: L3("Uyarma enerjileri: n = 2 için 10,20 eV, n = 3 için 12,09 eV, n = 4 için 12,75 eV, n = 5 için 13,06 eV, n = 6 için 13,22 eV. K = {K} eV bu değerlerden küçük ya da eşit olan en büyüğüne yeter: n = {nmax}.", "Excitation energies: 10.20 eV for n = 2, 12.09 eV for n = 3, 12.75 eV for n = 4, 13.06 eV for n = 5, 13.22 eV for n = 6. K = {K} eV is enough for the largest of these that does not exceed it: n = {nmax}.", "Anregungsenergien: 10,20 eV für n = 2, 12,09 eV für n = 3, 12,75 eV für n = 4, 13,06 eV für n = 5, 13,22 eV für n = 6. K = {K} eV reicht für den größten dieser Werte, der K nicht überschreitet: n = {nmax}.") },
            { unit: "", answer: "nl", decimals: 0, text: L3("Bu atomlar geri dönerken en çok kaç farklı dalga boyunda ışık yayabilir?", "At most how many different wavelengths of light can these atoms emit as they return?", "Wie viele verschiedene Wellenlängen können diese Atome beim Zurückfallen höchstens aussenden?"),
              partial: [{ points: 1, text: L3("Her düzey çiftinin ayrı bir çizgi verdiğini belirtir.", "States that every pair of levels gives a separate line.", "Gibt an, dass jedes Niveaupaar eine eigene Linie liefert.") }],
              solution: L3("n = {nmax} düzeyinden alta inişte olası geçişler n(n − 1)/2 = {nmax}·{=nmax-1}/2 = {nl:0} tanedir.", "From level n = {nmax} the possible transitions number n(n − 1)/2 = {nmax}·{=nmax-1}/2 = {nl:0}.", "Vom Niveau n = {nmax} aus gibt es n(n − 1)/2 = {nmax}·{=nmax-1}/2 = {nl:0} mögliche Übergänge.") },
            { unit: "nm", answer: "lam", decimals: 0, text: L3("Yayılan ışığın en uzun dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)", "What is the longest wavelength of the emitted light, in nm? (h·c = 1240 eV·nm)", "Wie groß ist die größte Wellenlänge des ausgesendeten Lichts, in nm? (h·c = 1240 eV·nm)"),
              partial: [{ points: 1, text: L3("En uzun dalga boyunun en küçük enerjili (ardışık düzeyler arası) geçişe ait olduğunu belirtir.", "States that the longest wavelength belongs to the lowest-energy (adjacent-level) transition.", "Gibt an, dass die größte Wellenlänge zum Übergang mit der kleinsten Energie (benachbarte Niveaus) gehört.") }],
              solution: L3("En küçük enerjili geçiş n = {nmax} → {nf}: E = 13,6·|1/{=nf*nf} − 1/{=nmax*nmax}| = {dE:3} eV; λ = 1240 / {dE:3} ≈ {lam:0} nm.", "The lowest-energy transition is n = {nmax} → {nf}: E = 13.6·|1/{=nf*nf} − 1/{=nmax*nmax}| = {dE:3} eV; λ = 1240 / {dE:3} ≈ {lam:0} nm.", "Der Übergang mit der kleinsten Energie ist n = {nmax} → {nf}: E = 13,6·|1/{=nf*nf} − 1/{=nmax*nmax}| = {dE:3} eV; λ = 1240 / {dE:3} ≈ {lam:0} nm.") },
            { text: L3("Yayılan en uzun dalga boylu çizgi elektromanyetik tayfın hangi bölgesindedir?", "In which region of the electromagnetic spectrum is the longest-wavelength line?", "In welchem Bereich des elektromagnetischen Spektrums liegt die Linie mit der größten Wellenlänge?") }, {}],
        },
        { // k5: ters soru: Balmer çizgisinin λ'sından başlangıç düzeyi
          vars: { Z: "1", ni: { values: [3, 4, 5, 6] }, nf: "2", lamR: "round(1240 / (13.6 * (1 / 4 - 1 / (ni * ni))))", ...base, dE: "1240 / lamR", lam: "lamR" }, figure: figs[5],
          text: X((w) => w("Bir yıldızın tayfında, hidrojen atomunun n = 2 düzeyine inen bir geçişine ait görünür bir çizgi, λ = {lamR} nm dalga boyunda ölçülüyor. Geçişin hangi düzeyden başladığını bulmak için aşağıdaki soruları cevaplayınız (h·c = 1240 eV·nm; Z = 1; son düzey n = 2).",
            "In the spectrum of a star a visible line belonging to a transition of the hydrogen atom down to the level n = 2 is measured at wavelength λ = {lamR} nm. Answer the questions below to find the level the transition started from (h·c = 1240 eV·nm; Z = 1; final level n = 2).",
            "Im Spektrum eines Sterns wird eine sichtbare Linie, die zu einem Übergang des Wasserstoffatoms auf das Niveau n = 2 gehört, bei der Wellenlänge λ = {lamR} nm gemessen. Beantworte die folgenden Fragen, um das Anfangsniveau zu finden (h·c = 1240 eV·nm; Z = 1; Endniveau n = 2).")),
          parts: [{ unit: "eV", answer: "dE", decimals: 2, text: L3("Çizgiye ait fotonun enerjisi kaç eV'tur?", "What is the energy of the photon of this line, in eV?", "Welche Energie in eV hat das Photon dieser Linie?"),
              solution: L3("E = h·c / λ = 1240 / {lamR} = {dE:2} eV.", "E = h·c / λ = 1240 / {lamR} = {dE:2} eV.", "E = h·c / λ = 1240 / {lamR} = {dE:2} eV.") },
            { unit: "", answer: "ni", decimals: 0, text: L3("Geçiş hangi düzeyden başlamıştır? (n)", "From which level (n) did the transition start?", "Von welchem Niveau (n) ging der Übergang aus?"),
              partial: [{ points: 1, text: L3("E = 13,6·(1/2² − 1/n²) bağıntısını yazar.", "Writes E = 13.6·(1/2² − 1/n²).", "Schreibt E = 13,6·(1/2² − 1/n²).") }],
              solution: L3("E = 13,6·(1/4 − 1/n²) → 1/n² = 1/4 − {dE:2}/13,6 = {=0.25-dE/13.6:4} → n ≈ {ni:0}.", "E = 13.6·(1/4 − 1/n²) → 1/n² = 1/4 − {dE:2}/13.6 = {=0.25-dE/13.6:4} → n ≈ {ni:0}.", "E = 13,6·(1/4 − 1/n²) → 1/n² = 1/4 − {dE:2}/13,6 = {=0.25-dE/13.6:4} → n ≈ {ni:0}.") },
            { unit: "eV", answer: "Ei", decimals: 2, text: L3("Elektronun geçişe başladığı düzeyin enerjisi kaç eV'tur?", "What is the energy of the level from which the electron started, in eV?", "Welche Energie in eV hat das Niveau, von dem das Elektron ausging?"),
              solution: L3("E<sub>n</sub> = −13,6 / n² = −13,6 / {=ni*ni} = {Ei:2} eV.", "E<sub>n</sub> = −13.6 / n² = −13.6 / {=ni*ni} = {Ei:2} eV.", "E<sub>n</sub> = −13,6 / n² = −13,6 / {=ni*ni} = {Ei:2} eV.") }, {}, {}],
        },
      ],
    });
  }

  // ---------- fiz12-atom-yari-omur-acik: radyoaktif bozunma ve yarı ömür (beş düzenek) ----------
  { // aile atom-yari-omur
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    // bozunma eğrisi: x ekseni yarı ömür biriminde (T, 2T, …), y ekseni oransal; ek: ikinci eğri (k3)
    const egri = (f, o) => f.graph({ x: o.x, y: o.y, w: o.w, h: o.h, xmax: 4, ymax: 1, xticks: [1, 2, 3, 4], yticks: [0.5, 0.25], pts: Array.from({ length: 33 }, (_, i) => [i / 8, Math.pow(2, -i / 8)]), fx: (t) => (t === 1 ? "T" : t + "T"), fy: (v) => (v === 0.5 ? "½" : "¼"), xLabel: o.xl, yLabel: o.yl });
    const figs = {
      1: (v, f) => { // tıbbi: kurşun kapta I-131 kapsülü
        const s = f.svg(340, 170);
        s.add(f.rect(14, 60, 70, 60, "obj", 6), f.circle(49, 90, 22), f.text(49, 90, "I-131", { size: 10, cls: "b" }), f.text(49, 136, "A₀ = " + f.n(v.N0) + " MBq", { halo: true }), egri(f, { x: 140, y: 26, w: 140, h: 100, xl: "t", yl: "A" }));
        return s;
      },
      2: (v, f) => { // fosil kütük: yıllık halkalar
        const s = f.svg(340, 170);
        s.add(f.circle(66, 80, 44), f.circle(66, 80, 33, "thin"), f.circle(66, 80, 22, "thin"), f.circle(66, 80, 11, "thin"), f.text(66, 140, FC(f, "fosil kütük", "fossil log", "Fossiler Stamm"), { halo: true }), f.text(66, 156, FC(f, "C-14 oranı = canlıdakinin 1/" + f.n(v.r), "C-14 ratio = 1/" + f.n(v.r) + " of the living value", "C-14-Anteil = 1/" + f.n(v.r) + " des Wertes lebender Bäume"), { halo: true, cls: "mut", size: 11 }), egri(f, { x: 170, y: 26, w: 130, h: 100, xl: "t", yl: "N" }));
        return s;
      },
      3: (v, f) => { // iki örnek: Co-60 ve Cs-137 (aynı A₀)
        const s = f.svg(340, 170);
        s.add(f.rect(10, 40, 84, 40, "obj", 4), f.text(52, 60, "T₁ = " + f.n(v.T) + FC(f, " y", " y", " J"), { size: 11, cls: "b" }), f.rect(10, 96, 84, 40, "obj", 4), f.text(52, 116, "T₂ = " + f.n(v.T2) + FC(f, " y", " y", " J"), { size: 11, cls: "b" }),
          f.text(52, 156, "A₀ = " + f.n(v.N0) + " MBq", { halo: true }), egri(f, { x: 140, y: 26, w: 140, h: 100, xl: "t", yl: "A" }));
        return s;
      },
      4: (v, f) => { // ölçüm tablosu (Tc-99m)
        const s = f.svg(340, 170);
        s.add(f.table(40, 30, [100, 120], 28, [[FC(f, "t (saat)", "t (h)", "t (h)"), "A (MBq)"], ["0", f.n(v.N0)], [f.n(v.t1), f.n(v.N1)]]), f.text(170, 140, FC(f, "radyoizotop örneğinin ölçümleri", "measurements of a radioisotope sample", "Messungen einer Radioisotop-Probe"), { halo: true, cls: "mut" }));
        return s;
      },
      5: (v, f) => { // kaya örneği: ana ve ürün çekirdek oranı çubuğu
        const s = f.svg(340, 170), w = 280, p = w / (1 + v.r);
        s.add(f.poly([[20, 40], [60, 28], [300, 28], [320, 44], [310, 120], [30, 124]]), f.rect(30, 70, p, 26, "obj"), f.rect(30 + p, 70, w - p, 26, "ghost"), f.text(30 + p / 2, 62, "U-238", { size: 10, cls: "b", halo: true }), f.text(30 + p + (w - p) / 2, 83, "Pb-206", { size: 10, cls: "b" }),
          f.text(170, 146, FC(f, "ana : ürün çekirdek sayısı = 1 : " + f.n(v.r), "parent : daughter nuclei = 1 : " + f.n(v.r), "Mutter- : Tochterkerne = 1 : " + f.n(v.r)), { halo: true }));
        return s;
      },
    };
    const base = { rem: "N0 / pow(2, nn)", dec: "(1 - 1 / pow(2, nn)) * 100", tk: "kk * T", tt: "nn * T", pc: "100 / pow(2, nn)" };
    QB.add({
      id: "fiz12-atom-yari-omur-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-yari-omur",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "", answer: "rem", decimals: 2,
          text: L3("{nn} yarı ömür geçtikten sonra kalan miktar (aktivite ya da çekirdek sayısı), başlangıçtaki {N0} birimden kaç birime düşer?", "How many units remain after {nn} half-lives, from the initial {N0} units (activity or number of nuclei)?", "Auf wie viele Einheiten sinkt die verbleibende Menge (Aktivität oder Kernzahl) nach {nn} Halbwertszeiten von anfangs {N0} Einheiten?"),
          partial: [{ points: 1, text: L3("Geçen sürenin kaç yarı ömür olduğunu (t/T) bulur.", "Finds how many half-lives have passed (t/T).", "Bestimmt, wie viele Halbwertszeiten vergangen sind (t/T).") }],
          solution: L3("t/T = {t} / {T} = {nn} yarı ömür; kalan = N₀ / 2^{nn} = {N0} / {=pow(2,nn):0} = {rem:2}.", "t/T = {t} / {T} = {nn} half-lives; remaining = N₀ / 2^{nn} = {N0} / {=pow(2,nn):0} = {rem:2}.", "t/T = {t} / {T} = {nn} Halbwertszeiten; verbleibend = N₀ / 2^{nn} = {N0} / {=pow(2,nn):0} = {rem:2}.") },
        { kind: "number", points: 2, unit: "%", answer: "dec", decimals: 2,
          text: L3("Bu sürede başlangıçtaki çekirdeklerin yüzde kaçı bozunmuştur?", "What percentage of the initial nuclei has decayed in this time?", "Wie viel Prozent der anfänglichen Kerne sind in dieser Zeit zerfallen?"),
          solution: L3("Kalan oran = 1 / 2^{nn} = %{pc:2}; bozunan = %100 − %{pc:2} = %{dec:2}.", "Remaining fraction = 1 / 2^{nn} = {pc:2}%; decayed = 100% − {pc:2}% = {dec:2}%.", "Verbleibender Anteil = 1 / 2^{nn} = {pc:2} %; zerfallen = 100 % − {pc:2} % = {dec:2} %.") },
        { kind: "number", points: 2, unit: "", answer: "tk", decimals: 1,
          text: L3("Miktar başlangıç değerinin 1/{=pow(2,kk):0} oranına inene kadar kaç yarı ömür geçer? ({T} birim süre = 1 yarı ömür)", "After how many half-lives has the amount fallen to a fraction 1/{=pow(2,kk):0} of its initial value? (1 half-life = {T} time units)", "Nach wie vielen Halbwertszeiten ist die Menge auf den Anteil 1/{=pow(2,kk):0} ihres Anfangswerts gesunken? (1 Halbwertszeit = {T} Zeiteinheiten)"),
          partial: [{ points: 1, text: L3("1/2^k oranı için k yarı ömür gerektiğini yazar.", "Writes that a fraction 1/2^k needs k half-lives.", "Schreibt, dass ein Anteil 1/2^k genau k Halbwertszeiten braucht.") }],
          solution: L3("1/{=pow(2,kk):0} = 1/2^{kk} → {kk} yarı ömür gerekir; bu süre {kk} · {T} = {tk:1} zaman birimidir.", "1/{=pow(2,kk):0} = 1/2^{kk} → {kk} half-lives are needed; that is {kk} · {T} = {tk:1} time units.", "1/{=pow(2,kk):0} = 1/2^{kk} → {kk} Halbwertszeiten sind nötig; das sind {kk} · {T} = {tk:1} Zeiteinheiten.") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Bir yarı ömürde çekirdeklerin yarısı bozunuyorsa iki yarı ömür sonunda hepsi bozunmuş olur.” diyor. Bu örnek için bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “If half of the nuclei decay in one half-life, then all of them have decayed after two half-lives.” Evaluate this claim using the results for this example.", "Ein Schüler sagt: „Wenn in einer Halbwertszeit die Hälfte der Kerne zerfällt, sind nach zwei Halbwertszeiten alle zerfallen.“ Beurteile diese Aussage mit den Ergebnissen für dieses Beispiel."),
          model: L3("Katılmam. Yarı ömür, o anda kalan çekirdeklerin yarısının bozunacağı süredir: ilk T'de %50, ikinci T'de kalan %50'nin yarısı (%25) daha bozunur; 2T sonra çekirdeklerin %25'i hâlâ bozunmamıştır. Bozunma üstel olduğu için miktar hiçbir zaman tam sıfır olmaz. Bu örnekte {nn} yarı ömür sonra kalan oran %{pc:2} değerindedir ({rem:2} birim), yani hâlâ bozunmamış çekirdek vardır.", "I disagree. The half-life is the time in which half of the nuclei present at that moment decay: 50% in the first T, then half of the remaining 50% (25%) in the second T; after 2T, 25% of the nuclei have still not decayed. Since decay is exponential the amount never reaches exactly zero. In this example after {nn} half-lives the remaining fraction is {pc:2}% ({rem:2} units), so undecayed nuclei are still present.", "Ich stimme nicht zu. Die Halbwertszeit ist die Zeit, in der die Hälfte der zu diesem Zeitpunkt vorhandenen Kerne zerfällt: 50 % in der ersten T, dann die Hälfte der restlichen 50 % (25 %) in der zweiten T; nach 2T sind noch 25 % der Kerne nicht zerfallen. Da der Zerfall exponentiell ist, wird die Menge nie genau null. In diesem Beispiel beträgt der verbleibende Anteil nach {nn} Halbwertszeiten {pc:2} % ({rem:2} Einheiten); es sind also noch nicht zerfallene Kerne vorhanden."),
          rubric: [{ points: 1, text: L3("Yarı ömrün “kalanın yarısı” olduğunu (2T sonra %25 kalır) belirtir.", "States that the half-life halves what remains (25% left after 2T).", "Gibt an, dass die Halbwertszeit den Rest halbiert (nach 2T bleiben 25 %).") }, { points: 1, text: L3("Bozunmanın üstel olduğunu ve miktarın sıfıra tam ulaşmadığını ya da örnekteki sayıyı kullanır.", "Notes that decay is exponential and never reaches zero exactly, or uses the number from the example.", "Merkt an, dass der Zerfall exponentiell ist und nie genau null erreicht, oder nutzt die Zahl aus dem Beispiel.") }] },
      ],
      scenarios: [
        { // k1: tıp, I-131 (gün)
          vars: { N0: { values: [320, 480, 640, 800] }, T: "8", nn: { values: [1, 2, 3, 4] }, t: "nn * T", kk: { values: [4, 5, 6] }, ...base },
          where: [ex("rem", 2), ex("tk", 1)], figure: figs[1],
          text: X((w) => w("Bir hastaya tedavi için, yarı ömrü T = {T} gün olan iyot-131 (¹³¹I) içeren bir kapsül veriliyor; kapsülün ilk aktivitesi {N0} MBq'dir. (Bu soruda “miktar” aktivite olarak düşünülecektir; aktivite çekirdek sayısıyla orantılıdır.) Aşağıdaki soruları cevaplayınız.",
            "A patient is given a capsule containing iodine-131 (¹³¹I) with a half-life of T = {T} days; the initial activity of the capsule is {N0} MBq. (In this question the “amount” means the activity, which is proportional to the number of nuclei.) Answer the questions below.",
            "Ein Patient erhält zur Behandlung eine Kapsel mit Iod-131 (¹³¹I) mit der Halbwertszeit T = {T} Tage; die Anfangsaktivität der Kapsel beträgt {N0} MBq. (In dieser Aufgabe bedeutet „Menge“ die Aktivität, die proportional zur Kernzahl ist.) Beantworte die folgenden Fragen.")),
          parts: [{ text: L3("{t} gün sonra kapsülün aktivitesi başlangıçtaki {N0} MBq'den kaç MBq'ye düşer?", "To how many MBq has the activity of the capsule fallen after {t} days, from the initial {N0} MBq?", "Auf wie viele MBq ist die Aktivität der Kapsel nach {t} Tagen von anfangs {N0} MBq gesunken?"), unit: "MBq" }, {}, { unit: "gün", text: L3("Aktivite başlangıç değerinin 1/{=pow(2,kk):0} oranına inene kadar toplam kaç gün geçer?", "After how many days in total has the activity fallen to 1/{=pow(2,kk):0} of its initial value?", "Nach wie vielen Tagen insgesamt ist die Aktivität auf 1/{=pow(2,kk):0} des Anfangswerts gesunken?") }, {}],
        },
        { // k2: C-14 yaş tayini (ters: kalan oran verilmiş)
          vars: { N0: "100", T: "5730", r: { values: [2, 4, 8, 16] }, nn: "log(r) / log(2)", t: "nn * T", kk: { values: [4, 5, 6] }, ...base, rem: "100 / r", pc: "100 / r" },
          where: [ex("nn", 6), ex("tk", 1)], figure: figs[2],
          text: X((w) => w("Bir arkeolog, kazıda bulunan fosil bir ağaç kütüğünde karbon-14 (¹⁴C) oranını ölçüyor: oran, canlı bir ağaçtakinin 1/{r} katıdır. Karbon-14'ün yarı ömrü T = {T} yıldır; kütük kesildiğinden beri yeni ¹⁴C almamıştır. Aşağıdaki soruları cevaplayınız.",
            "An archaeologist measures the carbon-14 (¹⁴C) fraction in a fossil log found at a dig: the fraction is 1/{r} of that in a living tree. The half-life of carbon-14 is T = {T} years; since being cut the log has taken up no new ¹⁴C. Answer the questions below.",
            "Ein Archäologe misst den Kohlenstoff-14-Anteil (¹⁴C) in einem bei einer Grabung gefundenen fossilen Baumstamm: Der Anteil beträgt 1/{r} desjenigen in einem lebenden Baum. Die Halbwertszeit von Kohlenstoff-14 beträgt T = {T} Jahre; seit dem Fällen hat der Stamm kein neues ¹⁴C aufgenommen. Beantworte die folgenden Fragen.")),
          parts: [{ unit: "", answer: "nn", decimals: 0, text: L3("Kütüğün kesilmesinden bu yana kaç yarı ömür geçmiştir?", "How many half-lives have passed since the log was cut?", "Wie viele Halbwertszeiten sind seit dem Fällen des Stamms vergangen?"),
              partial: [{ points: 1, text: L3("Kalan oranın 1/2^n olduğunu yazar.", "Writes that the remaining fraction is 1/2^n.", "Schreibt, dass der verbleibende Anteil 1/2^n beträgt.") }],
              solution: L3("1/{r} = 1/2^n → 2^n = {r} → n = {nn:0} yarı ömür.", "1/{r} = 1/2^n → 2^n = {r} → n = {nn:0} half-lives.", "1/{r} = 1/2^n → 2^n = {r} → n = {nn:0} Halbwertszeiten.") },
            { unit: "yıl", answer: "tt", decimals: 0, text: L3("Kütüğün yaşı (kesildiğinden bu yana geçen süre) kaç yıldır?", "How old is the log (time since it was cut), in years?", "Wie alt ist der Stamm (Zeit seit dem Fällen), in Jahren?"),
              solution: L3("t = n·T = {nn:0} · {T} = {tt:0} yıl.", "t = n·T = {nn:0} · {T} = {tt:0} years.", "t = n·T = {nn:0} · {T} = {tt:0} Jahre.") },
            { unit: "yıl", text: L3("Kütükteki ¹⁴C oranı canlıdakinin 1/{=pow(2,kk):0} oranına inecek olsaydı, kütüğün yaşı kaç yıl olurdu?", "If the ¹⁴C fraction in the log had fallen to 1/{=pow(2,kk):0} of the living value, how old would the log be, in years?", "Wie alt wäre der Stamm, wenn der ¹⁴C-Anteil auf 1/{=pow(2,kk):0} des Wertes lebender Bäume gesunken wäre, in Jahren?"), decimals: 0,
              solution: L3("1/{=pow(2,kk):0} = 1/2^{kk} → {kk} yarı ömür: {kk} · {T} = {tk:0} yıl.", "1/{=pow(2,kk):0} = 1/2^{kk} → {kk} half-lives: {kk} · {T} = {tk:0} years.", "1/{=pow(2,kk):0} = 1/2^{kk} → {kk} Halbwertszeiten: {kk} · {T} = {tk:0} Jahre.") }, {}],
        },
        { // k3: iki örnek (Co-60, Cs-137), aynı ilk aktivite; hangisinin yarı ömrü kısa olduğu değişir
          vars: { sw: { values: [0, 1] }, N0: { values: [3200, 6400, 12800] }, T: "if(sw == 0, 5, 30)", T2: "if(sw == 0, 30, 5)", t: { values: [30, 60, 90] }, nn: "t / T", n2: "t / T2", kk: { values: [3, 4] }, ...base, rem: "N0 / pow(2, nn)", rem2: "N0 / pow(2, n2)", gr: "if(rem > rem2, 1, 2)" },
          where: [ex("rem", 2), ex("rem2", 2)], figure: figs[3],
          text: X((w) => w("İki radyoaktif kaynağın ilk aktiviteleri aynıdır ve {N0} MBq'dir: birincisinin yarı ömrü T₁ = {T} yıl ({if:sw == 0|kobalt-60; yaklaşık değer|sezyum-137}), ikincisinin yarı ömrü T₂ = {T2} yıl ({if:sw == 0|sezyum-137|kobalt-60; yaklaşık değer}). Aşağıdaki soruları cevaplayınız.",
            "Two radioactive sources have the same initial activity of {N0} MBq: the first has half-life T₁ = {T} years ({if:sw == 0|cobalt-60; approximate value|caesium-137}), the second T₂ = {T2} years ({if:sw == 0|caesium-137|cobalt-60; approximate value}). Answer the questions below.",
            "Zwei radioaktive Quellen haben dieselbe Anfangsaktivität von {N0} MBq: Die erste hat die Halbwertszeit T₁ = {T} Jahre ({if:sw == 0|Cobalt-60; Näherungswert|Cäsium-137}), die zweite T₂ = {T2} Jahre ({if:sw == 0|Cäsium-137|Cobalt-60; Näherungswert}). Beantworte die folgenden Fragen.")),
          parts: [{ unit: "MBq", text: L3("{t} yıl sonra birinci kaynağın aktivitesi kaç MBq olur?", "What is the activity of the first source after {t} years, in MBq?", "Wie groß ist die Aktivität der ersten Quelle nach {t} Jahren, in MBq?"),
              solution: L3("t/T₁ = {t} / {T} = {nn} yarı ömür; A = {N0} / 2^{nn} = {rem:2} MBq.", "t/T₁ = {t} / {T} = {nn} half-lives; A = {N0} / 2^{nn} = {rem:2} MBq.", "t/T₁ = {t} / {T} = {nn} Halbwertszeiten; A = {N0} / 2^{nn} = {rem:2} MBq.") },
            { unit: "MBq", answer: "rem2", decimals: 2, text: L3("Aynı sürede ikinci kaynağın aktivitesi kaç MBq olur?", "What is the activity of the second source in the same time, in MBq?", "Wie groß ist die Aktivität der zweiten Quelle in derselben Zeit, in MBq?"),
              solution: L3("t/T₂ = {t} / {T2} = {n2} yarı ömür; A = {N0} / 2^{n2} = {rem2:2} MBq.", "t/T₂ = {t} / {T2} = {n2} half-lives; A = {N0} / 2^{n2} = {rem2:2} MBq.", "t/T₂ = {t} / {T2} = {n2} Halbwertszeiten; A = {N0} / 2^{n2} = {rem2:2} MBq.") },
            { kind: "select", points: 2, unit: "", answer: "gr", decimals: 0, text: L3("Bu sürenin sonunda hangi kaynağın aktivitesi daha büyüktür?", "Which source has the larger activity at the end of this time?", "Welche Quelle hat am Ende dieser Zeit die größere Aktivität?"),
              options: [L3("Birinci kaynak (T₁)", "The first source (T₁)", "Die erste Quelle (T₁)"), L3("İkinci kaynak (T₂)", "The second source (T₂)", "Die zweite Quelle (T₂)")], partial: undefined,
              solution: L3("Yarı ömrü uzun olan daha yavaş bozunur: {rem:2} MBq ile {rem2:2} MBq karşılaştırılır; {if:gr == 1|birinci|ikinci} kaynağın aktivitesi daha büyüktür.", "The longer half-life decays more slowly: {rem:2} MBq is compared with {rem2:2} MBq; the activity of the {if:gr == 1|first|second} source is larger.", "Die längere Halbwertszeit zerfällt langsamer: {rem:2} MBq wird mit {rem2:2} MBq verglichen; die Aktivität der {if:gr == 1|ersten|zweiten} Quelle ist größer.") }, {}],
        },
        { // k4: ölçümlerden yarı ömrü bulma (Tc-99m)
          vars: { N0: { values: [480, 640, 800, 960] }, T: { values: [2, 3, 4, 6, 12] }, nn: { values: [1, 2, 3] }, t1: "nn * T", N1: "N0 / pow(2, nn)", n3: { values: [4, 5] }, t2: "n3 * T", kk: { values: [4, 5, 6] }, ...base, rem: "N0 / pow(2, n3)", tk: "kk * T" },
          where: [ex("rem", 2), ex("N1", 2)], figure: figs[4],
          text: X((w) => w("Bir hastanede, tıbbi görüntülemede kullanılan bir radyoizotop örneğinin aktivitesi ölçülüyor: ilk ölçümde {N0} MBq, {t1} saat sonra {N1} MBq bulunuyor. Örneğin yarı ömrünü bu iki ölçümden siz bulacaksınız. Aşağıdaki soruları cevaplayınız.",
            "In a hospital the activity of a sample of a radioisotope used in medical imaging is measured: {N0} MBq in the first measurement and {N1} MBq after {t1} hours. You will find the half-life of the sample from these two measurements. Answer the questions below.",
            "In einem Krankenhaus wird die Aktivität einer Probe eines in der medizinischen Bildgebung verwendeten Radioisotops gemessen: {N0} MBq bei der ersten Messung und {N1} MBq nach {t1} Stunden. Die Halbwertszeit der Probe bestimmst du aus diesen beiden Messungen. Beantworte die folgenden Fragen.")),
          parts: [{ unit: "saat", answer: "T", decimals: 1, text: L3("Örneğin yarı ömrü kaç saattir?", "What is the half-life of the sample, in hours?", "Wie groß ist die Halbwertszeit der Probe, in Stunden?"),
              partial: [{ points: 1, text: L3("Aktivitenin kaç kat azaldığından geçen yarı ömür sayısını bulur.", "Finds the number of half-lives from the factor by which the activity fell.", "Bestimmt die Zahl der Halbwertszeiten aus dem Faktor, um den die Aktivität sank.") }],
              solution: L3("{N0} / {N1} = {=pow(2,nn):0} = 2^{nn} → {t1} saatte {nn} yarı ömür geçmiş: T = {t1} / {nn} = {T:1} saat.", "{N0} / {N1} = {=pow(2,nn):0} = 2^{nn} → {nn} half-lives passed in {t1} hours: T = {t1} / {nn} = {T:1} hours.", "{N0} / {N1} = {=pow(2,nn):0} = 2^{nn} → in {t1} Stunden vergingen {nn} Halbwertszeiten: T = {t1} / {nn} = {T:1} Stunden.") },
            { unit: "MBq", answer: "rem", decimals: 2, text: L3("İlk ölçümden {t2} saat sonra örneğin aktivitesi kaç MBq olur?", "What is the activity of the sample {t2} hours after the first measurement, in MBq?", "Wie groß ist die Aktivität der Probe {t2} Stunden nach der ersten Messung, in MBq?"),
              solution: L3("{t2} / {T:1} = {n3} yarı ömür; A = {N0} / 2^{n3} = {rem:2} MBq.", "{t2} / {T:1} = {n3} half-lives; A = {N0} / 2^{n3} = {rem:2} MBq.", "{t2} / {T:1} = {n3} Halbwertszeiten; A = {N0} / 2^{n3} = {rem:2} MBq.") },
            { unit: "saat", answer: "tk", decimals: 1, text: L3("Aktivite ilk ölçümdeki değerin 1/{=pow(2,kk):0} oranına inene kadar toplam kaç saat geçer?", "After how many hours in total has the activity fallen to 1/{=pow(2,kk):0} of the first measurement?", "Nach wie vielen Stunden insgesamt ist die Aktivität auf 1/{=pow(2,kk):0} der ersten Messung gesunken?"),
              solution: L3("{kk} yarı ömür gerekir: {kk} · {T:1} = {tk:1} saat.", "{kk} half-lives are needed: {kk} · {T:1} = {tk:1} hours.", "{kk} Halbwertszeiten sind nötig: {kk} · {T:1} = {tk:1} Stunden.") }, {}],
        },
        { // k5: jeolojik yaş tayini (U-238 → Pb-206)
          vars: { N0: "100", T: "4.5", r: { values: [1, 3, 7, 15] }, nn: "log(r + 1) / log(2)", t: "nn * T", kk: { values: [3, 4, 5] }, ...base, rem: "100 / (r + 1)", pc: "100 / (r + 1)", dec: "100 - 100 / (r + 1)" },
          where: [ex("nn", 6), ex("tk", 1)], figure: figs[5],
          text: X((w) => w("Bir kaya örneğinde, başlangıçta yalnızca uranyum-238 içeren kristallerde ana çekirdek (²³⁸U) sayısının ürün çekirdek (²⁰⁶Pb) sayısına oranı 1 : {r} bulunuyor. Uranyum-238'in yarı ömrü T = {T} milyar yıldır; ürün çekirdeklerin hepsi bozunmadan kalan ²³⁸U'dan gelmiştir. Aşağıdaki soruları cevaplayınız.",
            "In a rock sample, in crystals that initially contained only uranium-238, the ratio of parent nuclei (²³⁸U) to daughter nuclei (²⁰⁶Pb) is found to be 1 : {r}. The half-life of uranium-238 is T = {T} billion years; all the daughter nuclei came from decayed ²³⁸U. Answer the questions below.",
            "In einer Gesteinsprobe wird in Kristallen, die anfangs nur Uran-238 enthielten, das Verhältnis von Mutterkernen (²³⁸U) zu Tochterkernen (²⁰⁶Pb) zu 1 : {r} bestimmt. Die Halbwertszeit von Uran-238 beträgt T = {T} Milliarden Jahre; alle Tochterkerne stammen aus zerfallenem ²³⁸U. Beantworte die folgenden Fragen.")),
          parts: [{ unit: "", answer: "nn", decimals: 0, text: L3("Kristal oluştuğundan bu yana kaç yarı ömür geçmiştir?", "How many half-lives have passed since the crystal formed?", "Wie viele Halbwertszeiten sind seit der Bildung des Kristalls vergangen?"),
              partial: [{ points: 1, text: L3("Ana çekirdek payını 1/(1 + {r}) olarak bulur.", "Finds the share of parent nuclei as 1/(1 + {r}).", "Bestimmt den Anteil der Mutterkerne als 1/(1 + {r}).") }],
              solution: L3("Toplam çekirdek: 1 + {r}; kalan ana çekirdek oranı = 1/{=r+1:0} = 1/2^n → 2^n = {=r+1:0} → n = {nn:0} yarı ömür.", "Total nuclei: 1 + {r}; fraction of parent nuclei left = 1/{=r+1:0} = 1/2^n → 2^n = {=r+1:0} → n = {nn:0} half-lives.", "Kerne insgesamt: 1 + {r}; verbleibender Anteil der Mutterkerne = 1/{=r+1:0} = 1/2^n → 2^n = {=r+1:0} → n = {nn:0} Halbwertszeiten.") },
            { unit: "milyar yıl", answer: "tt", decimals: 1, text: L3("Kayanın (kristalin) yaşı kaç milyar yıldır?", "How old is the rock (crystal), in billions of years?", "Wie alt ist das Gestein (der Kristall), in Milliarden Jahren?"),
              solution: L3("t = n·T = {nn:0} · {T} = {tt:1} milyar yıl.", "t = n·T = {nn:0} · {T} = {tt:1} billion years.", "t = n·T = {nn:0} · {T} = {tt:1} Milliarden Jahre.") },
            { unit: "milyar yıl", text: L3("Ana çekirdek payı başlangıçtaki değerin 1/{=pow(2,kk):0} oranına inecek olsaydı, kristalin yaşı kaç milyar yıl olurdu?", "If the share of parent nuclei had fallen to 1/{=pow(2,kk):0} of the initial amount, how old would the crystal be, in billions of years?", "Wie alt wäre der Kristall, wenn der Anteil der Mutterkerne auf 1/{=pow(2,kk):0} der Anfangsmenge gesunken wäre, in Milliarden Jahren?"),
              solution: L3("{kk} yarı ömür: {kk} · {T} = {tk:1} milyar yıl.", "{kk} half-lives: {kk} · {T} = {tk:1} billion years.", "{kk} Halbwertszeiten: {kk} · {T} = {tk:1} Milliarden Jahre.") }, {}],
        },
      ],
    });
  }

  // ---------- fiz12-atom-fisyon-fuzyon-acik: kütle kusuru ve çekirdek enerjisi (beş düzenek) ----------
  { // aile atom-nukleer-enerji
    const { X, FC, L3 } = QB.ORTAK;
    const mu = (f, m) => f.n(m) + " u";
    // şema: öncesi → sonrası kutuları (kütleler u cinsinden)
    const sema = (f, ol, so, et) => {
      const s = f.svg(340, 150); const bw = 138;
      s.add(f.rect(6, 40, bw, 60, "obj", 6), f.rect(196, 40, bw, 60, "obj", 6), f.arrow(148, 70, 190, 70, "ln", 8), f.text(6 + bw / 2, 24, FC(f, "başlangıç", "before", "vorher"), { halo: true, cls: "mut" }), f.text(196 + bw / 2, 24, FC(f, "son", "after", "nachher"), { halo: true, cls: "mut" }));
      ol.forEach((q, i) => s.add(f.text(6 + bw / 2, 56 + i * 16, q, { size: 10.5 })));
      so.forEach((q, i) => s.add(f.text(196 + bw / 2, 56 + i * 16, q, { size: 10.5 })));
      if (et) s.add(f.text(170, 128, et, { halo: true, cls: "mut" }));
      return s;
    };
    const figs = {
      1: (v, f) => sema(f, v.sw === 0 ? ["²H: " + mu(f, v.m1), "³H: " + mu(f, v.m2)] : ["²H: " + mu(f, v.m1), "²H: " + mu(f, v.m1)], v.sw === 0 ? ["⁴He: " + mu(f, v.m3), "n: " + mu(f, v.m4)] : ["³He: " + mu(f, v.m3), "n: " + mu(f, v.m4)], FC(f, "füzyon", "fusion", "Fusion")),
      2: (v, f) => sema(f, ["n: " + mu(f, v.m4), "²³⁵U: " + mu(f, v.m1)], v.sw === 0 ? ["¹⁴¹Ba: " + mu(f, v.m2), "⁹²Kr: " + mu(f, v.m3), "3 n: " + mu(f, 3 * v.m4)] : ["¹⁴⁰Xe: " + mu(f, v.m2), "⁹⁴Sr: " + mu(f, v.m3), "2 n: " + mu(f, 2 * v.m4)], FC(f, "fisyon", "fission", "Spaltung")),
      3: (v, f) => sema(f, ["4 × ¹H: " + mu(f, v.m1)], ["⁴He: " + mu(f, v.m3)], FC(f, "Güneş'te toplam tepkime (atomik kütleler)", "net reaction in the Sun (atomic masses)", "Netto-Reaktion in der Sonne (Atommassen)")),
      4: (v, f) => sema(f, [v.Zp + " H: " + mu(f, v.m1), v.Nn + " n: " + mu(f, v.m2)], [FC(f, "atom: ", "atom: ", "Atom: ") + mu(f, v.m3)], FC(f, "bağlanma (atomik kütleler)", "binding (atomic masses)", "Bindung (Atommassen)")),
      5: (v, f) => sema(f, [FC(f, "ana: ", "parent: ", "Mutter: ") + mu(f, v.m1)], [FC(f, "yavru: ", "daughter: ", "Tochter: ") + mu(f, v.m2), "α (⁴He): " + mu(f, v.m3)], FC(f, "alfa bozunumu", "alpha decay", "Alphazerfall")),
    };
    const base = { dm: "mb - ma", E: "dm * 931.5", EJ: "E * 1.6", pc: "100 * dm / mb" };
    // P3 (taban): 1 g toplam başlangıç maddesi tepkimeye girerse enerji (× 10¹⁰ J): (1e-3 kg / (mb·1,66e-27 kg)) · E_J → birim ×10¹⁰ J
    const basE = "mf * 10000 / (mb * 1.66) * E * 0.0016";
    QB.add({
      id: "fiz12-atom-fisyon-fuzyon-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-nukleer-enerji", outcome: "FİZ.12.4.8",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "u", answer: "dm", decimals: 4,
          text: L3("Tepkimede kütle kusuru (başlangıç ile son kütlelerin farkı) kaç u'dur?", "What is the mass defect in the reaction (initial minus final mass), in u?", "Wie groß ist der Massendefekt in der Reaktion (Anfangs- minus Endmasse), in u?"),
          partial: [{ points: 1, text: L3("Başlangıçtaki ve sondaki toplam kütleleri ayrı ayrı toplar.", "Adds up the initial and the final masses separately.", "Addiert Anfangs- und Endmassen getrennt.") }],
          solution: L3("Başlangıç: {mb:4} u; son: {ma:4} u. Δm = {mb:4} − {ma:4} = {dm:4} u.", "Initial: {mb:4} u; final: {ma:4} u. Δm = {mb:4} − {ma:4} = {dm:4} u.", "Anfang: {mb:4} u; Ende: {ma:4} u. Δm = {mb:4} − {ma:4} = {dm:4} u.") },
        { kind: "number", points: 2, unit: "MeV", answer: "E", decimals: 1,
          text: L3("Bir tepkimede açığa çıkan enerji kaç MeV'dir? (1 u = 931,5 MeV)", "How much energy is released in one reaction, in MeV? (1 u = 931.5 MeV)", "Wie viel Energie wird in einer Reaktion frei, in MeV? (1 u = 931,5 MeV)"),
          partial: [{ points: 1, text: L3("E = Δm·c² bağıntısını (1 u ↔ 931,5 MeV) kullanır.", "Uses E = Δm·c² (1 u ↔ 931.5 MeV).", "Verwendet E = Δm·c² (1 u ↔ 931,5 MeV).") }],
          solution: L3("E = Δm · 931,5 = {dm:4} · 931,5 ≈ {E:1} MeV.", "E = Δm · 931.5 = {dm:4} · 931.5 ≈ {E:1} MeV.", "E = Δm · 931,5 = {dm:4} · 931,5 ≈ {E:1} MeV.") },
        { kind: "number", points: 2, unit: "× 10¹⁰ J", answer: "En", decimals: 1,
          text: L3("Tepkimeye giren çekirdeklerin toplam kütlesi {mf} g ise ve hepsi bu tepkimeyi yaparsa açığa çıkan toplam enerji kaç × 10¹⁰ J'dür? (1 u = 1,66·10⁻²⁷ kg; 1 MeV = 1,6·10⁻¹³ J)", "If the total mass of the reacting nuclei is {mf} g and all of them undergo this reaction, how much energy is released in total, in × 10¹⁰ J? (1 u = 1.66·10⁻²⁷ kg; 1 MeV = 1.6·10⁻¹³ J)", "Beträgt die Gesamtmasse der reagierenden Kerne {mf} g und machen alle diese Reaktion, wie viel Energie wird insgesamt frei, in × 10¹⁰ J? (1 u = 1,66·10⁻²⁷ kg; 1 MeV = 1,6·10⁻¹³ J)"),
          partial: [{ points: 1, text: L3("Tepkime sayısını (toplam kütle / bir tepkimenin girdi kütlesi) bulur.", "Finds the number of reactions (total mass / input mass per reaction).", "Bestimmt die Zahl der Reaktionen (Gesamtmasse / Eingangsmasse je Reaktion).") }],
          solution: L3("Bir tepkimenin girdi kütlesi {mb:4} u = {=mb*1.66:3}·10⁻²⁷ kg. Tepkime sayısı = {=mf/1000:3} kg / ({=mb*1.66:3}·10⁻²⁷ kg) ≈ {=mf*10/(mb*1.66):3}·10²³. Enerji = sayı · {E:1} MeV · 1,6·10⁻¹³ J/MeV ≈ {En:1}·10¹⁰ J.", "The input mass of one reaction is {mb:4} u = {=mb*1.66:3}·10⁻²⁷ kg. Number of reactions = {=mf/1000:3} kg / ({=mb*1.66:3}·10⁻²⁷ kg) ≈ {=mf*10/(mb*1.66):3}·10²³. Energy = number · {E:1} MeV · 1.6·10⁻¹³ J/MeV ≈ {En:1}·10¹⁰ J.", "Die Eingangsmasse einer Reaktion beträgt {mb:4} u = {=mb*1.66:3}·10⁻²⁷ kg. Zahl der Reaktionen = {=mf/1000:3} kg / ({=mb*1.66:3}·10⁻²⁷ kg) ≈ {=mf*10/(mb*1.66):3}·10²³. Energie = Zahl · {E:1} MeV · 1,6·10⁻¹³ J/MeV ≈ {En:1}·10¹⁰ J.") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Tepkimede kütle enerjiye dönüştüğü için kütle yok olur; nükleon sayısı da azalır.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “Mass is converted to energy in the reaction, so mass disappears and the number of nucleons decreases too.” Evaluate this claim using your results.", "Ein Schüler sagt: „In der Reaktion wird Masse in Energie umgewandelt, also verschwindet Masse, und auch die Nukleonenzahl nimmt ab.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Kısmen doğru, kısmen yanlış. Nükleon (kütle) sayısı korunur; yok olmaz. Değişen yalnızca toplam kütlenin çok küçük bir kesridir: burada Δm = {dm:4} u, başlangıç kütlesinin yaklaşık %{pc:2} kadardır. Bu kütle farkı E = Δm·c² ≈ {E:1} MeV'lik enerjiye karşılık gelir; yani kütle–enerji eşdeğerliği vardır ve toplam enerji (kütle enerjisi dâhil) korunur. Nükleon başına enerji çok büyük olduğu için nükleer tepkimeler kimyasal tepkimelere göre milyonlarca kat daha fazla enerji verir.", "Partly right, partly wrong. The number of nucleons (mass number) is conserved; it does not vanish. What changes is only a very small fraction of the total mass: here Δm = {dm:4} u, about {pc:2}% of the initial mass. This mass difference corresponds to an energy E = Δm·c² ≈ {E:1} MeV; so mass–energy equivalence holds and the total energy (including rest-mass energy) is conserved. Because the energy per nucleon is so large, nuclear reactions release millions of times more energy than chemical ones.", "Teils richtig, teils falsch. Die Nukleonenzahl (Massenzahl) bleibt erhalten; sie verschwindet nicht. Es ändert sich nur ein sehr kleiner Bruchteil der Gesamtmasse: Hier ist Δm = {dm:4} u, etwa {pc:2} % der Anfangsmasse. Dieser Massenunterschied entspricht der Energie E = Δm·c² ≈ {E:1} MeV; es gilt also die Äquivalenz von Masse und Energie, und die Gesamtenergie (einschließlich der Ruhemasse-Energie) bleibt erhalten. Weil die Energie je Nukleon so groß ist, setzen Kernreaktionen millionenfach mehr Energie frei als chemische."),
          rubric: [{ points: 1, text: L3("Nükleon sayısının korunduğunu, yalnızca küçük bir kütle farkının enerjiye karşılık geldiğini belirtir.", "States that the nucleon number is conserved and only a small mass difference corresponds to the energy.", "Gibt an, dass die Nukleonenzahl erhalten bleibt und nur ein kleiner Massenunterschied der Energie entspricht.") }, { points: 1, text: L3("E = Δm·c² ve toplam enerjinin korunumu ile sonucu bu örnekteki sayıyla destekler.", "Supports it with E = Δm·c², total energy conservation and the number from this example.", "Stützt es mit E = Δm·c², Gesamtenergieerhaltung und der Zahl aus diesem Beispiel.") }] },
      ],
      scenarios: [
        { // k1: füzyon (D+T ya da D+D)
          vars: { sw: { values: [0, 1] }, m1: "2.0141", m2: "if(sw == 0, 3.0160, 2.0141)", m3: "if(sw == 0, 4.0026, 3.0160)", m4: "1.0087", mf: { values: [1, 2, 5, 10] }, mb: "m1 + m2", ma: "m3 + m4", ...base, En: basE },
          figure: figs[1],
          text: X((w) => w("Füzyon deneylerinde {if:sw == 0|döteryum (²H) ile trityum (³H) çekirdekleri kaynaşarak helyum-4 (⁴He) ve bir nötron oluşturur.|iki döteryum (²H) çekirdeği kaynaşarak helyum-3 (³He) ve bir nötron oluşturur.} Şemada atom kütleleri u cinsinden verilmiştir. Aşağıdaki soruları cevaplayınız.",
            "In fusion experiments {if:sw == 0|deuterium (²H) and tritium (³H) nuclei fuse to form helium-4 (⁴He) and a neutron.|two deuterium (²H) nuclei fuse to form helium-3 (³He) and a neutron.} The atomic masses are given in u in the diagram. Answer the questions below.",
            "Bei Fusionsexperimenten verschmelzen {if:sw == 0|Deuterium- (²H) und Tritiumkerne (³H) zu Helium-4 (⁴He) und einem Neutron.|zwei Deuteriumkerne (²H) zu Helium-3 (³He) und einem Neutron.} Die Atommassen sind im Schema in u angegeben. Beantworte die folgenden Fragen.")),
        },
        { // k2: fisyon (U-235 + n)
          vars: { sw: { values: [0, 1] }, m1: "235.0439", m2: "if(sw == 0, 140.9144, 139.9216)", m3: "if(sw == 0, 91.9262, 93.9154)", m4: "1.0087", mf: { values: [1, 2, 5, 10] }, mb: "m1 + m4", ma: "m2 + m3 + if(sw == 0, 3, 2) * m4", ...base, En: basE },
          figure: figs[2],
          text: X((w) => w("Bir nükleer reaktörde bir nötron, uranyum-235 çekirdeğine çarpıp onu bölüyor: {if:sw == 0|baryum-141, kripton-92 ve 3 serbest nötron|ksenon-140, stronsiyum-94 ve 2 serbest nötron} oluşuyor. Şemada kütleler u cinsinden verilmiştir. Aşağıdaki soruları cevaplayınız (girdi kütlesi U-235 ile çarpan nötronun toplamıdır).",
            "In a nuclear reactor a neutron strikes a uranium-235 nucleus and splits it: {if:sw == 0|barium-141, krypton-92 and 3 free neutrons|xenon-140, strontium-94 and 2 free neutrons} are formed. The masses are given in u in the diagram. Answer the questions below (the input mass is U-235 plus the striking neutron).",
            "In einem Kernreaktor trifft ein Neutron einen Uran-235-Kern und spaltet ihn: Es entstehen {if:sw == 0|Barium-141, Krypton-92 und 3 freie Neutronen|Xenon-140, Strontium-94 und 2 freie Neutronen}. Die Massen sind im Schema in u angegeben. Beantworte die folgenden Fragen (Eingangsmasse ist U-235 plus das auftreffende Neutron).")),
        },
        { // k3: Güneş'te net hidrojen yanması (atomik kütleler)
          vars: { m1: "4.0313", m3: "4.0026", mf: { values: [1, 2, 5, 10] }, mb: "m1", ma: "m3", ...base, En: basE },
          figure: figs[3],
          text: X((w) => w("Güneş'in çekirdeğinde dört hidrojen çekirdeği (¹H), bir dizi tepkimeyle birleşerek bir helyum-4 (⁴He) çekirdeği oluşturur (pozitronlar ve nötrinolar elektronlarla yok olma hesabına katılarak atomik kütlelerle çalışılır). Şemada dört hidrojen atomunun toplam kütlesi ve bir helyum atomunun kütlesi u cinsinden verilmiştir. Aşağıdaki soruları cevaplayınız.",
            "In the core of the Sun four hydrogen nuclei (¹H) combine through a chain of reactions to form one helium-4 (⁴He) nucleus (positrons and neutrinos are accounted for by working with atomic masses). The diagram gives the total mass of four hydrogen atoms and the mass of one helium atom in u. Answer the questions below.",
            "Im Kern der Sonne verbinden sich vier Wasserstoffkerne (¹H) über eine Reaktionskette zu einem Helium-4-Kern (⁴He) (Positronen und Neutrinos werden berücksichtigt, indem man mit Atommassen rechnet). Das Schema gibt die Gesamtmasse von vier Wasserstoffatomen und die Masse eines Heliumatoms in u an. Beantworte die folgenden Fragen.")),
        },
        { // k4: bağlanma enerjisi (atomik kütlelerle)
          vars: { sw: { values: [0, 1, 2, 3] }, Zp: "if(sw == 0, 2, if(sw == 1, 6, if(sw == 2, 8, 26)))", Nn: "if(sw == 0, 2, if(sw == 1, 6, if(sw == 2, 8, 30)))", A: "Zp + Nn",
            m1: "Zp * 1.00783", m2: "Nn * 1.00866", m3: "if(sw == 0, 4.00260, if(sw == 1, 12, if(sw == 2, 15.99491, 55.93494)))", mf: { values: [1, 2, 5, 10] }, mb: "m1 + m2", ma: "m3", ...base, En: basE, Eb: "E / A" },
          figure: figs[4],
          text: X((w) => w("Bir atomun çekirdeği, serbest nükleonlarından daha az kütlelidir; aradaki fark bağlanma enerjisine karşılık gelir. {if:sw == 0|Helyum-4 (⁴He)|{if:sw == 1|Karbon-12 (¹²C)|{if:sw == 2|Oksijen-16 (¹⁶O)|Demir-56 (⁵⁶Fe)}}} atomu için kütle {Zp} hidrojen atomu ve {Nn} nötronun kütleleri toplamına göre şemada verilmiştir (atomik kütleler; elektron kütleleri iki tarafta eşit olarak yer alır). Aşağıdaki soruları cevaplayınız.",
            "A nucleus has less mass than its free nucleons; the difference corresponds to the binding energy. For the {if:sw == 0|helium-4 (⁴He)|{if:sw == 1|carbon-12 (¹²C)|{if:sw == 2|oxygen-16 (¹⁶O)|iron-56 (⁵⁶Fe)}}} atom the diagram compares its mass with that of {Zp} hydrogen atoms and {Nn} neutrons (atomic masses; the electron masses appear equally on both sides). Answer the questions below.",
            "Ein Kern hat weniger Masse als seine freien Nukleonen; die Differenz entspricht der Bindungsenergie. Für das Atom {if:sw == 0|Helium-4 (⁴He)|{if:sw == 1|Kohlenstoff-12 (¹²C)|{if:sw == 2|Sauerstoff-16 (¹⁶O)|Eisen-56 (⁵⁶Fe)}}} vergleicht das Schema seine Masse mit der von {Zp} Wasserstoffatomen und {Nn} Neutronen (Atommassen; die Elektronenmassen treten auf beiden Seiten gleich auf). Beantworte die folgenden Fragen.")),
          parts: [{ text: L3("Kütle kusuru (serbest nükleonların toplam kütlesi − atomun kütlesi) kaç u'dur?", "What is the mass defect (total mass of free nucleons minus atom mass), in u?", "Wie groß ist der Massendefekt (Gesamtmasse der freien Nukleonen minus Atommasse), in u?") },
            { text: L3("Çekirdeğin bağlanma enerjisi kaç MeV'dir? (1 u = 931,5 MeV)", "What is the binding energy of the nucleus, in MeV? (1 u = 931.5 MeV)", "Wie groß ist die Bindungsenergie des Kerns, in MeV? (1 u = 931,5 MeV)") },
            { unit: "MeV", answer: "Eb", decimals: 2, text: L3("Nükleon başına bağlanma enerjisi kaç MeV'dir?", "What is the binding energy per nucleon, in MeV?", "Wie groß ist die Bindungsenergie je Nukleon, in MeV?"),
              partial: [{ points: 1, text: L3("Toplam bağlanma enerjisini nükleon sayısına (A) böler.", "Divides the total binding energy by the nucleon number (A).", "Teilt die gesamte Bindungsenergie durch die Nukleonenzahl (A).") }],
              solution: L3("Nükleon sayısı A = {Zp} + {Nn} = {A:0}; E/A = {E:1} / {A:0} ≈ {Eb:2} MeV.", "Nucleon number A = {Zp} + {Nn} = {A:0}; E/A = {E:1} / {A:0} ≈ {Eb:2} MeV.", "Nukleonenzahl A = {Zp} + {Nn} = {A:0}; E/A = {E:1} / {A:0} ≈ {Eb:2} MeV.") }, {}],
        },
        { // k5: alfa bozunumu (enerji paylaşımı)
          vars: { sw: { values: [0, 1, 2, 3] }, m1: "if(sw == 0, 226.0254, if(sw == 1, 209.9829, if(sw == 2, 232.0381, 238.0508)))", m2: "if(sw == 0, 222.0176, if(sw == 1, 205.9745, if(sw == 2, 228.0311, 234.0436)))", m3: "4.0026", mf: { values: [1, 2, 5, 10] }, mb: "m1", ma: "m2 + m3", ...base, En: basE, Ea: "E * m2 / (m2 + m3)" },
          figure: figs[5],
          text: X((w) => w("Durgun bir {if:sw == 0|radyum-226 (²²⁶Ra) çekirdeği alfa bozunumuyla radon-222 (²²²Rn)|{if:sw == 1|polonyum-210 (²¹⁰Po) çekirdeği alfa bozunumuyla kurşun-206 (²⁰⁶Pb)|{if:sw == 2|toryum-232 (²³²Th) çekirdeği alfa bozunumuyla radyum-228 (²²⁸Ra)|uranyum-238 (²³⁸U) çekirdeği alfa bozunumuyla toryum-234 (²³⁴Th)}}} çekirdeğine dönüşür ve bir alfa parçacığı (⁴He) yayar. Şemada atomik kütleler u cinsinden verilmiştir. Açığa çıkan enerjinin tamamı yavru çekirdeğin ve alfa parçacığının kinetik enerjisine gider. Aşağıdaki soruları cevaplayınız.",
            "A nucleus of {if:sw == 0|radium-226 (²²⁶Ra) at rest decays by alpha decay into radon-222 (²²²Rn)|{if:sw == 1|polonium-210 (²¹⁰Po) at rest decays by alpha decay into lead-206 (²⁰⁶Pb)|{if:sw == 2|thorium-232 (²³²Th) at rest decays by alpha decay into radium-228 (²²⁸Ra)|uranium-238 (²³⁸U) at rest decays by alpha decay into thorium-234 (²³⁴Th)}}} and emits an alpha particle (⁴He). The atomic masses are given in u in the diagram. All the released energy goes into the kinetic energy of the daughter nucleus and the alpha particle. Answer the questions below.",
            "Ein ruhender Kern von {if:sw == 0|Radium-226 (²²⁶Ra) zerfällt durch Alphazerfall zu Radon-222 (²²²Rn)|{if:sw == 1|Polonium-210 (²¹⁰Po) zerfällt durch Alphazerfall zu Blei-206 (²⁰⁶Pb)|{if:sw == 2|Thorium-232 (²³²Th) zerfällt durch Alphazerfall zu Radium-228 (²²⁸Ra)|Uran-238 (²³⁸U) zerfällt durch Alphazerfall zu Thorium-234 (²³⁴Th)}}} und sendet ein Alphateilchen (⁴He) aus. Die Atommassen sind im Schema in u angegeben. Die gesamte frei werdende Energie geht in die kinetische Energie des Tochterkerns und des Alphateilchens. Beantworte die folgenden Fragen.")),
          parts: [{}, {}, { unit: "MeV", answer: "Ea", decimals: 2, text: L3("Alfa parçacığının kinetik enerjisi kaç MeV'dir? (Momentum korunur; kinetik enerji kütleyle ters orantılı paylaşılır: K<sub>α</sub> = E · m<sub>yavru</sub> / (m<sub>yavru</sub> + m<sub>α</sub>).)", "What is the kinetic energy of the alpha particle, in MeV? (Momentum is conserved; the kinetic energy is shared inversely to the masses: K<sub>α</sub> = E · m<sub>daughter</sub> / (m<sub>daughter</sub> + m<sub>α</sub>).)", "Wie groß ist die kinetische Energie des Alphateilchens, in MeV? (Der Impuls bleibt erhalten; die kinetische Energie verteilt sich umgekehrt zu den Massen: K<sub>α</sub> = E · m<sub>Tochter</sub> / (m<sub>Tochter</sub> + m<sub>α</sub>).)"),
              partial: [{ points: 1, text: L3("Başlangıç momentumu sıfır olduğundan iki parçanın momentumlarının eşit büyüklükte olduğunu yazar.", "Writes that, since the initial momentum is zero, the two fragments have momenta of equal magnitude.", "Schreibt, dass die beiden Bruchstücke wegen des Anfangsimpulses null betragsgleiche Impulse haben.") }],
              solution: L3("p<sub>α</sub> = p<sub>yavru</sub> → K = p²/2m, kinetik enerjiler kütleyle ters orantılıdır: K<sub>α</sub> = E · m₂ / (m₂ + m<sub>α</sub>) = {E:1} · {m2:3} / ({m2:3} + {m3:3}) ≈ {Ea:2} MeV.", "p<sub>α</sub> = p<sub>daughter</sub> → K = p²/2m, so the kinetic energies are inversely proportional to the masses: K<sub>α</sub> = E · m₂ / (m₂ + m<sub>α</sub>) = {E:1} · {m2:3} / ({m2:3} + {m3:3}) ≈ {Ea:2} MeV.", "p<sub>α</sub> = p<sub>Tochter</sub> → K = p²/2m, die kinetischen Energien sind also umgekehrt proportional zu den Massen: K<sub>α</sub> = E · m₂ / (m₂ + m<sub>α</sub>) = {E:1} · {m2:3} / ({m2:3} + {m3:3}) ≈ {Ea:2} MeV.") }, {}],
        },
      ],
    });
  }

  // ---------- fiz12-atom-yari-omur-kolay: yarı ömür, doğrudan (kalan miktar; beş düzenek) ----------
  { // aile atom-yari-omur
    const { X, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    // ortak değişkenler: t, T'nin tam katı (n yarı ömür); çeldiriciler: bozunanı vermek, n'e bölmek, n ± 1 yarı ömür
    const mk = (N0, T) => ({ N0: { values: N0 }, T: String(T), nn: { values: [3, 4, 5] }, t: "nn * T", rem: "N0 / pow(2, nn)", dec: "N0 - rem", a1: "N0 / nn", a2: "N0 / pow(2, nn - 1)", a3: "N0 / pow(2, nn + 1)" });
    const figs = {
      1: (v, f) => { // kapalı cam şişe: radon örneği
        const s = f.svg(340, 150);
        s.add(f.rect(135, 38, 70, 86, "obj", 10), f.rect(150, 24, 40, 16, "ghost", 3));
        [[150, 100], [168, 112], [186, 98], [160, 80], [182, 72], [170, 56]].forEach((p) => s.add(f.circle(p[0], p[1], 2.5)));
        s.add(f.text(170, 142, FC(f, "kapalı şişe", "sealed bottle", "geschlossene Flasche"), { halo: true, cls: "mut" }),
          f.text(100, 78, "Rn-222", { size: 12, cls: "b", a: "end" }), f.text(220, 70, "A₀ = " + f.n(v.N0) + " Bq", { a: "start", halo: true }),
          f.text(220, 92, "T = " + f.n(v.T) + FC(f, " gün", " days", " Tage"), { a: "start", halo: true }));
        return s;
      },
      2: (v, f) => { // kurşun kap içinde Co-60 kaynağı, ışınlama
        const s = f.svg(340, 150);
        s.add(f.poly([[120, 40], [220, 40], [210, 110], [130, 110]], "obj"), f.circle(170, 76, 18), f.text(236, 92, "Co-60", { size: 12, cls: "b", a: "start", halo: true }),
          f.line(170, 40, 170, 22, "thin"), f.line(182, 63, 200, 48, "thin"), f.line(158, 63, 140, 48, "thin"),
          f.text(170, 132, FC(f, "kurşun zırhlı kap", "lead-shielded container", "bleiabgeschirmter Behälter"), { halo: true, cls: "mut" }),
          f.text(80, 70, "A₀ = " + f.n(v.N0) + " TBq", { a: "end", halo: true }), f.text(236, 70, "T = " + f.n(v.T) + FC(f, " yıl", " years", " Jahre"), { a: "start", halo: true }));
        return s;
      },
      3: (v, f) => { // saksıdaki bitki, P-32 izleyici
        const s = f.svg(340, 150);
        s.add(f.poly([[140, 92], [200, 92], [192, 130], [148, 130]], "obj"), f.line(170, 92, 170, 40, "ln thick"), f.line(170, 70, 150, 52, "ln"), f.line(170, 58, 192, 40, "ln"), f.circle(148, 48, 6), f.circle(196, 36, 6),
          f.text(100, 112, "P-32", { size: 12, cls: "b", a: "end" }), f.text(224, 100, "A₀ = " + f.n(v.N0) + " kBq", { a: "start", halo: true }), f.text(224, 120, "T = " + f.n(v.T) + FC(f, " gün", " days", " Tage"), { a: "start", halo: true }),
          f.text(170, 146, FC(f, "izleyici verilmiş bitki", "plant given a tracer", "Pflanze mit Tracer"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // atık varil, Sr-90
        const s = f.svg(340, 150);
        s.add(f.rect(135, 36, 70, 88, "obj", 8), f.line(135, 62, 205, 62, "thin"), f.line(135, 98, 205, 98, "thin"), f.circle(170, 80, 17), f.text(120, 100, "Sr-90", { size: 12, cls: "b", a: "end", halo: true }),
          f.text(170, 142, FC(f, "atık varili", "waste drum", "Abfallfass"), { halo: true, cls: "mut" }),
          f.text(120, 80, "m₀ = " + f.n(v.N0) + " g", { a: "end", halo: true }), f.text(220, 80, "T = " + f.n(v.T) + FC(f, " yıl", " years", " Jahre"), { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // şırınga, Na-24
        const s = f.svg(340, 150);
        s.add(f.rect(90, 62, 130, 28, "obj", 4), f.rect(220, 71, 40, 10, "ln thick"), f.line(90, 76, 66, 76, "ln thick"), f.line(66, 62, 66, 90, "ln thick"), f.rect(100, 68, 70, 16, "ghost"),
          f.text(135, 76, "Na-24", { size: 10, cls: "b" }), f.text(170, 118, "A₀ = " + f.n(v.N0) + " MBq", { halo: true }), f.text(170, 138, "T = " + f.n(v.T) + FC(f, " saat", " hours", " Std."), { halo: true }),
          f.text(170, 40, FC(f, "kan dolaşımını izleyen şırınga", "syringe for a blood-flow study", "Spritze für eine Durchblutungsstudie"), { halo: true, cls: "mut" }));
        return s;
      },
    };
    const adim = (u) => X((w) => [
      w("Her yarı ömürde bozunmamış miktar yarıya iner. Geçen yarı ömür sayısı: n = t / T = {t} / {T} = {nn}.", "Every half-life the undecayed amount halves. Number of half-lives: n = t / T = {t} / {T} = {nn}.", "Nach jeder Halbwertszeit halbiert sich die unzerfallene Menge. Anzahl der Halbwertszeiten: n = t / T = {t} / {T} = {nn}."),
      w("Kalan miktar: N = N₀ / 2ⁿ = {N0} / {=pow(2,nn):0} = {=N0/pow(2,nn):2} " + u + ".", "Remaining amount: N = N₀ / 2ⁿ = {N0} / {=pow(2,nn):0} = {=N0/pow(2,nn):2} " + u + ".", "Verbleibende Menge: N = N₀ / 2ⁿ = {N0} / {=pow(2,nn):0} = {=N0/pow(2,nn):2} " + u + "."),
      w("Dikkat: bozunan miktar {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} " + u + "'dır; soruda kalan sorulmuştur.", "Note: the decayed amount is {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} " + u + "; the question asks for the remaining amount.", "Achtung: Zerfallen sind {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} " + u + "; gefragt ist die verbleibende Menge."),
    ]);
    QB.add({
      id: "fiz12-atom-yari-omur-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
      aile: "atom-yari-omur",
      unit: "", answer: "rem", decimals: 2, distractors: ["dec", "a1", "a2", "a3"],
      scenarios: [
        { // k1: radon-222, kapalı şişe (Bq)
          vars: mk([960, 1440, 1920, 2400], 4), where: [ex("rem", 2), ex("a1", 2)], unit: "Bq", figure: figs[1], steps: adim("Bq"),
          text: X((w) => w("Bir bodrumdan alınan hava, kapalı bir cam şişede saklanıyor. İçindeki radon-222'nin (yarı ömrü yaklaşık T = {T} gün) aktivitesi ilk ölçümde {N0} Bq'dir; şişeye dışarıdan radon girmiyor. {t} gün sonra şişedeki aktivite kaç Bq'dir?",
            "Air taken from a basement is kept in a sealed glass bottle. The activity of the radon-222 in it (half-life about T = {T} days) is {N0} Bq at the first measurement; no radon enters the bottle from outside. What is the activity in the bottle after {t} days, in Bq?",
            "Luft aus einem Keller wird in einer geschlossenen Glasflasche aufbewahrt. Die Aktivität des darin enthaltenen Radon-222 (Halbwertszeit etwa T = {T} Tage) beträgt bei der ersten Messung {N0} Bq; von außen gelangt kein Radon in die Flasche. Wie groß ist die Aktivität in der Flasche nach {t} Tagen, in Bq?")) },
        { // k2: Co-60 ışınlama tesisi (TBq); DURUM: kalan aktivite verilir, geçen süre sorulur
          vars: mk([960, 1440, 1920, 2400], 5), where: [ex("rem", 2), ex("a1", 2)], unit: "yıl", answer: "t", decimals: 0, distractors: ["pow(2, nn) * T", "(nn - 1) * T", "(nn + 1) * T", "T / nn"], figure: figs[2],
          steps: X((w) => [
            w("Aktivite {N0} TBq'den {=rem:2} TBq'e indi: N₀ / N = {N0} / {=rem:2} = {=pow(2,nn):0} = 2ⁿ ⇒ n = {nn} yarı ömür geçmiştir.", "The activity fell from {N0} TBq to {=rem:2} TBq: N₀ / N = {N0} / {=rem:2} = {=pow(2,nn):0} = 2ⁿ ⇒ n = {nn} half-lives have passed.", "Die Aktivität sank von {N0} TBq auf {=rem:2} TBq: N₀ / N = {N0} / {=rem:2} = {=pow(2,nn):0} = 2ⁿ ⇒ es sind n = {nn} Halbwertszeiten vergangen."),
            w("Geçen süre: t = n·T = {nn}·{T} = {t} yıl.", "Elapsed time: t = n·T = {nn}·{T} = {t} years.", "Vergangene Zeit: t = n·T = {nn}·{T} = {t} Jahre."),
          ]),
          text: X((w) => w("Bir gıda ışınlama tesisinde kurşun zırhlı kapta duran kobalt-60 kaynağının (yarı ömrü yaklaşık T = {T} yıl) aktivitesi kuruluşta {N0} TBq'dir. Kaynak hiç değiştirilmeden aktivitesi {=rem:2} TBq'e düştüğünde kaynak kaç yıldır kullanılmaktadır?",
            "The cobalt-60 source (half-life about T = {T} years) kept in a lead-shielded container at a food-irradiation plant has an activity of {N0} TBq when installed. The source is never replaced; after how many years has its activity dropped to {=rem:2} TBq?",
            "Die Kobalt-60-Quelle (Halbwertszeit etwa T = {T} Jahre) in einem bleiabgeschirmten Behälter einer Lebensmittelbestrahlungsanlage hat bei der Inbetriebnahme eine Aktivität von {N0} TBq. Die Quelle wird nie ersetzt; nach wie vielen Jahren ist ihre Aktivität auf {=rem:2} TBq gesunken?")) },
        { // k3: fosfor-32 izleyici, bitki (kBq)
          vars: mk([480, 960, 1440, 1920], 14), where: [ex("rem", 2), ex("a1", 2)], unit: "kBq", figure: figs[3], steps: adim("kBq"),
          text: X((w) => w("Bir bitkinin kök bölgesine, fosfor-32 (yarı ömrü yaklaşık T = {T} gün) içeren bir izleyici veriliyor; bitkideki toplam aktivite başlangıçta {N0} kBq'dir. Bitki bu fosforu atmıyor. {t} gün sonra bitkideki fosfor-32 aktivitesi kaç kBq'dir?",
            "A tracer containing phosphorus-32 (half-life about T = {T} days) is given to the root zone of a plant; the total activity in the plant is {N0} kBq at the start. The plant does not lose this phosphorus. What is the phosphorus-32 activity in the plant after {t} days, in kBq?",
            "Dem Wurzelbereich einer Pflanze wird ein Tracer mit Phosphor-32 (Halbwertszeit etwa T = {T} Tage) zugeführt; die Gesamtaktivität in der Pflanze beträgt anfangs {N0} kBq. Die Pflanze gibt diesen Phosphor nicht ab. Wie groß ist die Phosphor-32-Aktivität in der Pflanze nach {t} Tagen, in kBq?")) },
        { // k4: stronsiyum-90 atık varili (g); DURUM: bozunan (dönüşen) miktar sorulur
          vars: mk([960, 1920, 2880], 30), where: [ex("rem", 2), ex("a1", 2)], unit: "g", answer: "dec", decimals: 2, distractors: ["rem", "a1", "N0 - a2", "N0 - a3"], figure: figs[4],
          steps: X((w) => [
            w("Geçen yarı ömür sayısı: n = t / T = {t} / {T} = {nn}. Bozunmamış kalan: N = N₀ / 2ⁿ = {N0} / {=pow(2,nn):0} = {=N0/pow(2,nn):2} g.", "Number of half-lives: n = t / T = {t} / {T} = {nn}. Undecayed remainder: N = N₀ / 2ⁿ = {N0} / {=pow(2,nn):0} = {=N0/pow(2,nn):2} g.", "Anzahl der Halbwertszeiten: n = t / T = {t} / {T} = {nn}. Unzerfallener Rest: N = N₀ / 2ⁿ = {N0} / {=pow(2,nn):0} = {=N0/pow(2,nn):2} g."),
            w("Bozunan miktar: N₀ − N = {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} g.", "Decayed amount: N₀ − N = {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} g.", "Zerfallene Menge: N₀ − N = {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} g."),
          ]),
          text: X((w) => w("Bir atık varilinde {N0} g stronsiyum-90 vardır (yarı ömrü yaklaşık T = {T} yıl). Varilden hiçbir şey çıkmıyor. {t} yıl içinde kaç g stronsiyum-90 bozunarak başka bir çekirdeğe dönüşür?",
            "A waste drum contains {N0} g of strontium-90 (half-life about T = {T} years). Nothing leaves the drum. How many grams of strontium-90 decay into another nucleus within {t} years?",
            "Ein Abfallfass enthält {N0} g Strontium-90 (Halbwertszeit etwa T = {T} Jahre). Aus dem Fass geht nichts verloren. Wie viele Gramm Strontium-90 zerfallen innerhalb von {t} Jahren zu einem anderen Kern?")) },
        { // k5: sodyum-24, şırınga (MBq)
          vars: mk([480, 960, 1440, 1920], 15), where: [ex("rem", 2), ex("a1", 2)], unit: "MBq", figure: figs[5], steps: adim("MBq"),
          text: X((w) => w("Kan dolaşımını incelemek için hazırlanan şırıngadaki sodyum-24 çözeltisinin (yarı ömrü yaklaşık T = {T} saat) aktivitesi hazırlandığında {N0} MBq'dir. Şırınga bekletilirse {t} saat sonra aktivitesi kaç MBq olur?",
            "A sodium-24 solution in a syringe prepared for a blood-flow study (half-life about T = {T} hours) has an activity of {N0} MBq when prepared. If the syringe is left standing, what is its activity after {t} hours, in MBq?",
            "Eine Natrium-24-Lösung in einer Spritze für eine Durchblutungsstudie (Halbwertszeit etwa T = {T} Stunden) hat bei der Herstellung eine Aktivität von {N0} MBq. Wie groß ist ihre Aktivität, wenn die Spritze {t} Stunden stehen bleibt, in MBq?")) },
      ],
    });
  }

  // ---------- fiz12-atom-yari-omur-zor: yarı ömür, iki adım (karışım, bölünme, ürün, eşik süresi, arka plan) ----------
  { // aile atom-yari-omur
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const figs = {
      1: (v, f) => { // iki şişedeki izotop karışımı
        const s = f.svg(340, 150);
        s.add(f.rect(40, 44, 50, 70, "obj", 8), f.rect(130, 44, 50, 70, "obj", 8), f.rect(240, 56, 60, 58, "ghost", 8), f.text(110, 79, "+", { size: 18, cls: "b" }), f.arrow(184, 79, 236, 79, "acc", 6),
          f.text(65, 34, "A", { cls: "b" }), f.text(155, 34, "B", { cls: "b" }), f.text(270, 44, FC(f, "karışım", "mixture", "Gemisch"), { cls: "b" }),
          f.text(65, 98, f.n(v.TA) + FC(f, " sa", " h", " Std."), { size: 11 }), f.text(155, 98, f.n(v.TB) + FC(f, " sa", " h", " Std."), { size: 11 }),
          f.text(65, 124, f.n(v.a0) + " MBq", { halo: true, size: 11 }), f.text(155, 124, f.n(v.b0) + " MBq", { halo: true, size: 11 }),
          f.text(170, 144, FC(f, "çözeltilerin ilk aktiviteleri; sa: saat cinsinden yarı ömür", "initial activities; h: half-life in hours", "Anfangsaktivitäten; Std.: Halbwertszeit in Stunden"), { halo: true, cls: "mut", size: 10 }));
        return s;
      },
      2: (v, f) => { // Ir-192 kaynağı bölünüp yarısı gönderiliyor
        const s = f.svg(340, 150);
        s.add(f.rect(14, 52, 64, 50, "obj", 6), f.circle(46, 77, 9), f.text(46, 77, "Ir", { size: 9, cls: "b" }), f.text(46, 120, "A₀ = " + f.n(v.A0) + " GBq", { halo: true, size: 11 }), f.text(46, 42, "T = " + f.n(v.T) + FC(f, " gün", " d", " Tage"), { halo: true, size: 11 }),
          f.arrow(84, 77, 134, 77, "acc", 6), f.text(109, 66, f.n(v.n1 * v.T) + FC(f, " gün", " d", " Tage"), { size: 10, halo: true }),
          f.rect(150, 30, 56, 38, "obj", 6), f.rect(150, 88, 56, 38, "obj", 6), f.line(138, 77, 150, 49, "thin"), f.line(138, 77, 150, 107, "thin"),
          f.text(178, 22, FC(f, "gönderilen yarı", "half sent away", "Hälfte versandt"), { size: 10, cls: "mut", halo: true }), f.text(178, 138, FC(f, "kalan yarı", "half kept", "behaltene Hälfte"), { size: 10, cls: "b", halo: true }),
          f.arrow(210, 107, 250, 107, "acc", 6), f.text(254, 107, "+ " + f.n(v.n2 * v.T) + FC(f, " gün", " d", " Tage"), { size: 11, halo: true, a: "start" }));
        return s;
      },
      3: (v, f) => { // trityum-helyum-3 tüpü
        const s = f.svg(340, 150);
        s.add(f.rect(150, 50, 120, 36, "obj", 18), f.text(210, 106, FC(f, "kapalı cam tüp", "sealed glass tube", "geschlossene Glasröhre"), { halo: true, cls: "mut" }), f.text(210, 38, "t = " + f.n(v.t) + FC(f, " yıl", " years", " Jahre"), { halo: true }));
        [[168, 68], [180, 62], [190, 74], [202, 64], [214, 72], [226, 62]].forEach((p, i) => s.add(f.circle(p[0], p[1], i < 2 ? 3.5 : 2.5, i < 2 ? "" : "thin")));
        s.add(f.text(136, 62, "H-3 (T = " + f.n(v.T) + FC(f, " yıl", " y", " J") + ")", { size: 11, a: "end", halo: true }), f.text(136, 80, "m₀ = " + f.n(v.N0) + " µg", { size: 11, a: "end", halo: true }),
          f.text(210, 128, "H-3 → He-3", { size: 11, cls: "b", halo: true }));
        return s;
      },
      4: (v, f) => { // F-18 şişesi, taşıma süresi, hastanede kullanım sınırı
        const s = f.svg(340, 150);
        s.add(f.rect(24, 40, 56, 66, "obj", 8), f.rect(36, 28, 32, 14, "ghost", 3), f.text(52, 76, "F-18", { size: 11, cls: "b" }), f.text(52, 126, "A₀ = " + f.n(v.A0) + " MBq", { halo: true, size: 11 }),
          f.text(52, 12, "T = " + f.n(v.T) + FC(f, " dak", " min", " Min."), { halo: true, size: 11 }), f.text(52, 143, FC(f, "üretim merkezi", "production site", "Herstellungsort"), { halo: true, cls: "mut", size: 10 }),
          f.arrow(90, 79, 170, 79, "acc", 6), f.text(130, 64, f.n(v.n1 * v.T) + FC(f, " dak", " min", " Min."), { halo: true, size: 11 }), f.text(130, 98, FC(f, "taşıma", "transport", "Transport"), { halo: true, cls: "mut", size: 10 }),
          f.rect(180, 44, 56, 70, "obj", 8), f.rect(192, 32, 32, 14, "ghost", 3), f.text(208, 143, FC(f, "PET merkezi", "PET centre", "PET-Zentrum"), { halo: true, cls: "mut", size: 10 }),
          f.text(286, 70, "A ≤ " + f.n(v.As) + " MBq", { halo: true, size: 11 }), f.text(286, 90, FC(f, "atma sınırı", "disposal limit", "Entsorgungsgrenze"), { halo: true, cls: "mut", size: 10 }));
        return s;
      },
      5: (v, f) => { // Geiger sayacı, Ba-137m kaynağı, arka plan
        const s = f.svg(340, 150);
        s.add(f.rect(150, 30, 110, 72, "obj", 8), f.rect(162, 40, 86, 24, "ghost"), f.text(205, 52, "R₀ = " + f.n(v.R0), { size: 11, cls: "b" }), f.circle(215, 84, 8, "thin"), f.text(205, 118, FC(f, "sayaç (sayım/dak)", "counter (counts/min)", "Zähler (Impulse/min)"), { halo: true, cls: "mut", size: 11 }),
          f.circle(60, 76, 12), f.text(60, 76, "Ba", { size: 9, cls: "b" }), f.line(74, 76, 148, 76, "thin"), f.text(60, 104, "T = " + f.n(v.T) + FC(f, " dak", " min", " Min."), { halo: true, size: 11 }),
          f.text(60, 128, FC(f, "arka plan b = " + f.n(v.b), "background b = " + f.n(v.b), "Nulleffekt b = " + f.n(v.b)), { halo: true, size: 11 }),
          f.text(205, 140, FC(f, "ilk okuma, t = 0", "first reading, t = 0", "erste Ablesung, t = 0"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
    };
    function pow2(m) { return Math.pow(2, m); }
    QB.add({
      id: "fiz12-atom-yari-omur-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
      aile: "atom-yari-omur",
      unit: "", decimals: 2,
      scenarios: [
        { // k1: iki izotopun karışımı, toplam aktivite
          vars: { TA: { values: [4, 6] }, TB: "2 * TA", nB: { values: [1, 2, 3] }, nA: "2 * nB", t: "nB * TB", a0: { values: [640, 960, 1280, 1920] }, b0: { values: [320, 480, 640, 800] },
            ra: "a0 / pow(2, nA)", rb: "b0 / pow(2, nB)", ans: "ra + rb", d1: "(a0 + b0) / pow(2, nB)", d2: "(a0 + b0) / pow(2, nA)", d3: "a0 / pow(2, nB) + b0 / pow(2, nA)", d4: "ra" },
          where: [ex("ans", 2), ex("d1", 2), ex("d3", 2)], unit: "MBq", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[1],
          text: X((w) => w("Bir nükleer tıp laboratuvarında A ve B radyoizotoplarının çözeltileri aynı kapta karıştırılıyor. A'nın yarı ömrü {TA} saat, aktivitesi {a0} MBq; B'nin yarı ömrü {TB} saat, aktivitesi {b0} MBq'dir (karıştırma anındaki değerler; iki izotop birbirine dönüşmüyor). Karışım {t} saat bekletilirse toplam aktivitesi kaç MBq olur?",
            "In a nuclear-medicine laboratory, solutions of radioisotopes A and B are mixed in one container. A has a half-life of {TA} hours and an activity of {a0} MBq; B has a half-life of {TB} hours and an activity of {b0} MBq (values at the moment of mixing; the two isotopes do not turn into each other). If the mixture is left for {t} hours, what is its total activity, in MBq?",
            "In einem nuklearmedizinischen Labor werden Lösungen der Radioisotope A und B in einem Behälter gemischt. A hat eine Halbwertszeit von {TA} Stunden und eine Aktivität von {a0} MBq; B hat eine Halbwertszeit von {TB} Stunden und eine Aktivität von {b0} MBq (Werte beim Mischen; die Isotope wandeln sich nicht ineinander um). Wie groß ist die Gesamtaktivität des Gemischs nach {t} Stunden, in MBq?")),
          steps: X((w) => [
            w("Önce her izotopun kendi yarı ömrüyle bozunduğuna dikkat et: A için n<sub>A</sub> = {t} / {TA} = {nA}, B için n<sub>B</sub> = {t} / {TB} = {nB}.", "First note that each isotope decays with its own half-life: for A, n<sub>A</sub> = {t} / {TA} = {nA}; for B, n<sub>B</sub> = {t} / {TB} = {nB}.", "Beachte zuerst, dass jedes Isotop mit seiner eigenen Halbwertszeit zerfällt: für A n<sub>A</sub> = {t} / {TA} = {nA}, für B n<sub>B</sub> = {t} / {TB} = {nB}."),
            w("A: {a0} / 2<sup>{nA}</sup> = {=a0/pow(2,nA):2} MBq; B: {b0} / 2<sup>{nB}</sup> = {=b0/pow(2,nB):2} MBq.", "A: {a0} / 2<sup>{nA}</sup> = {=a0/pow(2,nA):2} MBq; B: {b0} / 2<sup>{nB}</sup> = {=b0/pow(2,nB):2} MBq.", "A: {a0} / 2<sup>{nA}</sup> = {=a0/pow(2,nA):2} MBq; B: {b0} / 2<sup>{nB}</sup> = {=b0/pow(2,nB):2} MBq."),
            w("Aktiviteler toplanır: {=a0/pow(2,nA):2} + {=b0/pow(2,nB):2} = {=a0/pow(2,nA)+b0/pow(2,nB):2} MBq.", "The activities add up: {=a0/pow(2,nA):2} + {=b0/pow(2,nB):2} = {=a0/pow(2,nA)+b0/pow(2,nB):2} MBq.", "Die Aktivitäten addieren sich: {=a0/pow(2,nA):2} + {=b0/pow(2,nB):2} = {=a0/pow(2,nA)+b0/pow(2,nB):2} MBq."),
          ]) },
        { // k2: Ir-192 kaynağı: bekle, ikiye böl, kalan yarı bir süre daha bekler
          vars: { T: "75", n1: { values: [1, 2, 3] }, n2: { values: [1, 2, 3] }, A0: { values: [960, 1280, 1920, 2560] }, c1: "A0 / pow(2, n1)", c2: "c1 / 2", ans: "c2 / pow(2, n2)",
            d1: "A0 / pow(2, n1 + n2)", d2: "c2", d3: "ans / 2", d4: "A0 / pow(2, n2 + 1)" },
          where: ["n1 != n2", ex("ans", 2), ex("d3", 2), ex("d4", 2)], unit: "GBq", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[2],
          text: X((w) => w("Bir endüstriyel radyografi kuruluşunda iridyum-192 kaynağının (yarı ömrü yaklaşık T = {T} gün) aktivitesi {A0} GBq'dir. Kaynak {=n1*T:0} gün bekletildikten sonra iki eşit parçaya bölünüyor; parçalardan biri başka bir tesise gönderiliyor. Kuruluşta kalan parça {=n2*T:0} gün daha bekletiliyor. Bu sürenin sonunda kalan parçanın aktivitesi kaç GBq'dir?",
            "At an industrial radiography company, an iridium-192 source (half-life about T = {T} days) has an activity of {A0} GBq. After {=n1*T:0} days the source is split into two equal pieces; one piece is sent to another facility. The piece that stays is kept for another {=n2*T:0} days. What is the activity of the remaining piece at the end of this time, in GBq?",
            "Bei einem Unternehmen für industrielle Radiografie hat eine Iridium-192-Quelle (Halbwertszeit etwa T = {T} Tage) eine Aktivität von {A0} GBq. Nach {=n1*T:0} Tagen wird die Quelle in zwei gleiche Stücke geteilt; ein Stück wird an eine andere Anlage geschickt. Das verbleibende Stück wird weitere {=n2*T:0} Tage aufbewahrt. Wie groß ist die Aktivität des verbleibenden Stücks am Ende, in GBq?")),
          steps: X((w) => [
            w("İlk bekleme: {=n1*T:0} / {T} = {n1} yarı ömür; aktivite {A0} / 2<sup>{n1}</sup> = {=A0/pow(2,n1):2} GBq olur.", "First waiting period: {=n1*T:0} / {T} = {n1} half-lives; the activity becomes {A0} / 2<sup>{n1}</sup> = {=A0/pow(2,n1):2} GBq.", "Erste Wartezeit: {=n1*T:0} / {T} = {n1} Halbwertszeiten; die Aktivität wird {A0} / 2<sup>{n1}</sup> = {=A0/pow(2,n1):2} GBq."),
            w("Bölme: iki eşit parçadan her birinin aktivitesi yarısıdır: {=A0/pow(2,n1):2} / 2 = {=A0/pow(2,n1)/2:2} GBq (bölme çekirdekleri bozundurmaz).", "Splitting: each of the two equal pieces has half the activity: {=A0/pow(2,n1):2} / 2 = {=A0/pow(2,n1)/2:2} GBq (splitting does not make nuclei decay).", "Teilen: Jedes der beiden gleichen Stücke hat die halbe Aktivität: {=A0/pow(2,n1):2} / 2 = {=A0/pow(2,n1)/2:2} GBq (das Teilen lässt keine Kerne zerfallen)."),
            w("İkinci bekleme: {=n2*T:0} / {T} = {n2} yarı ömür; {=A0/pow(2,n1)/2:2} / 2<sup>{n2}</sup> = {=A0/pow(2,n1)/2/pow(2,n2):2} GBq.", "Second waiting period: {=n2*T:0} / {T} = {n2} half-lives; {=A0/pow(2,n1)/2:2} / 2<sup>{n2}</sup> = {=A0/pow(2,n1)/2/pow(2,n2):2} GBq.", "Zweite Wartezeit: {=n2*T:0} / {T} = {n2} Halbwertszeiten; {=A0/pow(2,n1)/2:2} / 2<sup>{n2}</sup> = {=A0/pow(2,n1)/2/pow(2,n2):2} GBq."),
          ]) },
        { // k3: trityum tüpü: bozunan çekirdekler kararlı helyum-3'e dönüşür; oluşan He-3 kütlesi
          vars: { T: "12", nn: { values: [3, 4, 5] }, t: "nn * T", N0: { values: [960, 1920, 2880] }, rem: "N0 / pow(2, nn)", ans: "N0 - rem", d1: "rem", d2: "N0 - N0 / pow(2, nn - 1)", d3: "N0 - N0 / pow(2, nn + 1)", d4: "N0 / 2" },
          where: [ex("ans", 2), ex("d2", 2), ex("d3", 2)], unit: "µg", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[3],
          text: X((w) => w("Kapalı bir cam tüpte, ışıklı işaretlerde kullanılan {N0} µg trityum (hidrojen-3; yarı ömrü yaklaşık T = {T} yıl) vardır. Trityum β bozunumuyla kararlı helyum-3'e dönüşür (iki çekirdeğin kütlesi aynı kabul edilsin) ve gaz tüpten kaçmaz. {t} yıl sonra tüpte biriken helyum-3'ün kütlesi kaç µg'dir?",
            "A sealed glass tube contains {N0} µg of tritium (hydrogen-3; half-life about T = {T} years), as used in luminous signs. Tritium turns into stable helium-3 by β decay (take the two nuclei to have the same mass), and no gas escapes from the tube. After {t} years, what mass of helium-3 has accumulated in the tube, in µg?",
            "In einer geschlossenen Glasröhre befinden sich {N0} µg Tritium (Wasserstoff-3; Halbwertszeit etwa T = {T} Jahre), wie es in Leuchtschildern verwendet wird. Tritium wandelt sich durch β-Zerfall in stabiles Helium-3 um (beide Kerne seien gleich schwer), und aus der Röhre entweicht kein Gas. Welche Masse an Helium-3 hat sich nach {t} Jahren in der Röhre angesammelt, in µg?")),
          steps: X((w) => [
            w("Önce kalan trityumu bul: n = {t} / {T} = {nn} yarı ömür; kalan = {N0} / 2<sup>{nn}</sup> = {=N0/pow(2,nn):2} µg.", "First find the remaining tritium: n = {t} / {T} = {nn} half-lives; remaining = {N0} / 2<sup>{nn}</sup> = {=N0/pow(2,nn):2} µg.", "Bestimme zuerst das verbleibende Tritium: n = {t} / {T} = {nn} Halbwertszeiten; Rest = {N0} / 2<sup>{nn}</sup> = {=N0/pow(2,nn):2} µg."),
            w("Bozunan her trityum çekirdeği bir helyum-3 çekirdeği olur; kütle korunur: He-3 = {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} µg.", "Every decayed tritium nucleus becomes one helium-3 nucleus; mass is conserved: He-3 = {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} µg.", "Jeder zerfallene Tritiumkern wird zu einem Helium-3-Kern; die Masse bleibt erhalten: He-3 = {N0} − {=N0/pow(2,nn):2} = {=N0-N0/pow(2,nn):2} µg."),
          ]) },
        { // k4: F-18, taşıma + kullanım sınırına inene dek bekleme
          vars: { T: "110", n1: { values: [1, 2] }, m: { values: [4, 5, 6] }, A0: { values: [640, 960, 1280] }, As: "A0 / pow(2, m)", ans: "(m - n1) * T", d1: "m * T", d2: "(m + n1) * T", d3: "(m - n1 - 1) * T", d4: "2 * (m - n1) * T" },
          where: ["m != 2 * n1", "m != 3 * n1", ex("As", 2)], unit: L3("dk", "min", "Min."), answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[4],
          text: X((w) => w("Bir üretim merkezinde hazırlanan flor-18 şişesinin (yarı ömrü T = {T} dakika) aktivitesi {A0} MBq'dir. Şişe, hazırlandıktan {=n1*T:0} dakika sonra bir PET merkezine ulaşıyor. Merkez, aktivitesi {As} MBq'ye ya da altına inen şişeyi atıyor. Şişe merkeze ulaştıktan en az kaç dakika sonra atılabilir?",
            "A vial of fluorine-18 (half-life T = {T} minutes) prepared at a production site has an activity of {A0} MBq. The vial reaches a PET centre {=n1*T:0} minutes after it was prepared. The centre disposes of a vial once its activity has fallen to {As} MBq or below. What is the least time after the vial arrives at the centre, in minutes, at which it can be disposed of?",
            "Eine an einem Herstellungsort vorbereitete Fluor-18-Ampulle (Halbwertszeit T = {T} Minuten) hat eine Aktivität von {A0} MBq. Die Ampulle erreicht {=n1*T:0} Minuten nach der Herstellung ein PET-Zentrum. Das Zentrum entsorgt eine Ampulle, sobald ihre Aktivität auf {As} MBq oder darunter gefallen ist. Nach mindestens wie vielen Minuten nach der Ankunft im Zentrum kann sie entsorgt werden?")),
          steps: X((w) => [
            w("Taşıma sırasında bozunma: {=n1*T:0} / {T} = {n1} yarı ömür; varışta aktivite {A0} / 2<sup>{n1}</sup> = {=A0/pow(2,n1):2} MBq.", "Decay during transport: {=n1*T:0} / {T} = {n1} half-lives; activity on arrival {A0} / 2<sup>{n1}</sup> = {=A0/pow(2,n1):2} MBq.", "Zerfall während des Transports: {=n1*T:0} / {T} = {n1} Halbwertszeiten; Aktivität bei der Ankunft {A0} / 2<sup>{n1}</sup> = {=A0/pow(2,n1):2} MBq."),
            w("Sınıra inmek için toplam yarı ömür: {A0} / {As} = {=A0/As:0} = 2<sup>{m}</sup>; bunun {n1} tanesi yolda geçti, merkezde {=m-n1} yarı ömür daha gerekir.", "Total half-lives needed to reach the limit: {A0} / {As} = {=A0/As:0} = 2<sup>{m}</sup>; {n1} of them passed in transit, so {=m-n1} more are needed at the centre.", "Insgesamt nötige Halbwertszeiten bis zur Grenze: {A0} / {As} = {=A0/As:0} = 2<sup>{m}</sup>; {n1} davon sind unterwegs vergangen, im Zentrum werden noch {=m-n1} benötigt."),
            w("Süre: ({m} − {n1}) · {T} = {=(m-n1)*T:0} dakika.", "Time: ({m} − {n1}) · {T} = {=(m-n1)*T:0} minutes.", "Zeit: ({m} − {n1}) · {T} = {=(m-n1)*T:0} Minuten."),
          ]) },
        { // k5: Geiger sayacı, arka plan düzeltmesi
          vars: { T: "2.5", nn: { values: [2, 4, 6] }, t: "nn * T", net: { values: [640, 960, 1280] }, b: { values: [20, 30, 40, 50] }, R0: "net + b", ans: "net / pow(2, nn) + b", d1: "R0 / pow(2, nn)", d2: "net / pow(2, nn)", d3: "R0 / pow(2, nn) + b", d4: "R0 / pow(2, nn) - b" },
          where: [ex("ans", 2), ex("d1", 2), ex("d3", 2), ex("d4", 2)], unit: L3("sayım/dk", "counts/min", "Impulse/min"), answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[5],
          text: X((w) => w("Bir Geiger sayacı, baryum-137m kaynağından (yarı ömrü T = {T} dakika) gelen ışımayı sayıyor. Kaynak yokken sayaç ortam (arka plan) kaynaklı dakikada {b} sayım okuyor. Kaynak yerleştirildiğinde ilk okuma dakikada {R0} sayımdır. {t} dakika sonra sayaç dakikada kaç sayım okur? (Sayım hızı kaynağın aktivitesiyle orantılıdır.)",
            "A Geiger counter counts the radiation from a barium-137m source (half-life T = {T} minutes). Without the source the counter reads {b} counts per minute from the surroundings (background). With the source in place the first reading is {R0} counts per minute. How many counts per minute does the counter read after {t} minutes? (The count rate is proportional to the activity of the source.)",
            "Ein Geigerzähler zählt die Strahlung einer Barium-137m-Quelle (Halbwertszeit T = {T} Minuten). Ohne Quelle zeigt der Zähler durch die Umgebung (Nulleffekt) {b} Impulse pro Minute. Mit der Quelle beträgt die erste Ablesung {R0} Impulse pro Minute. Wie viele Impulse pro Minute zeigt der Zähler nach {t} Minuten? (Die Zählrate ist proportional zur Aktivität der Quelle.)")),
          steps: X((w) => [
            w("Önce arka planı çıkar: yalnız kaynağın payı {R0} − {b} = {=R0-b:0} sayım/dk.", "First remove the background: the source alone gives {R0} − {b} = {=R0-b:0} counts/min.", "Ziehe zuerst den Nulleffekt ab: Die Quelle allein liefert {R0} − {b} = {=R0-b:0} Impulse/min."),
            w("Kaynağın payı bozunur: n = {t} / {T} = {nn} yarı ömür; {=R0-b:0} / 2<sup>{nn}</sup> = {=(R0-b)/pow(2,nn):2} sayım/dk.", "The source's share decays: n = {t} / {T} = {nn} half-lives; {=R0-b:0} / 2<sup>{nn}</sup> = {=(R0-b)/pow(2,nn):2} counts/min.", "Der Anteil der Quelle zerfällt: n = {t} / {T} = {nn} Halbwertszeiten; {=R0-b:0} / 2<sup>{nn}</sup> = {=(R0-b)/pow(2,nn):2} Impulse/min."),
            w("Arka plan değişmez, sonuca geri eklenir: {=(R0-b)/pow(2,nn):2} + {b} = {=(R0-b)/pow(2,nn)+b:2} sayım/dk.", "The background does not change; add it back: {=(R0-b)/pow(2,nn):2} + {b} = {=(R0-b)/pow(2,nn)+b:2} counts/min.", "Der Nulleffekt bleibt gleich und wird wieder addiert: {=(R0-b)/pow(2,nn):2} + {b} = {=(R0-b)/pow(2,nn)+b:2} Impulse/min."),
          ]) },
      ],
    });
  }




  // ---------- fiz12-atom-hidrojen-bohr-kolay: doğrudan Bohr soruları (beş düzenek) ----------
  { // aile atom-hidrojen-bohr
    const { X, FC } = QB.ORTAK;
    const nm = (k) => "n = " + k;
    const nota = (f, y) => f.text(170, y, FC(f, "(yörüngeler ve düzeyler ölçekli değil)", "(orbits and levels not to scale)", "(Bahnen und Niveaus nicht maßstäblich)"), { halo: true, cls: "mut", size: 10 });
    // eşit aralıklı şematik düzey diyagramı: n = 1..nTop; geçiş [i, j]
    const duz = (f, nTop, i, j, x0) => {
      const d = []; for (let k = 1; k <= nTop; k++) d.push([-(nTop + 1 - k), nm(k)]);
      return f.enerjiDuzeyleri({ x: x0, y: 14, w: 120, h: 140, duzeyler: d, Emin: -nTop - 0.4, Emax: -0.4, gecisler: [[i - 1, j - 1, ""]], etDik: false, birim: "", fmt: () => "" });
    };
    const figs = {
      1: (v, f) => { const s = f.svg(340, 190); s.add(f.atomModeli(170, 84, { n: 4, r0: 16, dr: 14, cekirdek: "+", elektron: [[v.n, 40 + 30 * v.n]], et: "" }), f.text(170, 168, FC(f, "yıldız atmosferinde H atomu (Z = 1)", "H atom in a stellar atmosphere (Z = 1)", "H-Atom in einer Sternatmosphäre (Z = 1)"), { halo: true, cls: "b", size: 11 }), nota(f, 184)); return s; },
      2: (v, f) => { const s = f.svg(340, 190); s.add(f.rect(18, 50, 56, 40, "obj", 20), f.text(46, 70, "He⁺", { cls: "b" }), f.text(46, 108, FC(f, "boşalma tüpü", "discharge tube", "Entladungsröhre"), { halo: true, cls: "mut", size: 10 }), duz(f, 5, v.ni, v.nf, 150), nota(f, 184)); return s; },
      3: (v, f) => { const s = f.svg(340, 190); s.add(f.circle(28, 84, 8), f.text(28, 84, "−", { size: 11 }), f.text(28, 64, FC(f, "elektron demeti", "electron beam", "Elektronenstrahl"), { halo: true, cls: "mut", size: 10 }), f.arrow(40, 84, 130, 84, "acc", 8), f.atomModeli(240, 84, { n: 4, r0: 14, dr: 12, cekirdek: "+", elektron: [[1, 40]], et: "" }), f.text(240, 168, FC(f, "temel hâldeki H atomu", "H atom in the ground state", "H-Atom im Grundzustand"), { halo: true, cls: "b", size: 11 }), nota(f, 184)); return s; },
      4: (v, f) => { const s = f.svg(340, 190); s.add(f.rect(14, 56, 50, 36, "obj", 6), f.text(39, 74, FC(f, "lazer", "laser", "Laser"), { cls: "b", size: 11 }), f.arrow(66, 74, 130, 74, "acc", 8), f.text(98, 58, "Li²⁺", { cls: "b", size: 11 }), duz(f, 5, 1, v.nf, 170), nota(f, 184)); return s; },
      5: (v, f) => { const s = f.svg(340, 190); s.add(f.ampul(70, 84, 22), f.text(70, 126, FC(f, "H lambası", "H lamp", "H-Lampe"), { halo: true, cls: "mut", size: 11 }), f.arrow(104, 84, 190, 84, "acc", 8), f.text(150, 66, FC(f, "çizgi: n = " + f.n(v.ni) + " → 2", "line: n = " + f.n(v.ni) + " → 2", "Linie: n = " + f.n(v.ni) + " → 2"), { halo: true, size: 11 }), f.text(260, 84, "R = 0,01097 nm⁻¹", { halo: true, size: 11 })); return s; },
    };
    const st = (tr, en, de) => X((w) => [w(tr[0], en[0], de[0]), w(tr[1], en[1], de[1])]);
    QB.add({
      id: "fiz12-atom-hidrojen-bohr-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
      aile: "atom-hidrojen-bohr", outcome: "FİZ.12.4.7",
      unit: "eV", decimals: 2, answer: "ans", distractors: ["d1", "d2", "d3", "d4"],
      scenarios: [
        { // k1: yıldız atmosferi, H iyonlaşması
          vars: { Z: "1", n: { values: [2, 3, 4] }, ans: "13.6 / (n * n)", d1: "13.6 * (n * n)", d2: "13.6 / n", d3: "13.6 * (1 - 1 / (n * n))", d4: "13.6 * n" }, figure: figs[1],
          text: X((w) => w("Bir yıldızın atmosferindeki hidrojen atomunun elektronu n = {n} düzeyindedir. Bu elektronu atomdan koparmak (atomu iyonlaştırmak) için gereken en az enerji kaç eV'tur? (E<sub>n</sub> = −13,6 / n² eV)",
            "The electron of a hydrogen atom in the atmosphere of a star is in level n = {n}. What is the least energy needed to remove this electron from the atom (to ionize it), in eV? (E<sub>n</sub> = −13.6 / n² eV)",
            "Das Elektron eines Wasserstoffatoms in der Atmosphäre eines Sterns befindet sich im Niveau n = {n}. Welche Mindestenergie in eV ist nötig, um dieses Elektron aus dem Atom zu lösen (Ionisation)? (E<sub>n</sub> = −13,6 / n² eV)")),
          steps: st(["E<sub>n</sub> = −13,6 / n² = −13,6 / {=n*n:0} = {=-13.6/(n*n):2} eV; elektronu serbest bırakmak için enerjisi 0'a çıkarılmalıdır.", "İyonlaşma enerjisi = 0 − E<sub>n</sub> = {=13.6/(n*n):2} eV."], ["E<sub>n</sub> = −13.6 / n² = −13.6 / {=n*n:0} = {=-13.6/(n*n):2} eV; to free the electron its energy must be raised to 0.", "Ionization energy = 0 − E<sub>n</sub> = {=13.6/(n*n):2} eV."], ["E<sub>n</sub> = −13,6 / n² = −13,6 / {=n*n:0} = {=-13.6/(n*n):2} eV; um das Elektron zu befreien, muss seine Energie auf 0 angehoben werden.", "Ionisationsenergie = 0 − E<sub>n</sub> = {=13.6/(n*n):2} eV."]) },
        { // k2: He+ boşalma tüpü, n → m foton enerjisi
          vars: { Z: "2", ni: { values: [3, 4, 5] }, nf: { values: [1, 2] }, ans: "13.6 * Z * Z * (1 / (nf * nf) - 1 / (ni * ni))", d1: "13.6 * Z * (1 / (nf * nf) - 1 / (ni * ni))", d2: "13.6 * (1 / (nf * nf) - 1 / (ni * ni))", d3: "13.6 * Z * Z * (1 / nf - 1 / ni)", d4: "13.6 * Z * Z / (ni * ni)" }, figure: figs[2],
          text: X((w) => w("Bir boşalma tüpündeki He⁺ iyonlarında (Z = 2) elektronlar n = {ni} düzeyinden n = {nf} düzeyine inerek foton yayıyor. Yayılan fotonun enerjisi kaç eV'tur? (E<sub>n</sub> = −13,6·Z² / n² eV)",
            "In the He⁺ ions (Z = 2) of a discharge tube, electrons drop from level n = {ni} to level n = {nf} and emit photons. What is the energy of the emitted photon, in eV? (E<sub>n</sub> = −13.6·Z² / n² eV)",
            "In den He⁺-Ionen (Z = 2) einer Entladungsröhre fallen Elektronen vom Niveau n = {ni} auf das Niveau n = {nf} und senden Photonen aus. Welche Energie in eV hat das ausgesandte Photon? (E<sub>n</sub> = −13,6·Z² / n² eV)")),
          steps: st(["Foton enerjisi iki düzeyin farkıdır: E = 13,6·Z²·(1/{nf}² − 1/{ni}²).", "E = 13,6 · {=Z*Z:0} · (1/{=nf*nf:0} − 1/{=ni*ni:0}) = {=13.6*Z*Z*(1/(nf*nf)-1/(ni*ni)):2} eV."], ["The photon energy is the difference of the two levels: E = 13.6·Z²·(1/{nf}² − 1/{ni}²).", "E = 13.6 · {=Z*Z:0} · (1/{=nf*nf:0} − 1/{=ni*ni:0}) = {=13.6*Z*Z*(1/(nf*nf)-1/(ni*ni)):2} eV."], ["Die Photonenenergie ist die Differenz der beiden Niveaus: E = 13,6·Z²·(1/{nf}² − 1/{ni}²).", "E = 13,6 · {=Z*Z:0} · (1/{=nf*nf:0} − 1/{=ni*ni:0}) = {=13.6*Z*Z*(1/(nf*nf)-1/(ni*ni)):2} eV."]) },
        { // k3: elektron çarpması, en az kinetik enerji
          vars: { Z: "1", n: { values: [2, 3, 4] }, ans: "13.6 * (1 - 1 / (n * n))", d1: "13.6 / (n * n)", d2: "13.6 * (1 - 1 / n)", d3: "13.6 * (1 + 1 / (n * n))", d4: "13.6" }, figure: figs[3],
          text: X((w) => w("Bir elektron demeti, temel hâldeki hidrojen atomlarını bombardıman ediyor. Bir atomu n = {n} düzeyine uyarabilmesi için elektronun sahip olması gereken en az kinetik enerji kaç eV'tur? (E<sub>n</sub> = −13,6 / n² eV; çarpışmada elektronun enerjisinin tamamı atoma aktarılabilir.)",
            "An electron beam bombards hydrogen atoms in the ground state. What is the least kinetic energy an electron must have to excite an atom to level n = {n}, in eV? (E<sub>n</sub> = −13.6 / n² eV; the electron can transfer all of its energy to the atom in the collision.)",
            "Ein Elektronenstrahl beschießt Wasserstoffatome im Grundzustand. Welche kinetische Mindestenergie in eV muss ein Elektron haben, um ein Atom in das Niveau n = {n} anzuregen? (E<sub>n</sub> = −13,6 / n² eV; das Elektron kann beim Stoß seine gesamte Energie an das Atom abgeben.)")),
          steps: st(["Gereken enerji, n = 1 ile n = {n} düzeyleri arasındaki farktır: E<sub>1</sub> = −13,6 eV, E<sub>{n}</sub> = {=-13.6/(n*n):2} eV.", "K<sub>min</sub> = E<sub>{n}</sub> − E<sub>1</sub> = {=13.6*(1-1/(n*n)):2} eV."], ["The energy needed is the difference between levels n = 1 and n = {n}: E<sub>1</sub> = −13.6 eV, E<sub>{n}</sub> = {=-13.6/(n*n):2} eV.", "K<sub>min</sub> = E<sub>{n}</sub> − E<sub>1</sub> = {=13.6*(1-1/(n*n)):2} eV."], ["Benötigt wird die Differenz zwischen den Niveaus n = 1 und n = {n}: E<sub>1</sub> = −13,6 eV, E<sub>{n}</sub> = {=-13.6/(n*n):2} eV.", "K<sub>min</sub> = E<sub>{n}</sub> − E<sub>1</sub> = {=13.6*(1-1/(n*n)):2} eV."]) },
        { // k4: lazerle Li2+ soğurma
          vars: { Z: "3", nf: { values: [2, 3, 4] }, ans: "13.6 * Z * Z * (1 - 1 / (nf * nf))", d1: "13.6 * Z * (1 - 1 / (nf * nf))", d2: "13.6 * (1 - 1 / (nf * nf))", d3: "13.6 * Z * Z", d4: "13.6 * Z * Z * (1 - 1 / nf)" }, figure: figs[4],
          text: X((w) => w("Temel hâldeki Li²⁺ iyonlarından (Z = 3) oluşan bir gaza lazer ışığı gönderiliyor. Bir iyonun elektronunu n = {nf} düzeyine uyarmak için lazer fotonunun enerjisi kaç eV olmalıdır? (E<sub>n</sub> = −13,6·Z² / n² eV)",
            "Laser light is sent into a gas of Li²⁺ ions (Z = 3) in the ground state. What must the energy of a laser photon be to excite the electron of an ion to level n = {nf}, in eV? (E<sub>n</sub> = −13.6·Z² / n² eV)",
            "Laserlicht wird auf ein Gas aus Li²⁺-Ionen (Z = 3) im Grundzustand gestrahlt. Welche Energie in eV muss ein Laserphoton haben, um das Elektron eines Ions in das Niveau n = {nf} anzuregen? (E<sub>n</sub> = −13,6·Z² / n² eV)")),
          steps: st(["Foton enerjisi, n = 1 ile n = {nf} düzeyleri arasındaki farktır: E = 13,6·Z²·(1/1² − 1/{nf}²).", "E = 13,6 · {=Z*Z:0} · (1 − 1/{=nf*nf:0}) = {=13.6*Z*Z*(1-1/(nf*nf)):2} eV."], ["The photon energy is the difference between levels n = 1 and n = {nf}: E = 13.6·Z²·(1/1² − 1/{nf}²).", "E = 13.6 · {=Z*Z:0} · (1 − 1/{=nf*nf:0}) = {=13.6*Z*Z*(1-1/(nf*nf)):2} eV."], ["Die Photonenenergie ist die Differenz der Niveaus n = 1 und n = {nf}: E = 13,6·Z²·(1/1² − 1/{nf}²).", "E = 13,6 · {=Z*Z:0} · (1 − 1/{=nf*nf:0}) = {=13.6*Z*Z*(1-1/(nf*nf)):2} eV."]) },
        { // k5: H lambası, çizgi dalga boyu (Rydberg)
          vars: { Z: "1", ni: { values: [3, 4, 5, 6] }, ans: "1 / (0.01097 * (1 / 4 - 1 / (ni * ni)))", d1: "1 / (0.01097 * (1 - 1 / (ni * ni)))", d2: "1 / (0.01097 * (1 / 4 + 1 / (ni * ni)))", d3: "1 / (0.01097 * (1 / 4 - 1 / ((ni + 1) * (ni + 1))))", d4: "1 / (0.01097 * (1 / 2 - 1 / ni))" }, unit: "nm", decimals: 0, figure: figs[5],
          text: X((w) => w("Bir hidrojen lambasının tayfında, elektronların n = {ni} düzeyinden n = 2 düzeyine inmesiyle oluşan çizgi gözleniyor. Bu çizginin dalga boyu kaç nm'dir? (1/λ = R·(1/2² − 1/n²), R = 0,01097 nm⁻¹)",
            "In the spectrum of a hydrogen lamp the line formed by electrons dropping from level n = {ni} to level n = 2 is observed. What is the wavelength of this line, in nm? (1/λ = R·(1/2² − 1/n²), R = 0.01097 nm⁻¹)",
            "Im Spektrum einer Wasserstofflampe wird die Linie beobachtet, die entsteht, wenn Elektronen vom Niveau n = {ni} auf das Niveau n = 2 fallen. Welche Wellenlänge in nm hat diese Linie? (1/λ = R·(1/2² − 1/n²), R = 0,01097 nm⁻¹)")),
          steps: st(["1/λ = R·(1/2² − 1/{ni}²) = 0,01097 · {=1/4-1/(ni*ni):4} = {=0.01097*(1/4-1/(ni*ni)):5} nm⁻¹.", "λ = 1 / {=0.01097*(1/4-1/(ni*ni)):5} ≈ {=1/(0.01097*(1/4-1/(ni*ni))):0} nm."], ["1/λ = R·(1/2² − 1/{ni}²) = 0.01097 · {=1/4-1/(ni*ni):4} = {=0.01097*(1/4-1/(ni*ni)):5} nm⁻¹.", "λ = 1 / {=0.01097*(1/4-1/(ni*ni)):5} ≈ {=1/(0.01097*(1/4-1/(ni*ni))):0} nm."], ["1/λ = R·(1/2² − 1/{ni}²) = 0,01097 · {=1/4-1/(ni*ni):4} = {=0.01097*(1/4-1/(ni*ni)):5} nm⁻¹.", "λ = 1 / {=0.01097*(1/4-1/(ni*ni)):5} ≈ {=1/(0.01097*(1/4-1/(ni*ni))):0} nm."]) },
      ],
    });
  }

  // ---------- fiz12-atom-hidrojen-bohr-zor: Bohr modeli, iki adım (fotoiyonlaşma, fotoelektrik, soğurma+yayma, Z bulma, basamaklı iniş) ----------
  { // aile atom-hidrojen-bohr
    const { X, FC, L3 } = QB.ORTAK;
    const nm = (k) => "n = " + k;
    // düzey diyagramı (şematik, eşit aralıklı): n = 1..nTop; üst = serbest (iyonlaşmış) düzey; geçişler [i, j] n numaralarıyla (serbest için 0)
    const duz = (f, nTop, gec, serbest, x0) => {
      const d = []; for (let k = 1; k <= nTop; k++) d.push([-(nTop + 1 - k), nm(k)]);
      if (serbest) d.push([0, FC(f, "serbest", "free", "frei")]);
      const idx = (n) => (n === 0 ? nTop : n - 1);
      return f.enerjiDuzeyleri({ x: x0 || 50, y: 16, w: 130, h: 150, duzeyler: d, Emin: -nTop - 0.4, Emax: serbest ? 0.4 : -0.4, gecisler: gec.map((g) => [idx(g[0]), idx(g[1]), g[2] || ""]), etDik: false, birim: "", fmt: () => "" });
    };
    const figs = {
      1: (v, f) => { const s = f.svg(340, 196); s.add(duz(f, 4, [[v.ni, 0, ""]], true, 140), f.text(130, 56 + 0, "λ = " + f.n(v.lam) + " nm", { a: "end", halo: true }), f.text(150, 184, FC(f, "H atomu (düzeyler ölçekli değil)", "H atom (levels not to scale)", "H-Atom (Niveaus nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 })); return s; },
      2: (v, f) => { const s = f.svg(340, 180); s.add(f.fotoelektrik({ x: 70, y: 30, devre: true, etAlt: true, elektron: 0, et: { katot: "φ = " + f.n(v.phi) + " eV", anot: "A", isik: "n = " + f.n(v.ni) + " → 2" } })); return s; },
      3: (v, f) => { const s = f.svg(340, 190); s.add(f.atomModeli(230, 90, { n: 5, r0: 16, dr: 14, cekirdek: "+", elektron: [[1, 40]], et: "" }), f.arrow(24, 90, 130, 90, "acc", 8), f.text(76, 70, "E = " + f.n(v.Ef) + " eV", { halo: true }), f.text(76, 112, FC(f, "foton", "photon", "Photon"), { halo: true, cls: "mut", size: 11 }), f.text(230, 184, FC(f, "temel hâldeki H atomu", "H atom in the ground state", "H-Atom im Grundzustand"), { halo: true, cls: "mut", size: 11 })); return s; },
      4: (v, f) => { const s = f.svg(340, 190); s.add(f.atomModeli(110, 90, { n: 3, r0: 18, dr: 20, cekirdek: "+", elektron: [[3, 210]], et: "" }), f.text(110, 14, FC(f, "çekirdek yükü +Ze", "nuclear charge +Ze", "Kernladung +Ze"), { halo: true, cls: "mut", size: 11 }), f.arrow(190, 80, 190, 118, "acc", 8), f.text(206, 99, "E = " + f.n(v.Ep) + " eV", { a: "start", halo: true }), f.text(110, 184, FC(f, "tek elektronlu iyon, Z bilinmiyor", "one-electron ion, Z unknown", "Ein-Elektron-Ion, Z unbekannt"), { halo: true, cls: "mut", size: 11 }), f.text(206, 124, "n = 3 → 2", { a: "start", halo: true, cls: "mut", size: 11 })); return s; },
      5: (v, f) => { const s = f.svg(340, 196); s.add(duz(f, 5, [[v.ni, 2], [2, 1]], false), f.text(150, 184, FC(f, "H atomu (düzeyler ölçekli değil)", "H atom (levels not to scale)", "H-Atom (Niveaus nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 })); return s; },
    };
    QB.add({
      id: "fiz12-atom-hidrojen-bohr-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
      aile: "atom-hidrojen-bohr", outcome: "FİZ.12.4.7",
      decimals: 2, unit: "",
      scenarios: [
        { // k1: fotoiyonlaşma, çıkan elektronun kinetik enerjisi
          vars: { ni: { values: [2, 3] }, lam: { values: [200, 250, 310] }, Eph: "1240 / lam", Eb: "13.6 / (ni * ni)", ans: "Eph - Eb", d1: "Eph", d2: "Eph + Eb", d3: "Eb", d4: "abs(Eph - 13.6 / ((ni + 1) * (ni + 1)))" },
          unit: "eV", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[1],
          text: X((w) => w("Bir yıldızın atmosferinde n = {ni} düzeyindeki bir hidrojen atomu, dalga boyu {lam} nm olan bir fotonu soğuruyor ve elektronunu kaybederek iyonlaşıyor. Serbest kalan elektronun kinetik enerjisi kaç eV'tur? (E<sub>n</sub> = −13,6 / n² eV, h·c = 1240 eV·nm)",
            "In the atmosphere of a star, a hydrogen atom in level n = {ni} absorbs a photon of wavelength {lam} nm and is ionized, losing its electron. What is the kinetic energy of the freed electron, in eV? (E<sub>n</sub> = −13.6 / n² eV, h·c = 1240 eV·nm)",
            "In der Atmosphäre eines Sterns absorbiert ein Wasserstoffatom im Niveau n = {ni} ein Photon der Wellenlänge {lam} nm und wird ionisiert. Welche kinetische Energie in eV hat das freigesetzte Elektron? (E<sub>n</sub> = −13,6 / n² eV, h·c = 1240 eV·nm)")),
          steps: X((w) => [
            w("Fotonun enerjisi: E = h·c / λ = 1240 / {lam} = {=1240/lam:2} eV.", "Photon energy: E = h·c / λ = 1240 / {lam} = {=1240/lam:2} eV.", "Photonenenergie: E = h·c / λ = 1240 / {lam} = {=1240/lam:2} eV."),
            w("n = {ni} düzeyindeki elektronun bağlanma enerjisi: 13,6 / {ni}² = {=13.6/(ni*ni):2} eV.", "Binding energy of the electron in level n = {ni}: 13.6 / {ni}² = {=13.6/(ni*ni):2} eV.", "Bindungsenergie des Elektrons im Niveau n = {ni}: 13,6 / {ni}² = {=13.6/(ni*ni):2} eV."),
            w("Artan enerji elektronun kinetik enerjisidir: K = {=1240/lam:2} − {=13.6/(ni*ni):2} = {=1240/lam-13.6/(ni*ni):2} eV.", "The excess energy is the electron's kinetic energy: K = {=1240/lam:2} − {=13.6/(ni*ni):2} = {=1240/lam-13.6/(ni*ni):2} eV.", "Die überschüssige Energie ist die kinetische Energie des Elektrons: K = {=1240/lam:2} − {=13.6/(ni*ni):2} = {=1240/lam-13.6/(ni*ni):2} eV."),
          ]) },
        { // k2: Balmer fotonu ile fotoelektrik
          vars: { ni: { values: [3, 4, 5] }, phi: { values: [1.0, 1.2, 1.4, 1.6] }, Eph: "13.6 * (1 / 4 - 1 / (ni * ni))", ans: "Eph - phi", d1: "Eph", d2: "Eph + phi", d3: "13.6 * (1 - 1 / (ni * ni)) - phi", d4: "13.6 * (1 / 4 - 1 / ((ni + 1) * (ni + 1))) - phi" },
          unit: "eV", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[2],
          text: X((w) => w("Bir hidrojen lambasında elektronlar n = {ni} düzeyinden n = 2 düzeyine inerek foton yayıyor. Bu fotonlar, iş fonksiyonu φ = {phi} eV olan bir metal katoda düşüyor. Sökülen elektronların en büyük kinetik enerjisi kaç eV'tur? (E<sub>n</sub> = −13,6 / n² eV)",
            "In a hydrogen lamp, electrons drop from level n = {ni} to level n = 2 and emit photons. These photons fall on a metal cathode of work function φ = {phi} eV. What is the maximum kinetic energy of the ejected electrons, in eV? (E<sub>n</sub> = −13.6 / n² eV)",
            "In einer Wasserstofflampe fallen Elektronen vom Niveau n = {ni} auf das Niveau n = 2 und senden Photonen aus. Diese Photonen treffen auf eine Metallkatode mit der Austrittsarbeit φ = {phi} eV. Welche maximale kinetische Energie in eV haben die herausgelösten Elektronen? (E<sub>n</sub> = −13,6 / n² eV)")),
          steps: X((w) => [
            w("Önce fotonun enerjisi (iki düzeyin farkı): E = 13,6·(1/2² − 1/{ni}²) = {=13.6*(1/4-1/(ni*ni)):2} eV.", "First the photon energy (difference of the two levels): E = 13.6·(1/2² − 1/{ni}²) = {=13.6*(1/4-1/(ni*ni)):2} eV.", "Zuerst die Photonenenergie (Differenz der beiden Niveaus): E = 13,6·(1/2² − 1/{ni}²) = {=13.6*(1/4-1/(ni*ni)):2} eV."),
            w("Sonra fotoelektrik denklemi: K<sub>maks</sub> = E − φ = {=13.6*(1/4-1/(ni*ni)):2} − {phi} = {=13.6*(1/4-1/(ni*ni))-phi:2} eV.", "Then the photoelectric equation: K<sub>max</sub> = E − φ = {=13.6*(1/4-1/(ni*ni)):2} − {phi} = {=13.6*(1/4-1/(ni*ni))-phi:2} eV.", "Dann die Gleichung des Photoeffekts: K<sub>max</sub> = E − φ = {=13.6*(1/4-1/(ni*ni)):2} − {phi} = {=13.6*(1/4-1/(ni*ni))-phi:2} eV."),
          ]) },
        { // k3: temel hâlden soğurma, sonra n = 2'ye iniş
          vars: { nn: { values: [3, 4, 5] }, Ef: "13.6 * (1 - 1 / (nn * nn))", dE: "13.6 * (1 / 4 - 1 / (nn * nn))", ans: "1240 / dE", d1: "1240 / Ef", d2: "1240 / (13.6 * (1 / 4 - 1 / ((nn + 1) * (nn + 1))))", d3: "1240 / (13.6 * 0.75)", d4: "1240 / 3.4" },
          unit: "nm", answer: "ans", decimals: 0, distractors: ["d1", "d2", "d3", "d4"], figure: figs[3],
          text: X((w) => w("Temel hâldeki bir hidrojen atomu enerjisi {=Ef:2} eV olan bir fotonu soğurarak uyarılıyor. Atom daha sonra doğrudan n = 2 düzeyine inerek foton yayıyor. Yayılan fotonun dalga boyu kaç nm'dir? (E<sub>n</sub> = −13,6 / n² eV, h·c = 1240 eV·nm)",
            "A hydrogen atom in the ground state is excited by absorbing a photon of energy {=Ef:2} eV. The atom then drops directly to level n = 2 and emits a photon. What is the wavelength of the emitted photon, in nm? (E<sub>n</sub> = −13.6 / n² eV, h·c = 1240 eV·nm)",
            "Ein Wasserstoffatom im Grundzustand wird durch Absorption eines Photons der Energie {=Ef:2} eV angeregt. Danach fällt das Atom direkt auf das Niveau n = 2 und sendet ein Photon aus. Welche Wellenlänge in nm hat das ausgesandte Photon? (E<sub>n</sub> = −13,6 / n² eV, h·c = 1240 eV·nm)")),
          steps: X((w) => [
            w("Soğurmada elektron n = 1 düzeyinden n düzeyine çıkar: {=Ef:2} = 13,6·(1 − 1/n²) → 1/n² = {=1-Ef/13.6:4} → n = {nn}.", "On absorption the electron rises from n = 1 to level n: {=Ef:2} = 13.6·(1 − 1/n²) → 1/n² = {=1-Ef/13.6:4} → n = {nn}.", "Bei der Absorption steigt das Elektron von n = 1 auf das Niveau n: {=Ef:2} = 13,6·(1 − 1/n²) → 1/n² = {=1-Ef/13.6:4} → n = {nn}."),
            w("Yayılan foton n = {nn} → 2 geçişindedir: E = 13,6·(1/4 − 1/{nn}²) = {=13.6*(1/4-1/(nn*nn)):3} eV.", "The emitted photon belongs to the transition n = {nn} → 2: E = 13.6·(1/4 − 1/{nn}²) = {=13.6*(1/4-1/(nn*nn)):3} eV.", "Das ausgesandte Photon gehört zum Übergang n = {nn} → 2: E = 13,6·(1/4 − 1/{nn}²) = {=13.6*(1/4-1/(nn*nn)):3} eV."),
            w("λ = h·c / E = 1240 / {=13.6*(1/4-1/(nn*nn)):3} ≈ {=1240/(13.6*(1/4-1/(nn*nn))):0} nm.", "λ = h·c / E = 1240 / {=13.6*(1/4-1/(nn*nn)):3} ≈ {=1240/(13.6*(1/4-1/(nn*nn))):0} nm.", "λ = h·c / E = 1240 / {=13.6*(1/4-1/(nn*nn)):3} ≈ {=1240/(13.6*(1/4-1/(nn*nn))):0} nm."),
          ]) },
        { // k4: hidrojenimsi iyon, Z'yi bul, n = 2 iyonlaşma enerjisi
          vars: { Z: { values: [2, 3, 4] }, Ep: "13.6 * Z * Z * (1 / 4 - 1 / 9)", ans: "13.6 * Z * Z / 4", d1: "13.6 / 4", d2: "Ep", d3: "13.6 * Z * Z", d4: "13.6 * Z / 4" },
          unit: "eV", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[4],
          text: X((w) => w("Tek elektronlu, hidrojene benzer bir iyonda elektronun n = 3 düzeyinden n = 2 düzeyine inerken yaydığı fotonun enerjisi {=Ep:2} eV ölçülüyor. Aynı iyonun elektronu n = 2 düzeyindeyken onu iyondan koparmak için gereken en az enerji kaç eV'tur? (E<sub>n</sub> = −13,6·Z² / n² eV)",
            "In a one-electron, hydrogen-like ion, the photon emitted when the electron drops from level n = 3 to level n = 2 is measured to have an energy of {=Ep:2} eV. What is the least energy needed to remove the electron from the same ion while it is in level n = 2, in eV? (E<sub>n</sub> = −13.6·Z² / n² eV)",
            "Bei einem Ein-Elektron-Ion, das dem Wasserstoff ähnelt, wird für das beim Übergang vom Niveau n = 3 zum Niveau n = 2 ausgesandte Photon eine Energie von {=Ep:2} eV gemessen. Welche Mindestenergie in eV ist nötig, um das Elektron desselben Ions aus dem Niveau n = 2 zu lösen? (E<sub>n</sub> = −13,6·Z² / n² eV)")),
          steps: X((w) => [
            w("Önce iyonun Z'sini bul: E = 13,6·Z²·(1/4 − 1/9) → Z² = {=Ep:2} / {=13.6*(1/4-1/9):3} ≈ {=Z*Z:0} → Z = {Z}.", "First find Z of the ion: E = 13.6·Z²·(1/4 − 1/9) → Z² = {=Ep:2} / {=13.6*(1/4-1/9):3} ≈ {=Z*Z:0} → Z = {Z}.", "Bestimme zuerst Z des Ions: E = 13,6·Z²·(1/4 − 1/9) → Z² = {=Ep:2} / {=13.6*(1/4-1/9):3} ≈ {=Z*Z:0} → Z = {Z}."),
            w("Sonra n = 2 düzeyinden iyonlaşma: E<sub>i</sub> = 13,6·Z² / 2² = 13,6 · {=Z*Z:0} / 4 = {=13.6*Z*Z/4:2} eV.", "Then ionization from level n = 2: E<sub>i</sub> = 13.6·Z² / 2² = 13.6 · {=Z*Z:0} / 4 = {=13.6*Z*Z/4:2} eV.", "Dann die Ionisation aus dem Niveau n = 2: E<sub>i</sub> = 13,6·Z² / 2² = 13,6 · {=Z*Z:0} / 4 = {=13.6*Z*Z/4:2} eV."),
          ]) },
        { // k5: n → 2 → 1 basamaklı iniş, iki fotonun dalga boyu farkı
          vars: { ni: { values: [3, 4, 5] }, la: "1240 / (13.6 * (1 / 4 - 1 / (ni * ni)))", lb: "1240 / (13.6 * 0.75)", ans: "la - lb", d1: "la", d2: "la + lb", d3: "1240 / (13.6 * (1 - 1 / (ni * ni)))", d4: "la - 1240 / 13.6" },
          unit: "nm", answer: "ans", decimals: 0, distractors: ["d1", "d2", "d3", "d4"], figure: figs[5],
          text: X((w) => w("Uyarılmış bir hidrojen atomunda elektron n = {ni} düzeyinden önce n = 2 düzeyine, oradan da n = 1 düzeyine inerek iki ayrı foton yayıyor. Bu iki fotonun dalga boyları arasındaki fark kaç nm'dir? (E<sub>n</sub> = −13,6 / n² eV, h·c = 1240 eV·nm)",
            "In an excited hydrogen atom the electron drops first from level n = {ni} to level n = 2 and then to level n = 1, emitting two separate photons. What is the difference between the wavelengths of these two photons, in nm? (E<sub>n</sub> = −13.6 / n² eV, h·c = 1240 eV·nm)",
            "In einem angeregten Wasserstoffatom fällt das Elektron zuerst vom Niveau n = {ni} auf das Niveau n = 2 und dann auf das Niveau n = 1 und sendet dabei zwei getrennte Photonen aus. Welchen Unterschied in nm haben die Wellenlängen dieser beiden Photonen? (E<sub>n</sub> = −13,6 / n² eV, h·c = 1240 eV·nm)")),
          steps: X((w) => [
            w("Birinci foton ({ni} → 2): E = 13,6·(1/4 − 1/{ni}²) = {=13.6*(1/4-1/(ni*ni)):3} eV → λ = 1240 / E ≈ {=1240/(13.6*(1/4-1/(ni*ni))):0} nm.", "First photon ({ni} → 2): E = 13.6·(1/4 − 1/{ni}²) = {=13.6*(1/4-1/(ni*ni)):3} eV → λ = 1240 / E ≈ {=1240/(13.6*(1/4-1/(ni*ni))):0} nm.", "Erstes Photon ({ni} → 2): E = 13,6·(1/4 − 1/{ni}²) = {=13.6*(1/4-1/(ni*ni)):3} eV → λ = 1240 / E ≈ {=1240/(13.6*(1/4-1/(ni*ni))):0} nm."),
            w("İkinci foton (2 → 1): E = 13,6·(1 − 1/4) = 10,2 eV → λ = 1240 / 10,2 ≈ {=1240/10.2:0} nm.", "Second photon (2 → 1): E = 13.6·(1 − 1/4) = 10.2 eV → λ = 1240 / 10.2 ≈ {=1240/10.2:0} nm.", "Zweites Photon (2 → 1): E = 13,6·(1 − 1/4) = 10,2 eV → λ = 1240 / 10,2 ≈ {=1240/10.2:0} nm."),
            w("Fark: {=1240/(13.6*(1/4-1/(ni*ni))):0} − {=1240/10.2:0} ≈ {=1240/(13.6*(1/4-1/(ni*ni)))-1240/(13.6*0.75):0} nm.", "Difference: {=1240/(13.6*(1/4-1/(ni*ni))):0} − {=1240/10.2:0} ≈ {=1240/(13.6*(1/4-1/(ni*ni)))-1240/(13.6*0.75):0} nm.", "Unterschied: {=1240/(13.6*(1/4-1/(ni*ni))):0} − {=1240/10.2:0} ≈ {=1240/(13.6*(1/4-1/(ni*ni)))-1240/(13.6*0.75):0} nm."),
          ]) },
      ],
    });
  }

  // ---------- fiz12-atom-nukleer-enerji-kolay: çekirdek tepkimesinde bilinmeyen ürün (beş düzenek) ----------
  { // aile atom-nukleer-enerji
    const { X, FC, L3 } = QB.ORTAK;
    const yar = (A) => (A === 1 ? 9.5 : Math.max(15, 5 + 2.4 * Math.cbrt(A)));
    const dizi = (f, liste, x0, x1, y) => {
      const w = liste.reduce((t, e) => t + 2 * yar(e[0]) + 4, 0); let x = (x0 + x1) / 2 - w / 2, out = [];
      liste.forEach((e, i) => { const r = yar(e[0]); out.push(f.circle(x + r, y, r), f.text(x + r, y, e[1], { size: 8, cls: "b" })); x += 2 * r + 4; });
      return out;
    };
    const sema = (f, giren, urun, ad) => { const s = f.svg(340, 150); s.add(...dizi(f, giren, 8, 140, 70), f.arrow(146, 70, 190, 70, "acc", 8), ...dizi(f, urun, 196, 336, 70), f.text(170, 136, ad, { halo: true, cls: "mut" })); return s; };
    const ss = (n) => ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"].reduce((t, d, i) => t.split(String(i)).join(d), String(n));
    const pick = (v, tr) => tr[v.sw];
    const figs = {
      1: (v, f) => { const nn = []; for (let i = 0; i < v.nf; i++) nn.push([1, "n"]); return sema(f, [[1, "n"], [235, "²³⁵U"]], [[v.ABa, "Ba"], [92, "X"], ...nn], FC(f, "uranyum-235 fisyonu", "uranium-235 fission", "Spaltung von Uran-235")); },
      2: (v, f) => sema(f, [[12, "¹²C"], [12, "¹²C"]], [[20, v.sw === 0 ? "X" : "X"], [v.sw === 0 ? 4 : 1, v.sw === 0 ? "⁴He" : "¹H"]], FC(f, "karbon-12 füzyonu", "carbon-12 fusion", "Fusion von Kohlenstoff-12")),
      3: (v, f) => sema(f, [[v.A0, pick(v, ["²³⁸U", "²²⁶Ra", "²¹⁰Po"])]], [[v.A0 - 4, "X"], [4, "⁴He"]], FC(f, "alfa bozunumu", "alpha decay", "Alphazerfall")),
      4: (v, f) => sema(f, [[v.A0, pick(v, ["¹³¹I", "¹³⁷Cs", "⁹⁰Sr"])]], [[v.A0, "X"], [1, "e⁻"], [1, "ν̄"]], FC(f, "beta-eksi bozunumu", "beta-minus decay", "Beta-minus-Zerfall")),
      5: (v, f) => sema(f, [[1, "n"], [v.A0, pick(v, ["⁵⁹Co", "¹¹⁵In", "¹⁹⁷Au"])]], [[v.A0 + 1, "X"]], FC(f, "nötron yakalaması", "neutron capture", "Neutroneneinfang")),
    };
    const dis = { d1: "A", d2: "ans + 1", d3: "ans - 1", d4: "ans - 2" };
    const st = (tr, en, de) => X((w) => [w(tr[0], en[0], de[0]), w(tr[1], en[1], de[1]), w(tr[2], en[2], de[2])]);
    const ayni = (a, b) => b;
    QB.add({
      id: "fiz12-atom-nukleer-enerji-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
      aile: "atom-nukleer-enerji", outcome: "FİZ.12.4.8",
      unit: "", decimals: 0, answer: "ans", distractors: ["d1", "d2", "d3", "d4"],
      scenarios: [
        { // k1: fisyon, X çekirdeğinin nötron sayısı
          vars: { ABa: { values: [140, 141, 142] }, nf: "if(ABa == 142, 2, 3)", A: "236 - ABa - nf", Z: "92 - 56", ans: "A - Z", ...dis }, figure: figs[1],
          text: X((w) => w("Bir reaktörde bir nötron uranyum-235 (²³⁵₉₂U) çekirdeğince yakalanıyor ve oluşan çekirdek baryum-{ABa} (Z = 56), X çekirdeği ve {nf} serbest nötrona bölünüyor. X çekirdeğinin nötron sayısı kaçtır? (Kütle numarası ve atom numarası korunur.)",
            "In a reactor a neutron is captured by a uranium-235 (²³⁵₉₂U) nucleus and the resulting nucleus splits into barium-{ABa} (Z = 56), a nucleus X and {nf} free neutrons. How many neutrons does nucleus X have? (Mass number and atomic number are conserved.)",
            "In einem Reaktor fängt ein Uran-235-Kern (²³⁵₉₂U) ein Neutron ein, und der entstehende Kern spaltet sich in Barium-{ABa} (Z = 56), einen Kern X und {nf} freie Neutronen. Wie viele Neutronen hat der Kern X? (Massenzahl und Ordnungszahl bleiben erhalten.)")),
          steps: st(["Girenler: 235 + 1 = 236 nükleon, Z = 92. A korunur: A<sub>X</sub> = 236 − {ABa} − {nf} = {=236-ABa-nf:0}.", "Z korunur: Z<sub>X</sub> = 92 − 56 = 36 (nötronların Z'si 0).", "Nötron sayısı N = A − Z = {=236-ABa-nf:0} − 36 = {=236-ABa-nf-36:0}."], ["Reactants: 235 + 1 = 236 nucleons, Z = 92. A is conserved: A<sub>X</sub> = 236 − {ABa} − {nf} = {=236-ABa-nf:0}.", "Z is conserved: Z<sub>X</sub> = 92 − 56 = 36 (neutrons have Z = 0).", "Neutron number N = A − Z = {=236-ABa-nf:0} − 36 = {=236-ABa-nf-36:0}."], ["Edukte: 235 + 1 = 236 Nukleonen, Z = 92. A bleibt erhalten: A<sub>X</sub> = 236 − {ABa} − {nf} = {=236-ABa-nf:0}.", "Z bleibt erhalten: Z<sub>X</sub> = 92 − 56 = 36 (Neutronen haben Z = 0).", "Neutronenzahl N = A − Z = {=236-ABa-nf:0} − 36 = {=236-ABa-nf-36:0}."]) },
        { // k2: karbon-12 füzyonu
          vars: { sw: { values: [0, 1] }, A: "if(sw == 0, 20, 23)", Z: "if(sw == 0, 10, 11)", ans: "A - Z", ...dis }, figure: figs[2],
          text: X((w) => w("Yıldızların evriminde iki karbon-12 (¹²₆C) çekirdeği kaynaşıyor: ¹²C + ¹²C → X + {if:sw == 0|⁴₂He (alfa parçacığı)|¹₁H (proton)}. Oluşan X çekirdeğinin nötron sayısı kaçtır? (Kütle numarası ve atom numarası korunur.)",
            "In the evolution of stars two carbon-12 (¹²₆C) nuclei fuse: ¹²C + ¹²C → X + {if:sw == 0|⁴₂He (alpha particle)|¹₁H (proton)}. How many neutrons does the resulting nucleus X have? (Mass number and atomic number are conserved.)",
            "In der Entwicklung von Sternen verschmelzen zwei Kohlenstoff-12-Kerne (¹²₆C): ¹²C + ¹²C → X + {if:sw == 0|⁴₂He (Alphateilchen)|¹₁H (Proton)}. Wie viele Neutronen hat der entstehende Kern X? (Massenzahl und Ordnungszahl bleiben erhalten.)")),
          steps: st(["Girenler: A = 12 + 12 = 24, Z = 6 + 6 = 12. A korunur: A<sub>X</sub> = 24 − {if:sw == 0|4|1} = {A}.", "Z korunur: Z<sub>X</sub> = 12 − {if:sw == 0|2|1} = {Z}.", "Nötron sayısı N = A − Z = {A} − {Z} = {=A-Z:0}."], ["Reactants: A = 12 + 12 = 24, Z = 6 + 6 = 12. A is conserved: A<sub>X</sub> = 24 − {if:sw == 0|4|1} = {A}.", "Z is conserved: Z<sub>X</sub> = 12 − {if:sw == 0|2|1} = {Z}.", "Neutron number N = A − Z = {A} − {Z} = {=A-Z:0}."], ["Edukte: A = 12 + 12 = 24, Z = 6 + 6 = 12. A bleibt erhalten: A<sub>X</sub> = 24 − {if:sw == 0|4|1} = {A}.", "Z bleibt erhalten: Z<sub>X</sub> = 12 − {if:sw == 0|2|1} = {Z}.", "Neutronenzahl N = A − Z = {A} − {Z} = {=A-Z:0}."]) },
        { // k3: alfa bozunumu
          vars: { sw: { values: [0, 1, 2] }, A0: "if(sw == 0, 238, if(sw == 1, 226, 210))", Z0: "if(sw == 0, 92, if(sw == 1, 88, 84))", A: "A0 - 4", Z: "Z0 - 2", ans: "A - Z", ...dis }, figure: figs[3],
          text: X((w) => w("Bir radyoaktif {if:sw == 0|uranyum-238 (²³⁸₉₂U)|{if:sw == 1|radyum-226 (²²⁶₈₈Ra)|polonyum-210 (²¹⁰₈₄Po)}} çekirdeği bir alfa parçacığı (⁴₂He) yayarak X çekirdeğine bozunuyor. X çekirdeğinin nötron sayısı kaçtır?",
            "A radioactive {if:sw == 0|uranium-238 (²³⁸₉₂U)|{if:sw == 1|radium-226 (²²⁶₈₈Ra)|polonium-210 (²¹⁰₈₄Po)}} nucleus decays into a nucleus X by emitting an alpha particle (⁴₂He). How many neutrons does nucleus X have?",
            "Ein radioaktiver {if:sw == 0|Uran-238-Kern (²³⁸₉₂U)|{if:sw == 1|Radium-226-Kern (²²⁶₈₈Ra)|Polonium-210-Kern (²¹⁰₈₄Po)}} zerfällt unter Aussendung eines Alphateilchens (⁴₂He) in einen Kern X. Wie viele Neutronen hat der Kern X?")),
          steps: st(["Alfa parçacığı 4 nükleon ve 2 proton taşır. A<sub>X</sub> = {A0} − 4 = {A}.", "Z<sub>X</sub> = {Z0} − 2 = {Z}.", "Nötron sayısı N = A − Z = {A} − {Z} = {=A-Z:0}."], ["The alpha particle carries 4 nucleons and 2 protons. A<sub>X</sub> = {A0} − 4 = {A}.", "Z<sub>X</sub> = {Z0} − 2 = {Z}.", "Neutron number N = A − Z = {A} − {Z} = {=A-Z:0}."], ["Das Alphateilchen trägt 4 Nukleonen und 2 Protonen. A<sub>X</sub> = {A0} − 4 = {A}.", "Z<sub>X</sub> = {Z0} − 2 = {Z}.", "Neutronenzahl N = A − Z = {A} − {Z} = {=A-Z:0}."]) },
        { // k4: beta-eksi bozunumu
          vars: { sw: { values: [0, 1, 2] }, A0: "if(sw == 0, 131, if(sw == 1, 137, 90))", Z0: "if(sw == 0, 53, if(sw == 1, 55, 38))", A: "A0", Z: "Z0 + 1", ans: "A - Z", ...dis }, figure: figs[4],
          text: X((w) => w("Bir radyoaktif atık deposunda bulunan {if:sw == 0|iyot-131 (¹³¹₅₃I)|{if:sw == 1|sezyum-137 (¹³⁷₅₅Cs)|stronsiyum-90 (⁹⁰₃₈Sr)}} çekirdeği β⁻ bozunumu yaparak (bir elektron ve bir antinötrino yayarak) X çekirdeğine dönüşüyor. X çekirdeğinin nötron sayısı kaçtır?",
            "A {if:sw == 0|iodine-131 (¹³¹₅₃I)|{if:sw == 1|caesium-137 (¹³⁷₅₅Cs)|strontium-90 (⁹⁰₃₈Sr)}} nucleus, stored in a radioactive waste store, turns into a nucleus X by β⁻ decay (emitting an electron and an antineutrino). How many neutrons does nucleus X have?",
            "Ein {if:sw == 0|Iod-131-Kern (¹³¹₅₃I)|{if:sw == 1|Caesium-137-Kern (¹³⁷₅₅Cs)|Strontium-90-Kern (⁹⁰₃₈Sr)}}, der in einem Lager für radioaktive Abfälle gelagert wird, wandelt sich durch β⁻-Zerfall (unter Aussendung eines Elektrons und eines Antineutrinos) in einen Kern X um. Wie viele Neutronen hat der Kern X?")),
          steps: st(["β⁻ bozunumunda bir nötron protona dönüşür; kütle numarası değişmez: A<sub>X</sub> = {A0}.", "Atom numarası bir artar: Z<sub>X</sub> = {Z0} + 1 = {Z}.", "Nötron sayısı N = A − Z = {A} − {Z} = {=A-Z:0}."], ["In β⁻ decay a neutron turns into a proton; the mass number does not change: A<sub>X</sub> = {A0}.", "The atomic number rises by one: Z<sub>X</sub> = {Z0} + 1 = {Z}.", "Neutron number N = A − Z = {A} − {Z} = {=A-Z:0}."], ["Beim β⁻-Zerfall wandelt sich ein Neutron in ein Proton um; die Massenzahl ändert sich nicht: A<sub>X</sub> = {A0}.", "Die Ordnungszahl steigt um eins: Z<sub>X</sub> = {Z0} + 1 = {Z}.", "Neutronenzahl N = A − Z = {A} − {Z} = {=A-Z:0}."]) },
        { // k5: nötron yakalama
          vars: { sw: { values: [0, 1, 2] }, A0: "if(sw == 0, 59, if(sw == 1, 115, 197))", Z0: "if(sw == 0, 27, if(sw == 1, 49, 79))", A: "A0 + 1", Z: "Z0", ans: "A - Z", ...dis }, figure: figs[5],
          text: X((w) => w("Bir reaktörde nötron akısına tutulan {if:sw == 0|kobalt-59 (⁵⁹₂₇Co)|{if:sw == 1|indiyum-115 (¹¹⁵₄₉In)|altın-197 (¹⁹⁷₇₉Au)}} çekirdeği bir nötron yakalıyor ve X çekirdeğine dönüşüyor (başka parçacık yayılmıyor). X çekirdeğinin nötron sayısı kaçtır?",
            "A {if:sw == 0|cobalt-59 (⁵⁹₂₇Co)|{if:sw == 1|indium-115 (¹¹⁵₄₉In)|gold-197 (¹⁹⁷₇₉Au)}} nucleus placed in the neutron flux of a reactor captures a neutron and turns into a nucleus X (no other particle is emitted). How many neutrons does nucleus X have?",
            "Ein {if:sw == 0|Cobalt-59-Kern (⁵⁹₂₇Co)|{if:sw == 1|Indium-115-Kern (¹¹⁵₄₉In)|Gold-197-Kern (¹⁹⁷₇₉Au)}} im Neutronenfluss eines Reaktors fängt ein Neutron ein und wird zu einem Kern X (es wird kein weiteres Teilchen ausgesandt). Wie viele Neutronen hat der Kern X?")),
          steps: st(["Nötron yakalamada çekirdeğe bir nükleon eklenir: A<sub>X</sub> = {A0} + 1 = {A}.", "Nötronun yükü yoktur; atom numarası değişmez: Z<sub>X</sub> = {Z0}.", "Nötron sayısı N = A − Z = {A} − {Z} = {=A-Z:0}."], ["In neutron capture one nucleon is added to the nucleus: A<sub>X</sub> = {A0} + 1 = {A}.", "The neutron has no charge; the atomic number does not change: Z<sub>X</sub> = {Z0}.", "Neutron number N = A − Z = {A} − {Z} = {=A-Z:0}."], ["Beim Neutroneneinfang kommt ein Nukleon zum Kern hinzu: A<sub>X</sub> = {A0} + 1 = {A}.", "Das Neutron ist ungeladen; die Ordnungszahl ändert sich nicht: Z<sub>X</sub> = {Z0}.", "Neutronenzahl N = A − Z = {A} − {Z} = {=A-Z:0}."]) },
      ],
    });
  }

  // ---------- fiz12-atom-nukleer-enerji-zor: nükleer enerji, iki adım (bağlanma enerjilerinden Q, güçten yakıt tüketimi) ----------
  { // aile atom-nukleer-enerji
    const { X, FC, L3 } = QB.ORTAK;
    const yar = (A) => (A === 1 ? 9.5 : Math.max(15, 5 + 2.4 * Math.cbrt(A)));
    const dizi = (f, liste, x0, x1, y) => {
      const w = liste.reduce((t, e) => t + 2 * yar(e[0]) + 4, 0); let x = (x0 + x1) / 2 - w / 2, out = [];
      liste.forEach((e, i) => { const r = yar(e[0]); out.push(f.circle(x + r, y, r), f.text(x + r, y, e[1], { size: 8, cls: "b" })); x += 2 * r + 4; });
      return out;
    };
    const figs = {
      1: (v, f) => { const s = f.svg(340, 150); s.add(...dizi(f, [[1, "n"], [235, "²³⁵U"]], 10, 140, 66), f.arrow(146, 66, 190, 66, "acc", 8), ...dizi(f, [[141, "¹⁴¹Ba"], [92, "⁹²Kr"], [1, "n"], [1, "n"], [1, "n"]], 196, 336, 66),
        f.text(170, 118, "B/A: U-235 " + f.n(v.bU) + ", Ba-141 " + f.n(v.b1) + ", Kr-92 " + f.n(v.b2) + " MeV", { halo: true, size: 11 }), f.text(170, 138, FC(f, "nükleon başına bağlanma enerjisi", "binding energy per nucleon", "Bindungsenergie pro Nukleon"), { halo: true, cls: "mut", size: 11 })); return s; },
      2: (v, f) => { const s = f.svg(340, 150); s.add(...dizi(f, [[2, "²H"], [3, "³H"]], 10, 140, 66), f.arrow(146, 66, 190, 66, "acc", 8), ...dizi(f, [[4, "⁴He"], [1, "n"]], 196, 336, 66),
        f.text(170, 118, "B/A: H-2 " + f.n(v.bD) + ", H-3 " + f.n(v.bT) + ", He-4 " + f.n(v.bH) + " MeV", { halo: true, size: 11 }), f.text(170, 138, FC(f, "nükleon başına bağlanma enerjisi", "binding energy per nucleon", "Bindungsenergie pro Nukleon"), { halo: true, cls: "mut", size: 11 })); return s; },
      3: (v, f) => { const s = f.svg(340, 150); s.add(f.rect(24, 40, 80, 60, "obj", 6), f.text(64, 66, "²³⁵U", { cls: "b" }), f.text(64, 84, FC(f, "yakıt", "fuel", "Brennstoff"), { size: 10, cls: "mut" }), f.line(104, 70, 150, 70, "ln thick"), f.rect(150, 40, 90, 60, "ghost", 6), f.text(195, 66, "P = " + f.n(v.P) + " MW", { size: 12 }), f.text(195, 84, FC(f, "ısıl güç", "thermal power", "Wärmeleistung"), { size: 10, cls: "mut" }),
        f.text(170, 130, FC(f, "her fisyon 200 MeV verir", "each fission releases 200 MeV", "jede Spaltung setzt 200 MeV frei"), { halo: true, cls: "mut" })); return s; },
      4: (v, f) => { const s = f.svg(340, 150); s.add(f.circle(50, 60, 34), f.text(50, 60, FC(f, "yıldız", "star", "Stern"), { cls: "b" }), f.text(50, 112, "P = " + f.n(v.Pq) + "·10²⁶ W", { halo: true, size: 11 }), f.arrow(90, 60, 128, 60, "acc", 8), ...dizi(f, [[1, "¹H"], [1, "¹H"], [1, "¹H"], [1, "¹H"]], 132, 224, 60), f.arrow(228, 60, 258, 60, "acc", 8), ...dizi(f, [[4, "⁴He"]], 262, 332, 60),
        f.text(200, 112, FC(f, "her dönüşüm 26,7 MeV verir", "each conversion releases 26.7 MeV", "jede Umwandlung setzt 26,7 MeV frei"), { halo: true, cls: "mut", size: 11 })); return s; },
      5: (v, f) => { const s = f.svg(340, 150); s.add(...dizi(f, [[1, "n"], [6, "⁶Li"]], 10, 140, 66), f.arrow(146, 66, 190, 66, "acc", 8), ...dizi(f, [[4, "⁴He"], [3, "³H"]], 196, 336, 66),
        f.text(170, 118, "B/A: Li-6 " + f.n(v.bL) + ", He-4 " + f.n(v.bH) + ", H-3 " + f.n(v.bT) + " MeV", { halo: true, size: 11 }), f.text(170, 138, FC(f, "nükleon başına bağlanma enerjisi", "binding energy per nucleon", "Bindungsenergie pro Nukleon"), { halo: true, cls: "mut", size: 11 })); return s; },
    };
    QB.add({
      id: "fiz12-atom-nukleer-enerji-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
      aile: "atom-nukleer-enerji", outcome: "FİZ.12.4.8",
      decimals: 2, unit: "",
      scenarios: [
        { // k1: U-235 fisyonu, bağlanma enerjilerinden Q
          vars: { bU: { values: [7.58, 7.59, 7.60] }, b1: { values: [8.32, 8.33, 8.34] }, b2: { values: [8.50, 8.51, 8.52] }, ans: "141 * b1 + 92 * b2 - 235 * bU", d1: "141 * b1 + 92 * b2", d2: "235 * bU", d3: "b1 + b2 - bU", d4: "235 * (b1 + b2) / 2 - 235 * bU" },
          unit: "MeV", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[1],
          text: X((w) => w("Bir reaktörde uranyum-235 çekirdeği bir nötronla bölünerek baryum-141, kripton-92 ve üç nötron veriyor. Nükleon başına bağlanma enerjileri: ²³⁵U için {bU} MeV, ¹⁴¹Ba için {b1} MeV, ⁹²Kr için {b2} MeV (nötron serbest olduğundan bağlanma enerjisi sıfırdır). Bir fisyonda açığa çıkan enerji kaç MeV'tir?",
            "In a reactor a uranium-235 nucleus is split by a neutron into barium-141, krypton-92 and three neutrons. The binding energies per nucleon are {bU} MeV for ²³⁵U, {b1} MeV for ¹⁴¹Ba and {b2} MeV for ⁹²Kr (a free neutron has zero binding energy). How much energy is released in one fission, in MeV?",
            "In einem Reaktor wird ein Uran-235-Kern durch ein Neutron in Barium-141, Krypton-92 und drei Neutronen gespalten. Die Bindungsenergien pro Nukleon betragen {bU} MeV für ²³⁵U, {b1} MeV für ¹⁴¹Ba und {b2} MeV für ⁹²Kr (ein freies Neutron hat die Bindungsenergie null). Wie viel Energie in MeV wird bei einer Spaltung frei?")),
          steps: X((w) => [
            w("Toplam bağlanma enerjileri (B = nükleon sayısı · B/A): ²³⁵U: 235·{bU} = {=235*bU:2} MeV; ¹⁴¹Ba: 141·{b1} = {=141*b1:2} MeV; ⁹²Kr: 92·{b2} = {=92*b2:2} MeV.", "Total binding energies (B = nucleon number · B/A): ²³⁵U: 235·{bU} = {=235*bU:2} MeV; ¹⁴¹Ba: 141·{b1} = {=141*b1:2} MeV; ⁹²Kr: 92·{b2} = {=92*b2:2} MeV.", "Gesamte Bindungsenergien (B = Nukleonenzahl · B/A): ²³⁵U: 235·{bU} = {=235*bU:2} MeV; ¹⁴¹Ba: 141·{b1} = {=141*b1:2} MeV; ⁹²Kr: 92·{b2} = {=92*b2:2} MeV."),
            w("Açığa çıkan enerji, ürünlerin toplam bağlanma enerjisi eksi giren çekirdeğinki: Q = {=141*b1:2} + {=92*b2:2} − {=235*bU:2} = {=141*b1+92*b2-235*bU:2} MeV.", "The released energy is the total binding energy of the products minus that of the initial nucleus: Q = {=141*b1:2} + {=92*b2:2} − {=235*bU:2} = {=141*b1+92*b2-235*bU:2} MeV.", "Die freigesetzte Energie ist die gesamte Bindungsenergie der Produkte minus die des Ausgangskerns: Q = {=141*b1:2} + {=92*b2:2} − {=235*bU:2} = {=141*b1+92*b2-235*bU:2} MeV."),
          ]) },
        { // k2: D+T, bağlanma enerjilerinden Q
          vars: { bD: { values: [1.11, 1.12] }, bT: { values: [2.82, 2.83, 2.84] }, bH: { values: [7.06, 7.07, 7.08] }, ans: "4 * bH - 2 * bD - 3 * bT", d1: "4 * bH", d2: "2 * bD + 3 * bT", d3: "bH - bD - bT", d4: "4 * bH - bD - bT" },
          unit: "MeV", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[2],
          text: X((w) => w("Bir tokamak deneyinde döteryum (²H) ve trityum (³H) çekirdekleri kaynaşarak helyum-4 ve bir nötron oluşturuyor. Nükleon başına bağlanma enerjileri: ²H için {bD} MeV, ³H için {bT} MeV, ⁴He için {bH} MeV. Bir füzyonda açığa çıkan enerji kaç MeV'tir?",
            "In a tokamak experiment, deuterium (²H) and tritium (³H) nuclei fuse to form helium-4 and a neutron. The binding energies per nucleon are {bD} MeV for ²H, {bT} MeV for ³H and {bH} MeV for ⁴He. How much energy is released in one fusion, in MeV?",
            "In einem Tokamak-Experiment verschmelzen Deuterium- (²H) und Tritiumkerne (³H) zu Helium-4 und einem Neutron. Die Bindungsenergien pro Nukleon betragen {bD} MeV für ²H, {bT} MeV für ³H und {bH} MeV für ⁴He. Wie viel Energie in MeV wird bei einer Fusion frei?")),
          steps: X((w) => [
            w("Toplam bağlanma enerjileri: ²H: 2·{bD} = {=2*bD:2} MeV; ³H: 3·{bT} = {=3*bT:2} MeV; ⁴He: 4·{bH} = {=4*bH:2} MeV.", "Total binding energies: ²H: 2·{bD} = {=2*bD:2} MeV; ³H: 3·{bT} = {=3*bT:2} MeV; ⁴He: 4·{bH} = {=4*bH:2} MeV.", "Gesamte Bindungsenergien: ²H: 2·{bD} = {=2*bD:2} MeV; ³H: 3·{bT} = {=3*bT:2} MeV; ⁴He: 4·{bH} = {=4*bH:2} MeV."),
            w("Q = ürünlerin B'si − girenlerin B'si = {=4*bH:2} − ({=2*bD:2} + {=3*bT:2}) = {=4*bH-2*bD-3*bT:2} MeV (nötronun B'si 0).", "Q = B of products − B of reactants = {=4*bH:2} − ({=2*bD:2} + {=3*bT:2}) = {=4*bH-2*bD-3*bT:2} MeV (the neutron has B = 0).", "Q = B der Produkte − B der Edukte = {=4*bH:2} − ({=2*bD:2} + {=3*bT:2}) = {=4*bH-2*bD-3*bT:2} MeV (das Neutron hat B = 0)."),
          ]) },
        { // k3: reaktör gücünden günlük uranyum-235 tüketimi
          vars: { P: { values: [1000, 2000, 3000] }, nf: "P * 1000000 * 86400 / (200 * 0.00000000000016)", ans: "nf / (6 * pow(10, 23)) * 235 / 1000", d1: "nf / (6 * pow(10, 23)) * 235", d2: "nf / (6 * pow(10, 23)) * 235 / 1000 / 10", d3: "nf / (6 * pow(10, 23)) * 235 / 1000 * 10", d4: "P * 1000000 * 86400 / (200 * 0.00000000000016) / (6 * pow(10, 23)) * 235 / 2000" },
          unit: L3("kg/gün", "kg/day", "kg/Tag"), answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[3],
          text: X((w) => w("Bir nükleer santralin reaktörü sürekli {P} MW ısıl güç üretiyor. Her uranyum-235 fisyonu 200 MeV açığa çıkarıyor ve fisyona giren çekirdekler tamamen uranyum-235'tir. Reaktörde bir günde (86 400 s) kaç kg uranyum-235 tükenir? (1 MeV = 1,6·10⁻¹³ J, N<sub>A</sub> = 6·10²³ mol⁻¹, uranyum-235'in molar kütlesi 235 g/mol)",
            "The reactor of a nuclear power plant continuously produces {P} MW of thermal power. Each uranium-235 fission releases 200 MeV and the nuclei undergoing fission are entirely uranium-235. How many kg of uranium-235 are used up in the reactor in one day (86 400 s)? (1 MeV = 1.6·10⁻¹³ J, N<sub>A</sub> = 6·10²³ mol⁻¹, molar mass of uranium-235 is 235 g/mol)",
            "Der Reaktor eines Kernkraftwerks erzeugt dauernd {P} MW Wärmeleistung. Jede Spaltung von Uran-235 setzt 200 MeV frei, und die gespaltenen Kerne sind ausschließlich Uran-235. Wie viele kg Uran-235 werden im Reaktor an einem Tag (86 400 s) verbraucht? (1 MeV = 1,6·10⁻¹³ J, N<sub>A</sub> = 6·10²³ mol⁻¹, molare Masse von Uran-235: 235 g/mol)")),
          steps: X((w) => [
            w("Bir fisyonun enerjisi: 200 MeV = 200 · 1,6·10⁻¹³ = 3,2·10⁻¹¹ J. Bir günde üretilen enerji: {P}·10⁶ W · 86 400 s = {=P*86400/1000:1}·10⁹ J.", "Energy of one fission: 200 MeV = 200 · 1.6·10⁻¹³ = 3.2·10⁻¹¹ J. Energy produced in one day: {P}·10⁶ W · 86 400 s = {=P*86400/1000:1}·10⁹ J.", "Energie einer Spaltung: 200 MeV = 200 · 1,6·10⁻¹³ = 3,2·10⁻¹¹ J. An einem Tag erzeugte Energie: {P}·10⁶ W · 86 400 s = {=P*86400/1000:1}·10⁹ J."),
            w("Fisyon sayısı: N = toplam enerji / bir fisyonun enerjisi = {=P*1000000*86400/(200*0.00000000000016)/1e24:3}·10²⁴.", "Number of fissions: N = total energy / energy per fission = {=P*1000000*86400/(200*0.00000000000016)/1e24:3}·10²⁴.", "Anzahl der Spaltungen: N = Gesamtenergie / Energie je Spaltung = {=P*1000000*86400/(200*0.00000000000016)/1e24:3}·10²⁴."),
            w("Mol sayısı: N / N<sub>A</sub> = {=P*1000000*86400/(200*0.00000000000016)/(6*1e23):2} mol; kütle = mol · 235 g/mol = {=P*1000000*86400/(200*0.00000000000016)/(6*1e23)*235/1000:2} kg.", "Moles: N / N<sub>A</sub> = {=P*1000000*86400/(200*0.00000000000016)/(6*1e23):2} mol; mass = moles · 235 g/mol = {=P*1000000*86400/(200*0.00000000000016)/(6*1e23)*235/1000:2} kg.", "Stoffmenge: N / N<sub>A</sub> = {=P*1000000*86400/(200*0.00000000000016)/(6*1e23):2} mol; Masse = Mol · 235 g/mol = {=P*1000000*86400/(200*0.00000000000016)/(6*1e23)*235/1000:2} kg."),
          ]) },
        { // k4: Güneş'in saniyede tükettiği hidrojen
          vars: { Pq: { values: [3.0, 3.8, 4.5] }, nr: "Pq * pow(10, 26) / (26.7 * 0.00000000000016)", ans: "nr * 4 * 0.00000000000000000000000000166 / pow(10, 11)", d1: "nr * 0.00000000000000000000000000166 / pow(10, 11)", d2: "nr * 4 * 0.00000000000000000000000000166 / pow(10, 10)", d3: "nr * 4 * 0.00000000000000000000000000166 / pow(10, 12)", d4: "nr * 0.00000000000000000000000000166 * 8 / pow(10, 11)" },
          unit: L3("×10¹¹ kg/s", "×10¹¹ kg/s", "×10¹¹ kg/s"), answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[4],
          text: X((w) => w("Bir yıldızın ışıma gücü {Pq}·10²⁶ W'tır. Enerjisi, dört hidrojen çekirdeğinin bir helyum-4 çekirdeğine dönüşmesinden gelir ve her dönüşümde 26,7 MeV açığa çıkar. Yıldız her saniye kaç ×10¹¹ kg hidrojen tüketir? (1 MeV = 1,6·10⁻¹³ J, bir hidrojen çekirdeğinin kütlesi 1,66·10⁻²⁷ kg alınsın)",
            "A star radiates with a power of {Pq}·10²⁶ W. Its energy comes from four hydrogen nuclei being converted into one helium-4 nucleus, each conversion releasing 26.7 MeV. How many ×10¹¹ kg of hydrogen does the star consume every second? (1 MeV = 1.6·10⁻¹³ J; take the mass of a hydrogen nucleus as 1.66·10⁻²⁷ kg)",
            "Ein Stern strahlt mit einer Leistung von {Pq}·10²⁶ W. Seine Energie stammt aus der Umwandlung von vier Wasserstoffkernen in einen Helium-4-Kern, wobei jede Umwandlung 26,7 MeV freisetzt. Wie viele ×10¹¹ kg Wasserstoff verbraucht der Stern jede Sekunde? (1 MeV = 1,6·10⁻¹³ J; die Masse eines Wasserstoffkerns sei 1,66·10⁻²⁷ kg)")),
          steps: X((w) => [
            w("Bir dönüşümün enerjisi: 26,7 MeV = 26,7 · 1,6·10⁻¹³ = {=26.7*1.6/10:3}·10⁻¹² J. Saniyedeki dönüşüm sayısı: {Pq}·10²⁶ / ({=26.7*1.6/10:3}·10⁻¹²) = {=Pq*1e26/(26.7*1.6e-13)/1e37:2}·10³⁷.", "Energy of one conversion: 26.7 MeV = 26.7 · 1.6·10⁻¹³ = {=26.7*1.6/10:3}·10⁻¹² J. Conversions per second: {Pq}·10²⁶ / ({=26.7*1.6/10:3}·10⁻¹²) = {=Pq*1e26/(26.7*1.6e-13)/1e37:2}·10³⁷.", "Energie einer Umwandlung: 26,7 MeV = 26,7 · 1,6·10⁻¹³ = {=26.7*1.6/10:3}·10⁻¹² J. Umwandlungen pro Sekunde: {Pq}·10²⁶ / ({=26.7*1.6/10:3}·10⁻¹²) = {=Pq*1e26/(26.7*1.6e-13)/1e37:2}·10³⁷."),
            w("Her dönüşümde 4 hidrojen çekirdeği harcanır: m = {=Pq*1e26/(26.7*1.6e-13)/1e37:2}·10³⁷ · 4 · 1,66·10⁻²⁷ kg = {=Pq*1e26/(26.7*1.6e-13)*4*1.66e-27/1e11:2}·10¹¹ kg.", "Each conversion uses up 4 hydrogen nuclei: m = {=Pq*1e26/(26.7*1.6e-13)/1e37:2}·10³⁷ · 4 · 1.66·10⁻²⁷ kg = {=Pq*1e26/(26.7*1.6e-13)*4*1.66e-27/1e11:2}·10¹¹ kg.", "Jede Umwandlung verbraucht 4 Wasserstoffkerne: m = {=Pq*1e26/(26.7*1.6e-13)/1e37:2}·10³⁷ · 4 · 1,66·10⁻²⁷ kg = {=Pq*1e26/(26.7*1.6e-13)*4*1.66e-27/1e11:2}·10¹¹ kg."),
          ]) },
        { // k5: Li-6 + n → He-4 + H-3 (trityum üretimi), bağlanma enerjilerinden Q
          vars: { bL: { values: [5.32, 5.33, 5.34] }, bH: { values: [7.06, 7.07, 7.08] }, bT: { values: [2.82, 2.83, 2.84] }, ans: "4 * bH + 3 * bT - 6 * bL", d1: "4 * bH + 3 * bT", d2: "6 * bL", d3: "abs(4 * bH - 6 * bL)", d4: "bH + bT - bL" },
          unit: "MeV", answer: "ans", distractors: ["d1", "d2", "d3", "d4"], figure: figs[5],
          text: X((w) => w("Bir füzyon reaktörünün yakıtı olan trityum, lityum-6'nın bir nötronu soğurup helyum-4 ve trityuma bölünmesiyle üretiliyor. Nükleon başına bağlanma enerjileri: ⁶Li için {bL} MeV, ⁴He için {bH} MeV, ³H için {bT} MeV. Bir tepkimede açığa çıkan enerji kaç MeV'tir?",
            "Tritium, the fuel of a fusion reactor, is bred by a lithium-6 nucleus absorbing a neutron and splitting into helium-4 and tritium. The binding energies per nucleon are {bL} MeV for ⁶Li, {bH} MeV for ⁴He and {bT} MeV for ³H. How much energy is released in one reaction, in MeV?",
            "Tritium, der Brennstoff eines Fusionsreaktors, wird erzeugt, indem ein Lithium-6-Kern ein Neutron aufnimmt und in Helium-4 und Tritium zerfällt. Die Bindungsenergien pro Nukleon betragen {bL} MeV für ⁶Li, {bH} MeV für ⁴He und {bT} MeV für ³H. Wie viel Energie in MeV wird bei einer Reaktion frei?")),
          steps: X((w) => [
            w("Toplam bağlanma enerjileri: ⁶Li: 6·{bL} = {=6*bL:2} MeV; ⁴He: 4·{bH} = {=4*bH:2} MeV; ³H: 3·{bT} = {=3*bT:2} MeV.", "Total binding energies: ⁶Li: 6·{bL} = {=6*bL:2} MeV; ⁴He: 4·{bH} = {=4*bH:2} MeV; ³H: 3·{bT} = {=3*bT:2} MeV.", "Gesamte Bindungsenergien: ⁶Li: 6·{bL} = {=6*bL:2} MeV; ⁴He: 4·{bH} = {=4*bH:2} MeV; ³H: 3·{bT} = {=3*bT:2} MeV."),
            w("Q = ürünler − giren: {=4*bH:2} + {=3*bT:2} − {=6*bL:2} = {=4*bH+3*bT-6*bL:2} MeV (nötronun B'si 0).", "Q = products − reactant: {=4*bH:2} + {=3*bT:2} − {=6*bL:2} = {=4*bH+3*bT-6*bL:2} MeV (the neutron has B = 0).", "Q = Produkte − Edukt: {=4*bH:2} + {=3*bT:2} − {=6*bL:2} = {=4*bH+3*bT-6*bL:2} MeV (das Neutron hat B = 0)."),
          ]) },
      ],
    });
  }

})();
