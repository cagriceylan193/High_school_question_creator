// FİZİK · manyetizma (Maarif 11) — K14 parti 33, aile-36 (2026-12-13): 3 kolay (11. sınıf) + 3 zor (10. sınıf programı, Maarif 11) test kalıbı.
//   kolay: transformatör gerilimi, dönen çerçevede maksimum emk, motor çerçevesinin torku
//   zor:   çapraz iki telin bileşke alanı, raylı çubukta ivme/hız/yol (F = BIL + Newton), düz tel yanındaki çerçevede net kuvvet
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile36.js) yeniden hesaplar. μ₀/(2π) = 2·10⁻⁷ T·m/A, g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const D2R = Math.PI / 180;

  // ================== KOLAY 1) fiz11-manyetizma-trafo-gerilim-kolay: ideal transformatör V_s / V_p = N_s / N_p ==================
  // tur: "dikdortgen" (iki bacak: birincil solda, ikincil sağda), "halka" (toroid), "altust" (birincil üstte, ikincil altta)
  const trafoFig = (f, o) => {
    const s = f.svg(340, o.iEt ? 200 : 180), cx = 170, cy = 88, nP = 9, nS = Math.max(3, Math.min(15, Math.round(9 * o.Ns / o.Np)));
    const lp = "N_p = " + (o.NpEt || f.n(o.Np)), ls = "N_s = " + (o.NsEt || f.n(o.Ns)), vsT = o.VsEt === null ? "" : "V_s = " + (o.VsEt || "?"), fT = (x, y, t, op) => (t ? f.text(x, y, t, op) : "");
    if (o.tur === "halka") {
      const R1 = 50, R2 = 30;
      s.add(f.circle(cx, cy, R1, "ln thick"), f.circle(cx, cy, R2, "ln thick"));
      const sar = (a0, a1, n) => { let g = ""; for (let i = 0; i < n; i++) { const a = (a0 + (a1 - a0) * (i + 0.5) / n) * D2R; g += f.line(cx + (R2 - 6) * Math.cos(a), cy - (R2 - 6) * Math.sin(a), cx + (R1 + 6) * Math.cos(a + 0.1), cy - (R1 + 6) * Math.sin(a + 0.1), "ln"); } return g; };
      s.add(sar(135, 225, nP), sar(-45, 45, nS));
      s.add(f.line(cx - R1 - 6, cy - 22, 70, cy - 40, "thin"), f.line(cx - R1 - 6, cy + 22, 70, cy + 40, "thin"), f.line(cx + R1 + 6, cy - 22, 270, cy - 40, "thin"), f.line(cx + R1 + 6, cy + 22, 270, cy + 40, "thin"));
      s.add(f.text(70, cy - 52, "V_p = " + o.Vp, { cls: "b", halo: true }), fT(270, cy - 52, vsT, { cls: "b", halo: true }), f.text(cx - R1 - 16, cy + 62, lp, { halo: true }), f.text(cx + R1 + 16, cy + 62, ls, { halo: true }));
    } else if (o.tur === "altust") {
      s.add(f.rect(90, 38, 160, 100, "ln thick"), f.rect(116, 62, 108, 52, "ln thick"));
      const sar = (y0, n) => { let g = ""; for (let i = 0; i < n; i++) { const x = 126 + (88 * (i + 0.5)) / n; g += f.line(x - 2, y0 - 4, x + 5, y0 + 28, "ln"); } return g; };
      s.add(sar(34, nP), sar(110, nS));
      s.add(f.line(122, 34, 60, 34, "thin"), f.line(120, 138, 60, 138, "thin"), f.line(218, 34, 280, 34, "thin"), f.line(218, 138, 280, 138, "thin"));
      s.add(f.text(52, 20, "V_p = " + o.Vp, { a: "start", cls: "b", halo: true }), fT(288, 156, vsT, { a: "end", cls: "b", halo: true }), f.text(258, 48, lp, { a: "start", halo: true }), f.text(258, 128, ls, { a: "start", halo: true }));
    } else {
      s.add(f.rect(110, 28, 120, 120, "ln thick"), f.rect(138, 56, 64, 64, "ln thick"));
      const sar = (x0, n) => { let g = ""; for (let i = 0; i < n; i++) { const y = 36 + (104 * (i + 0.5)) / n; g += f.line(x0 - 4, y - 3, x0 + 32, y + 3, "ln"); } return g; };
      s.add(sar(106, nP), sar(206, nS));
      s.add(f.line(102, 40, 56, 40, "thin"), f.line(102, 136, 56, 136, "thin"), f.line(238, 40, 284, 40, "thin"), f.line(238, 136, 284, 136, "thin"));
      s.add(f.text(52, 88, "V_p = " + o.Vp, { a: "end", cls: "b", halo: true }), fT(290, 88, vsT, { a: "start", cls: "b", halo: true }), f.text(60, 168, lp, { halo: true, a: "start" }), f.text(284, 168, ls, { halo: true, a: "end" }));
    }
    if (o.iEt) s.add(f.text(170, 190, o.iEt, { cls: "b", halo: true }));
    if (o.dekor === "fis") s.add(f.circle(28, 40, 6), f.circle(28, 136, 6), f.line(34, 40, 52, 40, "thin"), f.line(34, 136, 52, 136, "thin"));
    return s;
  };
  QB.add({
    id: "fiz11-manyetizma-trafo-gerilim-kolay", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
    aile: "aile36-manyetizma-trafo", outcome: "FİZ.11.2.13", beceri: ["FBAB8"],
    unit: "V", decimals: 1,
    answer: "Vp * Ns / Np", distractors: ["Vp * Np / Ns", "Vp * Ns / (Np + Ns)", "Vp * (Ns / Np) ^ 2", "Vp + Vp * Ns / Np"],
    steps: X((w) => [
      w("İdeal transformatörde birincil ve ikincil sargının gerilimleri sarım sayılarıyla doğru orantılıdır: V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>.",
        "In an ideal transformer the voltages of the primary and secondary windings are proportional to their numbers of turns: V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>.",
        "Beim idealen Transformator sind die Spannungen von Primär- und Sekundärwicklung proportional zu ihren Windungszahlen: V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>."),
      w("V<sub>s</sub> = V<sub>p</sub> · N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {=Vp*Ns/Np:1}.",
        "V<sub>s</sub> = V<sub>p</sub> · N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {=Vp*Ns/Np:1}.",
        "V<sub>s</sub> = V<sub>p</sub> · N<sub>s</sub> / N<sub>p</sub> = {Vp} · {Ns} / {Np} = {=Vp*Ns/Np:1}."),
    ]),
    scenarios: [
      { // k1 telefon şarj adaptörü, indirici, dikdörtgen çekirdek: V_s aranıyor
        vars: { Vp: { values: [220] }, Np: { values: [1100, 2200] }, Ns: { values: [50, 60, 100] } },
        figure: (v, f) => trafoFig(f, { tur: "dikdortgen", Vp: f.n(v.Vp) + " V", Np: v.Np, Ns: v.Ns, dekor: "fis" }),
        text: X((w) => w("Bir cep telefonu şarj adaptöründeki ideal transformatörün birincil sargısı {Np}, ikincil sargısı {Ns} sarımlıdır (şekil). Birincil sargıya {Vp} V'luk şebeke gerilimi uygulanırsa ikincil sargıdaki gerilim kaç V olur?",
          "The ideal transformer in a phone charger has a primary of {Np} turns and a secondary of {Ns} turns (figure). If the {Vp} V mains voltage is applied to the primary, what is the voltage across the secondary, in V?",
          "Der ideale Transformator in einem Handy-Ladegerät hat eine Primärwicklung mit {Np} und eine Sekundärwicklung mit {Ns} Windungen (Abbildung). Liegt die Netzspannung von {Vp} V an der Primärwicklung, wie groß ist die Spannung an der Sekundärwicklung, in V?")),
      },
      { // k2 kapı zili, toroid: N_s aranıyor (ters soru)
        unit: "", vars: { Vp: { values: [110] }, Np: { values: [550, 1100, 1650] }, Vs: { values: [6, 12] }, Ns: "Vs * Np / Vp" },
        answer: "Ns", distractors: ["Np * Vp / Vs", "Np * Vs", "Vp * Vs / Np", "Np + Vs"], decimals: 0,
        steps: X((w) => [
          w("İdeal transformatörde V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> olduğundan N<sub>s</sub> = N<sub>p</sub> · V<sub>s</sub> / V<sub>p</sub>'dir.", "In an ideal transformer V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, so N<sub>s</sub> = N<sub>p</sub> · V<sub>s</sub> / V<sub>p</sub>.", "Beim idealen Transformator gilt V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, also N<sub>s</sub> = N<sub>p</sub> · V<sub>s</sub> / V<sub>p</sub>."),
          w("N<sub>s</sub> = {Np} · {Vs} / {Vp} = {Ns} sarım.", "N<sub>s</sub> = {Np} · {Vs} / {Vp} = {Ns} turns.", "N<sub>s</sub> = {Np} · {Vs} / {Vp} = {Ns} Windungen."),
        ]),
        figure: (v, f) => trafoFig(f, { tur: "halka", Vp: f.n(v.Vp) + " V", VsEt: f.n(v.Vs) + " V", Np: v.Np, Ns: v.Ns, NsEt: "?" }),
        text: X((w) => w("Bir kapı zili düzeneğinde halka biçimli demir çekirdek üzerine sarılmış ideal bir transformatör kullanılıyor: birincil sargı {Np} sarımdır ve {Vp} V'luk gerilime bağlanmıştır (şekil). Zilin {Vs} V'luk gerilimle çalışması isteniyorsa ikincil sargı kaç sarımlı olmalıdır?",
          "An ideal transformer wound on a ring-shaped iron core is used in a doorbell: the primary has {Np} turns and is connected to {Vp} V (figure). If the bell is to work at {Vs} V, how many turns must the secondary have?",
          "In einer Türklingel wird ein idealer Transformator auf einem ringförmigen Eisenkern verwendet: Die Primärwicklung hat {Np} Windungen und liegt an {Vp} V (Abbildung). Soll die Klingel mit {Vs} V arbeiten, wie viele Windungen muss die Sekundärwicklung haben?")),
      },
      { // k3 santral çıkışı, yükseltici (kV), üst-alt sargı
        unit: "kV", vars: { Vp: { values: [11, 22] }, Np: { values: [100, 200] }, Ns: { values: [700, 1000, 1400] } },
        figure: (v, f) => trafoFig(f, { tur: "altust", Vp: f.n(v.Vp) + " kV", Np: v.Np, Ns: v.Ns }),
        text: X((w) => w("Bir santralde jeneratör çıkışındaki {Vp} kV'luk gerilim, ideal bir yükseltici transformatörle iletim hattına verilecektir. Birincil sargı {Np}, ikincil sargı {Ns} sarımlıdır (şekil). İletim hattına uygulanan gerilim kaç kV olur?",
          "At a power plant the {Vp} kV generator output is to be fed into the transmission line through an ideal step-up transformer. The primary has {Np} turns and the secondary {Ns} turns (figure). What voltage is applied to the transmission line, in kV?",
          "In einem Kraftwerk soll die Generatorspannung von {Vp} kV über einen idealen Aufwärtstransformator in die Übertragungsleitung eingespeist werden. Die Primärwicklung hat {Np}, die Sekundärwicklung {Ns} Windungen (Abbildung). Welche Spannung liegt an der Übertragungsleitung, in kV?")),
      },
      { // k4 neon tabela, yükseltici: şebekeden çekilen akım (güç korunumu)
        unit: "A", vars: { Vp: { values: [230] }, Np: { values: [230, 460] }, Ns: { values: [2300, 4600] }, Is: { values: [0.02, 0.05, 0.1] }, Ip: "Is * Ns / Np" },
        answer: "Ip", distractors: ["Is * Np / Ns", "Is", "Is * Ns / Np / 2", "Is + Ns / Np"], decimals: 2,
        steps: X((w) => [
          w("İdeal transformatörde P<sub>p</sub> = P<sub>s</sub> → V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> ve V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> olduğundan I<sub>p</sub> = I<sub>s</sub> · N<sub>s</sub> / N<sub>p</sub>'dir.", "In an ideal transformer P<sub>p</sub> = P<sub>s</sub> → V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> and V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, so I<sub>p</sub> = I<sub>s</sub> · N<sub>s</sub> / N<sub>p</sub>.", "Beim idealen Transformator gilt P<sub>p</sub> = P<sub>s</sub> → V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> und V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, also I<sub>p</sub> = I<sub>s</sub> · N<sub>s</sub> / N<sub>p</sub>."),
          w("I<sub>p</sub> = {Is} · {Ns} / {Np} = {=Is*Ns/Np:2} A.", "I<sub>p</sub> = {Is} · {Ns} / {Np} = {=Is*Ns/Np:2} A.", "I<sub>p</sub> = {Is} · {Ns} / {Np} = {=Is*Ns/Np:2} A."),
        ]),
        figure: (v, f) => trafoFig(f, { tur: "dikdortgen", Vp: f.n(v.Vp) + " V", VsEt: null, Np: v.Np, Ns: v.Ns, iEt: "I_p = ?,  I_s = " + f.n(v.Is) + " A" }),
        text: X((w) => w("Bir neon tabelanın ideal transformatörünün birincil sargısı {Np}, ikincil sargısı {Ns} sarımdır ve birincil sargı {Vp} V'luk şebekeye bağlıdır. Neon lambanın ikincil sargıdan çektiği akım {Is} A olduğuna göre (şekil) şebekeden çekilen akım kaç A'dır?",
          "The ideal transformer of a neon sign has a primary of {Np} turns and a secondary of {Ns} turns, and the primary is connected to the {Vp} V mains. If the neon lamp draws {Is} A from the secondary (figure), what current is drawn from the mains, in A?",
          "Der ideale Transformator einer Neonreklame hat eine Primärwicklung mit {Np} und eine Sekundärwicklung mit {Ns} Windungen; die Primärwicklung liegt am {Vp}-V-Netz. Zieht die Neonröhre {Is} A aus der Sekundärwicklung (Abbildung), welcher Strom wird dem Netz entnommen, in A?")),
      },
      { // k5 laboratuvar güç kaynağı, indirici: ikincil akım
        unit: "A", vars: { Vp: { values: [12] }, Np: { values: [100, 200] }, Ns: { values: [2000, 4000] }, Ip: { values: [4, 6] }, Is: "Ip * Np / Ns" },
        answer: "Is", distractors: ["Ip * Ns / Np", "Ip", "Ip * Vp / Np", "Ip + Np / Ns"], decimals: 3,
        steps: X((w) => [
          w("İdeal transformatörde V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> ve V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> olduğundan I<sub>s</sub> = I<sub>p</sub> · N<sub>p</sub> / N<sub>s</sub>'tir (sarım sayısı çok olan sargıda akım küçüktür).", "In an ideal transformer V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> and V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, so I<sub>s</sub> = I<sub>p</sub> · N<sub>p</sub> / N<sub>s</sub> (the winding with more turns carries the smaller current).", "Beim idealen Transformator gilt V<sub>p</sub>·I<sub>p</sub> = V<sub>s</sub>·I<sub>s</sub> und V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, also I<sub>s</sub> = I<sub>p</sub> · N<sub>p</sub> / N<sub>s</sub> (die Wicklung mit mehr Windungen führt den kleineren Strom)."),
          w("I<sub>s</sub> = {Ip} · {Np} / {Ns} = {=Ip*Np/Ns:3} A.", "I<sub>s</sub> = {Ip} · {Np} / {Ns} = {=Ip*Np/Ns:3} A.", "I<sub>s</sub> = {Ip} · {Np} / {Ns} = {=Ip*Np/Ns:3} A."),
        ]),
        figure: (v, f) => trafoFig(f, { tur: "altust", Vp: f.n(v.Vp) + " V", VsEt: null, Np: v.Np, Ns: v.Ns, iEt: "I_p = " + f.n(v.Ip) + " A,  I_s = ?" }),
        text: X((w) => w("Bir laboratuvar yükselticisinde {Vp} V'luk kaynağa bağlı ideal transformatörün birincil sargısı {Np}, ikincil sargısı {Ns} sarımdır. Birincil sargıdan {Ip} A akım geçtiğine göre (şekil) ikincil sargıdan geçen akım kaç A'dır?",
          "In a laboratory amplifier the ideal transformer connected to a {Vp} V source has a primary of {Np} turns and a secondary of {Ns} turns. If the primary carries {Ip} A (figure), what current flows in the secondary, in A?",
          "In einem Laborverstärker hat der an eine {Vp}-V-Quelle angeschlossene ideale Transformator eine Primärwicklung mit {Np} und eine Sekundärwicklung mit {Ns} Windungen. Führt die Primärwicklung {Ip} A (Abbildung), welcher Strom fließt in der Sekundärwicklung, in A?")),
      },
    ],
  });

  // ================== KOLAY 2) fiz11-manyetizma-jenerator-emk-kolay: dönen çerçevede ε_max = N·B·A·ω ==================
  // A cm² olarak verilir (SI'ye çevirme adımı var). Hepsi sabit ω ile dönen çerçeve; sürücü düzenek (şekil) kurguya göre değişir.
  const jenFig = (f, o) => {
    const s = f.svg(340, 196), cx = 170, cy = 80;
    s.add(f.miknatis(30, cy - 17, 70, 34, {}), f.miknatis(240, cy - 17, 70, 34, {}));
    s.add(f.arrow(104, cy - 36, 236, cy - 36, "ln", 7), f.text(100, cy - 36, "B = " + o.Bet, { a: "end", cls: "b", halo: true }));
    s.add(f.rect(cx - 36, cy - 24, 72, 48, "obj", 2), f.line(cx, cy - 60, cx, cy - 24, "dash"), f.line(cx, cy + 24, cx, cy + 62, "dash"));
    s.add(f.text(cx, cy, "N = " + (o.Net || f.n(o.N)), { halo: true }), f.text(cx + 44, cy + 36, "A = " + o.Aet, { a: "start", cls: "mut", halo: true }));
    s.add(f.path(`M ${cx + 24} ${cy - 62} A 28 12 0 1 1 ${cx - 24} ${cy - 62}`, "acc"), f.text(cx - 40, cy - 66, "ω = " + o.wet, { a: "end", cls: "b", halo: true }));
    if (o.dekor === "krank") s.add(f.line(cx, cy + 62, cx, cy + 70, "ln thick"), f.line(cx, cy + 70, cx + 30, cy + 70, "ln thick"), f.circle(cx + 30, cy + 70, 4), f.text(cx + 40, cy + 70, FC(f, "el krankı", "hand crank", "Handkurbel"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "turbin") { s.add(f.line(cx, cy + 62, cx, cy + 84, "ln thick")); for (const a of [90, 210, 330]) s.add(f.line(cx, cy + 84, cx + 26 * Math.cos(a * D2R), cy + 84 - 26 * Math.sin(a * D2R), "ln thick")); s.add(f.text(cx + 40, cy + 92, FC(f, "rüzgâr türbini", "wind turbine", "Windturbine"), { a: "start", cls: "mut", halo: true })); }
    else if (o.dekor === "su") s.add(f.line(cx, cy + 62, cx, cy + 76, "ln thick"), f.circle(cx, cy + 90, 14), f.path(`M ${cx - 70} ${cy + 74} q 8 6 16 0 q 8 6 16 0`, "thin"), f.text(cx + 24, cy + 90, FC(f, "su çarkı", "water wheel", "Wasserrad"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "dinamo") s.add(f.line(cx, cy + 62, cx, cy + 74, "ln thick"), f.circle(cx, cy + 86, 12), f.text(cx + 20, cy + 86, FC(f, "bisiklet tekeri", "bicycle wheel", "Fahrradrad"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "kayis") s.add(f.line(cx, cy + 62, cx, cy + 70, "ln thick"), f.circle(cx, cy + 82, 8), f.line(cx - 8, cy + 82, cx - 60, cy + 82, "thin"), f.circle(cx - 68, cy + 82, 8), f.text(cx + 16, cy + 82, FC(f, "motor kayışı", "engine belt", "Motorriemen"), { a: "start", cls: "mut", halo: true }));
    if (o.eEt) s.add(f.text(330, 14, o.eEt, { a: "end", cls: "b", halo: true }));
    return s;
  };
  const jAd = (a, b, c) => X((w) => [
    w("Düzgün manyetik alanda sabit açısal hızla dönen N sarımlı çerçevede en büyük emk, akının değişim hızının en büyük olduğu anda oluşur: ε<sub>max</sub> = N·B·A·ω. Alan SI'ye çevrilir: A (cm²) / 10⁴ = A (m²).",
      "In a frame of N turns rotating at constant angular velocity in a uniform field the greatest emf occurs when the flux changes fastest: ε<sub>max</sub> = N·B·A·ω. The area is converted to SI: A (cm²) / 10⁴ = A (m²).",
      "In einem mit konstanter Winkelgeschwindigkeit im homogenen Feld rotierenden Rahmen mit N Windungen tritt die größte EMK auf, wenn sich der Fluss am schnellsten ändert: ε<sub>max</sub> = N·B·A·ω. Die Fläche wird in SI umgerechnet: A (cm²) / 10⁴ = A (m²)."),
    w(a, b, c),
  ]);
  QB.add({
    id: "fiz11-manyetizma-jenerator-emk-kolay", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
    aile: "aile36-manyetizma-jenerator", outcome: "FİZ.11.2.12", beceri: ["FBAB8"],
    unit: "V", decimals: 1,
    answer: "N * B * A / 10000 * w", distractors: ["N * B * A / 10000", "B * A / 10000 * w", "N * B * A * w", "N * B * A / 10000 * w / 2"],
    steps: X((w) => [
      w("Düzgün manyetik alanda sabit açısal hızla dönen N sarımlı çerçevede en büyük emk, akının değişim hızının en büyük olduğu anda oluşur: ε<sub>max</sub> = N·B·A·ω. Alan SI'ye çevrilir: A = {A} cm² = {=A/10000:4} m².",
        "In a coil of N turns rotating at constant angular velocity in a uniform magnetic field the greatest emf occurs when the flux changes fastest: ε<sub>max</sub> = N·B·A·ω. Convert the area to SI: A = {A} cm² = {=A/10000:4} m².",
        "In einer Spule mit N Windungen, die sich mit konstanter Winkelgeschwindigkeit in einem homogenen Magnetfeld dreht, tritt die größte EMK auf, wenn sich der Fluss am schnellsten ändert: ε<sub>max</sub> = N·B·A·ω. Die Fläche wird in SI umgerechnet: A = {A} cm² = {=A/10000:4} m²."),
      w("ε<sub>max</sub> = {N} · {B} · {=A/10000:4} · {w} = {=N*B*A/10000*w:1} V.",
        "ε<sub>max</sub> = {N} · {B} · {=A/10000:4} · {w} = {=N*B*A/10000*w:1} V.",
        "ε<sub>max</sub> = {N} · {B} · {=A/10000:4} · {w} = {=N*B*A/10000*w:1} V."),
    ]),
    scenarios: [
      { // k1 laboratuvar, el krankı: ε_max aranıyor
        vars: { N: { values: [50, 100] }, B: { values: [0.1, 0.2] }, A: { values: [100, 200] }, w: { values: [10, 20, 30] } },
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", dekor: "krank" }),
        text: X((w) => w("Bir laboratuvar jeneratöründe {N} sarımlı, {A} cm² alanlı dikdörtgen çerçeve, B = {B} T'lık düzgün manyetik alanda el krankıyla ω = {w} rad/s sabit açısal hızla döndürülüyor (şekil). Çerçevede oluşan en büyük emk kaç V'tur?",
          "In a laboratory generator a rectangular frame of {N} turns and area {A} cm² is turned by a hand crank at a constant angular velocity of ω = {w} rad/s in a uniform magnetic field of B = {B} T (figure). What is the greatest emf induced in the frame, in V?",
          "In einem Laborgenerator wird ein rechteckiger Rahmen mit {N} Windungen und {A} cm² Fläche mit einer Handkurbel gleichmäßig mit ω = {w} rad/s in einem homogenen Magnetfeld von B = {B} T gedreht (Abbildung). Wie groß ist die größte im Rahmen induzierte EMK, in V?")),
      },
      { // k2 rüzgâr türbini: ω aranıyor (ters soru)
        unit: "rad/s", vars: { N: { values: [200, 400] }, B: { values: [0.5, 1] }, A: { values: [500, 1000] }, w: { values: [10, 20, 30, 40, 50] }, E: "N * B * A / 10000 * w" },
        answer: "w", distractors: ["E / (N * B * A)", "E / (B * A / 10000)", "E * N * B * A / 10000", "E / (N * B * A / 10000) / 2"], decimals: 0,
        steps: jAd("ω = ε<sub>max</sub> / (N·B·A) = {E} / ({N} · {B} · {=A/10000:4}) = {w} rad/s.", "ω = ε<sub>max</sub> / (N·B·A) = {E} / ({N} · {B} · {=A/10000:4}) = {w} rad/s.", "ω = ε<sub>max</sub> / (N·B·A) = {E} / ({N} · {B} · {=A/10000:4}) = {w} rad/s."),
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: "?", eEt: "ε_{max} = " + f.n(v.E) + " V", dekor: "turbin" }),
        text: X((w) => w("Bir rüzgâr türbininin jeneratöründe {N} sarımlı, {A} cm² alanlı çerçeve B = {B} T'lık düzgün alanda dönüyor ve çıkışta en büyük emk {E} V ölçülüyor (şekil). Türbinin açısal hızı kaç rad/s'dir?",
          "In the generator of a wind turbine a frame of {N} turns and area {A} cm² rotates in a uniform field of B = {B} T and a greatest emf of {E} V is measured at the output (figure). What is the angular velocity of the turbine, in rad/s?",
          "Im Generator einer Windkraftanlage dreht sich ein Rahmen mit {N} Windungen und {A} cm² Fläche in einem homogenen Feld von B = {B} T; am Ausgang wird eine größte EMK von {E} V gemessen (Abbildung). Wie groß ist die Winkelgeschwindigkeit der Turbine, in rad/s?")),
      },
      { // k3 hidroelektrik, su çarkı: N aranıyor
        unit: "", vars: { B: { values: [0.5, 1] }, A: { values: [2000, 4000] }, w: { values: [5, 10] }, N: { values: [100, 200, 300] }, E: "N * B * A / 10000 * w" },
        answer: "N", distractors: ["E / (B * A / 10000)", "E / (B * A / 100 * w)", "N * 2", "N / 2", "E * w / (B * A / 10000)", "E / w"], decimals: 0,
        steps: jAd("N = ε<sub>max</sub> / (B·A·ω) = {E} / ({B} · {=A/10000:4} · {w}) = {N} sarım.", "N = ε<sub>max</sub> / (B·A·ω) = {E} / ({B} · {=A/10000:4} · {w}) = {N} turns.", "N = ε<sub>max</sub> / (B·A·ω) = {E} / ({B} · {=A/10000:4} · {w}) = {N} Windungen."),
        figure: (v, f) => jenFig(f, { N: v.N, Net: "?", Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", eEt: "ε_{max} = " + f.n(v.E) + " V", dekor: "su" }),
        text: X((w) => w("Küçük bir su çarkı jeneratöründe {A} cm² alanlı çerçeve, B = {B} T'lık düzgün alanda su çarkıyla ω = {w} rad/s açısal hızla döndürülüyor ve çıkış uçlarında en büyük emk {E} V ölçülüyor (şekil). Çerçevenin sarım sayısı kaçtır?",
          "In a small water-wheel generator a frame of area {A} cm² is turned by the water wheel at ω = {w} rad/s in a uniform field of B = {B} T and a greatest emf of {E} V is measured at the terminals (figure). How many turns does the frame have?",
          "In einem kleinen Wasserrad-Generator wird ein Rahmen mit {A} cm² Fläche vom Wasserrad mit ω = {w} rad/s in einem homogenen Feld von B = {B} T gedreht; an den Klemmen wird eine größte EMK von {E} V gemessen (Abbildung). Wie viele Windungen hat der Rahmen?")),
      },
      { // k4 bisiklet dinamosu: tekerlek hızı iki katına çıkınca ε_max
        unit: "V", vars: { N: { values: [500, 1000] }, B: { values: [0.05, 0.1] }, A: { values: [4, 8] }, w: { values: [100, 150] }, E2: "2 * N * B * A / 10000 * w" },
        answer: "E2", distractors: ["N * B * A / 10000 * w", "4 * N * B * A / 10000 * w", "N * B * A / 10000 * w / 2", "2 * N * B * A * w"], decimals: 2,
        steps: jAd("Bobinin hızı iki katına çıkınca ω₂ = 2·{w} = {=2*w} rad/s olur ve ε<sub>max</sub> ω ile doğru orantılıdır: ε₂ = N·B·A·ω₂ = {N} · {B} · {=A/10000:4} · {=2*w} = {E2} V.", "When the speed doubles, ω₂ = 2·{w} = {=2*w} rad/s and ε<sub>max</sub> is proportional to ω: ε₂ = N·B·A·ω₂ = {N} · {B} · {=A/10000:4} · {=2*w} = {E2} V.", "Verdoppelt sich die Drehzahl, ist ω₂ = 2·{w} = {=2*w} rad/s und ε<sub>max</sub> ist proportional zu ω: ε₂ = N·B·A·ω₂ = {N} · {B} · {=A/10000:4} · {=2*w} = {E2} V."),
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", eEt: "ε₂ = ?", dekor: "dinamo" }),
        text: X((w) => w("Bir bisiklet dinamosunda {N} sarımlı, {A} cm² alanlı küçük bir bobin, B = {B} T'lık düzgün alanda ω = {w} rad/s açısal hızla dönmektedir (şekil). Bisikletçi hızlanıp bobinin açısal hızını iki katına çıkarırsa dinamonun üretebileceği en büyük emk kaç V olur?",
          "In a bicycle dynamo a small coil of {N} turns and area {A} cm² rotates at ω = {w} rad/s in a uniform field of B = {B} T (figure). If the cyclist speeds up so that the angular velocity of the coil doubles, what is the greatest emf the dynamo can produce, in V?",
          "In einem Fahrraddynamo dreht sich eine kleine Spule mit {N} Windungen und {A} cm² Fläche mit ω = {w} rad/s in einem homogenen Feld von B = {B} T (Abbildung). Beschleunigt der Radfahrer so, dass sich die Winkelgeschwindigkeit der Spule verdoppelt, wie groß ist dann die größte EMK des Dynamos, in V?")),
      },
      { // k5 araç alternatörü: B aranıyor
        unit: "T", vars: { N: { values: [60, 100] }, A: { values: [50, 100] }, w: { values: [200, 400] }, B: { values: [0.1, 0.2, 0.25] }, E: "N * B * A / 10000 * w" },
        answer: "B", distractors: ["E * 10000 / (N * A)", "E / (N * A / 10000 * w) * 2", "E / (N * A / 10000 * w) / 2", "100 * E / (N * A / 10000 * w)", "E * w / (N * A / 10000)"], decimals: 2,
        steps: jAd("B = ε<sub>max</sub> / (N·A·ω) = {E} / ({N} · {=A/10000:4} · {w}) = {B} T.", "B = ε<sub>max</sub> / (N·A·ω) = {E} / ({N} · {=A/10000:4} · {w}) = {B} T.", "B = ε<sub>max</sub> / (N·A·ω) = {E} / ({N} · {=A/10000:4} · {w}) = {B} T."),
        figure: (v, f) => jenFig(f, { N: v.N, Bet: "?", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", eEt: "ε_{max} = " + f.n(v.E) + " V", dekor: "kayis" }),
        text: X((w) => w("Bir otomobilin alternatöründe {N} sarımlı, {A} cm² alanlı çerçeve, motor kayışının döndürdüğü milde ω = {w} rad/s açısal hızla dönmektedir ve çıkışta en büyük emk {E} V ölçülmektedir (şekil). Düzgün manyetik alanın büyüklüğü kaç T'dır?",
          "In a car alternator a frame of {N} turns and area {A} cm² rotates at ω = {w} rad/s on a shaft turned by the engine belt and a greatest emf of {E} V is measured at the output (figure). What is the magnitude of the uniform magnetic field, in T?",
          "In der Lichtmaschine eines Autos dreht sich ein Rahmen mit {N} Windungen und {A} cm² Fläche mit ω = {w} rad/s auf einer vom Keilriemen angetriebenen Welle; am Ausgang wird eine größte EMK von {E} V gemessen (Abbildung). Wie groß ist die Flussdichte des homogenen Magnetfelds, in T?")),
      },
    ],
  });

  // ================== KOLAY 3) fiz11-manyetizma-motor-cerceve-tork-kolay: τ = N·B·I·a·b (düzlem alana paralel) ==================
  // Dikdörtgen çerçeve (kenarlar a ve b, cm) alana paralel durumda; alana dik kenarlara F = N·B·I·a etkir, kol b → τ = N·B·I·a·b
  const motorFig = (f, o) => {
    const s = f.svg(340, 190), u = 84 / Math.max(o.a, o.b), P1 = [100, 112], P2 = [100 + o.b * u, 112], P3 = [P2[0] + o.a * u * 0.6, 112 - o.a * u * 0.5], P4 = [P1[0] + o.a * u * 0.6, 112 - o.a * u * 0.5];
    const my = 92;
    s.add(f.miknatis(10, my - 14, 62, 28, { yon: o.ters ? -1 : 1 }), f.miknatis(266, my - 14, 62, 28, { yon: o.ters ? -1 : 1 }));
    s.add(f.poly([P1, P2, P3, P4], "obj"), o.ters ? f.arrow(258, 28, 80, 28, "ln", 7) : f.arrow(80, 28, 258, 28, "ln", 7), f.text(170, 14, "B = " + o.Bet, { cls: "b", halo: true }));
    const mid = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    s.add(f.dimH(P1[0], P2[0], 130, "b = " + o.bet, true, true), f.text((P2[0] + P3[0]) / 2 + 16, (P2[1] + P3[1]) / 2 + 20, "a = " + o.aet, { a: "start", halo: true }));
    const m12 = mid(P1, P2), m43 = mid(P4, P3);
    s.add(f.dashed(m12[0], m12[1] + 10, m43[0] + (m43[0] - m12[0]) * 0.4, m43[1] - (m12[1] - m43[1]) * 0.4));
    s.add(f.text(P4[0] - 4, P4[1] - 12, "N = " + (o.Net || f.n(o.N)), { halo: true }), f.text(318, 176, "I = " + o.Iet, { a: "end", cls: "b", halo: true }));
    s.add(f.arrow(P2[0], P2[1] - 2, P3[0] - 5, P3[1] + 4, "acc", 7));
    if (o.tEt) s.add(f.text(332, 58, o.tEt, { a: "end", cls: "b", halo: true }));
    if (o.aciEt) s.add(f.text(12, 176, o.aciEt, { a: "start", cls: "mut", halo: true }));
    if (false) s.add(f.text(170, 46, o.aciEt, { cls: "mut", halo: true }));
    const mx = m12[0] + 84;
    if (o.dekor === "komutator") s.add(f.path(`M ${mx - 10} ${m12[1] + 24} a 10 10 0 0 1 20 0`, "ln thick"), f.path(`M ${mx - 10} ${m12[1] + 30} a 10 10 0 0 0 20 0`, "ln thick"), f.text(mx + 36, m12[1] + 30, FC(f, "komütatör", "commutator", "Kommutator"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "pervane") { for (const a of [90, 210, 330]) s.add(f.line(mx + 12, m12[1] + 38, mx + 12 + 20 * Math.cos(a * D2R), m12[1] + 38 - 20 * Math.sin(a * D2R), "ln thick")); s.add(f.text(mx + 40, m12[1] + 38, FC(f, "kanat", "blade", "Flügel"), { a: "start", cls: "mut", halo: true })); }
    else if (o.dekor === "dis") s.add(f.circle(mx, m12[1] + 36, 12), f.line(mx - 12, m12[1] + 36, mx + 12, m12[1] + 36, "thin"), f.line(mx, m12[1] + 24, mx, m12[1] + 48, "thin"), f.text(mx + 20, m12[1] + 36, FC(f, "dişli", "gear", "Zahnrad"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "ibre") s.add(f.path(`M ${mx - 4} ${m12[1] + 40} a 22 22 0 0 1 44 0`, "thin"), f.line(mx + 18, m12[1] + 40, mx + 28, m12[1] + 22, "ln thick"), f.text(mx + 50, m12[1] + 38, FC(f, "ibre", "pointer", "Zeiger"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "makara") s.add(f.circle(mx, m12[1] + 30, 10), f.line(mx + 10, m12[1] + 30, mx + 10, m12[1] + 46, "ln"), f.rect(mx + 4, m12[1] + 46, 12, 10, "obj", 1), f.text(mx + 24, m12[1] + 50, FC(f, "yük", "load", "Last"), { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const mAd = (a, b, c) => X((w) => [
    w("Alana dik olan her kenara (uzunluk a, N sarım) F = N·B·I·a kuvveti etkir; iki kenardaki kuvvetler zıt yönlüdür ve kuvvet çifti oluşturur. Çerçeve alana paralel olduğunda kuvvet kolu b'dir: τ = N·B·I·a·b (a, b metreye çevrilir).",
      "A force F = N·B·I·a acts on each side (length a, N turns) perpendicular to the field; the forces on the two sides are opposite and form a couple. When the frame is parallel to the field the lever arm is b: τ = N·B·I·a·b (a, b converted to metres).",
      "Auf jede zum Feld senkrechte Seite (Länge a, N Windungen) wirkt F = N·B·I·a; die Kräfte auf die beiden Seiten sind entgegengesetzt und bilden ein Kräftepaar. Liegt der Rahmen parallel zum Feld, ist der Hebelarm b: τ = N·B·I·a·b (a, b in Meter umgerechnet)."),
    w(a, b, c),
  ]);
  QB.add({
    id: "fiz11-manyetizma-motor-cerceve-tork-kolay", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
    aile: "aile36-manyetizma-motor", outcome: "FİZ.11.2.9", beceri: ["KB2.15"],
    unit: "mN·m", decimals: 1,
    answer: "N * B * I * a * b / 10", distractors: ["N * B * I * a * 10", "B * I * a * b / 10", "N * B * I * a * b", "2 * N * B * I * a * b / 10"],
    steps: X((w) => [
      w("Alana dik olan her kenara (uzunluk a, N sarım) F = N·B·I·a kuvveti etkir; iki kenardaki kuvvetler zıt yönlüdür ve kuvvet çifti oluşturur. Çerçeve alana paralel olduğu için kuvvet kolu b'dir: τ = F·b.",
        "A force F = N·B·I·a acts on each side perpendicular to the field (length a, N turns); the forces on the two sides are opposite and form a couple. Since the coil is parallel to the field the lever arm is b: τ = F·b.",
        "Auf jede zum Feld senkrechte Seite (Länge a, N Windungen) wirkt eine Kraft F = N·B·I·a; die Kräfte an beiden Seiten sind entgegengesetzt und bilden ein Kräftepaar. Da die Spule parallel zum Feld liegt, ist der Hebelarm b: τ = F·b."),
      w("τ = N·B·I·a·b = {N} · {B} · {I} · {=a/100:3} · {=b/100:3} = {=N*B*I*a*b/10000:4} N·m = {=N*B*I*a*b/10:1} mN·m.",
        "τ = N·B·I·a·b = {N} · {B} · {I} · {=a/100:3} · {=b/100:3} = {=N*B*I*a*b/10000:4} N·m = {=N*B*I*a*b/10:1} mN·m.",
        "τ = N·B·I·a·b = {N} · {B} · {I} · {=a/100:3} · {=b/100:3} = {=N*B*I*a*b/10000:4} N·m = {=N*B*I*a*b/10:1} mN·m."),
    ]),
    scenarios: [
      { // k1 matkap motoru: τ aranıyor
        vars: { N: { values: [100, 200] }, B: { values: [0.4, 0.5] }, I: { values: [2, 3, 4] }, a: { values: [8, 10] }, b: { values: [5, 6] } },
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "komutator", tEt: "τ = ?" }),
        text: X((w) => w("Bir matkap motorunda {N} sarımlı dikdörtgen çerçevenin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve, B = {B} T'lık düzgün alana paralel konumdayken içinden I = {I} A akım geçmektedir. Çerçeveye etkiyen torkun büyüklüğü kaç mN·m'dir?",
          "In a drill motor the sides of the rectangular frame of {N} turns are a = {a} cm and b = {b} cm (figure). With the frame parallel to the uniform field B = {B} T it carries a current I = {I} A. What is the magnitude of the torque on the frame, in mN·m?",
          "Beim Bohrmotor hat der rechteckige Rahmen mit {N} Windungen die Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt der Rahmen parallel zum homogenen Feld B = {B} T, fließt I = {I} A. Wie groß ist der Betrag des Drehmoments auf den Rahmen, in mN·m?")),
      },
      { // k2 vantilatör motoru: I aranıyor (ters soru)
        unit: "A", vars: { N: { values: [150, 300] }, B: { values: [0.2, 0.4] }, I: { values: [0.5, 1, 1.5, 2, 2.5] }, a: { values: [6, 10] }, b: { values: [4, 5] }, tau: "N * B * I * a * b / 10" },
        answer: "I", distractors: ["tau / (N * B * a * b)", "tau * 10 / (N * B * a)", "tau / (N * B * a * b / 10) * 2", "tau * 10 / (B * a * b)"], decimals: 1,
        steps: mAd("τ = N·B·I·a·b → I = τ / (N·B·a·b) = {=tau/1000:3} / ({N} · {B} · {=a/100:3} · {=b/100:3}) = {I} A.", "τ = N·B·I·a·b → I = τ / (N·B·a·b) = {=tau/1000:3} / ({N} · {B} · {=a/100:3} · {=b/100:3}) = {I} A.", "τ = N·B·I·a·b → I = τ / (N·B·a·b) = {=tau/1000:3} / ({N} · {B} · {=a/100:3} · {=b/100:3}) = {I} A."),
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: "?", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "pervane", ters: true, tEt: "τ = " + f.n(v.tau) + " mN·m" }),
        text: X((w) => w("Bir vantilatör motorunun {N} sarımlı çerçevesinin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve B = {B} T'lık düzgün alana paralelken üzerine {tau} mN·m'lik tork etkimektedir. Çerçeveden geçen akım kaç A'dır?",
          "The frame of a fan motor has {N} turns and sides a = {a} cm and b = {b} cm (figure). With the frame parallel to the uniform field B = {B} T a torque of {tau} mN·m acts on it. What current flows in the frame, in A?",
          "Der Rahmen eines Ventilatormotors hat {N} Windungen und die Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt der Rahmen parallel zum homogenen Feld B = {B} T, wirkt auf ihn ein Drehmoment von {tau} mN·m. Welcher Strom fließt im Rahmen, in A?")),
      },
      { // k3 vinç motoru: N aranıyor (τ N·m)
        unit: "", vars: { B: { values: [0.5, 0.8] }, I: { values: [5, 10] }, a: { values: [15, 20] }, b: { values: [8, 10] }, N: { values: [100, 200, 300, 400, 500] }, tau: "N * B * I * a * b / 10000" },
        answer: "N", distractors: ["tau * 100 / (B * I * a * b)", "tau / (B * I * a * b)", "tau * 10000 / (B * I * a)", "N / 2"], decimals: 0,
        steps: mAd("τ = N·B·I·a·b → N = τ / (B·I·a·b) = {tau} / ({B} · {I} · {=a/100:3} · {=b/100:3}) = {N} sarım.", "τ = N·B·I·a·b → N = τ / (B·I·a·b) = {tau} / ({B} · {I} · {=a/100:3} · {=b/100:3}) = {N} turns.", "τ = N·B·I·a·b → N = τ / (B·I·a·b) = {tau} / ({B} · {I} · {=a/100:3} · {=b/100:3}) = {N} Windungen."),
        figure: (v, f) => motorFig(f, { N: v.N, Net: "?", a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "dis", tEt: "τ = " + f.n(v.tau) + " N·m" }),
        text: X((w) => w("Küçük bir vinç motorunun dişli kutusuna bağlı rotorunda kenarları a = {a} cm ve b = {b} cm olan dikdörtgen çerçeve vardır (şekil). Çerçeve, B = {B} T'lık düzgün alana paralel konumdayken I = {I} A akım taşıyor ve çerçeveye {tau} N·m'lik tork etkiyor. Çerçevenin sarım sayısı kaçtır?",
          "The rotor of a small crane motor, coupled to a gearbox, has a rectangular frame with sides a = {a} cm and b = {b} cm (figure). With the frame parallel to the uniform field B = {B} T it carries I = {I} A and a torque of {tau} N·m acts on it. How many turns does the frame have?",
          "Der Rotor eines kleinen Kranmotors mit Getriebe hat einen rechteckigen Rahmen mit den Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt der Rahmen parallel zum homogenen Feld B = {B} T, führt er I = {I} A und es wirkt ein Drehmoment von {tau} N·m. Wie viele Windungen hat der Rahmen?")),
      },
      { // k4 ibreli ölçü aleti: çerçeve alanla θ açısı yapıyor (tork cosθ ile azalır)
        unit: "mN·m", vars: { w: { values: [1, 2] }, N: { values: [100, 200] }, B: { values: [0.1, 0.2] }, I: { values: [1, 2, 5] }, a: { values: [3, 4] }, b: { values: [2, 3] }, th: "pick(w, 37, 53)", ct: "pick(w, 0.8, 0.6)" },
        answer: "N * B * I * a * b / 10 * ct", distractors: ["N * B * I * a * b / 10", "N * B * I * a * b / 10 * (1 - ct)", "N * B * I * a * b / 10 * sqrt(1 - ct ^ 2)", "N * B * I * a * b / 10 / ct"], decimals: 2,
        steps: mAd("Çerçeve düzlemi alanla θ = {th}° yaptığında alana dik kenarların kuvvet kolu b·cosθ olur: τ = N·B·I·a·b·cosθ = {N} · {B} · {I} · {=a/100:3} · {=b/100:3} · {ct} = {=N*B*I*a*b/10*ct:2} mN·m.", "When the plane of the frame makes θ = {th}° with the field, the lever arm of the forces on the sides perpendicular to the field is b·cosθ: τ = N·B·I·a·b·cosθ = {N} · {B} · {I} · {=a/100:3} · {=b/100:3} · {ct} = {=N*B*I*a*b/10*ct:2} mN·m.", "Bildet die Rahmenebene den Winkel θ = {th}° mit dem Feld, ist der Hebelarm der Kräfte auf die zum Feld senkrechten Seiten b·cosθ: τ = N·B·I·a·b·cosθ = {N} · {B} · {I} · {=a/100:3} · {=b/100:3} · {ct} = {=N*B*I*a*b/10*ct:2} mN·m."),
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "ibre", aciEt: "θ = " + v.th + "° " + FC(f, "(düzlem – B)", "(plane – B)", "(Ebene – B)"), tEt: "τ = ?" }),
        text: X((w) => w("İbreli bir ölçü aletinin bobininde {N} sarımlı dikdörtgen çerçevenin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçevenin düzlemi B = {B} T'lık düzgün alanla {th}° açı yaptığı anda I = {I} A akım geçmektedir. Bu anda çerçeveye etkiyen torkun büyüklüğü kaç mN·m'dir? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)",
          "In the coil of a pointer instrument the rectangular frame of {N} turns has sides a = {a} cm and b = {b} cm (figure). At the instant when the plane of the frame makes {th}° with the uniform field B = {B} T, a current I = {I} A flows. What is the magnitude of the torque on the frame at this instant, in mN·m? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8)",
          "In der Spule eines Zeigerinstruments hat der rechteckige Rahmen mit {N} Windungen die Seiten a = {a} cm und b = {b} cm (Abbildung). Im Moment, in dem die Rahmenebene {th}° mit dem homogenen Feld B = {B} T bildet, fließt I = {I} A. Wie groß ist der Betrag des Drehmoments auf den Rahmen in diesem Moment, in mN·m? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)")),
      },
      { // k5 asansör makarası: B aranıyor (τ N·m)
        unit: "T", vars: { N: { values: [250, 500] }, I: { values: [4, 6] }, a: { values: [12, 20] }, b: { values: [10, 15] }, B: { values: [0.3, 0.5] }, tau: "N * B * I * a * b / 10000" },
        answer: "B", distractors: ["tau * 10000 / (N * I * a)", "2 * B", "tau * 10000 / (N * a * b)", "B / 2", "tau * 10000 / (N * I * b)"], decimals: 1,
        steps: mAd("τ = N·B·I·a·b → B = τ / (N·I·a·b) = {tau} / ({N} · {I} · {=a/100:3} · {=b/100:3}) = {B} T.", "τ = N·B·I·a·b → B = τ / (N·I·a·b) = {tau} / ({N} · {I} · {=a/100:3} · {=b/100:3}) = {B} T.", "τ = N·B·I·a·b → B = τ / (N·I·a·b) = {tau} / ({N} · {I} · {=a/100:3} · {=b/100:3}) = {B} T."),
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: "?", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "makara", ters: true, tEt: "τ = " + f.n(v.tau) + " N·m" }),
        text: X((w) => w("Bir asansör makarasını çeviren motorun rotorunda {N} sarımlı dikdörtgen çerçevenin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve düzgün alana paralelken I = {I} A akım geçiyor ve çerçeveye {tau} N·m'lik tork etkiyor. Manyetik alan kaç T'dır?",
          "In the rotor of a motor driving an elevator pulley the rectangular frame of {N} turns has sides a = {a} cm and b = {b} cm (figure). With the frame parallel to the uniform field it carries I = {I} A and a torque of {tau} N·m acts on it. What is the magnetic field, in T?",
          "Im Rotor eines Motors, der eine Aufzugsrolle antreibt, hat der rechteckige Rahmen mit {N} Windungen die Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt der Rahmen parallel zum homogenen Feld, führt er I = {I} A und es wirkt ein Drehmoment von {tau} N·m. Wie groß ist die Flussdichte, in T?")),
      },
    ],
  });

    // ================== ZOR 1) fiz10-manyetizma-capraz-tel-alan-zor: birbirine dik iki uzun telin P noktasındaki bileşke alanı ==================
  // Tel 1 yatay (x ekseni), tel 2 düşey (y ekseni); P = (q_x·d₂, q_y·d₁). B = 20·I/d (μT; d cm).
  // Sayfa dışı alan: B_z = 20·(s₁·q_y·I₁/d₁ − s₂·q_x·I₂/d₂)   (s = akım yönü işareti: tel 1 için + sağ, tel 2 için + yukarı)
  const crossFig = (f, o) => {
    const s = f.svg(330, 196), ox = 165, oy = 98, k = 6, px = ox + o.qx * o.d2 * k, py = oy - o.qy * o.d1 * k;
    s.add(f.line(20, oy, 310, oy, "ln thick"), f.line(ox, 10, ox, 186, "ln thick"));
    const ax = o.qx > 0 ? 62 : 268, ay = o.qy > 0 ? 160 : 40;
    s.add(f.arrow(ax - o.s1 * 14, oy, ax + o.s1 * 14, oy, "acc"), f.text(ax, oy + o.qy * 14, "I₁ = " + o.I1et, { cls: "b", halo: true }));
    s.add(f.arrow(ox, ay + o.s2 * 14, ox, ay - o.s2 * 14, "acc"), f.text(ox + (o.qx > 0 ? -10 : 10), ay, "I₂ = " + o.I2et, { a: o.qx > 0 ? "end" : "start", cls: "b", halo: true }));
    s.add(f.dashed(px, py, px, oy), f.dashed(px, py, ox, py), f.dot(px, py, 4), f.text(px + o.qx * 12, py - o.qy * 12, "P", { cls: "b", halo: true }));
    s.add(f.text(px + o.qx * 6, (py + oy) / 2, "d₁ = " + o.d1et, { a: o.qx > 0 ? "start" : "end", halo: true }), f.text((px + ox) / 2, py - o.qy * 12, "d₂ = " + o.d2et, { halo: true }));
    if (o.baslik) s.add(f.text(o.qx > 0 ? 320 : 10, o.qy > 0 ? 186 : 10, o.baslik, { a: o.qx > 0 ? "end" : "start", cls: "mut", size: 10, halo: true }));
    return s;
  };
  const crX = (w) => [
    w("Uzun düz bir telin r uzaklıktaki alanı B = 2·10⁻⁷·I / r'dir (cm ve μT'da B = 20·I / d). Tel 1'in P'deki alanı B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT, tel 2'ninki B₂ = 20 · {I2} / {d2} = {=20*I2/d2:1} μT'dir.",
      "The field of a long straight wire at distance r is B = 2·10⁻⁷·I / r (with d in cm and B in μT: B = 20·I / d). The field of wire 1 at P is B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT and that of wire 2 is B₂ = 20 · {I2} / {d2} = {=20*I2/d2:1} μT.",
      "Das Feld eines langen geraden Drahtes im Abstand r ist B = 2·10⁻⁷·I / r (mit d in cm und B in μT: B = 20·I / d). Das Feld von Draht 1 in P beträgt B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT, das von Draht 2 B₂ = 20 · {I2} / {d2} = {=20*I2/d2:1} μT."),
  ];
  const crSteps = (son) => X((w) => {
    const a = crX(w), t = son;
    return [a[0], w(t[0], t[1], t[2])];
  });
  QB.add({
    id: "fiz10-manyetizma-capraz-tel-alan-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
    aile: "aile36-manyetizma-capraz-tel", outcome: "FİZ.11.2.5", beceri: ["FBAB10"],
    unit: "μT", decimals: 1,
    scenarios: [
      { // k1 aynı yönlü katkı: P'de iki alan sayfadan aynı yönde → toplam
        vars: { s1: { values: [1] }, s2: { values: [1] }, qx: { values: [-1] }, qy: { values: [1] }, I1: { values: [10, 20] }, I2: { values: [5, 10, 20] }, d1: { values: [5, 10] }, d2: { values: [8, 10, 20] }, B1: "20 * I1 / d1", B2: "20 * I2 / d2" },
        where: ["B1 != B2", "abs(B1 - B2) > 3"],
        answer: "B1 + B2", distractors: ["abs(B1 - B2)", "sqrt(B1 ^ 2 + B2 ^ 2)", "20 * (I1 + I2) / (d1 + d2)", "20 * (I1 + I2) / d1"],
        figure: (v, f) => crossFig(f, { s1: v.s1, s2: v.s2, qx: v.qx, qy: v.qy, d1: v.d1, d2: v.d2, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", d1et: f.n(v.d1) + " cm", d2et: f.n(v.d2) + " cm", baslik: FC(f, "tel 1 yatay, tel 2 düşey", "wire 1 horizontal, wire 2 vertical", "Draht 1 waagerecht, Draht 2 senkrecht") }),
        text: X((w) => w("Aynı düzlemde, birbirine dik biçimde çaprazlanan iki uzun yalıtılmış telden birinden I₁ = {I1} A (sağa), ötekinden I₂ = {I2} A (yukarı) akım geçiyor (şekil). Düzlemdeki P noktası, 1. telden d₁ = {d1} cm, 2. telden d₂ = {d2} cm uzaklıktadır. P noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dır?",
          "Two long insulated wires cross at right angles in the same plane; one carries I₁ = {I1} A (to the right), the other I₂ = {I2} A (upwards) (figure). The point P in the plane is d₁ = {d1} cm from wire 1 and d₂ = {d2} cm from wire 2. What is the magnitude of the resultant magnetic field at P, in μT?",
          "Zwei lange isolierte Drähte kreuzen sich in derselben Ebene rechtwinklig; der eine führt I₁ = {I1} A (nach rechts), der andere I₂ = {I2} A (nach oben) (Abbildung). Der Punkt P der Ebene ist d₁ = {d1} cm von Draht 1 und d₂ = {d2} cm von Draht 2 entfernt. Wie groß ist der Betrag des resultierenden Magnetfelds in P, in μT?")),
        steps: crSteps(["P, iki telin aynı tarafında bulunduğu bölgede iki alan sayfa düzlemine dik ve aynı yönlüdür (sağ el kuralı); alanlar toplanır: B = B₁ + B₂ = {=20*I1/d1:1} + {=20*I2/d2:1} = {=20*I1/d1+20*I2/d2:1} μT.",
          "In this region of the plane both fields are perpendicular to the plane and point the same way (right-hand rule); they add: B = B₁ + B₂ = {=20*I1/d1:1} + {=20*I2/d2:1} = {=20*I1/d1+20*I2/d2:1} μT.",
          "In diesem Gebiet stehen beide Felder senkrecht zur Ebene und zeigen in dieselbe Richtung (Rechte-Hand-Regel); sie addieren sich: B = B₁ + B₂ = {=20*I1/d1:1} + {=20*I2/d2:1} = {=20*I1/d1+20*I2/d2:1} μT."]),
      },
      { // k2 zıt yönlü: fark
        vars: { s1: { values: [1] }, s2: { values: [1] }, qx: { values: [1] }, qy: { values: [1] }, I1: { values: [10, 20] }, I2: { values: [5, 10, 20] }, d1: { values: [5, 10] }, d2: { values: [8, 10, 20] }, B1: "20 * I1 / d1", B2: "20 * I2 / d2" },
        where: ["B1 != B2", "abs(B1 - B2) > 3"],
        answer: "abs(B1 - B2)", distractors: ["B1 + B2", "sqrt(B1 ^ 2 + B2 ^ 2)", "20 * abs(I1 - I2) / abs(d1 - d2 + 0.5)", "20 * abs(I1 - I2) / d1"],
        figure: (v, f) => crossFig(f, { s1: v.s1, s2: v.s2, qx: v.qx, qy: v.qy, d1: v.d1, d2: v.d2, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", d1et: f.n(v.d1) + " cm", d2et: f.n(v.d2) + " cm", baslik: FC(f, "P: sağ üst bölge", "P: upper right region", "P: Bereich rechts oben") }),
        text: X((w) => w("Elektrik tesisatında yalıtkan kılıflı iki uzun kablo aynı düzlemde dik olarak çaprazlanıyor: yatay kablodan I₁ = {I1} A (sağa), düşey kablodan I₂ = {I2} A (yukarı) akım geçiyor (şekil). Kabloların kesişim noktasının sağ üstünde, yatay kablodan d₁ = {d1} cm ve düşey kablodan d₂ = {d2} cm uzaktaki P noktasında bileşke manyetik alanın büyüklüğü kaç μT'dır?",
          "In an installation two long insulated cables cross at right angles in one plane: the horizontal cable carries I₁ = {I1} A (to the right) and the vertical one I₂ = {I2} A (upwards) (figure). At the point P, upper right of the crossing, d₁ = {d1} cm from the horizontal cable and d₂ = {d2} cm from the vertical one, what is the magnitude of the resultant magnetic field, in μT?",
          "In einer Installation kreuzen sich zwei lange isolierte Kabel rechtwinklig in einer Ebene: Das waagerechte führt I₁ = {I1} A (nach rechts), das senkrechte I₂ = {I2} A (nach oben) (Abbildung). Wie groß ist der Betrag des resultierenden Magnetfelds im Punkt P rechts oberhalb der Kreuzung, d₁ = {d1} cm vom waagerechten und d₂ = {d2} cm vom senkrechten Kabel entfernt, in μT?")),
        steps: crSteps(["Bu bölgede iki alan sayfa düzlemine dik ve zıt yönlüdür (sağ el kuralı); büyük olandan küçük çıkarılır: B = |B₁ − B₂| = |{=20*I1/d1:1} − {=20*I2/d2:1}| = {=abs(20*I1/d1-20*I2/d2):1} μT.",
          "In this region the two fields are perpendicular to the plane and opposite (right-hand rule); the smaller is subtracted from the larger: B = |B₁ − B₂| = |{=20*I1/d1:1} − {=20*I2/d2:1}| = {=abs(20*I1/d1-20*I2/d2):1} μT.",
          "In diesem Gebiet stehen die Felder senkrecht zur Ebene und sind entgegengesetzt (Rechte-Hand-Regel); das kleinere wird vom größeren abgezogen: B = |B₁ − B₂| = |{=20*I1/d1:1} − {=20*I2/d2:1}| = {=abs(20*I1/d1-20*I2/d2):1} μT."]),
      },
      { // k3 sol alt bölge, tel 1 sola: toplam
        vars: { s1: { values: [-1] }, s2: { values: [1] }, qx: { values: [-1] }, qy: { values: [-1] }, I1: { values: [10, 15, 20] }, I2: { values: [10, 20] }, d1: { values: [5, 10] }, d2: { values: [8, 10, 20] }, B1: "20 * I1 / d1", B2: "20 * I2 / d2" },
        where: ["B1 != B2", "abs(B1 - B2) > 3"],
        answer: "B1 + B2", distractors: ["abs(B1 - B2)", "sqrt(B1 ^ 2 + B2 ^ 2)", "20 * (I1 + I2) / (d1 + d2)", "20 * (I1 + I2) / d2"],
        figure: (v, f) => crossFig(f, { s1: v.s1, s2: v.s2, qx: v.qx, qy: v.qy, d1: v.d1, d2: v.d2, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", d1et: f.n(v.d1) + " cm", d2et: f.n(v.d2) + " cm", baslik: FC(f, "P: sol alt bölge", "P: lower left region", "P: Bereich links unten") }),
        text: X((w) => w("Bir devre kartında dik çaprazlanan iki uzun yalıtılmış telden yataydan I₁ = {I1} A (sola), düşeyden I₂ = {I2} A (yukarı) akım geçiyor (şekil). Kesişim noktasının sol altındaki P noktası yatay telden d₁ = {d1} cm, düşey telden d₂ = {d2} cm uzaktadır. P'deki bileşke manyetik alanın büyüklüğü kaç μT'dır?",
          "On a circuit board two long insulated wires cross at right angles; the horizontal one carries I₁ = {I1} A (to the left), the vertical one I₂ = {I2} A (upwards) (figure). The point P, lower left of the crossing, is d₁ = {d1} cm from the horizontal wire and d₂ = {d2} cm from the vertical wire. What is the magnitude of the resultant magnetic field at P, in μT?",
          "Auf einer Leiterplatte kreuzen sich zwei lange isolierte Drähte rechtwinklig; der waagerechte führt I₁ = {I1} A (nach links), der senkrechte I₂ = {I2} A (nach oben) (Abbildung). Der Punkt P links unterhalb der Kreuzung ist d₁ = {d1} cm vom waagerechten und d₂ = {d2} cm vom senkrechten Draht entfernt. Wie groß ist der Betrag des resultierenden Magnetfelds in P, in μT?")),
        steps: crSteps(["Sağ el kuralına göre bu bölgede iki alan sayfa düzlemine dik ve aynı yönlüdür; alanlar toplanır: B = B₁ + B₂ = {=20*I1/d1:1} + {=20*I2/d2:1} = {=20*I1/d1+20*I2/d2:1} μT.",
          "By the right-hand rule the two fields in this region are perpendicular to the plane and point the same way; they add: B = B₁ + B₂ = {=20*I1/d1:1} + {=20*I2/d2:1} = {=20*I1/d1+20*I2/d2:1} μT.",
          "Nach der Rechte-Hand-Regel stehen die beiden Felder in diesem Gebiet senkrecht zur Ebene und zeigen in dieselbe Richtung; sie addieren sich: B = B₁ + B₂ = {=20*I1/d1:1} + {=20*I2/d2:1} = {=20*I1/d1+20*I2/d2:1} μT."]),
      },
      { // k4 ters: P'de alan sıfır olsun → I₂
        unit: "A", decimals: 1,
        vars: { s1: { values: [1] }, s2: { values: [-1] }, qx: { values: [-1] }, qy: { values: [1] }, I1: { values: [6, 10, 15, 20] }, d1: { values: [4, 5, 10] }, d2: { values: [8, 10, 20] }, I2: "I1 * d2 / d1", a1: "I2 / 2", a2: "2 * I2" },
        where: ["round(10 * I2) / 10 == I2", "I2 != I1", "I2 <= 40", "I2 >= 2", "round(10 * I1 * d1 / d2) != round(10 * I2)", "round(10 * I1 * d1 / d2) != round(10 * I1)", "round(10 * a1) != round(10 * I1)", "round(10 * a2) != round(10 * I1)", "round(10 * a1) != round(10 * I1 * d1 / d2)", "round(10 * a2) != round(10 * I1 * d1 / d2)"],
        answer: "I2", distractors: ["I1 * d1 / d2", "I1", "a1", "a2"],
        figure: (v, f) => crossFig(f, { s1: v.s1, s2: v.s2, qx: v.qx, qy: v.qy, d1: v.d1, d2: v.d2, I1et: f.n(v.I1) + " A", I2et: "?", d1et: f.n(v.d1) + " cm", d2et: f.n(v.d2) + " cm", baslik: FC(f, "P noktasında B = 0", "B = 0 at P", "B = 0 in P") }),
        text: X((w) => w("Aynı düzlemde dik çaprazlanan iki uzun yalıtılmış telden yatay olanından I₁ = {I1} A (sağa) geçmektedir; düşey telden aşağı yönde I₂ akımı geçmektedir (şekil). Kesişim noktasının sol üstündeki P noktası yatay telden d₁ = {d1} cm, düşey telden d₂ = {d2} cm uzaktadır ve P'deki bileşke manyetik alan sıfırdır. I₂ kaç A'dir?",
          "Of two long insulated wires crossing at right angles in one plane, the horizontal one carries I₁ = {I1} A (to the right) and the vertical one carries a current I₂ downwards (figure). The point P, upper left of the crossing, is d₁ = {d1} cm from the horizontal wire and d₂ = {d2} cm from the vertical wire, and the resultant magnetic field at P is zero. What is I₂, in A?",
          "Von zwei in einer Ebene rechtwinklig gekreuzten langen isolierten Drähten führt der waagerechte I₁ = {I1} A (nach rechts), der senkrechte einen Strom I₂ nach unten (Abbildung). Der Punkt P links oberhalb der Kreuzung ist d₁ = {d1} cm vom waagerechten und d₂ = {d2} cm vom senkrechten Draht entfernt, und das resultierende Magnetfeld in P ist null. Wie groß ist I₂, in A?")),
        steps: X((w) => [
          w("P'de iki alan sayfa düzlemine dik ve zıt yönlüdür; bileşke sıfır olması için büyüklükleri eşit olmalıdır: B₁ = B₂. Tel 1'in alanı B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT.",
            "At P the two fields are perpendicular to the plane and opposite; for the resultant to vanish the magnitudes must be equal: B₁ = B₂. The field of wire 1 is B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT.",
            "In P stehen die beiden Felder senkrecht zur Ebene und sind entgegengesetzt; damit die Resultierende verschwindet, müssen die Beträge gleich sein: B₁ = B₂. Das Feld von Draht 1 ist B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT."),
          w("B₂ = 20 · I₂ / {d2} = {=20*I1/d1:1} μT → I₂ = {=20*I1/d1:1} · {d2} / 20 = {I2} A.",
            "B₂ = 20 · I₂ / {d2} = {=20*I1/d1:1} μT → I₂ = {=20*I1/d1:1} · {d2} / 20 = {I2} A.",
            "B₂ = 20 · I₂ / {d2} = {=20*I1/d1:1} μT → I₂ = {=20*I1/d1:1} · {d2} / 20 = {I2} A."),
        ]),
      },
      { // k5 ters: bileşke alan verilmiş (toplam) → I₂
        unit: "A", decimals: 1,
        vars: { s1: { values: [1] }, s2: { values: [-1] }, qx: { values: [1] }, qy: { values: [1] }, I1: { values: [5, 10, 20] }, I2: { values: [5, 10, 15, 20] }, d1: { values: [5, 10] }, d2: { values: [8, 10, 20] }, Bn: "20 * (I1 / d1 + I2 / d2)", a1: "Bn * d2 / 20", a2: "I2 / 2" },
        where: ["round(10 * I2) / 10 == I2", "I1 != I2", "round(10 * a1) != round(10 * I2)", "round(10 * a1) != round(10 * I1)", "round(10 * a2) != round(10 * I1)", "round(10 * a2) != round(10 * a1)", "round(10 * (I1 + I2)) != round(10 * I2)", "round(10 * (I1 + I2)) != round(10 * a1)", "round(10 * (I1 + I2)) != round(10 * a2)", "round(10 * (I1 + I2)) != round(10 * I1)", "Bn <= 400"],
        answer: "I2", distractors: ["a1", "a2", "I1", "I1 + I2"],
        figure: (v, f) => crossFig(f, { s1: v.s1, s2: v.s2, qx: v.qx, qy: v.qy, d1: v.d1, d2: v.d2, I1et: f.n(v.I1) + " A", I2et: "?", d1et: f.n(v.d1) + " cm", d2et: f.n(v.d2) + " cm", baslik: "B = " + f.n(v.Bn) + " μT" }),
        text: X((w) => w("Dik çaprazlanan iki uzun yalıtılmış telden yatay olanından I₁ = {I1} A (sağa) geçiyor; düşey telden aşağı yönde bilinmeyen bir I₂ akımı geçiyor (şekil). Kesişimin sağ üstündeki P noktası yatay telden d₁ = {d1} cm, düşey telden d₂ = {d2} cm uzaktadır ve P'de bileşke alanın büyüklüğü {Bn} μT ölçülüyor. I₂ kaç A'dir?",
          "Of two long insulated wires crossing at right angles, the horizontal one carries I₁ = {I1} A (to the right) and the vertical one an unknown current I₂ downwards (figure). The point P, upper right of the crossing, is d₁ = {d1} cm from the horizontal wire and d₂ = {d2} cm from the vertical wire, and the resultant field at P is measured as {Bn} μT. What is I₂, in A?",
          "Von zwei rechtwinklig gekreuzten langen isolierten Drähten führt der waagerechte I₁ = {I1} A (nach rechts), der senkrechte einen unbekannten Strom I₂ nach unten (Abbildung). Der Punkt P rechts oberhalb der Kreuzung ist d₁ = {d1} cm vom waagerechten und d₂ = {d2} cm vom senkrechten Draht entfernt, und das resultierende Feld in P wird zu {Bn} μT gemessen. Wie groß ist I₂, in A?")),
        steps: X((w) => [
          w("Bu bölgede iki alan aynı yönlüdür, B = B₁ + B₂. Tel 1'in alanı B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT; buradan B₂ = {Bn} − {=20*I1/d1:1} = {=Bn-20*I1/d1:1} μT.",
            "In this region the two fields point the same way, B = B₁ + B₂. The field of wire 1 is B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT, so B₂ = {Bn} − {=20*I1/d1:1} = {=Bn-20*I1/d1:1} μT.",
            "In diesem Gebiet zeigen beide Felder in dieselbe Richtung, B = B₁ + B₂. Das Feld von Draht 1 ist B₁ = 20 · {I1} / {d1} = {=20*I1/d1:1} μT, also B₂ = {Bn} − {=20*I1/d1:1} = {=Bn-20*I1/d1:1} μT."),
          w("B₂ = 20 · I₂ / {d2} → I₂ = {=Bn-20*I1/d1:1} · {d2} / 20 = {I2} A.",
            "B₂ = 20 · I₂ / {d2} → I₂ = {=Bn-20*I1/d1:1} · {d2} / 20 = {I2} A.",
            "B₂ = 20 · I₂ / {d2} → I₂ = {=Bn-20*I1/d1:1} · {d2} / 20 = {I2} A."),
        ]),
      },
    ],
  });

  // ================== ZOR 2) fiz10-manyetizma-cubuk-ivme-zor: raylar üzerindeki akım taşıyan çubuk (F = B·I·L, sonra Newton) ==================
  // mod: "ust" yatay raylar üstten (sürtünmeli), "egik" eğik raylar, B düşey, "dik" düşey raylar, "top" yatay ray topu (sürtünmesiz), "egikn" eğik raylar, B düzleme dik
  const railFig = (f, o) => {
    const s = f.svg(340, (o.mod === "egik" || o.mod === "egikn") ? 228 : 196);
    const lab = (x, y, t, a, c) => f.text(x, y, t, { a: a || "middle", cls: c || "", halo: true });
    if (o.mod === "ust" || o.mod === "top") {
      const top = o.mod === "top";
      s.add(f.line(30, 70, 310, 70, "ln thick"), f.line(30, 140, 310, 140, "ln thick"));
      s.add(f.alanDik(40, 310, 24, 60, 38), f.alanDik(40, 310, 156, 184, 38));
      const bx = top ? 80 : 170;
      s.add(top ? f.rect(bx - 8, 66, 16, 78, "obj", 2) : f.line(bx, 70, bx, 140, "ln thick"), f.arrow(bx + (top ? 0 : 0), 82, bx, 128, "acc"));
      s.add(lab(bx + 18, top ? 124 : 106, "I = " + o.Iet, "start", "b"), f.dimV(bx - 26, 70, 140, "L = " + o.Let, true, true), lab(250, 14, "B = " + o.Bet + " (" + FC(f, "içeri", "into page", "hinein") + ")", "end", "b"));
      if (top) s.add(f.dimH(bx, bx + 150, 172, "d = " + o.det, true, true), f.arrow(bx + 14, 94, bx + 44, 94, "ln", 7));
      else s.add(f.arrow(bx + 20, 128, bx + 52, 128, "ln", 7), lab(bx + 58, 128, FC(f, "hareket", "motion", "Bewegung"), "start", "mut"), lab(300, 108, "μ = " + o.muet, "end", "mut"));
      s.add(top ? lab(300, 108, "m = " + o.met, "end") : lab(bx + 18, 90, "m = " + o.met, "start"));
    } else if (o.mod === "dik") {
      s.add(f.line(110, 14, 110, 186, "ln thick"), f.line(240, 14, 240, 186, "ln thick"), f.alanDik(50, 330, 16, 62, 40), f.alanDik(50, 330, 156, 186, 40));
      s.add(f.line(110, 122, 240, 122, "ln thick"), f.arrow(130, 122, 200, 122, "acc"), lab(175, 138, "I = " + o.Iet, "middle", "b"), f.dimH(110, 240, 82, "L = " + o.Let, true, true));
      s.add(lab(250, 122, "m = " + o.met, "start"), lab(325, 98, "B = " + o.Bet, "end", "b"), f.arrow(98, 150, 98, 130, "ln", 7), lab(92, 142, FC(f, "yukarı", "upwards", "aufwärts"), "end", "mut"));
    } else { // eğik raylar: B düşey (egik) ya da düzleme dik (egikn)
      const ob = { x: 40, yb: 164, L: 210, aci: 37, yon: 1, aciEt: "37°", zemin: true };
      s.add(f.egikDuzlem(ob));
      const P = f.egikNokta(ob, o.mod === "egik" ? 0.45 : 0.4), nx = -Math.sin(37 * D2R), ny = -Math.cos(37 * D2R);
      s.add(f.dikTel(P[0] + 11 * nx, P[1] + 11 * ny, true));
      if (o.mod === "egik") for (const x of [62, 156, 202]) { const ys = 164 - 0.75 * (x - 40); s.add(f.arrow(x, Math.max(10, ys - 70), x, ys - 8, "ln", 7)); s.add(lab(x + 12, Math.max(10, ys - 70) + 6, "B", "start", "b")); }
      else for (const t of [0.2, 0.7]) { const Q = f.egikNokta(ob, t); s.add(f.arrow(Q[0] + 44 * nx, Q[1] + 44 * ny, Q[0] + 8 * nx, Q[1] + 8 * ny, "ln", 7)); s.add(lab(Q[0] + 52 * nx, Q[1] + 52 * ny, "B", "middle", "b")); }
      s.add(lab(170, 196, "I = " + o.Iet + ",  L = " + o.Let + ",  m = " + o.met, "middle", "b"), lab(170, 216, "B = " + o.Bet + (o.mod === "egik" ? " (" + FC(f, "düşey", "vertical", "senkrecht") + ")" : " (" + FC(f, "düzleme dik", "⟂ plane", "⟂ Ebene") + ")"), "middle", "b"));
    }
    return s;
  };
  QB.add({
    id: "fiz10-manyetizma-cubuk-ivme-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
    aile: "aile36-manyetizma-cubuk-ivme", outcome: "FİZ.11.2.8", beceri: ["FBAB10"],
    unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 yatay raylar, sürtünmeli
        vars: { B: { values: [0.2, 0.4, 0.5] }, I: { values: [5, 8, 10] }, L: { values: [0.2, 0.4, 0.5] }, m: { values: [50, 100, 200] }, mu: { values: [0.1, 0.2] }, F: "B * I * L", M: "m / 1000", a: "(F - mu * M * 10) / M", d1: "F / M", d2: "F - mu * M * 10", d3: "(F + mu * M * 10) / M", d4: "(F - mu * M * 10) / m" },
        where: ["F > 2 * mu * M * 10", "a <= 40", "round(10 * d1) != round(10 * a)", "round(10 * d3) != round(10 * a)", "round(10 * d2) != round(10 * a)", "round(10 * d4) != round(10 * a)", "round(10 * d2) != round(10 * d1)", "round(10 * d2) != round(10 * d3)", "round(10 * d4) != round(10 * d1)", "round(10 * d4) != round(10 * d2)", "round(10 * d4) != round(10 * d3)", "round(10 * a) == 10 * round(a)"],
        answer: "a", distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => railFig(f, { mod: "ust", Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", Let: f.n(v.L * 100) + " cm", met: f.n(v.m) + " g", muet: f.n(v.mu) }),
        text: X((w) => w("Yatay ve birbirine paralel iki iletken ray, düşey ve içeri doğru B = {B} T'lık düzgün manyetik alan içindedir (üstten görünüş). Raylara dik duran, kütlesi {m} g ve boyu {=L*100:0} cm olan iletken bir çubuktan I = {I} A akım geçmektedir. Çubuk ile raylar arasındaki kinetik sürtünme katsayısı μ = {mu} olduğuna göre çubuğun ivmesi kaç m/s²'dir? (g = 10 m/s², raylar yeterince uzundur.)",
          "Two horizontal parallel conducting rails lie in a uniform vertical magnetic field of B = {B} T pointing into the page (top view). A conducting bar of mass {m} g and length {=L*100:0} cm, perpendicular to the rails, carries a current of I = {I} A. If the coefficient of kinetic friction between bar and rails is μ = {mu}, what is the acceleration of the bar, in m/s²? (g = 10 m/s², the rails are long enough.)",
          "Zwei waagerechte parallele Leiterschienen liegen in einem homogenen senkrechten Magnetfeld von B = {B} T, das in die Zeichenebene hineinzeigt (Draufsicht). Ein leitender Stab der Masse {m} g und der Länge {=L*100:0} cm liegt quer auf den Schienen und führt einen Strom von I = {I} A. Beträgt der Gleitreibungskoeffizient zwischen Stab und Schienen μ = {mu}, wie groß ist die Beschleunigung des Stabs, in m/s²? (g = 10 m/s², die Schienen sind lang genug.)")),
        steps: X((w) => [
          w("Magnetik kuvvet F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N (çubuk raylar boyunca itilir). Sürtünme kuvveti f = μ·m·g = {mu} · {=m/1000:3} · 10 = {=mu*m/100:3} N.",
            "Magnetic force F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N (the bar is pushed along the rails). Friction force f = μ·m·g = {mu} · {=m/1000:3} · 10 = {=mu*m/100:3} N.",
            "Magnetkraft F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N (der Stab wird entlang der Schienen geschoben). Reibungskraft f = μ·m·g = {mu} · {=m/1000:3} · 10 = {=mu*m/100:3} N."),
          w("Newton: a = (F − f) / m = ({=B*I*L:2} − {=mu*m/100:3}) / {=m/1000:3} = {a:1} m/s².",
            "Newton: a = (F − f) / m = ({=B*I*L:2} − {=mu*m/100:3}) / {=m/1000:3} = {a:1} m/s².",
            "Newton: a = (F − f) / m = ({=B*I*L:2} − {=mu*m/100:3}) / {=m/1000:3} = {a:1} m/s²."),
        ]),
      },
      { // k2 eğik raylar, B düşey, sürtünmesiz: a = (BIL·cos37 − mg·sin37)/m
        vars: { B: { values: [0.5, 0.8, 1] }, I: { values: [5, 8, 10] }, L: { values: [0.4, 0.5] }, m: { values: [100, 200, 300] }, F: "B * I * L", M: "m / 1000", a: "(0.8 * F - 0.6 * M * 10) / M", d1: "(F - 0.6 * M * 10) / M", d2: "(0.6 * F - 0.8 * M * 10) / M", d3: "0.8 * F / M", d4: "(0.8 * F + 0.6 * M * 10) / M" },
        where: ["0.8 * F > 0.6 * M * 10 + 0.3", "a <= 40", "round(10 * a) == 10 * round(a)", "round(10 * d1) != round(10 * a)", "round(10 * d2) != round(10 * a)", "round(10 * d3) != round(10 * a)", "round(10 * d4) != round(10 * a)", "round(10 * d1) != round(10 * d2)", "round(10 * d1) != round(10 * d3)", "round(10 * d1) != round(10 * d4)", "round(10 * d2) != round(10 * d3)", "round(10 * d2) != round(10 * d4)", "round(10 * d3) != round(10 * d4)", "d2 > 0"],
        answer: "a", distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => railFig(f, { mod: "egik", Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", Let: f.n(v.L * 100) + " cm", met: f.n(v.m) + " g" }),
        text: X((w) => w("Eğim açısı 37° olan sürtünmesiz iki iletken ray üzerine, raylara dik biçimde kütlesi {m} g ve boyu {=L*100:0} cm olan bir iletken çubuk konulmuştur. Ortam, düşey aşağı yönlü B = {B} T'lık düzgün manyetik alandır ve çubuktan I = {I} A akım (sayfadan dışarı) geçmektedir; manyetik kuvvet yatay ve çubuğu eğimden yukarı itecek yöndedir (şekil). Çubuğun eğim boyunca ivmesi kaç m/s²'dir? (sin37° = 0,6, cos37° = 0,8, g = 10 m/s²)",
          "A conducting bar of mass {m} g and length {=L*100:0} cm lies across two frictionless conducting rails inclined at 37°. The uniform magnetic field B = {B} T points vertically downwards and the bar carries I = {I} A (out of the page), so the magnetic force is horizontal and pushes the bar up the slope (figure). What is the acceleration of the bar along the incline, in m/s²? (sin37° = 0.6, cos37° = 0.8, g = 10 m/s²)",
          "Ein leitender Stab der Masse {m} g und der Länge {=L*100:0} cm liegt quer auf zwei reibungsfreien, um 37° geneigten Leiterschienen. Das homogene Magnetfeld B = {B} T zeigt senkrecht nach unten und der Stab führt I = {I} A (aus der Zeichenebene heraus), sodass die Magnetkraft waagerecht ist und den Stab die Schräge hinaufschiebt (Abbildung). Wie groß ist die Beschleunigung des Stabs längs der Schräge, in m/s²? (sin37° = 0,6, cos37° = 0,8, g = 10 m/s²)")),
        steps: X((w) => [
          w("Manyetik kuvvet yatay: F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N. Eğim doğrultusundaki bileşeni F·cos37° = {=0.8*B*I*L:2} N (yukarı); ağırlığın bileşeni m·g·sin37° = {=0.6*m/100:2} N (aşağı).",
            "The magnetic force is horizontal: F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N. Its component along the incline is F·cos37° = {=0.8*B*I*L:2} N (up); the component of the weight is m·g·sin37° = {=0.6*m/100:2} N (down).",
            "Die Magnetkraft ist waagerecht: F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N. Ihre Komponente längs der Schräge ist F·cos37° = {=0.8*B*I*L:2} N (aufwärts); die Komponente der Gewichtskraft ist m·g·sin37° = {=0.6*m/100:2} N (abwärts)."),
          w("a = (F·cos37° − m·g·sin37°) / m = ({=0.8*B*I*L:2} − {=0.6*m/100:2}) / {=m/1000:3} = {a:1} m/s².",
            "a = (F·cos37° − m·g·sin37°) / m = ({=0.8*B*I*L:2} − {=0.6*m/100:2}) / {=m/1000:3} = {a:1} m/s².",
            "a = (F·cos37° − m·g·sin37°) / m = ({=0.8*B*I*L:2} − {=0.6*m/100:2}) / {=m/1000:3} = {a:1} m/s²."),
        ]),
      },
      { // k3 düşey raylar, B içeri: a = (BIL − mg)/m
        vars: { B: { values: [0.5, 1] }, I: { values: [5, 8, 10] }, L: { values: [0.2, 0.4] }, m: { values: [20, 40, 50, 100] }, F: "B * I * L", M: "m / 1000", a: "(F - M * 10) / M", d1: "F / M", d2: "F / M + 10", d3: "(F - M * 10)", d4: "(F - M * 10) / m" },
        where: ["F > M * 10 + 0.1", "a <= 60", "round(10 * a) == 10 * round(a)", "round(10 * d1) != round(10 * a)", "round(10 * d2) != round(10 * a)", "round(10 * d3) != round(10 * a)", "round(10 * d4) != round(10 * a)", "round(10 * d1) != round(10 * d2)", "round(10 * d3) != round(10 * d1)", "round(10 * d3) != round(10 * d2)", "round(10 * d4) != round(10 * d1)", "round(10 * d4) != round(10 * d2)", "round(10 * d4) != round(10 * d3)"],
        answer: "a", distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => railFig(f, { mod: "dik", Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", Let: f.n(v.L * 100) + " cm", met: f.n(v.m) + " g" }),
        text: X((w) => w("Düşey ve birbirine paralel iki sürtünmesiz iletken ray, sayfa düzlemine dik içeri doğru B = {B} T'lık düzgün alan içindedir. Raylara yatay oturan, kütlesi {m} g ve boyu {=L*100:0} cm olan çubuktan sağa doğru I = {I} A akım geçmektedir (şekil). Çubuk yukarı doğru hızlandığına göre ivmesi kaç m/s²'dir? (g = 10 m/s²)",
          "Two vertical frictionless parallel conducting rails lie in a uniform field of B = {B} T pointing into the page. A horizontal bar of mass {m} g and length {=L*100:0} cm resting on the rails carries I = {I} A to the right (figure). If the bar accelerates upwards, what is its acceleration, in m/s²? (g = 10 m/s²)",
          "Zwei senkrechte reibungsfreie parallele Leiterschienen liegen in einem homogenen Feld von B = {B} T, das in die Zeichenebene hineinzeigt. Ein waagerechter, auf den Schienen liegender Stab der Masse {m} g und der Länge {=L*100:0} cm führt I = {I} A nach rechts (Abbildung). Beschleunigt der Stab nach oben, wie groß ist dann seine Beschleunigung, in m/s²? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sağ el kuralıyla kuvvet yukarıdır: F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N. Ağırlık m·g = {=m/100:2} N aşağıdır.",
            "By the right-hand rule the force is upwards: F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N. The weight m·g = {=m/100:2} N acts downwards.",
            "Nach der Rechte-Hand-Regel zeigt die Kraft nach oben: F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N. Die Gewichtskraft m·g = {=m/100:2} N wirkt nach unten."),
          w("a = (F − m·g) / m = ({=B*I*L:2} − {=m/100:2}) / {=m/1000:3} = {a:1} m/s².",
            "a = (F − m·g) / m = ({=B*I*L:2} − {=m/100:2}) / {=m/1000:3} = {a:1} m/s².",
            "a = (F − m·g) / m = ({=B*I*L:2} − {=m/100:2}) / {=m/1000:3} = {a:1} m/s²."),
        ]),
      },
      { // k4 ray topu: yatay sürtünmesiz; a = BIL/m, v = √(2·a·d)
        unit: "m/s", vars: { B: { values: [0.2, 0.4, 0.5] }, I: { values: [200, 300, 500] }, L: { values: [0.05, 0.1] }, m: { values: [20, 50, 100] }, dd: { values: [1, 2, 4] }, F: "B * I * L", M: "m / 1000", a: "F / M", v: "sqrt(2 * a * dd)", d1: "sqrt(a * dd)", d2: "a * dd", d3: "2 * sqrt(2 * a * dd)", d4: "sqrt(2 * F * dd)" },
        where: ["v >= 10", "v <= 120", "round(10 * v) == 10 * round(v)", "round(10 * d1) != round(10 * v)", "round(10 * d2) != round(10 * v)", "round(10 * d3) != round(10 * v)", "round(10 * d4) != round(10 * v)", "round(10 * d1) != round(10 * d2)", "round(10 * d1) != round(10 * d3)", "round(10 * d1) != round(10 * d4)", "round(10 * d2) != round(10 * d3)", "round(10 * d2) != round(10 * d4)", "round(10 * d3) != round(10 * d4)"],
        answer: "v", distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => railFig(f, { mod: "top", Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", Let: f.n(v.L * 100) + " cm", met: f.n(v.m) + " g", det: f.n(v.dd) + " m" }),
        text: X((w) => w("Yatay, sürtünmesiz ve paralel iki iletken ray, düşey ve içeri doğru B = {B} T'lık düzgün alan içindedir (üstten görünüş). Raylar arasında boyu {=L*100:0} cm, kütlesi {m} g olan bir mermi çubuğu durgun hâlden bırakılıyor ve çubuktan I = {I} A akım geçiyor (şekil). Çubuk rayların başından d = {dd} m ilerlediğinde hızı kaç m/s olur? (Akımın sabit kaldığı varsayılır.)",
          "Two horizontal, frictionless parallel conducting rails lie in a uniform vertical field of B = {B} T pointing into the page (top view). A projectile bar of length {=L*100:0} cm and mass {m} g is released from rest between the rails and carries I = {I} A (figure). What is its speed after it has moved d = {dd} m along the rails, in m/s? (Assume the current stays constant.)",
          "Zwei waagerechte, reibungsfreie parallele Leiterschienen liegen in einem homogenen senkrechten Feld von B = {B} T, das in die Zeichenebene hineinzeigt (Draufsicht). Ein Geschossstab der Länge {=L*100:0} cm und der Masse {m} g wird zwischen den Schienen aus der Ruhe losgelassen und führt I = {I} A (Abbildung). Welche Geschwindigkeit hat er, nachdem er d = {dd} m entlang der Schienen zurückgelegt hat, in m/s? (Der Strom bleibe konstant.)")),
        steps: X((w) => [
          w("Kuvvet F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N; ivme a = F / m = {=B*I*L:2} / {=m/1000:3} = {=B*I*L/(m/1000):1} m/s².",
            "Force F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N; acceleration a = F / m = {=B*I*L:2} / {=m/1000:3} = {=B*I*L/(m/1000):1} m/s².",
            "Kraft F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N; Beschleunigung a = F / m = {=B*I*L:2} / {=m/1000:3} = {=B*I*L/(m/1000):1} m/s²."),
          w("Durgun hâlden sabit ivmeyle: v² = 2·a·d → v = √(2 · {=B*I*L/(m/1000):1} · {dd}) = {v:1} m/s.",
            "From rest with constant acceleration: v² = 2·a·d → v = √(2 · {=B*I*L/(m/1000):1} · {dd}) = {v:1} m/s.",
            "Aus der Ruhe mit konstanter Beschleunigung: v² = 2·a·d → v = √(2 · {=B*I*L/(m/1000):1} · {dd}) = {v:1} m/s."),
        ]),
      },
      { // k5 eğik raylar, B düzleme dik: t sürede yol, x = ½ a t², a = BIL/m − g sin37
        unit: "m", vars: { B: { values: [0.5, 1] }, I: { values: [8, 10, 15] }, L: { values: [0.2, 0.4] }, m: { values: [50, 100] }, t: { values: [2, 3, 4] }, F: "B * I * L", M: "m / 1000", a: "(F - 0.6 * M * 10) / M", x: "0.5 * a * t ^ 2", d1: "0.5 * (F / M) * t ^ 2", d2: "0.5 * (F + 0.6 * M * 10) / M * t ^ 2", d3: "a * t", d4: "0.5 * (F - M * 10) / M * t ^ 2" },
        where: ["F > 0.6 * M * 10 + 0.2", "x <= 400", "x >= 4", "round(10 * x) == 10 * round(x)", "round(10 * d1) != round(10 * x)", "round(10 * d2) != round(10 * x)", "round(10 * d3) != round(10 * x)", "round(10 * d4) != round(10 * x)", "d4 > 0", "round(10 * d1) != round(10 * d2)", "round(10 * d1) != round(10 * d3)", "round(10 * d1) != round(10 * d4)", "round(10 * d2) != round(10 * d3)", "round(10 * d2) != round(10 * d4)", "round(10 * d3) != round(10 * d4)"],
        answer: "x", distractors: ["d1", "d2", "d3", "d4"],
        figure: (v, f) => railFig(f, { mod: "egikn", Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", Let: f.n(v.L * 100) + " cm", met: f.n(v.m) + " g" }),
        text: X((w) => w("Eğim açısı 37° olan sürtünmesiz iki iletken ray üzerinde kütlesi {m} g ve boyu {=L*100:0} cm olan çubuktan I = {I} A akım geçmektedir (sayfadan dışarı). Düzgün B = {B} T'lık manyetik alan raylar düzlemine diktir ve manyetik kuvvet çubuğu eğimden yukarı iter (şekil). Çubuk durgun hâlden serbest bırakılırsa t = {t} s'de eğim boyunca kaç m yol alır? (sin37° = 0,6, g = 10 m/s²)",
          "A bar of mass {m} g and length {=L*100:0} cm carries I = {I} A (out of the page) on two frictionless conducting rails inclined at 37°. The uniform field B = {B} T is perpendicular to the plane of the rails and the magnetic force pushes the bar up the slope (figure). If the bar is released from rest, how far does it travel along the incline in t = {t} s, in m? (sin37° = 0.6, g = 10 m/s²)",
          "Ein Stab der Masse {m} g und der Länge {=L*100:0} cm führt I = {I} A (aus der Zeichenebene heraus) auf zwei reibungsfreien, um 37° geneigten Leiterschienen. Das homogene Feld B = {B} T steht senkrecht auf der Schienenebene und die Magnetkraft schiebt den Stab die Schräge hinauf (Abbildung). Wie weit bewegt sich der Stab, wenn er aus der Ruhe losgelassen wird, in t = {t} s längs der Schräge, in m? (sin37° = 0,6, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kuvvet F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N (eğim boyunca yukarı); ağırlığın eğim bileşeni m·g·sin37° = {=0.6*m/100:2} N. İvme a = (F − m·g·sin37°) / m = {=(B*I*L-0.6*m/100)/(m/1000):1} m/s².",
            "Force F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N (up the slope); the component of the weight along the slope is m·g·sin37° = {=0.6*m/100:2} N. Acceleration a = (F − m·g·sin37°) / m = {=(B*I*L-0.6*m/100)/(m/1000):1} m/s².",
            "Kraft F = B·I·L = {B} · {I} · {L} = {=B*I*L:2} N (die Schräge hinauf); die Hangabtriebskomponente der Gewichtskraft ist m·g·sin37° = {=0.6*m/100:2} N. Beschleunigung a = (F − m·g·sin37°) / m = {=(B*I*L-0.6*m/100)/(m/1000):1} m/s²."),
          w("Durgun hâlden: x = ½·a·t² = ½ · {=(B*I*L-0.6*m/100)/(m/1000):1} · {t}² = {x:1} m.",
            "From rest: x = ½·a·t² = ½ · {=(B*I*L-0.6*m/100)/(m/1000):1} · {t}² = {x:1} m.",
            "Aus der Ruhe: x = ½·a·t² = ½ · {=(B*I*L-0.6*m/100)/(m/1000):1} · {t}² = {x:1} m."),
        ]),
      },
    ],
  });

  // ================== ZOR 3) fiz10-manyetizma-tel-cerceve-net-kuvvet-zor: uzun düz telin yanındaki dikdörtgen çerçevede net kuvvet ==================
  // F = 0,02·I₁·I₂·L·N·(1/d ∓ 1/(d+w))  (mN; d cm, L m): yakın ve uzak kenarlara zıt yönlü kuvvetler (aynı yan) ya da aynı yönlü (tel çerçevenin içinden)
  const telFig = (f, o) => {
    const s = f.svg(340, o.yatay ? 250 : 196), hL = o.L * 215, arrowC = "acc";
    const k = o.yatay ? 12 : o.mod === "ic" ? Math.min(12, 110 / o.d, 100 / o.d2) : Math.min(14, 180 / (o.d + o.w));
    const lab = (x, y, t, a, c) => f.text(x, y, t, { a: a || "middle", cls: c || "", halo: true });
    if (o.yatay) { // tel yatay (üstte), çerçeve altta
      const wy = 26, y1 = wy + o.d * k, y2 = y1 + o.w * k, x1 = 90, x2 = x1 + hL + 40;
      s.add(f.line(20, wy, 320, wy, "ln thick"), f.arrow(250, wy, 290, wy, arrowC), lab(300, wy + 14, "I₁ = " + o.I1et, "end", "b"));
      s.add(f.rect(x1, y1, x2 - x1, y2 - y1, "ln", 0), f.arrow(x1 + 20, y1, x1 + 60, y1, arrowC), f.arrow(x2 - 20, y2, x2 - 60, y2, arrowC));
      s.add(f.dimV(x1 - 14, wy, y1, "d = " + o.det, true, true), f.dimV(x1 - 14, y1, y2, "w = " + o.wet, true, true), f.dimH(x1, x2, y2 + 18, "L = " + o.Let, true, true), lab(x2 + 10, (y1 + y2) / 2, "I₂ = " + o.I2et, "start", "b"));
      return s;
    }
    const wx = o.mod === "ic" ? 170 : o.sol ? 270 : 56, yt = 22, yb = yt + hL;
    s.add(f.line(wx, 8, wx, 188, "ln thick"), o.mod === "ic" ? f.arrow(wx, (yt + yb) / 2 + 15, wx, (yt + yb) / 2 - 15, arrowC) : f.arrow(wx, 176, wx, 148, arrowC), lab(wx + (o.sol ? -10 : 10), 180, "I₁ = " + o.I1et, o.sol ? "end" : "start", "b"));
    if (o.mod === "ic") { // tel çerçevenin içinden
      const xa = wx - o.d * k, xb = wx + o.d2 * k;
      s.add(f.rect(xa, yt, xb - xa, yb - yt, "ln", 0), f.arrow(xa, yb - 14, xa, yt + 14, arrowC), f.arrow(xb, yt + 14, xb, yb - 14, arrowC));
      s.add(f.dimH(xa, wx, yb + 16, "", true, true), lab(xa - 6, yb + 28, "d₁ = " + o.det, "end", "mut"), f.dimH(wx, xb, yb + 36, "", true, true), lab(xb + 6, yb + 40, "d₂ = " + o.d2et, "start", "mut"), lab(xb + 14, (yt + yb) / 2, "I₂ = " + o.I2et, "start", "b"), f.dimV(xa - 14, yt, yb, "L = " + o.Let, true, true));
      return s;
    }
    const xa = o.sol ? wx - (o.d + o.w) * k : wx + o.d * k, xb = o.sol ? wx - o.d * k : wx + (o.d + o.w) * k, near = o.sol ? xb : xa, far = o.sol ? xa : xb;
    const aN = (x, up) => f.arrow(x, up ? yb - 14 : yt + 14, x, up ? yt + 14 : yb - 14, arrowC);
    s.add(f.rect(xa, yt, xb - xa, yb - yt, o.N > 1 ? "ln thick" : "ln", 0), aN(near, o.paralel), aN(far, !o.paralel));
    s.add(f.dimH(o.sol ? xb : wx, o.sol ? wx : xa, yb + 16, "", true, true), lab(o.sol ? xb - 6 : xa + 6, yb + 28, "d = " + o.det, o.sol ? "end" : "start", "mut"), f.dimH(xa, xb, yb + 38, "w = " + o.wet, true, true), f.dimV(o.sol ? xa - 14 : xb + 14, yt, yb, "L = " + o.Let, !!o.sol, true));
    s.add(lab((xa + xb) / 2, yt - 10, "I₂ = " + o.I2et + (o.N > 1 ? ", N = " + o.N : ""), "middle", "b"));
    return s;
  };
  const telAd = (a, b, c) => X((w) => [
    w("Çerçevenin telle paralel her kenarına F = B·I₂·L·N kuvveti etkir; B = 2·10⁻⁷·I₁ / d olduğundan bir kenarın kuvveti F = 0,02·I₁·I₂·L·N / d (mN; d cm, L m). Tele paralel olmayan kenarlardaki kuvvetler birbirini götürür.",
      "A force F = B·I₂·L·N acts on each side of the loop parallel to the wire; with B = 2·10⁻⁷·I₁ / d a single side feels F = 0.02·I₁·I₂·L·N / d (mN; d in cm, L in m). The forces on the sides not parallel to the wire cancel.",
      "Auf jede zum Draht parallele Seite der Schleife wirkt eine Kraft F = B·I₂·L·N; mit B = 2·10⁻⁷·I₁ / d erfährt eine Seite F = 0,02·I₁·I₂·L·N / d (mN; d in cm, L in m). Die Kräfte auf die nicht parallelen Seiten heben sich auf."),
    w(a, b, c),
  ]);
  const dz = (...x) => x.slice(1).map((t) => "round(100 * " + x[0] + ") != round(100 * " + t + ")");
  const TF = (F, ds) => [...dz(F, ...ds), ...[0, 1, 2, 3].flatMap((i) => [i + 1, i + 2, i + 3].filter((j) => j < 4 && j > i).map((j) => "round(100 * " + ds[i] + ") != round(100 * " + ds[j] + ")")), "round(100 * " + F + ") / 100 == " + F, F + " > 0.05"];
  QB.add({
    id: "fiz10-manyetizma-tel-cerceve-net-kuvvet-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
    aile: "aile36-manyetizma-tel-cerceve", outcome: "FİZ.11.2.8", beceri: ["FBAB10"],
    unit: "mN", decimals: 2,
    scenarios: [
      { // k1 çerçeve telin sağında, yakın kenarda akım tel akımıyla aynı yönlü: net çekim
        vars: { I1: { values: [20, 30, 40, 50] }, I2: { values: [5, 10, 15] }, L: { values: [0.2, 0.3, 0.4] }, d: { values: [2, 4, 5] }, w: { values: [4, 6, 10] }, F: "0.02 * I1 * I2 * L * (1 / d - 1 / (d + w))", f1: "0.02 * I1 * I2 * L / d", f2: "0.02 * I1 * I2 * L * (1 / d + 1 / (d + w))", f3: "0.02 * I1 * I2 * L * abs(1 / d - 1 / w)", f4: "0.02 * I1 * I2 * L / (d + w)" },
        where: [...TF("F", ["f1", "f2", "f3", "f4"]), "w != d", "f2 < 80"],
        answer: "F", distractors: ["f1", "f2", "f3", "f4"],
        figure: (v, f) => telFig(f, { L: v.L, d: v.d, w: v.w, N: 1, paralel: true, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", det: f.n(v.d) + " cm", wet: f.n(v.w) + " cm", Let: f.n(v.L) + " m" }),
        text: X((w) => w("Çok uzun düz bir telden I₁ = {I1} A akım yukarı doğru geçmektedir. Aynı düzlemde, telin sağında, tele paralel kenarları L = {L} m olan dikdörtgen bir iletken çerçeve bulunur: çerçevenin yakın kenarı telden d = {d} cm uzaktadır, genişliği w = {w} cm'dir ve çerçevedeki I₂ = {I2} A akım yakın kenarda yukarı yönlüdür (şekil). Çerçeveye etkiyen net manyetik kuvvetin büyüklüğü kaç mN'dir?",
          "A current I₁ = {I1} A flows upwards in a very long straight wire. In the same plane, to the right of the wire, lies a rectangular conducting loop with sides of length L = {L} m parallel to the wire; its near side is d = {d} cm from the wire, its width is w = {w} cm, and its current I₂ = {I2} A is upwards in the near side (figure). What is the magnitude of the net magnetic force on the loop, in mN?",
          "In einem sehr langen geraden Draht fließt ein Strom I₁ = {I1} A nach oben. In derselben Ebene rechts des Drahtes liegt eine rechteckige Leiterschleife mit zum Draht parallelen Seiten der Länge L = {L} m; ihre nahe Seite ist d = {d} cm vom Draht entfernt, ihre Breite beträgt w = {w} cm, und ihr Strom I₂ = {I2} A fließt in der nahen Seite nach oben (Abbildung). Wie groß ist der Betrag der resultierenden Magnetkraft auf die Schleife, in mN?")),
        steps: telAd("Yakın kenarda akımlar paralel: çekim, F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. Uzak kenarda akım zıt yönlü: itme, F₂ = 0,02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN. Net kuvvet F = F₁ − F₂ = {F:2} mN (tele doğru).",
          "Currents are parallel in the near side: attraction, F₁ = 0.02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. In the far side they are opposite: repulsion, F₂ = 0.02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN. Net force F = F₁ − F₂ = {F:2} mN (towards the wire).",
          "In der nahen Seite sind die Ströme parallel: Anziehung, F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. In der fernen Seite sind sie entgegengesetzt: Abstoßung, F₂ = 0,02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN. Resultierende Kraft F = F₁ − F₂ = {F:2} mN (zum Draht hin)."),
      },
      { // k2 çerçeve telin solunda, yakın kenarda zıt yönlü akım: net itme
        vars: { I1: { values: [20, 30, 40, 50] }, I2: { values: [5, 10, 15] }, L: { values: [0.2, 0.3, 0.4] }, d: { values: [2, 3, 5] }, w: { values: [3, 6, 8] }, F: "0.02 * I1 * I2 * L * (1 / d - 1 / (d + w))", f1: "0.02 * I1 * I2 * L / d", f2: "0.02 * I1 * I2 * L * (1 / d + 1 / (d + w))", f3: "0.02 * I1 * I2 * L * abs(1 / d - 1 / w)", f4: "0.02 * I1 * I2 * L / (d + w)" },
        where: [...TF("F", ["f1", "f2", "f3", "f4"]), "w != d", "f2 < 80"],
        answer: "F", distractors: ["f1", "f2", "f3", "f4"],
        figure: (v, f) => telFig(f, { L: v.L, d: v.d, w: v.w, N: 1, paralel: false, sol: true, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", det: f.n(v.d) + " cm", wet: f.n(v.w) + " cm", Let: f.n(v.L) + " m" }),
        text: X((w) => w("Bir yüksek gerilim hattının uzun düz iletkeninden I₁ = {I1} A akım yukarı doğru geçiyor. Aynı düzlemde, iletkenin solunda, tele paralel kenarları L = {L} m olan dikdörtgen bir ölçüm çerçevesi vardır: yakın kenarı iletkenden d = {d} cm uzaktadır, genişliği w = {w} cm'dir ve çerçevedeki I₂ = {I2} A akım yakın kenarda aşağı yönlüdür (şekil). Çerçeveye etkiyen net manyetik kuvvetin büyüklüğü kaç mN'dir?",
          "A current I₁ = {I1} A flows upwards in the long straight conductor of a high-voltage line. In the same plane, to the left of the conductor, lies a rectangular measuring loop with sides of length L = {L} m parallel to the wire; its near side is d = {d} cm from the conductor, its width is w = {w} cm, and its current I₂ = {I2} A is downwards in the near side (figure). What is the magnitude of the net magnetic force on the loop, in mN?",
          "In dem langen geraden Leiter einer Hochspannungsleitung fließt ein Strom I₁ = {I1} A nach oben. In derselben Ebene links des Leiters liegt eine rechteckige Messschleife mit zum Draht parallelen Seiten der Länge L = {L} m; ihre nahe Seite ist d = {d} cm vom Leiter entfernt, ihre Breite beträgt w = {w} cm, und ihr Strom I₂ = {I2} A fließt in der nahen Seite nach unten (Abbildung). Wie groß ist der Betrag der resultierenden Magnetkraft auf die Schleife, in mN?")),
        steps: telAd("Yakın kenarda akımlar zıt yönlü: itme, F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. Uzak kenarda akımlar paralel: çekim, F₂ = 0,02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN. Net kuvvet F = F₁ − F₂ = {F:2} mN (telden uzağa).",
          "In the near side the currents are opposite: repulsion, F₁ = 0.02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. In the far side they are parallel: attraction, F₂ = 0.02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN. Net force F = F₁ − F₂ = {F:2} mN (away from the wire).",
          "In der nahen Seite sind die Ströme entgegengesetzt: Abstoßung, F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. In der fernen Seite sind sie parallel: Anziehung, F₂ = 0,02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN. Resultierende Kraft F = F₁ − F₂ = {F:2} mN (vom Draht weg)."),
      },
      { // k3 tel çerçevenin içinden geçiyor (iki kenarda kuvvetler aynı yönlü)
        vars: { I1: { values: [20, 30, 40, 50] }, I2: { values: [5, 10, 15] }, L: { values: [0.2, 0.3, 0.4] }, d: { values: [2, 4, 5] }, e: { values: [3, 6, 10] }, F: "0.02 * I1 * I2 * L * (1 / d + 1 / e)", f1: "0.02 * I1 * I2 * L / d", f2: "0.02 * I1 * I2 * L * abs(1 / d - 1 / e)", f3: "0.02 * I1 * I2 * L / (d + e)", f4: "0.02 * I1 * I2 * L * (1 / d + 1 / e) / 2" },
        where: [...TF("F", ["f1", "f2", "f3", "f4"]), "e != d", "F < 80"],
        answer: "F", distractors: ["f1", "f2", "f3", "f4"],
        figure: (v, f) => telFig(f, { L: v.L, d: v.d, d2: v.e, mod: "ic", N: 1, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", det: f.n(v.d) + " cm", d2et: f.n(v.e) + " cm", Let: f.n(v.L) + " m" }),
        text: X((w) => w("Çok uzun düz bir telden I₁ = {I1} A akım yukarı doğru geçmektedir. Tele paralel kenarları L = {L} m olan dikdörtgen bir çerçeve aynı düzlemde, telin iki yanına gelecek biçimde yerleştirilmiştir: sol kenar telden d₁ = {d} cm, sağ kenar telden d₂ = {e} cm uzaktadır. Çerçevede I₂ = {I2} A akım saat yönünde dolaşmaktadır (şekil). Çerçeveye etkiyen net manyetik kuvvetin büyüklüğü kaç mN'dir?",
          "A current I₁ = {I1} A flows upwards in a very long straight wire. A rectangular loop with sides of length L = {L} m parallel to the wire lies in the same plane so that the wire passes between its sides: the left side is d₁ = {d} cm and the right side d₂ = {e} cm from the wire. A current I₂ = {I2} A circulates clockwise in the loop (figure). What is the magnitude of the net magnetic force on the loop, in mN?",
          "In einem sehr langen geraden Draht fließt ein Strom I₁ = {I1} A nach oben. Eine rechteckige Schleife mit zum Draht parallelen Seiten der Länge L = {L} m liegt in derselben Ebene so, dass der Draht zwischen ihren Seiten verläuft: Die linke Seite ist d₁ = {d} cm, die rechte d₂ = {e} cm vom Draht entfernt. In der Schleife fließt ein Strom I₂ = {I2} A im Uhrzeigersinn (Abbildung). Wie groß ist der Betrag der resultierenden Magnetkraft auf die Schleife, in mN?")),
        steps: telAd("Sol kenarda akım yukarı (tel akımıyla paralel): tele çekilir (sağa), F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. Sağ kenarda akım aşağı (zıt): telden itilir (yine sağa), F₂ = 0,02 · {I1} · {I2} · {L} / {e} = {=0.02*I1*I2*L/e:2} mN. İki kuvvet aynı yönlüdür: F = F₁ + F₂ = {F:2} mN.",
          "In the left side the current is upwards (parallel to the wire's): it is attracted towards the wire (to the right), F₁ = 0.02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. In the right side the current is downwards (opposite): it is repelled from the wire (also to the right), F₂ = 0.02 · {I1} · {I2} · {L} / {e} = {=0.02*I1*I2*L/e:2} mN. The two forces point the same way: F = F₁ + F₂ = {F:2} mN.",
          "In der linken Seite fließt der Strom nach oben (parallel zu dem des Drahtes): Sie wird zum Draht hin angezogen (nach rechts), F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN. In der rechten Seite fließt er nach unten (entgegengesetzt): Sie wird vom Draht abgestoßen (ebenfalls nach rechts), F₂ = 0,02 · {I1} · {I2} · {L} / {e} = {=0.02*I1*I2*L/e:2} mN. Beide Kräfte zeigen in dieselbe Richtung: F = F₁ + F₂ = {F:2} mN."),
      },
      { // k4 yatay tel, çerçeve altında, yakın kenar paralel: net çekim
        vars: { I1: { values: [20, 30, 40, 50] }, I2: { values: [5, 10, 15] }, L: { values: [0.2, 0.3, 0.4] }, d: { values: [2, 4, 5] }, w: { values: [4, 6, 10] }, F: "0.02 * I1 * I2 * L * (1 / d - 1 / (d + w))", f1: "0.02 * I1 * I2 * L / d", f2: "0.02 * I1 * I2 * L * (1 / d + 1 / (d + w))", f3: "0.02 * I1 * I2 * L * abs(1 / d - 1 / w)", f4: "0.02 * I1 * I2 * L / (d + w)" },
        where: [...TF("F", ["f1", "f2", "f3", "f4"]), "w != d", "f2 < 80"],
        answer: "F", distractors: ["f1", "f2", "f3", "f4"],
        figure: (v, f) => telFig(f, { L: v.L, d: v.d, w: v.w, yatay: true, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", det: f.n(v.d) + " cm", wet: f.n(v.w) + " cm", Let: f.n(v.L) + " m" }),
        text: X((w) => w("Bir tavan boyunca gerilmiş uzun yatay bir telden I₁ = {I1} A akım sağa doğru geçmektedir. Aynı düşey düzlemde telin altında, tele paralel kenarları L = {L} m olan dikdörtgen bir çerçeve asılıdır: üst (yakın) kenarı telden d = {d} cm uzaktadır, genişliği w = {w} cm'dir ve çerçevedeki I₂ = {I2} A akım üst kenarda sağa yönlüdür (şekil). Çerçeveye etkiyen net manyetik kuvvetin büyüklüğü kaç mN'dir?",
          "A current I₁ = {I1} A flows to the right in a long horizontal wire stretched along a ceiling. In the same vertical plane below the wire hangs a rectangular loop with sides of length L = {L} m parallel to the wire: its upper (near) side is d = {d} cm from the wire, its width is w = {w} cm, and its current I₂ = {I2} A flows to the right in the upper side (figure). What is the magnitude of the net magnetic force on the loop, in mN?",
          "In einem langen waagerechten, an einer Decke gespannten Draht fließt ein Strom I₁ = {I1} A nach rechts. In derselben senkrechten Ebene unterhalb des Drahtes hängt eine rechteckige Schleife mit zum Draht parallelen Seiten der Länge L = {L} m: ihre obere (nahe) Seite ist d = {d} cm vom Draht entfernt, ihre Breite beträgt w = {w} cm, und ihr Strom I₂ = {I2} A fließt in der oberen Seite nach rechts (Abbildung). Wie groß ist der Betrag der resultierenden Magnetkraft auf die Schleife, in mN?")),
        steps: telAd("Üst kenarda akımlar paralel: çekim, F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN (yukarı). Alt kenarda akım zıt yönlü: itme, F₂ = 0,02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN (aşağı). Net kuvvet F = F₁ − F₂ = {F:2} mN (yukarı, tele doğru).",
          "In the upper side the currents are parallel: attraction, F₁ = 0.02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN (upwards). In the lower side the current is opposite: repulsion, F₂ = 0.02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN (downwards). Net force F = F₁ − F₂ = {F:2} mN (upwards, towards the wire).",
          "In der oberen Seite sind die Ströme parallel: Anziehung, F₁ = 0,02 · {I1} · {I2} · {L} / {d} = {=0.02*I1*I2*L/d:2} mN (nach oben). In der unteren Seite ist der Strom entgegengesetzt: Abstoßung, F₂ = 0,02 · {I1} · {I2} · {L} / {=d+w:0} = {=0.02*I1*I2*L/(d+w):2} mN (nach unten). Resultierende Kraft F = F₁ − F₂ = {F:2} mN (nach oben, zum Draht hin)."),
      },
      { // k5 N sarımlı çerçeve, telin sağında, yakın kenarda zıt yönlü: net itme
        vars: { I1: { values: [30, 40, 50] }, I2: { values: [2, 4, 5] }, N: { values: [5, 10, 20] }, L: { values: [0.2, 0.4] }, d: { values: [2, 4, 5] }, w: { values: [4, 6, 10] }, F: "0.02 * I1 * I2 * N * L * (1 / d - 1 / (d + w))", f1: "0.02 * I1 * I2 * L * (1 / d - 1 / (d + w))", f2: "0.02 * I1 * I2 * N * L / d", f3: "0.02 * I1 * I2 * N * L * (1 / d + 1 / (d + w))", f4: "0.02 * I1 * I2 * N * L * abs(1 / d - 1 / w)" },
        where: [...TF("F", ["f1", "f2", "f3", "f4"]), "w != d", "f3 < 90"],
        answer: "F", distractors: ["f1", "f2", "f3", "f4"],
        figure: (v, f) => telFig(f, { L: v.L, d: v.d, w: v.w, N: v.N, paralel: false, I1et: f.n(v.I1) + " A", I2et: f.n(v.I2) + " A", det: f.n(v.d) + " cm", wet: f.n(v.w) + " cm", Let: f.n(v.L) + " m" }),
        text: X((w) => w("Çok uzun düz bir telden I₁ = {I1} A akım yukarı doğru geçmektedir. Telin sağında, aynı düzlemde, tele paralel kenarları L = {L} m ve genişliği w = {w} cm olan {N} sarımlı dikdörtgen bir bobin bulunur; yakın kenarı telden d = {d} cm uzaktadır ve bobinden I₂ = {I2} A akım yakın kenarda aşağı yönde geçmektedir (şekil). Bobine etkiyen net manyetik kuvvetin büyüklüğü kaç mN'dir?",
          "A current I₁ = {I1} A flows upwards in a very long straight wire. To the right of the wire in the same plane lies a rectangular coil of {N} turns with sides of length L = {L} m parallel to the wire and width w = {w} cm; its near side is d = {d} cm from the wire and a current I₂ = {I2} A flows downwards in the near side (figure). What is the magnitude of the net magnetic force on the coil, in mN?",
          "In einem sehr langen geraden Draht fließt ein Strom I₁ = {I1} A nach oben. Rechts des Drahtes liegt in derselben Ebene eine rechteckige Spule mit {N} Windungen, deren zum Draht parallele Seiten die Länge L = {L} m und deren Breite w = {w} cm beträgt; ihre nahe Seite ist d = {d} cm vom Draht entfernt, und ein Strom I₂ = {I2} A fließt in der nahen Seite nach unten (Abbildung). Wie groß ist der Betrag der resultierenden Magnetkraft auf die Spule, in mN?")),
        steps: telAd("Yakın kenarda akım zıt yönlü: itme, F₁ = 0,02 · {I1} · {I2} · {N} · {L} / {d} = {=0.02*I1*I2*N*L/d:2} mN. Uzak kenarda akım paralel: çekim, F₂ = 0,02 · {I1} · {I2} · {N} · {L} / {=d+w:0} = {=0.02*I1*I2*N*L/(d+w):2} mN. Net kuvvet F = F₁ − F₂ = {F:2} mN (telden uzağa).",
          "In the near side the current is opposite: repulsion, F₁ = 0.02 · {I1} · {I2} · {N} · {L} / {d} = {=0.02*I1*I2*N*L/d:2} mN. In the far side it is parallel: attraction, F₂ = 0.02 · {I1} · {I2} · {N} · {L} / {=d+w:0} = {=0.02*I1*I2*N*L/(d+w):2} mN. Net force F = F₁ − F₂ = {F:2} mN (away from the wire).",
          "In der nahen Seite ist der Strom entgegengesetzt: Abstoßung, F₁ = 0,02 · {I1} · {I2} · {N} · {L} / {d} = {=0.02*I1*I2*N*L/d:2} mN. In der fernen Seite ist er parallel: Anziehung, F₂ = 0,02 · {I1} · {I2} · {N} · {L} / {=d+w:0} = {=0.02*I1*I2*N*L/(d+w):2} mN. Resultierende Kraft F = F₁ − F₂ = {F:2} mN (vom Draht weg)."),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
