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
  const panel = (f, x, y, sat) => f.rect(x, y, 140, 22 + 18 * sat.length, "obj", 6) + sat.map((t, i) => f.text(x + 8, y + 20 + 18 * i, t, { a: "start", size: 12 })).join("");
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
        figure: (v, f) => tup(f, { Vet: "V", alt: panel(f, 176, 150, [FC(f, "gerilim:", "voltage:", "Spannung:"), f.n(v.Vv) + " V"]), et: FC(f, "veteriner röntgeni", "veterinary X-ray", "Tierröntgen") }),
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
  // Ek sahneler: dedektör plakası, kaynaklı boru, tablo, BT halkası, spektrum grafiği
  const plaka = (f, cx, y) => f.rect(cx - 50, y + 10, 100, 12, "obj", 2) + f.text(cx + 58, y + 16, FC(f, "dedektör", "detector", "Detektor"), { size: 10, cls: "mut", a: "start" });
  const boru = (f, cx, y) => f.rect(cx - 60, y, 120, 26, "obj", 13) + f.line(cx, y, cx, y + 26, "ln thick") + f.text(cx + 4, y + 40, FC(f, "kaynak dikişi", "weld seam", "Schweißnaht"), { size: 10, cls: "mut" });
  const tablo = (f, cx, y) => f.rect(cx - 36, y - 4, 72, 46, "obj") + f.rect(cx - 30, y + 2, 60, 34, "thin") + f.path(`M${cx - 26},${y + 32} l 14,-16 l 10,10 l 8,-8 l 20,14`, "thin") + f.circle(cx + 16, y + 10, 4, "thin");
  const halka = (f, cx, y) => f.circle(cx, y + 20, 26, "obj") + f.circle(cx, y + 20, 14, "ln") + f.rect(cx - 70, y + 17, 140, 6, "thin", 3);
  const spektrum = (f, lamMin, et) => {
    const s = f.svg(340, 200), L = lamMin, xmax = 5 * L;
    const pts = []; for (let i = 0; i <= 40; i++) { const t = L + (4 * L * i) / 40, u = (t - L) / L; pts.push([t, 100 * u * Math.exp(1 - u) * 0.9]); }
    s.add(f.graph({ x: 58, y: 30, w: 200, h: 130, xmax, ymax: 100, xticks: [L], yticks: [], pts: [[0, 0], [L, 0], ...pts], fx: (t) => f.n(t), xLabel: "λ (nm)", xLabelDx: 28, yLabel: FC(f, "şiddet", "intensity", "Intensität") }));
    if (et) s.add(H(f, 330, 190, et, { a: "end", size: 11, cls: "mut" }));
    return s;
  };

  // ---------- orta: λ_min → V ----------
  const SX2 = X((w) => [
    w("En kısa dalga boylu foton, elektronun e·V kinetik enerjisinin tamamını alır: e·V = hc / λ<sub>min</sub>.", "The shortest-wavelength photon carries all of the electron's kinetic energy e·V: e·V = hc / λ<sub>min</sub>.", "Das Photon mit der kleinsten Wellenlänge erhält die gesamte kinetische Energie e·V des Elektrons: e·V = hc / λ<sub>min</sub>."),
    w("λ<sub>min</sub> = {lam} pm = {=lam/1000:3} nm ⇒ e·V = 1240 / {=lam/1000:3} eV = {=V*1000} eV ⇒ V = {V} kV.", "λ<sub>min</sub> = {lam} pm = {=lam/1000:3} nm ⇒ e·V = 1240 / {=lam/1000:3} eV = {=V*1000} eV ⇒ V = {V} kV.", "λ<sub>min</sub> = {lam} pm = {=lam/1000:3} nm ⇒ e·V = 1240 / {=lam/1000:3} eV = {=V*1000} eV ⇒ V = {V} kV.")]);
  const DX2 = ["2 * V", "V / 2", "10 * V"];
  const WX2 = [isInt("V"), ...dist(["V", ...DX2])];
  const VX2 = (ls) => ({ lam: { values: ls }, V: "1240 / lam" });
  QB.add({
    id: "fiz12-atom-xisini-gerilim-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-xisini", unit: "kV", decimals: 0,
    scenarios: [
      { // k1 mamografi
        vars: VX2([40, 62]), where: WX2, answer: "V", distractors: DX2, steps: SX2,
        figure: (v, f) => tup(f, { Vet: "V = ?", alt: plaka(f, 216, 168), et: FC(f, "mamografi cihazı", "mammography unit", "Mammographiegerät") }),
        text: X((w) => w("Bir mamografi cihazında ölçülen X ışını tayfının kısa dalga boyu sınırı {lam} pm'dir. Cihazın tüp gerilimi kaç kV'tur? ", "The short-wavelength limit of the X-ray spectrum measured in a mammography unit is {lam} pm. What is the tube voltage of the unit, in kV? ", "Die kurzwellige Grenze des in einem Mammographiegerät gemessenen Röntgenspektrums beträgt {lam} pm. Wie groß ist die Röhrenspannung des Geräts in kV? ") + xnot(w)),
      },
      { // k2 kaynak dikişi muayenesi
        vars: VX2([10, 20]), where: WX2, answer: "V", distractors: DX2, steps: SX2,
        figure: (v, f) => tup(f, { Vet: "V = ?", alt: boru(f, 216, 164), et: FC(f, "boru hattı muayenesi", "pipeline inspection", "Rohrleitungsprüfung") }),
        text: X((w) => w("Bir doğal gaz boru hattının kaynak dikişleri taşınabilir bir X ışını tüpüyle inceleniyor. Dedektörde kaydedilen en kısa dalga boyu {lam} pm olduğuna göre tüp kaç kV gerilimle çalışıyor? ", "The weld seams of a natural-gas pipeline are inspected with a portable X-ray tube. The shortest wavelength recorded at the detector is {lam} pm. At what voltage is the tube running, in kV? ", "Die Schweißnähte einer Erdgasleitung werden mit einer tragbaren Röntgenröhre geprüft. Die kleinste am Detektor gemessene Wellenlänge beträgt {lam} pm. Mit welcher Spannung arbeitet die Röhre, in kV? ") + xnot(w)),
      },
      { // k3 müze, tablo incelemesi
        vars: VX2([31, 40]), where: WX2, answer: "V", distractors: DX2, steps: SX2,
        figure: (v, f) => tup(f, { Vet: "V = ?", alt: tablo(f, 216, 160), et: FC(f, "müze laboratuvarı", "museum laboratory", "Museumslabor") }),
        text: X((w) => w("Bir müze laboratuvarında eski bir tablonun boyasının altındaki ilk taslak X ışınlarıyla görüntüleniyor. Kullanılan ışınların en kısa dalga boyu {lam} pm'dir. Tüp gerilimi kaç kV'tur? ", "In a museum laboratory, the first sketch hidden under the paint of an old painting is imaged with X-rays. The shortest wavelength of the rays used is {lam} pm. What is the tube voltage, in kV? ", "In einem Museumslabor wird die erste Skizze unter der Farbschicht eines alten Gemäldes mit Röntgenstrahlung sichtbar gemacht. Die kleinste Wellenlänge der verwendeten Strahlung beträgt {lam} pm. Wie groß ist die Röhrenspannung in kV? ") + xnot(w)),
      },
      { // k4 spektrum grafiği, nm
        vars: { lnm: { values: [0.02, 0.031, 0.062] }, lam: "lnm * 1000", V: "1240 / lam" }, where: WX2, answer: "V", distractors: DX2, steps: SX2,
        figure: (v, f) => spektrum(f, v.lnm, FC(f, "sürekli X ışını tayfı", "continuous X-ray spectrum", "kontinuierliches Röntgenspektrum")),
        text: X((w) => w("Bir X ışını tüpünden çıkan ışınların şiddetinin dalga boyuna göre değişimi grafikteki gibidir; tayf {lnm} nm'de başlıyor. Tüpün gerilimi kaç kV'tur? ", "The graph shows how the intensity of the rays from an X-ray tube varies with wavelength; the spectrum starts at {lnm} nm. What is the tube voltage, in kV? ", "Das Diagramm zeigt die Intensität der Strahlung einer Röntgenröhre in Abhängigkeit von der Wellenlänge; das Spektrum beginnt bei {lnm} nm. Wie groß ist die Röhrenspannung in kV? ") + xnot(w)),
      },
      { // k5 gerilim artışı (iki durum)
        vars: { l1: { values: [62, 124] }, l2: "l1 / 2", V: "1240 / l2 - 1240 / l1" }, where: [isInt("V"), ...dist(["V", "1240 / l2", "1240 / l1 + 1240 / l2", "2 * V + 1"])], answer: "V",
        distractors: ["1240 / l2", "1240 / l1 + 1240 / l2", "2 * V + 1"],
        steps: X((w) => [w("Önce: V<sub>1</sub> = 1240 / ({l1} pm) = 1240 / {=l1/1000:3} nm → {=1240/l1} kV. Sonra: V<sub>2</sub> = 1240 / {=l2/1000:3} → {=1240/l2} kV.", "Before: V<sub>1</sub> = 1240 / ({l1} pm) = 1240 / {=l1/1000:3} nm → {=1240/l1} kV. After: V<sub>2</sub> = 1240 / {=l2/1000:3} → {=1240/l2} kV.", "Vorher: V<sub>1</sub> = 1240 / ({l1} pm) = 1240 / {=l1/1000:3} nm → {=1240/l1} kV. Nachher: V<sub>2</sub> = 1240 / {=l2/1000:3} → {=1240/l2} kV."),
          w("Gerilim artışı: ΔV = {=1240/l2} − {=1240/l1} = {V} kV.", "Increase in voltage: ΔV = {=1240/l2} − {=1240/l1} = {V} kV.", "Spannungserhöhung: ΔV = {=1240/l2} − {=1240/l1} = {V} kV.")]),
        figure: (v, f) => tup(f, { Vet: "V → V + ΔV", alt: panel(f, 176, 150, ["λ_{1} = " + f.n(v.l1) + " pm", "λ_{2} = " + f.n(v.l2) + " pm"]), et: FC(f, "ayarlı tüp", "adjustable tube", "einstellbare Röhre") }),
        text: X((w) => w("Bir öğrenci laboratuvarındaki ayarlı X ışını tüpünün gerilimi artırıldığında, ışınların en kısa dalga boyu {l1} pm'den {l2} pm'ye düşüyor. Gerilim kaç kV artırılmıştır? ", "When the voltage of an adjustable X-ray tube in a student lab is increased, the shortest wavelength of the rays drops from {l1} pm to {l2} pm. By how many kV was the voltage increased? ", "Wird die Spannung einer einstellbaren Röntgenröhre im Schülerlabor erhöht, sinkt die kleinste Wellenlänge der Strahlung von {l1} pm auf {l2} pm. Um wie viele kV wurde die Spannung erhöht? ") + xnot(w)),
      },
    ],
  });

  // ---------- zor: λ_min → V → güç / akım ----------
  const SX3a = (son) => X((w) => [
    w("Kesim dalga boyundan tüp gerilimi: e·V = hc / λ<sub>min</sub> = 1240 / {=lam/1000:3} eV = {=V*1000} eV ⇒ V = {V} kV.", "Tube voltage from the cut-off wavelength: e·V = hc / λ<sub>min</sub> = 1240 / {=lam/1000:3} eV = {=V*1000} eV ⇒ V = {V} kV.", "Röhrenspannung aus der Grenzwellenlänge: e·V = hc / λ<sub>min</sub> = 1240 / {=lam/1000:3} eV = {=V*1000} eV ⇒ V = {V} kV."),
    w(...son)]);
  const WX3 = (a, ds) => [isInt(a), ...dist([a, ...ds])];
  QB.add({
    id: "fiz12-atom-xisini-guc-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-xisini", unit: "W", decimals: 0,
    scenarios: [
      { // k1 diş röntgeni gücü
        vars: { lam: { values: [20] }, V: "1240 / lam", I: { values: [6, 8, 10] }, P: "V * I" }, where: WX3("P", ["P / 2", "lam * I", "V * I * 10"]), answer: "P", distractors: ["P / 2", "lam * I", "V * I * 10"],
        steps: SX3a(["Elektriksel güç P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W.", "Electric power P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W.", "Elektrische Leistung P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W."]),
        figure: (v, f) => tup(f, { Vet: "I = " + f.n(v.I) + " mA", alt: dis(f, 216, 172), et: "λ_{min} = " + f.n(v.lam) + " pm" }),
        text: X((w) => w("Bir diş röntgeni cihazının tüpünden {I} mA akım geçiyor ve cihazın X ışınlarının en kısa dalga boyu {lam} pm ölçülüyor. Tüpün çektiği elektriksel güç kaç W'tır? ", "A current of {I} mA flows through the tube of a dental X-ray unit, and the shortest wavelength of its X-rays is measured as {lam} pm. What electric power does the tube draw, in W? ", "Durch die Röhre eines Zahnröntgengeräts fließt ein Strom von {I} mA, und die kleinste Wellenlänge seiner Röntgenstrahlung wird zu {lam} pm gemessen. Welche elektrische Leistung nimmt die Röhre auf, in W? ") + xnot(w)),
      },
      { // k2 BT tarayıcı
        vars: { lam: { values: [10] }, V: "1240 / lam", I: { values: [100, 150, 200] }, P: "V * I" }, where: WX3("P", ["P / 2", "lam * I", "P / 10"]), answer: "P", distractors: ["P / 2", "lam * I", "P / 10"],
        steps: SX3a(["Elektriksel güç P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W.", "Electric power P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W.", "Elektrische Leistung P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W."]),
        figure: (v, f) => tup(f, { Vet: "I = " + f.n(v.I) + " mA", alt: halka(f, 216, 154), et: FC(f, "BT tarayıcı", "CT scanner", "CT-Scanner") + ", λ_{min} = " + f.n(v.lam) + " pm" }),
        text: X((w) => w("Bir bilgisayarlı tomografi (BT) tarayıcısının dönen tüpünden çekim sırasında {I} mA akım geçiyor. Tüpün ürettiği X ışınlarının en kısa dalga boyu {lam} pm'dir. Çekim sırasında tüpün elektriksel gücü kaç W'tır? ", "During a scan, a current of {I} mA flows through the rotating tube of a computed tomography (CT) scanner. The shortest wavelength of its X-rays is {lam} pm. What is the electric power of the tube during the scan, in W? ", "Während einer Aufnahme fließt durch die rotierende Röhre eines Computertomographen (CT) ein Strom von {I} mA. Die kleinste Wellenlänge der Röntgenstrahlung beträgt {lam} pm. Wie groß ist die elektrische Leistung der Röhre während der Aufnahme, in W? ") + xnot(w)),
      },
      { // k3 kristalografi tüpü
        vars: { lam: { values: [31] }, V: "1240 / lam", I: { values: [20, 30, 40] }, P: "V * I" }, where: WX3("P", ["P / 2", "lam * I", "V * I * 10"]), answer: "P", distractors: ["P / 2", "lam * I", "V * I * 10"],
        steps: SX3a(["Elektriksel güç P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W.", "Electric power P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W.", "Elektrische Leistung P = V·I = {V}·10³ V · {I}·10⁻³ A = {P} W."]),
        figure: (v, f) => tup(f, { Vet: "I = " + f.n(v.I) + " mA", alt: kristal(f, 216, 160), et: "λ_{min} = " + f.n(v.lam) + " pm" }),
        text: X((w) => w("Bir kristalografi laboratuvarındaki X ışını tüpünün kısa dalga boyu sınırı {lam} pm'dir ve tüpten {I} mA akım geçiyor. Tüpün harcadığı elektriksel güç kaç W'tır? ", "The short-wavelength limit of the X-ray tube in a crystallography lab is {lam} pm, and the tube carries a current of {I} mA. What electric power does the tube use, in W? ", "Die kurzwellige Grenze der Röntgenröhre in einem Kristallographielabor beträgt {lam} pm, und durch die Röhre fließen {I} mA. Welche elektrische Leistung verbraucht die Röhre, in W? ") + xnot(w)),
      },
      { // k4 verim: X ışını gücü
        vars: { lam: { values: [10] }, V: "1240 / lam", I: { values: [50, 100, 200] }, P: "V * I / 100" }, where: WX3("P", ["V * I", "P * 10", "lam * I / 100"]), answer: "P", distractors: ["V * I", "P * 10", "lam * I / 100"],
        steps: SX3a(["Tüpe verilen güç V·I = {V}·10³ · {I}·10⁻³ = {=V*I} W; bunun %1'i X ışınına dönüşür: P<sub>X</sub> = 0,01 · {=V*I} = {P} W.", "Power supplied to the tube V·I = {V}·10³ · {I}·10⁻³ = {=V*I} W; 1% of it becomes X-rays: P<sub>X</sub> = 0.01 · {=V*I} = {P} W.", "Zugeführte Leistung V·I = {V}·10³ · {I}·10⁻³ = {=V*I} W; davon wird 1 % zu Röntgenstrahlung: P<sub>X</sub> = 0,01 · {=V*I} = {P} W."]),
        figure: (v, f) => tup(f, { Vet: "I = " + f.n(v.I) + " mA", alt: panel(f, 176, 150, ["λ_{min} = " + f.n(v.lam) + " pm", FC(f, "verim: %1", "efficiency: 1%", "Wirkungsgrad: 1 %")]), et: FC(f, "endüstriyel tüp", "industrial tube", "Industrieröhre") }),
        text: X((w) => w("Endüstriyel bir X ışını tüpünde elektronların enerjisinin yalnızca %1'i X ışınına dönüşür, kalanı anotta ısıya dönüşür. Tüpten {I} mA akım geçiyor ve ışınların en kısa dalga boyu {lam} pm'dir. Tüpten yayılan X ışınlarının toplam gücü kaç W'tır? ", "In an industrial X-ray tube only 1% of the electrons' energy becomes X-rays; the rest turns into heat in the anode. The tube carries {I} mA and the shortest wavelength of the rays is {lam} pm. What is the total power of the X-rays emitted by the tube, in W? ", "In einer Industrie-Röntgenröhre wird nur 1 % der Elektronenenergie zu Röntgenstrahlung, der Rest wird in der Anode zu Wärme. Durch die Röhre fließen {I} mA, die kleinste Wellenlänge beträgt {lam} pm. Wie groß ist die gesamte Leistung der abgegebenen Röntgenstrahlung in W? ") + xnot(w)),
      },
      { // k5 ters: güçten akım (mA)
        vars: { lam: { values: [31, 62] }, V: "1240 / lam", I: { values: [10, 25, 30] }, P: "V * I" }, unit: "mA", where: WX3("I", ["P / lam", "2 * I", "I / 2"]), answer: "I", distractors: ["P / lam", "2 * I", "I / 2"],
        steps: SX3a(["P = V·I ⇒ I = P / V = {P} W / ({V}·10³ V) = {=I/1000:3} A = {I} mA.", "P = V·I ⇒ I = P / V = {P} W / ({V}·10³ V) = {=I/1000:3} A = {I} mA.", "P = V·I ⇒ I = P / V = {P} W / ({V}·10³ V) = {=I/1000:3} A = {I} mA."]),
        figure: (v, f) => tup(f, { Vet: "I = ?", alt: panel(f, 176, 150, ["λ_{min} = " + f.n(v.lam) + " pm", "P = " + f.n(v.P) + " W"]), et: FC(f, "radyografi tüpü", "radiography tube", "Radiographieröhre") }),
        text: X((w) => w("Bir radyografi tüpünün güç göstergesi {P} W'ı gösteriyor ve tüpten çıkan X ışınlarının en kısa dalga boyu {lam} pm'dir. Tüpten geçen akım kaç mA'dir? ", "The power display of a radiography tube reads {P} W, and the shortest wavelength of the X-rays from the tube is {lam} pm. What current flows through the tube, in mA? ", "Die Leistungsanzeige einer Radiographieröhre zeigt {P} W, und die kleinste Wellenlänge ihrer Röntgenstrahlung beträgt {lam} pm. Welcher Strom fließt durch die Röhre, in mA? ") + xnot(w)),
      },
    ],
  });

  // ---------- açık uçlu ----------
  const AX = (sahne, et) => (v, f) => tup(f, { Vet: kV(f, v.V) + ", I = " + f.n(v.I) + " mA", alt: sahne(f), et });
  const AXparts = [
    P("pm", "lam", 0, ["Tüpten çıkan X ışınlarının en kısa dalga boyu kaç pm'dir?", "What is the shortest wavelength of the X-rays from the tube, in pm?", "Wie groß ist die kleinste Wellenlänge der Röntgenstrahlung der Röhre in pm?"],
      ["E<sub>maks</sub> = e·V = {=V*1000} eV ⇒ λ<sub>min</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.", "E<sub>max</sub> = e·V = {=V*1000} eV ⇒ λ<sub>min</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm.", "E<sub>max</sub> = e·V = {=V*1000} eV ⇒ λ<sub>min</sub> = 1240 / {=V*1000} nm = {=1.24/V:4} nm = {lam} pm."]),
    P("W", "V * I", 0, ["Tüpün çektiği elektriksel güç kaç W'tır?", "What electric power does the tube draw, in W?", "Welche elektrische Leistung nimmt die Röhre auf, in W?"],
      ["P = V·I = {V}·10³ V · {I}·10⁻³ A = {=V*I} W.", "P = V·I = {V}·10³ V · {I}·10⁻³ A = {=V*I} W.", "P = V·I = {V}·10³ V · {I}·10⁻³ A = {=V*I} W."]),
    SEL(["Akım değiştirilmeden tüp gerilimi artırılırsa en kısa dalga boyu nasıl değişir?", "If the tube voltage is raised while the current is kept the same, how does the shortest wavelength change?", "Wie ändert sich die kleinste Wellenlänge, wenn die Röhrenspannung bei gleichem Strom erhöht wird?"],
      "lam", "1240 / (2 * V)",
      ["λ<sub>min</sub> = hc / (e·V): gerilim artınca elektronların enerjisi artar, en kısa dalga boyu azalır.", "λ<sub>min</sub> = hc / (e·V): a higher voltage gives the electrons more energy, so the shortest wavelength decreases.", "λ<sub>min</sub> = hc / (e·V): Bei höherer Spannung haben die Elektronen mehr Energie, die kleinste Wellenlänge nimmt ab."]),
  ];
  const AXt = (tr, en, de) => X((w) => w(tr, en, de) + " " + xnot(w));
  QB.add({
    id: "fiz12-atom-xisini-tup-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-xisini", outcome: "FİZ.12.4.7", type: "yazili",
    vars: { V: { values: [20, 31, 40, 62] }, I: { values: [5, 10, 20] }, lam: "1240 / V" },
    parts: AXparts,
    scenarios: [
      { figure: AX((f) => dis(f, 216, 172)), text: AXt("Bir diş hekiminin röntgen cihazında tüp gerilimi {V} kV, tüp akımı {I} mA'dir.", "In a dentist's X-ray unit the tube voltage is {V} kV and the tube current is {I} mA.", "Im Röntgengerät einer Zahnarztpraxis beträgt die Röhrenspannung {V} kV und der Röhrenstrom {I} mA.") },
      { vars: { V: { values: [62, 124] }, I: { values: [2, 4, 5] }, lam: "1240 / V" }, figure: AX((f) => bant(f, 216, 170)), text: AXt("Bir gümrük kapısındaki bagaj tarayıcısının tüpü {V} kV gerilim ve {I} mA akımla çalışıyor.", "The tube of a baggage scanner at a customs gate runs at {V} kV and {I} mA.", "Die Röhre eines Gepäckscanners an einer Zollstelle arbeitet mit {V} kV und {I} mA.") },
      { vars: { V: { values: [31, 40] }, I: { values: [20, 30, 40] }, lam: "1240 / V" }, figure: AX((f) => kristal(f, 216, 160)), text: AXt("Bir üniversitenin kristalografi laboratuvarındaki bakır anotlu tüp {V} kV gerilim ve {I} mA akımla çalıştırılıyor.", "The copper-anode tube in a university crystallography lab is operated at {V} kV and {I} mA.", "Die Röhre mit Kupferanode im Kristallographielabor einer Universität wird mit {V} kV und {I} mA betrieben.") },
      { vars: { V: { values: [62, 124] }, I: { values: [10, 20] }, lam: "1240 / V" }, figure: AX((f) => boru(f, 216, 164)), text: AXt("Bir tersanede gemi gövdesinin kaynakları, {V} kV gerilim ve {I} mA akımla çalışan taşınabilir bir tüple kontrol ediliyor.", "At a shipyard, the welds of a hull are checked with a portable tube running at {V} kV and {I} mA.", "In einer Werft werden die Schweißnähte eines Schiffsrumpfs mit einer tragbaren Röhre bei {V} kV und {I} mA geprüft.") },
      { vars: { V: { values: [20, 31] }, I: { values: [50, 100] }, lam: "1240 / V" }, figure: AX((f) => plaka(f, 216, 168)), text: AXt("Bir mamografi cihazının tüpü çekim sırasında {V} kV gerilim ve {I} mA akımla çalışıyor.", "During an exposure, the tube of a mammography unit runs at {V} kV and {I} mA.", "Während einer Aufnahme arbeitet die Röhre eines Mammographiegeräts mit {V} kV und {I} mA.") },
    ],
  });
  // =====================================================================================
  // Aile "a12-hidrojenimsi": tek elektronlu iyonlar (He⁺, Li²⁺, Be³⁺), E_n = −13,6·Z²/n² eV
  // =====================================================================================
  const IYON = { 1: "H", 2: "He⁺", 3: "Li²⁺", 4: "Be³⁺", 5: "B⁴⁺" };
  const HNOT = ["(Tek elektronlu iyonda E<sub>n</sub> = −13,6·Z²/n² eV; hc = 1240 eV·nm.)", "(For a one-electron ion E<sub>n</sub> = −13.6·Z²/n² eV; hc = 1240 eV·nm.)", "(Für ein Ein-Elektronen-Ion gilt E<sub>n</sub> = −13,6·Z²/n² eV; hc = 1240 eV·nm.)"];
  const hnot = (w) => w(...HNOT);
  // Bohr çizimi: çekirdekte Z+, elektron n. yörüngede; sağda bilgi satırları
  // Bohr çizimi: çekirdekte Z (büyük daire), elektron n. yörüngede; sağda bilgi satırları
  const iyonFig = (f, Z, n, sat, nMax) => {
    const s = f.svg(340, 200), N = Math.max(n, nMax || 3);
    s.add(f.atomModeli(100, 100, { n: N, r0: 26, dr: 26 - 2 * N, cekirdek: "", elektron: [[n, 40]] }), f.circle(100, 100, 13, "obj"), f.text(100, 100, Z === "?" ? "?" : "+" + Z, { size: 11, cls: "b" }));
    s.add(...sat.map((t, i) => H(f, 214, 52 + 24 * i, t, { a: "start", size: 12 })));
    return s;
  };
  // Enerji düzeyleri: y ∝ √(|E| / |E_min|) (üstteki sık düzeyler ayrılır), etiketler en az 17 px aralıklı.
  // lv: [[E, sağ ad]], gec: [[i, j, et]] (i → j), o: {x, y, w, h, fmt}
  const duzey = (f, lv, gec, o) => {
    const { x, y, w, h } = o, Em = Math.min(...lv.map((l) => l[0])), fmt = o.fmt || ((E) => f.n(Math.round(E * 100) / 100) + " eV");
    const Y = lv.map((l) => y + h * Math.sqrt(Math.abs(l[0] / Em)));
    const L = Y.slice(); // etiket konumları: alttan üste sırala, en az 17 px
    const ord = L.map((v, i) => i).sort((a, b) => L[b] - L[a]);
    for (let k = 1; k < ord.length; k++) if (L[ord[k - 1]] - L[ord[k]] < 17) L[ord[k]] = L[ord[k - 1]] - 17;
    let g = "";
    lv.forEach((l, i) => { const a = fmt(l[0]); g += f.line(x, Y[i], x + w, Y[i]) + (a ? f.text(x - 6, L[i], a, { a: "end", size: 11, cls: "mut" }) : "") + (l[1] ? f.text(x + w + 6, L[i], l[1], { a: "start", size: 11 }) : ""); });
    (gec || []).forEach(([i, j, et], k) => { const ax = x + w * (0.3 + 0.22 * k); g += f.arrow(ax, Y[i], ax, Y[j], "acc", 7) + (et ? H(f, ax + 6, (Y[i] + Y[j]) / 2, et, { a: "start", size: 11 }) : ""); });
    return g;
  };
  // Bağlam simgeleri (sağ alt): güneş, hızlandırıcı, tokamak, yıldız
  const gunes = (f, x, y) => { let g = f.circle(x, y, 16, "obj"); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g += f.line(x + 21 * Math.cos(a), y + 21 * Math.sin(a), x + 28 * Math.cos(a), y + 28 * Math.sin(a)); } return g; };
  const hizlandirici = (f, x, y) => f.rect(x - 50, y - 8, 100, 16, "obj", 8) + f.arrow(x - 40, y, x + 40, y, "ln", 7) + f.text(x, y + 22, FC(f, "hızlandırıcı", "accelerator", "Beschleuniger"), { size: 10, cls: "mut" });
  const tokamak = (f, x, y) => f.path(`M${x - 50},${y} a 50,22 0 1,0 100,0 a 50,22 0 1,0 -100,0 Z M${x - 24},${y} a 24,9 0 1,0 48,0 a 24,9 0 1,0 -48,0 Z`, "obj") + f.text(x, y + 34, "tokamak", { size: 10, cls: "mut" });
  const yildiz = (f, x, y, r) => { let p = ""; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * 0.44 : r, a = -Math.PI / 2 + (i * Math.PI) / 5; p += (i ? "L" : "M") + (x + q * Math.cos(a)).toFixed(1) + "," + (y + q * Math.sin(a)).toFixed(1); } return f.path(p + "Z", "obj"); };
  const dzFig = (f, Z, ns, gec, et) => {
    const s = f.svg(340, 220), D = ns.map((n) => [-13.6 * Z * Z / (n * n), "n = " + n]);
    s.add(duzey(f, [[0, FC(f, "serbest", "free", "frei")], ...D.slice().reverse()], (gec || []).map(([i, j, e]) => [ns.length - i, ns.length - j, e]), { x: 90, y: 28, w: 140, h: 172 }));
    if (et) s.add(H(f, 10, 12, et, { a: "start", size: 12, cls: "b" }));
    return s;
  };
  const SH1 = X((w) => [
    w("Elektronu n. düzeyden koparmak için gereken enerji, o düzeyin enerjisinin mutlak değeridir: E<sub>iy</sub> = 13,6·Z²/n².", "The energy needed to free the electron from level n equals the magnitude of that level's energy: E<sub>ion</sub> = 13.6·Z²/n².", "Die zum Ablösen des Elektrons aus dem Niveau n nötige Energie ist der Betrag der Niveauenergie: E<sub>Ion</sub> = 13,6·Z²/n²."),
    w("Z = {Z}, n = {n}: E<sub>iy</sub> = 13,6 · {=Z*Z} / {=n*n} = {E:1} eV.", "Z = {Z}, n = {n}: E<sub>ion</sub> = 13.6 · {=Z*Z} / {=n*n} = {E:1} eV.", "Z = {Z}, n = {n}: E<sub>Ion</sub> = 13,6 · {=Z*Z} / {=n*n} = {E:1} eV.")]);
  const DH1 = ["13.6 * Z / (n * n)", "13.6 / (n * n)", "13.6 * Z * Z / n"];
  const WH1 = [isInt("E", 1), ...dist(["E", ...DH1], 1)];
  const VH = (Zs, ns) => ({ Z: { values: Zs }, n: { values: ns }, E: "13.6 * Z * Z / (n * n)" });
  QB.add({
    id: "fiz12-atom-hidrojenimsi-iyonlasma-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-hidrojenimsi", unit: "eV", decimals: 1,
    scenarios: [
      { // k1 Güneş koronasında He⁺
        vars: VH([2], [1, 2]), where: WH1, answer: "E", distractors: DH1, steps: SH1,
        figure: (v, f) => iyonFig(f, v.Z, v.n, ["He⁺ (Z = 2)", "n = " + v.n]),
        text: X((w) => w("Güneş'in sıcak koronasında bulunan helyum iyonlarının (He⁺) tek bir elektronu vardır. Elektronu n = {n} düzeyinde olan bir He⁺ iyonunu tamamen iyonlaştırmak için kaç eV enerji gerekir? ", "Helium ions (He⁺) in the hot solar corona have a single electron. How much energy, in eV, is needed to fully ionise a He⁺ ion whose electron is in level n = {n}? ", "Heliumionen (He⁺) in der heißen Sonnenkorona besitzen nur ein Elektron. Wie viel Energie in eV ist nötig, um ein He⁺-Ion, dessen Elektron sich im Niveau n = {n} befindet, vollständig zu ionisieren? ") + hnot(w)),
      },
      { // k2 plazma deneyinde Li²⁺
        vars: VH([3], [1, 2, 3]), where: WH1, answer: "E", distractors: DH1, steps: SH1,
        figure: (v, f) => iyonFig(f, v.Z, v.n, ["Li²⁺ (Z = 3)", "n = " + v.n]),
        text: X((w) => w("Bir plazma deneyinde iki elektronunu kaybetmiş lityum iyonları (Li²⁺) oluşuyor. Elektronu n = {n} düzeyinde olan bir Li²⁺ iyonundan bu elektronu koparmak için en az kaç eV enerji gerekir? ", "In a plasma experiment, lithium ions that have lost two electrons (Li²⁺) are produced. What is the minimum energy, in eV, needed to remove the electron from a Li²⁺ ion whose electron is in level n = {n}? ", "In einem Plasmaexperiment entstehen Lithiumionen, die zwei Elektronen verloren haben (Li²⁺). Welche Energie in eV ist mindestens nötig, um das Elektron eines Li²⁺-Ions im Niveau n = {n} abzulösen? ") + hnot(w)),
      },
      { // k3 füzyon araştırmasında Be³⁺
        vars: VH([4], [1, 2, 4]), where: WH1, answer: "E", distractors: DH1, steps: SH1,
        figure: (v, f) => iyonFig(f, v.Z, v.n, ["Be³⁺ (Z = 4)", "n = " + v.n], 4),
        text: X((w) => w("Bir füzyon reaktörünün duvarından kopan berilyum atomları plazmada üç elektronunu kaybederek Be³⁺ iyonuna dönüşüyor. Elektronu n = {n} düzeyinde olan Be³⁺ iyonunun iyonlaşma enerjisi kaç eV'tur? ", "Beryllium atoms knocked off the wall of a fusion reactor lose three electrons in the plasma and become Be³⁺ ions. What is the ionisation energy, in eV, of a Be³⁺ ion whose electron is in level n = {n}? ", "Aus der Wand eines Fusionsreaktors herausgeschlagene Berylliumatome verlieren im Plasma drei Elektronen und werden zu Be³⁺-Ionen. Wie groß ist die Ionisierungsenergie eines Be³⁺-Ions, dessen Elektron sich im Niveau n = {n} befindet, in eV? ") + hnot(w)),
      },
      { // k4 enerji düzeyi diyagramından okuma
        vars: VH([2], [2, 4]), where: WH1, answer: "E", distractors: DH1, steps: SH1,
        figure: (v, f) => dzFig(f, 2, [1, 2, 3, 4], [], "He⁺"),
        text: X((w) => w("Şekilde He⁺ iyonunun ilk dört enerji düzeyi verilmiştir. Elektronu n = {n} düzeyinde bulunan bir He⁺ iyonunu iyonlaştırmak için gereken en küçük enerji kaç eV'tur? ", "The figure shows the first four energy levels of the He⁺ ion. What is the smallest energy, in eV, needed to ionise a He⁺ ion whose electron is in level n = {n}? ", "Die Abbildung zeigt die ersten vier Energieniveaus des He⁺-Ions. Welche Energie in eV ist mindestens nötig, um ein He⁺-Ion zu ionisieren, dessen Elektron sich im Niveau n = {n} befindet? ") + hnot(w)),
      },
      { // k5 uyarma (model değişir: iki düzey farkı)
        vars: { Z: { values: [2, 3] }, n: { values: [1] }, E: "13.6 * Z * Z * (1 - 1 / 4)" }, where: [isInt("E", 1), ...dist(["E", "13.6 * Z * Z", "13.6 * Z * Z / 4", "10.2"], 1)], answer: "E", distractors: ["13.6 * Z * Z", "13.6 * Z * Z / 4", "10.2"],
        steps: X((w) => [w("Uyarma enerjisi iki düzeyin enerji farkıdır: ΔE = E<sub>2</sub> − E<sub>1</sub> = −13,6·Z²/4 − (−13,6·Z²).", "The excitation energy is the difference between the two levels: ΔE = E<sub>2</sub> − E<sub>1</sub> = −13.6·Z²/4 − (−13.6·Z²).", "Die Anregungsenergie ist die Differenz der beiden Niveaus: ΔE = E<sub>2</sub> − E<sub>1</sub> = −13,6·Z²/4 − (−13,6·Z²)."),
          w("Z = {Z}: ΔE = 13,6 · {=Z*Z} · (1 − 1/4) = {E:1} eV.", "Z = {Z}: ΔE = 13.6 · {=Z*Z} · (1 − 1/4) = {E:1} eV.", "Z = {Z}: ΔE = 13,6 · {=Z*Z} · (1 − 1/4) = {E:1} eV.")]),
        figure: (v, f) => dzFig(f, v.Z, [1, 2, 3], [[0, 1, "ΔE = ?"]], v.Z === 2 ? "He⁺" : "Li²⁺"),
        text: X((w) => w("Bir gaz boşalma tüpündeki {if:Z == 2|He⁺|Li²⁺} iyonlarının elektronları taban durumdadır (n = 1). Bir iyonun elektronunu n = 2 düzeyine uyarmak için kaç eV enerji gerekir? ", "The electrons of the {if:Z == 2|He⁺|Li²⁺} ions in a gas-discharge tube are in the ground state (n = 1). How much energy, in eV, is needed to excite the electron of one ion to level n = 2? ", "Die Elektronen der {if:Z == 2|He⁺|Li²⁺}-Ionen in einer Gasentladungsröhre befinden sich im Grundzustand (n = 1). Wie viel Energie in eV ist nötig, um das Elektron eines Ions in das Niveau n = 2 anzuregen? ") + hnot(w)),
      },
    ],
  });

  // ---------- orta: ölçülen enerjiden Z (iyonun kimliği) ----------
  const DH2 = ["Z * Z", "Z + 1", "2 * Z"];
  const WH2 = [...dist(["Z", ...DH2])];
  const SH2 = (f1, f2) => X((w) => [w(...f1), w(...f2)]);
  QB.add({
    id: "fiz12-atom-hidrojenimsi-z-bulma-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-hidrojenimsi", unit: "", decimals: 0,
    scenarios: [
      { // k1 taban durumdan iyonlaşma enerjisi
        vars: { Z: { values: [2, 3, 4, 5] }, E: "13.6 * Z * Z" }, where: WH2, answer: "Z", distractors: DH2,
        steps: SH2(["Taban durumda (n = 1) iyonlaşma enerjisi E = 13,6·Z² eV'tur.", "In the ground state (n = 1) the ionisation energy is E = 13.6·Z² eV.", "Im Grundzustand (n = 1) beträgt die Ionisierungsenergie E = 13,6·Z² eV."], ["Z² = {E:1} / 13,6 = {=Z*Z} ⇒ Z = {Z}.", "Z² = {E:1} / 13.6 = {=Z*Z} ⇒ Z = {Z}.", "Z² = {E:1} / 13,6 = {=Z*Z} ⇒ Z = {Z}."]),
        figure: (v, f) => iyonFig(f, "?", 1, ["n = 1", "E_{iy} = " + f.n(v.E) + " eV"]),
        text: X((w) => w("Tek elektronlu bir iyonun elektronu taban durumdadır. Bu elektronu koparmak için {E:1} eV enerji gerektiği ölçülüyor. İyonun atom numarası (Z) kaçtır? ", "The electron of a one-electron ion is in the ground state. The energy needed to remove it is measured as {E:1} eV. What is the atomic number (Z) of the ion? ", "Das Elektron eines Ein-Elektronen-Ions befindet sich im Grundzustand. Zum Ablösen werden {E:1} eV gemessen. Welche Ordnungszahl (Z) hat das Ion? ") + hnot(w)),
      },
      { // k2 uyarılmış (n = 2) iyonlaşma
        vars: { Z: { values: [2, 3, 4, 5] }, E: "13.6 * Z * Z / 4" }, where: WH2, answer: "Z", distractors: DH2,
        steps: SH2(["n = 2 düzeyinden iyonlaşma enerjisi E = 13,6·Z²/4 eV'tur.", "The ionisation energy from level n = 2 is E = 13.6·Z²/4 eV.", "Die Ionisierungsenergie aus dem Niveau n = 2 beträgt E = 13,6·Z²/4 eV."], ["Z² = 4 · {E:1} / 13,6 = {=Z*Z} ⇒ Z = {Z}.", "Z² = 4 · {E:1} / 13.6 = {=Z*Z} ⇒ Z = {Z}.", "Z² = 4 · {E:1} / 13,6 = {=Z*Z} ⇒ Z = {Z}."]),
        figure: (v, f) => { const s = f.svg(340, 200), sx = 70, sy = 90; let p = ""; for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 50, a = -Math.PI / 2 + (i * Math.PI) / 5; p += (i ? "L" : "M") + (sx + r * Math.cos(a)).toFixed(1) + "," + (sy + r * Math.sin(a)).toFixed(1); } s.add(f.path(p + "Z", "obj"), f.text(sx, 160, FC(f, "yıldız", "star", "Stern"), { size: 11, cls: "mut" }), duzey(f, [[0, FC(f, "serbest", "free", "frei")], [-1, "n = 2"]], [[1, 0, f.n(v.E) + " eV"]], { x: 170, y: 40, w: 100, h: 120, fmt: () => "" })); return s; },
        text: X((w) => w("Bir yıldızın atmosferindeki tek elektronlu iyonların elektronları n = 2 düzeyinde bulunuyor. Gözlem verilerine göre bu düzeydeki elektronu koparmak için {E:1} eV enerji gerekiyor. İyonun atom numarası (Z) kaçtır? ", "The electrons of one-electron ions in a star's atmosphere are in level n = 2. Observations show that {E:1} eV is needed to remove an electron from this level. What is the atomic number (Z) of the ion? ", "Die Elektronen von Ein-Elektronen-Ionen in einer Sternatmosphäre befinden sich im Niveau n = 2. Beobachtungen zeigen, dass zum Ablösen eines Elektrons aus diesem Niveau {E:1} eV nötig sind. Welche Ordnungszahl (Z) hat das Ion? ") + hnot(w)),
      },
      { // k3 2 → 1 geçişinde yayılan foton enerjisi
        vars: { Z: { values: [2, 3, 4, 5] }, E: "10.2 * Z * Z" }, where: WH2, answer: "Z", distractors: DH2,
        steps: SH2(["2 → 1 geçişinde foton enerjisi E = 13,6·Z²·(1 − 1/4) = 10,2·Z² eV'tur.", "In the 2 → 1 transition the photon energy is E = 13.6·Z²·(1 − 1/4) = 10.2·Z² eV.", "Beim Übergang 2 → 1 beträgt die Photonenenergie E = 13,6·Z²·(1 − 1/4) = 10,2·Z² eV."], ["Z² = {E:1} / 10,2 = {=Z*Z} ⇒ Z = {Z}.", "Z² = {E:1} / 10.2 = {=Z*Z} ⇒ Z = {Z}.", "Z² = {E:1} / 10,2 = {=Z*Z} ⇒ Z = {Z}."]),
        figure: (v, f) => { const s = f.svg(340, 200); s.add(f.atomModeli(100, 100, { n: 2, r0: 26, dr: 30, cekirdek: "", elektron: [[1, 200]] }), f.circle(100, 100, 13, "obj"), f.text(100, 100, "?", { size: 11, cls: "b" }), f.arrow(100 + 56 * Math.cos(0.5), 100 - 56 * Math.sin(0.5), 100 + 26 * Math.cos(0.5) + 2, 100 - 26 * Math.sin(0.5), "ln", 7), foton(f, 160, 70, 230, 40), H(f, 236, 70, "E_{foton} = " + f.n(v.E) + " eV", { a: "start", size: 12 }), H(f, 236, 96, "n = 2 → n = 1", { a: "start", size: 12 })); return s; },
        text: X((w) => w("Tek elektronlu bir iyonda elektron n = 2 düzeyinden n = 1 düzeyine geçerken enerjisi {E:1} eV olan bir foton yayılıyor. İyonun atom numarası (Z) kaçtır? ", "In a one-electron ion, the electron drops from level n = 2 to n = 1 and emits a photon of energy {E:1} eV. What is the atomic number (Z) of the ion? ", "In einem Ein-Elektronen-Ion geht das Elektron vom Niveau n = 2 in das Niveau n = 1 über und sendet ein Photon der Energie {E:1} eV aus. Welche Ordnungszahl (Z) hat das Ion? ") + hnot(w)),
      },
      { // k4 taban durum yörünge yarıçapı
        vars: { Z: { values: [2, 3, 4, 5] }, r: "0.053 / Z" }, where: WH2, answer: "Z", distractors: DH2,
        steps: SH2(["Bohr modelinde yörünge yarıçapı r<sub>n</sub> = 0,053·n²/Z nm'dir; taban durumda r<sub>1</sub> = 0,053/Z nm.", "In the Bohr model the orbit radius is r<sub>n</sub> = 0.053·n²/Z nm; in the ground state r<sub>1</sub> = 0.053/Z nm.", "Im Bohr-Modell ist der Bahnradius r<sub>n</sub> = 0,053·n²/Z nm; im Grundzustand r<sub>1</sub> = 0,053/Z nm."], ["Z = 0,053 / {r:5} = {Z}.", "Z = 0.053 / {r:5} = {Z}.", "Z = 0,053 / {r:5} = {Z}."]),
        figure: (v, f) => { const s = iyonFig(f, "?", 1, ["n = 1", "r_{1} = " + f.n(Math.round(v.r * 1e5) / 1e5) + " nm"], 1); return s; },
        text: X((w) => w("Bohr modeline göre hidrojen atomunda taban durum yörüngesinin yarıçapı 0,053 nm'dir. Tek elektronlu bir iyonda taban durum yörüngesinin yarıçapı {r:5} nm hesaplanıyor. İyonun atom numarası (Z) kaçtır? (Bohr modelinde r<sub>n</sub> = 0,053·n²/Z nm.)", "According to the Bohr model, the ground-state orbit radius of hydrogen is 0.053 nm. For a one-electron ion the ground-state orbit radius comes out as {r:5} nm. What is the atomic number (Z) of the ion? (In the Bohr model r<sub>n</sub> = 0.053·n²/Z nm.)", "Nach dem Bohr-Modell beträgt der Radius der Grundzustandsbahn im Wasserstoffatom 0,053 nm. Für ein Ein-Elektronen-Ion ergibt sich ein Grundzustandsradius von {r:5} nm. Welche Ordnungszahl (Z) hat das Ion? (Im Bohr-Modell r<sub>n</sub> = 0,053·n²/Z nm.)")),
      },
      { // k5 aynı enerjili iki düzey: n'yi bul (model değişir)
        vars: { Z: { values: [2, 3, 4] }, k: "Z" }, where: WH2, answer: "Z", distractors: DH2,
        steps: SH2(["İyonun n. düzeyinin enerjisi −13,6·Z²/n², hidrojenin taban durumu −13,6 eV'tur. Eşitlik için Z²/n² = 1 ⇒ n = Z.", "The ion's level n has energy −13.6·Z²/n²; hydrogen's ground state is −13.6 eV. Equality needs Z²/n² = 1 ⇒ n = Z.", "Das Niveau n des Ions hat die Energie −13,6·Z²/n², der Grundzustand von Wasserstoff −13,6 eV. Gleichheit verlangt Z²/n² = 1 ⇒ n = Z."], ["{if:Z == 2|He⁺|{if:Z == 3|Li²⁺|Be³⁺}} için Z = {Z} ⇒ n = {Z}.", "For {if:Z == 2|He⁺|{if:Z == 3|Li²⁺|Be³⁺}}, Z = {Z} ⇒ n = {Z}.", "Für {if:Z == 2|He⁺|{if:Z == 3|Li²⁺|Be³⁺}} ist Z = {Z} ⇒ n = {Z}."]),
        figure: (v, f) => { const s = f.svg(340, 210), Z2 = v.Z * v.Z; s.add(duzey(f, [[0, ""], [-13.6, "n = 1"]], [], { x: 60, y: 40, w: 60, h: 150 * Math.sqrt(1 / Z2) }), H(f, 90, 20, "H", { size: 12, cls: "b" }), duzey(f, [[0, FC(f, "serbest", "free", "frei")], [-13.6 * Z2 / 4, "n = 2"], [-13.6 * Z2, "n = 1"]], [], { x: 220, y: 40, w: 60, h: 150 }), H(f, 250, 20, IYON[v.Z], { size: 12, cls: "b" })); return s; },
        text: X((w) => w("{if:Z == 2|He⁺|{if:Z == 3|Li²⁺|Be³⁺}} iyonunun enerji düzeylerinden biri, hidrojen atomunun taban durum enerjisine (−13,6 eV) eşittir. Bu düzeyin kuantum sayısı n kaçtır? ", "One of the energy levels of the {if:Z == 2|He⁺|{if:Z == 3|Li²⁺|Be³⁺}} ion equals the ground-state energy of hydrogen (−13.6 eV). What is the quantum number n of this level? ", "Eines der Energieniveaus des {if:Z == 2|He⁺|{if:Z == 3|Li²⁺|Be³⁺}}-Ions ist gleich der Grundzustandsenergie von Wasserstoff (−13,6 eV). Welche Quantenzahl n hat dieses Niveau? ") + hnot(w)),
      },
    ],
  });

  // ---------- zor: geçiş enerjisi → foton dalga boyu ----------
  const SH3 = X((w) => [
    w("Foton enerjisi iki düzeyin farkıdır: E = 13,6·Z²·(1/{a}² − 1/{b}²) = 13,6 · {=Z*Z} · {=1/(a*a)-1/(b*b):4} = {=13.6*Z*Z*(1/(a*a)-1/(b*b)):2} eV.", "The photon energy is the difference of the two levels: E = 13.6·Z²·(1/{a}² − 1/{b}²) = 13.6 · {=Z*Z} · {=1/(a*a)-1/(b*b):4} = {=13.6*Z*Z*(1/(a*a)-1/(b*b)):2} eV.", "Die Photonenenergie ist die Differenz der beiden Niveaus: E = 13,6·Z²·(1/{a}² − 1/{b}²) = 13,6 · {=Z*Z} · {=1/(a*a)-1/(b*b):4} = {=13.6*Z*Z*(1/(a*a)-1/(b*b)):2} eV."),
    w("λ = hc / E = 1240 / {=13.6*Z*Z*(1/(a*a)-1/(b*b)):2} ≈ {L:1} nm.", "λ = hc / E = 1240 / {=13.6*Z*Z*(1/(a*a)-1/(b*b)):2} ≈ {L:1} nm.", "λ = hc / E = 1240 / {=13.6*Z*Z*(1/(a*a)-1/(b*b)):2} ≈ {L:1} nm.")]);
  const VH3 = (Zs, ab) => ({ Z: { values: Zs }, i: { values: ab.map((_, j) => j) }, a: "pick(i + 1, " + ab.map((p) => p[0]).join(", ") + ")", b: "pick(i + 1, " + ab.map((p) => p[1]).join(", ") + ")", L: "round(12400 / (13.6 * Z * Z * (1 / (a * a) - 1 / (b * b)))) / 10" });
  const DH3 = ["L * Z", "L * Z * Z", "1240 / (13.6 * Z * Z / (a * a))"];
  const WH3 = dist(["L", ...DH3], 1);
  const gecFig = (et) => (v, f) => dzFig(f, v.Z, [1, 2, 3, 4].filter((n) => n <= Math.max(v.b, 3)), [[v.b - 1, v.a - 1, "λ = ?"]], et || IYON[v.Z]);
  QB.add({
    id: "fiz12-atom-hidrojenimsi-dalgaboyu-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-hidrojenimsi", unit: "nm", decimals: 1,
    scenarios: [
      { // k1 He⁺ morötesi çizgisi
        vars: VH3([2], [[1, 2], [1, 3], [2, 3]]), where: WH3, answer: "L", distractors: DH3, steps: SH3, figure: gecFig(),
        text: X((w) => w("Bir gezegenimsi bulutsunun tayfında He⁺ iyonunun n = {b} → n = {a} geçişine ait bir çizgi inceleniyor. Bu geçişte yayılan fotonun dalga boyu kaç nm'dir? ", "In the spectrum of a planetary nebula, a line belonging to the n = {b} → n = {a} transition of the He⁺ ion is studied. What is the wavelength of the photon emitted in this transition, in nm? ", "Im Spektrum eines planetarischen Nebels wird eine Linie des Übergangs n = {b} → n = {a} im He⁺-Ion untersucht. Welche Wellenlänge hat das bei diesem Übergang ausgesandte Photon, in nm? ") + hnot(w)),
      },
      { // k2 Li²⁺ geçişi
        vars: VH3([3], [[1, 2], [2, 3], [2, 4]]), where: WH3, answer: "L", distractors: DH3, steps: SH3, figure: gecFig(),
        text: X((w) => w("Bir lazer plazmasında oluşan Li²⁺ iyonlarının elektronları n = {b} düzeyinden n = {a} düzeyine geçerken ışıma yapıyor. Yayılan fotonların dalga boyu kaç nm'dir? ", "Li²⁺ ions formed in a laser plasma emit light as their electrons fall from level n = {b} to n = {a}. What is the wavelength of the emitted photons, in nm? ", "In einem Laserplasma entstandene Li²⁺-Ionen strahlen, wenn ihre Elektronen vom Niveau n = {b} in das Niveau n = {a} übergehen. Welche Wellenlänge haben die ausgesandten Photonen, in nm? ") + hnot(w)),
      },
      { // k3 Be³⁺, tablo
        vars: VH3([4], [[2, 3], [2, 4], [3, 4]]), where: WH3, answer: "L", distractors: DH3, steps: SH3,
        figure: (v, f) => { const s = f.svg(340, 150); s.add(f.table(40, 20, [120, 70, 70], 30, [[FC(f, "iyon", "ion", "Ion"), FC(f, "ilk", "initial", "Anfang"), FC(f, "son", "final", "Ende")], ["Be³⁺ (Z = 4)", "n = " + v.b, "n = " + v.a]]), H(f, 40, 112, FC(f, "yayılan foton: λ = ?", "emitted photon: λ = ?", "ausgesandtes Photon: λ = ?"), { a: "start", size: 12 })); return s; },
        text: X((w) => w("Füzyon deneylerinde plazmanın sıcaklığını izlemek için Be³⁺ iyonlarının yaydığı ışık kullanılıyor. Tabloda verilen geçişte (n = {b} → n = {a}) yayılan fotonun dalga boyu kaç nm'dir? ", "In fusion experiments the light emitted by Be³⁺ ions is used to monitor the plasma temperature. What is the wavelength, in nm, of the photon emitted in the transition given in the table (n = {b} → n = {a})? ", "In Fusionsexperimenten dient das von Be³⁺-Ionen ausgesandte Licht zur Überwachung der Plasmatemperatur. Welche Wellenlänge hat das Photon des in der Tabelle angegebenen Übergangs (n = {b} → n = {a}), in nm? ") + hnot(w)),
      },
      { // k4 soğurma (yukarı geçiş)
        vars: VH3([2, 3], [[1, 2], [1, 4]]), where: WH3, answer: "L", distractors: DH3, steps: SH3,
        figure: (v, f) => dzFig(f, v.Z, [1, 2, 3, 4], [[v.a - 1, v.b - 1, "λ = ?"]], IYON[v.Z]),
        text: X((w) => w("Taban durumdaki {if:Z == 2|He⁺|Li²⁺} iyonlarından oluşan bir gaz, üzerine gönderilen ışığın bir kısmını soğurarak elektronlarını n = {b} düzeyine çıkarıyor. Soğurulan fotonların dalga boyu kaç nm'dir? ", "A gas of ground-state {if:Z == 2|He⁺|Li²⁺} ions absorbs part of the light shone on it, raising its electrons to level n = {b}. What is the wavelength of the absorbed photons, in nm? ", "Ein Gas aus {if:Z == 2|He⁺|Li²⁺}-Ionen im Grundzustand absorbiert einen Teil des eingestrahlten Lichts und hebt seine Elektronen in das Niveau n = {b}. Welche Wellenlänge haben die absorbierten Photonen, in nm? ") + hnot(w)),
      },
      { // k5 hidrojen çizgisinden ölçekleme (model değişir)
        vars: { Z: { values: [2, 3] }, LH: { values: [656, 486] }, L: "round(10 * LH / (Z * Z)) / 10", a: "2", b: "if(LH == 656, 3, 4)" }, where: dist(["L", "LH / Z", "LH * Z * Z", "LH"], 1), answer: "L", distractors: ["LH / Z", "LH * Z * Z", "LH"],
        steps: X((w) => [w("Aynı iki düzey arasındaki geçişte enerji Z² ile orantılıdır: E<sub>iyon</sub> = Z²·E<sub>H</sub>. Dalga boyu enerjiyle ters orantılıdır: λ<sub>iyon</sub> = λ<sub>H</sub> / Z².", "For a transition between the same two levels the energy is proportional to Z²: E<sub>ion</sub> = Z²·E<sub>H</sub>. Wavelength is inversely proportional to energy: λ<sub>ion</sub> = λ<sub>H</sub> / Z².", "Beim Übergang zwischen denselben Niveaus ist die Energie proportional zu Z²: E<sub>Ion</sub> = Z²·E<sub>H</sub>. Die Wellenlänge ist umgekehrt proportional zur Energie: λ<sub>Ion</sub> = λ<sub>H</sub> / Z²."),
          w("λ = {LH} / {=Z*Z} = {L:1} nm.", "λ = {LH} / {=Z*Z} = {L:1} nm.", "λ = {LH} / {=Z*Z} = {L:1} nm.")]),
        figure: (v, f) => { const s = f.svg(340, 150); s.add(f.table(20, 20, [110, 110, 90], 30, [["", FC(f, "geçiş", "transition", "Übergang"), "λ (nm)"], ["H (Z = 1)", "n = " + v.b + " → 2", f.n(v.LH)], [IYON[v.Z] + " (Z = " + v.Z + ")", "n = " + v.b + " → 2", "?"]])); return s; },
        text: X((w) => w("Hidrojen atomunda n = {b} → n = 2 geçişinde yayılan ışığın dalga boyu {LH} nm'dir. {if:Z == 2|He⁺|Li²⁺} iyonunda aynı iki düzey arasındaki geçişte yayılan ışığın dalga boyu kaç nm'dir? ", "In the hydrogen atom the light emitted in the n = {b} → n = 2 transition has a wavelength of {LH} nm. What is the wavelength, in nm, of the light emitted by the {if:Z == 2|He⁺|Li²⁺} ion in a transition between the same two levels? ", "Im Wasserstoffatom hat das beim Übergang n = {b} → n = 2 ausgesandte Licht die Wellenlänge {LH} nm. Welche Wellenlänge in nm hat das Licht, das das {if:Z == 2|He⁺|Li²⁺}-Ion beim Übergang zwischen denselben beiden Niveaus aussendet? ") + hnot(w)),
      },
    ],
  });

  // ---------- açık uçlu ----------
  QB.add({
    id: "fiz12-atom-hidrojenimsi-iyon-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-hidrojenimsi", outcome: "FİZ.12.4.7", type: "yazili",
    vars: { Z: { values: [2] }, E1: "13.6 * Z * Z", E2: "10.2 * Z * Z", L: "round(12400 / (10.2 * Z * Z)) / 10" },
    parts: [
      P("eV", "E1", 1, ["Taban durumdaki iyonun iyonlaşma enerjisi kaç eV'tur?", "What is the ionisation energy of the ion in the ground state, in eV?", "Wie groß ist die Ionisierungsenergie des Ions im Grundzustand, in eV?"],
        ["E<sub>iy</sub> = 13,6·Z² = 13,6 · {=Z*Z} = {E1:1} eV.", "E<sub>ion</sub> = 13.6·Z² = 13.6 · {=Z*Z} = {E1:1} eV.", "E<sub>Ion</sub> = 13,6·Z² = 13,6 · {=Z*Z} = {E1:1} eV."]),
      P("nm", "L", 1, ["Elektron n = 2'den n = 1'e geçerken yayılan fotonun dalga boyu kaç nm'dir?", "What is the wavelength of the photon emitted when the electron drops from n = 2 to n = 1, in nm?", "Welche Wellenlänge hat das Photon, das beim Übergang des Elektrons von n = 2 nach n = 1 ausgesandt wird, in nm?"],
        ["E = 13,6·Z²·(1 − 1/4) = {E2:1} eV; λ = 1240 / {E2:1} ≈ {L:1} nm.", "E = 13.6·Z²·(1 − 1/4) = {E2:1} eV; λ = 1240 / {E2:1} ≈ {L:1} nm.", "E = 13,6·Z²·(1 − 1/4) = {E2:1} eV; λ = 1240 / {E2:1} ≈ {L:1} nm."]),
      SEL(["Atom numarası daha büyük tek elektronlu bir iyonda aynı geçişin dalga boyu nasıl olur?", "For a one-electron ion with a larger atomic number, how does the wavelength of the same transition change?", "Wie ändert sich die Wellenlänge desselben Übergangs bei einem Ein-Elektronen-Ion mit größerer Ordnungszahl?"],
        "L", "1240 / (10.2 * (Z + 1) * (Z + 1))",
        ["Geçiş enerjisi Z² ile artar; λ = hc/E olduğundan dalga boyu azalır.", "The transition energy grows with Z²; since λ = hc/E, the wavelength decreases.", "Die Übergangsenergie wächst mit Z²; wegen λ = hc/E nimmt die Wellenlänge ab."]),
    ],
    scenarios: [
      { figure: (v, f) => iyonFig(f, v.Z, 1, ["He⁺ (Z = 2)", "n = 1"]).add(gunes(f, 280, 150)), text: X((w) => w("Güneş'in kromosferinde bulunan He⁺ iyonlarının tek bir elektronu vardır ve elektron taban durumdadır. ", "He⁺ ions in the Sun's chromosphere have a single electron, which is in the ground state. ", "He⁺-Ionen in der Chromosphäre der Sonne besitzen ein einziges Elektron im Grundzustand. ") + hnot(w)) },
      { vars: { Z: { values: [3] }, E1: "13.6 * Z * Z", E2: "10.2 * Z * Z", L: "round(12400 / (10.2 * Z * Z)) / 10" }, figure: (v, f) => iyonFig(f, v.Z, 1, ["Li²⁺ (Z = 3)", "n = 1"]).add(hizlandirici(f, 266, 150)), text: X((w) => w("Bir hızlandırıcı deneyinde lityum atomları iki elektronunu kaybederek Li²⁺ iyonuna dönüşüyor; kalan elektron taban durumda. ", "In an accelerator experiment lithium atoms lose two electrons and become Li²⁺ ions; the remaining electron is in the ground state. ", "In einem Beschleunigerexperiment verlieren Lithiumatome zwei Elektronen und werden zu Li²⁺-Ionen; das verbleibende Elektron ist im Grundzustand. ") + hnot(w)) },
      { vars: { Z: { values: [4] }, E1: "13.6 * Z * Z", E2: "10.2 * Z * Z", L: "round(12400 / (10.2 * Z * Z)) / 10" }, figure: (v, f) => iyonFig(f, v.Z, 1, ["Be³⁺ (Z = 4)", "n = 1"]).add(tokamak(f, 266, 146)), text: X((w) => w("Bir tokamak reaktörünün plazmasına karışan berilyum, Be³⁺ iyonları hâlinde bulunuyor; iyonların elektronları taban durumda. ", "Beryllium that has entered the plasma of a tokamak reactor is present as Be³⁺ ions, whose electrons are in the ground state. ", "In das Plasma eines Tokamaks gelangtes Beryllium liegt als Be³⁺-Ionen vor, deren Elektronen sich im Grundzustand befinden. ") + hnot(w)) },
      { vars: { Z: { values: [2] }, E1: "13.6 * Z * Z", E2: "10.2 * Z * Z", L: "round(12400 / (10.2 * Z * Z)) / 10" }, figure: (v, f) => dzFig(f, 2, [1, 2, 3], [[1, 0, ""]], "He⁺"), text: X((w) => w("Bir öğrenci, şekildeki enerji düzeyi diyagramını kullanarak He⁺ iyonunun yaydığı morötesi ışınları inceliyor. ", "A student uses the energy-level diagram in the figure to study the ultraviolet light emitted by the He⁺ ion. ", "Eine Schülerin untersucht mit dem abgebildeten Energieniveauschema das ultraviolette Licht des He⁺-Ions. ") + hnot(w)) },
      { vars: { Z: { values: [5] }, E1: "13.6 * Z * Z", E2: "10.2 * Z * Z", L: "round(12400 / (10.2 * Z * Z)) / 10" }, figure: (v, f) => iyonFig(f, v.Z, 1, ["B⁴⁺ (Z = 5)", "n = 1"]).add(yildiz(f, 280, 150, 30)), text: X((w) => w("Sıcak bir yıldızın tacında bor atomları dört elektronunu kaybederek B⁴⁺ iyonuna dönüşmüştür; kalan elektron taban durumdadır. ", "In the corona of a hot star, boron atoms have lost four electrons and become B⁴⁺ ions; the remaining electron is in the ground state. ", "In der Korona eines heißen Sterns haben Boratome vier Elektronen verloren und sind zu B⁴⁺-Ionen geworden; das verbleibende Elektron ist im Grundzustand. ") + hnot(w)) },
    ],
  });
  // =====================================================================================
  // Aile "a12-cekirdek": çekirdek yarıçapı R = R₀·A^(1/3), R₀ = 1,2 fm; dokunan çekirdeklerin elektriksel potansiyel enerjisi
  // =====================================================================================
  const RNOT = ["(R = R<sub>0</sub>·A<sup>1/3</sup>, R<sub>0</sub> = 1,2 fm; 1 fm = 10⁻¹⁵ m.)", "(R = R<sub>0</sub>·A<sup>1/3</sup>, R<sub>0</sub> = 1.2 fm; 1 fm = 10⁻¹⁵ m.)", "(R = R<sub>0</sub>·A<sup>1/3</sup>, R<sub>0</sub> = 1,2 fm; 1 fm = 10⁻¹⁵ m.)"];
  const rnot = (w) => w(...RNOT);
  const KNOT = ["(R = R<sub>0</sub>·A<sup>1/3</sup>, R<sub>0</sub> = 1,2 fm; k·e² = 1,44 MeV·fm.)", "(R = R<sub>0</sub>·A<sup>1/3</sup>, R<sub>0</sub> = 1.2 fm; k·e² = 1.44 MeV·fm.)", "(R = R<sub>0</sub>·A<sup>1/3</sup>, R<sub>0</sub> = 1,2 fm; k·e² = 1,44 MeV·fm.)"];
  const knot = (w) => w(...KNOT);
  // Çekirdek: ölçekli daire (1 fm = px piksel), içinde nükleonlar; Rlab: yarıçap etiketi (boşsa çizilmez)
  const cekirdek = (f, cx, cy, Rfm, px, Rlab, ad, ust) => {
    const R = Rfm * px, r = Math.max(3.2, Math.min(6, R / 6)), dy = r * Math.sqrt(3); let g = "", k = 0;
    for (let j = -Math.floor(R / dy); j <= Math.floor(R / dy); j++) {
      const y = j * dy, x0 = (Math.abs(j) % 2) * r;
      for (let x = -Math.floor(R / (2 * r)) * 2 * r + x0 - 2 * r; x <= R; x += 2 * r) if (x * x + y * y <= (R - r * 0.9) * (R - r * 0.9)) g += f.circle(cx + x, cy + y, r * 0.95, (k++ * 7) % 3 ? "obj" : "thead");
    }
    g = f.circle(cx, cy, R, "ghost") + g;
    if (Rlab) g += f.line(cx, cy, cx + R, cy, "acc") + f.dot(cx, cy, 2) + H(f, cx + R + 6, cy, Rlab, { size: 11, a: "start" });
    if (ad) g += H(f, cx, ust ? cy - R - 13 : cy + R + 14, ad, { size: 12, cls: "b" });
    return g;
  };
  const ckFig = (f, Rfm, Rlab, ad, ek) => { const s = f.svg(340, 200); s.add(cekirdek(f, 110, 108, Rfm, 9, Rlab, ad, true)); if (ek) s.add(ek); return s; };
  const kutu = (f, x, y, sat) => f.rect(x, y, 122, 14 + 20 * sat.length, "obj", 6) + sat.map((t, i) => f.text(x + 8, y + 17 + 20 * i, t, { a: "start", size: 11 })).join("");
  const SC1 = X((w) => [
    w("Çekirdeğin yarıçapı kütle numarasının küp köküyle orantılıdır: R = R<sub>0</sub>·A<sup>1/3</sup>.", "The nuclear radius is proportional to the cube root of the mass number: R = R<sub>0</sub>·A<sup>1/3</sup>.", "Der Kernradius ist proportional zur dritten Wurzel der Massenzahl: R = R<sub>0</sub>·A<sup>1/3</sup>."),
    w("A = {A}: A<sup>1/3</sup> = {=round(A^(1/3))} ⇒ R = 1,2 · {=round(A^(1/3))} = {R:1} fm.", "A = {A}: A<sup>1/3</sup> = {=round(A^(1/3))} ⇒ R = 1.2 · {=round(A^(1/3))} = {R:1} fm.", "A = {A}: A<sup>1/3</sup> = {=round(A^(1/3))} ⇒ R = 1,2 · {=round(A^(1/3))} = {R:1} fm.")]);
  const VC = (As) => ({ A: { values: As }, R: "1.2 * round(A^(1/3))" });
  const DC1 = ["1.2 * A / 3", "1.2 * round(A^(1/3)) * 2", "round(A^(1/3))"];
  const WC1 = [isInt("R", 1), ...dist(["R", ...DC1], 1)];
  QB.add({
    id: "fiz12-atom-cekirdek-yaricap-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-cekirdek", unit: "fm", decimals: 1,
    scenarios: [
      { // k1 alüminyum kutu
        vars: VC([27]), where: WC1, answer: "R", distractors: DC1, steps: SC1,
        figure: (v, f) => ckFig(f, v.R, "R = ?", "²⁷Al", kutu(f, 214, 8, [FC(f, "içecek kutusu", "drink can", "Getränkedose"), "A = " + v.A])),
        text: X((w) => w("İçecek kutularının yapıldığı alüminyumun çekirdekleri için kütle numarası A = {A} olarak verilir. Bir ²⁷Al çekirdeğinin yarıçapı yaklaşık kaç fm'dir? ", "The aluminium that drink cans are made of has nuclei of mass number A = {A}. What is the approximate radius of a ²⁷Al nucleus, in fm? ", "Das Aluminium von Getränkedosen hat Kerne mit der Massenzahl A = {A}. Wie groß ist der Radius eines ²⁷Al-Kerns ungefähr, in fm? ") + rnot(w)),
      },
      { // k2 galvanizli çinko
        vars: VC([64]), where: WC1, answer: "R", distractors: DC1, steps: SC1,
        figure: (v, f) => ckFig(f, v.R, "R = ?", "⁶⁴Zn", kutu(f, 214, 8, [FC(f, "galvaniz kaplama", "galvanised coating", "Verzinkung"), "A = " + v.A])),
        text: X((w) => w("Çeliği paslanmaya karşı koruyan galvaniz kaplamadaki çinkonun en bol izotopu ⁶⁴Zn'dir. Bu çekirdeğin yarıçapı yaklaşık kaç fm'dir? ", "The most abundant isotope of the zinc in a galvanised coating that protects steel from rust is ⁶⁴Zn. What is the approximate radius of this nucleus, in fm? ", "Das häufigste Isotop des Zinks in einer Verzinkung, die Stahl vor Rost schützt, ist ⁶⁴Zn. Wie groß ist der Radius dieses Kerns ungefähr, in fm? ") + rnot(w)),
      },
      { // k3 güneş paneli tellür
        vars: VC([125]), where: WC1, answer: "R", distractors: DC1, steps: SC1,
        figure: (v, f) => ckFig(f, v.R, "R = ?", "¹²⁵Te", kutu(f, 214, 8, [FC(f, "güneş paneli", "solar panel", "Solarmodul"), "A = " + v.A])),
        text: X((w) => w("İnce film güneş panellerinde kullanılan kadmiyum tellürdeki tellürün izotoplarından biri ¹²⁵Te'dir. Bu çekirdeğin yarıçapı yaklaşık kaç fm'dir? ", "One of the isotopes of the tellurium in the cadmium telluride used in thin-film solar panels is ¹²⁵Te. What is the approximate radius of this nucleus, in fm? ", "Eines der Isotope des Tellurs im Cadmiumtellurid von Dünnschicht-Solarmodulen ist ¹²⁵Te. Wie groß ist der Radius dieses Kerns ungefähr, in fm? ") + rnot(w)),
      },
      { // k4 radon bozunma zincirinde polonyum
        vars: VC([216]), where: WC1, answer: "R", distractors: DC1, steps: SC1,
        figure: (v, f) => { const s = ckFig(f, v.R, "R = ?", "²¹⁶Po"); s.add(f.circle(290, 60, 7, "thead"), f.circle(290, 60, 7, "ln"), f.arrow(250, 80, 280, 64, "ln", 6), H(f, 296, 84, "α", { size: 12 })); return s; },
        text: X((w) => w("Toryum bozunma zincirinde oluşan ²¹⁶Po çekirdeği kısa sürede alfa parçacığı yayarak bozunur. Bozunmadan önce ²¹⁶Po çekirdeğinin yarıçapı yaklaşık kaç fm'dir? ", "The ²¹⁶Po nucleus formed in the thorium decay chain soon decays by emitting an alpha particle. What is the approximate radius of the ²¹⁶Po nucleus before it decays, in fm? ", "Der in der Thorium-Zerfallsreihe entstehende ²¹⁶Po-Kern zerfällt bald unter Aussendung eines Alphateilchens. Wie groß ist der Radius des ²¹⁶Po-Kerns vor dem Zerfall ungefähr, in fm? ") + rnot(w)),
      },
      { // k5 çap (model değişir: 2R)
        vars: { A: { values: [8, 27, 64] }, R: "2.4 * round(A^(1/3))" }, where: [isInt("R", 1), ...dist(["R", "1.2 * round(A^(1/3))", "2.4 * A / 3", "round(A^(1/3))"], 1)], answer: "R", distractors: ["1.2 * round(A^(1/3))", "2.4 * A / 3", "round(A^(1/3))"],
        steps: X((w) => [w(...SC1.tr ? [SC1.tr[0], SC1.en[0], SC1.de[0]] : []), w("A = {A}: R = 1,2 · {=round(A^(1/3))} = {=1.2*round(A^(1/3)):1} fm; çap d = 2R = {R:1} fm.", "A = {A}: R = 1.2 · {=round(A^(1/3))} = {=1.2*round(A^(1/3)):1} fm; diameter d = 2R = {R:1} fm.", "A = {A}: R = 1,2 · {=round(A^(1/3))} = {=1.2*round(A^(1/3)):1} fm; Durchmesser d = 2R = {R:1} fm.")]),
        figure: (v, f) => { const s = f.svg(340, 200), Rf = v.R / 2, R = Rf * 9; s.add(cekirdek(f, 140, 108, Rf, 9, "", "A = " + v.A, true), f.dimH(140 - R, 140 + R, 108 + R + 16, "d = ?")); return s; },
        text: X((w) => w("Bir nükleer fizik dersinde öğrenciler, kütle numarası A = {A} olan bir çekirdeği küre biçiminde modelliyor. Bu çekirdeğin çapı yaklaşık kaç fm'dir? ", "In a nuclear physics lesson, students model a nucleus of mass number A = {A} as a sphere. What is the approximate diameter of this nucleus, in fm? ", "Im Kernphysikunterricht modellieren Schüler einen Kern mit der Massenzahl A = {A} als Kugel. Wie groß ist der Durchmesser dieses Kerns ungefähr, in fm? ") + rnot(w)),
      },
    ],
  });

  // ---------- orta: R → A ----------
  const SC2 = X((w) => [
    w("R = R<sub>0</sub>·A<sup>1/3</sup> ⇒ A<sup>1/3</sup> = R / R<sub>0</sub> = {R:1} / 1,2 = {=round(R/1.2)}.", "R = R<sub>0</sub>·A<sup>1/3</sup> ⇒ A<sup>1/3</sup> = R / R<sub>0</sub> = {R:1} / 1.2 = {=round(R/1.2)}.", "R = R<sub>0</sub>·A<sup>1/3</sup> ⇒ A<sup>1/3</sup> = R / R<sub>0</sub> = {R:1} / 1,2 = {=round(R/1.2)}."),
    w("A = {=round(R/1.2)}³ = {A}.", "A = {=round(R/1.2)}³ = {A}.", "A = {=round(R/1.2)}³ = {A}.")]);
  const DC2 = ["round(R / 1.2) * 3", "round(R / 1.2) ^ 2", "round(R / 1.2)"];
  const WC2 = dist(["A", ...DC2]);
  const VC2 = (ks) => ({ q: { values: ks }, A: "q ^ 3", R: "1.2 * q" });
  QB.add({
    id: "fiz12-atom-cekirdek-kutle-no-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-cekirdek", unit: "", decimals: 0,
    scenarios: [
      { // k1 elektron saçılması deneyi
        vars: VC2([3, 4, 5]), where: WC2, answer: "A", distractors: DC2, steps: SC2,
        figure: (v, f) => { const s = ckFig(f, v.R, "R = " + f.n(v.R) + " fm", "A = ?"); for (const dy of [-30, 0, 30]) s.add(f.arrow(250, 96 + dy, 160 + Math.abs(dy) * 0.4, 96 + dy * 0.6, "ln", 6)); s.add(H(f, 296, 60, "e⁻", { size: 12 })); return s; },
        text: X((w) => w("Bir hızlandırıcıda yüksek enerjili elektronlar ince bir metal levhaya gönderiliyor; saçılma ölçümlerinden levhadaki çekirdeklerin yarıçapı {R:1} fm bulunuyor. Bu çekirdeklerin kütle numarası (A) kaçtır? ", "In an accelerator, high-energy electrons are fired at a thin metal foil; scattering measurements give a radius of {R:1} fm for the nuclei of the foil. What is the mass number (A) of these nuclei? ", "In einem Beschleuniger werden hochenergetische Elektronen auf eine dünne Metallfolie geschossen; aus Streumessungen ergibt sich für die Kerne der Folie ein Radius von {R:1} fm. Welche Massenzahl (A) haben diese Kerne? ") + rnot(w)),
      },
      { // k2 nötron yıldızı benzetmesi yok: müon atomu
        vars: VC2([2, 3, 4]), where: WC2, answer: "A", distractors: DC2, steps: SC2,
        figure: (v, f) => ckFig(f, v.R, "R = " + f.n(v.R) + " fm", "A = ?", kutu(f, 214, 8, [FC(f, "müonik atom", "muonic atom", "myonisches Atom"), FC(f, "ölçüm: R", "measured: R", "gemessen: R")])),
        text: X((w) => w("Müonik atomlarda yörüngedeki müon çekirdeğe çok yaklaştığından çekirdek yarıçapı hassas ölçülebilir. Bir deneyde bir çekirdeğin yarıçapı {R:1} fm ölçülüyor. Çekirdeğin kütle numarası (A) kaçtır? ", "In muonic atoms the orbiting muon comes very close to the nucleus, so the nuclear radius can be measured precisely. In one experiment a nucleus has a measured radius of {R:1} fm. What is its mass number (A)? ", "In myonischen Atomen kommt das umlaufende Myon dem Kern sehr nahe, sodass der Kernradius genau messbar ist. In einem Experiment wird ein Kernradius von {R:1} fm gemessen. Welche Massenzahl (A) hat der Kern? ") + rnot(w)),
      },
      { // k3 iki çekirdek, ölçekli
        vars: VC2([5, 6]), where: WC2, answer: "A", distractors: DC2, steps: SC2,
        figure: (v, f) => { const s = f.svg(340, 200); s.add(cekirdek(f, 50, 110, 3.6, 8, "R = " + f.n(3.6) + " fm", "²⁷Al", true), cekirdek(f, 210, 110, v.R, 8, "R", "X", true), H(f, 330, 190, "R_{X} = " + f.n(v.R) + " fm", { a: "end", size: 12 })); return s; },
        text: X((w) => w("Şekilde ²⁷Al çekirdeği ile bilinmeyen bir X çekirdeği aynı ölçekte çizilmiştir. X çekirdeğinin yarıçapı {R:1} fm'dir. X'in kütle numarası (A) kaçtır? ", "The figure shows a ²⁷Al nucleus and an unknown nucleus X drawn to the same scale. Nucleus X has a radius of {R:1} fm. What is the mass number (A) of X? ", "Die Abbildung zeigt einen ²⁷Al-Kern und einen unbekannten Kern X im gleichen Maßstab. Der Kern X hat den Radius {R:1} fm. Welche Massenzahl (A) hat X? ") + rnot(w)),
      },
      { // k4 çap verilir
        vars: { q: { values: [3, 4, 5, 6] }, A: "q ^ 3", R: "1.2 * q", d: "2 * R" }, where: WC2, answer: "A", distractors: DC2,
        steps: X((w) => [w("Yarıçap çapın yarısıdır: R = d / 2 = {d:1} / 2 = {R:1} fm. A<sup>1/3</sup> = R / 1,2 = {q}.", "The radius is half the diameter: R = d / 2 = {d:1} / 2 = {R:1} fm. A<sup>1/3</sup> = R / 1.2 = {q}.", "Der Radius ist der halbe Durchmesser: R = d / 2 = {d:1} / 2 = {R:1} fm. A<sup>1/3</sup> = R / 1,2 = {q}."), w("A = {q}³ = {A}.", "A = {q}³ = {A}.", "A = {q}³ = {A}.")]),
        figure: (v, f) => { const s = f.svg(340, 200), R = v.R * 8; s.add(cekirdek(f, 150, 100, v.R, 8, "", "A = ?", true), f.dimH(150 - R, 150 + R, 100 + R + 16, "d = " + f.n(v.d) + " fm")); return s; },
        text: X((w) => w("Bir ders kitabında bir çekirdeğin çapı {d:1} fm olarak veriliyor. Bu çekirdeğin kütle numarası (A) kaçtır? ", "A textbook gives the diameter of a nucleus as {d:1} fm. What is the mass number (A) of this nucleus? ", "Ein Lehrbuch gibt den Durchmesser eines Kerns mit {d:1} fm an. Welche Massenzahl (A) hat dieser Kern? ") + rnot(w)),
      },
      { // k5 yarıçap oranı (model değişir)
        vars: { A1: { values: [8, 27] }, m: { values: [2, 3] }, A: "A1 * m ^ 3", R: "1.2 * round(A^(1/3))" }, where: [...dist(["A", "A1 * m", "A1 * m * m", "A1 * m * 3"]), "A <= 216"], answer: "A", distractors: ["A1 * m", "A1 * m * m", "A1 * m * 3"],
        steps: X((w) => [w("R ∝ A<sup>1/3</sup> olduğundan R<sub>X</sub> / R<sub>1</sub> = (A<sub>X</sub> / A<sub>1</sub>)<sup>1/3</sup> = {m}.", "Since R ∝ A<sup>1/3</sup>, R<sub>X</sub> / R<sub>1</sub> = (A<sub>X</sub> / A<sub>1</sub>)<sup>1/3</sup> = {m}.", "Wegen R ∝ A<sup>1/3</sup> gilt R<sub>X</sub> / R<sub>1</sub> = (A<sub>X</sub> / A<sub>1</sub>)<sup>1/3</sup> = {m}."), w("A<sub>X</sub> = A<sub>1</sub> · {m}³ = {A1} · {=m^3} = {A}.", "A<sub>X</sub> = A<sub>1</sub> · {m}³ = {A1} · {=m^3} = {A}.", "A<sub>X</sub> = A<sub>1</sub> · {m}³ = {A1} · {=m^3} = {A}.")]),
        figure: (v, f) => { const s = f.svg(340, 200), r1 = 1.2 * Math.round(Math.cbrt(v.A1)), px = 78 / (r1 * v.m); s.add(cekirdek(f, 50, 110, r1, px, "R", "A = " + v.A1, true), cekirdek(f, 200, 110, r1 * v.m, px, v.m + "R", "A = ?", true)); return s; },
        text: X((w) => w("Bir X çekirdeğinin yarıçapı, kütle numarası {A1} olan bir çekirdeğin yarıçapının {m} katıdır. X çekirdeğinin kütle numarası (A) kaçtır? (R = R<sub>0</sub>·A<sup>1/3</sup>)", "The radius of a nucleus X is {m} times the radius of a nucleus of mass number {A1}. What is the mass number (A) of X? (R = R<sub>0</sub>·A<sup>1/3</sup>)", "Der Radius eines Kerns X ist {m}-mal so groß wie der Radius eines Kerns mit der Massenzahl {A1}. Welche Massenzahl (A) hat X? (R = R<sub>0</sub>·A<sup>1/3</sup>)")),
      },
    ],
  });

  // ---------- zor: dokunan iki çekirdeğin elektriksel potansiyel enerjisi ----------
  const SC3 = X((w) => [
    w("Yarıçaplar: R<sub>1</sub> = 1,2 · {=round(A1^(1/3))} = {=1.2*round(A1^(1/3)):1} fm, R<sub>2</sub> = 1,2 · {=round(A2^(1/3))} = {=1.2*round(A2^(1/3)):1} fm. Yüzeyler değdiğinde merkezler arası uzaklık d = R<sub>1</sub> + R<sub>2</sub> = {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} fm.", "Radii: R<sub>1</sub> = 1.2 · {=round(A1^(1/3))} = {=1.2*round(A1^(1/3)):1} fm, R<sub>2</sub> = 1.2 · {=round(A2^(1/3))} = {=1.2*round(A2^(1/3)):1} fm. When the surfaces touch, the centre distance is d = R<sub>1</sub> + R<sub>2</sub> = {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} fm.", "Radien: R<sub>1</sub> = 1,2 · {=round(A1^(1/3))} = {=1.2*round(A1^(1/3)):1} fm, R<sub>2</sub> = 1,2 · {=round(A2^(1/3))} = {=1.2*round(A2^(1/3)):1} fm. Berühren sich die Oberflächen, ist der Mittelpunktsabstand d = R<sub>1</sub> + R<sub>2</sub> = {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} fm."),
    w("U = k·Z<sub>1</sub>·Z<sub>2</sub>·e² / d = 1,44 · {Z1} · {Z2} / {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} ≈ {U:1} MeV.", "U = k·Z<sub>1</sub>·Z<sub>2</sub>·e² / d = 1.44 · {Z1} · {Z2} / {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} ≈ {U:1} MeV.", "U = k·Z<sub>1</sub>·Z<sub>2</sub>·e² / d = 1,44 · {Z1} · {Z2} / {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} ≈ {U:1} MeV.")]);
  const UF = "round(10 * 1.44 * Z1 * Z2 / (1.2 * (round(A1^(1/3)) + round(A2^(1/3))))) / 10";
  const DC3 = ["round(10 * 1.44 * Z1 * Z2 / (1.2 * round(A1^(1/3)))) / 10", "round(10 * 1.44 * Z1 * Z2 / (2.4 * (round(A1^(1/3)) + round(A2^(1/3))))) / 10", "round(10 * 1.44 * (Z1 + Z2) / (1.2 * (round(A1^(1/3)) + round(A2^(1/3))))) / 10"];
  const WC3 = dist(["U", ...DC3], 1);
  const ikiCk = (f, v, ad1, ad2) => { const s = f.svg(340, 200), r1 = 1.2 * Math.round(Math.cbrt(v.A1)), r2 = 1.2 * Math.round(Math.cbrt(v.A2)), px = 120 / (r1 + r2) > 12 ? 12 : 120 / (r1 + r2) ; const x1 = 170 - (r2 * px + r1 * px) / 2 + r1 * px - r1 * px, c1 = 170 - (r1 + r2) * px / 2 + r1 * px * 0, cx1 = 170 - ((r1 + r2) * px) / 2, cx2 = cx1 + (r1 + r2) * px; s.add(cekirdek(f, cx1, 96, r1, px, "", ad1), cekirdek(f, cx2, 96, r2, px, "", ad2), f.dimH(cx1, cx2, 30, "d", false, true), f.line(cx1, 40, cx1, 96, "thin"), f.line(cx2, 40, cx2, 96, "thin")); return s; };
  const VC3 = (A1, Z1, A2, Z2) => ({ A1: { values: [A1] }, Z1: { values: [Z1] }, A2: { values: [A2] }, Z2: { values: [Z2] }, U: UF });
  QB.add({
    id: "fiz12-atom-cekirdek-engel-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-cekirdek", unit: "MeV", decimals: 1,
    scenarios: [
      { // k1 iki ²⁷Al
        vars: VC3(27, 13, 27, 13), where: WC3, answer: "U", distractors: DC3, steps: SC3, figure: (v, f) => ikiCk(f, v, "²⁷Al", "²⁷Al"),
        text: X((w) => w("Bir ağır iyon hızlandırıcısında iki alüminyum çekirdeği (²⁷Al, Z = 13) birbirine doğru gönderiliyor. Çekirdeklerin yüzeyleri birbirine değdiği anda sistemin elektriksel potansiyel enerjisi kaç MeV'tur? ", "In a heavy-ion accelerator two aluminium nuclei (²⁷Al, Z = 13) are sent towards each other. What is the electric potential energy of the system, in MeV, at the moment their surfaces touch? ", "In einem Schwerionenbeschleuniger werden zwei Aluminiumkerne (²⁷Al, Z = 13) aufeinander zu geschossen. Wie groß ist die elektrische potentielle Energie des Systems in MeV in dem Moment, in dem sich ihre Oberflächen berühren? ") + knot(w)),
      },
      { // k2 iki ⁶⁴Zn
        vars: VC3(64, 30, 64, 30), where: WC3, answer: "U", distractors: DC3, steps: SC3, figure: (v, f) => ikiCk(f, v, "⁶⁴Zn", "⁶⁴Zn"),
        text: X((w) => w("Yeni elementlerin sentezlendiği bir laboratuvarda iki çinko çekirdeğinin (⁶⁴Zn, Z = 30) birleşebilmesi için önce yüzeylerinin birbirine değmesi gerekiyor. Bu anda iki çekirdeğin elektriksel potansiyel enerjisi kaç MeV'tur? ", "In a laboratory that synthesises new elements, two zinc nuclei (⁶⁴Zn, Z = 30) can only fuse once their surfaces touch. What is the electric potential energy of the two nuclei, in MeV, at that moment? ", "In einem Labor zur Synthese neuer Elemente können zwei Zinkkerne (⁶⁴Zn, Z = 30) erst verschmelzen, wenn sich ihre Oberflächen berühren. Wie groß ist in diesem Moment die elektrische potentielle Energie der beiden Kerne in MeV? ") + knot(w)),
      },
      { // k3 Be + Al
        vars: VC3(8, 4, 27, 13), where: WC3, answer: "U", distractors: DC3, steps: SC3, figure: (v, f) => ikiCk(f, v, "⁸Be", "²⁷Al"),
        text: X((w) => w("Bir deneyde berilyum çekirdekleri (⁸Be, Z = 4) alüminyum hedefe (²⁷Al, Z = 13) gönderiliyor. Bir berilyum çekirdeği bir alüminyum çekirdeğine yüzeyleri değecek kadar yaklaştığında elektriksel potansiyel enerji kaç MeV olur? ", "In an experiment beryllium nuclei (⁸Be, Z = 4) are fired at an aluminium target (²⁷Al, Z = 13). What is the electric potential energy, in MeV, when a beryllium nucleus comes close enough to an aluminium nucleus for their surfaces to touch? ", "In einem Experiment werden Berylliumkerne (⁸Be, Z = 4) auf ein Aluminiumtarget (²⁷Al, Z = 13) geschossen. Wie groß ist die elektrische potentielle Energie in MeV, wenn sich ein Berylliumkern einem Aluminiumkern so weit nähert, dass sich die Oberflächen berühren? ") + knot(w)),
      },
      { // k4 Be + Te, tablo
        vars: VC3(8, 4, 125, 52), where: WC3, answer: "U", distractors: DC3, steps: SC3,
        figure: (v, f) => { return ikiCk(f, v, "⁸Be", "¹²⁵Te"); },
        text: X((w) => w("Bir tellür hedef (¹²⁵Te, Z = 52) berilyum çekirdekleriyle (⁸Be, Z = 4) bombardıman ediliyor. Yüzeyleri değen bir berilyum ve bir tellür çekirdeğinin elektriksel potansiyel enerjisi kaç MeV'tur? ", "A tellurium target (¹²⁵Te, Z = 52) is bombarded with beryllium nuclei (⁸Be, Z = 4). What is the electric potential energy, in MeV, of a beryllium and a tellurium nucleus whose surfaces touch? ", "Ein Tellurtarget (¹²⁵Te, Z = 52) wird mit Berylliumkernen (⁸Be, Z = 4) beschossen. Wie groß ist die elektrische potentielle Energie in MeV eines Beryllium- und eines Tellurkerns, deren Oberflächen sich berühren? ") + knot(w)),
      },
      { // k5 fisyon parçaları (iki ¹²⁵ çekirdeğe benzer)
        vars: VC3(125, 50, 125, 50), where: WC3, answer: "U", distractors: DC3, steps: SC3,
        figure: (v, f) => { const s = ikiCk(f, v, "A = 125", "A = 125"); s.add(f.arrow(40, 170, 10, 170, "ln", 6), f.arrow(300, 170, 330, 170, "ln", 6)); return s; },
        text: X((w) => w("Bir ağır çekirdek fisyonla, her biri A = 125 ve Z = 50 olan iki eşit parçaya bölünüyor. Bölünmenin hemen ardından yüzeyleri birbirine değen iki parçanın elektriksel potansiyel enerjisi kaç MeV'tur? ", "A heavy nucleus splits by fission into two equal fragments, each with A = 125 and Z = 50. Just after the split, what is the electric potential energy, in MeV, of the two fragments whose surfaces are touching? ", "Ein schwerer Kern spaltet sich in zwei gleiche Bruchstücke mit je A = 125 und Z = 50. Wie groß ist direkt nach der Spaltung die elektrische potentielle Energie der beiden sich berührenden Bruchstücke in MeV? ") + knot(w)),
      },
    ],
  });

  // ---------- açık uçlu ----------
  QB.add({
    id: "fiz12-atom-cekirdek-boyut-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-cekirdek", outcome: "FİZ.12.4.7", type: "yazili",
    vars: { A1: { values: [27] }, Z1: { values: [13] }, A2: { values: [27] }, Z2: { values: [13] }, R: "1.2 * round(A1^(1/3))", U: UF },
    parts: [
      P("fm", "R", 1, ["Bir çekirdeğin yarıçapı kaç fm'dir?", "What is the radius of one nucleus, in fm?", "Wie groß ist der Radius eines Kerns in fm?"],
        ["R = 1,2 · {A1}<sup>1/3</sup> = 1,2 · {=round(A1^(1/3))} = {R:1} fm.", "R = 1.2 · {A1}<sup>1/3</sup> = 1.2 · {=round(A1^(1/3))} = {R:1} fm.", "R = 1,2 · {A1}<sup>1/3</sup> = 1,2 · {=round(A1^(1/3))} = {R:1} fm."]),
      P("MeV", "U", 1, ["Yüzeyleri değen iki çekirdeğin elektriksel potansiyel enerjisi kaç MeV'tur?", "What is the electric potential energy of the two nuclei when their surfaces touch, in MeV?", "Wie groß ist die elektrische potentielle Energie der beiden Kerne, wenn sich ihre Oberflächen berühren, in MeV?"],
        ["d = R<sub>1</sub> + R<sub>2</sub> = {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} fm; U = 1,44 · {Z1} · {Z2} / {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} ≈ {U:1} MeV.", "d = R<sub>1</sub> + R<sub>2</sub> = {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} fm; U = 1.44 · {Z1} · {Z2} / {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} ≈ {U:1} MeV.", "d = R<sub>1</sub> + R<sub>2</sub> = {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} fm; U = 1,44 · {Z1} · {Z2} / {=1.2*(round(A1^(1/3))+round(A2^(1/3))):1} ≈ {U:1} MeV."]),
      SEL(["Kütle numarası daha büyük çekirdeklerde çekirdeğin ortalama yoğunluğu (birim hacimdeki nükleon sayısı) nasıl değişir?", "For nuclei with a larger mass number, how does the average nuclear density (nucleons per unit volume) change?", "Wie ändert sich bei Kernen mit größerer Massenzahl die mittlere Kerndichte (Nukleonen pro Volumen)?"],
        "A1 / (1.2 * round(A1^(1/3))) ^ 3", "(8 * A1) / (2.4 * round(A1^(1/3))) ^ 3",
        ["Hacim R³ ∝ A olduğundan nükleon sayısı / hacim oranı A'dan bağımsızdır: yoğunluk değişmez.", "Since the volume R³ ∝ A, nucleons per volume do not depend on A: the density stays the same.", "Da das Volumen R³ ∝ A ist, hängt die Nukleonenzahl pro Volumen nicht von A ab: Die Dichte bleibt gleich."]),
    ],
    scenarios: [
      { figure: (v, f) => ikiCk(f, v, "²⁷Al", "²⁷Al"), text: X((w) => w("Bir ağır iyon deneyinde alüminyum çekirdekleri (A = 27, Z = 13) birbirine çarptırılıyor. ", "In a heavy-ion experiment aluminium nuclei (A = 27, Z = 13) are made to collide. ", "In einem Schwerionenexperiment werden Aluminiumkerne (A = 27, Z = 13) zur Kollision gebracht. ") + knot(w)) },
      { vars: { A1: { values: [64] }, Z1: { values: [30] }, A2: { values: [64] }, Z2: { values: [30] }, R: "1.2 * round(A1^(1/3))", U: UF }, figure: (v, f) => ikiCk(f, v, "⁶⁴Zn", "⁶⁴Zn"), text: X((w) => w("Süper ağır element araştırmasında iki çinko çekirdeği (A = 64, Z = 30) çarpıştırılıyor. ", "In super-heavy element research two zinc nuclei (A = 64, Z = 30) are collided. ", "In der Forschung zu superschweren Elementen werden zwei Zinkkerne (A = 64, Z = 30) zur Kollision gebracht. ") + knot(w)) },
      { vars: { A1: { values: [8] }, Z1: { values: [4] }, A2: { values: [27] }, Z2: { values: [13] }, R: "1.2 * round(A1^(1/3))", U: UF }, figure: (v, f) => ikiCk(f, v, "⁸Be", "²⁷Al"), text: X((w) => w("Bir hızlandırıcıda berilyum çekirdekleri (A = 8, Z = 4) alüminyum çekirdeklerine (A = 27, Z = 13) gönderiliyor; soruların a bölümü berilyum çekirdeği içindir. ", "In an accelerator beryllium nuclei (A = 8, Z = 4) are fired at aluminium nuclei (A = 27, Z = 13); part a refers to the beryllium nucleus. ", "In einem Beschleuniger werden Berylliumkerne (A = 8, Z = 4) auf Aluminiumkerne (A = 27, Z = 13) geschossen; Teil a bezieht sich auf den Berylliumkern. ") + knot(w)) },
      { vars: { A1: { values: [125] }, Z1: { values: [50] }, A2: { values: [125] }, Z2: { values: [50] }, R: "1.2 * round(A1^(1/3))", U: UF }, figure: (v, f) => { const s = ikiCk(f, v, "A = 125", "A = 125"); s.add(f.arrow(40, 170, 10, 170, "ln", 6), f.arrow(300, 170, 330, 170, "ln", 6)); return s; }, text: X((w) => w("Bir fisyon olayında oluşan iki eşit parçanın her birinde A = 125, Z = 50'dir; parçalar bölünmenin hemen ardından birbirine değmektedir. ", "In a fission event, each of the two equal fragments has A = 125 and Z = 50; just after the split the fragments are touching. ", "Bei einer Spaltung hat jedes der beiden gleichen Bruchstücke A = 125 und Z = 50; direkt nach der Spaltung berühren sie sich. ") + knot(w)) },
      { vars: { A1: { values: [8] }, Z1: { values: [4] }, A2: { values: [8] }, Z2: { values: [4] }, R: "1.2 * round(A1^(1/3))", U: UF }, figure: (v, f) => ikiCk(f, v, "⁸Be", "⁸Be"), text: X((w) => w("Bir yıldızın çekirdeğinde iki berilyum çekirdeği (A = 8, Z = 4) çarpışarak daha ağır bir çekirdek oluşturmaya çalışıyor. ", "In a star's core two beryllium nuclei (A = 8, Z = 4) collide in an attempt to form a heavier nucleus. ", "Im Kern eines Sterns stoßen zwei Berylliumkerne (A = 8, Z = 4) zusammen, um einen schwereren Kern zu bilden. ") + knot(w)) },
    ],
  });
  // =====================================================================================
  // Aile "a12-tarihleme": yarı ömür ile kalan miktar, yaş ve aktivite: N = N₀·(1/2)^(t/T½).
  // =====================================================================================
  const ST2 = (...a) => X((w) => a.map((x) => w(...x)));
  // Bozunma eğrisi: x ekseninde T½ katları, y ekseninde N₀ kesirleri. o: { yEt ("N" | "A" | "m"), vurgu (yarı ömür sayısı, işaretli nokta), xEt, ust: [satırlar], alt, ikon }
  const bozF = (f, o) => {
    const s = f.svg(340, 200), x0 = 44, y0 = 160, W = 236, Hh = 128, tp = W / 4.2;
    s.add(f.arrow(x0, y0, x0 + W + 14, y0, "ln", 6), f.arrow(x0, y0, x0, y0 - Hh - 14, "ln", 6), H(f, x0 + W + 16, y0 + 14, o.xEt || "t", { size: 11, a: "end" }), H(f, x0 + 8, y0 - Hh - 10, o.yEt || "N", { size: 11, a: "start" }));
    let d = "";
    for (let i = 0; i <= 84; i++) { const t = i / 20, x = x0 + t * tp, y = y0 - Hh * Math.pow(0.5, t); d += (i ? " L" : "M") + x.toFixed(1) + "," + y.toFixed(1); }
    s.add(f.path(d, "ln"));
    if (o.iki) { let d2 = ""; for (let i = 0; i <= 84; i++) { const t = i / 20, x = x0 + t * tp, y = y0 - Hh * Math.pow(0.5, t / 2); d2 += (i ? " L" : "M") + x.toFixed(1) + "," + y.toFixed(1); } s.add(f.path(d2, "dash"), H(f, x0 + 3.9 * tp, y0 - Hh * Math.pow(0.5, 3.9) - 10, "X", { size: 11, b: true }), H(f, x0 + 3.9 * tp, y0 - Hh * Math.pow(0.5, 1.95) - 10, "Y", { size: 11, b: true })); }
    const yE = o.yEt || "N";
    for (let k = 1; k <= 3; k++) s.add(f.line(x0 + k * tp, y0, x0 + k * tp, y0 + 4, "thin"), H(f, x0 + k * tp, y0 + 14, (k === 1 ? "" : k) + "T½", { size: 10 }));
    for (const [k, et] of [[0, yE + "₀"], [1, yE + "₀/2"], [2, yE + "₀/4"]]) { const y = y0 - Hh * Math.pow(0.5, k); s.add(f.line(x0 - 4, y, x0, y, "thin"), H(f, x0 - 6, y, et, { size: 10, a: "end" })); }
    if (o.vurgu) { const x = x0 + o.vurgu * tp, y = y0 - Hh * Math.pow(0.5, o.vurgu); s.add(f.dashed(x, y0, x, y), f.dashed(x0, y, x, y), f.circle(x, y, 4, "obj")); }
    (o.ust || []).forEach((t, i) => s.add(H(f, 334, 22 + 20 * i, t, { a: "end", size: 11 })));
    if (o.alt) s.add(H(f, 8, 192, o.alt, { a: "start", size: 11, cls: "mut" }));
    return s;
  };
  const YO = ["Her yarı ömürde kalan miktar yarıya iner: N = N₀·(1/2)^n, n = t/T½.", "Each half-life halves what is left: N = N₀·(1/2)^n with n = t/T½.", "In jeder Halbwertszeit halbiert sich der Rest: N = N₀·(1/2)^n mit n = t/T½."];
  const U_YIL2 = { tr: "yıl", en: "years", de: "Jahre" }, U_GUN = { tr: "gün", en: "days", de: "Tage" }, U_SA = { tr: "saat", en: "hours", de: "Stunden" };

  QB.add({
    id: "fiz12-atom-tarihleme-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-tarihleme", unit: U_YIL2, decimals: 0,
    scenarios: [
      { vars: { n: { values: [1, 2, 3, 4] }, k: "2 ^ n", t: "n * 5730" }, where: dist(["t", "5730 / n", "k * 5730", "(n + 1) * 5730"]), answer: "t", distractors: ["5730 / n", "k * 5730", "(n + 1) * 5730"],
        steps: ST2(YO, ["Kalan oran 1/{k} = (1/2)^{n} ⇒ n = {n} yarı ömür.", "Remaining fraction 1/{k} = (1/2)^{n} ⇒ n = {n} half-lives.", "Restanteil 1/{k} = (1/2)^{n} ⇒ n = {n} Halbwertszeiten."], ["t = {n} · 5730 = {t} yıl.", "t = {n} · 5730 = {t} years.", "t = {n} · 5730 = {t} Jahre."]),
        figure: (v, f) => bozF(f, { yEt: "A", ust: ["A = A₀/" + v.k, "T½ = 5730 " + FC(f, "yıl", "yr", "J.")], alt: FC(f, "kazıdan çıkan ahşap: C-14", "excavated wood: C-14", "Ausgrabungsholz: C-14") }),
        text: X((w) => w("Bir kazıda bulunan ahşap parçasındaki karbon-14 aktivitesi, aynı kütledeki taze ahşabınkinin 1/{k} katı ölçülüyor. Karbon-14'ün yarı ömrü 5730 yıl olduğuna göre ahşap parçası kaç yıllıktır?", "The carbon-14 activity of a piece of wood found at an excavation is 1/{k} of that of fresh wood of the same mass. The half-life of carbon-14 is 5730 years. How old is the piece of wood, in years?", "Die Kohlenstoff-14-Aktivität eines Holzstücks aus einer Ausgrabung beträgt 1/{k} der Aktivität von frischem Holz gleicher Masse. Die Halbwertszeit von C-14 ist 5730 Jahre. Wie alt ist das Holzstück in Jahren?")) },
      { unit: "MBq", vars: { A0: { values: [400, 800, 1600] }, t: { values: [6, 12, 18, 24] }, n: "t / 6", A: "round(A0 / 2 ^ n)" }, where: dist(["A", "A0 / n", "A0 - A0 * n / 4", "A0 / 2 ^ (n + 1)"]), answer: "A", distractors: ["A0 / n", "A0 - A0 * n / 4", "A0 / 2 ^ (n + 1)"],
        steps: ST2(YO, ["n = {t} / 6 = {n} yarı ömür.", "n = {t} / 6 = {n} half-lives.", "n = {t} / 6 = {n} Halbwertszeiten."], ["A = {A0} · (1/2)^{n} = {A} MBq.", "A = {A0} · (1/2)^{n} = {A} MBq.", "A = {A0} · (1/2)^{n} = {A} MBq."]),
        figure: (v, f) => bozF(f, { yEt: "A", xEt: "t (" + FC(f, "saat", "h", "h") + ")", ust: ["A₀ = " + f.n(v.A0) + " MBq", "T½ = 6 " + FC(f, "saat", "h", "h")], alt: FC(f, "tıbbi görüntüleme ilacı", "medical imaging tracer", "Tracer für medizinische Bildgebung") }),
        text: X((w) => w("Bir hastanede görüntüleme için hazırlanan radyoaktif ilacın aktivitesi {A0} MBq'dir. İlaçtaki izotopun yarı ömrü 6 saattir. {t} saat sonra ilacın aktivitesi kaç MBq olur?", "A radioactive tracer prepared in a hospital for imaging has an activity of {A0} MBq. Its isotope has a half-life of 6 hours. What is its activity after {t} hours, in MBq?", "Ein im Krankenhaus für die Bildgebung vorbereiteter radioaktiver Tracer hat eine Aktivität von {A0} MBq. Sein Isotop hat eine Halbwertszeit von 6 Stunden. Wie groß ist die Aktivität nach {t} Stunden, in MBq?")) },
      { unit: "mg", decimals: 1, vars: { m0: { values: [80, 120, 200] }, t: { values: [8, 16, 24, 32] }, n: "t / 8", m: "round(m0 / 2 ^ n, 1)" }, where: dist(["m", "m0 / n", "m0 - m0 / 2 ^ n", "m0 / (2 * n)"], 1), answer: "m", distractors: ["m0 / n", "m0 - m0 / 2 ^ n", "m0 / (2 * n)"],
        steps: ST2(YO, ["n = {t} / 8 = {n} yarı ömür.", "n = {t} / 8 = {n} half-lives.", "n = {t} / 8 = {n} Halbwertszeiten."], ["m = {m0} · (1/2)^{n} = {m} mg.", "m = {m0} · (1/2)^{n} = {m} mg.", "m = {m0} · (1/2)^{n} = {m} mg."]),
        figure: (v, f) => bozF(f, { yEt: "m", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["m₀ = " + f.n(v.m0) + " mg", "T½ = 8 " + FC(f, "gün", "days", "Tage")], alt: FC(f, "iyot-131 örneği", "iodine-131 sample", "Iod-131-Probe") }),
        text: X((w) => w("Bir laboratuvarda {m0} mg iyot-131 örneği saklanıyor. İyot-131'in yarı ömrü 8 gündür. {t} gün sonra örnekte kaç mg iyot-131 kalır?", "A laboratory stores a sample of {m0} mg of iodine-131. The half-life of iodine-131 is 8 days. How many milligrams of iodine-131 remain after {t} days?", "Ein Labor lagert eine Probe von {m0} mg Iod-131. Die Halbwertszeit von Iod-131 beträgt 8 Tage. Wie viele Milligramm Iod-131 sind nach {t} Tagen noch übrig?")) },
      { unit: "%", decimals: 2, vars: { t: { values: [10, 20, 30, 40] }, n: "t / 10", y: "round(100 / 2 ^ n, 2)" }, where: dist(["y", "100 - 100 / 2 ^ n", "100 / n", "100 / 2 ^ (n + 1)"], 2), answer: "y", distractors: ["100 - 100 / 2 ^ n", "100 / n", "100 / 2 ^ (n + 1)"],
        steps: ST2(YO, ["n = {t} / 10 = {n} yarı ömür.", "n = {t} / 10 = {n} half-lives.", "n = {t} / 10 = {n} Halbwertszeiten."], ["Kalan oran (1/2)^{n} ⇒ %{y}.", "Remaining fraction (1/2)^{n} ⇒ {y}%.", "Restanteil (1/2)^{n} ⇒ {y} %."]),
        figure: (v, f) => bozF(f, { yEt: "N", xEt: "t (" + FC(f, "yıl", "yr", "J.") + ")", ust: ["T½ = 10 " + FC(f, "yıl", "years", "Jahre"), "t = " + v.t + " " + FC(f, "yıl", "years", "Jahre")], alt: FC(f, "duman dedektöründeki kaynak", "source in a smoke detector", "Quelle im Rauchmelder") }),
        text: X((w) => w("Bir cihazdaki radyoaktif kaynağın yarı ömrü 10 yıldır. Cihaz {t} yıl kullanıldıktan sonra kaynaktaki radyoaktif çekirdeklerin yüzde kaçı bozunmadan kalmıştır?", "A radioactive source in a device has a half-life of 10 years. After the device has been used for {t} years, what percentage of the source's radioactive nuclei remain undecayed?", "Eine radioaktive Quelle in einem Gerät hat eine Halbwertszeit von 10 Jahren. Welcher Prozentsatz der radioaktiven Kerne ist nach {t} Jahren Nutzung noch nicht zerfallen?")) },
      { decimals: 1, vars: { n: { values: [2, 3, 4] }, b: "100 - 100 / 2 ^ n", t: "round(n * 5.3, 1)" }, where: dist(["t", "5.3 / n", "(n - 1) * 5.3", "2 ^ n * 5.3"], 1), answer: "t", distractors: ["5.3 / n", "(n - 1) * 5.3", "2 ^ n * 5.3"],
        steps: ST2(["Bozunan oran %{b:2} ise kalan oran (1/2)^n'dir: 1 − {b:2}/100.", "If {b:2}% has decayed, the remaining fraction is (1/2)^n = 1 − {b:2}/100.", "Sind {b:2} % zerfallen, ist der Restanteil (1/2)^n = 1 − {b:2}/100."], ["(1/2)^n ⇒ n = {n}; t = {n} · 5,3 = {t} yıl.", "(1/2)^n ⇒ n = {n}; t = {n} · 5.3 = {t} years.", "(1/2)^n ⇒ n = {n}; t = {n} · 5,3 = {t} Jahre."]),
        figure: (v, f) => bozF(f, { yEt: "N", xEt: "t", ust: [FC(f, "bozunan: %", "decayed: ", "zerfallen: ") + f.n(v.b) + FC(f, "", "%", " %"), "T½ = 5,3 " + FC(f, "yıl", "years", "Jahre")], alt: FC(f, "kobalt-60 kaynağı", "cobalt-60 source", "Cobalt-60-Quelle") }),
        text: X((w) => w("Bir kanser tedavi cihazındaki kobalt-60 kaynağındaki çekirdeklerin %{b} kadarı bozunmuştur. Kobalt-60'ın yarı ömrü 5,3 yıl olduğuna göre kaynak kaç yıldır kullanılmaktadır?", "In the cobalt-60 source of a cancer-therapy machine, {b}% of the nuclei have decayed. The half-life of cobalt-60 is 5.3 years. For how many years has the source been in use?", "In der Cobalt-60-Quelle eines Strahlentherapiegeräts sind {b} % der Kerne zerfallen. Die Halbwertszeit von Cobalt-60 beträgt 5,3 Jahre. Seit wie vielen Jahren ist die Quelle in Gebrauch?")) },
    ],
  });
  const U_DK2 = { tr: "dk", en: "min", de: "min" }, U_MY = { tr: "milyar yıl", en: "billion years", de: "Mrd. Jahre" };
  QB.add({
    id: "fiz12-atom-tarihleme-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-tarihleme", unit: U_SA, decimals: 1,
    scenarios: [
      { vars: { n: { values: [2, 3, 4] }, T: { values: [2, 3, 5, 6] }, t: "n * T", A0: { values: [640, 1280] }, A: "A0 / 2 ^ n", k: "2 ^ n" }, where: dist(["T", "t / 2 ^ n", "t * n", "t / (n + 1)"], 1), answer: "T", distractors: ["t / 2 ^ n", "t * n", "t / (n + 1)"],
        steps: ST2(YO, ["A/A₀ = {A}/{A0} = 1/{k} = (1/2)^{n} ⇒ {n} yarı ömür geçmiştir.", "A/A₀ = {A}/{A0} = 1/{k} = (1/2)^{n} ⇒ {n} half-lives have passed.", "A/A₀ = {A}/{A0} = 1/{k} = (1/2)^{n} ⇒ {n} Halbwertszeiten sind vergangen."], ["T½ = {t} / {n} = {T} saat.", "T½ = {t} / {n} = {T} hours.", "T½ = {t} / {n} = {T} Stunden."]),
        figure: (v, f) => bozF(f, { yEt: "A", xEt: "t (" + FC(f, "saat", "h", "h") + ")", ust: ["A₀ = " + f.n(v.A0) + " Bq", "t = " + v.t + " " + FC(f, "saat", "h", "h") + ": A = " + f.n(v.A) + " Bq"], alt: FC(f, "aktivite ölçümü", "activity measurement", "Aktivitätsmessung") }),
        text: X((w) => w("Bir radyoaktif örneğin aktivitesi başlangıçta {A0} Bq, {t} saat sonra {A} Bq ölçülüyor. Örnekteki izotopun yarı ömrü kaç saattir?", "The activity of a radioactive sample is {A0} Bq at first and {A} Bq after {t} hours. What is the half-life of the isotope in the sample, in hours?", "Die Aktivität einer radioaktiven Probe beträgt anfangs {A0} Bq und nach {t} Stunden {A} Bq. Wie groß ist die Halbwertszeit des Isotops in Stunden?")) },
      { unit: U_GUN, vars: { n: { values: [2, 3, 4] }, T: { values: [4, 7, 15] }, t: "n * T", m0: { values: [64, 96, 160] }, m: "m0 / 2 ^ n", k: "2 ^ n" }, where: dist(["T", "t / 2 ^ n", "t * n", "t / (n + 1)"], 1), answer: "T", distractors: ["t / 2 ^ n", "t * n", "t / (n + 1)"],
        steps: ST2(YO, ["m/m₀ = {m}/{m0} = 1/{k} ⇒ n = {n}.", "m/m₀ = {m}/{m0} = 1/{k} ⇒ n = {n}.", "m/m₀ = {m}/{m0} = 1/{k} ⇒ n = {n}."], ["T½ = {t} / {n} = {T} gün.", "T½ = {t} / {n} = {T} days.", "T½ = {t} / {n} = {T} Tage."]),
        figure: (v, f) => bozF(f, { yEt: "m", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["m₀ = " + f.n(v.m0) + " mg", "t = " + v.t + " " + FC(f, "gün", "d", "d") + ": m = " + f.n(v.m) + " mg"], alt: FC(f, "nükleer tıp deposu", "nuclear-medicine store", "Nuklearmedizin-Lager") }),
        text: X((w) => w("Bir depoda saklanan {m0} mg radyoaktif izotoptan {t} gün sonra {m} mg kalıyor. İzotopun yarı ömrü kaç gündür?", "Of {m0} mg of a radioactive isotope kept in a store, {m} mg is left after {t} days. What is the isotope's half-life, in days?", "Von {m0} mg eines gelagerten radioaktiven Isotops sind nach {t} Tagen noch {m} mg übrig. Wie groß ist die Halbwertszeit in Tagen?")) },
      { unit: U_DK2, decimals: 0, vars: { n: { values: [2, 3] }, T: { values: [10, 20, 30] }, t: "n * T", C0: { values: [4800, 9600] }, C: "C0 / 2 ^ n", k: "2 ^ n" }, where: dist(["T", "t / 2 ^ n", "t * n", "t / (n + 1)"]), answer: "T", distractors: ["t / 2 ^ n", "t * n", "t / (n + 1)"],
        steps: ST2(YO, ["Sayım hızı aktiviteyle orantılı: {C}/{C0} = 1/{k} ⇒ n = {n}.", "The count rate is proportional to the activity: {C}/{C0} = 1/{k} ⇒ n = {n}.", "Die Zählrate ist proportional zur Aktivität: {C}/{C0} = 1/{k} ⇒ n = {n}."], ["T½ = {t} / {n} = {T} dk.", "T½ = {t} / {n} = {T} min.", "T½ = {t} / {n} = {T} min."]),
        figure: (v, f) => bozF(f, { yEt: "C", xEt: "t (" + FC(f, "dk", "min", "min") + ")", ust: [FC(f, "t = 0: ", "t = 0: ", "t = 0: ") + f.n(v.C0) + FC(f, " sayım/dk", " counts/min", " Imp./min"), "t = " + v.t + FC(f, " dk: ", " min: ", " min: ") + f.n(v.C)], alt: FC(f, "Geiger sayacı ölçümü", "Geiger counter reading", "Geigerzähler-Messung") }),
        text: X((w) => w("Bir Geiger sayacı radyoaktif bir örnekten başlangıçta dakikada {C0} sayım, {t} dakika sonra dakikada {C} sayım alıyor (arka plan ihmal ediliyor). Örneğin yarı ömrü kaç dakikadır?", "A Geiger counter records {C0} counts per minute from a radioactive sample at first and {C} counts per minute {t} minutes later (background neglected). What is the sample's half-life, in minutes?", "Ein Geigerzähler misst an einer radioaktiven Probe anfangs {C0} Impulse pro Minute und {t} Minuten später {C} Impulse pro Minute (Untergrund vernachlässigt). Wie groß ist die Halbwertszeit in Minuten?")) },
      { unit: U_YIL2, vars: { n: { values: [2, 3] }, k: "2 ^ n", t: "round(n * 12.3, 1)" }, where: dist(["t", "12.3 / n", "k * 12.3", "(n + 1) * 12.3"], 1), answer: "t", distractors: ["12.3 / n", "k * 12.3", "(n + 1) * 12.3"],
        steps: ST2(YO, ["Kalan oran 1/{k} ⇒ n = {n} yarı ömür.", "Remaining fraction 1/{k} ⇒ n = {n} half-lives.", "Restanteil 1/{k} ⇒ n = {n} Halbwertszeiten."], ["t = {n} · 12,3 = {t} yıl.", "t = {n} · 12.3 = {t} years.", "t = {n} · 12,3 = {t} Jahre."]),
        figure: (v, f) => bozF(f, { yEt: "N", xEt: "t", ust: ["N = N₀/" + v.k, "T½ = 12,3 " + FC(f, "yıl", "years", "Jahre")], alt: FC(f, "trityumla şarap yaşı", "dating wine with tritium", "Weinalter mit Tritium") }),
        text: X((w) => w("Eski bir şarap şişesindeki trityum (hidrojen-3) miktarı, şişelendiği yıldakinin 1/{k} katına inmiştir. Trityumun yarı ömrü 12,3 yıl olduğuna göre şarap kaç yıl önce şişelenmiştir?", "The amount of tritium (hydrogen-3) in an old bottle of wine has fallen to 1/{k} of its value in the year of bottling. The half-life of tritium is 12.3 years. How many years ago was the wine bottled?", "Die Tritiummenge (Wasserstoff-3) in einer alten Weinflasche ist auf 1/{k} des Werts im Abfülljahr gesunken. Die Halbwertszeit von Tritium beträgt 12,3 Jahre. Vor wie vielen Jahren wurde der Wein abgefüllt?")) },
      { unit: U_GUN, decimals: 0, vars: { i: { values: [1, 2, 3] }, A0: "pick(i, 800, 1000, 960)", A: "pick(i, 100, 250, 60)", n: "pick(i, 3, 2, 4)", t: "8 * n" }, where: dist(["t", "8 * A0 / A", "8 / n", "8 * (n + 1)"]), answer: "t", distractors: ["8 * A0 / A", "8 / n", "8 * (n + 1)"],
        steps: ST2(YO, ["A₀/A = {A0}/{A} = 2^{n} ⇒ n = {n}.", "A₀/A = {A0}/{A} = 2^{n} ⇒ n = {n}.", "A₀/A = {A0}/{A} = 2^{n} ⇒ n = {n}."], ["t = {n} · 8 = {t} gün.", "t = {n} · 8 = {t} days.", "t = {n} · 8 = {t} Tage."]),
        figure: (v, f) => bozF(f, { yEt: "A", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["A₀ = " + f.n(v.A0) + " kBq → " + f.n(v.A) + " kBq", "T½ = 8 " + FC(f, "gün", "days", "Tage")], alt: FC(f, "tedavi sonrası hasta", "patient after treatment", "Patient nach der Behandlung") }),
        text: X((w) => w("Tiroit tedavisi gören bir hastanın vücudundaki iyot-131 aktivitesi {A0} kBq'dir. İyot-131'in yarı ömrü 8 gün olduğuna göre (vücuttan atılma ihmal edilirse) aktivite kaç gün sonra {A} kBq'ye iner?", "The iodine-131 activity in the body of a patient treated for the thyroid is {A0} kBq. The half-life of iodine-131 is 8 days. Neglecting excretion, after how many days does the activity drop to {A} kBq?", "Die Iod-131-Aktivität im Körper eines Schilddrüsenpatienten beträgt {A0} kBq. Die Halbwertszeit von Iod-131 ist 8 Tage. Nach wie vielen Tagen sinkt die Aktivität auf {A} kBq (Ausscheidung vernachlässigt)?")) },
    ],
  });

  QB.add({
    id: "fiz12-atom-tarihleme-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-tarihleme", unit: "%", decimals: 1,
    scenarios: [
      { vars: { i: { values: [1, 2, 3] }, T1: "pick(i, 2, 3, 5)", T2: "2 * T1", q: { values: [1, 2, 3] }, t: "q * T2", y: "round(100 / 2 ^ q, 1)" }, where: dist(["y", "100 / 2 ^ (2 * q)", "100 / 2 ^ (3 * q)", "100 / q"], 1), answer: "y", distractors: ["100 / 2 ^ (2 * q)", "100 / 2 ^ (3 * q)", "100 / q"],
        steps: ST2(["X için n₁ = {t}/{T1}, Y için n₂ = {t}/{T2}; N_X/N_Y = (1/2)^(n₁ − n₂).", "For X, n₁ = {t}/{T1}; for Y, n₂ = {t}/{T2}; N_X/N_Y = (1/2)^(n₁ − n₂).", "Für X: n₁ = {t}/{T1}; für Y: n₂ = {t}/{T2}; N_X/N_Y = (1/2)^(n₁ − n₂)."], ["n₁ − n₂ = {q} ⇒ N_X/N_Y = 1/2^{q} = %{y}.", "n₁ − n₂ = {q} ⇒ N_X/N_Y = 1/2^{q} = {y}%.", "n₁ − n₂ = {q} ⇒ N_X/N_Y = 1/2^{q} = {y} %."]),
        figure: (v, f) => bozF(f, { iki: true, yEt: "N", xEt: "t (" + FC(f, "saat", "h", "h") + ")", ust: ["X: T½ = " + v.T1 + " " + FC(f, "saat", "h", "h") + ", Y: T½ = " + v.T2 + " " + FC(f, "saat", "h", "h"), "t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "iki izotop, eşit başlangıç", "two isotopes, equal start", "zwei Isotope, gleicher Anfang") }),
        text: X((w) => w("Başlangıçta eşit sayıda çekirdek içeren iki örnekten X'in yarı ömrü {T1} saat, Y'ninki {T2} saattir. {t} saat sonra X'teki bozunmamış çekirdek sayısı Y'dekinin yüzde kaçıdır?", "Two samples start with equal numbers of nuclei; X has a half-life of {T1} hours and Y of {T2} hours. After {t} hours, the number of undecayed nuclei in X is what percentage of that in Y?", "Zwei Proben enthalten anfangs gleich viele Kerne; X hat eine Halbwertszeit von {T1} Stunden, Y von {T2} Stunden. Wie viel Prozent der unzerfallenen Kerne von Y sind nach {t} Stunden in X noch vorhanden?")) },
      { unit: "MBq", decimals: 0, vars: { t: { values: [6, 12, 18] }, n: "t / 6", A: { values: [200, 300, 500] }, A0: "A * 2 ^ n" }, where: dist(["A0", "A * n", "A / 2 ^ n", "A * 2 ^ (n + 1)"]), answer: "A0", distractors: ["A * n", "A / 2 ^ n", "A * 2 ^ (n + 1)"],
        steps: ST2(["Yolculuk {t} saat = {n} yarı ömür; bu sürede aktivite 1/2^{n} katına iner.", "The {t}-hour journey is {n} half-lives; the activity falls to 1/2^{n} of its value.", "Der Transport von {t} Stunden sind {n} Halbwertszeiten; die Aktivität sinkt auf 1/2^{n}."], ["A₀ = A · 2^{n} = {A} · 2^{n} = {A0} MBq.", "A₀ = A · 2^{n} = {A} · 2^{n} = {A0} MBq.", "A₀ = A · 2^{n} = {A} · 2^{n} = {A0} MBq."]),
        figure: (v, f) => bozF(f, { yEt: "A", xEt: "t (" + FC(f, "saat", "h", "h") + ")", ust: [FC(f, "gerekli: ", "needed: ", "benötigt: ") + f.n(v.A) + " MBq", "T½ = 6 " + FC(f, "saat", "h", "h") + ", t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "ilaç hastaneye taşınıyor", "tracer shipped to hospital", "Tracer wird ins Krankenhaus gebracht") }),
        text: X((w) => w("Yarı ömrü 6 saat olan bir radyoaktif ilaç, üretildiği merkezden hastaneye {t} saatte ulaşıyor. Hastanede kullanım anında aktivitenin {A} MBq olması gerekiyor. İlaç üretildiğinde aktivitesi kaç MBq olmalıdır?", "A radioactive tracer with a half-life of 6 hours takes {t} hours to reach the hospital from where it is produced. At the time of use its activity must be {A} MBq. What activity must it have when produced, in MBq?", "Ein radioaktiver Tracer mit 6 Stunden Halbwertszeit braucht {t} Stunden vom Herstellungsort ins Krankenhaus. Bei der Anwendung muss die Aktivität {A} MBq betragen. Welche Aktivität muss er bei der Herstellung haben, in MBq?")) },
      { unit: U_MY, decimals: 1, vars: { DP: { values: [3, 7, 15] }, n: "log(DP + 1) / log(2)", t: "round(0.7 * n, 1)" }, where: dist(["t", "0.7 * DP", "0.7 * (DP + 1)", "0.35"], 1), answer: "t", distractors: ["0.7 * DP", "0.7 * (DP + 1)", "0.35"],
        steps: ST2(["Kayaç oluşurken kurşun-207 yoktu; her bozunan uranyum-235 bir kurşun-207 olur: N_Pb + N_U = N₀.", "There was no lead-207 when the rock formed; each decayed uranium-235 becomes a lead-207: N_Pb + N_U = N₀.", "Bei der Gesteinsbildung gab es kein Blei-207; jedes zerfallene Uran-235 wird zu Blei-207: N_Pb + N_U = N₀."], ["N₀/N_U = 1 + {DP} = 2^n ⇒ n = {n:0}; t = {n:0} · 0,7 = {t} milyar yıl.", "N₀/N_U = 1 + {DP} = 2^n ⇒ n = {n:0}; t = {n:0} · 0.7 = {t} billion years.", "N₀/N_U = 1 + {DP} = 2^n ⇒ n = {n:0}; t = {n:0} · 0,7 = {t} Mrd. Jahre."]),
        figure: (v, f) => bozF(f, { yEt: "N", xEt: "t", ust: ["N_{Pb}/N_{U} = " + v.DP, "T½ = 0,7 " + FC(f, "milyar yıl", "billion yr", "Mrd. J.")], alt: FC(f, "uranyum-kurşun tarihleme", "uranium-lead dating", "Uran-Blei-Datierung") }),
        text: X((w) => w("Bir kayaçta uranyum-235'in bozunmasıyla oluşan kurşun-207 çekirdeklerinin sayısı, kalan uranyum-235 çekirdeklerinin sayısının {DP} katıdır. Kayaç oluştuğunda içinde kurşun-207 bulunmadığı kabul edilirse kayaç kaç milyar yaşındadır? (Uranyum-235'in yarı ömrü 0,7 milyar yıl)", "In a rock, the number of lead-207 nuclei formed by the decay of uranium-235 is {DP} times the number of remaining uranium-235 nuclei. Assuming the rock contained no lead-207 when it formed, how many billion years old is it? (Half-life of uranium-235: 0.7 billion years)", "In einem Gestein ist die Zahl der durch den Zerfall von Uran-235 entstandenen Blei-207-Kerne {DP}-mal so groß wie die Zahl der verbliebenen Uran-235-Kerne. Wie viele Milliarden Jahre ist das Gestein alt, wenn es bei seiner Bildung kein Blei-207 enthielt? (Halbwertszeit von Uran-235: 0,7 Mrd. Jahre)")) },
      { unit: U_SA, decimals: 1, vars: { B: { values: [20, 40, 50] }, C1: { values: [1600, 3200] }, n: { values: [2, 3] }, T: { values: [2, 3] }, t: "n * T", M1: "C1 + B", M2: "C1 / 2 ^ n + B" }, where: dist(["T", "t / 2 ^ n", "t * n", "t / (n + 1)"], 1), answer: "T", distractors: ["t / 2 ^ n", "t * n", "t / (n + 1)"],
        steps: ST2(["Ölçümlerden arka planı çıkar: {M1} − {B} ve {M2} − {B}; oran 2^{n} çıkar.", "Subtract the background: {M1} − {B} and {M2} − {B}; the ratio is 2^{n}.", "Untergrund abziehen: {M1} − {B} und {M2} − {B}; das Verhältnis ist 2^{n}."], ["{n} yarı ömür {t} saatte geçmiş: T½ = {t} / {n} = {T} saat.", "{n} half-lives took {t} hours: T½ = {t} / {n} = {T} hours.", "{n} Halbwertszeiten in {t} Stunden: T½ = {t} / {n} = {T} Stunden."]),
        figure: (v, f) => bozF(f, { yEt: "C", xEt: "t (" + FC(f, "saat", "h", "h") + ")", ust: [FC(f, "arka plan: ", "background: ", "Untergrund: ") + v.B + FC(f, " sayım/dk", " counts/min", " Imp./min"), "t = 0: " + v.M1 + ", t = " + v.t + " " + FC(f, "saat", "h", "h") + ": " + v.M2], alt: FC(f, "arka planlı ölçüm", "measurement with background", "Messung mit Untergrund") }),
        text: X((w) => w("Radyoaktif bir örnek yokken sayaç dakikada {B} sayım (arka plan) gösteriyor. Örnek konunca ilk ölçüm dakikada {M1} sayım, {t} saat sonraki ölçüm dakikada {M2} sayım. Örneğin yarı ömrü kaç saattir?", "Without a radioactive sample the counter shows {B} counts per minute (background). With the sample in place the first reading is {M1} counts per minute and the reading {t} hours later is {M2} counts per minute. What is the sample's half-life, in hours?", "Ohne radioaktive Probe zeigt der Zähler {B} Impulse pro Minute (Untergrund). Mit Probe misst er zuerst {M1} und {t} Stunden später {M2} Impulse pro Minute. Wie groß ist die Halbwertszeit der Probe in Stunden?")) },
      { decimals: 2, vars: { i: { values: [1, 2, 3, 4] }, a: "pick(i, 1, 1, 2, 2)", b: "pick(i, 2, 3, 3, 4)", t1: "15 * a", t2: "15 * b", y: "round(100 * (1 / 2 ^ a - 1 / 2 ^ b), 2)" }, where: dist(["y", "100 / 2 ^ (b - a)", "100 * (1 - 1 / 2 ^ b)", "100 / 2 ^ (a + b)"], 2), answer: "y", distractors: ["100 / 2 ^ (b - a)", "100 * (1 - 1 / 2 ^ b)", "100 / 2 ^ (a + b)"],
        steps: ST2(["t = {t1} saatte kalan: (1/2)^{a}; t = {t2} saatte kalan: (1/2)^{b} (T½ = 15 saat).", "Remaining at {t1} h: (1/2)^{a}; at {t2} h: (1/2)^{b} (T½ = 15 h).", "Rest nach {t1} h: (1/2)^{a}; nach {t2} h: (1/2)^{b} (T½ = 15 h)."], ["Aradaki sürede bozunan: (1/2)^{a} − (1/2)^{b} = %{y}.", "Decayed in between: (1/2)^{a} − (1/2)^{b} = {y}%.", "Dazwischen zerfallen: (1/2)^{a} − (1/2)^{b} = {y} %."]),
        figure: (v, f) => bozF(f, { yEt: "N", xEt: "t (" + FC(f, "saat", "h", "h") + ")", ust: ["T½ = 15 " + FC(f, "saat", "h", "h"), v.t1 + " → " + v.t2 + " " + FC(f, "saat", "h", "h")], alt: FC(f, "sodyum-24 örneği", "sodium-24 sample", "Natrium-24-Probe") }),
        text: X((w) => w("Yarı ömrü 15 saat olan sodyum-24 örneğindeki başlangıç çekirdeklerinin yüzde kaçı, {t1}. saat ile {t2}. saat arasında bozunur?", "What percentage of the initial nuclei of a sodium-24 sample (half-life 15 hours) decays between hour {t1} and hour {t2}?", "Wie viel Prozent der Anfangskerne einer Natrium-24-Probe (Halbwertszeit 15 Stunden) zerfallen zwischen Stunde {t1} und Stunde {t2}?")) },
    ],
  });

  QB.add({
    id: "fiz12-atom-tarihleme-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-tarihleme", type: "yazili",
    vars: { T: { values: [6, 8] }, n: { values: [2, 3] }, t: "n * T", m0: { values: [64, 128] }, m: "m0 / 2 ^ n", d: "m0 - m" },
    parts: [
      P("mg", "m", 0, ["Bu sürenin sonunda kaç mg izotop kalır?", "How many milligrams of the isotope remain at the end of this time?", "Wie viele Milligramm des Isotops bleiben am Ende dieser Zeit übrig?"], ["n = {t}/{T} = {n}; m = {m0}·(1/2)^{n} = {m} mg.", "n = {t}/{T} = {n}; m = {m0}·(1/2)^{n} = {m} mg.", "n = {t}/{T} = {n}; m = {m0}·(1/2)^{n} = {m} mg."]),
      P("mg", "d", 0, ["Bu sürede kaç mg izotop bozunur?", "How many milligrams of the isotope decay in this time?", "Wie viele Milligramm des Isotops zerfallen in dieser Zeit?"], ["Bozunan = {m0} − {m} = {d} mg.", "Decayed = {m0} − {m} = {d} mg.", "Zerfallen = {m0} − {m} = {d} mg."]),
      SEL(["Yarı ömrü daha uzun bir izotop kullanılsaydı aynı sürede kalan miktar nasıl değişirdi?", "If an isotope with a longer half-life were used, how would the amount remaining after the same time change?", "Wie würde sich die nach derselben Zeit verbleibende Menge ändern, wenn ein Isotop mit längerer Halbwertszeit verwendet würde?"], "m0 / 2 ^ n", "m0 / 2 ^ (t / (1.5 * T))", ["Aynı sürede daha az yarı ömür geçer; kalan miktar artar.", "Fewer half-lives pass in the same time, so the amount remaining increases.", "In derselben Zeit vergehen weniger Halbwertszeiten, also bleibt mehr übrig."]),
    ],
    scenarios: [
      { figure: (v, f) => bozF(f, { yEt: "m", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["m₀ = " + v.m0 + " mg", "T½ = " + v.T + " " + FC(f, "gün", "days", "Tage") + ", t = " + v.t + " " + FC(f, "gün", "days", "Tage")], alt: FC(f, "laboratuvar örneği", "laboratory sample", "Laborprobe") }), text: X((w) => w("Yarı ömrü {T} gün olan {m0} mg radyoaktif izotop {t} gün boyunca bir laboratuvarda saklanıyor.", "A {m0} mg sample of a radioactive isotope with a half-life of {T} days is kept in a laboratory for {t} days.", "Eine Probe von {m0} mg eines radioaktiven Isotops mit {T} Tagen Halbwertszeit wird {t} Tage im Labor aufbewahrt.")) },
      { figure: (v, f) => bozF(f, { yEt: "m", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["m₀ = " + v.m0 + " mg", "T½ = " + v.T + " " + FC(f, "gün", "days", "Tage") + ", t = " + v.t + " " + FC(f, "gün", "days", "Tage")], alt: FC(f, "sanayi radyografi kaynağı", "industrial radiography source", "Quelle für Werkstoffprüfung") }), text: X((w) => w("Kaynak kontrolünde kullanılan bir radyografi cihazının içinde, yarı ömrü {T} gün olan {m0} mg izotop bulunuyor. Cihaz {t} gün çalıştırılıyor.", "A radiography device used to inspect welds contains {m0} mg of an isotope with a half-life of {T} days. The device is operated for {t} days.", "Ein Radiografiegerät zur Schweißnahtprüfung enthält {m0} mg eines Isotops mit {T} Tagen Halbwertszeit. Das Gerät wird {t} Tage betrieben.")) },
      { figure: (v, f) => bozF(f, { yEt: "m", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["m₀ = " + v.m0 + " mg", "T½ = " + v.T + " " + FC(f, "gün", "days", "Tage") + ", t = " + v.t + " " + FC(f, "gün", "days", "Tage")], alt: FC(f, "tarım araştırması izleyicisi", "agricultural tracer", "Tracer in der Agrarforschung") }), text: X((w) => w("Bir tarım araştırmasında bitkilerin besin alımını izlemek için toprağa, yarı ömrü {T} gün olan {m0} mg radyoaktif izleyici karıştırılıyor. Deney {t} gün sürüyor.", "In agricultural research, {m0} mg of a radioactive tracer with a half-life of {T} days is mixed into soil to follow how plants take up nutrients. The experiment lasts {t} days.", "In der Agrarforschung werden {m0} mg eines radioaktiven Tracers mit {T} Tagen Halbwertszeit in den Boden gemischt, um die Nährstoffaufnahme zu verfolgen. Der Versuch dauert {t} Tage.")) },
      { figure: (v, f) => bozF(f, { yEt: "m", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["m₀ = " + v.m0 + " mg", "T½ = " + v.T + " " + FC(f, "gün", "days", "Tage") + ", t = " + v.t + " " + FC(f, "gün", "days", "Tage")], alt: FC(f, "atık bekletme havuzu", "waste storage pool", "Abklingbecken") }), text: X((w) => w("Bir hastanenin atık bekletme alanına, yarı ömrü {T} gün olan {m0} mg radyoaktif atık konuyor ve {t} gün bekletiliyor.", "{m0} mg of radioactive waste with a half-life of {T} days is placed in a hospital's waste storage area and kept there for {t} days.", "{m0} mg radioaktiver Abfall mit {T} Tagen Halbwertszeit wird im Abklinglager eines Krankenhauses {t} Tage aufbewahrt.")) },
      { figure: (v, f) => bozF(f, { yEt: "m", xEt: "t (" + FC(f, "gün", "d", "d") + ")", ust: ["m₀ = " + v.m0 + " mg", "T½ = " + v.T + " " + FC(f, "gün", "days", "Tage") + ", t = " + v.t + " " + FC(f, "gün", "days", "Tage")], alt: FC(f, "okul deney kiti", "school experiment kit", "Schulexperimentierkasten") }), text: X((w) => w("Bir okulun deney kitindeki kapalı kapta, yarı ömrü {T} gün olan {m0} mg kısa ömürlü bir izotop var. Kit {t} gün sonra açılıyor.", "A sealed container in a school experiment kit holds {m0} mg of a short-lived isotope with a half-life of {T} days. The kit is opened {t} days later.", "Ein verschlossener Behälter in einem Schulexperimentierkasten enthält {m0} mg eines kurzlebigen Isotops mit {T} Tagen Halbwertszeit. Der Kasten wird nach {t} Tagen geöffnet.")) },
    ],
  });
  // =====================================================================================
  // Aile "a12-moseley": karakteristik X ışınları. K kabuğundaki boşluğu L'den (Kα) ya da M'den (Kβ) gelen elektron doldurur;
  // perdelemeyle etkin yük (Z − 1): E_Kα = 13,6·(Z − 1)²·(1 − 1/4) = 10,2·(Z − 1)² eV, E_Kβ = 13,6·(Z − 1)²·(8/9) eV
  // =====================================================================================
  const mosF = (f, o) => {
    const s = f.svg(340, 214), cx = 110, cy = 104;
    [[30, "K"], [56, "L"], [82, "M"]].forEach(([r, ad]) => s.add(f.circle(cx, cy, r, "thin"), H(f, cx - r * 0.72 - 4, cy - r * 0.72 - 4, ad, { size: 11 })));
    s.add(f.circle(cx, cy, 11, "obj"), H(f, cx, cy + 1, o.cekirdek || "Z", { size: 10 }));
    s.add(f.circle(cx + 30, cy, 4, "ghost"));
    const kaynak = o.kb ? 82 : 56;
    s.add(f.circle(cx + kaynak * 0.94, cy - kaynak * 0.34, 4, "obj"), f.arrow(cx + kaynak * 0.94 - 3, cy - kaynak * 0.34 + 3, cx + 33, cy - 4, "acc", 6));
    const x0 = cx + 40, y0 = cy + 18; let d = `M ${x0} ${y0}`; for (let t = 6; t <= 54; t += 6) d += ` L ${x0 + t * 0.9 + ((t / 6) % 2 ? 3 : -3) * 0.4} ${y0 + t * 0.44 + ((t / 6) % 2 ? -3 : 3) * 0.9}`;
    s.add(f.path(d, "acc"), f.arrow(x0 + 50, y0 + 24, x0 + 60, y0 + 29, "acc", 7), H(f, x0 + 66, y0 + 40, o.kb ? "Kβ" : "Kα", { size: 11, a: "start" }));
    (o.ust || []).forEach((t, i) => s.add(H(f, 334, 20 + 20 * i, t, { a: "end", size: 11 })));
    if (o.alt) s.add(H(f, 8, 206, o.alt, { a: "start", size: 11, cls: "mut" }));
    return s;
  };
  const MNOT = ["(Kα için E = 10,2·(Z − 1)² eV; hc = 1240 eV·nm; h = 4,14·10⁻¹⁵ eV·s.)", "(For Kα, E = 10.2·(Z − 1)² eV; hc = 1240 eV·nm; h = 4.14·10⁻¹⁵ eV·s.)", "(Für Kα gilt E = 10,2·(Z − 1)² eV; hc = 1240 eV·nm; h = 4,14·10⁻¹⁵ eV·s.)"];
  const mnot = (w) => w(...MNOT);
  const MNOT2 = ["(Hidrojen benzeri model: Eₙ = −13,6·(Z − 1)²/n² eV; hc = 1240 eV·nm.)", "(Hydrogen-like model: Eₙ = −13.6·(Z − 1)²/n² eV; hc = 1240 eV·nm.)", "(Wasserstoffähnliches Modell: Eₙ = −13,6·(Z − 1)²/n² eV; hc = 1240 eV·nm.)"];
  const mnot2 = (w) => w(...MNOT2);
  const ZS = [13, 20, 29, 30, 42, 47];
  const MS1 = ["K kabuğundaki boşluğa L kabuğundan elektron iner; iç elektron çekirdek yükünü bir birim perdeler, etkin yük Z − 1 = {=Z-1}.", "An electron drops from the L shell into the K-shell vacancy; the remaining inner electron screens one unit of charge, so the effective charge is Z − 1 = {=Z-1}.", "Ein Elektron fällt aus der L- in die K-Schale; das verbliebene innere Elektron schirmt eine Ladung ab, effektiv Z − 1 = {=Z-1}."];
  const G3 = (e, k) => `abs(${Math.pow(10, k)} * (${e}) - floor(${Math.pow(10, k)} * (${e})) - 0.5) > 0.03`;

  QB.add({
    id: "fiz12-atom-moseley-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-moseley", unit: "keV", decimals: 2,
    scenarios: [
      { vars: { Z: { values: ZS }, E: "round(10.2 * (Z - 1) ^ 2 / 10) / 100" }, where: [G3("10.2 * (Z - 1) ^ 2 / 1000", 2), ...dist(["E", "10.2 * Z * Z / 1000", "13.6 * (Z - 1) ^ 2 / 1000", "10.2 * (Z - 1) / 1000"], 2)], answer: "E", distractors: ["10.2 * Z * Z / 1000", "13.6 * (Z - 1) ^ 2 / 1000", "10.2 * (Z - 1) / 1000"],
        steps: ST2(MS1, ["E_Kα = 10,2 · {=Z-1}² eV = {=10.2*(Z-1)^2:0} eV ≈ {E} keV.", "E_Kα = 10.2 · {=Z-1}² eV = {=10.2*(Z-1)^2:0} eV ≈ {E} keV.", "E_Kα = 10,2 · {=Z-1}² eV = {=10.2*(Z-1)^2:0} eV ≈ {E} keV."]),
        figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z, "E_{Kα} = ?"], alt: FC(f, "karakteristik X ışını", "characteristic X-ray", "charakteristische Röntgenstrahlung") }),
        text: X((w) => w("Atom numarası Z = {Z} olan bir metal hedefin atomlarında K kabuğundan bir elektron sökülüyor ve boşluğu L kabuğundan gelen bir elektron dolduruyor. Yayımlanan Kα fotonunun enerjisi kaç keV'tur? ", "In the atoms of a metal target with atomic number Z = {Z}, an electron is knocked out of the K shell and the vacancy is filled by an electron from the L shell. What is the energy of the emitted Kα photon, in keV? ", "In den Atomen eines Metalltargets mit Ordnungszahl Z = {Z} wird ein K-Elektron herausgeschlagen; ein L-Elektron füllt die Lücke. Welche Energie hat das Kα-Photon, in keV? ") + mnot(w)) },
      { unit: "pm", decimals: 1, vars: { Z: { values: ZS }, lam: "round(10 * 1240000 / (10.2 * (Z - 1) ^ 2)) / 10" }, where: [G3("1240000 / (10.2 * (Z - 1) ^ 2)", 1), ...dist(["lam", "1240000 / (10.2 * Z * Z)", "1240000 / (13.6 * (Z - 1) ^ 2)", "1240 / (10.2 * (Z - 1) ^ 2)"], 1)], answer: "lam", distractors: ["1240000 / (10.2 * Z * Z)", "1240000 / (13.6 * (Z - 1) ^ 2)", "1240 / (10.2 * (Z - 1) ^ 2)"],
        steps: ST2(["E_Kα = 10,2 · {=Z-1}² = {=10.2*(Z-1)^2:0} eV.", "E_Kα = 10.2 · {=Z-1}² = {=10.2*(Z-1)^2:0} eV.", "E_Kα = 10,2 · {=Z-1}² = {=10.2*(Z-1)^2:0} eV."], ["λ = hc/E = 1240 eV·nm / {=10.2*(Z-1)^2:0} eV ≈ {lam} pm.", "λ = hc/E = 1240 eV·nm / {=10.2*(Z-1)^2:0} eV ≈ {lam} pm.", "λ = hc/E = 1240 eV·nm / {=10.2*(Z-1)^2:0} eV ≈ {lam} pm."]),
        figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z, "λ_{Kα} = ?"], alt: FC(f, "Kα dalga boyu", "Kα wavelength", "Kα-Wellenlänge") }),
        text: X((w) => w("Bir X ışını tüpünün anodu atom numarası Z = {Z} olan bir metaldir. Bu metalin Kα çizgisinin dalga boyu kaç pm'dir? ", "The anode of an X-ray tube is a metal with atomic number Z = {Z}. What is the wavelength of this metal's Kα line, in pm? ", "Die Anode einer Röntgenröhre ist ein Metall mit Ordnungszahl Z = {Z}. Welche Wellenlänge hat seine Kα-Linie, in pm? ") + mnot(w)) },
      { unit: "", vars: { Z1: { values: ZS }, Z2: { values: ZS }, o: "round(100 * ((Z2 - 1) / (Z1 - 1)) ^ 2) / 100" }, where: ["Z1 < Z2", G3("((Z2 - 1) / (Z1 - 1)) ^ 2", 2), ...dist(["o", "(Z2 / Z1) ^ 2", "(Z2 - 1) / (Z1 - 1)", "Z2 / Z1"], 2)], answer: "o", distractors: ["(Z2 / Z1) ^ 2", "(Z2 - 1) / (Z1 - 1)", "Z2 / Z1"],
        steps: ST2(["E_Kα ∝ (Z − 1)².", "E_Kα ∝ (Z − 1)².", "E_Kα ∝ (Z − 1)²."], ["E₂/E₁ = ({=Z2-1}/{=Z1-1})² ≈ {o}.", "E₂/E₁ = ({=Z2-1}/{=Z1-1})² ≈ {o}.", "E₂/E₁ = ({=Z2-1}/{=Z1-1})² ≈ {o}."]),
        figure: (v, f) => mosF(f, { ust: ["Z₁ = " + v.Z1, "Z₂ = " + v.Z2, "E₂/E₁ = ?"], alt: FC(f, "iki hedefin karşılaştırması", "two targets compared", "zwei Targets im Vergleich") }),
        text: X((w) => w("Atom numaraları Z₁ = {Z1} ve Z₂ = {Z2} olan iki metal hedeften yayımlanan Kα fotonlarının enerjileri oranı E₂/E₁ kaçtır? (E_Kα ∝ (Z − 1)².)", "What is the ratio E₂/E₁ of the Kα photon energies emitted by two metal targets with atomic numbers Z₁ = {Z1} and Z₂ = {Z2}? (E_Kα ∝ (Z − 1)².)", "Wie groß ist das Verhältnis E₂/E₁ der Kα-Photonenenergien zweier Metalltargets mit Z₁ = {Z1} und Z₂ = {Z2}? (E_Kα ∝ (Z − 1)².)")) },
      { vars: { Z: { values: ZS }, E: "round(13.6 * 8 / 9 * (Z - 1) ^ 2 / 10) / 100" }, where: [G3("13.6 * 8 / 9 * (Z - 1) ^ 2 / 1000", 2), ...dist(["E", "10.2 * (Z - 1) ^ 2 / 1000", "13.6 * (Z - 1) ^ 2 / 1000", "13.6 * 8 / 9 * Z * Z / 1000"], 2)], answer: "E", distractors: ["10.2 * (Z - 1) ^ 2 / 1000", "13.6 * (Z - 1) ^ 2 / 1000", "13.6 * 8 / 9 * Z * Z / 1000"],
        steps: ST2(["Kβ'da boşluğu M kabuğundan (n = 3) gelen elektron doldurur; etkin yük Z − 1 = {=Z-1}.", "For Kβ the vacancy is filled from the M shell (n = 3); effective charge Z − 1 = {=Z-1}.", "Bei Kβ füllt ein Elektron aus der M-Schale (n = 3) die Lücke; effektive Ladung Z − 1 = {=Z-1}."], ["E_Kβ = 13,6 · {=Z-1}² · (1 − 1/9) ≈ {=13.6*8/9*(Z-1)^2:0} eV ≈ {E} keV.", "E_Kβ = 13.6 · {=Z-1}² · (1 − 1/9) ≈ {=13.6*8/9*(Z-1)^2:0} eV ≈ {E} keV.", "E_Kβ = 13,6 · {=Z-1}² · (1 − 1/9) ≈ {=13.6*8/9*(Z-1)^2:0} eV ≈ {E} keV."]),
        figure: (v, f) => mosF(f, { kb: true, ust: ["Z = " + v.Z, "E_{Kβ} = ?"], alt: FC(f, "M kabuğundan geçiş", "transition from the M shell", "Übergang aus der M-Schale") }),
        text: X((w) => w("Atom numarası Z = {Z} olan bir elementin atomunda K kabuğundaki boşluğu M kabuğundan gelen bir elektron dolduruyor. Yayımlanan Kβ fotonunun enerjisi kaç keV'tur? ", "In an atom of an element with atomic number Z = {Z}, a K-shell vacancy is filled by an electron from the M shell. What is the energy of the emitted Kβ photon, in keV? ", "In einem Atom mit Ordnungszahl Z = {Z} füllt ein Elektron aus der M-Schale eine Lücke in der K-Schale. Welche Energie hat das Kβ-Photon, in keV? ") + mnot2(w)) },
      { unit: { tr: "×10¹⁸ Hz", en: "×10¹⁸ Hz", de: "×10¹⁸ Hz" }, vars: { Z: { values: ZS }, fq: "round(100 * 10.2 * (Z - 1) ^ 2 / 4.14e-15 / 1e18) / 100" }, where: [G3("10.2 * (Z - 1) ^ 2 / 4.14e-15 / 1e18", 2), ...dist(["fq", "10.2 * Z * Z / 4.14e-15 / 1e18", "13.6 * (Z - 1) ^ 2 / 4.14e-15 / 1e18", "2 * 10.2 * (Z - 1) ^ 2 / 4.14e-15 / 1e18"], 2)], answer: "fq", distractors: ["10.2 * Z * Z / 4.14e-15 / 1e18", "13.6 * (Z - 1) ^ 2 / 4.14e-15 / 1e18", "2 * 10.2 * (Z - 1) ^ 2 / 4.14e-15 / 1e18"],
        steps: ST2(MS1, ["E = 10,2 · {=Z-1}² = {=10.2*(Z-1)^2:0} eV; f = E/h = {=10.2*(Z-1)^2:0} / 4,14·10⁻¹⁵ ≈ {fq}·10¹⁸ Hz.", "E = 10.2 · {=Z-1}² = {=10.2*(Z-1)^2:0} eV; f = E/h = {=10.2*(Z-1)^2:0} / 4.14·10⁻¹⁵ ≈ {fq}·10¹⁸ Hz.", "E = 10,2 · {=Z-1}² = {=10.2*(Z-1)^2:0} eV; f = E/h = {=10.2*(Z-1)^2:0} / 4,14·10⁻¹⁵ ≈ {fq}·10¹⁸ Hz."]),
        figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z, "f_{Kα} = ?"], alt: FC(f, "Moseley yasası", "Moseley's law", "Moseley-Gesetz") }),
        text: X((w) => w("Moseley, elementlerin Kα çizgisinin frekansının karekökünün atom numarasıyla doğrusal arttığını buldu. Z = {Z} olan bir elementin Kα çizgisinin frekansı kaç ×10¹⁸ Hz'dir? ", "Moseley found that the square root of the Kα frequency rises linearly with atomic number. What is the Kα frequency of an element with Z = {Z}, in units of 10¹⁸ Hz? ", "Moseley fand, dass die Wurzel der Kα-Frequenz linear mit der Ordnungszahl wächst. Welche Kα-Frequenz hat ein Element mit Z = {Z}, in 10¹⁸ Hz? ") + mnot(w)) },
    ],
  });

  QB.add({
    id: "fiz12-atom-moseley-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-moseley", unit: "", decimals: 0,
    scenarios: [
      { vars: { Z: { values: [13, 20, 26, 29, 30, 42, 47] }, E: "round(10.2 * (Z - 1) ^ 2 / 10) / 100" }, where: dist(["Z", "round(sqrt(E * 1000 / 10.2))", "round(sqrt(E * 1000 / 13.6)) + 1", "round(sqrt(E * 1000 / 10.2)) + 2"]), answer: "Z", distractors: ["round(sqrt(E * 1000 / 10.2))", "round(sqrt(E * 1000 / 13.6)) + 1", "round(sqrt(E * 1000 / 10.2)) + 2"],
        steps: ST2(["E_Kα = 10,2·(Z − 1)² ⇒ (Z − 1)² = {E} · 1000 / 10,2 ≈ {=E*1000/10.2:0}.", "E_Kα = 10.2·(Z − 1)² ⇒ (Z − 1)² = {E} · 1000 / 10.2 ≈ {=E*1000/10.2:0}.", "E_Kα = 10,2·(Z − 1)² ⇒ (Z − 1)² = {E} · 1000 / 10,2 ≈ {=E*1000/10.2:0}."], ["Z − 1 ≈ {=Z-1} ⇒ Z = {Z}.", "Z − 1 ≈ {=Z-1} ⇒ Z = {Z}.", "Z − 1 ≈ {=Z-1} ⇒ Z = {Z}."]),
        figure: (v, f) => mosF(f, { cekirdek: "?", ust: ["E_{Kα} = " + f.n(v.E) + " keV", "Z = ?"], alt: FC(f, "bilinmeyen hedef", "unknown target", "unbekanntes Target") }),
        text: X((w) => w("Bir X ışını spektrometresi bilinmeyen bir metal örneğin Kα çizgisinin enerjisini {E} keV ölçüyor. Metalin atom numarası kaçtır? ", "An X-ray spectrometer measures the Kα line of an unknown metal sample at {E} keV. What is the metal's atomic number? ", "Ein Röntgenspektrometer misst die Kα-Linie einer unbekannten Metallprobe bei {E} keV. Welche Ordnungszahl hat das Metall? ") + mnot(w)) },
      { vars: { Z: { values: [13, 20, 26, 29, 30, 42, 47] }, lam: "round(1240000 / (10.2 * (Z - 1) ^ 2))" }, where: dist(["Z", "round(sqrt(1240000 / (10.2 * lam)))", "round(sqrt(1240000 / (13.6 * lam))) + 1", "round(sqrt(1240000 / (10.2 * lam))) + 2"]), answer: "Z", distractors: ["round(sqrt(1240000 / (10.2 * lam)))", "round(sqrt(1240000 / (13.6 * lam))) + 1", "round(sqrt(1240000 / (10.2 * lam))) + 2"],
        steps: ST2(["E = hc/λ = 1240 eV·nm / {lam} pm ≈ {=1240000/lam:0} eV.", "E = hc/λ = 1240 eV·nm / {lam} pm ≈ {=1240000/lam:0} eV.", "E = hc/λ = 1240 eV·nm / {lam} pm ≈ {=1240000/lam:0} eV."], ["(Z − 1)² = {=1240000/lam:0} / 10,2 ≈ {=1240000/lam/10.2:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}.", "(Z − 1)² = {=1240000/lam:0} / 10.2 ≈ {=1240000/lam/10.2:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}.", "(Z − 1)² = {=1240000/lam:0} / 10,2 ≈ {=1240000/lam/10.2:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}."]),
        figure: (v, f) => mosF(f, { cekirdek: "?", ust: ["λ_{Kα} = " + v.lam + " pm", "Z = ?"], alt: FC(f, "dalga boyundan element", "element from wavelength", "Element aus der Wellenlänge") }),
        text: X((w) => w("Bir sanat eserinin boyasında bulunan metalin Kα çizgisinin dalga boyu {lam} pm ölçülüyor. Metalin atom numarası kaçtır? ", "The Kα line of a metal in the paint of an artwork is measured at a wavelength of {lam} pm. What is the metal's atomic number? ", "Die Kα-Linie eines Metalls in der Farbe eines Kunstwerks hat die Wellenlänge {lam} pm. Welche Ordnungszahl hat das Metall? ") + mnot(w)) },
      { vars: { Z1: { values: [13, 20, 29] }, Z: { values: [26, 30, 42, 47] }, o: "round(100 * ((Z - 1) / (Z1 - 1)) ^ 2) / 100" }, where: dist(["Z", "round(Z1 * sqrt(o))", "round((Z1 - 1) * o) + 1", "round((Z1 - 1) * sqrt(o))"]), answer: "Z", distractors: ["round(Z1 * sqrt(o))", "round((Z1 - 1) * o) + 1", "round((Z1 - 1) * sqrt(o))"],
        steps: ST2(["E ∝ (Z − 1)² ⇒ (Z − 1) = (Z₁ − 1)·√(E/E₁) = {=Z1-1} · √{o}.", "E ∝ (Z − 1)² ⇒ (Z − 1) = (Z₁ − 1)·√(E/E₁) = {=Z1-1} · √{o}.", "E ∝ (Z − 1)² ⇒ (Z − 1) = (Z₁ − 1)·√(E/E₁) = {=Z1-1} · √{o}."], ["Z − 1 ≈ {=Z-1} ⇒ Z = {Z}.", "Z − 1 ≈ {=Z-1} ⇒ Z = {Z}.", "Z − 1 ≈ {=Z-1} ⇒ Z = {Z}."]),
        figure: (v, f) => mosF(f, { cekirdek: "?", ust: ["Z₁ = " + v.Z1, "E/E₁ = " + f.n(v.o), "Z = ?"], alt: FC(f, "referans elementle karşılaştırma", "comparison with a reference", "Vergleich mit Referenz") }),
        text: X((w) => w("Bir örneğin Kα fotonlarının enerjisi, Z₁ = {Z1} olan referans elementinkinin {o} katıdır. Örnekteki elementin atom numarası kaçtır? (E_Kα ∝ (Z − 1)².)", "The Kα photons of a sample have {o} times the energy of those of a reference element with Z₁ = {Z1}. What is the atomic number of the element in the sample? (E_Kα ∝ (Z − 1)².)", "Die Kα-Photonen einer Probe haben die {o}-fache Energie derjenigen eines Referenzelements mit Z₁ = {Z1}. Welche Ordnungszahl hat das Element der Probe? (E_Kα ∝ (Z − 1)².)")) },
      { vars: { Z: { values: [13, 20, 26, 29, 30, 42, 47] }, E: "round(13.6 * 8 / 9 * (Z - 1) ^ 2 / 10) / 100" }, where: dist(["Z", "round(sqrt(E * 1000 / 10.2)) + 1", "round(sqrt(E * 1000 / 12.09))", "round(sqrt(E * 1000 / 13.6)) + 1"]), answer: "Z", distractors: ["round(sqrt(E * 1000 / 10.2)) + 1", "round(sqrt(E * 1000 / 12.09))", "round(sqrt(E * 1000 / 13.6)) + 1"],
        steps: ST2(["E_Kβ = 13,6·(Z − 1)²·(8/9) ≈ 12,09·(Z − 1)² eV.", "E_Kβ = 13.6·(Z − 1)²·(8/9) ≈ 12.09·(Z − 1)² eV.", "E_Kβ = 13,6·(Z − 1)²·(8/9) ≈ 12,09·(Z − 1)² eV."], ["(Z − 1)² ≈ {E} · 1000 / 12,09 ≈ {=E*1000/12.09:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}.", "(Z − 1)² ≈ {E} · 1000 / 12.09 ≈ {=E*1000/12.09:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}.", "(Z − 1)² ≈ {E} · 1000 / 12,09 ≈ {=E*1000/12.09:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}."]),
        figure: (v, f) => mosF(f, { kb: true, cekirdek: "?", ust: ["E_{Kβ} = " + f.n(v.E) + " keV", "Z = ?"], alt: FC(f, "Kβ çizgisinden element", "element from the Kβ line", "Element aus der Kβ-Linie") }),
        text: X((w) => w("Bir metal örneğin spektrumunda M → K geçişine karşılık gelen Kβ çizgisi {E} keV'ta görülüyor. Metalin atom numarası kaçtır? ", "In the spectrum of a metal sample the Kβ line, belonging to the M → K transition, appears at {E} keV. What is the metal's atomic number? ", "Im Spektrum einer Metallprobe liegt die Kβ-Linie (Übergang M → K) bei {E} keV. Welche Ordnungszahl hat das Metall? ") + mnot2(w)) },
      { vars: { Z: { values: [13, 20, 26, 29, 30, 42] }, fq: "round(100 * 10.2 * (Z - 1) ^ 2 / 4.14e-15 / 1e18) / 100" }, where: dist(["Z", "round(sqrt(fq * 1e18 * 4.14e-15 / 10.2))", "round(sqrt(fq * 1e18 * 4.14e-15 / 13.6)) + 1", "round(sqrt(fq * 1e18 * 4.14e-15 / 10.2)) + 2"]), answer: "Z", distractors: ["round(sqrt(fq * 1e18 * 4.14e-15 / 10.2))", "round(sqrt(fq * 1e18 * 4.14e-15 / 13.6)) + 1", "round(sqrt(fq * 1e18 * 4.14e-15 / 10.2)) + 2"],
        steps: ST2(["E = h·f = 4,14·10⁻¹⁵ · {fq}·10¹⁸ ≈ {=fq*4140:0} eV.", "E = h·f = 4.14·10⁻¹⁵ · {fq}·10¹⁸ ≈ {=fq*4140:0} eV.", "E = h·f = 4,14·10⁻¹⁵ · {fq}·10¹⁸ ≈ {=fq*4140:0} eV."], ["(Z − 1)² = E / 10,2 ≈ {=fq*4140/10.2:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}.", "(Z − 1)² = E / 10.2 ≈ {=fq*4140/10.2:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}.", "(Z − 1)² = E / 10,2 ≈ {=fq*4140/10.2:0} ⇒ Z − 1 ≈ {=Z-1}, Z = {Z}."]),
        figure: (v, f) => mosF(f, { cekirdek: "?", ust: ["f_{Kα} = " + f.n(v.fq) + "·10¹⁸ Hz", "Z = ?"], alt: FC(f, "Moseley yasası", "Moseley's law", "Moseley-Gesetz") }),
        text: X((w) => w("Moseley'in deneyinde bir elementin Kα çizgisinin frekansı {fq}·10¹⁸ Hz bulunuyor. Elementin atom numarası kaçtır? ", "In Moseley's experiment the Kα frequency of an element is found to be {fq}·10¹⁸ Hz. What is the element's atomic number? ", "In Moseleys Versuch hat die Kα-Linie eines Elements die Frequenz {fq}·10¹⁸ Hz. Welche Ordnungszahl hat das Element? ") + mnot(w)) },
    ],
  });

  QB.add({
    id: "fiz12-atom-moseley-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-moseley", unit: "kV", decimals: 2,
    scenarios: [
      { vars: { Z: { values: ZS }, V: "round(13.6 * (Z - 1) ^ 2 / 10) / 100" }, where: [G3("13.6 * (Z - 1) ^ 2 / 1000", 2), ...dist(["V", "10.2 * (Z - 1) ^ 2 / 1000", "13.6 * Z * Z / 1000", "3.4 * (Z - 1) ^ 2 / 1000"], 2)], answer: "V", distractors: ["10.2 * (Z - 1) ^ 2 / 1000", "13.6 * Z * Z / 1000", "3.4 * (Z - 1) ^ 2 / 1000"],
        steps: ST2(["Kα çıkması için önce bir K elektronu sökülmeli: gereken enerji |E₁| = 13,6·(Z − 1)² = {=13.6*(Z-1)^2:0} eV.", "For Kα a K electron must first be removed: required energy |E₁| = 13.6·(Z − 1)² = {=13.6*(Z-1)^2:0} eV.", "Für Kα muss zuerst ein K-Elektron entfernt werden: nötige Energie |E₁| = 13,6·(Z − 1)² = {=13.6*(Z-1)^2:0} eV."], ["Elektronlar e·V kinetik enerji kazanır: V_min ≈ {V} kV. (Kα fotonunun enerjisi yetmez; K elektronunu tümden sökmek gerekir.)", "The electrons gain e·V of kinetic energy: V_min ≈ {V} kV. (The Kα photon energy is not enough; the K electron must be removed completely.)", "Die Elektronen gewinnen e·V: V_min ≈ {V} kV. (Die Kα-Energie reicht nicht; das K-Elektron muss ganz entfernt werden.)"]),
        figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z, "V_{min} = ?"], alt: FC(f, "Kα üretmek için en küçük gerilim", "minimum voltage for Kα", "Mindestspannung für Kα") }),
        text: X((w) => w("Anodu atom numarası Z = {Z} olan metalden yapılmış bir X ışını tüpünde Kα çizgisinin görülebilmesi için tüpe uygulanması gereken en küçük gerilim kaç kV'tur? ", "In an X-ray tube whose anode is a metal with Z = {Z}, what is the smallest tube voltage, in kV, at which the Kα line can appear? ", "Welche kleinste Röhrenspannung in kV braucht eine Röntgenröhre mit Anode aus einem Metall mit Z = {Z}, damit die Kα-Linie erscheint? ") + mnot2(w)) },
      { unit: "", decimals: 0, vars: { Z1: { values: [20, 26, 29] }, Z2: { values: [30, 42, 47] }, E1: "round(10.2 * (Z1 - 1) ^ 2 / 10) / 100", E2: "round(10.2 * (Z2 - 1) ^ 2 / 10) / 100", dZ: "Z2 - Z1" }, where: dist(["dZ", "round(sqrt((E2 - E1) * 1000 / 10.2))", "round(sqrt(E2 * 1000 / 10.2)) - round(sqrt(E1 * 1000 / 10.2)) + 2", "round((E2 - E1) * 10)"]), answer: "dZ", distractors: ["round(sqrt((E2 - E1) * 1000 / 10.2))", "round(sqrt(E2 * 1000 / 10.2)) - round(sqrt(E1 * 1000 / 10.2)) + 2", "round((E2 - E1) * 10)"],
        steps: ST2(["Her çizgiden ayrı ayrı: Z − 1 = √(E / 10,2 eV) ⇒ Z₁ = {Z1}, Z₂ = {Z2}.", "From each line separately: Z − 1 = √(E / 10.2 eV) ⇒ Z₁ = {Z1}, Z₂ = {Z2}.", "Aus jeder Linie einzeln: Z − 1 = √(E / 10,2 eV) ⇒ Z₁ = {Z1}, Z₂ = {Z2}."], ["Fark: Z₂ − Z₁ = {dZ}. (Enerji farkından tek kök almak yanlış olur; E, (Z − 1)² ile orantılıdır.)", "Difference: Z₂ − Z₁ = {dZ}. (Taking one root of the energy difference is wrong; E goes as (Z − 1)².)", "Differenz: Z₂ − Z₁ = {dZ}. (Eine Wurzel aus der Energiedifferenz ist falsch; E ∝ (Z − 1)².)"]),
        figure: (v, f) => mosF(f, { cekirdek: "?", ust: ["E₁ = " + f.n(v.E1) + " keV", "E₂ = " + f.n(v.E2) + " keV", "Z₂ − Z₁ = ?"], alt: FC(f, "alaşımın iki Kα çizgisi", "two Kα lines of an alloy", "zwei Kα-Linien einer Legierung") }),
        text: X((w) => w("Bir alaşımın X ışını spektrumunda iki Kα çizgisi {E1} keV ve {E2} keV'ta görülüyor. Alaşımdaki iki elementin atom numaraları farkı kaçtır? ", "The X-ray spectrum of an alloy shows two Kα lines, at {E1} keV and {E2} keV. What is the difference of the atomic numbers of the two elements in the alloy? ", "Das Röntgenspektrum einer Legierung zeigt zwei Kα-Linien bei {E1} keV und {E2} keV. Wie groß ist die Differenz der Ordnungszahlen der beiden Elemente? ") + mnot(w)) },
      { unit: "pm", decimals: 1, vars: { ZA: { values: [29, 30] }, ZB: { values: [13, 20, 42, 47] }, lA: "round(1240000 / (10.2 * (ZA - 1) ^ 2) * 10) / 10", lB: "round(10 * lA * ((ZA - 1) / (ZB - 1)) ^ 2) / 10" }, where: [G3("lA * ((ZA - 1) / (ZB - 1)) ^ 2", 1), ...dist(["lB", "lA * (ZA / ZB) ^ 2", "lA * (ZB - 1) ^ 2 / (ZA - 1) ^ 2", "lA * (ZA - 1) / (ZB - 1)"], 1)], answer: "lB", distractors: ["lA * (ZA / ZB) ^ 2", "lA * (ZB - 1) ^ 2 / (ZA - 1) ^ 2", "lA * (ZA - 1) / (ZB - 1)"],
        steps: ST2(["λ ∝ 1/E ∝ 1/(Z − 1)².", "λ ∝ 1/E ∝ 1/(Z − 1)².", "λ ∝ 1/E ∝ 1/(Z − 1)²."], ["λ_B = λ_A · ({=ZA-1}/{=ZB-1})² = {lA} · ({=ZA-1}/{=ZB-1})² ≈ {lB} pm.", "λ_B = λ_A · ({=ZA-1}/{=ZB-1})² = {lA} · ({=ZA-1}/{=ZB-1})² ≈ {lB} pm.", "λ_B = λ_A · ({=ZA-1}/{=ZB-1})² = {lA} · ({=ZA-1}/{=ZB-1})² ≈ {lB} pm."]),
        figure: (v, f) => mosF(f, { ust: ["Z_{A} = " + v.ZA + ", λ_{A} = " + f.n(v.lA) + " pm", "Z_{B} = " + v.ZB, "λ_{B} = ?"], alt: FC(f, "iki anot", "two anodes", "zwei Anoden") }),
        text: X((w) => w("Z = {ZA} olan bir anodun Kα çizgisinin dalga boyu {lA} pm'dir. Anot Z = {ZB} olan bir metalle değiştirilirse yeni Kα dalga boyu kaç pm olur? ", "The Kα line of an anode with Z = {ZA} has a wavelength of {lA} pm. If the anode is replaced by a metal with Z = {ZB}, what is the new Kα wavelength, in pm? ", "Die Kα-Linie einer Anode mit Z = {ZA} hat {lA} pm. Wie groß ist die neue Kα-Wellenlänge in pm, wenn die Anode durch ein Metall mit Z = {ZB} ersetzt wird? ")) },
      { unit: "eV", decimals: 0, vars: { Z: { values: ZS }, dE: "round(13.6 * (Z - 1) ^ 2 * (1 / 4 - 1 / 9))" }, where: dist(["dE", "13.6 * (Z - 1) ^ 2 * (1 / 4)", "13.6 * Z * Z * (1 / 4 - 1 / 9)", "13.6 * (Z - 1) ^ 2 * (1 - 1 / 9)"]), answer: "dE", distractors: ["13.6 * (Z - 1) ^ 2 * (1 / 4)", "13.6 * Z * Z * (1 / 4 - 1 / 9)", "13.6 * (Z - 1) ^ 2 * (1 - 1 / 9)"],
        steps: ST2(["E_Kα = 13,6(Z − 1)²(1 − 1/4), E_Kβ = 13,6(Z − 1)²(1 − 1/9).", "E_Kα = 13.6(Z − 1)²(1 − 1/4), E_Kβ = 13.6(Z − 1)²(1 − 1/9).", "E_Kα = 13,6(Z − 1)²(1 − 1/4), E_Kβ = 13,6(Z − 1)²(1 − 1/9)."], ["E_Kβ − E_Kα = 13,6 · {=Z-1}² · (1/4 − 1/9) ≈ {dE} eV.", "E_Kβ − E_Kα = 13.6 · {=Z-1}² · (1/4 − 1/9) ≈ {dE} eV.", "E_Kβ − E_Kα = 13,6 · {=Z-1}² · (1/4 − 1/9) ≈ {dE} eV."]),
        figure: (v, f) => mosF(f, { kb: true, ust: ["Z = " + v.Z, "E_{Kβ} − E_{Kα} = ?"], alt: FC(f, "iki çizgi arası", "gap between two lines", "Abstand zweier Linien") }),
        text: X((w) => w("Z = {Z} olan bir elementin Kβ ve Kα çizgilerinin foton enerjileri farkı kaç eV'tur? ", "By how many eV do the photon energies of the Kβ and Kα lines of an element with Z = {Z} differ? ", "Um wie viele eV unterscheiden sich die Photonenenergien der Kβ- und Kα-Linie eines Elements mit Z = {Z}? ") + mnot2(w)) },
      { unit: "", decimals: 0, vars: { V: { values: [5, 10, 15, 20, 25] }, Zm: "floor(sqrt(V * 1000 / 13.6)) + 1" }, where: [`abs(sqrt(V * 1000 / 13.6) - round(sqrt(V * 1000 / 13.6))) > 0.05`, ...dist(["Zm", "floor(sqrt(V * 1000 / 10.2)) + 1", "floor(sqrt(V * 1000 / 13.6))", "floor(sqrt(V * 1000 / 13.6)) + 2"])], answer: "Zm", distractors: ["floor(sqrt(V * 1000 / 10.2)) + 1", "floor(sqrt(V * 1000 / 13.6))", "floor(sqrt(V * 1000 / 13.6)) + 2"],
        steps: ST2(["K elektronunu sökmek için 13,6·(Z − 1)² ≤ e·V = {V}000 eV olmalı ⇒ Z − 1 ≤ √({V}000 / 13,6) ≈ {=sqrt(V*1000/13.6):2}.", "To remove a K electron, 13.6·(Z − 1)² ≤ e·V = {V}000 eV ⇒ Z − 1 ≤ √({V}000 / 13.6) ≈ {=sqrt(V*1000/13.6):2}.", "Zum Entfernen eines K-Elektrons muss 13,6·(Z − 1)² ≤ e·V = {V}000 eV sein ⇒ Z − 1 ≤ √({V}000 / 13,6) ≈ {=sqrt(V*1000/13.6):2}."], ["En büyük tam sayı: Z − 1 = {=Zm-1} ⇒ Z = {Zm}.", "Largest integer: Z − 1 = {=Zm-1} ⇒ Z = {Zm}.", "Größte ganze Zahl: Z − 1 = {=Zm-1} ⇒ Z = {Zm}."]),
        figure: (v, f) => mosF(f, { cekirdek: "?", ust: ["V = " + v.V + " kV", "Z_{max} = ?"], alt: FC(f, "hangi anotlar Kα verir?", "which anodes give Kα?", "welche Anoden liefern Kα?") }),
        text: X((w) => w("Bir X ışını tüpü {V} kV gerilimle çalışıyor. Bu gerilimde Kα çizgisi oluşturabilecek anot metallerinden atom numarası en büyük olanınki kaçtır? ", "An X-ray tube runs at {V} kV. Among anode metals that can produce a Kα line at this voltage, what is the largest possible atomic number? ", "Eine Röntgenröhre arbeitet mit {V} kV. Welche größte Ordnungszahl kann ein Anodenmetall haben, das bei dieser Spannung noch eine Kα-Linie erzeugt? ") + mnot2(w)) },
    ],
  });

  QB.add({
    id: "fiz12-atom-moseley-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-moseley", type: "yazili",
    vars: { Z: { values: ZS }, E: "round(10.2 * (Z - 1) ^ 2 / 10) / 100", lam: "round(10 * 1240000 / (10.2 * (Z - 1) ^ 2)) / 10" },
    where: [G3("10.2 * (Z - 1) ^ 2 / 1000", 2), G3("1240000 / (10.2 * (Z - 1) ^ 2)", 1)],
    parts: [
      P("keV", "E", 2, ["Kα fotonunun enerjisi kaç keV'tur?", "What is the energy of the Kα photon, in keV?", "Welche Energie hat das Kα-Photon, in keV?"], ["E = 10,2 · (Z − 1)² = 10,2 · {=Z-1}² eV ≈ {E} keV.", "E = 10.2 · (Z − 1)² = 10.2 · {=Z-1}² eV ≈ {E} keV.", "E = 10,2 · (Z − 1)² = 10,2 · {=Z-1}² eV ≈ {E} keV."]),
      P("pm", "lam", 1, ["Kα çizgisinin dalga boyu kaç pm'dir?", "What is the wavelength of the Kα line, in pm?", "Welche Wellenlänge hat die Kα-Linie, in pm?"], ["λ = 1240 eV·nm / ({=10.2*(Z-1)^2:0} eV) ≈ {lam} pm.", "λ = 1240 eV·nm / ({=10.2*(Z-1)^2:0} eV) ≈ {lam} pm.", "λ = 1240 eV·nm / ({=10.2*(Z-1)^2:0} eV) ≈ {lam} pm."]),
      SEL(["Daha büyük atom numaralı bir anot kullanılırsa Kα dalga boyu nasıl değişir?", "If an anode with a larger atomic number is used, how does the Kα wavelength change?", "Wie ändert sich die Kα-Wellenlänge bei einer Anode mit größerer Ordnungszahl?"], "1240000 / (10.2 * (Z - 1) ^ 2)", "1240000 / (10.2 * Z ^ 2)", ["E ∝ (Z − 1)² büyür, λ = hc/E küçülür; dalga boyu azalır.", "E ∝ (Z − 1)² grows, so λ = hc/E gets smaller; the wavelength decreases.", "E ∝ (Z − 1)² wächst, λ = hc/E wird kleiner; die Wellenlänge nimmt ab."]),
    ],
    scenarios: [
      { figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z], alt: FC(f, "X ışını tüpü anodu", "X-ray tube anode", "Röntgenröhrenanode") }), text: X((w) => w("Bir X ışını tüpünün anodu atom numarası Z = {Z} olan bir metaldir; hızlı elektronlar anot atomlarının K kabuğundan elektron söküyor. ", "The anode of an X-ray tube is a metal with atomic number Z = {Z}; fast electrons knock electrons out of the K shell of the anode atoms. ", "Die Anode einer Röntgenröhre ist ein Metall mit Z = {Z}; schnelle Elektronen schlagen K-Elektronen aus den Anodenatomen. ") + mnot(w)) },
      { figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z], alt: FC(f, "XRF cihazı", "XRF analyser", "RFA-Gerät") }), text: X((w) => w("Elle taşınan bir X ışını floresans (XRF) cihazı, bir hurda metal parçasında atom numarası Z = {Z} olan elementi arıyor. ", "A handheld X-ray fluorescence (XRF) analyser looks for the element with atomic number Z = {Z} in a piece of scrap metal. ", "Ein Hand-Röntgenfluoreszenzgerät (RFA) sucht in einem Schrottstück nach dem Element mit Z = {Z}. ") + mnot(w)) },
      { figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z], alt: FC(f, "Moseley'in deneyi", "Moseley's experiment", "Moseleys Versuch") }), text: X((w) => w("1913'te Moseley, farklı elementlerin Kα çizgilerini ölçerek periyodik tabloyu atom numarasına göre düzenledi. Atom numarası Z = {Z} olan bir element için: ", "In 1913 Moseley measured the Kα lines of different elements and ordered the periodic table by atomic number. For an element with atomic number Z = {Z}: ", "1913 ordnete Moseley das Periodensystem nach Ordnungszahlen, indem er Kα-Linien maß. Für ein Element mit Z = {Z}: ") + mnot(w)) },
      { figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z], alt: FC(f, "uzay sondası", "space probe", "Raumsonde") }), text: X((w) => w("Bir Mars aracındaki X ışını spektrometresi kayalarda atom numarası Z = {Z} olan elementin izini sürüyor. ", "The X-ray spectrometer on a Mars rover traces the element with atomic number Z = {Z} in rocks. ", "Das Röntgenspektrometer eines Marsrovers sucht im Gestein nach dem Element mit Z = {Z}. ") + mnot(w)) },
      { figure: (v, f) => mosF(f, { ust: ["Z = " + v.Z], alt: FC(f, "kalite kontrol", "quality control", "Qualitätskontrolle") }), text: X((w) => w("Bir fabrikada kalite kontrol için kullanılan X ışını cihazı, ürünlerde atom numarası Z = {Z} olan metalin Kα çizgisini izliyor. ", "An X-ray device used for quality control in a factory watches the Kα line of the metal with atomic number Z = {Z} in the products. ", "Ein Röntgengerät zur Qualitätskontrolle in einer Fabrik beobachtet die Kα-Linie des Metalls mit Z = {Z}. ") + mnot(w)) },
    ],
  });
  // =====================================================================================
  // Aile "a12-aktivite": radyoaktif aktivite A = λ·N, λ = ln2/T½ ≈ 0,693/T½, A(t) = A₀·(1/2)^(t/T½)
  // =====================================================================================
  // aktF: aktivite–zaman eğrisi; o: {nT: gösterilen yarı ömür sayısı, isaret: [t/T, etiket], ust: [], alt}
  const aktF = (f, o) => {
    const s = f.svg(340, 206), x0 = 40, y0 = 160, W = 190, Hh = 120, n = o.nT || 4;
    s.add(f.arrow(x0, y0, x0 + W + 16, y0, "ln", 6), f.arrow(x0, y0, x0, y0 - Hh - 16, "ln", 6), H(f, x0 + W + 18, y0 - 10, "t", { size: 11 }), H(f, x0 - 6, y0 - Hh - 18, "A", { size: 11, a: "end" }));
    let d = ""; for (let i = 0; i <= 60; i++) { const u = i / 60 * n, x = x0 + W * u / n, y = y0 - Hh * Math.pow(0.5, u); d += (i ? " L " : "M ") + x.toFixed(1) + " " + y.toFixed(1); }
    s.add(f.path(d, "acc"));
    for (let k = 1; k <= n; k++) { const x = x0 + W * k / n; s.add(f.line(x, y0 - 3, x, y0 + 3, "ln"), f.text(x, y0 + 14, k === 1 ? "T½" : k + "T½", { size: 9 })); }
    s.add(H(f, x0 - 6, y0 - Hh, o.a0 || "A₀", { size: 10, a: "end" }));
    (o.isaret || []).forEach(([u, et]) => { const x = x0 + W * u / n, y = y0 - Hh * Math.pow(0.5, u); s.add(f.circle(x, y, 3.5, "obj"), f.line(x, y, x, y0, "dash"), H(f, x + 6, y - 8, et, { size: 10, a: "start" })); });
    (o.ust || []).forEach((t, i) => s.add(H(f, 334, 20 + 20 * i, t, { a: "end", size: 11 })));
    if (o.alt) s.add(H(f, 8, 196, o.alt, { a: "start", size: 11, cls: "mut" }));
    return s;
  };
  const ANOT = ["(λ = ln 2 / T½ ≈ 0,693 / T½; A = λ·N.)", "(λ = ln 2 / T½ ≈ 0.693 / T½; A = λ·N.)", "(λ = ln 2 / T½ ≈ 0,693 / T½; A = λ·N.)"];
  const anot = (w) => w(...ANOT);
  const HA = (e, k) => `abs(${Math.pow(10, k)} * (${e}) - floor(${Math.pow(10, k)} * (${e})) - 0.5) > 0.03`;
  const ST4 = (...a) => X((w) => a.map((x) => w(...x)));

  QB.add({
    id: "fiz12-atom-aktivite-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-aktivite", unit: "kBq", decimals: 1,
    scenarios: [
      { vars: { A0: { values: [800, 960, 1200, 1600] }, T: { values: [6, 8] }, n: { values: [2, 3, 4] }, t: "n * T", A: "A0 / 2 ^ n" }, where: dist(["A", "A0 / (2 * n)", "A0 / 2 ^ (n - 1)", "A0 - A0 * n / 8"], 1), answer: "A", distractors: ["A0 / (2 * n)", "A0 / 2 ^ (n - 1)", "A0 - A0 * n / 8"],
        steps: ST4(["t/T½ = {t}/{T} = {n} yarı ömür.", "t/T½ = {t}/{T} = {n} half-lives.", "t/T½ = {t}/{T} = {n} Halbwertszeiten."], ["A = A₀/2ⁿ = {A0}/2^{n} = {A} kBq.", "A = A₀/2ⁿ = {A0}/2^{n} = {A} kBq.", "A = A₀/2ⁿ = {A0}/2^{n} = {A} kBq."]),
        figure: (v, f) => aktF(f, { isaret: [[v.n, "A = ?"]], ust: ["A₀ = " + v.A0 + " kBq", "T½ = " + v.T + " saat", "t = " + v.t + " saat"].map((x) => x.replace("saat", FC(f, "saat", "h", "h"))), alt: FC(f, "aktivitenin azalması", "decrease of activity", "Abnahme der Aktivität") }),
        text: X((w) => w("Yarı ömrü {T} saat olan bir radyoaktif örneğin aktivitesi başlangıçta {A0} kBq'dir. {t} saat sonra aktivitesi kaç kBq olur?", "A radioactive sample with a half-life of {T} hours initially has an activity of {A0} kBq. What is its activity, in kBq, after {t} hours?", "Eine radioaktive Probe mit {T} h Halbwertszeit hat anfangs {A0} kBq. Wie groß ist ihre Aktivität nach {t} Stunden, in kBq?")) },
      { unit: { tr: "×10¹⁰ Bq", en: "×10¹⁰ Bq", de: "×10¹⁰ Bq" }, decimals: 2, vars: { N: { values: [1, 2, 5] }, T: { values: [2, 5, 10] }, A: "round(100 * 0.693 * N * 1e16 / (T * 3600) / 1e10) / 100" }, where: [HA("0.693 * N * 1e16 / (T * 3600) / 1e10", 2), ...dist(["A", "N * 1e16 / (T * 3600) / 1e10", "0.693 * N * 1e16 / T / 1e10", "0.693 * N * 1e16 * T * 3600 / 1e20"], 2)], answer: "A", distractors: ["N * 1e16 / (T * 3600) / 1e10", "0.693 * N * 1e16 / T / 1e10", "0.693 * N * 1e16 * T * 3600 / 1e20"],
        steps: ST4(["λ = 0,693/T½ = 0,693 / ({T} · 3600 s) ≈ {=0.693/(T*3600)*1e5:3}·10⁻⁵ s⁻¹.", "λ = 0.693/T½ = 0.693 / ({T} · 3600 s) ≈ {=0.693/(T*3600)*1e5:3}·10⁻⁵ s⁻¹.", "λ = 0,693/T½ = 0,693 / ({T} · 3600 s) ≈ {=0.693/(T*3600)*1e5:3}·10⁻⁵ s⁻¹."], ["A = λ·N = {=0.693/(T*3600)*1e5:3}·10⁻⁵ · {N}·10¹⁶ ≈ {A}·10¹⁰ Bq.", "A = λ·N = {=0.693/(T*3600)*1e5:3}·10⁻⁵ · {N}·10¹⁶ ≈ {A}·10¹⁰ Bq.", "A = λ·N = {=0.693/(T*3600)*1e5:3}·10⁻⁵ · {N}·10¹⁶ ≈ {A}·10¹⁰ Bq."]),
        figure: (v, f) => aktF(f, { isaret: [[0, "A = ?"]], ust: ["N = " + v.N + "·10¹⁶", "T½ = " + v.T + " " + FC(f, "saat", "h", "h")], alt: FC(f, "çekirdek sayısından aktivite", "activity from the number of nuclei", "Aktivität aus der Kernzahl") }),
        text: X((w) => w("Bir örnekte yarı ömrü {T} saat olan {N}·10¹⁶ radyoaktif çekirdek var. Örneğin aktivitesi kaç ×10¹⁰ Bq'dir? ", "A sample contains {N}·10¹⁶ radioactive nuclei with a half-life of {T} hours. What is its activity, in units of 10¹⁰ Bq? ", "Eine Probe enthält {N}·10¹⁶ radioaktive Kerne mit {T} h Halbwertszeit. Wie groß ist ihre Aktivität, in 10¹⁰ Bq? ") + anot(w)) },
      { unit: { tr: "×10⁻⁶ s⁻¹", en: "×10⁻⁶ s⁻¹", de: "×10⁻⁶ s⁻¹" }, decimals: 2, vars: { T: { values: [2, 6, 8, 12] }, lam: "round(100 * 0.693 / (T * 86400) * 1e6) / 100" }, where: [HA("0.693 / (T * 86400) * 1e6", 2), ...dist(["lam", "0.693 / (T * 3600) * 1e6", "1 / (T * 86400) * 1e6", "0.693 / T"], 2)], answer: "lam", distractors: ["0.693 / (T * 3600) * 1e6", "1 / (T * 86400) * 1e6", "0.693 / T"],
        steps: ST4(["T½ = {T} gün = {T} · 86400 s.", "T½ = {T} days = {T} · 86400 s.", "T½ = {T} Tage = {T} · 86400 s."], ["λ = 0,693/T½ ≈ {lam}·10⁻⁶ s⁻¹.", "λ = 0.693/T½ ≈ {lam}·10⁻⁶ s⁻¹.", "λ = 0,693/T½ ≈ {lam}·10⁻⁶ s⁻¹."]),
        figure: (v, f) => aktF(f, { ust: ["T½ = " + v.T + " " + FC(f, "gün", "d", "d"), "λ = ?"], alt: FC(f, "bozunma sabiti", "decay constant", "Zerfallskonstante") }),
        text: X((w) => w("Yarı ömrü {T} gün olan bir radyoizotopun bozunma sabiti kaç ×10⁻⁶ s⁻¹'dir? ", "What is the decay constant of a radioisotope with a half-life of {T} days, in units of 10⁻⁶ s⁻¹? ", "Wie groß ist die Zerfallskonstante eines Radioisotops mit {T} d Halbwertszeit, in 10⁻⁶ s⁻¹? ") + anot(w)) },
      { unit: "%", decimals: 2, vars: { n: { values: [3, 4, 5, 6] }, p: "round(10000 / 2 ^ n) / 100" }, where: dist(["p", "100 / (2 * n)", "100 - 100 / 2 ^ n", "100 / n"], 2), answer: "p", distractors: ["100 / (2 * n)", "100 - 100 / 2 ^ n", "100 / n"],
        steps: ST4(["Her yarı ömürde aktivite yarıya iner.", "The activity halves every half-life.", "Die Aktivität halbiert sich in jeder Halbwertszeit."], ["{n} yarı ömür sonra A/A₀ = 1/2^{n} ⇒ yüzde {p}.", "After {n} half-lives A/A₀ = 1/2^{n} ⇒ {p}%.", "Nach {n} Halbwertszeiten A/A₀ = 1/2^{n} ⇒ {p} %."]),
        figure: (v, f) => aktF(f, { nT: Math.max(4, v.n), isaret: [[v.n, "?"]], ust: ["t = " + v.n + "T½", "A/A₀ = ?"], alt: FC(f, "kalan aktivite", "remaining activity", "verbleibende Aktivität") }),
        text: X((w) => w("Bir radyoaktif kaynağın aktivitesi {n} yarı ömür sonra başlangıçtaki değerinin yüzde kaçına iner?", "After {n} half-lives, what percentage of its initial value does the activity of a radioactive source fall to?", "Auf wie viel Prozent des Anfangswerts sinkt die Aktivität einer radioaktiven Quelle nach {n} Halbwertszeiten?")) },
      { unit: { tr: "gün", en: "days", de: "Tage" }, decimals: 0, vars: { T: { values: [3, 5, 8, 14] }, n: { values: [2, 3, 4] }, k: "2 ^ n", t: "n * T" }, where: dist(["t", "k * T", "T * n / 2", "(n + 1) * T"]), answer: "t", distractors: ["k * T", "T * n / 2", "(n + 1) * T"],
        steps: ST4(["A/A₀ = 1/{k} = (1/2)^{n} ⇒ {n} yarı ömür.", "A/A₀ = 1/{k} = (1/2)^{n} ⇒ {n} half-lives.", "A/A₀ = 1/{k} = (1/2)^{n} ⇒ {n} Halbwertszeiten."], ["t = {n} · {T} = {t} gün.", "t = {n} · {T} = {t} days.", "t = {n} · {T} = {t} Tage."]),
        figure: (v, f) => aktF(f, { isaret: [[v.n, "A₀/" + v.k]], ust: ["T½ = " + v.T + " " + FC(f, "gün", "d", "d"), "t = ?"], alt: FC(f, "aktivitenin düşme süresi", "time for the activity to fall", "Zeit bis zum Abfall") }),
        text: X((w) => w("Yarı ömrü {T} gün olan bir izotopun aktivitesi başlangıç değerinin 1/{k} kadarına kaç günde iner?", "How many days does it take for the activity of an isotope with a half-life of {T} days to fall to 1/{k} of its initial value?", "In wie vielen Tagen sinkt die Aktivität eines Isotops mit {T} d Halbwertszeit auf 1/{k} des Anfangswerts?")) },
    ],
  });

  QB.add({
    id: "fiz12-atom-aktivite-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-aktivite", unit: { tr: "saat", en: "hours", de: "Stunden" }, decimals: 1,
    scenarios: [
      { vars: { T: { values: [2, 3, 5, 6] }, n: { values: [2, 3] }, t: "n * T", A1: { values: [640, 960] }, A2: "A1 / 2 ^ n", Tc: "T" }, where: dist(["Tc", "t / n / 2", "t * n", "t / (2 ^ n)"], 1), answer: "Tc", distractors: ["t / n / 2", "t * n", "t / (2 ^ n)"],
        steps: ST4(["A₁/A₂ = {A1}/{A2} = {=2^n} = 2^{n} ⇒ {t} saatte {n} yarı ömür geçmiş.", "A₁/A₂ = {A1}/{A2} = {=2^n} = 2^{n} ⇒ {n} half-lives in {t} hours.", "A₁/A₂ = {A1}/{A2} = {=2^n} = 2^{n} ⇒ {n} Halbwertszeiten in {t} Stunden."], ["T½ = {t}/{n} = {Tc} saat.", "T½ = {t}/{n} = {Tc} hours.", "T½ = {t}/{n} = {Tc} Stunden."]),
        figure: (v, f) => aktF(f, { isaret: [[0, v.A1 + " Bq"], [v.n, v.A2 + " Bq"]], ust: ["Δt = " + v.t + " " + FC(f, "saat", "h", "h"), "T½ = ?"], alt: FC(f, "iki ölçümden yarı ömür", "half-life from two readings", "Halbwertszeit aus zwei Messungen") }),
        text: X((w) => w("Bir Geiger sayacı radyoaktif bir örneğin aktivitesini önce {A1} Bq, {t} saat sonra {A2} Bq ölçüyor. Örneğin yarı ömrü kaç saattir?", "A Geiger counter measures the activity of a radioactive sample as {A1} Bq and, {t} hours later, as {A2} Bq. What is the sample's half-life, in hours?", "Ein Geigerzähler misst eine Aktivität von {A1} Bq und {t} Stunden später {A2} Bq. Wie groß ist die Halbwertszeit, in Stunden?")) },
      { unit: { tr: "×10¹⁴", en: "×10¹⁴", de: "×10¹⁴" }, decimals: 2, vars: { A: { values: [2, 5, 8] }, T: { values: [6, 8, 12] }, N: "round(100 * A * 1e10 * T * 3600 / 0.693 / 1e14) / 100" }, where: [HA("A * 1e10 * T * 3600 / 0.693 / 1e14", 2), ...dist(["N", "A * 1e10 * T * 3600 / 1e14", "A * 1e10 * T / 0.693 / 1e14 * 1000", "A * 1e10 * 0.693 * T * 3600 / 1e14"], 2)], answer: "N", distractors: ["A * 1e10 * T * 3600 / 1e14", "A * 1e10 * T / 0.693 / 1e14 * 1000", "A * 1e10 * 0.693 * T * 3600 / 1e14"],
        steps: ST4(["λ = 0,693 / ({T} · 3600 s).", "λ = 0.693 / ({T} · 3600 s).", "λ = 0,693 / ({T} · 3600 s)."], ["N = A/λ = {A}·10¹⁰ · {T} · 3600 / 0,693 ≈ {N}·10¹⁴.", "N = A/λ = {A}·10¹⁰ · {T} · 3600 / 0.693 ≈ {N}·10¹⁴.", "N = A/λ = {A}·10¹⁰ · {T} · 3600 / 0,693 ≈ {N}·10¹⁴."]),
        figure: (v, f) => aktF(f, { isaret: [[0, "A = " + v.A + "·10¹⁰ Bq"]], ust: ["T½ = " + v.T + " " + FC(f, "saat", "h", "h"), "N = ?"], alt: FC(f, "aktiviteden çekirdek sayısı", "nuclei from activity", "Kernzahl aus der Aktivität") }),
        text: X((w) => w("Yarı ömrü {T} saat olan bir izotop içeren bir örneğin aktivitesi {A}·10¹⁰ Bq'dir. Örnekte kaç ×10¹⁴ radyoaktif çekirdek vardır? ", "A sample containing an isotope with a half-life of {T} hours has an activity of {A}·10¹⁰ Bq. How many radioactive nuclei does it contain, in units of 10¹⁴? ", "Eine Probe mit einem Isotop von {T} h Halbwertszeit hat {A}·10¹⁰ Bq. Wie viele radioaktive Kerne enthält sie, in 10¹⁴? ") + anot(w)) },
      { unit: "MBq", decimals: 0, vars: { A: { values: [50, 75, 100] }, T: { values: [6] }, n: { values: [2, 3, 4] }, t: "n * T", A0: "A * 2 ^ n" }, where: dist(["A0", "A * 2 * n", "A * 2 ^ (n - 1)", "A + A * n / 2"]), answer: "A0", distractors: ["A * 2 * n", "A * 2 ^ (n - 1)", "A + A * n / 2"],
        steps: ST4(["t = {t} saat = {n} yarı ömür (T½ = 6 saat).", "t = {t} hours = {n} half-lives (T½ = 6 h).", "t = {t} h = {n} Halbwertszeiten (T½ = 6 h)."], ["A₀ = A · 2^{n} = {A} · {=2^n} = {A0} MBq.", "A₀ = A · 2^{n} = {A} · {=2^n} = {A0} MBq.", "A₀ = A · 2^{n} = {A} · {=2^n} = {A0} MBq."]),
        figure: (v, f) => aktF(f, { a0: "A₀ = ?", isaret: [[v.n, v.A + " MBq"]], ust: ["T½ = 6 " + FC(f, "saat", "h", "h"), "t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "teknesyum-99m hazırlığı", "preparing technetium-99m", "Technetium-99m vorbereiten") }),
        text: X((w) => w("Bir hastanın taramasında enjeksiyon anında {A} MBq aktiviteli teknesyum-99m (T½ = 6 saat) gerekiyor. Doz enjeksiyondan {t} saat önce hazırlanacaksa hazırlandığı anda aktivitesi kaç MBq olmalıdır?", "A patient's scan needs technetium-99m (T½ = 6 hours) with an activity of {A} MBq at the moment of injection. If the dose is prepared {t} hours before the injection, what must its activity be when prepared, in MBq?", "Für einen Scan braucht man bei der Injektion {A} MBq Technetium-99m (T½ = 6 h). Wird die Dosis {t} Stunden vorher vorbereitet, welche Aktivität muss sie dann haben, in MBq?")) },
      { unit: "ng", decimals: 1, vars: { A: { values: [100, 200, 400] }, Nc: "A * 1e6 * 8 * 86400 / 0.693", m: "round(10 * Nc * 131 / 6e23 * 1e9) / 10" }, where: [HA("Nc * 131 / 6e23 * 1e9", 1), ...dist(["m", "Nc / 6e23 * 1e9", "A * 1e6 * 8 * 86400 * 131 / 6e23 * 1e9", "Nc * 131 / 6e23 * 1e6"], 1)], answer: "m", distractors: ["Nc / 6e23 * 1e9", "A * 1e6 * 8 * 86400 * 131 / 6e23 * 1e9", "Nc * 131 / 6e23 * 1e6"],
        steps: ST4(["N = A/λ = {A}·10⁶ · 8 · 86400 / 0,693 ≈ {=Nc/1e14:2}·10¹⁴ çekirdek.", "N = A/λ = {A}·10⁶ · 8 · 86400 / 0.693 ≈ {=Nc/1e14:2}·10¹⁴ nuclei.", "N = A/λ = {A}·10⁶ · 8 · 86400 / 0,693 ≈ {=Nc/1e14:2}·10¹⁴ Kerne."], ["m = N·M/N_A = {=Nc/1e14:2}·10¹⁴ · 131 / (6·10²³) g ≈ {m} ng.", "m = N·M/N_A = {=Nc/1e14:2}·10¹⁴ · 131 / (6·10²³) g ≈ {m} ng.", "m = N·M/N_A = {=Nc/1e14:2}·10¹⁴ · 131 / (6·10²³) g ≈ {m} ng."]),
        figure: (v, f) => aktF(f, { isaret: [[0, v.A + " MBq"]], ust: ["T½ = 8 " + FC(f, "gün", "d", "d"), "M = 131 g/mol", "m = ?"], alt: FC(f, "iyot-131 kütlesi", "mass of iodine-131", "Masse von Iod-131") }),
        text: X((w) => w("Tiroit tedavisinde kullanılan {A} MBq aktiviteli bir iyot-131 (T½ = 8 gün, M = 131 g/mol) örneğinin kütlesi kaç nanogramdır? (N_A = 6·10²³) ", "What is the mass, in nanograms, of an iodine-131 sample (T½ = 8 days, M = 131 g/mol) used in thyroid treatment with an activity of {A} MBq? (N_A = 6·10²³) ", "Welche Masse in Nanogramm hat eine Iod-131-Probe (T½ = 8 d, M = 131 g/mol) mit {A} MBq für eine Schilddrüsentherapie? (N_A = 6·10²³) ") + anot(w)) },
      { unit: { tr: "×10¹⁸", en: "×10¹⁸", de: "×10¹⁸" }, decimals: 2, vars: { N0: { values: [4, 8, 16] }, n: { values: [1, 2, 3] }, d: "round(100 * N0 * (1 - 1 / 2 ^ n)) / 100" }, where: dist(["d", "N0 / 2 ^ n", "N0 * n / 4", "N0 / 2"], 2), answer: "d", distractors: ["N0 / 2 ^ n", "N0 * n / 4", "N0 / 2"],
        steps: ST4(["{n} yarı ömür sonra kalan: N = N₀/2^{n} = {=N0/2^n:2}·10¹⁸.", "After {n} half-lives remaining: N = N₀/2^{n} = {=N0/2^n:2}·10¹⁸.", "Nach {n} Halbwertszeiten verbleibend: N = N₀/2^{n} = {=N0/2^n:2}·10¹⁸."], ["Bozunan: N₀ − N = {d}·10¹⁸.", "Decayed: N₀ − N = {d}·10¹⁸.", "Zerfallen: N₀ − N = {d}·10¹⁸."]),
        figure: (v, f) => aktF(f, { a0: "N₀", isaret: [[v.n, "N"]], ust: ["N₀ = " + v.N0 + "·10¹⁸", "t = " + v.n + "T½", FC(f, "bozunan = ?", "decayed = ?", "zerfallen = ?")], alt: FC(f, "bozunan çekirdek sayısı", "number of decayed nuclei", "Zahl der zerfallenen Kerne") }),
        text: X((w) => w("Başlangıçta {N0}·10¹⁸ radyoaktif çekirdek içeren bir örnekte {n} yarı ömür boyunca kaç ×10¹⁸ çekirdek bozunur?", "A sample initially contains {N0}·10¹⁸ radioactive nuclei. How many nuclei decay over {n} half-lives, in units of 10¹⁸?", "Eine Probe enthält anfangs {N0}·10¹⁸ radioaktive Kerne. Wie viele zerfallen in {n} Halbwertszeiten, in 10¹⁸?")) },
    ],
  });

  QB.add({
    id: "fiz12-atom-aktivite-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-aktivite", unit: { tr: "saat", en: "hours", de: "Stunden" }, decimals: 1,
    scenarios: [
      { vars: { j: { values: [1, 2, 3] }, T1: "pick(j, 2, 3, 1)", T2: "pick(j, 6, 6, 4)", r: { values: [2, 4, 8] }, t: "round(10 * log(r) / log(2) / (1 / T1 - 1 / T2)) / 10" }, where: [HA("log(r) / log(2) / (1 / T1 - 1 / T2)", 1), ...dist(["t", "log(r) / log(2) * T1", "log(r) / log(2) * (T2 - T1)", "log(r) / log(2) / (1 / T1 + 1 / T2)"], 1)], answer: "t", distractors: ["log(r) / log(2) * T1", "log(r) / log(2) * (T2 - T1)", "log(r) / log(2) / (1 / T1 + 1 / T2)"],
        steps: ST4(["A₁ = A₂ ⇒ {r}·A₀·2^(−t/{T1}) = A₀·2^(−t/{T2}) ⇒ t·(1/{T1} − 1/{T2}) = log₂{r}.", "A₁ = A₂ ⇒ {r}·A₀·2^(−t/{T1}) = A₀·2^(−t/{T2}) ⇒ t·(1/{T1} − 1/{T2}) = log₂{r}.", "A₁ = A₂ ⇒ {r}·A₀·2^(−t/{T1}) = A₀·2^(−t/{T2}) ⇒ t·(1/{T1} − 1/{T2}) = log₂{r}."], ["t = {=log(r)/log(2):0} / ({=1/T1-1/T2:4}) ≈ {t} saat.", "t = {=log(r)/log(2):0} / ({=1/T1-1/T2:4}) ≈ {t} hours.", "t = {=log(r)/log(2):0} / ({=1/T1-1/T2:4}) ≈ {t} Stunden."]),
        figure: (v, f) => aktF(f, { ust: ["T₁ = " + v.T1 + " " + FC(f, "saat", "h", "h") + ", A₁₀ = " + v.r + "A₀", "T₂ = " + v.T2 + " " + FC(f, "saat", "h", "h") + ", A₂₀ = A₀"], alt: FC(f, "iki izotopun aktiviteleri", "activities of two isotopes", "Aktivitäten zweier Isotope") }),
        text: X((w) => w("Başlangıçta yarı ömrü {T1} saat olan A izotopunun aktivitesi, yarı ömrü {T2} saat olan B izotopununkinin {r} katıdır. Kaç saat sonra iki izotopun aktivitesi eşit olur?", "Initially the activity of isotope A (half-life {T1} hours) is {r} times that of isotope B (half-life {T2} hours). After how many hours are their activities equal?", "Anfangs ist die Aktivität von Isotop A (T½ = {T1} h) {r}-mal so groß wie die von B (T½ = {T2} h). Nach wie vielen Stunden sind beide gleich?")) },
      { unit: { tr: "×10¹⁰ Bq", en: "×10¹⁰ Bq", de: "×10¹⁰ Bq" }, decimals: 2, vars: { i: { values: [1, 2] }, T: "pick(i, 1600, 24100)", M: "pick(i, 226, 239)", m: { values: [1, 2, 5] }, A: "round(100 * 0.693 / (T * 3.15e7) * m * 6e23 / M / 1e10) / 100" }, where: [HA("0.693 / (T * 3.15e7) * m * 6e23 / M / 1e10", 2), ...dist(["A", "0.693 / T * m * 6e23 / M / 1e10", "1 / (T * 3.15e7) * m * 6e23 / M / 1e10", "0.693 / (T * 3.15e7) * m * 6e23 / 1e10"], 2)], answer: "A", distractors: ["0.693 / T * m * 6e23 / M / 1e10", "1 / (T * 3.15e7) * m * 6e23 / M / 1e10", "0.693 / (T * 3.15e7) * m * 6e23 / 1e10"],
        steps: ST4(["N = m·N_A/M = {m} · 6·10²³ / {M} ≈ {=m*6e23/M/1e21:3}·10²¹; λ = 0,693/({T} · 3,15·10⁷ s).", "N = m·N_A/M = {m} · 6·10²³ / {M} ≈ {=m*6e23/M/1e21:3}·10²¹; λ = 0.693/({T} · 3.15·10⁷ s).", "N = m·N_A/M = {m} · 6·10²³ / {M} ≈ {=m*6e23/M/1e21:3}·10²¹; λ = 0,693/({T} · 3,15·10⁷ s)."], ["A = λ·N ≈ {A}·10¹⁰ Bq.", "A = λ·N ≈ {A}·10¹⁰ Bq.", "A = λ·N ≈ {A}·10¹⁰ Bq."]),
        figure: (v, f) => aktF(f, { isaret: [[0, "A = ?"]], ust: [(v.i === 1 ? "²²⁶Ra" : "²³⁹Pu") + ", m = " + v.m + " g", "T½ = " + v.T + " " + FC(f, "yıl", "y", "a")], alt: FC(f, "kütleden aktivite", "activity from mass", "Aktivität aus der Masse") }),
        text: X((w) => w("{m} g {if:i == 1|radyum-226 (T½ = 1600 yıl, M = 226 g/mol)|plütonyum-239 (T½ = 24 100 yıl, M = 239 g/mol)} örneğinin aktivitesi kaç ×10¹⁰ Bq'dir? (N_A = 6·10²³; 1 yıl = 3,15·10⁷ s) ", "What is the activity of {m} g of {if:i == 1|radium-226 (T½ = 1600 years, M = 226 g/mol)|plutonium-239 (T½ = 24,100 years, M = 239 g/mol)}, in units of 10¹⁰ Bq? (N_A = 6·10²³; 1 year = 3.15·10⁷ s) ", "Wie groß ist die Aktivität von {m} g {if:i == 1|Radium-226 (T½ = 1600 a, M = 226 g/mol)|Plutonium-239 (T½ = 24 100 a, M = 239 g/mol)}, in 10¹⁰ Bq? (N_A = 6·10²³; 1 a = 3,15·10⁷ s) ") + anot(w)) },
      { unit: "", decimals: 1, vars: { j: { values: [1, 2, 3] }, T1: "pick(j, 5.27, 8, 5.27)", M1: "pick(j, 60, 131, 60)", T2: "pick(j, 30, 30, 1600)", M2: "pick(j, 137, 137, 226)", o: "round(10 * T2 * M2 / (T1 * M1)) / 10" }, where: [HA("T2 * M2 / (T1 * M1)", 1), ...dist(["o", "T2 / T1", "T2 * M1 / (T1 * M2)", "T1 * M1 / (T2 * M2)"], 1)], answer: "o", distractors: ["T2 / T1", "T2 * M1 / (T1 * M2)", "T1 * M1 / (T2 * M2)"],
        steps: ST4(["Eşit kütle: N = m·N_A/M; A = (0,693/T½)·N ∝ 1/(T½·M).", "Equal masses: N = m·N_A/M; A = (0.693/T½)·N ∝ 1/(T½·M).", "Gleiche Massen: N = m·N_A/M; A = (0,693/T½)·N ∝ 1/(T½·M)."], ["A₁/A₂ = (T₂·M₂)/(T₁·M₁) = ({T2} · {M2})/({T1} · {M1}) ≈ {o} (yarı ömürler aynı birimde).", "A₁/A₂ = (T₂·M₂)/(T₁·M₁) = ({T2} · {M2})/({T1} · {M1}) ≈ {o} (half-lives in the same unit).", "A₁/A₂ = (T₂·M₂)/(T₁·M₁) = ({T2} · {M2})/({T1} · {M1}) ≈ {o} (Halbwertszeiten in gleicher Einheit)."]),
        figure: (v, f) => aktF(f, { ust: ["T₁ = " + f.n(v.T1) + ", M₁ = " + v.M1, "T₂ = " + f.n(v.T2) + ", M₂ = " + v.M2, "A₁/A₂ = ?"], alt: FC(f, "eşit kütleli iki kaynak", "two sources of equal mass", "zwei Quellen gleicher Masse") }),
        text: X((w) => w("Kütleleri eşit iki radyoaktif kaynaktan birincisinin yarı ömrü {T1}, ikincisinin {T2} birim zamandır (aynı birim); molar kütleleri sırasıyla {M1} ve {M2} g/mol'dür. Birincinin aktivitesinin ikincininkine oranı kaçtır?", "Two radioactive sources have equal mass. The first has a half-life of {T1} and the second {T2} (same time unit); their molar masses are {M1} and {M2} g/mol. What is the ratio of the first source's activity to the second's?", "Zwei radioaktive Quellen haben gleiche Masse. Die erste hat T½ = {T1}, die zweite {T2} (gleiche Zeiteinheit); die molaren Massen sind {M1} und {M2} g/mol. Wie groß ist das Verhältnis der Aktivitäten erste/zweite?")) },
      { unit: { tr: "gün", en: "days", de: "Tage" }, decimals: 1, vars: { T: { values: [8, 14] }, r: { values: [3, 5, 10] }, t: "round(10 * T * log(r) / log(2)) / 10" }, where: [HA("T * log(r) / log(2)", 1), ...dist(["t", "T * r / 2", "T * log(r)", "T * (r - 1)"], 1)], answer: "t", distractors: ["T * r / 2", "T * log(r)", "T * (r - 1)"],
        steps: ST4(["A = A₀·2^(−t/T½) ⇒ 2^(t/T½) = A₀/A = {r}.", "A = A₀·2^(−t/T½) ⇒ 2^(t/T½) = A₀/A = {r}.", "A = A₀·2^(−t/T½) ⇒ 2^(t/T½) = A₀/A = {r}."], ["t = T½·log₂{r} = {T} · {=log(r)/log(2):3} ≈ {t} gün.", "t = T½·log₂{r} = {T} · {=log(r)/log(2):3} ≈ {t} days.", "t = T½·log₂{r} = {T} · {=log(r)/log(2):3} ≈ {t} Tage."]),
        figure: (v, f) => aktF(f, { isaret: [[Math.log2(v.r), "A₀/" + v.r]], ust: ["T½ = " + v.T + " " + FC(f, "gün", "d", "d"), "t = ?"], alt: FC(f, "tam olmayan yarı ömür sayısı", "non-whole number of half-lives", "keine ganze Zahl von Halbwertszeiten") }),
        text: X((w) => w("Yarı ömrü {T} gün olan bir izotopun aktivitesi kaç günde başlangıçtaki değerinin 1/{r} kadarına iner? (log₂3 ≈ 1,585; log₂5 ≈ 2,322; log₂10 ≈ 3,322)", "In how many days does the activity of an isotope with a half-life of {T} days fall to one-{r}th of its initial value? (log₂3 ≈ 1.585; log₂5 ≈ 2.322; log₂10 ≈ 3.322)", "In wie vielen Tagen sinkt die Aktivität eines Isotops mit {T} d Halbwertszeit auf ein {r}-tel des Anfangswerts? (log₂3 ≈ 1,585; log₂5 ≈ 2,322; log₂10 ≈ 3,322)")) },
      { vars: { T: { values: [6, 8, 13] }, r: { values: [100, 1000] }, t: "round(10 * T * log(r) / log(2)) / 10" }, where: [HA("T * log(r) / log(2)", 1), ...dist(["t", "T * log(r)", "T * r / 100", "T * log(r) / log(2) / 2"], 1)], answer: "t", distractors: ["T * log(r)", "T * r / 100", "T * log(r) / log(2) / 2"],
        steps: ST4(["Aktivitenin {r} kat azalması gerekir: 2^(t/T½) = {r}.", "The activity must drop by a factor of {r}: 2^(t/T½) = {r}.", "Die Aktivität muss um den Faktor {r} sinken: 2^(t/T½) = {r}."], ["t = T½·log₂{r} = {T} · {=log(r)/log(2):3} ≈ {t} saat.", "t = T½·log₂{r} = {T} · {=log(r)/log(2):3} ≈ {t} hours.", "t = T½·log₂{r} = {T} · {=log(r)/log(2):3} ≈ {t} Stunden."]),
        figure: (v, f) => aktF(f, { nT: 4, ust: ["T½ = " + v.T + " " + FC(f, "saat", "h", "h"), "t = ?"], alt: FC(f, "güvenli seviyeye inme", "falling to a safe level", "Abfall auf ein sicheres Niveau") }),
        text: X((w) => w("Bir tıbbi görüntülemede kullanılan izotopun yarı ömrü {T} saattir. Hastanın vücudundaki aktivitenin başlangıçtaki değerinin {r} kat altına inmesi kaç saat sürer? (log₂100 ≈ 6,644; log₂1000 ≈ 9,966; atılım yok sayılıyor)", "An isotope used in medical imaging has a half-life of {T} hours. How long does it take, in hours, for the activity in the patient's body to fall to {r} times below its initial value? (log₂100 ≈ 6.644; log₂1000 ≈ 9.966; excretion ignored)", "Ein Isotop für die medizinische Bildgebung hat {T} h Halbwertszeit. Wie viele Stunden dauert es, bis die Aktivität im Körper auf ein {r}-tel gesunken ist? (log₂100 ≈ 6,644; log₂1000 ≈ 9,966; ohne Ausscheidung)")) },
    ],
  });

  QB.add({
    id: "fiz12-atom-aktivite-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-aktivite", type: "yazili",
    vars: { A0: { values: [800, 1200, 1600] }, T: { values: [6, 8] }, n: { values: [2, 3] }, t: "n * T", A: "A0 / 2 ^ n", lam: "round(1000 * 0.693 / T) / 1000" },
    parts: [
      P("kBq", "A", 0, ["Aktivite bu sürenin sonunda kaç kBq olur?", "What is the activity at the end of this time, in kBq?", "Wie groß ist die Aktivität am Ende dieser Zeit, in kBq?"], ["{n} yarı ömür: A = {A0}/2^{n} = {A} kBq.", "{n} half-lives: A = {A0}/2^{n} = {A} kBq.", "{n} Halbwertszeiten: A = {A0}/2^{n} = {A} kBq."]),
      P({ tr: "saat⁻¹", en: "h⁻¹", de: "h⁻¹" }, "lam", 3, ["Bozunma sabiti kaç saat⁻¹'dir?", "What is the decay constant, in h⁻¹?", "Wie groß ist die Zerfallskonstante, in h⁻¹?"], ["λ = 0,693/T½ = 0,693/{T} ≈ {lam} saat⁻¹.", "λ = 0.693/T½ = 0.693/{T} ≈ {lam} h⁻¹.", "λ = 0,693/T½ = 0,693/{T} ≈ {lam} h⁻¹."]),
      SEL(["Aynı sayıda çekirdek içeren ama yarı ömrü daha uzun bir izotopun aktivitesi nasıl olurdu?", "How would the activity be for an isotope with the same number of nuclei but a longer half-life?", "Wie wäre die Aktivität eines Isotops mit gleicher Kernzahl, aber längerer Halbwertszeit?"], "0.693 / T", "0.693 / (2 * T)", ["A = λN = 0,693N/T½; yarı ömür uzarsa aktivite azalır.", "A = λN = 0.693N/T½; a longer half-life gives a smaller activity, so it decreases.", "A = λN = 0,693N/T½; längere Halbwertszeit, kleinere Aktivität; sie nimmt ab."]),
    ],
    scenarios: [
      { figure: (v, f) => aktF(f, { isaret: [[v.n, "?"]], ust: ["A₀ = " + v.A0 + " kBq", "T½ = " + v.T + " " + FC(f, "saat", "h", "h"), "t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "laboratuvar kaynağı", "lab source", "Laborquelle") }), text: X((w) => w("Bir okul laboratuvarındaki radyoaktif kaynağın başlangıç aktivitesi {A0} kBq, yarı ömrü {T} saattir; ölçümler {t} saat sürüyor.", "A radioactive source in a school lab has an initial activity of {A0} kBq and a half-life of {T} hours; measurements last {t} hours.", "Eine radioaktive Quelle im Schullabor hat anfangs {A0} kBq und {T} h Halbwertszeit; die Messung dauert {t} Stunden.")) },
      { figure: (v, f) => aktF(f, { isaret: [[v.n, "?"]], ust: ["A₀ = " + v.A0 + " kBq", "T½ = " + v.T + " " + FC(f, "saat", "h", "h"), "t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "hastane izotopu", "hospital isotope", "Klinikisotop") }), text: X((w) => w("Bir hastanede kullanılan izotopun aktivitesi hazırlandığında {A0} kBq'dir; yarı ömrü {T} saattir ve hasta {t} saat sonra görüntüleniyor.", "An isotope used in a hospital has an activity of {A0} kBq when prepared; its half-life is {T} hours and the patient is imaged {t} hours later.", "Ein Klinikisotop hat bei der Herstellung {A0} kBq; T½ = {T} h, die Aufnahme erfolgt {t} Stunden später.")) },
      { figure: (v, f) => aktF(f, { isaret: [[v.n, "?"]], ust: ["A₀ = " + v.A0 + " kBq", "T½ = " + v.T + " " + FC(f, "saat", "h", "h"), "t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "izleyici madde", "tracer", "Tracer") }), text: X((w) => w("Bir boru hattındaki sızıntıyı bulmak için kullanılan radyoaktif izleyicinin aktivitesi {A0} kBq, yarı ömrü {T} saattir; arama {t} saat sürüyor.", "A radioactive tracer used to find a leak in a pipeline has an activity of {A0} kBq and a half-life of {T} hours; the search lasts {t} hours.", "Ein radioaktiver Tracer zur Lecksuche in einer Leitung hat {A0} kBq und {T} h Halbwertszeit; die Suche dauert {t} Stunden.")) },
      { figure: (v, f) => aktF(f, { isaret: [[v.n, "?"]], ust: ["A₀ = " + v.A0 + " kBq", "T½ = " + v.T + " " + FC(f, "saat", "h", "h"), "t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "tarım araştırması", "farm research", "Agrarforschung") }), text: X((w) => w("Bitkilerin besin alımını izleyen bir araştırmada kullanılan izotopun aktivitesi {A0} kBq, yarı ömrü {T} saattir; deney {t} saat sürüyor.", "In research tracking nutrient uptake by plants, the isotope used has an activity of {A0} kBq and a half-life of {T} hours; the experiment lasts {t} hours.", "In einer Studie zur Nährstoffaufnahme von Pflanzen hat das Isotop {A0} kBq und {T} h Halbwertszeit; der Versuch dauert {t} Stunden.")) },
      { figure: (v, f) => aktF(f, { isaret: [[v.n, "?"]], ust: ["A₀ = " + v.A0 + " kBq", "T½ = " + v.T + " " + FC(f, "saat", "h", "h"), "t = " + v.t + " " + FC(f, "saat", "h", "h")], alt: FC(f, "taşınan kaynak", "source in transit", "Quelle im Transport") }), text: X((w) => w("Bir radyoaktif kaynak {A0} kBq aktiviteyle yola çıkıyor; yarı ömrü {T} saat olan kaynak hedefe {t} saatte ulaşıyor.", "A radioactive source sets off with an activity of {A0} kBq; with a half-life of {T} hours it reaches its destination after {t} hours.", "Eine radioaktive Quelle startet mit {A0} kBq; bei {T} h Halbwertszeit erreicht sie ihr Ziel nach {t} Stunden.")) },
    ],
  });
  // =====================================================================================
  // Aile "a12-q-degeri": çekirdek tepkimelerinde açığa çıkan enerji Q = (Σm_önce − Σm_sonra)·931,5 MeV/u.
  // Kütleler atom kütlesidir (u); elektronlar iki tarafta eşit sayıda olduğundan sadeleşir.
  // =====================================================================================
  const QM = { p: 1.007825, n: 1.008665, d: 2.014102, t: 3.016049, he3: 3.016029, he4: 4.002603, li6: 6.015123, li7: 7.016004, n14: 14.003074, o17: 16.999132, ra226: 226.02541, rn222: 222.017578, po210: 209.982874, pb206: 205.974465 };
  const QAD = { p: "¹H", n: "n", d: "²H", t: "³H", he3: "³He", he4: "⁴He", li6: "⁶Li", li7: "⁷Li", n14: "¹⁴N", o17: "¹⁷O", ra226: "²²⁶Ra", rn222: "²²²Rn", po210: "²¹⁰Po", pb206: "²⁰⁶Pb" };
  const QA = { p: 1, n: 1, d: 2, t: 3, he3: 3, he4: 4, li6: 6, li7: 7, n14: 14, o17: 17, ra226: 226, rn222: 222, po210: 210, pb206: 206 };
  const qTep = (sol, sag) => { const sm = (a) => a.reduce((x, k) => x + QM[k], 0); return (sm(sol) - sm(sag)) * 931.5; };
  const qYaz = (a) => a.map((k) => QAD[k]).join(" + ");
  const qKut = (a, dil) => [...new Set(a)].map((k) => "m(" + QAD[k] + ") = " + (dil === "en" ? QM[k].toFixed(6) : QM[k].toFixed(6).replace(".", ",")) + " u").join("; ");
  const qR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
  // Tepkime takımları: [sol, sağ]
  const QT = {
    dt: [["d", "t"], ["he4", "n"]], dd: [["d", "d"], ["he3", "n"]], dhe3: [["d", "he3"], ["he4", "p"]], li6n: [["li6", "n"], ["he4", "t"]], pli7: [["p", "li7"], ["he4", "he4"]],
    ra: [["ra226"], ["rn222", "he4"]], po: [["po210"], ["pb206", "he4"]], n14: [["n14", "he4"], ["o17", "p"]], tp: [["t", "p"], ["he3", "n"]],
  };
  // i'ye göre seçilen tepkimenin metni, kütleleri ve Q değeri
  const qSec = (anah) => ({
    tr: anah.map((a) => qYaz(QT[a][0]) + " → " + qYaz(QT[a][1])), kt: (dil) => anah.map((a) => qKut(QT[a][0].concat(QT[a][1]), dil)),
    Q: anah.map((a) => qR(qTep(QT[a][0], QT[a][1]), 2)), Qh: anah.map((a) => qTep(QT[a][0], QT[a][1])),
  });
  const qIf = (arr) => arr.length === 1 ? arr[0] : arr.length === 2 ? `{if:i == 1|${arr[0]}|${arr[1]}}` : `{if:i == 1|${arr[0]}|{if:i == 2|${arr[1]}|${arr[2]}}}`;
  const qPick = (arr) => arr.length === 1 ? String(arr[0]) : `pick(i, ${arr.join(", ")})`;
  const QNOT = ["(1 u = 931,5 MeV/c²; kütleler atom kütlesidir.)", "(1 u = 931.5 MeV/c²; masses are atomic masses.)", "(1 u = 931,5 MeV/c²; Massen sind Atommassen.)"];
  const qnot = (w) => w(...QNOT);
  const HQ = (e, k) => `abs(${Math.pow(10, k)} * (${e}) - floor(${Math.pow(10, k)} * (${e})) - 0.5) > 0.03`;
  const STQ = (...a) => X((w) => a.map((x) => w(...x)));
  // tepF: tepkime çizimi; sol ve sağ çekirdek listeleri (anahtarlar), ok, ust satırlar, alt
  const tepF = (f, sol, sag, ust, alt) => {
    const s = f.svg(340, 190), cy = 100, rr = (k) => k === "n" || k === "p" ? 7 : Math.min(9 + 3 * Math.cbrt(QA[k]), 28);
    const diz = (arr, x0, x1) => { const tw = arr.reduce((a, k) => a + 2 * rr(k), 0) + 18 * (arr.length - 1); let x = (x0 + x1) / 2 - tw / 2;
      arr.forEach((k, i) => { const r = rr(k); s.add(f.circle(x + r, cy, r, k === "n" ? "thin" : "obj"), H(f, x + r, cy + r + 14, QAD[k], { size: 11 })); x += 2 * r; if (i < arr.length - 1) { s.add(H(f, x + 9, cy + 4, "+", { size: 12 })); x += 18; } }); };
    diz(sol, 8, 150); s.add(f.arrow(152, cy, 188, cy, "acc", 7)); diz(sag, 190, 334);
    (ust || []).forEach((t, i) => s.add(H(f, 334, 16 + 16 * i, t, { a: "end", size: 11 })));
    if (alt) s.add(H(f, 8, 182, alt, { a: "start", size: 11, cls: "mut" }));
    return s;
  };
  const reaktF = (f, v, soru) => { const s = f.svg(340, 190); s.add(f.rect(40, 60, 110, 80, "obj", 8), H(f, 95, 104, FC(f, "reaktör", "reactor", "Reaktor"), { size: 12 }), f.arrow(152, 100, 230, 100, "acc", 7), H(f, 160, 120, "P = " + v.P + " MW", { a: "start", size: 11 }), H(f, 334, 16, "Q = " + v.Q + " MeV", { a: "end", size: 11 }), H(f, 334, 32, soru || FC(f, "fisyon/s = ?", "fissions/s = ?", "Spaltungen/s = ?"), { a: "end", size: 11 }), H(f, 8, 182, FC(f, "nükleer santral", "nuclear power plant", "Kernkraftwerk"), { a: "start", size: 11, cls: "mut" })); return s; };
  const qKey = (anah, v) => anah[(v.i || 1) - 1];
  const qText = (anah, onTr, onEn, onDe, sonTr, sonEn, sonDe) => { const R = qSec(anah); return X((w) => w(onTr + qIf(R.tr) + " (" + qIf(R.kt("tr")) + ") " + sonTr, onEn + qIf(R.tr) + " (" + qIf(R.kt("en")) + ") " + sonEn, onDe + qIf(R.tr) + " (" + qIf(R.kt("de")) + ") " + sonDe) + qnot(w)); };

  const QF = qSec(["dt", "dd", "dhe3"]), QAL = qSec(["ra", "po"]), QP7 = qSec(["pli7", "li6n"]);
  QB.add({
    id: "fiz12-atom-q-degeri-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-q-degeri", unit: "MeV", decimals: 2,
    scenarios: [
      { vars: { i: { values: [1, 2, 3] }, Q: qPick(QF.Q), dm: `pick(i, ${QF.Qh.map((q) => q / 931.5).join(", ")})` }, where: dist(["Q", "dm * 1000", "Q / 2", "2 * Q"], 2), answer: "Q", distractors: ["dm * 1000", "Q / 2", "2 * Q"],
        steps: STQ(["Δm = Σm(önce) − Σm(sonra) ≈ {dm:6} u.", "Δm = Σm(before) − Σm(after) ≈ {dm:6} u.", "Δm = Σm(vorher) − Σm(nachher) ≈ {dm:6} u."], ["Q = Δm · 931,5 MeV/u ≈ {Q} MeV (enerji açığa çıkar).", "Q = Δm · 931.5 MeV/u ≈ {Q} MeV (energy is released).", "Q = Δm · 931,5 MeV/u ≈ {Q} MeV (Energie wird frei)."]),
        figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], ["Q = ?"], FC(f, "füzyon tepkimesi", "fusion reaction", "Fusionsreaktion")),
        text: qText(["dt", "dd", "dhe3"], "Bir füzyon deneyinde ", "In a fusion experiment the reaction ", "In einem Fusionsexperiment läuft die Reaktion ", "tepkimesi gerçekleşiyor. Bir tepkimede açığa çıkan enerji (Q) kaç MeV'tur? ", "takes place. How much energy Q, in MeV, does one reaction release? ", "ab. Wie viel Energie Q in MeV setzt eine Reaktion frei? ") },
      { vars: { i: { values: [1, 2] }, Q: qPick(QAL.Q), dm: `pick(i, ${QAL.Qh.map((q) => q / 931.5).join(", ")})` }, where: dist(["Q", "dm * 1000", "Q / 2", "2 * Q"], 2), answer: "Q", distractors: ["dm * 1000", "Q / 2", "2 * Q"],
        steps: STQ(["Δm = m(ana) − m(ürün) − m(⁴He) ≈ {dm:6} u.", "Δm = m(parent) − m(daughter) − m(⁴He) ≈ {dm:6} u.", "Δm = m(Mutter) − m(Tochter) − m(⁴He) ≈ {dm:6} u."], ["Q = Δm · 931,5 ≈ {Q} MeV.", "Q = Δm · 931.5 ≈ {Q} MeV.", "Q = Δm · 931,5 ≈ {Q} MeV."]),
        figure: (v, f) => tepF(f, QT[qKey(["ra", "po"], v)][0], QT[qKey(["ra", "po"], v)][1], ["Q = ?"], FC(f, "alfa bozunması", "alpha decay", "Alphazerfall")),
        text: qText(["ra", "po"], "Alfa bozunması ", "The alpha decay ", "Beim Alphazerfall ", "için açığa çıkan toplam enerji (Q) kaç MeV'tur? ", "releases how much total energy Q, in MeV? ", "wird wie viel Gesamtenergie Q in MeV frei? ") },
      { vars: { x: { values: [3.51, 5.23, 18.62, 18.88, 19.7] }, Q: "round(100 * x * 0.9315) / 100" }, where: [HQ("x * 0.9315", 2), ...dist(["Q", "x", "x * 9.315", "x / 0.9315"], 2)], answer: "Q", distractors: ["x", "x * 9.315", "x / 0.9315"],
        steps: STQ(["Δm = {x}·10⁻³ u.", "Δm = {x}·10⁻³ u.", "Δm = {x}·10⁻³ u."], ["Q = {x}·10⁻³ · 931,5 ≈ {Q} MeV.", "Q = {x}·10⁻³ · 931.5 ≈ {Q} MeV.", "Q = {x}·10⁻³ · 931,5 ≈ {Q} MeV."]),
        figure: (v, f) => tepF(f, ["d", "t"], ["he4", "n"], ["Δm = " + f.n(v.x) + "·10⁻³ u", "Q = ?"], FC(f, "kütle açığından enerji", "energy from the mass defect", "Energie aus dem Massendefekt")),
        text: X((w) => w("Bir çekirdek tepkimesinde ürünlerin toplam kütlesi, başlangıçtaki çekirdeklerin toplam kütlesinden {x}·10⁻³ u daha azdır. Tepkimede açığa çıkan enerji kaç MeV'tur? ", "In a nuclear reaction the products' total mass is {x}·10⁻³ u less than the initial nuclei's. How much energy, in MeV, is released? ", "Bei einer Kernreaktion ist die Gesamtmasse der Produkte um {x}·10⁻³ u kleiner als die der Ausgangskerne. Wie viel Energie in MeV wird frei? ") + qnot(w)) },
      { vars: { i: { values: [1, 2] }, Q: qPick(QP7.Q), dm: `pick(i, ${QP7.Qh.map((q) => q / 931.5).join(", ")})` }, where: dist(["Q", "dm * 1000", "Q / 2", "2 * Q"], 2), answer: "Q", distractors: ["dm * 1000", "Q / 2", "2 * Q"],
        steps: STQ(["Δm = Σm(önce) − Σm(sonra) ≈ {dm:6} u.", "Δm = Σm(before) − Σm(after) ≈ {dm:6} u.", "Δm = Σm(vorher) − Σm(nachher) ≈ {dm:6} u."], ["Q = Δm · 931,5 ≈ {Q} MeV.", "Q = Δm · 931.5 ≈ {Q} MeV.", "Q = Δm · 931,5 ≈ {Q} MeV."]),
        figure: (v, f) => tepF(f, QT[qKey(["pli7", "li6n"], v)][0], QT[qKey(["pli7", "li6n"], v)][1], ["Q = ?"], FC(f, "lityumla tepkime", "reaction with lithium", "Reaktion mit Lithium")),
        text: qText(["pli7", "li6n"], "Lityum çekirdeğiyle yapılan ", "The lithium reaction ", "Bei der Lithiumreaktion ", "tepkimesinde açığa çıkan enerji kaç MeV'tur? ", "releases how much energy, in MeV? ", "wird wie viel Energie in MeV frei? ") },
      { unit: "", decimals: 2, vars: { i: { values: [1, 2, 3] }, Q: qPick(QF.Q), N: "pick(i, 5, 4, 5)", e: "Q / N", o: "round(100 * Q / N / 0.7343) / 100" }, where: [HQ("Q / N / 0.7343", 2), ...dist(["o", "Q / 173.3", "Q / 0.7343", "Q / N"], 2)], answer: "o", distractors: ["Q / 173.3", "Q / 0.7343", "Q / N"],
        steps: STQ(["Füzyon: {Q} MeV / {N} nükleon ≈ {e:3} MeV/nükleon.", "Fusion: {Q} MeV / {N} nucleons ≈ {e:3} MeV per nucleon.", "Fusion: {Q} MeV / {N} Nukleonen ≈ {e:3} MeV pro Nukleon."], ["Fisyon: 173,3 MeV / 236 ≈ 0,7343 MeV/nükleon ⇒ oran ≈ {o}.", "Fission: 173.3 MeV / 236 ≈ 0.7343 MeV per nucleon ⇒ ratio ≈ {o}.", "Spaltung: 173,3 MeV / 236 ≈ 0,7343 MeV pro Nukleon ⇒ Verhältnis ≈ {o}."]),
        figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], ["Q = " + f.n(v.Q) + " MeV", FC(f, "fisyon: 173,3 MeV / 236 nükleon", "fission: 173.3 MeV / 236 nucleons", "Spaltung: 173,3 MeV / 236 Nukleonen")], FC(f, "füzyon ve fisyon", "fusion and fission", "Fusion und Spaltung")),
        text: X((w) => w("Bir füzyon tepkimesi " + qIf(QF.tr) + " {Q} MeV enerji verir. ²³⁵U'nun bir fisyonu (236 nükleon) 173,3 MeV verir. Füzyonda nükleon başına açığa çıkan enerji, fisyondakinin kaç katıdır?", "The fusion reaction " + qIf(QF.tr) + " releases {Q} MeV. One fission of ²³⁵U (236 nucleons) releases 173.3 MeV. How many times the energy per nucleon in fission is the energy per nucleon in this fusion?", "Die Fusion " + qIf(QF.tr) + " setzt {Q} MeV frei. Eine Spaltung von ²³⁵U (236 Nukleonen) setzt 173,3 MeV frei. Das Wievielfache der Energie pro Nukleon bei der Spaltung ist die bei dieser Fusion?")) },
    ],
  });

  const QE = qSec(["n14", "tp"]), QY = qSec(["dt", "dd", "dhe3"]);
  const QYK = ["dt", "dd", "dhe3"].map((a) => QT[a][0].reduce((x, k) => x + QM[k], 0));
  QB.add({
    id: "fiz12-atom-q-degeri-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-q-degeri", unit: "MeV", decimals: 2,
    scenarios: [
      { unit: { tr: "×10⁻³ u", en: "×10⁻³ u", de: "×10⁻³ u" }, vars: { Q: { values: [3.27, 4.78, 17.35, 17.59, 18.35] }, dm: "round(100 * Q / 0.9315) / 100" }, where: [HQ("Q / 0.9315", 2), ...dist(["dm", "Q * 0.9315", "Q", "Q / 9.315"], 2)], answer: "dm", distractors: ["Q * 0.9315", "Q", "Q / 9.315"],
        steps: STQ(["Q = Δm · 931,5 MeV/u ⇒ Δm = Q / 931,5.", "Q = Δm · 931.5 MeV/u ⇒ Δm = Q / 931.5.", "Q = Δm · 931,5 MeV/u ⇒ Δm = Q / 931,5."], ["Δm = {Q} / 931,5 u ≈ {dm}·10⁻³ u.", "Δm = {Q} / 931.5 u ≈ {dm}·10⁻³ u.", "Δm = {Q} / 931,5 u ≈ {dm}·10⁻³ u."]),
        figure: (v, f) => tepF(f, ["d", "t"], ["he4", "n"], ["Q = " + f.n(v.Q) + " MeV", "Δm = ?"], FC(f, "enerjiden kütle açığı", "mass defect from energy", "Massendefekt aus der Energie")),
        text: X((w) => w("Bir füzyon tepkimesinde {Q} MeV enerji açığa çıkıyor. Tepkimede kaybolan kütle kaç ×10⁻³ u'dur? ", "A fusion reaction releases {Q} MeV. How much mass, in units of 10⁻³ u, is lost in the reaction? ", "Eine Fusionsreaktion setzt {Q} MeV frei. Wie viel Masse in 10⁻³ u geht dabei verloren? ") + qnot(w)) },
      { vars: { i: { values: [1, 2] }, A: qPick(QE.Q.map((q) => -q)), dm: `pick(i, ${QE.Qh.map((q) => -q / 931.5).join(", ")})` }, where: dist(["A", "2 * A", "A / 2", "dm * 1000"], 2), answer: "A", distractors: ["2 * A", "A / 2", "dm * 1000"],
        steps: STQ(["Σm(sonra) > Σm(önce): Q = −{dm:6} · 931,5 < 0, tepkime enerji ister (endotermik).", "Σm(after) > Σm(before): Q = −{dm:6} · 931.5 < 0, the reaction needs energy (endothermic).", "Σm(nachher) > Σm(vorher): Q = −{dm:6} · 931,5 < 0, die Reaktion braucht Energie (endotherm)."], ["Momentum ihmal edilirse verilmesi gereken en az enerji |Q| ≈ {A} MeV.", "Ignoring momentum, the minimum energy to supply is |Q| ≈ {A} MeV.", "Ohne Impulsbetrachtung ist die Mindestenergie |Q| ≈ {A} MeV."]),
        figure: (v, f) => tepF(f, QT[qKey(["n14", "tp"], v)][0], QT[qKey(["n14", "tp"], v)][1], ["|Q| = ?"], FC(f, "enerji isteyen tepkime", "energy-absorbing reaction", "energieverbrauchende Reaktion")),
        text: qText(["n14", "tp"], "", "Consider ", "Betrachte ", "tepkimesi kendiliğinden gerçekleşmez. Momentum korunumunu ihmal ederek, tepkimenin olması için en az kaç MeV enerji verilmesi gerektiğini bulun. ", ". It does not happen by itself. Ignoring momentum conservation, find the minimum energy, in MeV, that must be supplied. ", ". Sie läuft nicht von selbst ab. Bestimme ohne Impulserhaltung die Mindestenergie in MeV, die zugeführt werden muss. ") },
      { vars: { i: { values: [1, 2] }, Q: qPick(QAL.Q), Ad: "pick(i, 222, 206)", K: "round(100 * Q * Ad / (Ad + 4)) / 100" }, where: [HQ("Q * Ad / (Ad + 4)", 2), ...dist(["K", "Q", "Q * 4 / (Ad + 4)", "Q / 2"], 2)], answer: "K", distractors: ["Q", "Q * 4 / (Ad + 4)", "Q / 2"],
        steps: STQ(["Ana çekirdek durgun: p_α = p_ürün; K = p²/(2m) ⇒ K_α/K_ürün = m_ürün/m_α.", "Parent at rest: p_α = p_daughter; K = p²/(2m) ⇒ K_α/K_d = m_d/m_α.", "Mutterkern ruht: p_α = p_Tochter; K = p²/(2m) ⇒ K_α/K_T = m_T/m_α."], ["K_α = Q · {Ad}/({Ad} + 4) ≈ {K} MeV (Q = {Q} MeV).", "K_α = Q · {Ad}/({Ad} + 4) ≈ {K} MeV (Q = {Q} MeV).", "K_α = Q · {Ad}/({Ad} + 4) ≈ {K} MeV (Q = {Q} MeV)."]),
        figure: (v, f) => tepF(f, QT[qKey(["ra", "po"], v)][0], QT[qKey(["ra", "po"], v)][1], ["Q = " + f.n(v.Q) + " MeV", "K_{α} = ?"], FC(f, "enerji paylaşımı", "sharing the energy", "Energieaufteilung")),
        text: X((w) => w("Durgun bir çekirdeğin " + qIf(QAL.tr) + " alfa bozunmasında Q = {Q} MeV açığa çıkıyor. Kütleleri kütle numaralarıyla orantılı alarak alfa parçacığının kinetik enerjisini MeV cinsinden bulun.", "In the alpha decay " + qIf(QAL.tr) + " of a nucleus at rest, Q = {Q} MeV is released. Taking masses proportional to mass numbers, find the alpha particle's kinetic energy in MeV.", "Beim Alphazerfall " + qIf(QAL.tr) + " eines ruhenden Kerns wird Q = {Q} MeV frei. Mit Massen proportional zu den Massenzahlen: Wie groß ist die kinetische Energie des Alphateilchens in MeV?")) },
      { unit: { tr: "×10¹⁸ /s", en: "×10¹⁸ /s", de: "×10¹⁸ /s" }, vars: { P: { values: [100, 300, 1000] }, Q: { values: [180, 200] }, N: "round(100 * P * 1e6 / (Q * 1.6e-13) / 1e18) / 100" }, where: [HQ("P * 1e6 / (Q * 1.6e-13) / 1e18", 2), ...dist(["N", "P * 1e6 / (Q * 1.6e-13) / 1e18 / 1000", "P / Q", "P * 1e6 / (Q * 1.6e-19) / 1e21"], 2)], answer: "N", distractors: ["P * 1e6 / (Q * 1.6e-13) / 1e18 / 1000", "P / Q", "P * 1e6 / (Q * 1.6e-19) / 1e21"],
        steps: STQ(["Bir fisyonun enerjisi {Q} MeV = {Q} · 1,6·10⁻¹³ J.", "One fission releases {Q} MeV = {Q} · 1.6·10⁻¹³ J.", "Eine Spaltung liefert {Q} MeV = {Q} · 1,6·10⁻¹³ J."], ["Saniyedeki fisyon sayısı = P / E₁ = {P}·10⁶ / ({Q} · 1,6·10⁻¹³) ≈ {N}·10¹⁸.", "Fissions per second = P / E₁ = {P}·10⁶ / ({Q} · 1.6·10⁻¹³) ≈ {N}·10¹⁸.", "Spaltungen pro Sekunde = P / E₁ = {P}·10⁶ / ({Q} · 1,6·10⁻¹³) ≈ {N}·10¹⁸."]),
        figure: (v, f) => reaktF(f, v),
        text: X((w) => w("Isıl gücü {P} MW olan bir reaktörde her ²³⁵U fisyonu ortalama {Q} MeV enerji veriyor. Reaktörde saniyede kaç ×10¹⁸ fisyon olur? (1 MeV = 1,6·10⁻¹³ J)", "In a reactor with thermal power {P} MW, each fission of ²³⁵U releases {Q} MeV on average. How many fissions per second, in units of 10¹⁸, take place? (1 MeV = 1.6·10⁻¹³ J)", "In einem Reaktor mit {P} MW Wärmeleistung liefert jede ²³⁵U-Spaltung im Mittel {Q} MeV. Wie viele Spaltungen pro Sekunde, in 10¹⁸, finden statt? (1 MeV = 1,6·10⁻¹³ J)")) },
      { unit: { tr: "×10¹⁴ J/kg", en: "×10¹⁴ J/kg", de: "×10¹⁴ J/kg" }, vars: { i: { values: [1, 2, 3] }, Q: qPick(QY.Q), mk: `pick(i, ${QYK.join(", ")})`, E: "round(100 * Q * 1.6e-13 / (mk * 1.66e-27) / 1e14) / 100" }, where: [HQ("Q * 1.6e-13 / (mk * 1.66e-27) / 1e14", 2), ...dist(["E", "Q * 1.6e-13 / (mk * 1.66e-27) / 1e14 / mk", "Q * 1.6e-13 / 1.66e-27 / 1e14", "Q * 1.6e-13 / (2 * 1.66e-27) / 1e14"], 2)], answer: "E", distractors: ["Q * 1.6e-13 / (mk * 1.66e-27) / 1e14 / mk", "Q * 1.6e-13 / 1.66e-27 / 1e14", "Q * 1.6e-13 / (2 * 1.66e-27) / 1e14"],
        steps: STQ(["Bir tepkimede yakıt kütlesi = {mk:6} u = {mk:6} · 1,66·10⁻²⁷ kg.", "Fuel mass per reaction = {mk:6} u = {mk:6} · 1.66·10⁻²⁷ kg.", "Brennstoffmasse pro Reaktion = {mk:6} u = {mk:6} · 1,66·10⁻²⁷ kg."], ["E/m = {Q} · 1,6·10⁻¹³ J / ({mk:6} · 1,66·10⁻²⁷ kg) ≈ {E}·10¹⁴ J/kg.", "E/m = {Q} · 1.6·10⁻¹³ J / ({mk:6} · 1.66·10⁻²⁷ kg) ≈ {E}·10¹⁴ J/kg.", "E/m = {Q} · 1,6·10⁻¹³ J / ({mk:6} · 1,66·10⁻²⁷ kg) ≈ {E}·10¹⁴ J/kg."]),
        figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], ["Q = " + f.n(v.Q) + " MeV", "E/m = ?"], FC(f, "yakıtın enerji yoğunluğu", "energy density of the fuel", "Energiedichte des Brennstoffs")),
        text: X((w) => w("Q = {Q} MeV veren " + qIf(QY.tr) + " füzyon tepkimesinde tepkenlerin toplam kütlesi {mk:6} u'dur. Bu yakıtın her kilogramı tümüyle tepkimeye girerse kaç ×10¹⁴ J enerji açığa çıkar? (1 u = 1,66·10⁻²⁷ kg, 1 MeV = 1,6·10⁻¹³ J)", "In the fusion reaction " + qIf(QY.tr) + ", which releases Q = {Q} MeV, the reactants' total mass is {mk:6} u. If each kilogram of this fuel reacts completely, how much energy, in units of 10¹⁴ J, is released? (1 u = 1.66·10⁻²⁷ kg, 1 MeV = 1.6·10⁻¹³ J)", "Bei der Fusion " + qIf(QY.tr) + " (Q = {Q} MeV) haben die Ausgangskerne zusammen {mk:6} u. Wie viel Energie in 10¹⁴ J wird frei, wenn ein Kilogramm dieses Brennstoffs vollständig reagiert? (1 u = 1,66·10⁻²⁷ kg, 1 MeV = 1,6·10⁻¹³ J)")) },
    ],
  });

  QB.add({
    id: "fiz12-atom-q-degeri-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-q-degeri", unit: { tr: "×10¹¹ J", en: "×10¹¹ J", de: "×10¹¹ J" }, decimals: 2,
    scenarios: [
      { vars: { m: { values: [0.5, 1, 2] }, Q: qPick([QY.Q[0]]), E: "round(100 * m * 1e-3 / (5.030151 * 1.66e-27) * Q * 1.6e-13 / 1e11) / 100" }, where: [HQ("m * 1e-3 / (5.030151 * 1.66e-27) * Q * 1.6e-13 / 1e11", 2), ...dist(["E", "m * 1e-3 / (2.014102 * 1.66e-27) * Q * 1.6e-13 / 1e11", "m * 1e-3 / (5.030151 * 1.66e-27) * Q * 1.6e-13 / 1e11 * 2", "m * 1e-3 / (5.030151 * 1.66e-27) * Q * 1.6e-13 / 1e11 / 5"], 2)], answer: "E", distractors: ["m * 1e-3 / (2.014102 * 1.66e-27) * Q * 1.6e-13 / 1e11", "m * 1e-3 / (5.030151 * 1.66e-27) * Q * 1.6e-13 / 1e11 * 2", "m * 1e-3 / (5.030151 * 1.66e-27) * Q * 1.6e-13 / 1e11 / 5"],
        steps: STQ(["Bir tepkimenin yakıtı: 2,014102 + 3,016049 = 5,030151 u ⇒ tepkime sayısı N = {m}·10⁻³ kg / (5,030151 · 1,66·10⁻²⁷ kg).", "Fuel per reaction: 2.014102 + 3.016049 = 5.030151 u ⇒ number of reactions N = {m}·10⁻³ kg / (5.030151 · 1.66·10⁻²⁷ kg).", "Brennstoff pro Reaktion: 2,014102 + 3,016049 = 5,030151 u ⇒ Reaktionszahl N = {m}·10⁻³ kg / (5,030151 · 1,66·10⁻²⁷ kg)."], ["Q = {Q} MeV ⇒ E = N · {Q} · 1,6·10⁻¹³ J ≈ {E}·10¹¹ J.", "Q = {Q} MeV ⇒ E = N · {Q} · 1.6·10⁻¹³ J ≈ {E}·10¹¹ J.", "Q = {Q} MeV ⇒ E = N · {Q} · 1,6·10⁻¹³ J ≈ {E}·10¹¹ J."]),
        figure: (v, f) => tepF(f, ["d", "t"], ["he4", "n"], [FC(f, "yakıt: ", "fuel: ", "Brennstoff: ") + f.n(v.m) + " g", "E = ?"], FC(f, "füzyon yakıtının enerjisi", "energy of fusion fuel", "Energie des Fusionsbrennstoffs")),
        text: X((w) => w("Eşit sayıda ²H ve ³H çekirdeğinden oluşan {m} g'lık yakıt, ²H + ³H → ⁴He + n tepkimesiyle tümüyle tükeniyor. Bir tepkimede Q = {Q} MeV açığa çıktığına göre toplam kaç ×10¹¹ J enerji elde edilir? (m(²H) = 2,014102 u, m(³H) = 3,016049 u; 1 u = 1,66·10⁻²⁷ kg; 1 MeV = 1,6·10⁻¹³ J)", "{m} g of fuel made of equal numbers of ²H and ³H nuclei is used up completely by the reaction ²H + ³H → ⁴He + n. If each reaction releases Q = {Q} MeV, how much energy in total, in units of 10¹¹ J, is obtained? (m(²H) = 2.014102 u, m(³H) = 3.016049 u; 1 u = 1.66·10⁻²⁷ kg; 1 MeV = 1.6·10⁻¹³ J)", "{m} g Brennstoff aus gleich vielen ²H- und ³H-Kernen wird durch ²H + ³H → ⁴He + n vollständig verbraucht. Jede Reaktion liefert Q = {Q} MeV. Wie viel Energie in 10¹¹ J wird insgesamt frei? (m(²H) = 2,014102 u, m(³H) = 3,016049 u; 1 u = 1,66·10⁻²⁷ kg; 1 MeV = 1,6·10⁻¹³ J)")) },
      { unit: "keV", decimals: 0, vars: { i: { values: [1, 2] }, Q: qPick(QAL.Q), Ad: "pick(i, 222, 206)", K: "round(1000 * Q * 4 / (Ad + 4))" }, where: [HQ("1000 * Q * 4 / (Ad + 4)", 0), ...dist(["K", "1000 * Q * Ad / (Ad + 4)", "1000 * Q / 2", "1000 * Q * 4 / Ad / 4"])], answer: "K", distractors: ["1000 * Q * Ad / (Ad + 4)", "1000 * Q / 2", "1000 * Q * 4 / Ad / 4"],
        steps: STQ(["Momentum: p_α = p_ürün ⇒ K_ürün/K_α = m_α/m_ürün = 4/{Ad}.", "Momentum: p_α = p_d ⇒ K_d/K_α = m_α/m_d = 4/{Ad}.", "Impuls: p_α = p_T ⇒ K_T/K_α = m_α/m_T = 4/{Ad}."], ["K_ürün = Q · 4/({Ad} + 4) = {Q} MeV · 4/({Ad} + 4) ≈ {K} keV.", "K_d = Q · 4/({Ad} + 4) = {Q} MeV · 4/({Ad} + 4) ≈ {K} keV.", "K_T = Q · 4/({Ad} + 4) = {Q} MeV · 4/({Ad} + 4) ≈ {K} keV."]),
        figure: (v, f) => tepF(f, QT[qKey(["ra", "po"], v)][0], QT[qKey(["ra", "po"], v)][1], ["Q = " + f.n(v.Q) + " MeV", FC(f, "geri tepme = ?", "recoil = ?", "Rückstoß = ?")], FC(f, "ürün çekirdeğin geri tepmesi", "recoil of the daughter", "Rückstoß des Tochterkerns")),
        text: X((w) => w("Durgun bir çekirdek " + qIf(QAL.tr) + " biçiminde alfa bozunmasına uğruyor ve Q = {Q} MeV açığa çıkıyor. Kütleleri kütle numaralarıyla orantılı alarak geri tepen ürün çekirdeğin kinetik enerjisini keV cinsinden bulun.", "A nucleus at rest alpha-decays as " + qIf(QAL.tr) + ", releasing Q = {Q} MeV. Taking masses proportional to mass numbers, find the recoiling daughter nucleus's kinetic energy in keV.", "Ein ruhender Kern zerfällt als " + qIf(QAL.tr) + " mit Q = {Q} MeV. Mit Massen proportional zu den Massenzahlen: Wie groß ist die kinetische Energie des zurückprallenden Tochterkerns in keV?")) },
      { unit: "g", decimals: 0, vars: { P: { values: [500, 1000, 3000] }, m: "round(P * 1e6 * 86400 / (200 * 1.6e-13) * 235 / 6e23)" }, where: [HQ("P * 1e6 * 86400 / (200 * 1.6e-13) * 235 / 6e23", 0), ...dist(["m", "P * 1e6 * 3600 / (200 * 1.6e-13) * 235 / 6e23", "P * 1e6 * 86400 / (200 * 1.6e-13) / 6e23", "P * 1e6 * 86400 / (200 * 1.6e-13) * 235 / 6e23 / 1000"])], answer: "m", distractors: ["P * 1e6 * 3600 / (200 * 1.6e-13) * 235 / 6e23", "P * 1e6 * 86400 / (200 * 1.6e-13) / 6e23", "P * 1e6 * 86400 / (200 * 1.6e-13) * 235 / 6e23 / 1000"],
        steps: STQ(["Bir günde enerji: {P}·10⁶ W · 86400 s; fisyon sayısı N = E / (200 · 1,6·10⁻¹³ J).", "Energy in a day: {P}·10⁶ W · 86400 s; number of fissions N = E / (200 · 1.6·10⁻¹³ J).", "Energie pro Tag: {P}·10⁶ W · 86400 s; Spaltungen N = E / (200 · 1,6·10⁻¹³ J)."], ["Kütle = N · 235 g / (6·10²³) ≈ {m} g.", "Mass = N · 235 g / (6·10²³) ≈ {m} g.", "Masse = N · 235 g / (6·10²³) ≈ {m} g."]),
        figure: (v, f) => reaktF(f, { P: v.P, Q: 200 }, FC(f, "günlük ²³⁵U = ? g", "²³⁵U per day = ? g", "²³⁵U pro Tag = ? g")),
        text: X((w) => w("Isıl gücü {P} MW olan bir reaktörde her ²³⁵U fisyonu 200 MeV veriyor. Reaktör bir günde kaç gram ²³⁵U tüketir? (1 MeV = 1,6·10⁻¹³ J; 235 g ²³⁵U'da 6·10²³ çekirdek vardır.)", "In a reactor of thermal power {P} MW each fission of ²³⁵U releases 200 MeV. How many grams of ²³⁵U does it use up in one day? (1 MeV = 1.6·10⁻¹³ J; 235 g of ²³⁵U contain 6·10²³ nuclei.)", "In einem Reaktor mit {P} MW Wärmeleistung liefert jede ²³⁵U-Spaltung 200 MeV. Wie viel Gramm ²³⁵U verbraucht er an einem Tag? (1 MeV = 1,6·10⁻¹³ J; 235 g ²³⁵U enthalten 6·10²³ Kerne.)")) },
      { vars: { k: { values: [1, 2, 10] }, H2: "round(100 * k * 3.8e26 / (26.7 * 1.6e-13) * 4 * 1.67e-27 / 1e11) / 100" }, where: [HQ("k * 3.8e26 / (26.7 * 1.6e-13) * 4 * 1.67e-27 / 1e11", 2), ...dist(["H2", "k * 3.8e26 / 9e16 / 1e11", "k * 3.8e26 / (26.7 * 1.6e-13) * 1.67e-27 / 1e11", "k * 3.8e26 / (26.7 * 1.6e-13) * 4 * 1.67e-27 / 1e11 * 2"], 2)], answer: "H2", distractors: ["k * 3.8e26 / 9e16 / 1e11", "k * 3.8e26 / (26.7 * 1.6e-13) * 1.67e-27 / 1e11", "k * 3.8e26 / (26.7 * 1.6e-13) * 4 * 1.67e-27 / 1e11 * 2"],
        steps: STQ(["Saniyedeki tepkime sayısı N = L / (26,7 · 1,6·10⁻¹³ J), L = {k} · 3,8·10²⁶ W.", "Reactions per second N = L / (26.7 · 1.6·10⁻¹³ J), L = {k} · 3.8·10²⁶ W.", "Reaktionen pro Sekunde N = L / (26,7 · 1,6·10⁻¹³ J), L = {k} · 3,8·10²⁶ W."], ["Her tepkime 4 proton harcar: m = 4 · N · 1,67·10⁻²⁷ kg ≈ {H2}·10¹¹ kg/s.", "Each reaction uses 4 protons: m = 4 · N · 1.67·10⁻²⁷ kg ≈ {H2}·10¹¹ kg/s.", "Jede Reaktion verbraucht 4 Protonen: m = 4 · N · 1,67·10⁻²⁷ kg ≈ {H2}·10¹¹ kg/s."]),
        figure: (v, f) => tepF(f, ["p", "p", "p", "p"], ["he4"], ["Q = 26,7 MeV", "L = " + v.k + "·L_{☉}"], FC(f, "yıldızda hidrojen yanması", "hydrogen burning in a star", "Wasserstoffbrennen im Stern")),
        text: X((w) => w("Bir yıldız enerjisini net 4¹H → ⁴He tepkimesinden (her tepkimede 26,7 MeV) elde ediyor ve ışıma gücü {k}·3,8·10²⁶ W'tır. Yıldız saniyede kaç ×10¹¹ kg hidrojen tüketir? (1 MeV = 1,6·10⁻¹³ J; proton kütlesi 1,67·10⁻²⁷ kg)", "A star gets its energy from the net reaction 4¹H → ⁴He (26.7 MeV each) and has luminosity {k}·3.8·10²⁶ W. How much hydrogen, in units of 10¹¹ kg, does it use per second? (1 MeV = 1.6·10⁻¹³ J; proton mass 1.67·10⁻²⁷ kg)", "Ein Stern gewinnt Energie aus der Nettoreaktion 4¹H → ⁴He (je 26,7 MeV) und hat die Leuchtkraft {k}·3,8·10²⁶ W. Wie viel Wasserstoff in 10¹¹ kg verbraucht er pro Sekunde? (1 MeV = 1,6·10⁻¹³ J; Protonenmasse 1,67·10⁻²⁷ kg)")) },
      { unit: "MeV", vars: { i: { values: [1, 2] }, A: qPick(QE.Q.map((q) => -q)), ma: "pick(i, 4, 1)", mX: "pick(i, 14, 3)", K: "round(100 * A * (1 + ma / mX)) / 100" }, where: [HQ("A * (1 + ma / mX)", 2), ...dist(["K", "A", "A * (1 + mX / ma)", "A * ma / mX"], 2)], answer: "K", distractors: ["A", "A * (1 + mX / ma)", "A * ma / mX"],
        steps: STQ(["Momentum korunduğu için ürünlerin bir kinetik enerjisi kalır; tüm |Q| = {A} MeV kullanılamaz.", "Because momentum is conserved the products keep some kinetic energy; not all of the energy can go into |Q| = {A} MeV.", "Wegen der Impulserhaltung behalten die Produkte kinetische Energie; nicht alles geht in |Q| = {A} MeV."], ["Eşik: K_eşik = |Q|·(1 + m_mermi/m_hedef) = {A} · (1 + {ma}/{mX}) ≈ {K} MeV.", "Threshold: K_th = |Q|·(1 + m_projectile/m_target) = {A} · (1 + {ma}/{mX}) ≈ {K} MeV.", "Schwelle: K_S = |Q|·(1 + m_Geschoss/m_Ziel) = {A} · (1 + {ma}/{mX}) ≈ {K} MeV."]),
        figure: (v, f) => tepF(f, QT[qKey(["n14", "tp"], v)][0], QT[qKey(["n14", "tp"], v)][1], ["|Q| = " + f.n(v.A) + " MeV", FC(f, "eşik enerjisi = ?", "threshold = ?", "Schwellenenergie = ?")], FC(f, "durgun hedefe atış", "hitting a target at rest", "Beschuss eines ruhenden Ziels")),
        text: X((w) => w("Durgun {if:i == 1|¹⁴N çekirdeklerine alfa parçacıkları|³H çekirdeklerine protonlar} gönderiliyor; " + qIf(QE.tr) + " tepkimesinin Q değeri −{A} MeV'tur. Kütleleri kütle numaralarıyla orantılı alarak, gönderilen parçacığın tepkimeyi başlatabilecek en küçük kinetik enerjisini (eşik enerjisi, göreli olmayan yaklaşım) MeV cinsinden bulun.", "{if:i == 1|Alpha particles are fired at ¹⁴N nuclei|Protons are fired at ³H nuclei} at rest; the reaction " + qIf(QE.tr) + " has Q = −{A} MeV. Taking masses proportional to mass numbers, find the smallest kinetic energy of the projectile that can start the reaction (threshold energy, non-relativistic), in MeV.", "{if:i == 1|Alphateilchen werden auf ruhende ¹⁴N-Kerne|Protonen werden auf ruhende ³H-Kerne} geschossen; die Reaktion " + qIf(QE.tr) + " hat Q = −{A} MeV. Mit Massen proportional zu den Massenzahlen: Wie groß ist die kleinste kinetische Energie des Geschosses, die die Reaktion auslöst (Schwellenenergie, nichtrelativistisch), in MeV?")) },
    ],
  });

  QB.add({
    id: "fiz12-atom-q-degeri-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-q-degeri", type: "yazili",
    vars: { i: { values: [1, 2, 3] }, dm: `round(100 * pick(i, ${QY.Qh.map((q) => q / 0.9315).join(", ")})) / 100`, Q: qPick(QY.Q), Qd: "Q - 1" },
    parts: [
      P("×10⁻³ u", "dm", 2, ["Tepkimedeki kütle kaybı kaç ×10⁻³ u'dur?", "What is the mass lost in the reaction, in units of 10⁻³ u?", "Wie groß ist der Massenverlust in 10⁻³ u?"], ["Δm = Σm(önce) − Σm(sonra) ≈ {dm}·10⁻³ u.", "Δm = Σm(before) − Σm(after) ≈ {dm}·10⁻³ u.", "Δm = Σm(vorher) − Σm(nachher) ≈ {dm}·10⁻³ u."]),
      P("MeV", "Q", 2, ["Bir tepkimede açığa çıkan enerji kaç MeV'tur?", "How much energy, in MeV, does one reaction release?", "Wie viel Energie in MeV setzt eine Reaktion frei?"], ["Q = Δm · 931,5 MeV/u ≈ {Q} MeV.", "Q = Δm · 931.5 MeV/u ≈ {Q} MeV.", "Q = Δm · 931,5 MeV/u ≈ {Q} MeV."]),
      SEL(["Ürünlerin toplam kütlesi biraz daha büyük olsaydı açığa çıkan enerji nasıl değişirdi?", "If the products' total mass were slightly larger, how would the released energy change?", "Wie änderte sich die frei werdende Energie, wenn die Produkte zusammen etwas mehr Masse hätten?"], "Q", "Qd", ["Kütle kaybı küçülür, Q azalır.", "The mass loss is smaller, so Q decreases.", "Der Massenverlust wird kleiner, Q nimmt ab."]),
    ],
    scenarios: [
      { figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], [], FC(f, "füzyon reaktörü", "fusion reactor", "Fusionsreaktor")), text: qText(["dt", "dd", "dhe3"], "Bir füzyon reaktöründe ", "In a fusion reactor the reaction ", "In einem Fusionsreaktor läuft ", "tepkimesi kullanılıyor. ", "is used. ", "ab. ") },
      { figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], [], FC(f, "yıldız çekirdeği", "a star's core", "Sternkern")), text: qText(["dt", "dd", "dhe3"], "Bir yıldızın çekirdeğinde gerçekleşen tepkimelerden biri ", "One of the reactions in a star's core is ", "Eine der Reaktionen im Kern eines Sterns ist ", "tepkimesidir. ", ". ", ". ") },
      { figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], [], FC(f, "hızlandırıcı deneyi", "accelerator experiment", "Beschleunigerexperiment")), text: qText(["dt", "dd", "dhe3"], "Bir hızlandırıcıda hızlandırılan çekirdeklerle ", "In an accelerator, nuclei are made to undergo ", "In einem Beschleuniger wird mit schnellen Kernen ", "tepkimesi oluşturuluyor. ", ". ", " ausgelöst. ") },
      { figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], [], FC(f, "nötron kaynağı", "neutron source", "Neutronenquelle")), text: qText(["dt", "dd", "dhe3"], "Bir laboratuvar kaynağında ", "A laboratory source uses ", "Eine Laborquelle nutzt ", "tepkimesinden yararlanılıyor. ", ". ", ". ") },
      { figure: (v, f) => tepF(f, QT[qKey(["dt", "dd", "dhe3"], v)][0], QT[qKey(["dt", "dd", "dhe3"], v)][1], [], FC(f, "ders kitabı tablosu", "textbook table", "Lehrbuchtabelle")), text: qText(["dt", "dd", "dhe3"], "Bir tablodaki atom kütleleriyle ", "Using the atomic masses in a table, consider ", "Mit den Atommassen einer Tabelle betrachte ", "tepkimesini inceleyin. ", ". ", ". ") },
    ],
  });
  // =====================================================================================
  // Aile "a12-elektron-dalgasi": de Broglie dalga boyu λ = h/p. V gerilimiyle hızlanan elektron: λ = 1,23/√V nm.
  // Bohr modelinde yörünge çevresi tam sayıda dalga boyu içerir: 2πr_n = n·λ, r_n = 0,053·n²/Z nm.
  // =====================================================================================
  // tabancaF: elektron tabancası ve dalga. o: { VEt, ust, alt, par (parçacık etiketi) }
  const tabancaF = (f, o) => {
    const s = f.svg(340, 190), cy = 96;
    s.add(f.rect(20, cy - 30, 10, 60, "obj", 2), f.rect(80, cy - 30, 6, 24, "obj", 1), f.rect(80, cy + 6, 6, 24, "obj", 1));
    s.add(H(f, 25, cy + 46, "−", { size: 13 }), H(f, 83, cy + 46, "+", { size: 13 }), ...(o.VEt === "" ? [] : [H(f, 54, cy - 38, o.VEt || "V", { size: 10 })]));
    let d = `M96,${cy}`; for (let x = 96; x <= 300; x += 2) d += ` L${x},${(cy + 8 * Math.sin((x - 96) / 34 * 2 * Math.PI)).toFixed(1)}`;
    s.add(f.circle(40, cy, 4, "dot"), f.arrow(44, cy, 78, cy, "acc", 5), f.path(d, "acc"), f.arrow(296, cy, 318, cy, "acc", 6));
    s.add(f.dimH(130, 164, cy + 30, "λ", true), H(f, 230, cy - 18, o.par || "e⁻", { size: 11 }));
    (o.ust || []).forEach((t, i) => s.add(H(f, 334, 16 + 16 * i, t, { a: "end", size: 11 })));
    if (o.alt) s.add(H(f, 8, 182, o.alt, { a: "start", size: 11, cls: "mut" }));
    return s;
  };
  // bohrF: çekirdek, n. yörünge ve üstünde n dalgalı duran dalga
  const bohrF = (f, o) => {
    const s = f.svg(340, 190), cx = 104, cy = 96, R = 62, n = o.n || 3;
    s.add(f.circle(cx, cy, 6, "obj"), f.circle(cx, cy, R, "dash"));
    let d = ""; for (let i = 0; i <= 360; i += 3) { const t = i * Math.PI / 180, rr = R + 8 * Math.sin(n * t); d += (i ? " L" : "M") + (cx + rr * Math.cos(t)).toFixed(1) + "," + (cy + rr * Math.sin(t)).toFixed(1); }
    if (o.dalga !== false) s.add(f.path(d + " Z", "acc"));
    s.add(f.line(cx, cy, cx + R * Math.cos(-0.8), cy + R * Math.sin(-0.8), "thin"), H(f, cx + 30 * Math.cos(-0.8) + 6, cy + 30 * Math.sin(-0.8) + 12, "r", { a: "start", size: 10 }));
    (o.ust || []).forEach((t, i) => s.add(H(f, 334, 16 + 16 * i, t, { a: "end", size: 11 })));
    if (o.alt) s.add(H(f, 334, 182, o.alt, { a: "end", size: 11, cls: "mut" }));
    return s;
  };
  const EDN = ["(h = 6,6·10⁻³⁴ J·s; m_e = 9,1·10⁻³¹ kg; V voltla hızlanan elektron için λ = 1,23/√V nm.)", "(h = 6.6·10⁻³⁴ J·s; m_e = 9.1·10⁻³¹ kg; for an electron accelerated through V volts λ = 1.23/√V nm.)", "(h = 6,6·10⁻³⁴ J·s; m_e = 9,1·10⁻³¹ kg; für ein mit V Volt beschleunigtes Elektron λ = 1,23/√V nm.)"];
  const edn = (w) => w(...EDN);
  const HE = (e, k) => `abs(${Math.pow(10, k)} * (${e}) - floor(${Math.pow(10, k)} * (${e})) - 0.5) > 0.03`;
  const STE = (...a) => X((w) => a.map((x) => w(...x)));
  const PM = { tr: "pm", en: "pm", de: "pm" }, NM = { tr: "nm", en: "nm", de: "nm" };
  const BHN = ["(r_n = 0,053·n²/Z nm; π = 3,14)", "(r_n = 0.053·n²/Z nm; π = 3.14)", "(r_n = 0,053·n²/Z nm; π = 3,14)"];
  const bhn = (w) => w(...BHN);

  QB.add({
    id: "fiz12-atom-elektron-dalgasi-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
    aile: "a12-elektron-dalgasi", unit: PM, decimals: 1,
    scenarios: [
      { vars: { V: { values: [25, 100, 150, 900, 2500] }, L: "round(10 * 1230 / sqrt(V)) / 10" }, where: [HE("1230 / sqrt(V)", 1), ...dist(["L", "1230 / V", "1230 * sqrt(V) / 100", "1230 / sqrt(2 * V)"], 1)], answer: "L", distractors: ["1230 / V", "1230 * sqrt(V) / 100", "1230 / sqrt(2 * V)"],
        steps: STE(["eV = p²/(2m) ⇒ λ = h/p = h/√(2meV) = 1,23/√V nm.", "eV = p²/(2m) ⇒ λ = h/p = h/√(2meV) = 1.23/√V nm.", "eV = p²/(2m) ⇒ λ = h/p = h/√(2meV) = 1,23/√V nm."], ["λ = 1,23/√{V} nm = 1230/√{V} pm ≈ {L} pm.", "λ = 1.23/√{V} nm = 1230/√{V} pm ≈ {L} pm.", "λ = 1,23/√{V} nm = 1230/√{V} pm ≈ {L} pm."]),
        figure: (v, f) => tabancaF(f, { VEt: "V = " + v.V + " V", ust: ["λ = ?"], alt: FC(f, "elektron tabancası", "electron gun", "Elektronenkanone") }),
        text: X((w) => w("Durgun hâlden {V} V'luk gerilimle hızlandırılan bir elektronun de Broglie dalga boyu kaç pm'dir? ", "An electron is accelerated from rest through {V} V. What is its de Broglie wavelength, in pm? ", "Ein Elektron wird aus der Ruhe mit {V} V beschleunigt. Wie groß ist seine de-Broglie-Wellenlänge in pm? ") + edn(w)) },
      { unit: NM, decimals: 3, vars: { v: { values: [0.5, 1, 2, 3, 4] }, L: "round(1000 * 6.6e-34 / (9.1e-31 * v * 1e6) * 1e9) / 1000" }, where: [HE("6.6e-34 / (9.1e-31 * v * 1e6) * 1e9", 3), ...dist(["L", "L * 2", "L / 2", "L * 10"], 3)], answer: "L", distractors: ["L * 2", "L / 2", "L * 10"],
        steps: STE(["λ = h/(m·v).", "λ = h/(m·v).", "λ = h/(m·v)."], ["λ = 6,6·10⁻³⁴/(9,1·10⁻³¹ · {v}·10⁶) m ≈ {L} nm.", "λ = 6.6·10⁻³⁴/(9.1·10⁻³¹ · {v}·10⁶) m ≈ {L} nm.", "λ = 6,6·10⁻³⁴/(9,1·10⁻³¹ · {v}·10⁶) m ≈ {L} nm."]),
        figure: (v, f) => tabancaF(f, { VEt: "", ust: ["v = " + f.n(v.v) + "·10⁶ m/s", "λ = ?"], alt: FC(f, "hızdan dalga boyu", "wavelength from speed", "Wellenlänge aus der Geschwindigkeit") }),
        text: X((w) => w("Hızı {v}·10⁶ m/s olan bir elektronun de Broglie dalga boyu kaç nm'dir? ", "What is the de Broglie wavelength of an electron moving at {v}·10⁶ m/s, in nm? ", "Wie groß ist die de-Broglie-Wellenlänge eines Elektrons mit {v}·10⁶ m/s, in nm? ") + edn(w)) },
      { unit: { tr: "×10⁻³⁴ m", en: "×10⁻³⁴ m", de: "×10⁻³⁴ m" }, decimals: 2, vars: { m: { values: [0.05, 0.06, 0.15, 0.45] }, v: { values: [10, 20, 30, 40] }, L: "round(100 * 6.6 / (m * v)) / 100" }, where: [HE("6.6 / (m * v)", 2), "6.6 / (m * v) >= 0.2", ...dist(["L", "6.6 * m * v", "6.6 / m", "6.6 / (m * v * v)"], 2)], answer: "L", distractors: ["6.6 * m * v", "6.6 / m", "6.6 / (m * v * v)"],
        steps: STE(["λ = h/(m·v).", "λ = h/(m·v).", "λ = h/(m·v)."], ["λ = 6,6·10⁻³⁴/({m} · {v}) ≈ {L}·10⁻³⁴ m — ölçülemeyecek kadar küçük.", "λ = 6.6·10⁻³⁴/({m} · {v}) ≈ {L}·10⁻³⁴ m — far too small to observe.", "λ = 6,6·10⁻³⁴/({m} · {v}) ≈ {L}·10⁻³⁴ m — viel zu klein zum Beobachten."]),
        figure: (v, f) => tabancaF(f, { VEt: "", par: FC(f, "top", "ball", "Ball"), ust: ["m = " + f.n(v.m) + " kg", "v = " + v.v + " m/s", "λ = ?"], alt: FC(f, "günlük bir cisim", "an everyday object", "ein Alltagsgegenstand") }),
        text: X((w) => w("Kütlesi {m} kg olan bir top {v} m/s hızla atılıyor. Topun de Broglie dalga boyu kaç ×10⁻³⁴ m'dir? ", "A ball of mass {m} kg is thrown at {v} m/s. What is its de Broglie wavelength, in units of 10⁻³⁴ m? ", "Ein Ball der Masse {m} kg wird mit {v} m/s geworfen. Wie groß ist seine de-Broglie-Wellenlänge in 10⁻³⁴ m? ") + edn(w)) },
      { unit: NM, decimals: 3, vars: { n: { values: [1, 2, 3, 4] }, L: "round(1000 * 2 * 3.14 * 0.053 * n) / 1000" }, where: [HE("2 * 3.14 * 0.053 * n", 3), ...dist(["L", "2 * 3.14 * 0.053 * n * n", "3.14 * 0.053 * n", "0.053 * n * n"], 3)], answer: "L", distractors: ["2 * 3.14 * 0.053 * n * n", "3.14 * 0.053 * n", "0.053 * n * n"],
        steps: STE(["2πr_n = n·λ ⇒ λ = 2πr_n/n, r_n = 0,053·n² nm.", "2πr_n = n·λ ⇒ λ = 2πr_n/n, r_n = 0.053·n² nm.", "2πr_n = n·λ ⇒ λ = 2πr_n/n, r_n = 0,053·n² nm."], ["λ = 2 · 3,14 · 0,053 · {n} ≈ {L} nm.", "λ = 2 · 3.14 · 0.053 · {n} ≈ {L} nm.", "λ = 2 · 3,14 · 0,053 · {n} ≈ {L} nm."]),
        figure: (v, f) => bohrF(f, { n: Math.max(v.n, 2), ust: ["n = " + v.n, "λ = ?"], alt: FC(f, "yörüngede duran dalga", "standing wave on the orbit", "stehende Welle auf der Bahn") }),
        text: X((w) => w("Hidrojen atomunun Bohr modelinde n = {n} yörüngesindeki elektronun de Broglie dalga boyu kaç nm'dir? ", "In the Bohr model of hydrogen, what is the de Broglie wavelength of the electron in the n = {n} orbit, in nm? ", "Wie groß ist im Bohrschen Wasserstoffmodell die de-Broglie-Wellenlänge des Elektrons auf der Bahn n = {n}, in nm? ") + bhn(w)) },
      { unit: { tr: "×10⁻²⁴ kg·m/s", en: "×10⁻²⁴ kg·m/s", de: "×10⁻²⁴ kg·m/s" }, decimals: 2, vars: { L: { values: [0.1, 0.15, 0.2, 0.3, 0.5] }, p: "round(100 * 6.6e-34 / (L * 1e-9) / 1e-24) / 100" }, where: [HE("6.6e-34 / (L * 1e-9) / 1e-24", 2), ...dist(["p", "6.6e-34 * L * 1e-9 / 1e-24 * 1e18", "6.6e-34 / (L * 1e-9) / 1e-24 / 2", "6.6e-34 / (L * L * 1e-18) / 1e-24 * 1e-9"], 2)], answer: "p", distractors: ["6.6e-34 * L * 1e-9 / 1e-24 * 1e18", "6.6e-34 / (L * 1e-9) / 1e-24 / 2", "6.6e-34 / (L * L * 1e-18) / 1e-24 * 1e-9"],
        steps: STE(["p = h/λ.", "p = h/λ.", "p = h/λ."], ["p = 6,6·10⁻³⁴/({L}·10⁻⁹) ≈ {p}·10⁻²⁴ kg·m/s.", "p = 6.6·10⁻³⁴/({L}·10⁻⁹) ≈ {p}·10⁻²⁴ kg·m/s.", "p = 6,6·10⁻³⁴/({L}·10⁻⁹) ≈ {p}·10⁻²⁴ kg·m/s."]),
        figure: (v, f) => tabancaF(f, { VEt: "", ust: ["λ = " + f.n(v.L) + " nm", "p = ?"], alt: FC(f, "dalga boyundan momentum", "momentum from wavelength", "Impuls aus der Wellenlänge") }),
        text: X((w) => w("De Broglie dalga boyu {L} nm olan bir elektronun momentumu kaç ×10⁻²⁴ kg·m/s'dir? ", "An electron has a de Broglie wavelength of {L} nm. What is its momentum, in units of 10⁻²⁴ kg·m/s? ", "Ein Elektron hat die de-Broglie-Wellenlänge {L} nm. Wie groß ist sein Impuls in 10⁻²⁴ kg·m/s? ") + edn(w)) },
    ],
  });

  QB.add({
    id: "fiz12-atom-elektron-dalgasi-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-elektron-dalgasi", unit: "V", decimals: 0,
    scenarios: [
      { vars: { L: { values: [0.05, 0.08, 0.1, 0.123, 0.2] }, V: "round((1.23 / L) ^ 2)" }, where: [HE("(1.23 / L) ^ 2", 0), ...dist(["V", "1.23 / L", "(1.23 / L) ^ 2 / 2", "1.23 / (L * L)"])], answer: "V", distractors: ["1.23 / L", "(1.23 / L) ^ 2 / 2", "1.23 / (L * L)"],
        steps: STE(["λ = 1,23/√V nm ⇒ V = (1,23/λ)².", "λ = 1.23/√V nm ⇒ V = (1.23/λ)².", "λ = 1,23/√V nm ⇒ V = (1,23/λ)²."], ["V = (1,23/{L})² ≈ {V} V.", "V = (1.23/{L})² ≈ {V} V.", "V = (1,23/{L})² ≈ {V} V."]),
        figure: (v, f) => tabancaF(f, { VEt: "V = ?", ust: ["λ = " + f.n(v.L) + " nm"], alt: FC(f, "istenen dalga boyu", "target wavelength", "Zielwellenlänge") }),
        text: X((w) => w("Bir elektron mikroskobunda elektronların de Broglie dalga boyunun {L} nm olması isteniyor. Durgun elektronlar kaç voltluk gerilimle hızlandırılmalıdır? ", "In an electron microscope the electrons should have a de Broglie wavelength of {L} nm. Through how many volts must electrons starting from rest be accelerated? ", "In einem Elektronenmikroskop sollen die Elektronen die de-Broglie-Wellenlänge {L} nm haben. Mit wie vielen Volt muss man ruhende Elektronen beschleunigen? ") + edn(w)) },
      { unit: "", decimals: 1, vars: { j: { values: [1, 2, 3] }, M: "pick(j, 1836, 7294, 1839)", o: "round(10 * sqrt(M)) / 10" }, where: [HE("sqrt(M)", 1), ...dist(["o", "M", "sqrt(M) / 2", "M / 100"], 1)], answer: "o", distractors: ["M", "sqrt(M) / 2", "M / 100"],
        steps: STE(["Aynı kinetik enerji: p = √(2mK) ⇒ λ = h/√(2mK) ∝ 1/√m.", "Same kinetic energy: p = √(2mK) ⇒ λ = h/√(2mK) ∝ 1/√m.", "Gleiche kinetische Energie: p = √(2mK) ⇒ λ = h/√(2mK) ∝ 1/√m."], ["λ_e/λ = √(M/m_e) = √{M} ≈ {o}.", "λ_e/λ = √(M/m_e) = √{M} ≈ {o}.", "λ_e/λ = √(M/m_e) = √{M} ≈ {o}."]),
        figure: (v, f) => tabancaF(f, { VEt: "", par: FC(f, ...[["proton", "proton", "Proton"], ["alfa", "alpha", "Alpha"], ["nötron", "neutron", "Neutron"]][v.j - 1]), ust: ["M = " + v.M + "·m_{e}", "λ_{e}/λ = ?"], alt: FC(f, "aynı enerji, farklı kütle", "same energy, different mass", "gleiche Energie, andere Masse") }),
        text: X((w) => w("Bir elektron ile kütlesi {M}·m_e olan bir {if:j == 1|proton|{if:j == 2|alfa parçacığı|nötron}} aynı kinetik enerjiye sahiptir. Elektronun de Broglie dalga boyu, öbür parçacığınkinin kaç katıdır? (Göreli olmayan.)", "An electron and a {if:j == 1|proton|{if:j == 2|alpha particle|neutron}} of mass {M}·m_e have the same kinetic energy. How many times the other particle's de Broglie wavelength is the electron's? (Non-relativistic.)", "Ein Elektron und ein {if:j == 1|Proton|{if:j == 2|Alphateilchen|Neutron}} der Masse {M}·m_e haben dieselbe kinetische Energie. Das Wievielfache der de-Broglie-Wellenlänge des anderen Teilchens hat das Elektron? (Nichtrelativistisch.)")) },
      { unit: "", decimals: 2, vars: { k: { values: [0.5, 0.8, 1.5, 2, 3] }, o: "round(100 / (k * k)) / 100" }, where: [HE("1 / (k * k)", 2), ...dist(["o", "1 / k", "k * k", "1 / sqrt(k)"], 2)], answer: "o", distractors: ["1 / k", "k * k", "1 / sqrt(k)"],
        steps: STE(["λ = h/√(2mK) ⇒ K ∝ 1/λ².", "λ = h/√(2mK) ⇒ K ∝ 1/λ².", "λ = h/√(2mK) ⇒ K ∝ 1/λ²."], ["K₂/K₁ = (λ₁/λ₂)² = 1/{k}² ≈ {o}.", "K₂/K₁ = (λ₁/λ₂)² = 1/{k}² ≈ {o}.", "K₂/K₁ = (λ₁/λ₂)² = 1/{k}² ≈ {o}."]),
        figure: (v, f) => tabancaF(f, { VEt: "V", ust: ["λ₂ = " + f.n(v.k) + "·λ₁", "K₂/K₁ = ?"], alt: FC(f, "dalga boyu ve enerji", "wavelength and energy", "Wellenlänge und Energie") }),
        text: X((w) => w("Bir elektronun de Broglie dalga boyu {k} katına çıkarılmak isteniyor. Kinetik enerjisi kaç katına getirilmelidir? (Göreli olmayan.)", "An electron's de Broglie wavelength is to become {k} times as large. By what factor must its kinetic energy change? (Non-relativistic.)", "Die de-Broglie-Wellenlänge eines Elektrons soll das {k}-Fache werden. Um welchen Faktor muss sich seine kinetische Energie ändern? (Nichtrelativistisch.)")) },
      { unit: { tr: "×10⁶ m/s", en: "×10⁶ m/s", de: "×10⁶ m/s" }, decimals: 2, vars: { L: { values: [0.2, 0.3, 0.5, 1] }, v: "round(100 * 6.6e-34 / (9.1e-31 * L * 1e-9) / 1e6) / 100" }, where: [HE("6.6e-34 / (9.1e-31 * L * 1e-9) / 1e6", 2), ...dist(["v", "v * 2", "v / 2", "sqrt(v)"], 2)], answer: "v", distractors: ["v * 2", "v / 2", "sqrt(v)"],
        steps: STE(["λ = h/(m·v) ⇒ v = h/(m·λ).", "λ = h/(m·v) ⇒ v = h/(m·λ).", "λ = h/(m·v) ⇒ v = h/(m·λ)."], ["v = 6,6·10⁻³⁴/(9,1·10⁻³¹ · {L}·10⁻⁹) ≈ {v}·10⁶ m/s.", "v = 6.6·10⁻³⁴/(9.1·10⁻³¹ · {L}·10⁻⁹) ≈ {v}·10⁶ m/s.", "v = 6,6·10⁻³⁴/(9,1·10⁻³¹ · {L}·10⁻⁹) ≈ {v}·10⁶ m/s."]),
        figure: (v, f) => tabancaF(f, { VEt: "", ust: ["λ = " + f.n(v.L) + " nm", "v = ?"], alt: FC(f, "dalga boyundan hız", "speed from wavelength", "Geschwindigkeit aus der Wellenlänge") }),
        text: X((w) => w("De Broglie dalga boyu {L} nm olan bir elektronun hızı kaç ×10⁶ m/s'dir? ", "What is the speed of an electron whose de Broglie wavelength is {L} nm, in units of 10⁶ m/s? ", "Wie schnell ist ein Elektron mit der de-Broglie-Wellenlänge {L} nm, in 10⁶ m/s? ") + edn(w)) },
      { vars: { n: { values: [2, 3, 4, 5] }, r: "0.053 * n * n" }, where: dist(["n", "n * n", "n + 1", "2 * n"]), answer: "n", distractors: ["n * n", "n + 1", "2 * n"], unit: "",
        steps: STE(["r_n = 0,053·n² nm ⇒ n² = {r:3}/0,053.", "r_n = 0.053·n² nm ⇒ n² = {r:3}/0.053.", "r_n = 0,053·n² nm ⇒ n² = {r:3}/0,053."], ["n = {n}: yörünge çevresinde {n} tam dalga boyu vardır (2πr = nλ).", "n = {n}: the orbit's circumference holds {n} whole wavelengths (2πr = nλ).", "n = {n}: der Umfang enthält {n} ganze Wellenlängen (2πr = nλ)."]),
        figure: (v, f) => bohrF(f, { n: v.n, dalga: false, ust: ["r = " + f.n(Math.round(v.r * 1000) / 1000) + " nm", FC(f, "dalga sayısı = ?", "number of waves = ?", "Anzahl Wellen = ?")], alt: FC(f, "Bohr yörüngesi", "Bohr orbit", "Bohrsche Bahn") }),
        text: X((w) => w("Hidrojen atomunda elektronun yörünge yarıçapı {r:3} nm'dir. Bu yörüngenin çevresine elektronun kaç de Broglie dalga boyu sığar? ", "In a hydrogen atom the electron's orbital radius is {r:3} nm. How many de Broglie wavelengths of the electron fit around this orbit? ", "Im Wasserstoffatom ist der Bahnradius des Elektrons {r:3} nm. Wie viele de-Broglie-Wellenlängen passen auf den Umfang dieser Bahn? ") + bhn(w)) },
    ],
  });

  QB.add({
    id: "fiz12-atom-elektron-dalgasi-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
    aile: "a12-elektron-dalgasi", unit: "°", decimals: 1,
    scenarios: [
      { vars: { V: { values: [40, 54, 100, 150] }, d: { values: [0.2, 0.215, 0.25] }, t: "round(10 * asin(1.23 / sqrt(V) / d)) / 10" }, where: ["1.23 / sqrt(V) / d < 0.95", HE("asin(1.23 / sqrt(V) / d)", 1), ...dist(["t", "asin(1.23 / V / d) * 10", "atan(1.23 / sqrt(V) / d)", "acos(1.23 / sqrt(V) / d)"], 1)], answer: "t", distractors: ["asin(1.23 / V / d) * 10", "atan(1.23 / sqrt(V) / d)", "acos(1.23 / sqrt(V) / d)"],
        steps: STE(["λ = 1,23/√{V} nm ≈ {=1.23/sqrt(V):4} nm.", "λ = 1.23/√{V} nm ≈ {=1.23/sqrt(V):4} nm.", "λ = 1,23/√{V} nm ≈ {=1.23/sqrt(V):4} nm."], ["Birinci yansıma: d·sin θ = λ ⇒ θ = arcsin(λ/{d}) ≈ {t}°.", "First maximum: d·sin θ = λ ⇒ θ = arcsin(λ/{d}) ≈ {t}°.", "Erstes Maximum: d·sin θ = λ ⇒ θ = arcsin(λ/{d}) ≈ {t}°."]),
        figure: (v, f) => tabancaF(f, { VEt: "V = " + v.V + " V", ust: ["d = " + f.n(v.d) + " nm", "θ = ?"], alt: FC(f, "elektron kırınımı", "electron diffraction", "Elektronenbeugung") }),
        text: X((w) => w("{V} V ile hızlandırılan elektronlar, atomları arasındaki etkin uzaklığı {d} nm olan bir kristal yüzeyine dik gönderiliyor. Birinci kuvvetli saçılma, d·sin θ = λ koşulunu sağlayan θ açısında görülür. θ kaç derecedir? ", "Electrons accelerated through {V} V strike a crystal surface whose effective atomic spacing is {d} nm, at normal incidence. The first strong scattering occurs at the angle θ with d·sin θ = λ. What is θ, in degrees? ", "Mit {V} V beschleunigte Elektronen treffen senkrecht auf eine Kristalloberfläche mit wirksamem Atomabstand {d} nm. Das erste starke Maximum liegt beim Winkel θ mit d·sin θ = λ. Wie groß ist θ in Grad? ") + edn(w)) },
      { unit: "", decimals: 0, vars: { L: { values: [0.05, 0.1, 0.2, 0.5] }, o: "round((1240 / L) / (1.23 / L) ^ 2)" }, where: [HE("(1240 / L) / (1.23 / L) ^ 2", 0), ...dist(["o", "(1.23 / L) ^ 2 / (1240 / L) * 1000", "1240 / 1.23", "1240 * L"])], answer: "o", distractors: ["(1.23 / L) ^ 2 / (1240 / L) * 1000", "1240 / 1.23", "1240 * L"],
        steps: STE(["Foton: E = hc/λ = 1240/λ eV (λ nm). Elektron: K = (1,23/λ)² eV.", "Photon: E = hc/λ = 1240/λ eV (λ in nm). Electron: K = (1.23/λ)² eV.", "Photon: E = hc/λ = 1240/λ eV (λ in nm). Elektron: K = (1,23/λ)² eV."], ["E/K = (1240/{L})/((1,23/{L})²) ≈ {o}.", "E/K = (1240/{L})/((1.23/{L})²) ≈ {o}.", "E/K = (1240/{L})/((1,23/{L})²) ≈ {o}."]),
        figure: (v, f) => tabancaF(f, { VEt: "", ust: ["λ = " + f.n(v.L) + " nm", "E_{foton}/K_{e} = ?"], alt: FC(f, "foton ve elektron", "photon and electron", "Photon und Elektron") }),
        text: X((w) => w("Dalga boyu {L} nm olan bir fotonun enerjisi, aynı de Broglie dalga boyuna sahip bir elektronun kinetik enerjisinin kaç katıdır? (hc = 1240 eV·nm; elektron için K = (1,23/λ)² eV, λ nm)", "A photon has wavelength {L} nm. How many times the kinetic energy of an electron with the same de Broglie wavelength is the photon's energy? (hc = 1240 eV·nm; for the electron K = (1.23/λ)² eV, λ in nm)", "Ein Photon hat die Wellenlänge {L} nm. Das Wievielfache der kinetischen Energie eines Elektrons mit gleicher de-Broglie-Wellenlänge ist die Photonenenergie? (hc = 1240 eV·nm; Elektron: K = (1,23/λ)² eV, λ in nm)")) },
      { unit: NM, decimals: 3, vars: { n: { values: [1, 2, 3] }, Z: { values: [2, 3] }, L: "round(1000 * 2 * 3.14 * 0.053 * n / Z) / 1000" }, where: [HE("2 * 3.14 * 0.053 * n / Z", 3), ...dist(["L", "2 * 3.14 * 0.053 * n * n / Z", "2 * 3.14 * 0.053 * n / (Z * Z)", "2 * 3.14 * 0.053 * n * Z"], 3)], answer: "L", distractors: ["2 * 3.14 * 0.053 * n * n / Z", "2 * 3.14 * 0.053 * n / (Z * Z)", "2 * 3.14 * 0.053 * n * Z"],
        steps: STE(["r_n = 0,053·n²/Z nm; 2πr_n = n·λ.", "r_n = 0.053·n²/Z nm; 2πr_n = n·λ.", "r_n = 0,053·n²/Z nm; 2πr_n = n·λ."], ["λ = 2π · 0,053 · {n}/{Z} ≈ {L} nm.", "λ = 2π · 0.053 · {n}/{Z} ≈ {L} nm.", "λ = 2π · 0,053 · {n}/{Z} ≈ {L} nm."]),
        figure: (v, f) => bohrF(f, { n: Math.max(v.n, 2), ust: ["Z = " + v.Z + ", n = " + v.n, "λ = ?"], alt: FC(f, "tek elektronlu iyon", "one-electron ion", "Ein-Elektronen-Ion") }),
        text: X((w) => w("Tek elektronlu bir iyonda (Z = {Z}) elektron n = {n} yörüngesinde bulunuyor. Elektronun de Broglie dalga boyu kaç nm'dir? ", "In a one-electron ion (Z = {Z}) the electron is in the n = {n} orbit. What is its de Broglie wavelength, in nm? ", "In einem Ein-Elektronen-Ion (Z = {Z}) ist das Elektron auf der Bahn n = {n}. Wie groß ist seine de-Broglie-Wellenlänge in nm? ") + bhn(w)) },
      { unit: PM, decimals: 1, vars: { K: { values: [0.025, 0.05, 0.1, 1] }, L: "round(10 * 6.6e-34 / sqrt(2 * 1.67e-27 * K * 1.6e-19) * 1e12) / 10" }, where: [HE("6.6e-34 / sqrt(2 * 1.67e-27 * K * 1.6e-19) * 1e12", 1), ...dist(["L", "6.6e-34 / (2 * 1.67e-27 * K * 1.6e-19) * 1e-12", "6.6e-34 / sqrt(1.67e-27 * K * 1.6e-19) * 1e12", "6.6e-34 / sqrt(2 * 9.1e-31 * K * 1.6e-19) * 1e12"], 1)], answer: "L", distractors: ["6.6e-34 / (2 * 1.67e-27 * K * 1.6e-19) * 1e-12", "6.6e-34 / sqrt(1.67e-27 * K * 1.6e-19) * 1e12", "6.6e-34 / sqrt(2 * 9.1e-31 * K * 1.6e-19) * 1e12"],
        steps: STE(["p = √(2mK), K = {K} eV = {K} · 1,6·10⁻¹⁹ J.", "p = √(2mK), K = {K} eV = {K} · 1.6·10⁻¹⁹ J.", "p = √(2mK), K = {K} eV = {K} · 1,6·10⁻¹⁹ J."], ["λ = h/p = 6,6·10⁻³⁴/√(2 · 1,67·10⁻²⁷ · {K} · 1,6·10⁻¹⁹) ≈ {L} pm.", "λ = h/p = 6.6·10⁻³⁴/√(2 · 1.67·10⁻²⁷ · {K} · 1.6·10⁻¹⁹) ≈ {L} pm.", "λ = h/p = 6,6·10⁻³⁴/√(2 · 1,67·10⁻²⁷ · {K} · 1,6·10⁻¹⁹) ≈ {L} pm."]),
        figure: (v, f) => tabancaF(f, { VEt: "", par: "n", ust: ["K = " + f.n(v.K) + " eV", "λ = ?"], alt: FC(f, "yavaş nötronlar", "slow neutrons", "langsame Neutronen") }),
        text: X((w) => w("Kinetik enerjisi {K} eV olan bir nötronun de Broglie dalga boyu kaç pm'dir? (nötron kütlesi 1,67·10⁻²⁷ kg; 1 eV = 1,6·10⁻¹⁹ J; h = 6,6·10⁻³⁴ J·s)", "What is the de Broglie wavelength, in pm, of a neutron with kinetic energy {K} eV? (neutron mass 1.67·10⁻²⁷ kg; 1 eV = 1.6·10⁻¹⁹ J; h = 6.6·10⁻³⁴ J·s)", "Wie groß ist die de-Broglie-Wellenlänge in pm eines Neutrons mit {K} eV kinetischer Energie? (Neutronenmasse 1,67·10⁻²⁷ kg; 1 eV = 1,6·10⁻¹⁹ J; h = 6,6·10⁻³⁴ J·s)")) },
      { unit: "", decimals: 2, vars: { V1: { values: [50, 100, 200] }, k: { values: [2, 4, 9, 16] }, o: "round(100 * sqrt(k)) / 100" }, where: [HE("sqrt(k)", 2), ...dist(["o", "k", "1 / sqrt(k)", "k / 2"], 2)], answer: "o", distractors: ["k", "1 / sqrt(k)", "k / 2"],
        steps: STE(["λ = 1,23/√V nm ⇒ λ ∝ 1/√V.", "λ = 1.23/√V nm ⇒ λ ∝ 1/√V.", "λ = 1,23/√V nm ⇒ λ ∝ 1/√V."], ["λ₁/λ₂ = √(V₂/V₁) = √{k} ≈ {o}.", "λ₁/λ₂ = √(V₂/V₁) = √{k} ≈ {o}.", "λ₁/λ₂ = √(V₂/V₁) = √{k} ≈ {o}."]),
        figure: (v, f) => tabancaF(f, { VEt: "V₁ = " + v.V1 + " V", ust: ["V₂ = " + v.k + "·V₁", "λ₁/λ₂ = ?"], alt: FC(f, "iki gerilim", "two voltages", "zwei Spannungen") }),
        text: X((w) => w("Bir elektron önce {V1} V ile, başka bir elektron {k}·{V1} V ile durgun hâlden hızlandırılıyor. Birinci elektronun de Broglie dalga boyu ikincininkinin kaç katıdır? ", "One electron is accelerated from rest through {V1} V and another through {k}·{V1} V. How many times the second's de Broglie wavelength is the first's? ", "Ein Elektron wird aus der Ruhe mit {V1} V beschleunigt, ein anderes mit {k}·{V1} V. Das Wievielfache der de-Broglie-Wellenlänge des zweiten hat das erste? ") + edn(w)) },
    ],
  });

  QB.add({
    id: "fiz12-atom-elektron-dalgasi-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
    aile: "a12-elektron-dalgasi", type: "yazili",
    vars: { i: { values: [1, 2, 3] }, V: "pick(i, 100, 2500, 25)", L: "round(10 * 1230 / sqrt(V)) / 10", p: "round(100 * 6.6e-34 / (1230 / sqrt(V) * 1e-12) / 1e-24) / 100", L2: "1230 / sqrt(4 * V)" },
    parts: [
      P("pm", "L", 1, ["Elektronun de Broglie dalga boyu kaç pm'dir?", "What is the electron's de Broglie wavelength, in pm?", "Wie groß ist die de-Broglie-Wellenlänge des Elektrons, in pm?"], ["λ = 1230/√{V} pm ≈ {L} pm.", "λ = 1230/√{V} pm ≈ {L} pm.", "λ = 1230/√{V} pm ≈ {L} pm."]),
      P("×10⁻²⁴ kg·m/s", "p", 2, ["Elektronun momentumu kaç ×10⁻²⁴ kg·m/s'dir?", "What is the electron's momentum, in units of 10⁻²⁴ kg·m/s?", "Wie groß ist der Impuls des Elektrons, in 10⁻²⁴ kg·m/s?"], ["p = h/λ = 6,6·10⁻³⁴/({L}·10⁻¹²) ≈ {p}·10⁻²⁴ kg·m/s.", "p = h/λ = 6.6·10⁻³⁴/({L}·10⁻¹²) ≈ {p}·10⁻²⁴ kg·m/s.", "p = h/λ = 6,6·10⁻³⁴/({L}·10⁻¹²) ≈ {p}·10⁻²⁴ kg·m/s."]),
      SEL(["Gerilim artırılırsa elektronun dalga boyu nasıl değişir?", "If the voltage is raised, how does the electron's wavelength change?", "Wie ändert sich die Wellenlänge, wenn die Spannung erhöht wird?"], "L", "L2", ["λ ∝ 1/√V: dalga boyu azalır.", "λ ∝ 1/√V: the wavelength decreases.", "λ ∝ 1/√V: die Wellenlänge nimmt ab."]),
    ],
    scenarios: [
      { figure: (v, f) => tabancaF(f, { VEt: "V = " + v.V + " V", alt: FC(f, "elektron mikroskobu", "electron microscope", "Elektronenmikroskop") }), text: X((w) => w("Bir elektron mikroskobunda elektronlar durgun hâlden {V} V ile hızlandırılıyor. ", "In an electron microscope electrons are accelerated from rest through {V} V. ", "In einem Elektronenmikroskop werden Elektronen aus der Ruhe mit {V} V beschleunigt. ") + edn(w)) },
      { figure: (v, f) => tabancaF(f, { VEt: "V = " + v.V + " V", alt: FC(f, "katot ışını tüpü", "cathode-ray tube", "Kathodenstrahlröhre") }), text: X((w) => w("Bir katot ışını tüpünde elektronlar {V} V'luk gerilimle hızlandırılıyor. ", "In a cathode-ray tube electrons are accelerated through {V} V. ", "In einer Kathodenstrahlröhre werden Elektronen mit {V} V beschleunigt. ") + edn(w)) },
      { figure: (v, f) => tabancaF(f, { VEt: "V = " + v.V + " V", alt: FC(f, "kırınım deneyi", "diffraction experiment", "Beugungsversuch") }), text: X((w) => w("Bir elektron kırınımı deneyinde elektronlar {V} V ile hızlandırılıp ince bir grafit katmanına gönderiliyor. ", "In an electron-diffraction experiment electrons accelerated through {V} V are sent onto a thin graphite layer. ", "In einem Elektronenbeugungsversuch werden mit {V} V beschleunigte Elektronen auf eine dünne Graphitschicht geschickt. ") + edn(w)) },
      { figure: (v, f) => tabancaF(f, { VEt: "V = " + v.V + " V", alt: FC(f, "laboratuvar", "laboratory", "Labor") }), text: X((w) => w("Laboratuvarda bir elektron, aralarında {V} V bulunan iki levha arasında durgun hâlden hızlandırılıyor. ", "In the lab an electron is accelerated from rest between two plates with {V} V between them. ", "Im Labor wird ein Elektron aus der Ruhe zwischen zwei Platten mit {V} V beschleunigt. ") + edn(w)) },
      { figure: (v, f) => tabancaF(f, { VEt: "V = " + v.V + " V", alt: FC(f, "simülasyon", "simulation", "Simulation") }), text: X((w) => w("Bir simülasyonda elektron {V} V'luk potansiyel farkından geçerek hızlanıyor (başlangıçta durgun). ", "In a simulation an electron speeds up through a potential difference of {V} V (starting at rest). ", "In einer Simulation durchläuft ein Elektron eine Spannung von {V} V (anfangs in Ruhe). ") + edn(w)) },
    ],
  });
})();
