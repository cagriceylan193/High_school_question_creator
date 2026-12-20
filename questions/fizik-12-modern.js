// FİZİK · 12. sınıf modern fizik — yeni aileler (#222).
// Her aile: kolay (doğrudan), orta (ters soru), zor (iki adım) test kalıbı ve bir açık uçlu kalıp; her kalıpta 5 kurgu.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-fizik-12-modern.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const p = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${p} * (${exprs[i]})) != round(${p} * (${exprs[j]}))`); return out; };
  const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
  const SEL = (t, before, after, sol) => ({ kind: "select", points: 1, text: L3(...t), change: { before, after }, solution: L3(...sol) });
  const ST = (a, b) => X((w) => [w(...a), w(...b)]);
  const panel = (f, x, y, sat, w) => f.rect(x, y, w || 130, 14 + 20 * sat.length, "obj", 6) + sat.map((t, i) => f.text(x + 8, y + 17 + 20 * i, t, { a: "start", size: 11 })).join("");

  // =====================================================================================
  // Aile "m12-goreli-enerji": toplam enerji E = γ·m·c², kinetik K = (γ − 1)·m·c²; v = 0,6c → γ = 1,25; v = 0,8c → γ = 5/3
  // =====================================================================================
  const GNOT = ["(γ = 1 / √(1 − v²/c²); v = 0,6c için γ = 1,25; v = 0,8c için γ = 5/3.)", "(γ = 1 / √(1 − v²/c²); for v = 0.6c, γ = 1.25; for v = 0.8c, γ = 5/3.)", "(γ = 1 / √(1 − v²/c²); für v = 0,6c ist γ = 1,25; für v = 0,8c ist γ = 5/3.)"];
  const gnot = (w) => w(...GNOT);
  // Sahne: tür = "halka" (dairesel hızlandırıcı), "dogrusal", "kozmik", "kaynak"; parçacık ve hız oku; sağda bilgi
  const goreli = (f, tur, sat, vEt) => {
    const s = f.svg(340, 190);
    if (tur === "halka") { s.add(f.circle(90, 96, 66, "ln"), f.circle(90, 96, 58, "thin"), f.dot(90 + 62 * Math.cos(-0.6), 96 + 62 * Math.sin(-0.6), 5), f.arrow(90 + 62 * Math.cos(-0.6) + 6, 96 + 62 * Math.sin(-0.6) - 8, 90 + 62 * Math.cos(-1.1) + 16, 96 + 62 * Math.sin(-1.1) - 10, "acc", 7)); if (vEt) s.add(H(f, 90, 96, vEt, { size: 11 })); }
    else if (tur === "dogrusal") { s.add(f.rect(10, 80, 150, 30, "obj", 6)); for (let x = 22; x < 140; x += 28) s.add(f.rect(x, 84, 18, 22, "thin", 2)); s.add(f.dot(166, 95, 5), f.arrow(172, 95, 186, 95, "acc", 6)); if (vEt) s.add(H(f, 85, 126, vEt, { size: 11 })); }
    else if (tur === "kozmik") { s.add(f.path("M10,150 q 80,-20 160,0", "thin"), f.text(40, 170, FC(f, "yer yüzeyi", "ground", "Erdboden"), { size: 10, cls: "mut" }), f.dot(60, 30, 5), f.arrow(64, 36, 110, 120, "acc", 7)); if (vEt) s.add(H(f, 100, 64, vEt, { size: 11, a: "start" })); }
    else if (tur === "manyetik") { s.add(f.rect(14, 30, 160, 140, "ghost", 4)); for (let x = 34; x < 170; x += 30) for (let y = 46; y < 170; y += 30) s.add(f.circle(x, y, 2.2, "dot")); s.add(f.path("M14,150 Q100,150 150,60", "acc"), f.dot(150, 60, 5), H(f, 30, 20, "B", { size: 11, a: "start" })); if (vEt) s.add(H(f, 14, 182, vEt, { size: 11, a: "start" })); }
    else { s.add(f.rect(10, 80, 64, 30, "obj", 4), f.text(42, 95, FC(f, "kaynak", "source", "Quelle"), { size: 10 }), f.dot(110, 95, 5), f.arrow(118, 95, 170, 95, "acc", 7)); if (vEt) s.add(H(f, 140, 78, vEt, { size: 11 })); }
    s.add(panel(f, 188, 20, sat, 148));
    return s;
  };
  const GV = (mc2s, vs) => ({ mc2: { values: mc2s }, b: { values: vs }, g: "if(b == 6, 1.25, 5 / 3)", E: "round(10 * g * mc2) / 10", K: "round(10 * (g - 1) * mc2) / 10" });
  const SG1 = ST(["Hareketli parçacığın toplam enerjisi E = γ·m·c²'dir; durgun enerji m·c² = {mc2} MeV ve γ = {if:b == 6|1,25|5/3}.", "The total energy of a moving particle is E = γ·m·c²; rest energy m·c² = {mc2} MeV and γ = {if:b == 6|1.25|5/3}.", "Die Gesamtenergie eines bewegten Teilchens ist E = γ·m·c²; Ruheenergie m·c² = {mc2} MeV und γ = {if:b == 6|1,25|5/3}."], ["E = {=g:4} · {mc2} = {E:1} MeV.", "E = {=g:4} · {mc2} = {E:1} MeV.", "E = {=g:4} · {mc2} = {E:1} MeV."]);
  const DG1 = ["mc2", "round(10 * (g - 1) * mc2) / 10", "round(10 * mc2 / g) / 10"];
  const WG1 = dist(["E", ...DG1], 1);
  const vlab = (f, v) => "v = 0," + v.b + "c";
  QB.add({
    id: "fiz12-modern-goreli-enerji-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
    aile: "m12-goreli-enerji", unit: "MeV", decimals: 1,
    scenarios: [
      { vars: GV([938], [6, 8]), where: WG1, answer: "E", distractors: DG1, steps: SG1,
        figure: (v, f) => goreli(f, "halka", ["p⁺", "mc² = " + f.n(v.mc2) + " MeV", "E = ?"], "v = 0," + v.b + "c"),
        text: X((w) => w("Dairesel bir hızlandırıcıda bir proton (durgun enerjisi 938 MeV) ışık hızının 0,{b} katı hızla dolanıyor. Protonun toplam enerjisi kaç MeV'tur? ", "A proton (rest energy 938 MeV) circulates in a circular accelerator at 0.{b} times the speed of light. What is the total energy of the proton, in MeV? ", "Ein Proton (Ruheenergie 938 MeV) umläuft einen Kreisbeschleuniger mit dem 0,{b}-Fachen der Lichtgeschwindigkeit. Wie groß ist die Gesamtenergie des Protons in MeV? ") + gnot(w)) },
      { vars: GV([105.6], [6, 8]), where: WG1, answer: "E", distractors: DG1, steps: SG1,
        figure: (v, f) => goreli(f, "kozmik", ["μ⁻", "mc² = " + f.n(v.mc2) + " MeV", "E = ?"], "v = 0," + v.b + "c"),
        text: X((w) => w("Kozmik ışınların atmosferde oluşturduğu bir müon (durgun enerjisi 105,6 MeV) yere doğru ışık hızının 0,{b} katı hızla iniyor. Müonun toplam enerjisi kaç MeV'tur? ", "A muon (rest energy 105.6 MeV) produced by cosmic rays in the atmosphere travels towards the ground at 0.{b} times the speed of light. What is the total energy of the muon, in MeV? ", "Ein durch kosmische Strahlung in der Atmosphäre erzeugtes Myon (Ruheenergie 105,6 MeV) fliegt mit dem 0,{b}-Fachen der Lichtgeschwindigkeit zum Erdboden. Wie groß ist seine Gesamtenergie in MeV? ") + gnot(w)) },
      { vars: GV([0.511], [6, 8]), unit: "keV", where: dist(["1000 * g * mc2", "1000 * mc2", "1000 * (g - 1) * mc2", "1000 * mc2 / g"], 1), answer: "round(10000 * g * mc2) / 10", distractors: ["511", "round(10000 * (g - 1) * mc2) / 10", "round(10000 * mc2 / g) / 10"],
        steps: ST(["Elektronun durgun enerjisi m·c² = 511 keV; E = γ·m·c².", "The electron's rest energy is m·c² = 511 keV; E = γ·m·c².", "Die Ruheenergie des Elektrons ist m·c² = 511 keV; E = γ·m·c²."], ["E = {=g:4} · 511 = {=round(10000*g*mc2)/10:1} keV.", "E = {=g:4} · 511 = {=round(10000*g*mc2)/10:1} keV.", "E = {=g:4} · 511 = {=round(10000*g*mc2)/10:1} keV."]),
        figure: (v, f) => goreli(f, "dogrusal", ["e⁻", "mc² = 511 keV", "E = ?"], "v = 0," + v.b + "c"),
        text: X((w) => w("Bir hastanedeki doğrusal hızlandırıcıda elektronlar (durgun enerjisi 511 keV) ışık hızının 0,{b} katına kadar hızlandırılıyor. Bir elektronun toplam enerjisi kaç keV'tur? ", "In a hospital linear accelerator electrons (rest energy 511 keV) are accelerated to 0.{b} times the speed of light. What is the total energy of one electron, in keV? ", "In einem Linearbeschleuniger eines Krankenhauses werden Elektronen (Ruheenergie 511 keV) auf das 0,{b}-Fache der Lichtgeschwindigkeit beschleunigt. Wie groß ist die Gesamtenergie eines Elektrons in keV? ") + gnot(w)) },
      { vars: GV([3727], [6]), where: WG1, answer: "E", distractors: DG1, steps: SG1,
        figure: (v, f) => goreli(f, "kaynak", ["α", "mc² = " + f.n(v.mc2) + " MeV", "E = ?"], "v = 0," + v.b + "c"),
        text: X((w) => w("Bir deney düzeneğinde alfa parçacıkları (durgun enerjisi 3727 MeV) ışık hızının 0,{b} katına ulaşacak şekilde hızlandırılıyor. Bir alfa parçacığının toplam enerjisi kaç MeV'tur? ", "In an experimental set-up, alpha particles (rest energy 3727 MeV) are accelerated to 0.{b} times the speed of light. What is the total energy of one alpha particle, in MeV? ", "In einem Versuchsaufbau werden Alphateilchen (Ruheenergie 3727 MeV) auf das 0,{b}-Fache der Lichtgeschwindigkeit beschleunigt. Wie groß ist die Gesamtenergie eines Alphateilchens in MeV? ") + gnot(w)) },
      { // kinetik enerji (model değişir)
        vars: GV([938], [6, 8]), where: dist(["K", "mc2", "E", "round(5 * mc2 * (b / 10) * (b / 10)) / 10"], 1), answer: "K", distractors: ["E", "round(5 * mc2 * (b / 10) * (b / 10)) / 10", "mc2"],
        steps: ST(["Kinetik enerji toplam enerjiden durgun enerjinin çıkarılmasıyla bulunur: K = (γ − 1)·m·c².", "The kinetic energy is the total energy minus the rest energy: K = (γ − 1)·m·c².", "Die kinetische Energie ist Gesamtenergie minus Ruheenergie: K = (γ − 1)·m·c²."], ["K = ({=g:4} − 1) · {mc2} = {K:1} MeV. (Klasik ½mv² = {=round(5*mc2*(b/10)*(b/10))/10:1} MeV bu hızda yanlış sonuç verir.)", "K = ({=g:4} − 1) · {mc2} = {K:1} MeV. (The classical ½mv² = {=round(5*mc2*(b/10)*(b/10))/10:1} MeV is wrong at this speed.)", "K = ({=g:4} − 1) · {mc2} = {K:1} MeV. (Das klassische ½mv² = {=round(5*mc2*(b/10)*(b/10))/10:1} MeV ist bei dieser Geschwindigkeit falsch.)"]),
        figure: (v, f) => goreli(f, "manyetik", ["p⁺", "mc² = " + f.n(v.mc2) + " MeV", "K = ?"], "v = 0," + v.b + "c"),
        text: X((w) => w("Bir araştırma merkezinde manyetik alanla yönlendirilen bir proton (durgun enerjisi 938 MeV) ışık hızının 0,{b} katı hızla hareket ediyor. Protonun kinetik enerjisi kaç MeV'tur? ", "At a research centre a proton (rest energy 938 MeV) steered by a magnetic field moves at 0.{b} times the speed of light. What is the proton's kinetic energy, in MeV? ", "In einem Forschungszentrum bewegt sich ein von einem Magnetfeld gelenktes Proton (Ruheenergie 938 MeV) mit dem 0,{b}-Fachen der Lichtgeschwindigkeit. Wie groß ist seine kinetische Energie in MeV? ") + gnot(w)) },
    ],
  });
  // ---------- orta: enerjiden hız (v/c) ----------
  const GV2 = (mc2s, bs) => ({ mc2: { values: mc2s }, b: { values: bs }, be: "if(b > 10, b / 100, b / 10)", g: "1 / sqrt(1 - be * be)", E: "round(10 * g * mc2) / 10", K: "round(10 * (g - 1) * mc2) / 10" });
  const DG2 = ["1 / g", "1 - 1 / g", "sqrt(1 - 1 / g)"];
  const WG2 = dist(["be", ...DG2], 2);
  const SG2 = (bas) => ST(bas, ["γ = {=g:4} ⇒ 1 − v²/c² = 1/γ² = {=1/(g*g):4} ⇒ v/c = √{=1-1/(g*g):4} = {be:2}.", "γ = {=g:4} ⇒ 1 − v²/c² = 1/γ² = {=1/(g*g):4} ⇒ v/c = √{=1-1/(g*g):4} = {be:2}.", "γ = {=g:4} ⇒ 1 − v²/c² = 1/γ² = {=1/(g*g):4} ⇒ v/c = √{=1-1/(g*g):4} = {be:2}."]);
  const SG2E = ["γ = E / (m·c²) = {E} / {mc2}.", "γ = E / (m·c²) = {E} / {mc2}.", "γ = E / (m·c²) = {E} / {mc2}."];
  QB.add({
    id: "fiz12-modern-goreli-hiz-orta", subject: "fizik", topic: "modern", grade: 12, level: 2,
    aile: "m12-goreli-enerji", unit: "", decimals: 2,
    scenarios: [
      { vars: GV2([938], [6, 8]), where: WG2, answer: "be", distractors: DG2, steps: SG2(SG2E),
        figure: (v, f) => goreli(f, "halka", ["p⁺", "mc² = " + f.n(v.mc2) + " MeV", "E = " + f.n(v.E) + " MeV"], "v = ?"),
        text: X((w) => w("Bir hızlandırıcıdaki protonun (durgun enerjisi 938 MeV) toplam enerjisi {E} MeV ölçülüyor. Protonun hızının ışık hızına oranı (v/c) kaçtır? (γ = 1 / √(1 − v²/c²))", "The total energy of a proton (rest energy 938 MeV) in an accelerator is measured as {E} MeV. What is the ratio of the proton's speed to the speed of light (v/c)? (γ = 1 / √(1 − v²/c²))", "Die Gesamtenergie eines Protons (Ruheenergie 938 MeV) in einem Beschleuniger wird zu {E} MeV gemessen. Wie groß ist das Verhältnis seiner Geschwindigkeit zur Lichtgeschwindigkeit (v/c)? (γ = 1 / √(1 − v²/c²))")) },
      { vars: Object.assign(GV2([0.511], [6, 8]), { Ek: "round(10000 * g * mc2) / 10" }), where: WG2, answer: "be", distractors: DG2, steps: SG2(["γ = E / (m·c²) = {Ek} keV / 511 keV.", "γ = E / (m·c²) = {Ek} keV / 511 keV.", "γ = E / (m·c²) = {Ek} keV / 511 keV."]),
        figure: (v, f) => goreli(f, "dogrusal", ["e⁻", "mc² = 511 keV", "E = " + f.n(v.Ek) + " keV"], "v = ?"),
        text: X((w) => w("Bir doğrusal hızlandırıcıdan çıkan elektronların (durgun enerjisi 511 keV) toplam enerjisi {Ek} keV'tur. Elektronların hızının ışık hızına oranı (v/c) kaçtır? (γ = 1 / √(1 − v²/c²))", "Electrons (rest energy 511 keV) leaving a linear accelerator have a total energy of {Ek} keV. What is the ratio of their speed to the speed of light (v/c)? (γ = 1 / √(1 − v²/c²))", "Elektronen (Ruheenergie 511 keV), die einen Linearbeschleuniger verlassen, haben die Gesamtenergie {Ek} keV. Wie groß ist das Verhältnis ihrer Geschwindigkeit zur Lichtgeschwindigkeit (v/c)? (γ = 1 / √(1 − v²/c²))")) },
      { vars: GV2([105.6], [6, 8]), where: WG2, answer: "be", distractors: DG2, steps: SG2(SG2E),
        figure: (v, f) => goreli(f, "kozmik", ["μ⁻", "mc² = " + f.n(v.mc2) + " MeV", "E = " + f.n(v.E) + " MeV"], "v = ?"),
        text: X((w) => w("Bir dağ gözlemevindeki dedektör, toplam enerjisi {E} MeV olan bir müon (durgun enerjisi 105,6 MeV) kaydediyor. Müonun hızının ışık hızına oranı (v/c) kaçtır? (γ = 1 / √(1 − v²/c²))", "A detector at a mountain observatory records a muon (rest energy 105.6 MeV) with total energy {E} MeV. What is the ratio of the muon's speed to the speed of light (v/c)? (γ = 1 / √(1 − v²/c²))", "Ein Detektor in einem Bergobservatorium registriert ein Myon (Ruheenergie 105,6 MeV) mit der Gesamtenergie {E} MeV. Wie groß ist das Verhältnis seiner Geschwindigkeit zur Lichtgeschwindigkeit (v/c)? (γ = 1 / √(1 − v²/c²))")) },
      { // kinetik enerji verilir
        vars: GV2([938], [6, 8]), where: WG2, answer: "be", distractors: DG2, steps: SG2(["γ = 1 + K / (m·c²) = 1 + {K} / {mc2}.", "γ = 1 + K / (m·c²) = 1 + {K} / {mc2}.", "γ = 1 + K / (m·c²) = 1 + {K} / {mc2}."]),
        figure: (v, f) => goreli(f, "manyetik", ["p⁺", "mc² = " + f.n(v.mc2) + " MeV", "K = " + f.n(v.K) + " MeV"], "v = ?"),
        text: X((w) => w("Bir proton tedavisi merkezinde tümöre gönderilen protonların (durgun enerjisi 938 MeV) kinetik enerjisi {K} MeV'tur. Protonların hızının ışık hızına oranı (v/c) kaçtır? (γ = 1 / √(1 − v²/c²))", "At a proton-therapy centre the protons (rest energy 938 MeV) sent to a tumour have a kinetic energy of {K} MeV. What is the ratio of their speed to the speed of light (v/c)? (γ = 1 / √(1 − v²/c²))", "In einem Protonentherapiezentrum haben die auf einen Tumor gerichteten Protonen (Ruheenergie 938 MeV) die kinetische Energie {K} MeV. Wie groß ist das Verhältnis ihrer Geschwindigkeit zur Lichtgeschwindigkeit (v/c)? (γ = 1 / √(1 − v²/c²))")) },
      { // enerji oranı verilir
        vars: GV2([139.6], [6, 8, 96]), where: WG2, answer: "be", distractors: DG2, steps: SG2(["γ = E / (m·c²) = {=g:4}.", "γ = E / (m·c²) = {=g:4}.", "γ = E / (m·c²) = {=g:4}."]),
        figure: (v, f) => goreli(f, "kaynak", ["π⁺", "E / mc² = " + (v.b === 6 ? "5/4" : v.b === 8 ? "5/3" : "25/7")], "v = ?"),
        text: X((w) => w("Bir hedefe çarpan proton demetinin ürettiği bir pionun (π⁺) toplam enerjisi, durgun enerjisinin {if:b == 6|5/4|{if:b == 8|5/3|25/7}} katıdır. Pionun hızının ışık hızına oranı (v/c) kaçtır? (γ = 1 / √(1 − v²/c²))", "A pion (π⁺) produced when a proton beam hits a target has a total energy {if:b == 6|5/4|{if:b == 8|5/3|25/7}} times its rest energy. What is the ratio of the pion's speed to the speed of light (v/c)? (γ = 1 / √(1 − v²/c²))", "Ein Pion (π⁺), das beim Auftreffen eines Protonenstrahls auf ein Target entsteht, hat eine Gesamtenergie, die das {if:b == 6|5/4|{if:b == 8|5/3|25/7}}-Fache seiner Ruheenergie beträgt. Wie groß ist das Verhältnis seiner Geschwindigkeit zur Lichtgeschwindigkeit (v/c)? (γ = 1 / √(1 − v²/c²))")) },
    ],
  });

  // ---------- zor: kinetik enerji → γ → laboratuvarda alınan yol / ömür ----------
  const ZV = (mc2, tau, bs) => ({ mc2: { values: [mc2] }, t0: { values: [tau] }, b: { values: bs }, be: "b / 10", g: "if(b == 6, 1.25, 5 / 3)", K: "round(10 * (g - 1) * mc2) / 10", d: "be * 3e8 * g * t0" });
  const SZ1 = (birim, k) => ST(["γ = 1 + K / (m·c²) = 1 + {K} / {mc2} = {=g:4} ⇒ v/c = √(1 − 1/γ²) = {be:1}.", "γ = 1 + K / (m·c²) = 1 + {K} / {mc2} = {=g:4} ⇒ v/c = √(1 − 1/γ²) = {be:1}.", "γ = 1 + K / (m·c²) = 1 + {K} / {mc2} = {=g:4} ⇒ v/c = √(1 − 1/γ²) = {be:1}."],
    ["Laboratuvarda ömür γ·τ<sub>0</sub>; alınan yol d = v·γ·τ<sub>0</sub> = {be:1} · 3·10⁸ · {=g:4} · τ<sub>0</sub> = {=round(d*" + Math.pow(10, k) + ")/" + Math.pow(10, k) + ":" + k + "} " + birim + ".", "In the lab the lifetime is γ·τ<sub>0</sub>; the distance covered is d = v·γ·τ<sub>0</sub> = {be:1} · 3·10⁸ · {=g:4} · τ<sub>0</sub> = {=round(d*" + Math.pow(10, k) + ")/" + Math.pow(10, k) + ":" + k + "} " + birim + ".", "Im Labor beträgt die Lebensdauer γ·τ<sub>0</sub>; die Flugstrecke ist d = v·γ·τ<sub>0</sub> = {be:1} · 3·10⁸ · {=g:4} · τ<sub>0</sub> = {=round(d*" + Math.pow(10, k) + ")/" + Math.pow(10, k) + ":" + k + "} " + birim + "."]);
  const ZNOT = ["(c = 3·10⁸ m/s; γ = 1 / √(1 − v²/c²).)", "(c = 3·10⁸ m/s; γ = 1 / √(1 − v²/c²).)", "(c = 3·10⁸ m/s; γ = 1 / √(1 − v²/c²).)"];
  const znot = (w) => w(...ZNOT);
  const DZ = (k) => ["round(" + Math.pow(10, k) + " * be * 3e8 * t0) / " + Math.pow(10, k), "round(" + Math.pow(10, k) + " * 3e8 * g * t0) / " + Math.pow(10, k), "round(" + Math.pow(10, k) + " * be * 3e8 * t0 / g) / " + Math.pow(10, k)];
  const AZ = (k) => "round(" + Math.pow(10, k) + " * d) / " + Math.pow(10, k);
  QB.add({
    id: "fiz12-modern-goreli-omur-zor", subject: "fizik", topic: "modern", grade: 12, level: 3,
    aile: "m12-goreli-enerji", unit: "m", decimals: 0,
    scenarios: [
      { vars: ZV(105.6, 2.2e-6, [6, 8]), where: dist([AZ(0), ...DZ(0)]), answer: AZ(0), distractors: DZ(0), steps: SZ1("m", 0),
        figure: (v, f) => goreli(f, "kozmik", ["μ⁻, mc² = " + f.n(v.mc2) + " MeV", "K = " + f.n(v.K) + " MeV", "τ_{0} = 2,2 μs", "d = ?"]),
        text: X((w) => w("Atmosferin üst katmanlarında oluşan bir müonun (durgun enerjisi 105,6 MeV, durgun ortalama ömrü 2,2 μs) kinetik enerjisi {K} MeV'tur. Müon, Dünya'daki gözlemciye göre ortalama ömrü boyunca kaç m yol alır? ", "A muon produced in the upper atmosphere (rest energy 105.6 MeV, mean lifetime at rest 2.2 μs) has a kinetic energy of {K} MeV. How far, in m, does the muon travel during its mean lifetime as measured by an observer on Earth? ", "Ein in der oberen Atmosphäre erzeugtes Myon (Ruheenergie 105,6 MeV, mittlere Lebensdauer in Ruhe 2,2 μs) hat die kinetische Energie {K} MeV. Welche Strecke in m legt es für einen Beobachter auf der Erde während seiner mittleren Lebensdauer zurück? ") + znot(w)) },
      { decimals: 2, vars: ZV(139.6, 26e-9, [6, 8]), where: dist([AZ(2), ...DZ(2)], 2), answer: AZ(2), distractors: DZ(2), steps: SZ1("m", 2),
        figure: (v, f) => goreli(f, "dogrusal", ["π⁺, mc² = " + f.n(v.mc2) + " MeV", "K = " + f.n(v.K) + " MeV", "τ_{0} = 26 ns", "d = ?"]),
        text: X((w) => w("Bir hızlandırıcıda üretilen pionlar (π⁺; durgun enerjisi 139,6 MeV, durgun ortalama ömrü 26 ns) {K} MeV kinetik enerjiyle bir tünelde ilerliyor. Bir pion laboratuvara göre ortalama ömrü boyunca kaç m yol alır? ", "Pions produced in an accelerator (π⁺; rest energy 139.6 MeV, mean lifetime at rest 26 ns) travel along a tunnel with a kinetic energy of {K} MeV. How far, in m, does a pion travel during its mean lifetime in the lab frame? ", "In einem Beschleuniger erzeugte Pionen (π⁺; Ruheenergie 139,6 MeV, mittlere Lebensdauer in Ruhe 26 ns) fliegen mit der kinetischen Energie {K} MeV durch einen Tunnel. Welche Strecke in m legt ein Pion im Laborsystem während seiner mittleren Lebensdauer zurück? ") + znot(w)) },
      { // laboratuvar ömrü (μs)
        unit: "μs", decimals: 2, vars: ZV(105.6, 2.2e-6, [6, 8]), where: dist(["round(100 * g * 2.2) / 100", "2.2", "round(100 * 2.2 / g) / 100", "round(100 * be * 2.2) / 100"], 2), answer: "round(100 * g * 2.2) / 100", distractors: ["2.2", "round(100 * 2.2 / g) / 100", "round(100 * be * 2.2) / 100"],
        steps: ST(["γ = 1 + K / (m·c²) = 1 + {K} / {mc2} = {=g:4}.", "γ = 1 + K / (m·c²) = 1 + {K} / {mc2} = {=g:4}.", "γ = 1 + K / (m·c²) = 1 + {K} / {mc2} = {=g:4}."], ["Zaman genişlemesi: τ = γ·τ<sub>0</sub> = {=g:4} · 2,2 = {=round(100*g*2.2)/100:2} μs.", "Time dilation: τ = γ·τ<sub>0</sub> = {=g:4} · 2.2 = {=round(100*g*2.2)/100:2} μs.", "Zeitdilatation: τ = γ·τ<sub>0</sub> = {=g:4} · 2,2 = {=round(100*g*2.2)/100:2} μs."]),
        figure: (v, f) => goreli(f, "halka", ["μ⁻, mc² = " + f.n(v.mc2) + " MeV", "K = " + f.n(v.K) + " MeV", "τ_{0} = 2,2 μs", "τ = ?"]),
        text: X((w) => w("Bir depolama halkasında dolanan müonların (durgun enerjisi 105,6 MeV, durgun ortalama ömrü 2,2 μs) kinetik enerjisi {K} MeV'tur. Laboratuvardaki saatle ölçülen ortalama ömür kaç μs'dir? ", "Muons circulating in a storage ring (rest energy 105.6 MeV, mean lifetime at rest 2.2 μs) have a kinetic energy of {K} MeV. What mean lifetime, in μs, is measured with a laboratory clock? ", "In einem Speicherring umlaufende Myonen (Ruheenergie 105,6 MeV, mittlere Lebensdauer in Ruhe 2,2 μs) haben die kinetische Energie {K} MeV. Welche mittlere Lebensdauer in μs misst eine Laboruhr? ") + znot(w)) },
      { decimals: 2, vars: ZV(493.7, 12.4e-9, [6, 8]), where: dist([AZ(2), ...DZ(2)], 2), answer: AZ(2), distractors: DZ(2), steps: SZ1("m", 2),
        figure: (v, f) => goreli(f, "manyetik", ["K⁺, mc² = " + f.n(v.mc2) + " MeV", "K = " + f.n(v.K) + " MeV", "τ_{0} = 12,4 ns", "d = ?"]),
        text: X((w) => w("Bir deneyde üretilen kaonlar (K⁺; durgun enerjisi 493,7 MeV, durgun ortalama ömrü 12,4 ns) {K} MeV kinetik enerjiyle bir dedektöre yöneliyor. Bir kaon laboratuvara göre ortalama ömrü boyunca kaç m yol alır? ", "Kaons produced in an experiment (K⁺; rest energy 493.7 MeV, mean lifetime at rest 12.4 ns) head towards a detector with a kinetic energy of {K} MeV. How far, in m, does a kaon travel during its mean lifetime in the lab frame? ", "In einem Experiment erzeugte Kaonen (K⁺; Ruheenergie 493,7 MeV, mittlere Lebensdauer in Ruhe 12,4 ns) fliegen mit der kinetischen Energie {K} MeV auf einen Detektor zu. Welche Strecke in m legt ein Kaon im Laborsystem während seiner mittleren Lebensdauer zurück? ") + znot(w)) },
      { // ters: yoldan kinetik enerji
        unit: "MeV", decimals: 1, vars: Object.assign(ZV(105.6, 2.2e-6, [6, 8]), { D: "round(be * 3e8 * g * 2.2e-6)" }), where: dist(["K", "round(10 * g * mc2) / 10", "round(5 * mc2 * be * be) / 10", "mc2"], 1), answer: "K", distractors: ["round(10 * g * mc2) / 10", "round(5 * mc2 * be * be) / 10", "mc2"],
        steps: ST(["d = v·γ·τ<sub>0</sub> ⇒ (v/c)·γ = d / (c·τ<sub>0</sub>) = {D} / (3·10⁸ · 2,2·10⁻⁶) = {=D/660:4}. (v/c)·γ = β/√(1 − β²) eşitliğinden β = {be:1}, γ = {=g:4}.", "d = v·γ·τ<sub>0</sub> ⇒ (v/c)·γ = d / (c·τ<sub>0</sub>) = {D} / (3·10⁸ · 2.2·10⁻⁶) = {=D/660:4}. From (v/c)·γ = β/√(1 − β²): β = {be:1}, γ = {=g:4}.", "d = v·γ·τ<sub>0</sub> ⇒ (v/c)·γ = d / (c·τ<sub>0</sub>) = {D} / (3·10⁸ · 2,2·10⁻⁶) = {=D/660:4}. Aus (v/c)·γ = β/√(1 − β²): β = {be:1}, γ = {=g:4}."], ["K = (γ − 1)·m·c² = ({=g:4} − 1) · {mc2} = {K:1} MeV.", "K = (γ − 1)·m·c² = ({=g:4} − 1) · {mc2} = {K:1} MeV.", "K = (γ − 1)·m·c² = ({=g:4} − 1) · {mc2} = {K:1} MeV."]),
        figure: (v, f) => goreli(f, "kozmik", ["μ⁻, mc² = " + f.n(v.mc2) + " MeV", "τ_{0} = 2,2 μs", "d = " + f.n(v.D) + " m", "K = ?"]),
        text: X((w) => w("Bir müon (durgun enerjisi 105,6 MeV, durgun ortalama ömrü 2,2 μs), Dünya'daki gözlemciye göre ortalama ömrü boyunca {D} m yol alıyor. Müonun kinetik enerjisi kaç MeV'tur? ", "A muon (rest energy 105.6 MeV, mean lifetime at rest 2.2 μs) travels {D} m during its mean lifetime as measured by an observer on Earth. What is the muon's kinetic energy, in MeV? ", "Ein Myon (Ruheenergie 105,6 MeV, mittlere Lebensdauer in Ruhe 2,2 μs) legt für einen Beobachter auf der Erde während seiner mittleren Lebensdauer {D} m zurück. Wie groß ist seine kinetische Energie in MeV? ") + znot(w)) },
    ],
  });

  // ---------- açık uçlu ----------
  QB.add({
    id: "fiz12-modern-goreli-enerji-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
    aile: "m12-goreli-enerji", outcome: "FİZ.12.4.1", type: "yazili",
    vars: GV([938], [6, 8]),
    parts: [
      P("MeV", "E", 1, ["Parçacığın toplam enerjisi kaç MeV'tur?", "What is the particle's total energy, in MeV?", "Wie groß ist die Gesamtenergie des Teilchens in MeV?"], ["E = γ·m·c² = {=g:4} · {mc2} = {E:1} MeV.", "E = γ·m·c² = {=g:4} · {mc2} = {E:1} MeV.", "E = γ·m·c² = {=g:4} · {mc2} = {E:1} MeV."]),
      P("MeV", "K", 1, ["Parçacığın kinetik enerjisi kaç MeV'tur?", "What is the particle's kinetic energy, in MeV?", "Wie groß ist die kinetische Energie des Teilchens in MeV?"], ["K = E − m·c² = {E:1} − {mc2} = {K:1} MeV.", "K = E − m·c² = {E:1} − {mc2} = {K:1} MeV.", "K = E − m·c² = {E:1} − {mc2} = {K:1} MeV."]),
      SEL(["Parçacık daha hızlı hareket etseydi toplam enerjisi nasıl değişirdi?", "If the particle moved faster, how would its total energy change?", "Wie würde sich die Gesamtenergie ändern, wenn sich das Teilchen schneller bewegte?"], "g", "g + 1", ["Hız artınca γ artar; E = γ·m·c² de artar.", "A higher speed increases γ, so E = γ·m·c² increases.", "Mit der Geschwindigkeit wächst γ, also auch E = γ·m·c²."]),
    ],
    scenarios: [
      { figure: (v, f) => goreli(f, "halka", ["p⁺", "mc² = " + f.n(v.mc2) + " MeV"], "v = 0," + v.b + "c"), text: X((w) => w("Bir sinkrotronda proton (durgun enerjisi 938 MeV) ışık hızının 0,{b} katı hızla dolanıyor. ", "In a synchrotron a proton (rest energy 938 MeV) circulates at 0.{b} times the speed of light. ", "In einem Synchrotron umläuft ein Proton (Ruheenergie 938 MeV) mit dem 0,{b}-Fachen der Lichtgeschwindigkeit. ") + gnot(w)) },
      { vars: GV([105.6], [6, 8]), figure: (v, f) => goreli(f, "kozmik", ["μ⁻", "mc² = " + f.n(v.mc2) + " MeV"], "v = 0," + v.b + "c"), text: X((w) => w("Bir kozmik ışın müonu (durgun enerjisi 105,6 MeV) atmosferde ışık hızının 0,{b} katı hızla ilerliyor. ", "A cosmic-ray muon (rest energy 105.6 MeV) moves through the atmosphere at 0.{b} times the speed of light. ", "Ein Myon aus der kosmischen Strahlung (Ruheenergie 105,6 MeV) bewegt sich mit dem 0,{b}-Fachen der Lichtgeschwindigkeit durch die Atmosphäre. ") + gnot(w)) },
      { vars: GV([3727], [6]), figure: (v, f) => goreli(f, "kaynak", ["α", "mc² = " + f.n(v.mc2) + " MeV"], "v = 0," + v.b + "c"), text: X((w) => w("Bir iyon hızlandırıcısından çıkan alfa parçacıkları (durgun enerjisi 3727 MeV) ışık hızının 0,{b} katı hızla hedefe yöneliyor. ", "Alpha particles (rest energy 3727 MeV) leaving an ion accelerator head for a target at 0.{b} times the speed of light. ", "Alphateilchen (Ruheenergie 3727 MeV) verlassen einen Ionenbeschleuniger und fliegen mit dem 0,{b}-Fachen der Lichtgeschwindigkeit auf ein Target zu. ") + gnot(w)) },
      { vars: GV([139.6], [6, 8]), figure: (v, f) => goreli(f, "dogrusal", ["π⁺", "mc² = " + f.n(v.mc2) + " MeV"], "v = 0," + v.b + "c"), text: X((w) => w("Bir parçacık fiziği laboratuvarında üretilen pionlar (π⁺; durgun enerjisi 139,6 MeV) ışık hızının 0,{b} katı hızla bir tünelde ilerliyor. ", "Pions produced in a particle-physics lab (π⁺; rest energy 139.6 MeV) travel along a tunnel at 0.{b} times the speed of light. ", "In einem Teilchenphysiklabor erzeugte Pionen (π⁺; Ruheenergie 139,6 MeV) fliegen mit dem 0,{b}-Fachen der Lichtgeschwindigkeit durch einen Tunnel. ") + gnot(w)) },
      { vars: GV([938], [8]), figure: (v, f) => goreli(f, "manyetik", ["p⁺", "mc² = " + f.n(v.mc2) + " MeV"], "v = 0," + v.b + "c"), text: X((w) => w("Bir proton tedavisi cihazında manyetik alanla yönlendirilen protonlar (durgun enerjisi 938 MeV) ışık hızının 0,{b} katı hızla hareket ediyor. ", "In a proton-therapy machine, protons (rest energy 938 MeV) steered by a magnetic field move at 0.{b} times the speed of light. ", "In einer Protonentherapieanlage bewegen sich von einem Magnetfeld gelenkte Protonen (Ruheenergie 938 MeV) mit dem 0,{b}-Fachen der Lichtgeschwindigkeit. ") + gnot(w)) },
    ],
  });
})();
