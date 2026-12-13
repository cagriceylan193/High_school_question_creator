// FİZİK · modern (12. sınıf) — yeni kalıplar (#62, aile37-12; iki mc iskeleti tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37-12.js) yeniden hesaplar.
// Sabitler (metinde belirtilir): h·c = 1240 eV·nm, e = 1,6·10⁻¹⁹ C, c = 3·10⁸ m/s, h = 6,63·10⁻³⁴ J·s, m<sub>e</sub> = 9,1·10⁻³¹ kg, m<sub>p</sub> = m<sub>n</sub> = 1,67·10⁻²⁷ kg.
(function () {
  "use strict";

  // ---------- fiz12-modern-x-isini-tupu-acik: X-ışını tüpü (K = e·V, λ<sub>min</sub> = h·c / e·V) ----------
  { // aile modern-x-isini-tupu
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // X-ışını tüpü: (x, y) cam gövdenin sol üstü, w genişlik; katot solda, eğik anot sağda; X ışınları anottan aşağı
    const tup = (f, x, y, w, vEt, eEt) => {
      const xa = x + w - 30;
      return f.rect(x, y, w, 60, "ghost", 26) + f.line(x + 18, y + 18, x + 18, y + 42, "ln thick") + f.poly([[xa + 4, y + 14], [xa + 18, y + 14], [xa + 18, y + 46], [xa - 6, y + 46]]) +
        f.arrow(x + 24, y + 30, xa - 4, y + 30, "ln", 7) + f.text((x + xa) / 2, y + 18, eEt || "e⁻", { size: 11, halo: true }) +
        f.arrow(xa - 2, y + 50, xa - 26, y + 94, "acc", 8) + f.arrow(xa + 6, y + 52, xa - 6, y + 96, "acc", 8) + f.text(xa + 14, y + 84, FC(f, "X ışını", "X-rays", "Röntgenstr."), { a: "start", cls: "mut", size: 11 }) +
        f.text(x + 18, y + 74, FC(f, "katot", "cathode", "Kathode"), { cls: "mut", size: 11 }) +
        f.polyline([[x + 18, y + 18], [x + 18, y - 18], [x + w / 2 - 18, y - 18]]) + f.battery(x + w / 2 - 18, y - 18, x + w / 2 + 18, y - 18) +
        f.polyline([[x + w / 2 + 18, y - 18], [xa + 11, y - 18], [xa + 11, y + 14]]) + (vEt ? f.text(x + w / 2, y - 40, vEt, { halo: true }) : "");
    };
    const kV = (f, V) => "V = " + f.n(V) + " kV";
    const figs = {
      1: (v, f) => { // tıbbi röntgen: tüp + hasta eli + film
        const s = f.svg(340, 200);
        s.add(tup(f, 60, 58, 200, kV(f, v.V)), f.rect(150, 174, 150, 10, "obj", 2), f.text(225, 194, FC(f, "film", "film", "Film"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // diş röntgeni: gerilim V₁ → V₂
        const s = f.svg(340, 200);
        s.add(tup(f, 40, 58, 190, ""), f.text(135, 18, "V_1 = " + f.n(v.V1) + " kV  →  V_2 = " + f.n(v.V2) + " kV", { halo: true }),
          f.text(300, 128, FC(f, "diş", "tooth", "Zahn"), { cls: "mut" }), f.path("M 284 150 Q 300 136 316 150 L 312 176 L 304 166 L 296 176 L 288 166 Z", "obj"));
        return s;
      },
      3: (v, f) => { // ölçülen sürekli X ışını tayfı: kesme dalga boyu
        const s = f.svg(340, 200), L = v.lm;
        s.add(f.graph({ x: 50, y: 30, w: 230, h: 130, xmax: 3.2 * L, ymax: 1.1, xticks: [L], fx: (t) => "λ_{min} = " + f.n(t) + " pm",
          pts: [[L, 0], [1.15 * L, 0.55], [1.4 * L, 0.92], [1.7 * L, 1], [2.2 * L, 0.72], [2.7 * L, 0.45], [3.2 * L, 0.3]],
          yLabel: FC(f, "şiddet", "intensity", "Intensität"), xLabel: "λ", xLabelDx: 22 }));
        return s;
      },
      4: (v, f) => { // endüstriyel tüp: akım ve soğutma
        const s = f.svg(340, 200);
        s.add(tup(f, 50, 58, 200, kV(f, v.V) + " ,  I = " + f.n(v.I) + " mA"), f.text(296, 72, FC(f, "anot", "anode", "Anode"), { cls: "mut", size: 11 }),
          f.path("M 262 112 Q 268 104 262 96 Q 256 88 262 80", "thin"), f.path("M 272 112 Q 278 104 272 96 Q 266 88 272 80", "thin"), f.text(284, 100, FC(f, "ısı", "heat", "Wärme"), { cls: "mut", size: 11, a: "start" }));
        return s;
      },
      5: (v, f) => { // tek elektron → tek foton (frenleme ışınımı)
        const s = f.svg(340, 200);
        s.add(tup(f, 40, 58, 200, kV(f, v.V), "e⁻ (1)"), f.text(250, 176, "λ = " + f.n(v.lam) + " pm", { halo: true, a: "start" }), f.text(110, 176, FC(f, "tek foton", "one photon", "ein Photon"), { cls: "mut" }));
        return s;
      },
    };
    const SB = "(h·c = 1240 eV·nm; e = 1,6·10⁻¹⁹ C; c = 3·10⁸ m/s)", SBen = "(h·c = 1240 eV·nm; e = 1.6·10⁻¹⁹ C; c = 3·10⁸ m/s)";
    QB.add({
      id: "fiz12-modern-x-isini-tupu-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-x-isini-tupu",
      type: "yazili",
      parts: [
        P("· 10⁻¹⁵ J", "K", 2, ["Elektronlar anoda kaç joule kinetik enerjiyle çarpar? (Sonucu 10⁻¹⁵ J biriminde veriniz.)", "With what kinetic energy, in joules, do the electrons hit the anode? (Give it in units of 10⁻¹⁵ J.)", "Mit welcher kinetischen Energie in Joule treffen die Elektronen auf die Anode? (Angabe in 10⁻¹⁵ J.)"],
          ["Elektrik alanın yaptığı iş kinetik enerjiye dönüşür: K = e·V = 1,6·10⁻¹⁹ · {V}·10³ = {K:2} · 10⁻¹⁵ J (= {V} keV).", "The work done by the field becomes kinetic energy: K = e·V = 1.6·10⁻¹⁹ · {V}·10³ = {K:2} · 10⁻¹⁵ J (= {V} keV).", "Die Arbeit des Feldes wird zu kinetischer Energie: K = e·V = 1,6·10⁻¹⁹ · {V}·10³ = {K:2} · 10⁻¹⁵ J (= {V} keV)."]),
        P("pm", "lm", 1, ["Tüpün yaydığı X ışınlarının en kısa dalga boyu kaç pm'dir?", "What is the shortest wavelength of the X-rays emitted by the tube, in pm?", "Welche kürzeste Wellenlänge in pm haben die Röntgenstrahlen der Röhre?"],
          ["En kısa dalga boyu, elektronun tüm enerjisi tek fotona dönüştüğünde oluşur: λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {=1.24/V:5} nm = {lm:1} pm.", "The shortest wavelength appears when the whole energy of an electron becomes one photon: λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {=1.24/V:5} nm = {lm:1} pm.", "Die kürzeste Wellenlänge entsteht, wenn die gesamte Energie eines Elektrons in ein Photon übergeht: λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {=1.24/V:5} nm = {lm:1} pm."]),
        P("· 10¹⁸ Hz", "fm", 1, ["Bu ışınımın en büyük frekansı kaç · 10¹⁸ Hz'dir?", "What is the highest frequency of this radiation, in units of 10¹⁸ Hz?", "Wie groß ist die höchste Frequenz dieser Strahlung in 10¹⁸ Hz?"],
          ["f<sub>maks</sub> = c / λ<sub>min</sub> = 3·10⁸ / ({lm:1}·10⁻¹²) = {fm:1} · 10¹⁸ Hz.", "f<sub>max</sub> = c / λ<sub>min</sub> = 3·10⁸ / ({lm:1}·10⁻¹²) = {fm:1} · 10¹⁸ Hz.", "f<sub>max</sub> = c / λ<sub>min</sub> = 3·10⁸ / ({lm:1}·10⁻¹²) = {fm:1} · 10¹⁸ Hz."]),
      ],
      scenarios: [
        { // k1: tıbbi röntgen cihazı; K, λmin, fmax
          vars: { V: { values: [40, 50, 62, 80, 100] }, K: "0.16 * V", lm: "1240 / V", fm: "300 / lm" },
          figure: figs[1],
          text: X((w) => w("Bir hastanedeki röntgen cihazının tüpünde elektronlar ısıtılan katottan durgun hâlde çıkıp V = {V} kV'luk gerilimle hızlandırılıyor ve tungsten anoda çarparak X ışını oluşturuyor. " + SB + " Aşağıdaki soruları cevaplayınız.",
            "In the tube of a hospital X-ray machine, electrons leave the heated cathode at rest, are accelerated through V = {V} kV and produce X-rays when they hit the tungsten anode. " + SBen + " Answer the questions below.",
            "In der Röhre eines Röntgengeräts im Krankenhaus verlassen Elektronen die geheizte Kathode aus der Ruhe, werden mit V = {V} kV beschleunigt und erzeugen beim Aufprall auf die Wolframanode Röntgenstrahlung. " + SB + " Beantworte die folgenden Fragen.")),
        },
        { // k2: diş röntgeni; gerilim artırılınca kesme dalga boyu
          vars: { V1: { values: [50, 60, 62] }, dV: { values: [10, 20, 30] }, V2: "V1 + dV", L1: "1240 / V1", L2: "1240 / V2", R: "L1 / L2" },
          figure: figs[2],
          text: X((w) => w("Bir diş kliniğindeki röntgen tüpünün hızlandırma gerilimi, daha sert (girgin) ışın elde etmek için V<sub>1</sub> = {V1} kV değerinden V<sub>2</sub> = {V2} kV değerine çıkarılıyor. (h·c = 1240 eV·nm) Aşağıdaki soruları cevaplayınız.",
            "To get harder (more penetrating) rays, the accelerating voltage of the X-ray tube in a dental clinic is raised from V<sub>1</sub> = {V1} kV to V<sub>2</sub> = {V2} kV. (h·c = 1240 eV·nm) Answer the questions below.",
            "Um härtere (durchdringendere) Strahlung zu erhalten, wird die Beschleunigungsspannung der Röntgenröhre einer Zahnarztpraxis von V<sub>1</sub> = {V1} kV auf V<sub>2</sub> = {V2} kV erhöht. (h·c = 1240 eV·nm) Beantworte die folgenden Fragen.")),
          parts: [
            P("pm", "L1", 1, ["İlk durumda X ışınlarının en kısa dalga boyu kaç pm'dir?", "What is the shortest X-ray wavelength at first, in pm?", "Wie groß ist die kürzeste Wellenlänge der Röntgenstrahlen zu Beginn, in pm?"],
              ["λ<sub>1</sub> = h·c / (e·V<sub>1</sub>) = 1240 eV·nm / ({V1}·10³ eV) = {L1:1} pm.", "λ<sub>1</sub> = h·c / (e·V<sub>1</sub>) = 1240 eV·nm / ({V1}·10³ eV) = {L1:1} pm.", "λ<sub>1</sub> = h·c / (e·V<sub>1</sub>) = 1240 eV·nm / ({V1}·10³ eV) = {L1:1} pm."]),
            P("pm", "L2", 1, ["Gerilim artırıldıktan sonra en kısa dalga boyu kaç pm olur?", "After the voltage is raised, what is the shortest wavelength, in pm?", "Wie groß ist die kürzeste Wellenlänge nach der Erhöhung der Spannung, in pm?"],
              ["λ<sub>2</sub> = 1240 eV·nm / ({V2}·10³ eV) = {L2:1} pm. Gerilim büyüdükçe elektronların enerjisi artar, en kısa dalga boyu kısalır.", "λ<sub>2</sub> = 1240 eV·nm / ({V2}·10³ eV) = {L2:1} pm. With a higher voltage the electrons have more energy, so the shortest wavelength gets shorter.", "λ<sub>2</sub> = 1240 eV·nm / ({V2}·10³ eV) = {L2:1} pm. Bei höherer Spannung haben die Elektronen mehr Energie, also wird die kürzeste Wellenlänge kleiner."]),
            P("", "R", 2, ["λ<sub>1</sub> / λ<sub>2</sub> oranı kaçtır?", "What is the ratio λ<sub>1</sub> / λ<sub>2</sub>?", "Wie groß ist das Verhältnis λ<sub>1</sub> / λ<sub>2</sub>?"],
              ["λ<sub>min</sub> gerilimle ters orantılıdır: λ<sub>1</sub> / λ<sub>2</sub> = V<sub>2</sub> / V<sub>1</sub> = {V2} / {V1} = {R:2}.", "λ<sub>min</sub> is inversely proportional to the voltage: λ<sub>1</sub> / λ<sub>2</sub> = V<sub>2</sub> / V<sub>1</sub> = {V2} / {V1} = {R:2}.", "λ<sub>min</sub> ist umgekehrt proportional zur Spannung: λ<sub>1</sub> / λ<sub>2</sub> = V<sub>2</sub> / V<sub>1</sub> = {V2} / {V1} = {R:2}."]),
          ],
        },
        { // k3: kristalografi laboratuvarı; ölçülen tayftan gerilim, elektron sürati, saniyedeki elektron sayısı
          vars: { lm: { values: [62, 77.5, 124, 155, 248] }, I: { values: [1, 2, 5, 10] }, V: "1240 / lm", ve: "sqrt(2 * 1.6e-19 * V * 1000 / 9.1e-31) / 1e7", N: "I * 1e-3 / 1.6e-19 / 1e15" },
          figure: figs[3],
          text: X((w) => w("Bir kristalografi laboratuvarında X ışını tüpünün sürekli tayfı ölçülüyor; tayfın en kısa dalga boyu (kesme dalga boyu) şekildeki gibi λ<sub>min</sub> = {lm} pm bulunuyor. Tüpten geçen akım I = {I} mA'dir. (h·c = 1240 eV·nm; e = 1,6·10⁻¹⁹ C; m<sub>e</sub> = 9,1·10⁻³¹ kg; göreli etkileri ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "In a crystallography laboratory the continuous spectrum of an X-ray tube is measured; its shortest wavelength (cut-off wavelength) is found to be λ<sub>min</sub> = {lm} pm, as in the figure. The tube current is I = {I} mA. (h·c = 1240 eV·nm; e = 1.6·10⁻¹⁹ C; m<sub>e</sub> = 9.1·10⁻³¹ kg; neglect relativistic effects.) Answer the questions below.",
            "In einem Kristallografielabor wird das kontinuierliche Spektrum einer Röntgenröhre gemessen; seine kürzeste Wellenlänge (Grenzwellenlänge) beträgt wie in der Abbildung λ<sub>min</sub> = {lm} pm. Der Röhrenstrom ist I = {I} mA. (h·c = 1240 eV·nm; e = 1,6·10⁻¹⁹ C; m<sub>e</sub> = 9,1·10⁻³¹ kg; relativistische Effekte vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("kV", "V", 0, ["Tüpün hızlandırma gerilimi kaç kV'tur?", "What is the accelerating voltage of the tube, in kV?", "Wie groß ist die Beschleunigungsspannung der Röhre in kV?"],
              ["e·V = h·c / λ<sub>min</sub> ⇒ V = 1240 eV·nm / ({lm}·10⁻³ nm) / e = {=1240/lm*1000:0} V = {V:0} kV.", "e·V = h·c / λ<sub>min</sub> ⇒ V = 1240 eV·nm / ({lm}·10⁻³ nm) / e = {=1240/lm*1000:0} V = {V:0} kV.", "e·V = h·c / λ<sub>min</sub> ⇒ V = 1240 eV·nm / ({lm}·10⁻³ nm) / e = {=1240/lm*1000:0} V = {V:0} kV."]),
            P("· 10⁷ m/s", "ve", 2, ["Elektronlar anoda kaç · 10⁷ m/s süratle çarpar?", "With what speed do the electrons hit the anode, in units of 10⁷ m/s?", "Mit welcher Geschwindigkeit treffen die Elektronen auf die Anode, in 10⁷ m/s?"],
              ["½·m·v² = e·V ⇒ v = √(2·e·V / m<sub>e</sub>) = √(2 · 1,6·10⁻¹⁹ · {=V*1000:0} / 9,1·10⁻³¹) ≈ {ve:2} · 10⁷ m/s.", "½·m·v² = e·V ⇒ v = √(2·e·V / m<sub>e</sub>) = √(2 · 1.6·10⁻¹⁹ · {=V*1000:0} / 9.1·10⁻³¹) ≈ {ve:2} · 10⁷ m/s.", "½·m·v² = e·V ⇒ v = √(2·e·V / m<sub>e</sub>) = √(2 · 1,6·10⁻¹⁹ · {=V*1000:0} / 9,1·10⁻³¹) ≈ {ve:2} · 10⁷ m/s."]),
            P(L3("· 10¹⁵ elektron/s", "· 10¹⁵ electrons/s", "· 10¹⁵ Elektronen/s"), "N", 2, ["Anoda saniyede kaç elektron çarpar? (· 10¹⁵ biriminde)", "How many electrons hit the anode per second? (in units of 10¹⁵)", "Wie viele Elektronen treffen pro Sekunde auf die Anode? (in 10¹⁵)"],
              ["I = n·e / t ⇒ n / t = I / e = {I}·10⁻³ / 1,6·10⁻¹⁹ = {N:2} · 10¹⁵ elektron/s.", "I = n·e / t ⇒ n / t = I / e = {I}·10⁻³ / 1.6·10⁻¹⁹ = {N:2} · 10¹⁵ electrons/s.", "I = n·e / t ⇒ n / t = I / e = {I}·10⁻³ / 1,6·10⁻¹⁹ = {N:2} · 10¹⁵ Elektronen/s."]),
          ],
        },
        { // k4: endüstriyel kaynak denetim tüpü; λmin, elektrik gücü, anotta ısıya dönüşen güç
          vars: { V: { values: [100, 120, 150, 200] }, I: { values: [2, 4, 5, 8] }, eta: { values: [0.5, 1, 2] }, lm: "1240 / V", Pe: "V * I", Q: "Pe * (1 - eta / 100)" },
          figure: figs[4],
          text: X((w) => w("Kaynak dikişlerini denetlemekte kullanılan endüstriyel bir X ışını tüpü V = {V} kV gerilim ve I = {I} mA akımla çalışıyor. Elektronların anoda taşıdığı enerjinin yalnızca %{eta} kadarı X ışınına dönüşüyor, geri kalanı anotta ısıya dönüşüyor ve soğutma suyuyla uzaklaştırılıyor. (h·c = 1240 eV·nm) Aşağıdaki soruları cevaplayınız.",
            "An industrial X-ray tube used to inspect welds operates at V = {V} kV and I = {I} mA. Only {eta}% of the energy the electrons carry to the anode becomes X-rays; the rest turns into heat in the anode and is carried away by cooling water. (h·c = 1240 eV·nm) Answer the questions below.",
            "Eine Industrie-Röntgenröhre zur Prüfung von Schweißnähten arbeitet mit V = {V} kV und I = {I} mA. Nur {eta} % der Energie, die die Elektronen zur Anode bringen, wird zu Röntgenstrahlung; der Rest wird in der Anode zu Wärme und vom Kühlwasser abgeführt. (h·c = 1240 eV·nm) Beantworte die folgenden Fragen.")),
          parts: [
            P("pm", "lm", 1, ["Tüpün yaydığı X ışınlarının en kısa dalga boyu kaç pm'dir?", "What is the shortest wavelength of the X-rays emitted by the tube, in pm?", "Welche kürzeste Wellenlänge in pm haben die Röntgenstrahlen der Röhre?"],
              ["λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {lm:1} pm.", "λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {lm:1} pm.", "λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {lm:1} pm."]),
            P("W", "Pe", 0, ["Elektron demetinin anoda taşıdığı güç kaç W'tır?", "What power does the electron beam deliver to the anode, in W?", "Welche Leistung in W bringt der Elektronenstrahl zur Anode?"],
              ["Her saniye I / e elektron, her biri e·V enerjiyle çarpar: P = V·I = {V}·10³ V · {I}·10⁻³ A = {Pe:0} W.", "Every second I / e electrons arrive, each with energy e·V: P = V·I = {V}·10³ V · {I}·10⁻³ A = {Pe:0} W.", "Pro Sekunde treffen I / e Elektronen mit je e·V Energie auf: P = V·I = {V}·10³ V · {I}·10⁻³ A = {Pe:0} W."]),
            P("W", "Q", 1, ["Anotta her saniye kaç joule ısı açığa çıkar? (Sonucu W olarak veriniz.)", "How many joules of heat are produced in the anode every second? (Give the answer in W.)", "Wie viele Joule Wärme entstehen jede Sekunde in der Anode? (Angabe in W.)"],
              ["X ışınına giden güç {Pe:0} · {eta}/100 = {=Pe*eta/100:1} W; kalan güç ısıya dönüşür: P<sub>ısı</sub> = {Pe:0} − {=Pe*eta/100:1} = {Q:1} W.", "The power going into X-rays is {Pe:0} · {eta}/100 = {=Pe*eta/100:1} W; the rest becomes heat: P<sub>heat</sub> = {Pe:0} − {=Pe*eta/100:1} = {Q:1} W.", "Die Leistung der Röntgenstrahlung ist {Pe:0} · {eta}/100 = {=Pe*eta/100:1} W; der Rest wird zu Wärme: P<sub>Wärme</sub> = {Pe:0} − {=Pe*eta/100:1} = {Q:1} W."]),
          ],
        },
        { // k5: mamografi tüpünde tek elektron, hedefte tek foton yayıp yavaşlıyor
          vars: { V: { values: [25, 28, 30, 35] }, lam: { values: [50, 62, 80, 100, 124] }, lm: "1240 / V", Ef: "1240 / lam", Kr: "V - Ef" },
          where: ["Kr > 0.5"],
          figure: figs[5],
          text: X((w) => w("Bir mamografi cihazının tüpünde V = {V} kV'luk gerilimle hızlandırılan tek bir elektron, anottaki bir çekirdeğin yakınından geçerken yavaşlıyor ve dalga boyu λ = {lam} pm olan tek bir X ışını fotonu yayıyor (frenleme ışınımı). (h·c = 1240 eV·nm) Aşağıdaki soruları cevaplayınız.",
            "In the tube of a mammography device a single electron, accelerated through V = {V} kV, is slowed down while passing near a nucleus in the anode and emits a single X-ray photon of wavelength λ = {lam} pm (bremsstrahlung). (h·c = 1240 eV·nm) Answer the questions below.",
            "In der Röhre eines Mammografiegeräts wird ein einzelnes, mit V = {V} kV beschleunigtes Elektron beim Vorbeiflug an einem Kern der Anode abgebremst und sendet ein einzelnes Röntgenphoton der Wellenlänge λ = {lam} pm aus (Bremsstrahlung). (h·c = 1240 eV·nm) Beantworte die folgenden Fragen.")),
          parts: [
            P("pm", "lm", 1, ["Bu tüpte oluşabilecek en kısa dalga boyu kaç pm'dir?", "What is the shortest wavelength that can be produced in this tube, in pm?", "Welche kürzeste Wellenlänge in pm kann in dieser Röhre entstehen?"],
              ["λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {lm:1} pm. Yayılan foton ({lam} pm) bundan uzun olduğundan elektron enerjisinin yalnız bir kısmını vermiştir.", "λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {lm:1} pm. The emitted photon ({lam} pm) is longer, so the electron gave away only part of its energy.", "λ<sub>min</sub> = h·c / (e·V) = 1240 eV·nm / ({V}·10³ eV) = {lm:1} pm. Das ausgesandte Photon ({lam} pm) ist länger, also hat das Elektron nur einen Teil seiner Energie abgegeben."]),
            P("keV", "Ef", 2, ["Yayılan fotonun enerjisi kaç keV'tur?", "What is the energy of the emitted photon, in keV?", "Welche Energie in keV hat das ausgesandte Photon?"],
              ["E = h·c / λ = 1240 eV·nm / ({lam}·10⁻³ nm) = {=Ef*1000:0} eV = {Ef:2} keV.", "E = h·c / λ = 1240 eV·nm / ({lam}·10⁻³ nm) = {=Ef*1000:0} eV = {Ef:2} keV.", "E = h·c / λ = 1240 eV·nm / ({lam}·10⁻³ nm) = {=Ef*1000:0} eV = {Ef:2} keV."]),
            P("keV", "Kr", 2, ["Foton yayıldıktan sonra elektronun kinetik enerjisi kaç keV kalır?", "After emitting the photon, what kinetic energy does the electron still have, in keV?", "Welche kinetische Energie in keV hat das Elektron nach der Aussendung des Photons noch?"],
              ["Elektronun başlangıç enerjisi e·V = {V} keV. Enerjinin korunumu: K′ = {V} − {Ef:2} = {Kr:2} keV.", "The electron's initial energy is e·V = {V} keV. Energy conservation: K′ = {V} − {Ef:2} = {Kr:2} keV.", "Die Anfangsenergie des Elektrons ist e·V = {V} keV. Energieerhaltung: K′ = {V} − {Ef:2} = {Kr:2} keV."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-modern-de-broglie-acik: de Broglie dalga boyu (λ = h / p), hızlandırılmış parçacıklar ve makroskobik cisimler ----------
  { // aile modern-de-broglie
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const SEL = (v, arr) => arr.map((s, i) => `{if:${v} == ${i + 1}|${s}|}`).join("");
    const TOP = [["tenis topu", "tennis ball", "Tennisball", 57], ["beyzbol topu", "baseball", "Baseball", 145], ["kriket topu", "cricket ball", "Cricketball", 160], ["voleybol topu", "volleyball", "Volleyball", 270], ["futbol topu", "football", "Fußball", 430]];
    const parc = (f, x, y, et, r = 8) => f.circle(x, y, r) + f.text(x, y, et, { size: 10 });
    const levha = (f, x, y, h) => f.line(x, y, x, y + h, "ln thick");
    const figs = {
      1: (v, f) => { // Davisson–Germer: elektron tabancası + kristal + dedektör
        const s = f.svg(340, 190);
        s.add(f.rect(14, 60, 56, 30, "obj", 4), f.text(42, 104, FC(f, "elektron tabancası", "electron gun", "Elektronenkanone"), { cls: "mut", size: 11 }),
          f.text(42, 44, "V = " + f.n(v.V) + " V", { halo: true }), f.arrow(72, 75, 176, 75, "ln", 8), parc(f, 110, 75, "e⁻", 7),
          f.rect(178, 52, 14, 46, "obj"), f.text(185, 116, FC(f, "nikel kristali", "nickel crystal", "Nickelkristall"), { cls: "mut", size: 11 }),
          f.arrow(194, 70, 264, 30, "acc", 8), f.rect(266, 14, 40, 24, "obj", 4), f.text(286, 50, FC(f, "dedektör", "detector", "Detektor"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // reaktörden çıkan ısıl nötron demeti
        const s = f.svg(340, 190);
        s.add(f.rect(14, 40, 80, 80, "obj", 6), f.rect(26, 52, 56, 56, "ghost", 28), f.text(54, 136, FC(f, "reaktör", "reactor", "Reaktor"), { cls: "mut" }),
          f.arrow(96, 80, 236, 80, "ln", 8), parc(f, 140, 80, "n", 7), parc(f, 180, 80, "n", 7), f.text(166, 56, "v = " + f.n(v.v) + " m/s", { halo: true }),
          f.rect(240, 58, 14, 44, "obj"), f.text(247, 120, FC(f, "kristal", "crystal", "Kristall"), { cls: "mut" }));
        return s;
      },
      3: (v, f) => { // proton hızlandırıcı: iki levha arası V
        const s = f.svg(340, 190);
        s.add(levha(f, 70, 40, 80), levha(f, 230, 40, 80), f.text(70, 30, "+", { size: 14 }), f.text(230, 30, "−", { size: 14 }), parc(f, 84, 80, "p", 7), f.arrow(94, 80, 218, 80, "acc", 8),
          f.dimH(70, 230, 150, "V = " + f.n(v.V) + " kV", false, true), f.text(271, 120, FC(f, "hedef", "target", "Ziel"), { cls: "mut" }), f.rect(266, 56, 10, 48, "obj"),
          f.text(78, 104, FC(f, "durgun", "at rest", "in Ruhe"), { cls: "mut", size: 11, a: "start" }));
        return s;
      },
      4: (v, f) => { // fırlatılan top
        const s = f.svg(340, 170), t = TOP[v.b - 1], r = 10 + v.b * 2.5;
        s.add(f.ground(20, 320, 140), f.circle(90, 140 - r - 30, r), f.arrow(90 + r + 6, 140 - r - 30, 230, 140 - r - 30, "acc", 9),
          f.text(160, 140 - r - 14, "v = " + f.n(v.v) + " m/s", { halo: true }), f.text(90, 140 - 2 * r - 44, FC(f, t[0], t[1], t[2]) + ": " + f.n(t[3]) + " g", { halo: true }));
        return s;
      },
      5: (v, f) => { // elektron mikroskobu sütunu (tasarım): istenen λ
        const s = f.svg(340, 200);
        s.add(f.rect(130, 10, 80, 26, "obj", 4), f.text(240, 23, FC(f, "katot", "cathode", "Kathode"), { cls: "mut", a: "start" }), f.line(140, 60, 200, 60, "ln thick"),
          f.text(240, 60, "V = ?", { halo: true, a: "start" }), f.arrow(170, 38, 170, 150, "ln", 8), parc(f, 170, 100, "e⁻", 7), f.rect(140, 152, 60, 8, "obj"),
          f.text(240, 120, "λ = " + f.n(v.lam) + " pm", { halo: true, a: "start" }), f.text(170, 182, FC(f, "örnek", "sample", "Probe"), { cls: "mut" }));
        return s;
      },
    };
    const HM = "(h = 6,63·10⁻³⁴ J·s; m<sub>e</sub> = 9,1·10⁻³¹ kg; e = 1,6·10⁻¹⁹ C)", HMen = "(h = 6.63·10⁻³⁴ J·s; m<sub>e</sub> = 9.1·10⁻³¹ kg; e = 1.6·10⁻¹⁹ C)";
    QB.add({
      id: "fiz12-modern-de-broglie-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-de-broglie",
      type: "yazili",
      parts: [
        P("· 10⁻¹⁸ J", "K", 2, ["Elektronların kinetik enerjisi kaç joule'dür? (· 10⁻¹⁸ J biriminde)", "What is the kinetic energy of the electrons, in joules? (in units of 10⁻¹⁸ J)", "Wie groß ist die kinetische Energie der Elektronen in Joule? (in 10⁻¹⁸ J)"],
          ["K = e·V = 1,6·10⁻¹⁹ · {V} = {K:2} · 10⁻¹⁸ J.", "K = e·V = 1.6·10⁻¹⁹ · {V} = {K:2} · 10⁻¹⁸ J.", "K = e·V = 1,6·10⁻¹⁹ · {V} = {K:2} · 10⁻¹⁸ J."]),
        P("· 10⁻²⁴ kg·m/s", "p", 2, ["Bir elektronun momentumu kaç kg·m/s'dir? (· 10⁻²⁴ biriminde)", "What is the momentum of one electron, in kg·m/s? (in units of 10⁻²⁴)", "Wie groß ist der Impuls eines Elektrons in kg·m/s? (in 10⁻²⁴)"],
          ["K = p² / (2m) ⇒ p = √(2·m·K) = √(2 · 9,1·10⁻³¹ · {K:2}·10⁻¹⁸) ≈ {p:2} · 10⁻²⁴ kg·m/s.", "K = p² / (2m) ⇒ p = √(2·m·K) = √(2 · 9.1·10⁻³¹ · {K:2}·10⁻¹⁸) ≈ {p:2} · 10⁻²⁴ kg·m/s.", "K = p² / (2m) ⇒ p = √(2·m·K) = √(2 · 9,1·10⁻³¹ · {K:2}·10⁻¹⁸) ≈ {p:2} · 10⁻²⁴ kg·m/s."]),
        P("pm", "lam", 0, ["Elektronların de Broglie dalga boyu kaç pm'dir?", "What is the de Broglie wavelength of the electrons, in pm?", "Wie groß ist die De-Broglie-Wellenlänge der Elektronen in pm?"],
          ["λ = h / p = 6,63·10⁻³⁴ / ({p:2}·10⁻²⁴) ≈ {lam:0} · 10⁻¹² m = {lam:0} pm. Bu değer kristaldeki atomlar arası uzaklıkla aynı büyüklüktedir; bu yüzden kırınım gözlenir.", "λ = h / p = 6.63·10⁻³⁴ / ({p:2}·10⁻²⁴) ≈ {lam:0} · 10⁻¹² m = {lam:0} pm. This is of the same order as the spacing of atoms in the crystal, which is why diffraction is observed.", "λ = h / p = 6,63·10⁻³⁴ / ({p:2}·10⁻²⁴) ≈ {lam:0} · 10⁻¹² m = {lam:0} pm. Das liegt in der Größenordnung der Atomabstände im Kristall; deshalb wird Beugung beobachtet."]),
      ],
      scenarios: [
        { // k1: Davisson–Germer deneyi; K → p → λ
          vars: { V: { values: [25, 54, 100, 150, 200] }, K: "1.6 * V / 10", p: "sqrt(2 * 9.1e-31 * K * 1e-18) / 1e-24", lam: "6.63e-34 / (p * 1e-24) / 1e-12" },
          figure: figs[1],
          text: X((w) => w("Davisson–Germer deneyindeki gibi, bir elektron tabancasında durgun hâlden V = {V} V'luk gerilimle hızlandırılan elektronlar bir nikel kristaline gönderiliyor ve saçılan elektronlarda kırınım deseni gözleniyor. " + HM + " Aşağıdaki soruları cevaplayınız.",
            "As in the Davisson–Germer experiment, electrons accelerated from rest through V = {V} V in an electron gun are sent onto a nickel crystal, and a diffraction pattern is observed in the scattered electrons. " + HMen + " Answer the questions below.",
            "Wie beim Davisson-Germer-Versuch werden Elektronen, die in einer Elektronenkanone aus der Ruhe mit V = {V} V beschleunigt wurden, auf einen Nickelkristall geschickt; bei den gestreuten Elektronen wird ein Beugungsmuster beobachtet. " + HM + " Beantworte die folgenden Fragen.")),
        },
        { // k2: reaktörden ısıl nötronlar; p → λ → K (meV)
          vars: { v: { values: [1000, 1500, 2000, 2200, 2500, 3000] }, p: "1.67e-27 * v / 1e-24", lam: "6.63e-34 / (p * 1e-24) / 1e-12", K: "0.5 * 1.67e-27 * v * v / 1.6e-19 * 1000" },
          figure: figs[2],
          text: X((w) => w("Bir araştırma reaktöründen çıkan ısıl (yavaş) nötronlar, v = {v} m/s süratle bir kristale gönderilerek kristalin yapısı inceleniyor. (h = 6,63·10⁻³⁴ J·s; m<sub>n</sub> = 1,67·10⁻²⁷ kg; 1 eV = 1,6·10⁻¹⁹ J) Aşağıdaki soruları cevaplayınız.",
            "Thermal (slow) neutrons from a research reactor are sent onto a crystal with speed v = {v} m/s to study the crystal's structure. (h = 6.63·10⁻³⁴ J·s; m<sub>n</sub> = 1.67·10⁻²⁷ kg; 1 eV = 1.6·10⁻¹⁹ J) Answer the questions below.",
            "Thermische (langsame) Neutronen aus einem Forschungsreaktor werden mit v = {v} m/s auf einen Kristall geschickt, um seine Struktur zu untersuchen. (h = 6,63·10⁻³⁴ J·s; m<sub>n</sub> = 1,67·10⁻²⁷ kg; 1 eV = 1,6·10⁻¹⁹ J) Beantworte die folgenden Fragen.")),
          parts: [
            P("· 10⁻²⁴ kg·m/s", "p", 2, ["Bir nötronun momentumu kaç kg·m/s'dir? (· 10⁻²⁴ biriminde)", "What is the momentum of one neutron, in kg·m/s? (in units of 10⁻²⁴)", "Wie groß ist der Impuls eines Neutrons in kg·m/s? (in 10⁻²⁴)"],
              ["p = m·v = 1,67·10⁻²⁷ · {v} = {p:2} · 10⁻²⁴ kg·m/s.", "p = m·v = 1.67·10⁻²⁷ · {v} = {p:2} · 10⁻²⁴ kg·m/s.", "p = m·v = 1,67·10⁻²⁷ · {v} = {p:2} · 10⁻²⁴ kg·m/s."]),
            P("pm", "lam", 0, ["Nötronların de Broglie dalga boyu kaç pm'dir?", "What is the de Broglie wavelength of the neutrons, in pm?", "Wie groß ist die De-Broglie-Wellenlänge der Neutronen in pm?"],
              ["λ = h / p = 6,63·10⁻³⁴ / ({p:2}·10⁻²⁴) ≈ {lam:0} pm.", "λ = h / p = 6.63·10⁻³⁴ / ({p:2}·10⁻²⁴) ≈ {lam:0} pm.", "λ = h / p = 6,63·10⁻³⁴ / ({p:2}·10⁻²⁴) ≈ {lam:0} pm."]),
            P("meV", "K", 1, ["Bir nötronun kinetik enerjisi kaç meV'tur? (1 meV = 10⁻³ eV)", "What is the kinetic energy of one neutron, in meV? (1 meV = 10⁻³ eV)", "Wie groß ist die kinetische Energie eines Neutrons in meV? (1 meV = 10⁻³ eV)"],
              ["K = ½·m·v² = ½ · 1,67·10⁻²⁷ · {v}² = {=0.5*1.67*v*v/1e6:3} · 10⁻²¹ J; eV'a çevirince K = {=0.5*1.67*v*v/1e6:3}·10⁻²¹ / 1,6·10⁻¹⁹ ≈ {K:1} meV.", "K = ½·m·v² = ½ · 1.67·10⁻²⁷ · {v}² = {=0.5*1.67*v*v/1e6:3} · 10⁻²¹ J; in eV, K = {=0.5*1.67*v*v/1e6:3}·10⁻²¹ / 1.6·10⁻¹⁹ ≈ {K:1} meV.", "K = ½·m·v² = ½ · 1,67·10⁻²⁷ · {v}² = {=0.5*1.67*v*v/1e6:3} · 10⁻²¹ J; in eV: K = {=0.5*1.67*v*v/1e6:3}·10⁻²¹ / 1,6·10⁻¹⁹ ≈ {K:1} meV."]),
          ],
        },
        { // k3: proton hızlandırıcısı; K → v → λ (fm)
          vars: { V: { values: [1, 2, 5, 10, 20] }, K: "1.6 * V", vp: "sqrt(2 * K * 1e-16 / 1.67e-27) / 1e5", lam: "6.63e-34 / (1.67e-27 * vp * 1e5) / 1e-15" },
          figure: figs[3],
          text: X((w) => w("Küçük bir parçacık hızlandırıcısında durgun hâldeki protonlar, aralarında V = {V} kV potansiyel farkı bulunan iki levha arasında hızlandırılıp bir hedefe gönderiliyor. (h = 6,63·10⁻³⁴ J·s; m<sub>p</sub> = 1,67·10⁻²⁷ kg; e = 1,6·10⁻¹⁹ C; göreli etkileri ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "In a small particle accelerator, protons initially at rest are accelerated between two plates with a potential difference of V = {V} kV and sent onto a target. (h = 6.63·10⁻³⁴ J·s; m<sub>p</sub> = 1.67·10⁻²⁷ kg; e = 1.6·10⁻¹⁹ C; neglect relativistic effects.) Answer the questions below.",
            "In einem kleinen Teilchenbeschleuniger werden ruhende Protonen zwischen zwei Platten mit der Potentialdifferenz V = {V} kV beschleunigt und auf ein Ziel geschickt. (h = 6,63·10⁻³⁴ J·s; m<sub>p</sub> = 1,67·10⁻²⁷ kg; e = 1,6·10⁻¹⁹ C; relativistische Effekte vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("· 10⁻¹⁶ J", "K", 2, ["Bir protonun kazandığı kinetik enerji kaç joule'dür? (· 10⁻¹⁶ J biriminde)", "What kinetic energy does one proton gain, in joules? (in units of 10⁻¹⁶ J)", "Welche kinetische Energie in Joule gewinnt ein Proton? (in 10⁻¹⁶ J)"],
              ["K = e·V = 1,6·10⁻¹⁹ · {V}·10³ = {K:2} · 10⁻¹⁶ J.", "K = e·V = 1.6·10⁻¹⁹ · {V}·10³ = {K:2} · 10⁻¹⁶ J.", "K = e·V = 1,6·10⁻¹⁹ · {V}·10³ = {K:2} · 10⁻¹⁶ J."]),
            P("· 10⁵ m/s", "vp", 2, ["Protonların sürati kaç · 10⁵ m/s'dir?", "What is the speed of the protons, in units of 10⁵ m/s?", "Wie groß ist die Geschwindigkeit der Protonen in 10⁵ m/s?"],
              ["½·m·v² = K ⇒ v = √(2K / m<sub>p</sub>) = √(2 · {K:2}·10⁻¹⁶ / 1,67·10⁻²⁷) ≈ {vp:2} · 10⁵ m/s.", "½·m·v² = K ⇒ v = √(2K / m<sub>p</sub>) = √(2 · {K:2}·10⁻¹⁶ / 1.67·10⁻²⁷) ≈ {vp:2} · 10⁵ m/s.", "½·m·v² = K ⇒ v = √(2K / m<sub>p</sub>) = √(2 · {K:2}·10⁻¹⁶ / 1,67·10⁻²⁷) ≈ {vp:2} · 10⁵ m/s."]),
            P("fm", "lam", 0, ["Protonların de Broglie dalga boyu kaç fm'dir? (1 fm = 10⁻¹⁵ m)", "What is the de Broglie wavelength of the protons, in fm? (1 fm = 10⁻¹⁵ m)", "Wie groß ist die De-Broglie-Wellenlänge der Protonen in fm? (1 fm = 10⁻¹⁵ m)"],
              ["λ = h / (m·v) = 6,63·10⁻³⁴ / (1,67·10⁻²⁷ · {vp:2}·10⁵) ≈ {lam:0} fm.", "λ = h / (m·v) = 6.63·10⁻³⁴ / (1.67·10⁻²⁷ · {vp:2}·10⁵) ≈ {lam:0} fm.", "λ = h / (m·v) = 6,63·10⁻³⁴ / (1,67·10⁻²⁷ · {vp:2}·10⁵) ≈ {lam:0} fm."]),
          ],
        },
        { // k4: makroskobik top; p → λ → aynı süratli elektronla karşılaştırma
          vars: { b: { values: [1, 2, 3, 4, 5] }, v: { values: [15, 20, 25, 30] }, m: "pick(b, 0.057, 0.145, 0.16, 0.27, 0.43)", p: "m * v", lam: "6.63 / p", R: "m / 9.1e-31 / 1e29" },
          figure: figs[4],
          text: X((w) => w(`Kütlesi m = {=m*1000:0} g olan bir ${SEL("b", TOP.map((t) => t[0]))} v = {v} m/s süratle fırlatılıyor. (h = 6,63·10⁻³⁴ J·s; m<sub>e</sub> = 9,1·10⁻³¹ kg) Aşağıdaki soruları cevaplayınız.`,
            `A ${SEL("b", TOP.map((t) => t[1]))} of mass m = {=m*1000:0} g is thrown with speed v = {v} m/s. (h = 6.63·10⁻³⁴ J·s; m<sub>e</sub> = 9.1·10⁻³¹ kg) Answer the questions below.`,
            `Ein ${SEL("b", TOP.map((t) => t[2]))} der Masse m = {=m*1000:0} g wird mit v = {v} m/s geworfen. (h = 6,63·10⁻³⁴ J·s; m<sub>e</sub> = 9,1·10⁻³¹ kg) Beantworte die folgenden Fragen.`)),
          parts: [
            P("kg·m/s", "p", 2, ["Topun momentumu kaç kg·m/s'dir?", "What is the momentum of the ball, in kg·m/s?", "Wie groß ist der Impuls des Balls in kg·m/s?"],
              ["p = m·v = {m} · {v} = {p:2} kg·m/s.", "p = m·v = {m} · {v} = {p:2} kg·m/s.", "p = m·v = {m} · {v} = {p:2} kg·m/s."]),
            P("· 10⁻³⁴ m", "lam", 2, ["Topun de Broglie dalga boyu kaç m'dir? (· 10⁻³⁴ m biriminde)", "What is the de Broglie wavelength of the ball, in m? (in units of 10⁻³⁴ m)", "Wie groß ist die De-Broglie-Wellenlänge des Balls in m? (in 10⁻³⁴ m)"],
              ["λ = h / p = 6,63·10⁻³⁴ / {p:2} ≈ {lam:2} · 10⁻³⁴ m. Bu, bir atom çekirdeğinden bile çok küçüktür; bu yüzden topun dalga özelliği gözlenemez.", "λ = h / p = 6.63·10⁻³⁴ / {p:2} ≈ {lam:2} · 10⁻³⁴ m. This is far smaller even than a nucleus, so the wave nature of the ball cannot be observed.", "λ = h / p = 6,63·10⁻³⁴ / {p:2} ≈ {lam:2} · 10⁻³⁴ m. Das ist viel kleiner als sogar ein Atomkern; deshalb ist die Welleneigenschaft des Balls nicht beobachtbar."]),
            P("· 10²⁹", "R", 2, ["Aynı süratle giden bir elektronun de Broglie dalga boyu, topunkinin kaç katıdır? (· 10²⁹ biriminde)", "The de Broglie wavelength of an electron moving at the same speed is how many times that of the ball? (in units of 10²⁹)", "Das Wievielfache der De-Broglie-Wellenlänge des Balls hat ein Elektron mit derselben Geschwindigkeit? (in 10²⁹)"],
              ["Aynı süratte λ = h / (m·v) kütleyle ters orantılıdır: λ<sub>e</sub> / λ<sub>top</sub> = m<sub>top</sub> / m<sub>e</sub> = {m} / 9,1·10⁻³¹ ≈ {R:2} · 10²⁹.", "At the same speed λ = h / (m·v) is inversely proportional to the mass: λ<sub>e</sub> / λ<sub>ball</sub> = m<sub>ball</sub> / m<sub>e</sub> = {m} / 9.1·10⁻³¹ ≈ {R:2} · 10²⁹.", "Bei gleicher Geschwindigkeit ist λ = h / (m·v) umgekehrt proportional zur Masse: λ<sub>e</sub> / λ<sub>Ball</sub> = m<sub>Ball</sub> / m<sub>e</sub> = {m} / 9,1·10⁻³¹ ≈ {R:2} · 10²⁹."]),
          ],
        },
        { // k5: ters soru — elektron mikroskobu için gereken gerilim
          vars: { lam: { values: [50, 60, 80, 100, 120] }, p: "6.63e-34 / (lam * 1e-12) / 1e-24", ve: "p * 1e-24 / 9.1e-31 / 1e6", V: "(p * 1e-24) * (p * 1e-24) / (2 * 9.1e-31 * 1.6e-19)" },
          figure: figs[5],
          text: X((w) => w("Bir elektron mikroskobu tasarlanırken, örneğe ulaşan elektronların de Broglie dalga boyunun λ = {lam} pm olması isteniyor. Elektronlar katottan durgun hâlde çıkıp bir V gerilimiyle hızlandırılacaktır. " + HM + " Aşağıdaki soruları cevaplayınız.",
            "In designing an electron microscope, the electrons reaching the sample should have a de Broglie wavelength of λ = {lam} pm. The electrons leave the cathode at rest and are to be accelerated through a voltage V. " + HMen + " Answer the questions below.",
            "Beim Entwurf eines Elektronenmikroskops sollen die Elektronen an der Probe die De-Broglie-Wellenlänge λ = {lam} pm haben. Die Elektronen verlassen die Kathode aus der Ruhe und sollen mit einer Spannung V beschleunigt werden. " + HM + " Beantworte die folgenden Fragen.")),
          parts: [
            P("· 10⁻²⁴ kg·m/s", "p", 2, ["Elektronların momentumu kaç kg·m/s olmalıdır? (· 10⁻²⁴ biriminde)", "What momentum must the electrons have, in kg·m/s? (in units of 10⁻²⁴)", "Welchen Impuls in kg·m/s müssen die Elektronen haben? (in 10⁻²⁴)"],
              ["λ = h / p ⇒ p = h / λ = 6,63·10⁻³⁴ / ({lam}·10⁻¹²) = {p:2} · 10⁻²⁴ kg·m/s.", "λ = h / p ⇒ p = h / λ = 6.63·10⁻³⁴ / ({lam}·10⁻¹²) = {p:2} · 10⁻²⁴ kg·m/s.", "λ = h / p ⇒ p = h / λ = 6,63·10⁻³⁴ / ({lam}·10⁻¹²) = {p:2} · 10⁻²⁴ kg·m/s."]),
            P("· 10⁶ m/s", "ve", 2, ["Elektronların sürati kaç · 10⁶ m/s olmalıdır?", "What speed must the electrons have, in units of 10⁶ m/s?", "Welche Geschwindigkeit müssen die Elektronen haben, in 10⁶ m/s?"],
              ["v = p / m<sub>e</sub> = {p:2}·10⁻²⁴ / 9,1·10⁻³¹ ≈ {ve:2} · 10⁶ m/s.", "v = p / m<sub>e</sub> = {p:2}·10⁻²⁴ / 9.1·10⁻³¹ ≈ {ve:2} · 10⁶ m/s.", "v = p / m<sub>e</sub> = {p:2}·10⁻²⁴ / 9,1·10⁻³¹ ≈ {ve:2} · 10⁶ m/s."]),
            P("V", "V", 0, ["Hızlandırma gerilimi kaç volt olmalıdır?", "What must the accelerating voltage be, in volts?", "Wie groß muss die Beschleunigungsspannung in Volt sein?"],
              ["e·V = ½·m·v² = p² / (2m) ⇒ V = p² / (2·m·e) = ({p:2}·10⁻²⁴)² / (2 · 9,1·10⁻³¹ · 1,6·10⁻¹⁹) ≈ {V:0} V.", "e·V = ½·m·v² = p² / (2m) ⇒ V = p² / (2·m·e) = ({p:2}·10⁻²⁴)² / (2 · 9.1·10⁻³¹ · 1.6·10⁻¹⁹) ≈ {V:0} V.", "e·V = ½·m·v² = p² / (2m) ⇒ V = p² / (2·m·e) = ({p:2}·10⁻²⁴)² / (2 · 9,1·10⁻³¹ · 1,6·10⁻¹⁹) ≈ {V:0} V."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-modern-compton-kolay: Compton kayması Δλ = λ<sub>C</sub>(1 − cos θ), λ<sub>C</sub> = 2,4 pm; E (keV) = 1240 / λ (pm) ----------
  { // aile modern-compton
    const { X, FC } = QB.ORTAK;
    const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    // dalgalı foton oku (x1,y1) → (x2,y2)
    const foton = (f, x1, y1, x2, y2, cls = "ln") => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = [];
      for (let s = 0; s <= L - 10; s += 1.5) { const a = 3.5 * Math.sin((2 * Math.PI * s) / 11); p.push([x1 + ux * s - uy * a, y1 + uy * s + ux * a]); }
      return f.polyline(p, cls) + f.arrow(x2 - ux * 12, y2 - uy * 12, x2, y2, cls, 8);
    };
    // θ yayı (geliş yönünden yukarı doğru), etiket orta açıda
    const aciYay = (f, cx, cy, r, th, et, etAci) => {
      const p = []; for (let i = 0; i <= 30; i++) { const a = (th * Math.PI / 180) * i / 30; p.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
      const m = (etAci === undefined ? th / 2 : etAci) * Math.PI / 180;
      return f.polyline(p, "thin") + f.text(cx + (r + 14) * Math.cos(m), cy - (r + 12) * Math.sin(m), et, { size: 11, halo: true });
    };
    const uc = (cx, cy, L, th) => [cx + L * Math.cos(th * Math.PI / 180), cy - L * Math.sin(th * Math.PI / 180)];
    const der = (f, th) => f.n(th) + "°";
    const figs = {
      1: (v, f) => { // Compton deneyi: Mo X-ışını tüpü → grafit → döner kolda dedektör
        const s = f.svg(340, 200), cx = 176, cy = 140, [dx, dy] = uc(cx, cy, 104, v.th);
        s.add(f.rect(14, cy - 18, 58, 36, "obj", 6), f.text(43, cy + 32, FC(f, "X ışını tüpü", "X-ray tube", "Röntgenröhre"), { cls: "mut", size: 11 }),
          foton(f, 74, cy, cx - 16, cy), f.text(116, cy - 20, "λ = " + f.n(v.lam) + " pm", { halo: true }),
          f.rect(cx - 12, cy - 14, 24, 28, "obj"), f.text(cx, cy + 28, FC(f, "grafit", "graphite", "Graphit"), { cls: "mut", size: 11 }),
          f.line(cx + 14, cy, cx + 150, cy, "dash"), f.line(cx, cy, dx, dy, "thin"), foton(f, ...uc(cx, cy, 20, v.th), ...uc(cx, cy, 84, v.th), "acc"),
          f.circle(dx, dy, 10, "obj"), aciYay(f, cx, cy, 30, v.th, der(f, v.th)),
          f.text(dx + (v.th > 90 ? -16 : 16), dy - 2, FC(f, "dedektör", "detector", "Detektor"), { cls: "mut", size: 11, a: v.th > 90 ? "end" : "start" }));
        return s;
      },
      2: (v, f) => { // havalimanı geri saçılma tarayıcısı: kaynak ve dedektör aynı tarafta, foton 180° geri döner
        const s = f.svg(340, 190), y = 96;
        s.add(f.rect(14, y - 46, 60, 30, "obj", 4), f.text(44, y - 56, FC(f, "X ışını kaynağı", "X-ray source", "Röntgenquelle"), { cls: "mut", size: 11 }),
          f.rect(14, y + 16, 60, 30, "obj", 4), f.text(44, y + 58, FC(f, "dedektör", "detector", "Detektor"), { cls: "mut", size: 11 }),
          f.polyline([[74, y - 31], [96, y - 31], [96, y - 10]], "thin"), foton(f, 96, y - 10, 252, y - 10), f.text(160, y - 30, "λ = " + f.n(v.lam) + " pm", { halo: true }),
          foton(f, 252, y + 10, 96, y + 10, "acc"), f.polyline([[96, y + 10], [96, y + 31], [74, y + 31]], "thin"), f.text(170, y + 32, "θ = 180°", { halo: true }),
          f.kisi(282, 160, 110), f.text(282, 176, FC(f, "yolcu", "passenger", "Fluggast"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // alüminyum folyo; dedektörde ölçülen λ'
        const s = f.svg(340, 200), cx = 160, cy = 140, [dx, dy] = uc(cx, cy, 100, v.th);
        s.add(foton(f, 20, cy, cx - 8, cy), f.text(84, cy + 20, "λ = ?", { halo: true }),
          f.rect(cx - 3, cy - 26, 6, 52, "obj"), f.text(cx, cy + 40, FC(f, "alüminyum folyo", "aluminium foil", "Aluminiumfolie"), { cls: "mut", size: 11 }),
          f.line(cx + 6, cy, cx + 160, cy, "dash"), foton(f, ...uc(cx, cy, 10, v.th), ...uc(cx, cy, 82, v.th), "acc"), f.rect(dx - 10, dy - 10, 20, 20, "obj", 3),
          aciYay(f, cx, cy, 30, v.th, der(f, v.th)),
          f.text(dx, dy - 22, "λ' = " + f.n(v.L2) + " pm", { halo: true }));
        return s;
      },
      4: (v, f) => { // karbon hedef, iki dedektör D₁ (θ₁) ve D₂ (θ₂)
        const s = f.svg(340, 210), cx = 170, cy = 150, [x1, y1] = uc(cx, cy, 108, v.t1), [x2, y2] = uc(cx, cy, 108, v.t2);
        s.add(foton(f, 14, cy, cx - 12, cy), f.text(70, cy + 22, "λ = " + f.n(v.lam) + " pm", { halo: true }),
          f.circle(cx, cy, 10, "obj"), f.text(cx, cy + 26, FC(f, "karbon", "carbon", "Kohlenstoff"), { cls: "mut", size: 11 }), f.line(cx + 12, cy, cx + 160, cy, "dash"),
          foton(f, ...uc(cx, cy, 14, v.t1), ...uc(cx, cy, 90, v.t1), "acc"), foton(f, ...uc(cx, cy, 14, v.t2), ...uc(cx, cy, 90, v.t2), "acc"),
          f.rect(x1 - 9, y1 - 9, 18, 18, "obj", 3), f.rect(x2 - 9, y2 - 9, 18, 18, "obj", 3),
          f.text(x1 + 16, y1, "D_1", { a: "start", halo: true }), f.text(x2 - 16, y2, "D_2", { a: "end", halo: true }),
          aciYay(f, cx, cy, 28, v.t1, "θ_1"), aciYay(f, cx, cy, 48, v.t2, "θ_2", (v.t1 + v.t2) / 2));
        return s;
      },
      5: (v, f) => { // tıbbi görüntüleme: gama fotonu hasta dokusunda 90° saçılıp gama kamerasına gidiyor
        const s = f.svg(340, 200), cx = 200, cy = 150;
        s.add(f.circle(34, cy, 14, "obj"), f.text(34, cy, "γ", { size: 13 }), f.text(34, cy + 28, FC(f, "kaynak", "source", "Quelle"), { cls: "mut", size: 11 }),
          foton(f, 50, cy, cx - 34, cy), f.text(110, cy - 20, "E = " + f.n(v.E) + " keV", { halo: true }),
          f.rect(cx - 34, cy - 18, 68, 36, "ghost", 16), f.text(cx + 54, cy + 26, FC(f, "hasta", "patient", "Patient"), { cls: "mut", size: 11 }),
          foton(f, cx, cy - 20, cx, 52, "acc"), f.rect(cx - 50, 22, 100, 26, "obj", 4), f.text(cx, 14, FC(f, "gama kamerası", "gamma camera", "Gammakamera"), { cls: "mut", size: 11 }),
          f.line(cx, cy, cx + 70, cy, "dash"), aciYay(f, cx, cy, 26, 90, "90°"));
        return s;
      },
    };
    const SB = "(Compton dalga boyu λ<sub>C</sub> = h / (m<sub>e</sub>·c) = 2,4 pm", SBen = "(Compton wavelength λ<sub>C</sub> = h / (m<sub>e</sub>·c) = 2.4 pm", SBde = "(Compton-Wellenlänge λ<sub>C</sub> = h / (m<sub>e</sub>·c) = 2,4 pm";
    QB.add({
      id: "fiz12-modern-compton-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-compton",
      celdiriciIsaret: true,
      unit: "pm", decimals: 2,
      scenarios: [
        { // k1: Compton'un deneyi — molibden Kα X ışını grafitte saçılıyor, dedektör θ açısında → λ'
          vars: { lam: { values: [63, 71] }, th: { values: [37, 53, 60, 120, 127, 143] }, cs: "if(th == 37, 0.8, if(th == 53, 0.6, if(th == 60, 0.5, if(th == 120, -0.5, if(th == 127, -0.6, -0.8)))))",
            dl: "2.4 * (1 - cs)", L2: "lam + dl" },
          where: [...ayri(["L2", "lam - dl", "lam + 2.4 * (1 + cs)", "dl", "lam"], 2)],
          answer: "L2", unit: "pm", decimals: 2,
          distractors: ["lam - dl", "lam + 2.4 * (1 + cs)", "dl", "lam"],
          figure: figs[1],
          text: X((w) => w("Compton'un deneyini tekrarlayan bir ekip, molibden anotlu tüpten çıkan λ = {lam} pm dalga boylu X ışınlarını bir grafit bloğa gönderiyor. Döner bir kol üzerindeki dedektör, geliş doğrultusuyla θ = {th}° açı yapacak konuma getiriliyor. Dedektöre ulaşan saçılmış X ışınlarının dalga boyu kaç pm'dir? " + SB + "; cos {th}° = {cs})",
            "A team repeating Compton's experiment sends X-rays of wavelength λ = {lam} pm from a tube with a molybdenum anode onto a graphite block. A detector on a rotating arm is set at θ = {th}° to the incident direction. What is the wavelength of the scattered X-rays reaching the detector, in pm? " + SBen + "; cos {th}° = {cs})",
            "Ein Team wiederholt Comptons Versuch und schickt Röntgenstrahlen der Wellenlänge λ = {lam} pm aus einer Röhre mit Molybdänanode auf einen Graphitblock. Ein Detektor auf einem Schwenkarm wird unter θ = {th}° zur Einfallsrichtung aufgestellt. Welche Wellenlänge in pm haben die gestreuten Röntgenstrahlen am Detektor? " + SBde + "; cos {th}° = {cs})")),
          steps: X((w) => [
            w("Kayma: Δλ = λ<sub>C</sub>·(1 − cos θ) = 2,4 · (1 − ({cs})) = {dl:2} pm.", "Shift: Δλ = λ<sub>C</sub>·(1 − cos θ) = 2.4 · (1 − ({cs})) = {dl:2} pm.", "Verschiebung: Δλ = λ<sub>C</sub>·(1 − cos θ) = 2,4 · (1 − ({cs})) = {dl:2} pm."),
            w("Saçılan foton enerji kaybettiği için dalga boyu uzar: λ' = λ + Δλ = {lam} + {dl:2} = {L2:2} pm.", "The scattered photon has lost energy, so its wavelength is longer: λ' = λ + Δλ = {lam} + {dl:2} = {L2:2} pm.", "Das gestreute Photon hat Energie verloren, seine Wellenlänge wird größer: λ' = λ + Δλ = {lam} + {dl:2} = {L2:2} pm."),
          ]),
        },
        { // k2: havalimanı geri saçılma tarayıcısı — θ = 180°, saçılan fotonun enerjisi (keV)
          vars: { lam: { values: [12.4, 15.5, 20, 24.8, 31] }, L2: "lam + 4.8", E2: "1240 / L2" },
          where: [...ayri(["E2", "1240 / lam", "1240 / (lam - 4.8)", "1240 / (lam + 2.4)", "1240 / 4.8"], 1)],
          answer: "E2", unit: "keV", decimals: 1,
          distractors: ["1240 / lam", "1240 / (lam - 4.8)", "1240 / (lam + 2.4)", "1240 / 4.8"],
          figure: figs[2],
          text: X((w) => w("Bir havalimanındaki geri saçılma tarayıcısı, yolcuya dalga boyu λ = {lam} pm olan X ışını fotonları gönderir; kaynağın yanındaki dedektör, vücuttaki serbest elektronlardan tam geri (θ = 180°) saçılan fotonları sayar. Dedektöre ulaşan bir fotonun enerjisi kaç keV'dir? " + SB + "; h·c = 1240 keV·pm; cos 180° = −1)",
            "An airport backscatter scanner sends X-ray photons of wavelength λ = {lam} pm towards a passenger; a detector next to the source counts the photons scattered straight back (θ = 180°) by free electrons in the body. What is the energy of a photon reaching the detector, in keV? " + SBen + "; h·c = 1240 keV·pm; cos 180° = −1)",
            "Ein Rückstreuscanner am Flughafen schickt Röntgenphotonen der Wellenlänge λ = {lam} pm auf einen Fluggast; ein Detektor neben der Quelle zählt die von freien Elektronen im Körper genau zurück (θ = 180°) gestreuten Photonen. Welche Energie in keV hat ein Photon, das den Detektor erreicht? " + SBde + "; h·c = 1240 keV·pm; cos 180° = −1)")),
          steps: X((w) => [
            w("Geri saçılmada kayma en büyüktür: Δλ = 2,4 · (1 − (−1)) = 4,8 pm ⇒ λ' = {lam} + 4,8 = {L2} pm.", "In backscattering the shift is largest: Δλ = 2.4 · (1 − (−1)) = 4.8 pm ⇒ λ' = {lam} + 4.8 = {L2} pm.", "Bei Rückstreuung ist die Verschiebung am größten: Δλ = 2,4 · (1 − (−1)) = 4,8 pm ⇒ λ' = {lam} + 4,8 = {L2} pm."),
            w("E' = h·c / λ' = 1240 / {L2} = {E2:1} keV (gelen foton {=1240/lam:1} keV idi).", "E' = h·c / λ' = 1240 / {L2} = {E2:1} keV (the incident photon had {=1240/lam:1} keV).", "E' = h·c / λ' = 1240 / {L2} = {E2:1} keV (das einfallende Photon hatte {=1240/lam:1} keV)."),
          ]),
        },
        { // k3: ters soru — alüminyum folyo, dedektörde λ' ölçülüyor → gelen λ
          vars: { lam: { values: [20, 25, 30, 35, 40, 50] }, th: { values: [53, 60, 120, 143] }, cs: "if(th == 53, 0.6, if(th == 60, 0.5, if(th == 120, -0.5, -0.8)))", dl: "2.4 * (1 - cs)", L2: "lam + dl" },
          where: [...ayri(["lam", "L2 + dl", "L2 - 2.4 * (1 + cs)", "L2", "dl"], 2)],
          answer: "lam", unit: "pm", decimals: 2,
          distractors: ["L2 + dl", "L2 - 2.4 * (1 + cs)", "L2", "dl"],
          figure: figs[3],
          text: X((w) => w("İnce bir alüminyum folyoya gönderilen tek dalga boylu X ışınlarının, geliş doğrultusuyla θ = {th}° açı yapan yönde saçılanlarının dalga boyu bir dedektörle λ' = {L2:2} pm olarak ölçülüyor. Folyoya gelen X ışınlarının dalga boyu kaç pm'dir? " + SB + "; cos {th}° = {cs})",
            "Monochromatic X-rays are sent onto a thin aluminium foil; a detector measures the wavelength of the X-rays scattered at θ = {th}° to the incident direction as λ' = {L2:2} pm. What is the wavelength of the X-rays falling on the foil, in pm? " + SBen + "; cos {th}° = {cs})",
            "Monochromatische Röntgenstrahlen treffen auf eine dünne Aluminiumfolie; ein Detektor misst für die unter θ = {th}° zur Einfallsrichtung gestreuten Strahlen die Wellenlänge λ' = {L2:2} pm. Welche Wellenlänge in pm haben die auf die Folie fallenden Röntgenstrahlen? " + SBde + "; cos {th}° = {cs})")),
          steps: X((w) => [
            w("Δλ = λ<sub>C</sub>·(1 − cos θ) = 2,4 · (1 − ({cs})) = {dl:2} pm.", "Δλ = λ<sub>C</sub>·(1 − cos θ) = 2.4 · (1 − ({cs})) = {dl:2} pm.", "Δλ = λ<sub>C</sub>·(1 − cos θ) = 2,4 · (1 − ({cs})) = {dl:2} pm."),
            w("Saçılan dalga boyu gelenden büyüktür: λ = λ' − Δλ = {L2:2} − {dl:2} = {lam} pm.", "The scattered wavelength is longer than the incident one: λ = λ' − Δλ = {L2:2} − {dl:2} = {lam} pm.", "Die gestreute Wellenlänge ist größer als die einfallende: λ = λ' − Δλ = {L2:2} − {dl:2} = {lam} pm."),
          ]),
        },
        { // k4: karbon hedef, iki dedektör — ölçülen dalga boyları arasındaki fark
          vars: { lam: { values: [18, 24, 30] }, j: { values: [1, 2, 3, 4, 5] }, t1: "pick(j, 60, 53, 37, 60, 53)", t2: "pick(j, 120, 127, 143, 143, 120)",
            c1: "pick(j, 0.5, 0.6, 0.8, 0.5, 0.6)", c2: "pick(j, -0.5, -0.6, -0.8, -0.8, -0.5)", d1: "2.4 * (1 - c1)", d2: "2.4 * (1 - c2)", fark: "d2 - d1" },
          where: [...ayri(["fark", "d2", "d1 + d2", "lam + d1", "lam + d2"], 2)],
          answer: "fark", unit: "pm", decimals: 2,
          distractors: ["d2", "d1 + d2", "lam + d1", "lam + d2"],
          figure: figs[4],
          text: X((w) => w("λ = {lam} pm dalga boylu X ışınları küçük bir karbon hedefte saçılıyor. Geliş doğrultusuyla θ<sub>1</sub> = {t1}° açı yapan D<sub>1</sub> dedektörü ile θ<sub>2</sub> = {t2}° açı yapan D<sub>2</sub> dedektörü saçılan ışınların dalga boyunu ölçüyor. D<sub>2</sub>'nin ölçtüğü dalga boyu, D<sub>1</sub>'inkinden kaç pm büyüktür? " + SB + "; cos {t1}° = {c1}, cos {t2}° = {c2})",
            "X-rays of wavelength λ = {lam} pm are scattered by a small carbon target. Detector D<sub>1</sub> at θ<sub>1</sub> = {t1}° and detector D<sub>2</sub> at θ<sub>2</sub> = {t2}° to the incident direction measure the wavelength of the scattered rays. By how many pm is the wavelength measured by D<sub>2</sub> larger than that measured by D<sub>1</sub>? " + SBen + "; cos {t1}° = {c1}, cos {t2}° = {c2})",
            "Röntgenstrahlen der Wellenlänge λ = {lam} pm werden an einem kleinen Kohlenstofftarget gestreut. Der Detektor D<sub>1</sub> unter θ<sub>1</sub> = {t1}° und der Detektor D<sub>2</sub> unter θ<sub>2</sub> = {t2}° zur Einfallsrichtung messen die Wellenlänge der gestreuten Strahlen. Um wie viele pm ist die von D<sub>2</sub> gemessene Wellenlänge größer als die von D<sub>1</sub>? " + SBde + "; cos {t1}° = {c1}, cos {t2}° = {c2})")),
          steps: X((w) => [
            w("Δλ<sub>1</sub> = 2,4 · (1 − ({c1})) = {d1:2} pm; Δλ<sub>2</sub> = 2,4 · (1 − ({c2})) = {d2:2} pm.", "Δλ<sub>1</sub> = 2.4 · (1 − ({c1})) = {d1:2} pm; Δλ<sub>2</sub> = 2.4 · (1 − ({c2})) = {d2:2} pm.", "Δλ<sub>1</sub> = 2,4 · (1 − ({c1})) = {d1:2} pm; Δλ<sub>2</sub> = 2,4 · (1 − ({c2})) = {d2:2} pm."),
            w("Gelen λ ikisinde de aynıdır, fark yalnız kaymalardan gelir: λ'<sub>2</sub> − λ'<sub>1</sub> = {d2:2} − {d1:2} = {fark:2} pm.", "The incident λ is the same for both, so the difference comes only from the shifts: λ'<sub>2</sub> − λ'<sub>1</sub> = {d2:2} − {d1:2} = {fark:2} pm.", "Das einfallende λ ist für beide gleich; der Unterschied kommt nur von den Verschiebungen: λ'<sub>2</sub> − λ'<sub>1</sub> = {d2:2} − {d1:2} = {fark:2} pm."),
          ]),
        },
        { // k5: tıbbi görüntüleme — gama fotonu (enerjisi verilir) dokuda 90° saçılıyor → λ'
          vars: { E: { values: [124, 155, 200, 248, 310] }, lam: "1240 / E", L2: "lam + 2.4" },
          where: [...ayri(["L2", "lam", "lam - 2.4", "lam + 4.8", "2.4"], 1)],
          answer: "L2", unit: "pm", decimals: 1,
          distractors: ["lam", "lam - 2.4", "lam + 4.8", "2.4"],
          figure: figs[5],
          text: X((w) => w("Tıbbi görüntülemede kaynaktan çıkan E = {E} keV enerjili bir gama fotonu, hastanın dokusundaki serbest sayılabilecek bir elektrondan geliş doğrultusuna dik (θ = 90°) saçılarak gama kamerasına ulaşıyor. Kameraya ulaşan fotonun dalga boyu kaç pm'dir? " + SB + "; h·c = 1240 keV·pm; cos 90° = 0)",
            "In medical imaging, a gamma photon of energy E = {E} keV from the source is scattered by an effectively free electron in the patient's tissue perpendicular to its original direction (θ = 90°) and reaches the gamma camera. What is the wavelength of the photon reaching the camera, in pm? " + SBen + "; h·c = 1240 keV·pm; cos 90° = 0)",
            "In der medizinischen Bildgebung wird ein Gammaphoton der Energie E = {E} keV aus der Quelle an einem nahezu freien Elektron im Gewebe des Patienten senkrecht zur Einfallsrichtung (θ = 90°) gestreut und erreicht die Gammakamera. Welche Wellenlänge in pm hat das Photon an der Kamera? " + SBde + "; h·c = 1240 keV·pm; cos 90° = 0)")),
          steps: X((w) => [
            w("Gelen fotonun dalga boyu: λ = h·c / E = 1240 / {E} = {lam:1} pm.", "Wavelength of the incident photon: λ = h·c / E = 1240 / {E} = {lam:1} pm.", "Wellenlänge des einfallenden Photons: λ = h·c / E = 1240 / {E} = {lam:1} pm."),
            w("θ = 90°'de Δλ = 2,4 · (1 − 0) = 2,4 pm ⇒ λ' = {lam:1} + 2,4 = {L2:1} pm.", "At θ = 90°, Δλ = 2.4 · (1 − 0) = 2.4 pm ⇒ λ' = {lam:1} + 2.4 = {L2:1} pm.", "Bei θ = 90° ist Δλ = 2,4 · (1 − 0) = 2,4 pm ⇒ λ' = {lam:1} + 2,4 = {L2:1} pm."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-modern-foton-momentum-kolay: foton momentumu p = h / λ = E / c; ışık basıncı kuvveti; elektronla karşılaştırma ----------
  { // aile modern-foton-momentum
    const { X, FC } = QB.ORTAK;
    const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const foton = (f, x1, y1, x2, y2, cls = "ln") => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = [];
      for (let s = 0; s <= L - 10; s += 1.5) { const a = 3.5 * Math.sin((2 * Math.PI * s) / 11); p.push([x1 + ux * s - uy * a, y1 + uy * s + ux * a]); }
      return f.polyline(p, cls) + f.arrow(x2 - ux * 12, y2 - uy * 12, x2, y2, cls, 8);
    };
    const figs = {
      1: (v, f) => { // lazer işaretleyici
        const s = f.svg(340, 150), y = 70;
        s.add(f.rect(20, y - 10, 96, 20, "obj", 8), f.rect(30, y - 14, 18, 4, "obj", 2), f.text(68, y + 30, FC(f, "lazer işaretleyici", "laser pointer", "Laserpointer"), { cls: "mut", size: 11 }),
          f.line(116, y, 320, y, "thin"), foton(f, 150, y, 290, y, "acc"), f.text(220, y - 26, "λ = " + f.n(v.lam) + " nm", { halo: true }), f.text(220, y + 30, "p = ?", { halo: true }));
        return s;
      },
      2: (v, f) => { // diş röntgeni: tüp → diş → film
        const s = f.svg(340, 170), y = 80;
        s.add(f.rect(14, y - 26, 70, 52, "obj", 8), f.rect(84, y - 10, 26, 20, "obj", 3), f.text(50, y + 42, FC(f, "X ışını tüpü", "X-ray tube", "Röntgenröhre"), { cls: "mut", size: 11 }),
          foton(f, 114, y, 246, y, "acc"), f.text(180, y - 26, "E = " + f.n(v.E) + " keV", { halo: true }),
          f.poly([[256, y - 30], [270, y - 36], [284, y - 30], [280, y + 22], [270, y + 28], [260, y + 22]]), f.rect(298, y - 36, 8, 72, "obj"), f.text(276, y + 54, FC(f, "diş, film", "tooth, film", "Zahn, Film"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // güneş yelkeni: ışık dik gelip yansıyor
        const s = f.svg(340, 200), xs = 230;
        s.add(f.line(xs, 30, xs, 170, "ln thick"), f.dimV(xs + 18, 30, 170, "a = " + f.n(v.a) + " m", false, true),
          foton(f, 40, 60, xs - 6, 60, "acc"), foton(f, 40, 100, xs - 6, 100, "acc"), foton(f, 40, 140, xs - 6, 140, "acc"),
          f.arrow(xs - 8, 80, 130, 80, "ghost", 7), f.arrow(xs - 8, 120, 130, 120, "ghost", 7),
          f.text(100, 22, "I = 1360 W/m²", { halo: true }), f.arrow(xs + 4, 186, xs + 60, 186, "ln", 8), f.text(xs - 6, 186, "F = ?", { a: "end", halo: true }));
        return s;
      },
      4: (v, f) => { // aynı enerjili elektron ve foton
        const s = f.svg(340, 190), y1 = 50, y2 = 158;
        s.add(f.line(40, y1 - 26, 40, y1 + 26, "ln thick"), f.line(110, y1 - 26, 110, y1 + 26, "ln thick"), f.text(40, y1 - 36, "−", { size: 14 }), f.text(110, y1 - 36, "+", { size: 14 }),
          f.circle(54, y1, 7, "obj"), f.text(54, y1, "e", { size: 10 }), f.arrow(120, y1, 200, y1, "acc", 8), f.circle(212, y1, 7, "obj"), f.text(212, y1, "e", { size: 10 }),
          f.dimH(40, 110, y1 + 40, "V = " + f.n(v.V) + " V", true, true), f.text(232, y1, "p_e = ?", { a: "start", halo: true }),
          foton(f, 60, y2, 200, y2, "acc"), f.text(130, y2 - 24, "E = " + f.n(v.V) + " eV", { halo: true }), f.text(212, y2, "p_γ = ?", { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // aynı dalga boylu foton ve elektron
        const s = f.svg(340, 170), y1 = 50, y2 = 120;
        s.add(foton(f, 40, y1, 200, y1, "acc"), f.text(120, y1 - 24, FC(f, "foton", "photon", "Photon"), { cls: "mut", size: 11 }), f.text(214, y1, "λ = " + f.n(v.lam) + " nm", { a: "start", halo: true }),
          f.circle(52, y2, 8, "obj"), f.text(52, y2, "e", { size: 10 }), f.arrow(64, y2, 200, y2, "ln", 8), f.text(120, y2 + 22, FC(f, "elektron", "electron", "Elektron"), { cls: "mut", size: 11 }),
          f.text(214, y2 - 10, "λ = " + f.n(v.lam) + " nm", { a: "start", halo: true }), f.text(214, y2 + 12, "v = ?", { a: "start", halo: true }));
        return s;
      },
    };
    const H = "h = 6,63·10⁻³⁴ J·s", Hen = "h = 6.63·10⁻³⁴ J·s";
    QB.add({
      id: "fiz12-modern-foton-momentum-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-foton-momentum",
      celdiriciIsaret: true,
      unit: "· 10⁻²⁷ kg·m/s", decimals: 2,
      scenarios: [
        { // k1: lazer işaretleyicinin bir fotonu → p (×10⁻²⁷)
          vars: { lam: { values: [405, 450, 488, 532, 635, 650] }, p: "663 / lam", pe: "sqrt(2 * 9.1e-31 * 1240 / lam * 1.6e-19) / 1e-27" },
          where: [...ayri(["p", "2 * p", "p / 2", "10 * p", "pe"], 2)],
          answer: "p", unit: "· 10⁻²⁷ kg·m/s", decimals: 2,
          distractors: ["2 * p", "p / 2", "10 * p", "pe"],
          figure: figs[1],
          text: X((w) => w("Bir lazer işaretleyici dalga boyu λ = {lam} nm olan ışık yayıyor. Bu ışığın bir fotonunun momentumunun büyüklüğü kaç × 10⁻²⁷ kg·m/s'dir? (" + H + "; h·c = 1240 eV·nm; m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J)",
            "A laser pointer emits light of wavelength λ = {lam} nm. What is the magnitude of the momentum of one photon of this light, in units of 10⁻²⁷ kg·m/s? (" + Hen + "; h·c = 1240 eV·nm; m<sub>e</sub> = 9.1·10⁻³¹ kg; 1 eV = 1.6·10⁻¹⁹ J)",
            "Ein Laserpointer sendet Licht der Wellenlänge λ = {lam} nm aus. Wie groß ist der Impuls eines Photons dieses Lichts in 10⁻²⁷ kg·m/s? (" + H + "; h·c = 1240 eV·nm; m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J)")),
          steps: X((w) => [
            w("Fotonun kütlesi yoktur; momentumu de Broglie bağıntısından gelir: p = h / λ (λ metreye çevrilir: {lam} nm = {lam}·10⁻⁹ m).", "A photon has no mass; its momentum comes from the de Broglie relation: p = h / λ (convert λ to metres: {lam} nm = {lam}·10⁻⁹ m).", "Ein Photon hat keine Masse; sein Impuls folgt aus der De-Broglie-Beziehung: p = h / λ (λ in Metern: {lam} nm = {lam}·10⁻⁹ m)."),
            w("p = 6,63·10⁻³⁴ / ({lam}·10⁻⁹) = {p:2} · 10⁻²⁷ kg·m/s.", "p = 6.63·10⁻³⁴ / ({lam}·10⁻⁹) = {p:2} · 10⁻²⁷ kg·m/s.", "p = 6,63·10⁻³⁴ / ({lam}·10⁻⁹) = {p:2} · 10⁻²⁷ kg·m/s."),
          ]),
        },
        { // k2: diş röntgeni fotonu, enerjisi keV → p = E / c (×10⁻²⁴)
          vars: { E: { values: [20, 25, 30, 40, 50, 60] }, p: "E * 1.6e-16 / 3e8 / 1e-24", pe: "sqrt(2 * 9.1e-31 * E * 1.6e-16) / 1e-24" },
          where: [...ayri(["p", "pe", "1000 * p", "1240 / E", "2 * p"], 2)],
          answer: "p", unit: "· 10⁻²⁴ kg·m/s", decimals: 2,
          distractors: ["pe", "1000 * p", "1240 / E", "2 * p"],
          figure: figs[2],
          text: X((w) => w("Bir diş röntgeni cihazının tüpünden çıkan bir X ışını fotonunun enerjisi E = {E} keV'dir. Bu fotonun momentumunun büyüklüğü kaç × 10⁻²⁴ kg·m/s'dir? (c = 3·10⁸ m/s; 1 eV = 1,6·10⁻¹⁹ J; m<sub>e</sub> = 9,1·10⁻³¹ kg; h·c = 1240 keV·pm)",
            "An X-ray photon leaving the tube of a dental X-ray unit has energy E = {E} keV. What is the magnitude of the momentum of this photon, in units of 10⁻²⁴ kg·m/s? (c = 3·10⁸ m/s; 1 eV = 1.6·10⁻¹⁹ J; m<sub>e</sub> = 9.1·10⁻³¹ kg; h·c = 1240 keV·pm)",
            "Ein Röntgenphoton aus der Röhre eines Dentalröntgengeräts hat die Energie E = {E} keV. Wie groß ist sein Impuls in 10⁻²⁴ kg·m/s? (c = 3·10⁸ m/s; 1 eV = 1,6·10⁻¹⁹ J; m<sub>e</sub> = 9,1·10⁻³¹ kg; h·c = 1240 keV·pm)")),
          steps: X((w) => [
            w("Enerji joule'e çevrilir: E = {E}·10³ · 1,6·10⁻¹⁹ = {=E*1.6} · 10⁻¹⁶ J.", "Convert the energy to joules: E = {E}·10³ · 1.6·10⁻¹⁹ = {=E*1.6} · 10⁻¹⁶ J.", "Energie in Joule: E = {E}·10³ · 1,6·10⁻¹⁹ = {=E*1.6} · 10⁻¹⁶ J."),
            w("Foton için p = E / c = {=E*1.6}·10⁻¹⁶ / 3·10⁸ = {p:2} · 10⁻²⁴ kg·m/s (½mv² bağıntısı fotona uygulanmaz).", "For a photon p = E / c = {=E*1.6}·10⁻¹⁶ / 3·10⁸ = {p:2} · 10⁻²⁴ kg·m/s (the ½mv² relation does not apply to a photon).", "Für ein Photon gilt p = E / c = {=E*1.6}·10⁻¹⁶ / 3·10⁸ = {p:2} · 10⁻²⁴ kg·m/s (½mv² gilt für Photonen nicht)."),
          ]),
        },
        { // k3: kare güneş yelkeni, ışığı tam yansıtıyor → F (mN)
          vars: { a: { values: [10, 12, 14, 20, 25, 30] }, A: "a * a", F: "2 * 1360 * A / 3e8 * 1000" },
          where: [...ayri(["F", "F / 2", "F / 4", "2 * F", "2 * 1360 * a / 3e8 * 1000"], 2)],
          answer: "F", unit: "mN", decimals: 2,
          distractors: ["F / 2", "F / 4", "2 * F", "2 * 1360 * a / 3e8 * 1000"],
          figure: figs[3],
          text: X((w) => w("Dünya yakınındaki bir uzay aracının kenar uzunluğu a = {a} m olan kare güneş yelkeni, Güneş ışığına dik durmakta ve gelen ışığın tamamını geri yansıtmaktadır. Yelkene dik gelen ışığın şiddeti I = 1360 W/m² olduğuna göre ışığın yelkene uyguladığı kuvvet kaç mN'dir? (c = 3·10⁸ m/s)",
            "A square solar sail with side length a = {a} m on a spacecraft near the Earth faces the Sun squarely and reflects all of the incoming light straight back. The intensity of the light falling perpendicularly on the sail is I = 1360 W/m². What force does the light exert on the sail, in mN? (c = 3·10⁸ m/s)",
            "Ein quadratisches Sonnensegel mit der Kantenlänge a = {a} m an einer Raumsonde in Erdnähe steht senkrecht zum Sonnenlicht und reflektiert das gesamte Licht zurück. Die Intensität des senkrecht einfallenden Lichts beträgt I = 1360 W/m². Welche Kraft in mN übt das Licht auf das Segel aus? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("Yelkene her saniye gelen ışık gücü: P = I·a² = 1360 · {A} = {=1360*A} W; saniyede taşınan momentum P / c'dir.", "Light power reaching the sail: P = I·a² = 1360 · {A} = {=1360*A} W; the momentum delivered per second is P / c.", "Auf das Segel fallende Lichtleistung: P = I·a² = 1360 · {A} = {=1360*A} W; pro Sekunde transportierter Impuls ist P / c."),
            w("Tam yansımada momentum değişimi iki katıdır: F = 2P / c = 2 · {=1360*A} / 3·10⁸ = {F:2} · 10⁻³ N = {F:2} mN.", "For full reflection the momentum change is doubled: F = 2P / c = 2 · {=1360*A} / 3·10⁸ = {F:2} · 10⁻³ N = {F:2} mN.", "Bei vollständiger Reflexion verdoppelt sich die Impulsänderung: F = 2P / c = 2 · {=1360*A} / 3·10⁸ = {F:2} · 10⁻³ N = {F:2} mN."),
          ]),
        },
        { // k4: aynı enerjili elektron (V ile hızlandırılmış) ve foton → p_e / p_γ
          vars: { V: { values: [5, 10, 20, 40, 50] }, r: "3e8 * sqrt(2 * 9.1e-31 / (V * 1.6e-19))" },
          where: [...ayri(["r", "1", "r / sqrt(2)", "r / 2", "2 * r"], 0)],
          answer: "r", unit: "", decimals: 0,
          distractors: ["1", "r / sqrt(2)", "r / 2", "2 * r"],
          figure: figs[4],
          text: X((w) => w("Durgun hâlden V = {V} V gerilimle hızlandırılan bir elektronun kinetik enerjisi, enerjisi E = {V} eV olan bir fotonun enerjisine eşittir. Elektronun momentumu, fotonun momentumunun kaç katıdır? (m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J; c = 3·10⁸ m/s)",
            "An electron accelerated from rest through a potential difference of V = {V} V has a kinetic energy equal to the energy of a photon with E = {V} eV. How many times the photon's momentum is the electron's momentum? (m<sub>e</sub> = 9.1·10⁻³¹ kg; 1 eV = 1.6·10⁻¹⁹ J; c = 3·10⁸ m/s)",
            "Ein aus der Ruhe mit V = {V} V beschleunigtes Elektron hat dieselbe kinetische Energie wie ein Photon der Energie E = {V} eV. Das Wievielfache des Photonenimpulses ist der Impuls des Elektrons? (m<sub>e</sub> = 9,1·10⁻³¹ kg; 1 eV = 1,6·10⁻¹⁹ J; c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("E = {V} · 1,6·10⁻¹⁹ = {=V*1.6} · 10⁻¹⁹ J. Elektron: p<sub>e</sub> = √(2·m<sub>e</sub>·E) = {=sqrt(2*9.1e-31*V*1.6e-19)/1e-24:2} · 10⁻²⁴ kg·m/s.", "E = {V} · 1.6·10⁻¹⁹ = {=V*1.6} · 10⁻¹⁹ J. Electron: p<sub>e</sub> = √(2·m<sub>e</sub>·E) = {=sqrt(2*9.1e-31*V*1.6e-19)/1e-24:2} · 10⁻²⁴ kg·m/s.", "E = {V} · 1,6·10⁻¹⁹ = {=V*1.6} · 10⁻¹⁹ J. Elektron: p<sub>e</sub> = √(2·m<sub>e</sub>·E) = {=sqrt(2*9.1e-31*V*1.6e-19)/1e-24:2} · 10⁻²⁴ kg·m/s."),
            w("Foton: p<sub>γ</sub> = E / c = {=V*1.6e-19/3e8/1e-27:2} · 10⁻²⁷ kg·m/s ⇒ p<sub>e</sub> / p<sub>γ</sub> ≈ {r:0} (eşit enerji eşit momentum demek değildir).", "Photon: p<sub>γ</sub> = E / c = {=V*1.6e-19/3e8/1e-27:2} · 10⁻²⁷ kg·m/s ⇒ p<sub>e</sub> / p<sub>γ</sub> ≈ {r:0} (equal energy does not mean equal momentum).", "Photon: p<sub>γ</sub> = E / c = {=V*1.6e-19/3e8/1e-27:2} · 10⁻²⁷ kg·m/s ⇒ p<sub>e</sub> / p<sub>γ</sub> ≈ {r:0} (gleiche Energie bedeutet nicht gleichen Impuls)."),
          ]),
        },
        { // k5: de Broglie dalga boyu bir ışık fotonununkine eşit elektron → sürat (km/s)
          vars: { lam: { values: [400, 450, 500, 600, 700] }, v: "6.63e-34 / (9.1e-31 * lam * 1e-9) / 1000", vE: "sqrt(2 * 1240 / lam * 1.6e-19 / 9.1e-31) / 1000" },
          where: [...ayri(["v", "300000", "vE", "10 * v", "2 * v"], 2)],
          answer: "v", unit: "km/s", decimals: 2,
          distractors: ["300000", "vE", "10 * v", "2 * v"],
          figure: figs[5],
          text: X((w) => w("Yavaş bir elektronun de Broglie dalga boyu, dalga boyu λ = {lam} nm olan bir ışık fotonunun dalga boyuna eşittir. Bu elektronun sürati kaç km/s'dir? (" + H + "; m<sub>e</sub> = 9,1·10⁻³¹ kg; h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J)",
            "The de Broglie wavelength of a slow electron equals the wavelength of a light photon with λ = {lam} nm. What is the speed of this electron, in km/s? (" + Hen + "; m<sub>e</sub> = 9.1·10⁻³¹ kg; h·c = 1240 eV·nm; 1 eV = 1.6·10⁻¹⁹ J)",
            "Die De-Broglie-Wellenlänge eines langsamen Elektrons ist gleich der Wellenlänge eines Lichtphotons mit λ = {lam} nm. Wie schnell ist dieses Elektron in km/s? (" + H + "; m<sub>e</sub> = 9,1·10⁻³¹ kg; h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J)")),
          steps: X((w) => [
            w("Dalga boyları eşitse momentumlar da eşittir: p = h / λ = 6,63·10⁻³⁴ / ({lam}·10⁻⁹) = {=663/lam:2} · 10⁻²⁷ kg·m/s.", "Equal wavelengths mean equal momenta: p = h / λ = 6.63·10⁻³⁴ / ({lam}·10⁻⁹) = {=663/lam:2} · 10⁻²⁷ kg·m/s.", "Gleiche Wellenlängen bedeuten gleiche Impulse: p = h / λ = 6,63·10⁻³⁴ / ({lam}·10⁻⁹) = {=663/lam:2} · 10⁻²⁷ kg·m/s."),
            w("Elektron için p = m<sub>e</sub>·v ⇒ v = p / m<sub>e</sub> = {=663/lam:2}·10⁻²⁷ / 9,1·10⁻³¹ = {=v*1000:0} m/s = {v:2} km/s.", "For the electron p = m<sub>e</sub>·v ⇒ v = p / m<sub>e</sub> = {=663/lam:2}·10⁻²⁷ / 9.1·10⁻³¹ = {=v*1000:0} m/s = {v:2} km/s.", "Für das Elektron gilt p = m<sub>e</sub>·v ⇒ v = p / m<sub>e</sub> = {=663/lam:2}·10⁻²⁷ / 9,1·10⁻³¹ = {=v*1000:0} m/s = {v:2} km/s."),
          ]),
        },
      ],
    });
  }
})();
