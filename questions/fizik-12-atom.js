// FİZİK · 12. sınıf atom fiziği ve nükleer fizik — yeni aileler (#222).
// Her aile: kolay (doğrudan), orta (ters soru), zor (iki adım) test kalıbı ve bir açık uçlu kalıp; her kalıpta 5 kurgu.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-fizik-12-atom.js) yeniden hesaplar.
// Sabitler metinde verilir: hc = 1240 eV·nm, 1 u = 931 MeV, E_n = −13,6·Z²/n² eV.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const p = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${p} * (${exprs[i]})) != round(${p} * (${exprs[j]}))`); return out; };
  const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
  const SEL = (t, before, after, sol) => ({ kind: "select", points: 1, text: L3(...t), change: { before, after }, solution: L3(...sol) });

  // Dalgalı foton oku (x1, y1) → (x2, y2)
  const foton = (f, x1, y1, x2, y2) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    for (let t = 6; t <= L - 12; t += 6) { const k = (t / 6) % 2 ? 3 : -3; d += ` L ${(x1 + ux * t - uy * k).toFixed(1)} ${(y1 + uy * t + ux * k).toFixed(1)}`; }
    return f.path(d, "acc") + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, "acc", 7);
  };

  // =====================================================================================
  // Aile "a12-xisini": X ışını tüpü, en kısa dalga boyu λ_min = hc / (e·V)  (λ pm, V kV: λ = 1240 / V)
  // =====================================================================================
  // Tüp: cam gövde (x, y, 200×70), solda katot, sağda eğik anot; X ışını aşağı. o: {Vet, alt (sahne), et (sol üst yazı), ask}
  const tup = (f, o) => {
    const s = f.svg(340, o.h || 232), x = o.x || 60, y = o.y || 44;
    s.add(f.rect(x, y, 200, 70, "obj", 34), f.rect(x, y, 200, 70, "ln", 34));
    s.add(f.line(x + 18, y + 35, x + 34, y + 35), f.path(`M${x + 34},${y + 27} l 4,4 l -4,4 l 4,4 l -4,4`, "ln"), f.text(x - 6, y + 35, FC(f, "katot", "cathode", "Katode"), { size: 10, cls: "mut", a: "end" }));
    s.add(f.poly([[x + 160, y + 18], [x + 176, y + 18], [x + 176, y + 54], [x + 148, y + 54]], "obj"), f.line(x + 176, y + 35, x + 196, y + 35), f.text(x + 206, y + 35, FC(f, "anot", "anode", "Anode"), { size: 10, cls: "mut", a: "start" }));
    s.add(f.arrow(x + 44, y + 35, x + 146, y + 35, "ln", 7), H(f, x + 92, y + 24, "e⁻", { size: 12 }));
    s.add(f.line(x + 30, y, x + 30, y - 18), f.line(x + 176, y, x + 176, y - 18), f.line(x + 30, y - 18, x + 176, y - 18, "thin"));
    s.add(f.text(x + 20, y - 10, "−", { size: 14, cls: "b" }), f.text(x + 186, y - 10, "+", { size: 14, cls: "b" }), H(f, x + 103, y - 31, o.Vet, { size: 12, cls: "b" }));
    s.add(foton(f, x + 156, y + 58, x + 156, y + 108), H(f, x + 166, y + 86, FC(f, "X ışını", "X-rays", "X-Strahlen"), { size: 11, a: "start" }));
    if (o.alt) s.add(o.alt);
    if (o.et) s.add(H(f, 10, (o.h || 232) - 10, o.et, { a: "start", size: 11, cls: "mut" }));
    return s;
  };
  // Alt sahneler (anot altı, x ≈ 216)
  const dis = (f, cx, y) => f.path(`M${cx - 18},${y} q 18,-10 36,0 l -4,26 q -4,14 -8,0 l -2,-10 l -4,0 l -2,10 q -4,14 -8,0 z`, "obj") + f.text(cx + 30, y + 10, FC(f, "diş", "tooth", "Zahn"), { size: 10, cls: "mut", a: "start" });
  const bant = (f, cx, y) => f.rect(cx - 60, y + 22, 120, 8, "obj", 4) + f.circle(cx - 54, y + 26, 3, "ln") + f.circle(cx + 54, y + 26, 3, "ln") + f.nesne("suitcase", cx - 22, y - 8, 44, 30, "");
  const kristal = (f, cx, y) => { let g = ""; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g += f.circle(cx - 14 + 14 * i, y + 4 + 12 * j, 3.5, i === j ? "dot" : "obj"); return g + f.rect(cx - 22, y - 4, 44, 38, "thin") + f.text(cx + 30, y + 14, FC(f, "kristal", "crystal", "Kristall"), { size: 10, cls: "mut", a: "start" }); };
  const panel = (f, x, y, sat) => f.rect(x, y, 108, 22 + 18 * sat.length, "obj", 6) + sat.map((t, i) => f.text(x + 8, y + 20 + 18 * i, t, { a: "start", size: 12 })).join("");
  const iki = (f, V1, V2) => f.rect(12, 150, 96, 54, "obj", 6) + f.text(60, 166, FC(f, "1. kademe", "stage 1", "Stufe 1"), { size: 10, cls: "mut" }) + f.text(60, 186, V1, { size: 12, cls: "b" })
    + f.rect(120, 150, 96, 54, "obj", 6) + f.text(168, 166, FC(f, "2. kademe", "stage 2", "Stufe 2"), { size: 10, cls: "mut" }) + f.text(168, 186, V2, { size: 12, cls: "b" }) + f.arrow(108, 177, 120, 177, "ln", 6);
  const kV = (f, v) => "V = " + f.n(v) + " kV";
  const pm = (f, v) => "λ_{min} = " + f.n(v) + " pm";

  const XNOT = ["(hc = 1240 eV·nm alınız; 1 nm = 1000 pm.)", "(Take hc = 1240 eV·nm; 1 nm = 1000 pm.)", "(hc = 1240 eV·nm verwenden; 1 nm = 1000 pm.)"];
  const xnot = (w) => w(...XNOT);
  const XV = { V: { values: [20, 31, 40, 62, 124] }, lam: "1240 / V" };
  const SX1 = X((w) => [
    w("Bir elektron V gerilimiyle hızlandırılınca e·V = {V} keV kinetik enerji kazanır. En kısa dalga boylu foton, bu enerjinin tamamı tek fotona aktarıldığında oluşur: E<sub>maks</sub> = {V} keV = {=V*1000} eV.",
      "An electron accelerated through V gains kinetic energy e·V = {V} keV. The shortest-wavelength photon is produced when all of this energy goes into one photon: E<sub>max</sub> = {V} keV = {=V*1000} eV.",
      "Ein mit V beschleunigtes Elektron gewinnt die kinetische Energie e·V = {V} keV. Das Photon mit der kleinsten Wellenlänge entsteht, wenn diese Energie vollständig an ein Photon übergeht: E<sub>max</sub> = {V} keV = {=V*1000} eV."),
    w("λ<sub>min</sub> = hc / E<sub>maks</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.", "λ<sub>min</sub> = hc / E<sub>max</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.", "λ<sub>min</sub> = hc / E<sub>max</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.")]);
  const DX1 = ["2 * lam", "lam / 2", "10 * lam"];
  const WX1 = [isInt("lam"), ...dist(["lam", ...DX1])];
  QB.add({
    id: "fiz12-atom-xisini-kesim-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-xisini", unit: "pm", decimals: 0,
    scenarios: [
      { // k1 diş röntgeni
        vars: { V: { values: [62] }, lam: "1240 / V" }, where: WX1, answer: "lam", distractors: DX1, steps: SX1,
        figure: (v, f) => tup(f, { Vet: kV(f, v.V), alt: dis(f, 216, 172), et: FC(f, "diş röntgeni", "dental X-ray", "Zahnröntgen") }),
        text: X((w) => w("Bir diş röntgeni cihazının tüpünde elektronlar {V} kV gerilimle hızlandırılıp anoda çarptırılıyor. Tüpten çıkan X ışınlarının en kısa dalga boyu kaç pm'dir? ", "In the tube of a dental X-ray unit, electrons are accelerated through {V} kV and strike the anode. What is the shortest wavelength of the X-rays leaving the tube, in pm? ", "In der Röhre eines Zahnröntgengeräts werden Elektronen mit {V} kV beschleunigt und treffen auf die Anode. Wie groß ist die kleinste Wellenlänge der austretenden Röntgenstrahlung in pm? ") + xnot(w)),
      },
      { // k2 havalimanı bagaj tarayıcı
        vars: { V: { values: [124] }, lam: "1240 / V" }, where: WX1, answer: "lam", distractors: DX1, steps: SX1,
        figure: (v, f) => tup(f, { Vet: kV(f, v.V), alt: bant(f, 216, 170), et: FC(f, "bagaj tarayıcı", "baggage scanner", "Gepäckscanner") }),
        text: X((w) => w("Havalimanındaki bir bagaj tarayıcısının X ışını tüpü {V} kV gerilimle çalışıyor. Bantta ilerleyen valizlere gönderilen X ışınlarının en kısa dalga boyu kaç pm'dir? ", "The X-ray tube of an airport baggage scanner runs at {V} kV. What is the shortest wavelength of the X-rays sent through the suitcases on the belt, in pm? ", "Die Röntgenröhre eines Gepäckscanners am Flughafen arbeitet mit {V} kV. Wie groß ist die kleinste Wellenlänge der Röntgenstrahlung, die die Koffer auf dem Band durchdringt, in pm? ") + xnot(w)),
      },
      { // k3 kristal analizi, bakır anot
        vars: { V: { values: [20, 31, 40] }, lam: "1240 / V" }, where: WX1, answer: "lam", distractors: DX1, steps: SX1,
        figure: (v, f) => tup(f, { Vet: kV(f, v.V), alt: kristal(f, 216, 160), et: FC(f, "kristal analizi", "crystal analysis", "Kristallanalyse") }),
        text: X((w) => w("Bir malzeme laboratuvarında kristallerin yapısı, bakır anotlu bir X ışını tüpüyle inceleniyor. Tüp gerilimi {V} kV olduğuna göre tüpün ürettiği sürekli X ışını tayfının kısa dalga boyu sınırı kaç pm'dir? ", "In a materials lab, crystal structures are studied with a copper-anode X-ray tube. If the tube voltage is {V} kV, what is the short-wavelength limit of the continuous X-ray spectrum, in pm? ", "In einem Werkstofflabor werden Kristallstrukturen mit einer Röntgenröhre mit Kupferanode untersucht. Die Röhrenspannung beträgt {V} kV. Wie groß ist die kurzwellige Grenze des kontinuierlichen Röntgenspektrums in pm? ") + xnot(w)),
      },
      { // k4 gösterge paneli volt cinsinden
        vars: { V: { values: [20, 31, 40, 62] }, lam: "1240 / V", Vv: "V * 1000" }, where: WX1, answer: "lam", distractors: DX1, steps: SX1,
        figure: (v, f) => tup(f, { Vet: "V", alt: panel(f, 190, 150, [FC(f, "gerilim:", "voltage:", "Spannung:"), f.n(v.Vv) + " V"]), et: FC(f, "veteriner röntgeni", "veterinary X-ray", "Tierröntgen") }),
        text: X((w) => w("Bir veteriner kliniğindeki röntgen cihazının gösterge paneli tüp gerilimini volt cinsinden {Vv} V olarak gösteriyor. Cihazdan çıkan X ışınlarının en kısa dalga boyu kaç pm'dir? ", "The display of an X-ray unit at a veterinary clinic shows the tube voltage in volts as {Vv} V. What is the shortest wavelength of the X-rays from the unit, in pm? ", "Die Anzeige eines Röntgengeräts in einer Tierarztpraxis zeigt die Röhrenspannung in Volt: {Vv} V. Wie groß ist die kleinste Wellenlänge der Röntgenstrahlung des Geräts in pm? ") + xnot(w)),
      },
      { // k5 iki kademeli hızlandırma (model değişir: V = V1 + V2)
        vars: { V1: { values: [10, 20, 31] }, V: "2 * V1", lam: "1240 / V" }, where: WX1, answer: "lam", distractors: ["1240 / V1", ...DX1.slice(0, 2)],
        steps: X((w) => [w("Elektron iki kademeden art arda geçer; kazandığı toplam enerji e·(V<sub>1</sub> + V<sub>2</sub>) = {V1} + {V1} = {V} keV olur.", "The electron passes through both stages in turn; its total energy gain is e·(V<sub>1</sub> + V<sub>2</sub>) = {V1} + {V1} = {V} keV.", "Das Elektron durchläuft beide Stufen nacheinander; seine gesamte Energie ist e·(V<sub>1</sub> + V<sub>2</sub>) = {V1} + {V1} = {V} keV."),
          w("λ<sub>min</sub> = hc / E<sub>maks</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.", "λ<sub>min</sub> = hc / E<sub>max</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.", "λ<sub>min</sub> = hc / E<sub>max</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.")]),
        figure: (v, f) => tup(f, { Vet: "V", alt: iki(f, kV(f, v.V1), kV(f, v.V1)), et: FC(f, "araştırma tüpü", "research tube", "Forschungsröhre") }),
        text: X((w) => w("Bir araştırma tüpünde elektronlar anoda ulaşmadan önce art arda iki hızlandırma kademesinden geçiyor; her kademenin gerilimi {V1} kV'tur. Tüpten çıkan X ışınlarının en kısa dalga boyu kaç pm'dir? ", "In a research tube the electrons pass through two accelerating stages in a row before reaching the anode; each stage has a voltage of {V1} kV. What is the shortest wavelength of the X-rays from the tube, in pm? ", "In einer Forschungsröhre durchlaufen die Elektronen vor der Anode nacheinander zwei Beschleunigungsstufen mit je {V1} kV. Wie groß ist die kleinste Wellenlänge der austretenden Röntgenstrahlung in pm? ") + xnot(w)),
      },
    ],
  });
})();
