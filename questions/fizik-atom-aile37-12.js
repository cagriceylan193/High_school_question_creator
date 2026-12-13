// FİZİK · atom (12. sınıf) — açık uçlu kalıplar (#62, aile37-12).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37-12.js) yeniden hesaplar. h·c = 1240 eV·nm (metinde belirtilir).
(function () {
  "use strict";

  // ---------- fiz12-atom-bozunma-zinciri-acik: α, β⁻, β⁺, γ bozunma zincirleri (A ve Z korunumu) ----------
  { // aile atom-bozunma-zinciri
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, t, s) => ({ kind: "number", points: 2, unit, answer, decimals: 0, text: L3(...t), solution: L3(...s) });
    // düz {if:} dizisi: SEL("i", ["U", "Th"]) → "{if:i == 1|U|}{if:i == 2|Th|}" (iç içe değil; engine en çok 4 kat çözer)
    const SEL = (v, arr) => arr.map((s, i) => `{if:${v} == ${i + 1}|${s}|}`).join("");
    const nuk = (A, Z, sym) => `<sup>{${A}}</sup><sub>{${Z}}</sub>${sym}`;
    const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
    const nU = (A, Z, s) => String(A).replace(/\d/g, (d) => SUP[d]) + String(Z).replace(/\d/g, (d) => SUB[d]) + s;
    // çekirdek kutusu (ortası x, y), etiket büyük yazı
    const kutu = (f, x, y, et, w = 74) => f.rect(x - w / 2, y - 22, w, 44, "obj", 6) + f.text(x, y, et, { size: 17 });
    const pickE = (i, arr) => `pick(${i}, ${arr.join(", ")})`;

    // k1: doğal seri (başlangıç → son)
    const D1 = [[238, 92, "U", 206, 82, "Pb"], [232, 90, "Th", 208, 82, "Pb"], [235, 92, "U", 207, 82, "Pb"], [238, 92, "U", 226, 88, "Ra"], [226, 88, "Ra", 206, 82, "Pb"], [232, 90, "Th", 220, 86, "Rn"], [237, 93, "Np", 209, 83, "Bi"]];
    // k2: başlangıç çekirdekleri ve gözlenen bozunma sıraları
    const D2 = [[234, 90, "Th"], [228, 88, "Ra"], [214, 82, "Pb"], [230, 90, "Th"], [222, 86, "Rn"]];
    const Q2 = [["α", "β⁻", "β⁻", "α"], ["β⁻", "α", "γ", "α"], ["α", "γ", "α", "α", "β⁻"], ["β⁻", "β⁻", "α", "γ"]];
    // k4: son (kararlı) çekirdek + α ve β⁻ sayıları
    const D4 = [[206, 82, "Pb", 8, 6], [206, 82, "Pb", 5, 4], [206, 82, "Pb", 4, 4], [208, 82, "Pb", 6, 4], [208, 82, "Pb", 4, 2], [207, 82, "Pb", 7, 4], [207, 82, "Pb", 5, 3]];
    // k5: nötron yakalama + β⁻ sayısı
    const D5 = [[238, 92, "U", 2], [232, 90, "Th", 2], [59, 27, "Co", 1], [98, 42, "Mo", 1], [197, 79, "Au", 1], [23, 11, "Na", 1]];
    const col = (D, j) => D.map((r) => r[j]);

    const figs = {
      1: (v, f) => { // doğal seri: iki kutu + bilinmeyen sayıda α, β⁻
        const s = f.svg(340, 130), d = D1[v.i - 1];
        s.add(kutu(f, 58, 60, nU(d[0], d[1], d[2])), kutu(f, 282, 60, nU(d[3], d[4], d[5])), f.arrow(100, 60, 240, 60, "acc", 9),
          f.text(170, 38, "n_α × α  ,  n_β × β⁻", { halo: true }), f.text(170, 82, "n_α = ?   n_β = ?", { halo: true, cls: "mut" }),
          f.text(58, 106, FC(f, "başlangıç", "parent", "Anfang"), { cls: "mut" }), f.text(282, 106, FC(f, "son (kararlı)", "end (stable)", "Ende (stabil)"), { cls: "mut" }));
        return s;
      },
      2: (v, f) => { // gözlenen bozunma sırası
        const d = D2[v.s - 1], q = Q2[v.q - 1], n = q.length, x0 = 44, x1 = 300, st = (x1 - x0) / n;
        const s = f.svg(340, 120);
        s.add(kutu(f, x0, 58, nU(d[0], d[1], d[2]), 66), f.rect(x1 - 22, 36, 44, 44, "obj", 6), f.text(x1, 58, "?", { size: 18 }));
        q.forEach((k, j) => {
          const xa = x0 + 33 + j * ((x1 - 22 - x0 - 33) / n), xb = xa + (x1 - 22 - x0 - 33) / n - 6;
          s.add(f.arrow(xa + 2, 58, xb, 58, k === "γ" ? "ln" : "acc", 7), f.text((xa + xb) / 2, 42, k, { halo: true }));
          if (j < n - 1) s.add(f.dot(xb + 3, 58, 2.5));
        });
        s.add(f.text(170, 100, FC(f, "bozunma sırası (soldan sağa)", "order of decays (left to right)", "Reihenfolge der Zerfälle (von links nach rechts)"), { cls: "mut" }));
        return s;
      },
      3: (v, f) => { // proton fazlası X → Y (α ve β⁺)
        const s = f.svg(340, 140);
        s.add(kutu(f, 58, 56, nU(v.A0, v.Z0, "X")), kutu(f, 282, 56, nU(v.A1, v.Z1, "Y")), f.arrow(100, 56, 240, 56, "acc", 9),
          f.text(170, 36, "α  ,  β⁺", { halo: true }), f.text(170, 76, "n_α = ?   n_β = ?", { halo: true, cls: "mut" }),
          f.text(170, 118, "β⁺ :  p → n + e⁺ + ν", { cls: "mut" }), f.text(22, 98, FC(f, "siklotron ürünü", "cyclotron product", "Zyklotronprodukt"), { cls: "mut", a: "start", size: 11 }));
        return s;
      },
      4: (v, f) => { // ters soru: ana çekirdek bilinmiyor
        const d = D4[v.j - 1], s = f.svg(340, 130);
        s.add(f.rect(26, 38, 64, 44, "obj", 6), f.text(58, 60, "?", { size: 18 }), kutu(f, 282, 60, nU(d[0], d[1], d[2])), f.arrow(96, 60, 240, 60, "acc", 9),
          f.text(168, 40, d[3] + " α  ,  " + d[4] + " β⁻", { halo: true }),
          f.text(58, 104, FC(f, "ana çekirdek", "parent nucleus", "Mutterkern"), { cls: "mut" }), f.text(282, 104, FC(f, "kayaçta", "in the rock", "im Gestein"), { cls: "mut" }),
          f.nesne("rock", 252, 112, 60, 16, ""));
        return s;
      },
      5: (v, f) => { // nötron yakalama + β⁻
        const d = D5[v.r - 1], s = f.svg(340, 130), xb = v.nb === 2 ? 236 : 220;
        s.add(f.circle(22, 60, 9), f.text(22, 60, "n", { size: 11 }), f.arrow(33, 60, 62, 60, "ln", 7),
          kutu(f, 104, 60, nU(d[0], d[1], d[2]), 76), f.arrow(144, 60, 172, 60, "ln", 7), f.rect(176, 40, 36, 40, "ghost", 6), f.text(194, 60, "?", { size: 15 }));
        if (v.nb === 2) s.add(f.arrow(214, 60, 240, 60, "acc", 7), f.text(227, 44, "β⁻", { halo: true }), f.rect(244, 40, 36, 40, "ghost", 6), f.text(262, 60, "?", { size: 15 }),
          f.arrow(282, 60, 304, 60, "acc", 7), f.text(293, 44, "β⁻", { halo: true }), f.rect(306, 40, 30, 40, "obj", 6), f.text(321, 60, "?", { size: 15 }));
        else s.add(f.arrow(214, 60, 262, 60, "acc", 7), f.text(238, 44, "β⁻", { halo: true }), f.rect(266, 40, 44, 40, "obj", 6), f.text(288, 60, "?", { size: 15 }));
        s.add(f.text(xb - 50, 104, FC(f, "nötron yakalama", "neutron capture", "Neutroneneinfang"), { cls: "mut" }), f.text(22, 82, FC(f, "nötron", "neutron", "Neutron"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    const S0 = nuk("A0", "Z0", SEL("i", col(D1, 2))), S1 = nuk("A1", "Z1", SEL("i", col(D1, 5)));
    const S2 = nuk("A0", "Z0", SEL("s", col(D2, 2)));
    const QT = SEL("q", Q2.map((q) => q.join(" → ")));
    const S4 = nuk("A1", "Z1", "Pb"), S5 = nuk("A0", "Z0", SEL("r", col(D5, 2)));
    const k1parts = [
      P("", "na", ["Bu dönüşümde kaç alfa bozunması olur?", "How many alpha decays take place in this conversion?", "Wie viele Alphazerfälle finden bei dieser Umwandlung statt?"],
        ["Kütle numarasını yalnız α bozunması değiştirir (her biri 4 azaltır; β⁻ ve γ değiştirmez): n<sub>α</sub> = ({A0} − {A1}) / 4 = {na}.", "Only alpha decay changes the mass number (each lowers it by 4; β⁻ and γ do not): n<sub>α</sub> = ({A0} − {A1}) / 4 = {na}.", "Nur der Alphazerfall ändert die Massenzahl (jeder senkt sie um 4; β⁻ und γ nicht): n<sub>α</sub> = ({A0} − {A1}) / 4 = {na}."]),
      P("", "nb", ["Bu dönüşümde kaç beta eksi (β⁻) bozunması olur?", "How many beta-minus (β⁻) decays take place?", "Wie viele Beta-minus-Zerfälle (β⁻) finden statt?"],
        ["{na} α bozunması Z'yi 2 · {na} = {=2*na} azaltır; gerçekte Z yalnız {Z0} − {Z1} = {=Z0-Z1} azalmıştır. Her β⁻ bozunması Z'yi 1 artırdığına göre n<sub>β</sub> = {=2*na} − {=Z0-Z1} = {nb}.", "The {na} alpha decays lower Z by 2 · {na} = {=2*na}; in fact Z has dropped only by {Z0} − {Z1} = {=Z0-Z1}. Each β⁻ decay raises Z by 1, so n<sub>β</sub> = {=2*na} − {=Z0-Z1} = {nb}.", "Die {na} Alphazerfälle senken Z um 2 · {na} = {=2*na}; tatsächlich ist Z nur um {Z0} − {Z1} = {=Z0-Z1} gesunken. Jeder β⁻-Zerfall erhöht Z um 1, also n<sub>β</sub> = {=2*na} − {=Z0-Z1} = {nb}."]),
      P("", "dN", ["Çekirdeğin nötron sayısı bu dönüşümde toplam kaç azalır?", "By how much does the neutron number of the nucleus decrease in total?", "Um wie viel nimmt die Neutronenzahl des Kerns insgesamt ab?"],
        ["N = A − Z: başta {A0} − {Z0} = {=A0-Z0}, sonda {A1} − {Z1} = {=A1-Z1}; azalma {dN}. (Denetim: her α 2, her β⁻ 1 nötron azaltır: 2 · {na} + {nb} = {dN}.)", "N = A − Z: at the start {A0} − {Z0} = {=A0-Z0}, at the end {A1} − {Z1} = {=A1-Z1}; the decrease is {dN}. (Check: each α removes 2 neutrons, each β⁻ turns 1 neutron into a proton: 2 · {na} + {nb} = {dN}.)", "N = A − Z: am Anfang {A0} − {Z0} = {=A0-Z0}, am Ende {A1} − {Z1} = {=A1-Z1}; die Abnahme beträgt {dN}. (Probe: jedes α entfernt 2 Neutronen, jedes β⁻ wandelt 1 Neutron in ein Proton um: 2 · {na} + {nb} = {dN}.)"]),
    ];
    QB.add({
      id: "fiz12-atom-bozunma-zinciri-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-bozunma-zinciri",
      type: "yazili",
      parts: k1parts,
      scenarios: [
        { // k1: doğal radyoaktif seri, başlangıç ve son çekirdek verili → α ve β⁻ sayısı
          vars: { i: { values: [1, 2, 3, 4, 5, 6, 7] }, A0: pickE("i", col(D1, 0)), Z0: pickE("i", col(D1, 1)), A1: pickE("i", col(D1, 3)), Z1: pickE("i", col(D1, 4)),
            na: "(A0 - A1) / 4", nb: "2 * na - (Z0 - Z1)", dN: "(A0 - Z0) - (A1 - Z1)" },
          figure: figs[1],
          text: X((w) => w(`Doğal bir radyoaktif seride ${S0} çekirdeği, art arda yaptığı alfa (α) ve beta eksi (β⁻) bozunmalarıyla kararlı ${S1} çekirdeğine dönüşüyor (zincirde yayılan γ ışınları A ve Z'yi değiştirmez). Aşağıdaki soruları cevaplayınız.`,
            `In a natural radioactive series the nucleus ${S0} turns into the stable nucleus ${S1} through successive alpha (α) and beta-minus (β⁻) decays (the γ rays emitted along the chain change neither A nor Z). Answer the questions below.`,
            `In einer natürlichen Zerfallsreihe wandelt sich der Kern ${S0} durch aufeinanderfolgende Alpha- (α) und Beta-minus-Zerfälle (β⁻) in den stabilen Kern ${S1} um (die dabei ausgesandten γ-Strahlen ändern weder A noch Z). Beantworte die folgenden Fragen.`)),
        },
        { // k2: bulut odasında gözlenen bozunma sırası → son çekirdeğin A, Z, N değerleri
          vars: { s: { values: [1, 2, 3, 4, 5] }, q: { values: [1, 2, 3, 4] }, A0: pickE("s", col(D2, 0)), Z0: pickE("s", col(D2, 1)),
            na: "pick(q, 2, 2, 3, 1)", nb: "pick(q, 2, 1, 1, 2)", ng: "pick(q, 0, 1, 1, 1)", Af: "A0 - 4 * na", Zf: "Z0 - 2 * na + nb", Nf: "Af - Zf" },
          figure: figs[2],
          text: X((w) => w(`Bir laboratuvardaki bulut odasında ${S2} çekirdeğinin ve onun ürünlerinin art arda yaptığı bozunmalar şu sırayla gözleniyor: ${QT}. Aşağıdaki soruları son çekirdek için cevaplayınız.`,
            `In a laboratory cloud chamber the successive decays of the nucleus ${S2} and its products are observed in this order: ${QT}. Answer the questions below for the final nucleus.`,
            `In einer Nebelkammer im Labor werden die aufeinanderfolgenden Zerfälle des Kerns ${S2} und seiner Folgeprodukte in dieser Reihenfolge beobachtet: ${QT}. Beantworte die folgenden Fragen für den Endkern.`)),
          parts: [
            P("", "Af", ["Son çekirdeğin kütle numarası (A) kaçtır?", "What is the mass number (A) of the final nucleus?", "Welche Massenzahl (A) hat der Endkern?"],
              ["Her α bozunmasında A 4 azalır; β⁻ ve γ A'yı değiştirmez. Sırada {na} α var: A = {A0} − 4 · {na} = {Af}.", "Each α decay lowers A by 4; β⁻ and γ leave A unchanged. The sequence has {na} α decays: A = {A0} − 4 · {na} = {Af}.", "Bei jedem α-Zerfall sinkt A um 4; β⁻ und γ ändern A nicht. Die Folge enthält {na} α-Zerfälle: A = {A0} − 4 · {na} = {Af}."]),
            P("", "Zf", ["Son çekirdeğin atom numarası (Z) kaçtır?", "What is the atomic number (Z) of the final nucleus?", "Welche Ordnungszahl (Z) hat der Endkern?"],
              ["α bozunması Z'yi 2 azaltır, β⁻ bozunması 1 artırır{if:ng > 0|, γ değiştirmez| }. {na} α ve {nb} β⁻ ile: Z = {Z0} − 2 · {na} + {nb} = {Zf}.", "An α decay lowers Z by 2, a β⁻ decay raises it by 1{if:ng > 0|, γ does not change it| }. With {na} α and {nb} β⁻: Z = {Z0} − 2 · {na} + {nb} = {Zf}.", "Ein α-Zerfall senkt Z um 2, ein β⁻-Zerfall erhöht es um 1{if:ng > 0|, γ ändert es nicht| }. Mit {na} α und {nb} β⁻: Z = {Z0} − 2 · {na} + {nb} = {Zf}."]),
            P("", "Nf", ["Son çekirdekte kaç nötron vardır?", "How many neutrons does the final nucleus contain?", "Wie viele Neutronen enthält der Endkern?"],
              ["N = A − Z = {Af} − {Zf} = {Nf}.", "N = A − Z = {Af} − {Zf} = {Nf}.", "N = A − Z = {Af} − {Zf} = {Nf}."]),
          ],
        },
        { // k3: siklotronda üretilen proton fazlası çekirdek; α ve β⁺ (pozitron) bozunmaları
          vars: { A0: { values: [180, 182, 184, 186, 188] }, Z0: { values: [79, 80, 81, 82] }, na: { values: [1, 2, 3] }, nb: { values: [1, 2] },
            A1: "A0 - 4 * na", Z1: "Z0 - 2 * na - nb", N1: "A1 - Z1" },
          figure: figs[3],
          text: X((w) => w(`Bir siklotronda üretilen ve nötron sayısına göre protonu fazla olan yapay ${nuk("A0", "Z0", "X")} çekirdeği, alfa (α) ve pozitron (β⁺) bozunmalarıyla ${nuk("A1", "Z1", "Y")} çekirdeğine dönüşüyor. β⁺ bozunmasında çekirdekteki bir proton nötrona dönüşür; bir pozitron ve bir nötrino salınır. Aşağıdaki soruları cevaplayınız.`,
            `An artificial nucleus ${nuk("A0", "Z0", "X")}, produced in a cyclotron and having too many protons for its neutron number, turns into the nucleus ${nuk("A1", "Z1", "Y")} through alpha (α) and positron (β⁺) decays. In β⁺ decay a proton in the nucleus becomes a neutron; a positron and a neutrino are emitted. Answer the questions below.`,
            `Ein in einem Zyklotron erzeugter künstlicher Kern ${nuk("A0", "Z0", "X")}, der für seine Neutronenzahl zu viele Protonen hat, wandelt sich durch Alpha- (α) und Positronzerfälle (β⁺) in den Kern ${nuk("A1", "Z1", "Y")} um. Beim β⁺-Zerfall wird ein Proton des Kerns zu einem Neutron; ein Positron und ein Neutrino werden ausgesandt. Beantworte die folgenden Fragen.`)),
          parts: [
            P("", "na", ["Kaç alfa bozunması olmuştur?", "How many alpha decays have occurred?", "Wie viele Alphazerfälle haben stattgefunden?"],
              ["Kütle numarası yalnız α ile değişir (β⁺'da A sabit): n<sub>α</sub> = ({A0} − {A1}) / 4 = {na}.", "The mass number changes only with α (A is constant in β⁺): n<sub>α</sub> = ({A0} − {A1}) / 4 = {na}.", "Die Massenzahl ändert sich nur durch α (bei β⁺ bleibt A gleich): n<sub>α</sub> = ({A0} − {A1}) / 4 = {na}."]),
            P("", "nb", ["Kaç pozitron (β⁺) bozunması olmuştur?", "How many positron (β⁺) decays have occurred?", "Wie viele Positronzerfälle (β⁺) haben stattgefunden?"],
              ["Z toplam {Z0} − {Z1} = {=Z0-Z1} azalmıştır. α'lar bunun 2 · {na} = {=2*na} kadarını açıklar; β⁺ de Z'yi 1 azalttığına göre n<sub>β⁺</sub> = {=Z0-Z1} − {=2*na} = {nb}.", "Z has dropped by {Z0} − {Z1} = {=Z0-Z1} in total. The alphas account for 2 · {na} = {=2*na} of it; since β⁺ also lowers Z by 1, n<sub>β⁺</sub> = {=Z0-Z1} − {=2*na} = {nb}.", "Z ist insgesamt um {Z0} − {Z1} = {=Z0-Z1} gesunken. Die Alphazerfälle erklären 2 · {na} = {=2*na} davon; da auch β⁺ Z um 1 senkt, gilt n<sub>β⁺</sub> = {=Z0-Z1} − {=2*na} = {nb}."]),
            P("", "N1", ["Y çekirdeğinde kaç nötron vardır?", "How many neutrons are there in nucleus Y?", "Wie viele Neutronen hat der Kern Y?"],
              ["N<sub>Y</sub> = A − Z = {A1} − {Z1} = {N1}. (X'te {=A0-Z0} nötron vardı: her α 2 nötron götürür, her β⁺ 1 nötron ekler: {=A0-Z0} − 2 · {na} + {nb} = {N1}.)", "N<sub>Y</sub> = A − Z = {A1} − {Z1} = {N1}. (X had {=A0-Z0} neutrons: each α removes 2, each β⁺ adds 1: {=A0-Z0} − 2 · {na} + {nb} = {N1}.)", "N<sub>Y</sub> = A − Z = {A1} − {Z1} = {N1}. (X hatte {=A0-Z0} Neutronen: jedes α entfernt 2, jedes β⁺ fügt 1 hinzu: {=A0-Z0} − 2 · {na} + {nb} = {N1}.)"]),
          ],
        },
        { // k4: ters soru — kayaçtaki kararlı kurşundan ana çekirdeği bulma
          vars: { j: { values: [1, 2, 3, 4, 5, 6, 7] }, A1: pickE("j", col(D4, 0)), Z1: pickE("j", col(D4, 1)), na: pickE("j", col(D4, 3)), nb: pickE("j", col(D4, 4)),
            Ap: "A1 + 4 * na", Zp: "Z1 + 2 * na - nb", Np: "Ap - Zp" },
          figure: figs[4],
          text: X((w) => w(`Bir jeolog, eski bir kayaçta biriken kararlı ${S4} çekirdeklerinin, radyoaktif bir ana çekirdekten başlayan zincirde toplam {na} alfa (α) ve {nb} beta eksi (β⁻) bozunmasıyla oluştuğunu belirliyor. Aşağıdaki soruları ana çekirdek için cevaplayınız.`,
            `A geologist finds that the stable nuclei ${S4} accumulated in an old rock were formed in a chain starting from a radioactive parent nucleus through {na} alpha (α) and {nb} beta-minus (β⁻) decays in total. Answer the questions below for the parent nucleus.`,
            `Eine Geologin stellt fest, dass die in einem alten Gestein angesammelten stabilen Kerne ${S4} in einer Kette entstanden sind, die bei einem radioaktiven Mutterkern beginnt, und zwar durch insgesamt {na} Alpha- (α) und {nb} Beta-minus-Zerfälle (β⁻). Beantworte die folgenden Fragen für den Mutterkern.`)),
          parts: [
            P("", "Ap", ["Ana çekirdeğin kütle numarası (A) kaçtır?", "What is the mass number (A) of the parent nucleus?", "Welche Massenzahl (A) hat der Mutterkern?"],
              ["Zinciri geriye doğru izleyelim: her α A'yı 4 azalttığından ana çekirdekte A = {A1} + 4 · {na} = {Ap} (β⁻ A'yı değiştirmez).", "Trace the chain backwards: each α lowered A by 4, so for the parent A = {A1} + 4 · {na} = {Ap} (β⁻ does not change A).", "Wir verfolgen die Kette rückwärts: Jedes α hat A um 4 gesenkt, also gilt für den Mutterkern A = {A1} + 4 · {na} = {Ap} (β⁻ ändert A nicht)."]),
            P("", "Zp", ["Ana çekirdeğin atom numarası (Z) kaçtır?", "What is the atomic number (Z) of the parent nucleus?", "Welche Ordnungszahl (Z) hat der Mutterkern?"],
              ["İleri yönde Z<sub>son</sub> = Z<sub>ana</sub> − 2 · {na} + {nb}. Buradan Z<sub>ana</sub> = {Z1} + 2 · {na} − {nb} = {Zp}.", "Forwards, Z<sub>end</sub> = Z<sub>parent</sub> − 2 · {na} + {nb}. Hence Z<sub>parent</sub> = {Z1} + 2 · {na} − {nb} = {Zp}.", "Vorwärts gilt Z<sub>Ende</sub> = Z<sub>Mutter</sub> − 2 · {na} + {nb}. Daraus Z<sub>Mutter</sub> = {Z1} + 2 · {na} − {nb} = {Zp}."]),
            P("", "Np", ["Ana çekirdekte kaç nötron vardır?", "How many neutrons does the parent nucleus contain?", "Wie viele Neutronen enthält der Mutterkern?"],
              ["N = A − Z = {Ap} − {Zp} = {Np}.", "N = A − Z = {Ap} − {Zp} = {Np}.", "N = A − Z = {Ap} − {Zp} = {Np}."]),
          ],
        },
        { // k5: araştırma reaktöründe nötron yakalama + β⁻ bozunmaları
          vars: { r: { values: [1, 2, 3, 4, 5, 6] }, A0: pickE("r", col(D5, 0)), Z0: pickE("r", col(D5, 1)), nb: pickE("r", col(D5, 3)),
            N1: "A0 - Z0 + 1", Zf: "Z0 + nb", Nf: "N1 - nb" },
          figure: figs[5],
          text: X((w) => w(`Bir araştırma reaktöründe ${S5} çekirdeği yavaş bir nötron yakalıyor (γ ışını yayılır). Oluşan çekirdek kararsızdır ve ardından {if:nb == 1|bir kez|iki kez} beta eksi (β⁻) bozunması yapıyor. Aşağıdaki soruları cevaplayınız.`,
            `In a research reactor the nucleus ${S5} captures a slow neutron (a γ ray is emitted). The resulting nucleus is unstable and then undergoes {if:nb == 1|one|two} beta-minus (β⁻) {if:nb == 1|decay|decays}. Answer the questions below.`,
            `In einem Forschungsreaktor fängt der Kern ${S5} ein langsames Neutron ein (ein γ-Quant wird ausgesandt). Der entstehende Kern ist instabil und zerfällt anschließend {if:nb == 1|einmal|zweimal} durch Beta-minus-Zerfall (β⁻). Beantworte die folgenden Fragen.`)),
          parts: [
            P("", "N1", ["Nötron yakalandıktan hemen sonra çekirdekte kaç nötron vardır?", "How many neutrons does the nucleus contain right after the capture?", "Wie viele Neutronen enthält der Kern direkt nach dem Einfang?"],
              ["Başta N = {A0} − {Z0} = {=A0-Z0}. Yakalanan nötronla A bir artar, Z değişmez: N = {=A0-Z0} + 1 = {N1}.", "At first N = {A0} − {Z0} = {=A0-Z0}. The captured neutron raises A by one and leaves Z unchanged: N = {=A0-Z0} + 1 = {N1}.", "Zuerst ist N = {A0} − {Z0} = {=A0-Z0}. Das eingefangene Neutron erhöht A um eins, Z bleibt gleich: N = {=A0-Z0} + 1 = {N1}."]),
            P("", "Zf", ["Son çekirdeğin atom numarası (Z) kaçtır?", "What is the atomic number (Z) of the final nucleus?", "Welche Ordnungszahl (Z) hat der Endkern?"],
              ["Her β⁻ bozunmasında bir nötron protona dönüşür (Z bir artar, A değişmez): Z = {Z0} + {nb} = {Zf}.", "In each β⁻ decay a neutron becomes a proton (Z rises by one, A is unchanged): Z = {Z0} + {nb} = {Zf}.", "Bei jedem β⁻-Zerfall wird ein Neutron zu einem Proton (Z steigt um eins, A bleibt gleich): Z = {Z0} + {nb} = {Zf}."]),
            P("", "Nf", ["Son çekirdekte kaç nötron vardır?", "How many neutrons does the final nucleus contain?", "Wie viele Neutronen enthält der Endkern?"],
              ["A = {A0} + 1 = {=A0+1} sabit kalır; N = A − Z = {=A0+1} − {Zf} = {Nf} (ya da {N1} − {nb} = {Nf}).", "A = {A0} + 1 = {=A0+1} stays constant; N = A − Z = {=A0+1} − {Zf} = {Nf} (or {N1} − {nb} = {Nf}).", "A = {A0} + 1 = {=A0+1} bleibt konstant; N = A − Z = {=A0+1} − {Zf} = {Nf} (oder {N1} − {nb} = {Nf})."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-atom-uyarilma-carpisma-acik: elektron çarpışması ve foton soğurmasıyla uyarılma (verili enerji düzeyleri) ----------
  { // aile atom-uyarilma-carpisma
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // düzey kümeleri (eV); son düzey 0 = iyonlaşma
    const LV = {
      hg: [-10.4, -5.5, -3.7, -1.6],
      a: [-10, -6, -5, -3.8], b: [-12.4, -9.3, -7.44, -6.2],
      na: [-5.14, -3.03, -1.95, -1.38],
      li: [-5.4, -3.5, -2, -1.5], k: [-4.3, -2.7, -1.7, -1.1],
      y: [-10, -8.4, -6.5, -4], z: [-9, -6.9, -5.2, -3.3],
    };
    // sol: enerji diyagramı (x 74..174), sağ: kurguya özel çizim
    const diyag = (f, E, ad) => f.enerjiDuzeyleri({ x: 74, y: 26, w: 92, h: 168, Emin: E[0], Emax: 0,
      duzeyler: E.map((e, i) => [e, "n = " + (i + 1)]).concat([[0, FC(f, "iyonlaşma", "ionization", "Ionisierung")]]) }) + (ad ? f.text(120, 12, ad, { halo: true, cls: "b" }) : "");
    const elk = (f, x, y) => f.circle(x, y, 7) + f.text(x, y, "e⁻", { size: 9 });
    const figs = {
      1: (v, f) => { // Franck–Hertz tüpü (cıva buharı)
        const s = f.svg(340, 210);
        s.add(diyag(f, LV.hg, FC(f, "cıva atomu", "mercury atom", "Quecksilberatom")),
          f.rect(234, 60, 96, 52, "ghost", 20), f.line(246, 70, 246, 102, "ln thick"), f.line(318, 70, 318, 102, "ln thick"),
          elk(f, 264, 86), f.arrow(273, 86, 300, 86, "ln", 6), f.text(246, 124, "K", { cls: "mut" }), f.text(318, 124, "A", { cls: "mut" }),
          f.text(282, 146, "V = " + f.n(v.V) + " V", { halo: true }), f.text(282, 46, FC(f, "Hg buharı", "Hg vapour", "Hg-Dampf"), { cls: "mut" }));
        return s;
      },
      2: (v, f) => { // lazer + soğuk gaz hücresi
        const s = f.svg(340, 210), E = v.at === 1 ? LV.a : LV.b;
        s.add(diyag(f, E, FC(f, "X atomu", "atom X", "Atom X")), f.rect(232, 76, 34, 22, "obj", 3), f.text(249, 62, FC(f, "lazer", "laser", "Laser"), { cls: "mut" }),
          f.wave(268, 87, 10, 3, 26), f.rect(296, 66, 36, 42, "ghost", 4), f.text(314, 122, FC(f, "gaz", "gas", "Gas"), { cls: "mut" }),
          f.text(282, 150, "λ = " + f.n(v.lam) + " nm", { halo: true }));
        return s;
      },
      3: (v, f) => { // elektron enerji kaybı ölçümü (sodyum buharı)
        const s = f.svg(340, 210);
        s.add(diyag(f, LV.na, FC(f, "sodyum atomu", "sodium atom", "Natriumatom")), f.circle(286, 96, 13, "ghost"), f.text(286, 96, "Na", { size: 11 }),
          elk(f, 230, 70), f.arrow(238, 74, 270, 88, "ln", 6), f.arrow(300, 104, 326, 118, "ln", 6), elk(f, 330, 126),
          f.text(236, 48, "K = " + f.n(v.K) + " eV", { halo: true, a: "start" }), f.text(334, 150, "K′ = " + f.n(v.Kp) + " eV", { halo: true, a: "end" }));
        return s;
      },
      4: (v, f) => { // fotoiyonlaşma (morötesi lamba)
        const s = f.svg(340, 210), E = v.at === 1 ? LV.li : LV.k;
        s.add(diyag(f, E, FC(f, "Q atomu", "atom Q", "Atom Q")), f.wave(226, 78, 10, 3, 44), f.arrow(266, 78, 276, 82, "acc", 7), f.circle(290, 90, 12, "ghost"),
          f.arrow(300, 98, 322, 116, "ln", 6), elk(f, 328, 124), f.text(250, 56, "λ = " + f.n(v.lam) + " nm", { halo: true }), f.text(290, 150, FC(f, "morötesi ışık", "ultraviolet light", "UV-Licht"), { cls: "mut" }));
        return s;
      },
      5: (v, f) => { // bir elektron, sıra hâlinde atomlarla art arda çarpışır
        const s = f.svg(340, 210), E = v.at === 1 ? LV.y : LV.z;
        s.add(diyag(f, E, FC(f, "M atomu", "atom M", "Atom M")), elk(f, 228, 100), f.arrow(236, 100, 252, 100, "ln", 6));
        for (let i = 0; i < 4; i++) s.add(f.circle(266 + i * 19, 100, 7, "ghost"));
        s.add(f.text(282, 128, "K = " + f.n(v.K) + " eV", { halo: true }), f.text(282, 72, FC(f, "gaz atomları", "gas atoms", "Gasatome"), { cls: "mut" }));
        return s;
      },
    };
    const HC = "(h·c = 1240 eV·nm)";
    const lv = (arr) => `pick(at, ${arr[0]}, ${arr[1]})`;
    QB.add({
      id: "fiz12-atom-uyarilma-carpisma-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-uyarilma-carpisma", outcome: "FİZ.12.4.7",
      type: "yazili",
      parts: [
        P("", "nm", 0, ["Elektron bir cıva atomuyla çarpıştığında atom en çok hangi düzeye (n) uyarılabilir?", "When an electron collides with a mercury atom, to which level (n) at most can the atom be excited?", "Auf welches Niveau (n) kann ein Quecksilberatom höchstens angeregt werden, wenn ein Elektron mit ihm zusammenstößt?"],
          ["Elektronun kinetik enerjisi K = e·V = {V} eV. Uyarma enerjileri: n = 2 için 4,9 eV, n = 3 için 6,7 eV, n = 4 için 8,8 eV. K'yi aşmayan en büyük uyarma enerjisi n = {nm} düzeyine aittir.", "The electron's kinetic energy is K = e·V = {V} eV. Excitation energies: 4.9 eV for n = 2, 6.7 eV for n = 3, 8.8 eV for n = 4. The largest one not exceeding K belongs to level n = {nm}.", "Die kinetische Energie des Elektrons ist K = e·V = {V} eV. Anregungsenergien: 4,9 eV für n = 2, 6,7 eV für n = 3, 8,8 eV für n = 4. Die größte, die K nicht übersteigt, gehört zum Niveau n = {nm}."]),
        P("eV", "Kp", 1, ["Atomu bu düzeye uyaran elektronun çarpışmadan sonraki kinetik enerjisi kaç eV'tur?", "After exciting the atom to this level, what is the electron's kinetic energy, in eV?", "Welche kinetische Energie in eV hat das Elektron, nachdem es das Atom auf dieses Niveau angeregt hat?"],
          ["Elektron atoma yalnız uyarma enerjisi kadar enerji verir: ΔE = E<sub>{nm}</sub> − E<sub>1</sub> = {dE:1} eV. K′ = K − ΔE = {V} − {dE:1} = {Kp:1} eV.", "The electron gives the atom exactly the excitation energy: ΔE = E<sub>{nm}</sub> − E<sub>1</sub> = {dE:1} eV. K′ = K − ΔE = {V} − {dE:1} = {Kp:1} eV.", "Das Elektron gibt genau die Anregungsenergie ab: ΔE = E<sub>{nm}</sub> − E<sub>1</sub> = {dE:1} eV. K′ = K − ΔE = {V} − {dE:1} = {Kp:1} eV."]),
        P("nm", "lam", 0, ["Bu atom doğrudan temel hâle dönerken yaydığı fotonun dalga boyu kaç nm'dir? " + HC, "What is the wavelength of the photon emitted when this atom returns directly to the ground state, in nm? " + HC, "Welche Wellenlänge in nm hat das Photon, das dieses Atom beim direkten Rückfall in den Grundzustand aussendet? " + HC],
          ["Foton enerjisi uyarma enerjisine eşittir: λ = h·c / ΔE = 1240 / {dE:1} ≈ {lam:0} nm (morötesi).", "The photon energy equals the excitation energy: λ = h·c / ΔE = 1240 / {dE:1} ≈ {lam:0} nm (ultraviolet).", "Die Photonenenergie ist gleich der Anregungsenergie: λ = h·c / ΔE = 1240 / {dE:1} ≈ {lam:0} nm (Ultraviolett)."]),
      ],
      scenarios: [
        { // k1: Franck–Hertz tüpü, cıva buharı; tek çarpışma
          vars: { V: { values: [6, 7, 7.5, 8, 9, 10] }, nm: "if(V >= 8.8, 4, if(V >= 6.7, 3, 2))", dE: "pick(nm - 1, 4.9, 6.7, 8.8)", Kp: "V - dE", lam: "1240 / dE" },
          figure: figs[1],
          text: X((w) => w("Bir Franck–Hertz tüpünde elektronlar katottan (K) durgun hâlde çıkıp V = {V} V'luk gerilimle hızlandırılıyor ve tüpteki temel hâldeki cıva atomlarıyla çarpışıyor. Cıva atomunun enerji düzeyleri şekilde verilmiştir. Bir elektronun yalnız bir atomla çarpıştığını varsayarak aşağıdaki soruları cevaplayınız.",
            "In a Franck–Hertz tube, electrons leave the cathode (K) at rest, are accelerated through V = {V} V and collide with mercury atoms in the ground state. The energy levels of the mercury atom are shown in the figure. Assuming that each electron collides with only one atom, answer the questions below.",
            "In einer Franck-Hertz-Röhre verlassen Elektronen die Kathode (K) aus der Ruhe, werden mit V = {V} V beschleunigt und stoßen mit Quecksilberatomen im Grundzustand zusammen. Die Energieniveaus des Quecksilberatoms sind in der Abbildung angegeben. Nimm an, dass jedes Elektron nur mit einem Atom zusammenstößt, und beantworte die folgenden Fragen.")),
        },
        { // k2: lazer fotonu soğuk gazda soğurulur → düzey, sonra kaç farklı çizgi
          vars: { at: { values: [1, 2] }, k: { values: [2, 3, 4] }, lam: "if(at == 1, pick(k - 1, 310, 248, 200), pick(k - 1, 400, 250, 200))", Ef: "1240 / lam", nl: "k * (k - 1) / 2" },
          figure: figs[2],
          text: X((w) => w("Soğuk bir X gazındaki atomların hepsi temel hâldedir; atomun enerji düzeyleri şekilde verilmiştir. Gaz, dalga boyu λ = {lam} nm olan bir lazer ışığıyla aydınlatılıyor ve bu fotonlar gaz tarafından soğuruluyor. " + HC + " Aşağıdaki soruları cevaplayınız.",
            "All atoms in a cold gas X are in the ground state; the energy levels of the atom are shown in the figure. The gas is illuminated with laser light of wavelength λ = {lam} nm, and these photons are absorbed by the gas. " + HC + " Answer the questions below.",
            "Alle Atome in einem kalten Gas X befinden sich im Grundzustand; die Energieniveaus des Atoms sind in der Abbildung angegeben. Das Gas wird mit Laserlicht der Wellenlänge λ = {lam} nm beleuchtet, und diese Photonen werden vom Gas absorbiert. " + HC + " Beantworte die folgenden Fragen.")),
          parts: [
            P("eV", "Ef", 1, ["Lazer fotonunun enerjisi kaç eV'tur?", "What is the energy of a laser photon, in eV?", "Welche Energie in eV hat ein Laserphoton?"],
              ["E = h·c / λ = 1240 / {lam} = {Ef:1} eV.", "E = h·c / λ = 1240 / {lam} = {Ef:1} eV.", "E = h·c / λ = 1240 / {lam} = {Ef:1} eV."]),
            P("", "k", 0, ["Fotonu soğuran atom hangi düzeye (n) çıkar?", "To which level (n) does an atom that absorbs the photon rise?", "Auf welches Niveau (n) steigt ein Atom, das das Photon absorbiert?"],
              ["Foton yalnız enerjisi iki düzey arasındaki farka tam eşitse soğurulur. E<sub>1</sub> + {Ef:1} = {=Ef+pick(at,-10,-12.4):2} eV, bu da n = {k} düzeyinin enerjisidir.", "A photon is absorbed only if its energy exactly equals the difference between two levels. E<sub>1</sub> + {Ef:1} = {=Ef+pick(at,-10,-12.4):2} eV, which is the energy of level n = {k}.", "Ein Photon wird nur absorbiert, wenn seine Energie genau einer Niveaudifferenz entspricht. E<sub>1</sub> + {Ef:1} = {=Ef+pick(at,-10,-12.4):2} eV; das ist die Energie des Niveaus n = {k}."]),
            P("", "nl", 0, ["Uyarılan atomlar temel hâle dönerken gaz en çok kaç farklı dalga boyunda ışık yayabilir?", "As the excited atoms return to the ground state, at most how many different wavelengths can the gas emit?", "Wie viele verschiedene Wellenlängen kann das Gas höchstens aussenden, während die angeregten Atome in den Grundzustand zurückkehren?"],
              ["n = {k} düzeyinden aşağı inen atomlar, alt düzeylerin her çiftine ait bir geçiş yapabilir: n(n − 1)/2 = {k} · {=k-1} / 2 = {nl} farklı çizgi.", "Atoms coming down from level n = {k} can make one transition for every pair of the levels below: n(n − 1)/2 = {k} · {=k-1} / 2 = {nl} different lines.", "Atome, die vom Niveau n = {k} herabfallen, können für jedes Paar der darunterliegenden Niveaus einen Übergang machen: n(n − 1)/2 = {k} · {=k-1} / 2 = {nl} verschiedene Linien."]),
          ],
        },
        { // k3: elektronun enerji kaybı ölçülür → aktarılan enerji, uyarılan düzey, en uzun dalga boylu çizgi
          vars: { K: { values: [4, 4.5, 5] }, j: { values: [2, 3, 4] }, dE: "pick(j - 1, 2.11, 3.19, 3.76)", Kp: "K - dE", gap: "pick(j - 1, 2.11, 1.08, 0.57)", lam: "1240 / gap" },
          figure: figs[3],
          text: X((w) => w("Bir sodyum buharlı lambanın tüpünde K = {K} eV kinetik enerjili bir elektron, temel hâldeki bir sodyum atomuyla çarpışıyor ve çarpışmadan sonra kinetik enerjisi K′ = {Kp:2} eV olarak ölçülüyor. Sodyum atomunun enerji düzeyleri şekildedir. " + HC + " Aşağıdaki soruları cevaplayınız.",
            "In the tube of a sodium-vapour lamp an electron with kinetic energy K = {K} eV collides with a sodium atom in the ground state, and after the collision its kinetic energy is measured as K′ = {Kp:2} eV. The energy levels of the sodium atom are shown in the figure. " + HC + " Answer the questions below.",
            "In der Röhre einer Natriumdampflampe stößt ein Elektron mit der kinetischen Energie K = {K} eV mit einem Natriumatom im Grundzustand zusammen; danach wird seine kinetische Energie zu K′ = {Kp:2} eV gemessen. Die Energieniveaus des Natriumatoms zeigt die Abbildung. " + HC + " Beantworte die folgenden Fragen.")),
          parts: [
            P("eV", "dE", 2, ["Elektron atoma kaç eV enerji aktarmıştır?", "How much energy, in eV, has the electron transferred to the atom?", "Wie viel Energie in eV hat das Elektron an das Atom abgegeben?"],
              ["Enerjinin korunumu: ΔE = K − K′ = {K} − {Kp} = {dE:2} eV.", "Energy conservation: ΔE = K − K′ = {K} − {Kp} = {dE:2} eV.", "Energieerhaltung: ΔE = K − K′ = {K} − {Kp} = {dE:2} eV."]),
            P("", "j", 0, ["Atom hangi düzeye (n) uyarılmıştır?", "To which level (n) has the atom been excited?", "Auf welches Niveau (n) wurde das Atom angeregt?"],
              ["E<sub>1</sub> + ΔE = −5,14 + {dE:2} = {=dE-5.14:2} eV; bu değer n = {j} düzeyinin enerjisidir.", "E<sub>1</sub> + ΔE = −5.14 + {dE:2} = {=dE-5.14:2} eV; this is the energy of level n = {j}.", "E<sub>1</sub> + ΔE = −5,14 + {dE:2} = {=dE-5.14:2} eV; das ist die Energie des Niveaus n = {j}."]),
            P("nm", "lam", 0, ["Bu atom basamak basamak temel hâle inerken yayabileceği en uzun dalga boylu ışık kaç nm'dir?", "As this atom comes down to the ground state step by step, what is the longest wavelength of light it can emit, in nm?", "Welche größte Wellenlänge in nm kann dieses Atom aussenden, wenn es stufenweise in den Grundzustand zurückkehrt?"],
              ["En uzun dalga boyu, en küçük enerji farkına (komşu iki düzey) aittir: ΔE<sub>min</sub> = {gap:2} eV. λ = 1240 / {gap:2} ≈ {lam:0} nm.", "The longest wavelength belongs to the smallest energy gap (two adjacent levels): ΔE<sub>min</sub> = {gap:2} eV. λ = 1240 / {gap:2} ≈ {lam:0} nm.", "Die größte Wellenlänge gehört zur kleinsten Energiedifferenz (zwei benachbarte Niveaus): ΔE<sub>min</sub> = {gap:2} eV. λ = 1240 / {gap:2} ≈ {lam:0} nm."]),
          ],
        },
        { // k4: morötesi fotonla iyonlaşma → foton enerjisi, sökülen elektronun kinetik enerjisi ve sürati
          vars: { at: { values: [1, 2] }, lam: { values: [200, 160, 140, 120] }, E1: lv([-5.4, -4.3]), Ef: "1240 / lam", Ke: "Ef + E1", ve: "sqrt(2 * Ke * 1.6e-19 / 9.1e-31) / 1e6" },
          figure: figs[4],
          text: X((w) => w("Temel hâldeki Q atomlarından oluşan bir gaza dalga boyu λ = {lam} nm olan morötesi ışık gönderiliyor; bir foton, bir atomdaki elektronu tamamen söküp atabiliyor (fotoiyonlaşma). Q atomunun enerji düzeyleri şekildedir. (h·c = 1240 eV·nm; m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J) Aşağıdaki soruları cevaplayınız.",
            "Ultraviolet light of wavelength λ = {lam} nm is sent into a gas of Q atoms in the ground state; one photon can remove an electron from an atom completely (photoionization). The energy levels of atom Q are shown in the figure. (h·c = 1240 eV·nm; m<sub>e</sub> = 9.1·10⁻³¹ kg; 1 eV = 1.6·10⁻¹⁹ J) Answer the questions below.",
            "Ultraviolettes Licht der Wellenlänge λ = {lam} nm wird in ein Gas aus Q-Atomen im Grundzustand geschickt; ein Photon kann ein Elektron vollständig aus einem Atom herauslösen (Photoionisation). Die Energieniveaus des Atoms Q zeigt die Abbildung. (h·c = 1240 eV·nm; m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J) Beantworte die folgenden Fragen.")),
          parts: [
            P("eV", "Ef", 2, ["Bir morötesi fotonun enerjisi kaç eV'tur?", "What is the energy of one ultraviolet photon, in eV?", "Welche Energie in eV hat ein UV-Photon?"],
              ["E = h·c / λ = 1240 / {lam} = {Ef:2} eV.", "E = h·c / λ = 1240 / {lam} = {Ef:2} eV.", "E = h·c / λ = 1240 / {lam} = {Ef:2} eV."]),
            P("eV", "Ke", 2, ["Sökülen elektron atomdan kaç eV kinetik enerjiyle çıkar?", "With what kinetic energy, in eV, does the removed electron leave the atom?", "Mit welcher kinetischen Energie in eV verlässt das herausgelöste Elektron das Atom?"],
              ["İyonlaşma enerjisi temel düzeyden n = ∞'a çıkmak için gereken enerjidir: 0 − ({E1}) = {=-E1} eV. Artan enerji kinetik enerji olur: K = {Ef:2} − {=-E1} = {Ke:2} eV.", "The ionization energy is the energy needed to go from the ground level to n = ∞: 0 − ({E1}) = {=-E1} eV. The rest becomes kinetic energy: K = {Ef:2} − {=-E1} = {Ke:2} eV.", "Die Ionisierungsenergie ist die Energie vom Grundniveau bis n = ∞: 0 − ({E1}) = {=-E1} eV. Der Rest wird kinetische Energie: K = {Ef:2} − {=-E1} = {Ke:2} eV."]),
            P(L3("· 10⁶ m/s", "· 10⁶ m/s", "· 10⁶ m/s"), "ve", 2, ["Bu elektronun sürati kaç · 10⁶ m/s'dir?", "What is the speed of this electron, in units of 10⁶ m/s?", "Wie groß ist die Geschwindigkeit dieses Elektrons in 10⁶ m/s?"],
              ["K = {Ke:2} eV = {=Ke*1.6:3} · 10⁻¹⁹ J. v = √(2K / m<sub>e</sub>) = √(2 · {=Ke*1.6:3} · 10⁻¹⁹ / 9,1·10⁻³¹) ≈ {ve:2} · 10⁶ m/s.", "K = {Ke:2} eV = {=Ke*1.6:3} · 10⁻¹⁹ J. v = √(2K / m<sub>e</sub>) = √(2 · {=Ke*1.6:3} · 10⁻¹⁹ / 9.1·10⁻³¹) ≈ {ve:2} · 10⁶ m/s.", "K = {Ke:2} eV = {=Ke*1.6:3} · 10⁻¹⁹ J. v = √(2K / m<sub>e</sub>) = √(2 · {=Ke*1.6:3} · 10⁻¹⁹ / 9,1·10⁻³¹) ≈ {ve:2} · 10⁶ m/s."]),
          ],
        },
        { // k5: tek elektron art arda çarpışmalarla birçok atomu birinci uyarılmış düzeye çıkarır
          vars: { at: { values: [1, 2] }, K: { values: [5, 6, 7, 8.5, 9.5] }, d1: lv([1.6, 2.1]), na: "floor(K / d1 + 1e-9)", Kr: "K - na * d1" },
          where: ["Kr > 0.05", "K < pick(at, 10, 9)"],
          figure: figs[5],
          text: X((w) => w("K = {K} eV kinetik enerjili bir elektron, temel hâldeki M atomlarından oluşan bir gazda ilerlerken atomlarla art arda çarpışıyor. Her esnek olmayan çarpışmada elektronun bir atomu yalnızca birinci uyarılmış düzeye (n = 2) çıkardığı varsayılıyor. M atomunun enerji düzeyleri şekildedir. Aşağıdaki soruları cevaplayınız.",
            "An electron with kinetic energy K = {K} eV moves through a gas of M atoms in the ground state and collides with atoms one after another. Assume that in every inelastic collision the electron raises an atom only to the first excited level (n = 2). The energy levels of atom M are shown in the figure. Answer the questions below.",
            "Ein Elektron mit der kinetischen Energie K = {K} eV bewegt sich durch ein Gas aus M-Atomen im Grundzustand und stößt nacheinander mit Atomen zusammen. Nimm an, dass das Elektron bei jedem unelastischen Stoß ein Atom nur auf das erste angeregte Niveau (n = 2) hebt. Die Energieniveaus des Atoms M zeigt die Abbildung. Beantworte die folgenden Fragen.")),
          parts: [
            P("eV", "d1", 1, ["M atomunun birinci uyarılma enerjisi kaç eV'tur?", "What is the first excitation energy of atom M, in eV?", "Wie groß ist die erste Anregungsenergie des Atoms M in eV?"],
              ["Şekilden: ΔE = E<sub>2</sub> − E<sub>1</sub> = {d1:1} eV.", "From the figure: ΔE = E<sub>2</sub> − E<sub>1</sub> = {d1:1} eV.", "Aus der Abbildung: ΔE = E<sub>2</sub> − E<sub>1</sub> = {d1:1} eV."]),
            P("", "na", 0, ["Bu elektron en çok kaç atomu uyarabilir?", "At most how many atoms can this electron excite?", "Wie viele Atome kann dieses Elektron höchstens anregen?"],
              ["Her uyarmada elektron {d1:1} eV kaybeder. {K} / {d1:1} = {=K/d1:2}; tam sayı kısmı: en çok {na} atom.", "In each excitation the electron loses {d1:1} eV. {K} / {d1:1} = {=K/d1:2}; the whole-number part gives at most {na} atoms.", "Bei jeder Anregung verliert das Elektron {d1:1} eV. {K} / {d1:1} = {=K/d1:2}; der ganzzahlige Teil ergibt höchstens {na} Atome."]),
            P("eV", "Kr", 1, ["Bu çarpışmalardan sonra elektronun kinetik enerjisi kaç eV kalır?", "After these collisions, how much kinetic energy, in eV, does the electron have left?", "Wie viel kinetische Energie in eV bleibt dem Elektron nach diesen Stößen?"],
              ["K′ = K − {na} · {d1:1} = {K} − {=na*d1:1} = {Kr:1} eV; bu enerji başka bir uyarma için yetmez.", "K′ = K − {na} · {d1:1} = {K} − {=na*d1:1} = {Kr:1} eV; this is not enough for another excitation.", "K′ = K − {na} · {d1:1} = {K} − {=na*d1:1} = {Kr:1} eV; das reicht für keine weitere Anregung."]),
          ],
        },
      ],
    });
  }
})();
