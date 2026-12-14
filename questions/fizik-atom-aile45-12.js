// FİZİK · atom (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-atom-iyonlasma-enerji-acik: Bohr düzeylerinden iyonlaşma enerjisi (uyarılmış durum, iyonlaştıran foton, Z² ölçeği) ----------
  { // aile atom-iyonlasma-enerji (E_n = −13,6·Z²/n² eV, h·c = 1240 eV·nm; metinde verilir)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const BOHR = X((w) => w("(Hidrojen benzeri tek elektronlu bir yapıda E<sub>n</sub> = −13,6·Z²/n² eV; h·c = 1240 eV·nm)", "(For a one-electron, hydrogen-like system E<sub>n</sub> = −13.6·Z²/n² eV; h·c = 1240 eV·nm)", "(Für ein wasserstoffähnliches Ein-Elektronen-System gilt E<sub>n</sub> = −13,6·Z²/n² eV; h·c = 1240 eV·nm)"));
    // A45_foton: (x1,y1) → (x2,y2) dalgalı ışık oku
    const A45_foton = (f, x1, y1, x2, y2) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      let d = `M ${x1} ${y1}`;
      for (let t = 6; t <= L - 12; t += 6) { const q = (t / 6) % 2 ? 3 : -3; d += ` L ${(x1 + ux * t - uy * q).toFixed(1)} ${(y1 + uy * t + ux * q).toFixed(1)}`; }
      return f.path(d, "acc") + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, "acc", 7);
    };
    const figs = {
      1: (v, f) => { // hidrojen düzeyleri (n = 2…5 ve iyonlaşma sınırı E = 0) ölçekli; elektron n'de, sınıra ok
        const s = f.svg(340, 220), y0 = 20, H = 180, Y = (E) => y0 + H * (-E) / 3.6;
        const D = [[-3.4, "n = 2"], [-13.6 / 9, "n = 3"], [-0.85, "n = 4"], [-0.544, "n = 5"], [0, FC(f, "iyonlaşma", "ionization", "Ionisation")]];
        s.add(f.enerjiDuzeyleri({ x: 70, y: y0, w: 170, h: H, duzeyler: D, Emin: -3.6, Emax: 0, gecisler: [[v.n - 2, 4, "?"]], birim: "", fmt: (E) => (E === 0 ? "E = 0" : "") }),
          f.dot(110, Y(-13.6 / (v.n * v.n)), 4),
          f.text(14, 212, FC(f, "(n = 1 gösterilmedi)", "(n = 1 not shown)", "(n = 1 nicht gezeigt)"), { a: "start", cls: "mut", size: 10 }));
        return s;
      },
      2: (v, f) => { // tek elektronlu iyon, temel durum; XUV foton elektronu koparıyor
        const s = f.svg(340, 200), cx = 200, cy = 100;
        s.add(f.atomModeli(cx, cy, { n: 1, r0: 34, cekirdek: "+" + v.Z, elektron: [[1, 20]] }), A45_foton(f, 40, 40, cx - 36, cy - 10),
          f.text(30, 24, "λ = " + f.n(v.lam) + " nm", { a: "start", halo: true, size: 12 }), f.arrow(cx + 37, cy - 16, cx + 94, cy - 50, "ln", 8), f.circle(cx + 100, cy - 53, 4, "acc-head"),
          f.text(cx + 104, cy - 72, "K = ?", { halo: true, size: 12 }), f.text(cx, cy + 56, v.Z === 2 ? "He⁺" : "Li²⁺", { cls: "b", halo: true }));
        return s;
      },
      3: (v, f) => { // bilinmeyen Z: temel durumdaki iyonlaşma enerjisi ölçülmüş
        const s = f.svg(340, 200), cx = 120, cy = 100;
        s.add(f.atomModeli(cx, cy, { n: 2, r0: 30, dr: 34, cekirdek: "Z?", elektron: [[1, 40]] }),
          f.text(cx + 30, cy - 76, "n = 2", { a: "start", cls: "mut", size: 11 }), f.text(cx + 34, cy + 6, "n = 1", { a: "start", cls: "mut", size: 11 }),
          f.text(214, 60, FC(f, "ölçülen (n = 1):", "measured (n = 1):", "gemessen (n = 1):"), { a: "start", cls: "mut", size: 11 }),
          f.text(214, 80, "E_{iy} = " + f.n(v.Em) + " eV", { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // iki basamaklı lazer iyonlaştırma: 1. foton n = 1'den bilinmeyen düzeye, 2. foton ∞'a
        const s = f.svg(340, 210), y0 = 190, H = 170, Y = (E) => y0 - (E + 13.6) / 13.6 * H, yk = Y(-13.6 / (v.n * v.n));
        s.add(f.line(80, y0, 250, y0), f.line(80, Y(0), 250, Y(0)), f.line(80, yk, 250, yk, "dash"),
          f.text(256, y0, "n = 1", { a: "start" }), f.text(256, Y(0), FC(f, "iyonlaşma", "ionization", "Ionisation"), { a: "start" }), f.text(256, yk + 2, "n = ?", { a: "start" }),
          f.text(74, y0, "−13,6 eV", { a: "end", cls: "mut", size: 11 }), f.text(74, Y(0), "0", { a: "end", cls: "mut", size: 11 }),
          f.arrow(130, y0, 130, yk, "acc", 8), f.text(136, (y0 + yk) / 2, FC(f, "1. foton: ", "photon 1: ", "Photon 1: ") + f.n(v.E1) + " eV", { a: "start", halo: true, size: 11 }),
          f.arrow(200, yk, 200, Y(0), "acc", 8), f.text(194, Y(0) + 6 + (yk - Y(0)) / 2, "λ_2 = ?", { a: "end", halo: true, size: 11 }));
        return s;
      },
      5: (v, f) => { // uyarılmış hidrojen benzeri iyon: elektron n'de (yörünge ölçekli r ∝ n²/Z)
        const s = f.svg(340, 220), cx = 120, cy = 110, R = 18 + 2 * v.n * v.n / v.Z;
        s.add(f.circle(cx, cy, R, "ghost"), f.circle(cx, cy, 8, "lamp"), f.text(cx, cy, "+" + v.Z, { size: 10 }), f.circle(cx + R * 0.71, cy - R * 0.71, 4, "acc-head"),
          f.text(cx + R * 0.71 + 8, cy - R * 0.71 - 8, "n = " + v.n, { a: "start", halo: true, size: 12 }), f.arrow(cx + R * 0.71 + 6, cy - R * 0.71 + 8, 300, cy - R * 0.71 + 8, "ln", 8),
          f.text(300, cy - R * 0.71 + 24, FC(f, "serbest", "free", "frei"), { a: "end", cls: "mut", size: 11 }), f.text(cx, cy + R + 16, v.Z === 2 ? "He⁺" : "Li²⁺", { cls: "b", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-iyonlasma-enerji-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-iyonlasma-enerji", outcome: "FİZ.12.4.7",
      type: "yazili",
      parts: [
        P("eV", "Ei", 2, ["Bu atomu n = {n} durumundan iyonlaştırmak için gereken en küçük enerji kaç eV'tur?", "What is the minimum energy needed to ionize this atom from the state n = {n}, in eV?", "Welche Energie in eV ist mindestens nötig, um dieses Atom aus dem Zustand n = {n} zu ionisieren?"],
          ["İyonlaşma: elektron n = {n} düzeyinden n = ∞ (E = 0) düzeyine çıkar. E<sub>{n}</sub> = −13,6 / {=n*n} ≈ −{Ei:2} eV ⇒ E<sub>iyon</sub> = 0 − E<sub>{n}</sub> ≈ {Ei:2} eV.", "Ionization: the electron goes from n = {n} to n = ∞ (E = 0). E<sub>{n}</sub> = −13.6 / {=n*n} ≈ −{Ei:2} eV ⇒ E<sub>ion</sub> = 0 − E<sub>{n}</sub> ≈ {Ei:2} eV.", "Ionisation: Das Elektron geht von n = {n} nach n = ∞ (E = 0). E<sub>{n}</sub> = −13,6 / {=n*n} ≈ −{Ei:2} eV ⇒ E<sub>Ion</sub> = 0 − E<sub>{n}</sub> ≈ {Ei:2} eV."]),
        P("nm", "lam", 0, ["Bu atomu iyonlaştırabilen bir fotonun dalga boyu en çok kaç nm olabilir?", "What is the longest wavelength of a photon that can ionize this atom, in nm?", "Welche Wellenlänge in nm darf ein Photon, das dieses Atom ionisiert, höchstens haben?"],
          ["Fotonun enerjisi en az E<sub>iyon</sub> olmalı; enerji dalga boyuyla ters orantılıdır: λ<sub>maks</sub> = h·c / E<sub>iyon</sub> = 1240 / {Ei:3} ≈ {lam:0} nm.", "The photon energy must be at least E<sub>ion</sub>; energy is inversely proportional to wavelength: λ<sub>max</sub> = h·c / E<sub>ion</sub> = 1240 / {Ei:3} ≈ {lam:0} nm.", "Die Photonenenergie muss mindestens E<sub>Ion</sub> sein; die Energie ist umgekehrt proportional zur Wellenlänge: λ<sub>max</sub> = h·c / E<sub>Ion</sub> = 1240 / {Ei:3} ≈ {lam:0} nm."]),
      ],
      scenarios: [
        { // k1: gaz deşarj tüpünde uyarılmış hidrojen → iyonlaşma enerjisi ve en uzun iyonlaştıran dalga boyu
          vars: { n: { values: [2, 3, 4, 5] }, Ei: "13.6 / (n * n)", lam: "1240 / Ei" },
          figure: figs[1],
          text: X((w, l) => w("Bir gaz deşarj tüpündeki hidrojen atomlarından birinin elektronu, çarpışmalarla n = {n} düzeyine uyarılmıştır ve henüz ışıma yapmamıştır. Şekilde hidrojenin üst enerji düzeyleri ölçekli çizilmiştir. Aşağıdaki soruları cevaplayınız. " + BOHR[l],
            "In a gas-discharge tube the electron of one hydrogen atom has been excited by collisions to the level n = {n} and has not yet radiated. The figure shows the upper energy levels of hydrogen to scale. Answer the questions below. " + BOHR[l],
            "In einer Gasentladungsröhre wurde das Elektron eines Wasserstoffatoms durch Stöße auf das Niveau n = {n} angeregt und hat noch nicht abgestrahlt. Die Abbildung zeigt die oberen Energieniveaus des Wasserstoffs maßstäblich. Beantworte die folgenden Fragen. " + BOHR[l])),
        },
        { // k2: hidrojen benzeri iyon (He⁺ / Li²⁺) temel durumda; XUV foton — iyonlaşma enerjisi ve kopan elektronun kinetik enerjisi
          vars: { Z: { values: [2, 3] }, lam: { values: [6, 8, 9, 12, 15, 18, 20] }, Ei: "13.6 * Z * Z", Ef: "1240 / lam", K: "Ef - Ei" },
          where: ["K >= 2"], figure: figs[2],
          text: X((w, l) => w("Bir sinkrotron ışık kaynağından çıkan, dalga boyu λ = {lam} nm olan aşırı mor ötesi fotonlar, temel durumdaki (n = 1) tek elektronlu {if:Z == 2|helyum iyonlarına (He⁺, Z = 2)|lityum iyonlarına (Li²⁺, Z = 3)} gönderiliyor. Aşağıdaki soruları cevaplayınız. " + BOHR[l],
            "Extreme-ultraviolet photons of wavelength λ = {lam} nm from a synchrotron light source are sent onto one-electron {if:Z == 2|helium ions (He⁺, Z = 2)|lithium ions (Li²⁺, Z = 3)} in the ground state (n = 1). Answer the questions below. " + BOHR[l],
            "Extrem-ultraviolette Photonen der Wellenlänge λ = {lam} nm aus einer Synchrotron-Lichtquelle treffen auf Ein-Elektronen-{if:Z == 2|Heliumionen (He⁺, Z = 2)|Lithiumionen (Li²⁺, Z = 3)} im Grundzustand (n = 1). Beantworte die folgenden Fragen. " + BOHR[l])),
          parts: [
            P("eV", "Ei", 1, ["İyonun temel durumdan iyonlaşma enerjisi kaç eV'tur?", "What is the ionization energy of the ion from the ground state, in eV?", "Wie groß ist die Ionisierungsenergie des Ions aus dem Grundzustand in eV?"],
              ["E<sub>1</sub> = −13,6·Z² / 1² = −13,6 · {=Z*Z} = −{Ei:1} eV ⇒ E<sub>iyon</sub> = {Ei:1} eV (hidrojeninkinin Z² = {=Z*Z} katı).", "E<sub>1</sub> = −13.6·Z² / 1² = −13.6 · {=Z*Z} = −{Ei:1} eV ⇒ E<sub>ion</sub> = {Ei:1} eV ({=Z*Z} = Z² times that of hydrogen).", "E<sub>1</sub> = −13,6·Z² / 1² = −13,6 · {=Z*Z} = −{Ei:1} eV ⇒ E<sub>Ion</sub> = {Ei:1} eV (das Z² = {=Z*Z}-Fache von Wasserstoff)."]),
            P("eV", "K", 1, ["Bu fotonlardan biri iyonu iyonlaştırırsa kopan elektronun kinetik enerjisi kaç eV olur?", "If one of these photons ionizes an ion, what is the kinetic energy of the freed electron, in eV?", "Welche kinetische Energie in eV hat das freigesetzte Elektron, wenn eines dieser Photonen ein Ion ionisiert?"],
              ["E<sub>foton</sub> = 1240 / {lam} ≈ {Ef:2} eV. Enerjinin {Ei:1} eV'u elektronu koparmaya harcanır, kalanı kinetik enerjidir: K = {Ef:2} − {Ei:1} ≈ {K:1} eV.", "E<sub>photon</sub> = 1240 / {lam} ≈ {Ef:2} eV. {Ei:1} eV of it is used to free the electron; the rest is kinetic energy: K = {Ef:2} − {Ei:1} ≈ {K:1} eV.", "E<sub>Photon</sub> = 1240 / {lam} ≈ {Ef:2} eV. Davon werden {Ei:1} eV zum Herauslösen gebraucht, der Rest ist kinetische Energie: K = {Ef:2} − {Ei:1} ≈ {K:1} eV."]),
          ],
        },
        { // k3: ters — ölçülen iyonlaşma enerjisinden Z; sonra n = 2'den iyonlaşma
          vars: { Z: { values: [3, 4, 5, 6] }, Em: "13.6 * Z * Z", E2: "Em / 4" },
          figure: figs[3],
          text: X((w, l) => w("Bir yıldızın sıcak atmosferinde tek elektronu kalmış (hidrojen benzeri) bir iyon türü gözleniyor. Bu iyonun elektronunu temel durumdan (n = 1) koparmak için {Em:1} eV enerji gerektiği ölçülmüştür. Aşağıdaki soruları cevaplayınız. " + BOHR[l],
            "In the hot atmosphere of a star a kind of ion with only one electron left (hydrogen-like) is observed. The energy needed to remove its electron from the ground state (n = 1) is measured to be {Em:1} eV. Answer the questions below. " + BOHR[l],
            "In der heißen Atmosphäre eines Sterns wird eine Ionensorte mit nur noch einem Elektron (wasserstoffähnlich) beobachtet. Die Energie, um ihr Elektron aus dem Grundzustand (n = 1) zu entfernen, wurde zu {Em:1} eV gemessen. Beantworte die folgenden Fragen. " + BOHR[l])),
          parts: [
            P("", "Z", 0, ["İyonun çekirdeğindeki proton sayısı (Z) kaçtır?", "What is the number of protons (Z) in the nucleus of the ion?", "Wie groß ist die Protonenzahl (Z) im Kern des Ions?"],
              ["E<sub>iyon</sub>(n = 1) = 13,6·Z² ⇒ Z² = {Em:1} / 13,6 = {=Z*Z} ⇒ Z = {Z}.", "E<sub>ion</sub>(n = 1) = 13.6·Z² ⇒ Z² = {Em:1} / 13.6 = {=Z*Z} ⇒ Z = {Z}.", "E<sub>Ion</sub>(n = 1) = 13,6·Z² ⇒ Z² = {Em:1} / 13,6 = {=Z*Z} ⇒ Z = {Z}."]),
            P("eV", "E2", 1, ["Elektron n = 2 düzeyine uyarılmış olsaydı, iyonu bu durumdan iyonlaştırmak için kaç eV gerekirdi?", "If the electron were excited to the level n = 2, how many eV would be needed to ionize the ion from that state?", "Wie viele eV wären nötig, wenn das Elektron auf das Niveau n = 2 angeregt wäre und das Ion aus diesem Zustand ionisiert würde?"],
              ["E<sub>iyon</sub> ∝ 1/n²: E<sub>iyon</sub>(n = 2) = 13,6·{=Z*Z} / 2² = {Em:1} / 4 = {E2:1} eV.", "E<sub>ion</sub> ∝ 1/n²: E<sub>ion</sub>(n = 2) = 13.6·{=Z*Z} / 2² = {Em:1} / 4 = {E2:1} eV.", "E<sub>Ion</sub> ∝ 1/n²: E<sub>Ion</sub>(n = 2) = 13,6·{=Z*Z} / 2² = {Em:1} / 4 = {E2:1} eV."]),
          ],
        },
        { // k4: iki basamaklı lazer iyonlaştırma — 1. fotonun enerjisinden ulaşılan düzey, 2. fotonun en uzun dalga boyu
          vars: { n: { values: [2, 3, 4, 5] }, E1: "round(100 * 13.6 * (1 - 1 / (n * n))) / 100", Ei: "13.6 / (n * n)", lam: "1240 / Ei" },
          figure: figs[4],
          text: X((w, l) => w("Rezonans iyonlaştırma deneyinde temel durumdaki (n = 1) hidrojen atomları iki lazerle sırayla aydınlatılıyor. Birinci lazerin {E1} eV'luk fotonu atomu bir uyarılmış düzeye çıkarıyor; ikinci lazerin fotonu ise bu düzeydeki atomu iyonlaştırıyor. Aşağıdaki soruları cevaplayınız. " + BOHR[l],
            "In a resonance-ionization experiment hydrogen atoms in the ground state (n = 1) are illuminated by two lasers in turn. A {E1} eV photon of the first laser raises the atom to an excited level; a photon of the second laser then ionizes the atom from that level. Answer the questions below. " + BOHR[l],
            "Bei einem Resonanzionisations-Versuch werden Wasserstoffatome im Grundzustand (n = 1) nacheinander von zwei Lasern bestrahlt. Ein {E1}-eV-Photon des ersten Lasers hebt das Atom auf ein angeregtes Niveau; ein Photon des zweiten Lasers ionisiert das Atom dann aus diesem Niveau. Beantworte die folgenden Fragen. " + BOHR[l])),
          parts: [
            P("", "n", 0, ["Birinci foton atomu hangi düzeye (n) çıkarır?", "To which level (n) does the first photon raise the atom?", "Auf welches Niveau (n) hebt das erste Photon das Atom?"],
              ["E<sub>n</sub> = E<sub>1</sub> + E<sub>foton</sub> = −13,6 + {E1} = −{=13.6-E1:2} eV; −13,6/n² = −{=13.6-E1:2} ⇒ n² = {=round(13.6/(13.6-E1))} ⇒ n = {n}.", "E<sub>n</sub> = E<sub>1</sub> + E<sub>photon</sub> = −13.6 + {E1} = −{=13.6-E1:2} eV; −13.6/n² = −{=13.6-E1:2} ⇒ n² = {=round(13.6/(13.6-E1))} ⇒ n = {n}.", "E<sub>n</sub> = E<sub>1</sub> + E<sub>Photon</sub> = −13,6 + {E1} = −{=13.6-E1:2} eV; −13,6/n² = −{=13.6-E1:2} ⇒ n² = {=round(13.6/(13.6-E1))} ⇒ n = {n}."]),
            P("nm", "lam", 0, ["İkinci lazerin dalga boyu en çok kaç nm olabilir?", "What is the longest possible wavelength of the second laser, in nm?", "Welche Wellenlänge in nm darf der zweite Laser höchstens haben?"],
              ["n = {n} düzeyinden iyonlaşma enerjisi 13,6/{=n*n} ≈ {Ei:3} eV; λ<sub>maks</sub> = 1240 / {Ei:3} ≈ {lam:0} nm. (Doğrudan n = 1'den iyonlaştırmak için 91 nm'lik mor ötesi foton gerekirdi.)", "Ionization energy from n = {n}: 13.6/{=n*n} ≈ {Ei:3} eV; λ<sub>max</sub> = 1240 / {Ei:3} ≈ {lam:0} nm. (Ionizing directly from n = 1 would need a 91 nm ultraviolet photon.)", "Ionisierungsenergie aus n = {n}: 13,6/{=n*n} ≈ {Ei:3} eV; λ<sub>max</sub> = 1240 / {Ei:3} ≈ {lam:0} nm. (Direkt aus n = 1 bräuchte man ein ultraviolettes 91-nm-Photon.)"]),
          ],
        },
        { // k5: uyarılmış hidrojen benzeri iyon — iyonlaşma enerjisi ve aynı iyonlaşma enerjisine sahip hidrojen düzeyi (n/Z)
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, Z: "if(p <= 3, 2, 3)", n: "Z * if(p <= 3, p, p - 3)", nH: "n / Z", Ei: "13.6 * Z * Z / (n * n)" },
          figure: figs[5],
          text: X((w, l) => w("Yüksek sıcaklıktaki bir plazma lambasında, elektronu n = {n} düzeyine uyarılmış tek elektronlu bir {if:Z == 2|helyum iyonu (He⁺, Z = 2)|lityum iyonu (Li²⁺, Z = 3)} bulunuyor. Aşağıdaki soruları cevaplayınız. " + BOHR[l],
            "In a high-temperature plasma lamp there is a one-electron {if:Z == 2|helium ion (He⁺, Z = 2)|lithium ion (Li²⁺, Z = 3)} whose electron is excited to the level n = {n}. Answer the questions below. " + BOHR[l],
            "In einer Hochtemperatur-Plasmalampe befindet sich ein Ein-Elektronen-{if:Z == 2|Heliumion (He⁺, Z = 2)|Lithiumion (Li²⁺, Z = 3)}, dessen Elektron auf das Niveau n = {n} angeregt ist. Beantworte die folgenden Fragen. " + BOHR[l])),
          parts: [
            P("eV", "Ei", 2, ["İyonu bu durumdan iyonlaştırmak için gereken en küçük enerji kaç eV'tur?", "What is the minimum energy needed to ionize the ion from this state, in eV?", "Welche Energie in eV ist mindestens nötig, um das Ion aus diesem Zustand zu ionisieren?"],
              ["E<sub>iyon</sub> = 13,6·Z² / n² = 13,6 · {=Z*Z} / {=n*n} ≈ {Ei:2} eV.", "E<sub>ion</sub> = 13.6·Z² / n² = 13.6 · {=Z*Z} / {=n*n} ≈ {Ei:2} eV.", "E<sub>Ion</sub> = 13,6·Z² / n² = 13,6 · {=Z*Z} / {=n*n} ≈ {Ei:2} eV."]),
            P("", "nH", 0, ["Hidrojen atomunun hangi düzeyinden (n) iyonlaşma enerjisi bu değere eşittir?", "From which level (n) of the hydrogen atom is the ionization energy equal to this value?", "Aus welchem Niveau (n) des Wasserstoffatoms ist die Ionisierungsenergie gleich diesem Wert?"],
              ["Hidrojende E<sub>iyon</sub> = 13,6 / n<sub>H</sub>². Eşitlik: 13,6·Z²/n² = 13,6/n<sub>H</sub>² ⇒ n<sub>H</sub> = n / Z = {n} / {Z} = {nH}.", "For hydrogen E<sub>ion</sub> = 13.6 / n<sub>H</sub>². Setting equal: 13.6·Z²/n² = 13.6/n<sub>H</sub>² ⇒ n<sub>H</sub> = n / Z = {n} / {Z} = {nH}.", "Für Wasserstoff gilt E<sub>Ion</sub> = 13,6 / n<sub>H</sub>². Gleichsetzen: 13,6·Z²/n² = 13,6/n<sub>H</sub>² ⇒ n<sub>H</sub> = n / Z = {n} / {Z} = {nH}."]),
          ],
        },
      ],
    });
  }

})();
