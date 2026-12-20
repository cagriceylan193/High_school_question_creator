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
})();
