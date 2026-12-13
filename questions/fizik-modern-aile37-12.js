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

  // ---------- ISKELET fiz12-modern-compton-kolay (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-modern-compton-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-compton",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz12-modern-foton-momentum-kolay (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz12-modern-foton-momentum-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-foton-momentum",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }
})();
