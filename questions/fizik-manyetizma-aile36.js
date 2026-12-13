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
    const s = f.svg(340, 180), cx = 170, cy = 88, nP = 9, nS = Math.max(3, Math.min(15, Math.round(9 * o.Ns / o.Np)));
    const lp = "N_p = " + f.n(o.Np), ls = "N_s = " + f.n(o.Ns);
    if (o.tur === "halka") {
      const R1 = 50, R2 = 30;
      s.add(f.circle(cx, cy, R1, "ln thick"), f.circle(cx, cy, R2, "ln thick"));
      const sar = (a0, a1, n) => { let g = ""; for (let i = 0; i < n; i++) { const a = (a0 + (a1 - a0) * (i + 0.5) / n) * D2R; g += f.line(cx + (R2 - 6) * Math.cos(a), cy - (R2 - 6) * Math.sin(a), cx + (R1 + 6) * Math.cos(a + 0.1), cy - (R1 + 6) * Math.sin(a + 0.1), "ln"); } return g; };
      s.add(sar(135, 225, nP), sar(-45, 45, nS));
      s.add(f.line(cx - R1 - 6, cy - 22, 70, cy - 40, "thin"), f.line(cx - R1 - 6, cy + 22, 70, cy + 40, "thin"), f.line(cx + R1 + 6, cy - 22, 270, cy - 40, "thin"), f.line(cx + R1 + 6, cy + 22, 270, cy + 40, "thin"));
      s.add(f.text(70, cy - 52, "V_p = " + o.Vp, { cls: "b", halo: true }), f.text(270, cy - 52, "V_s = ?", { cls: "b", halo: true }), f.text(cx - R1 - 16, cy + 62, lp, { halo: true }), f.text(cx + R1 + 16, cy + 62, ls, { halo: true }));
    } else if (o.tur === "altust") {
      s.add(f.rect(90, 38, 160, 100, "ln thick"), f.rect(116, 62, 108, 52, "ln thick"));
      const sar = (y0, n) => { let g = ""; for (let i = 0; i < n; i++) { const x = 126 + (88 * (i + 0.5)) / n; g += f.line(x - 2, y0 - 4, x + 5, y0 + 28, "ln"); } return g; };
      s.add(sar(34, nP), sar(110, nS));
      s.add(f.line(122, 34, 60, 34, "thin"), f.line(120, 138, 60, 138, "thin"), f.line(218, 34, 280, 34, "thin"), f.line(218, 138, 280, 138, "thin"));
      s.add(f.text(52, 20, "V_p = " + o.Vp, { a: "start", cls: "b", halo: true }), f.text(288, 156, "V_s = ?", { a: "end", cls: "b", halo: true }), f.text(258, 48, lp, { a: "start", halo: true }), f.text(258, 128, ls, { a: "start", halo: true }));
    } else {
      s.add(f.rect(110, 28, 120, 120, "ln thick"), f.rect(138, 56, 64, 64, "ln thick"));
      const sar = (x0, n) => { let g = ""; for (let i = 0; i < n; i++) { const y = 36 + (104 * (i + 0.5)) / n; g += f.line(x0 - 4, y - 3, x0 + 32, y + 3, "ln"); } return g; };
      s.add(sar(106, nP), sar(206, nS));
      s.add(f.line(102, 40, 56, 40, "thin"), f.line(102, 136, 56, 136, "thin"), f.line(238, 40, 284, 40, "thin"), f.line(238, 136, 284, 136, "thin"));
      s.add(f.text(52, 88, "V_p = " + o.Vp, { a: "end", cls: "b", halo: true }), f.text(290, 88, "V_s = ?", { a: "start", cls: "b", halo: true }), f.text(60, 168, lp, { halo: true, a: "start" }), f.text(284, 168, ls, { halo: true, a: "end" }));
    }
    if (o.dekor === "fis") s.add(f.circle(28, 40, 6), f.circle(28, 136, 6), f.line(34, 40, 52, 40, "thin"), f.line(34, 136, 52, 136, "thin"));
    return s;
  };
  QB.add({
    id: "fiz11-manyetizma-trafo-gerilim-kolay", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
    aile: "aile36-manyetizma-trafo", outcome: "FİZ.11.2.13", beceri: ["FBAB8"],
    unit: "V", decimals: 1,
    answer: "Vp * Ns / Np", distractors: ["Vp * Np / Ns", "Vp * Ns / (Np + Ns)", "Vp * (Ns / Np) ^ 2", "Vp + Vp * Ns / Np"],
    steps: X((w) => [
      w("İdeal transformatörde birincil ve ikincil sargının gerilimleri sarım sayılarıyla doğru orantılıdır: V_s / V_p = N_s / N_p.",
        "In an ideal transformer the voltages of the primary and secondary windings are proportional to their numbers of turns: V_s / V_p = N_s / N_p.",
        "Beim idealen Transformator sind die Spannungen von Primär- und Sekundärwicklung proportional zu ihren Windungszahlen: V_s / V_p = N_s / N_p."),
      w("V_s = V_p · N_s / N_p = {Vp} · {Ns} / {Np} = {=Vp*Ns/Np:1}.",
        "V_s = V_p · N_s / N_p = {Vp} · {Ns} / {Np} = {=Vp*Ns/Np:1}.",
        "V_s = V_p · N_s / N_p = {Vp} · {Ns} / {Np} = {=Vp*Ns/Np:1}."),
    ]),
    scenarios: [
      { // k1 telefon şarj adaptörü, indirici, dikdörtgen çekirdek
        vars: { Vp: { values: [220] }, Np: { values: [1100, 2200] }, Ns: { values: [50, 60, 100] } },
        figure: (v, f) => trafoFig(f, { tur: "dikdortgen", Vp: f.n(v.Vp) + " V", Np: v.Np, Ns: v.Ns, dekor: "fis" }),
        text: X((w) => w("Bir cep telefonu şarj adaptöründeki ideal transformatörün birincil sargısı {Np}, ikincil sargısı {Ns} sarımlıdır (şekil). Birincil sargıya {Vp} V'luk şebeke gerilimi uygulanırsa ikincil sargıdaki gerilim kaç V olur?",
          "The ideal transformer in a mobile-phone charger has a primary winding of {Np} turns and a secondary winding of {Ns} turns (figure). If the mains voltage of {Vp} V is applied to the primary, what is the voltage across the secondary, in V?",
          "Der ideale Transformator in einem Handy-Ladegerät hat eine Primärwicklung mit {Np} und eine Sekundärwicklung mit {Ns} Windungen (Abbildung). Liegt an der Primärwicklung die Netzspannung von {Vp} V, wie groß ist dann die Spannung an der Sekundärwicklung, in V?")),
      },
      { // k2 kapı zili, toroid
        unit: "V", vars: { Vp: { values: [220] }, Np: { values: [1100, 2200] }, Ns: { values: [40, 60, 80] } },
        figure: (v, f) => trafoFig(f, { tur: "halka", Vp: f.n(v.Vp) + " V", Np: v.Np, Ns: v.Ns }),
        text: X((w) => w("Bir kapı zili düzeneğinde halka biçimli demir çekirdek üzerine sarılmış ideal bir transformatör kullanılıyor: birincil sargı {Np} sarım, ikincil sargı {Ns} sarımdır (şekil). Birincil uçlara {Vp} V uygulanırsa zile kaç V gerilim ulaşır?",
          "A door-bell circuit uses an ideal transformer wound on a ring-shaped iron core: the primary has {Np} turns and the secondary {Ns} turns (figure). If {Vp} V is applied to the primary, what voltage reaches the bell, in V?",
          "In einer Türklingelanlage wird ein idealer Transformator auf einem ringförmigen Eisenkern verwendet: Die Primärwicklung hat {Np}, die Sekundärwicklung {Ns} Windungen (Abbildung). Liegen {Vp} V an der Primärseite, welche Spannung erreicht die Klingel, in V?")),
      },
      { // k3 santral çıkışı, yükseltici (kV), üst-alt sargı
        unit: "kV", vars: { Vp: { values: [11, 22] }, Np: { values: [100, 200] }, Ns: { values: [700, 1000, 1400] } },
        figure: (v, f) => trafoFig(f, { tur: "altust", Vp: f.n(v.Vp) + " kV", Np: v.Np, Ns: v.Ns }),
        text: X((w) => w("Bir santralde jeneratör çıkışındaki {Vp} kV'luk gerilim, ideal bir yükseltici transformatörle iletim hattına verilecektir. Birincil sargı {Np}, ikincil sargı {Ns} sarımlıdır (şekil). İletim hattına uygulanan gerilim kaç kV olur?",
          "At a power station the {Vp} kV generator output is fed to the transmission line through an ideal step-up transformer. The primary has {Np} turns and the secondary {Ns} turns (figure). What voltage is applied to the transmission line, in kV?",
          "In einem Kraftwerk wird die Generatorspannung von {Vp} kV über einen idealen Aufwärtstransformator in die Übertragungsleitung eingespeist. Die Primärwicklung hat {Np}, die Sekundärwicklung {Ns} Windungen (Abbildung). Welche Spannung liegt an der Leitung, in kV?")),
      },
      { // k4 neon tabela, yükseltici (V), dikdörtgen
        unit: "V", vars: { Vp: { values: [220] }, Np: { values: [200, 400] }, Ns: { values: [4000, 5000, 6000] } },
        figure: (v, f) => trafoFig(f, { tur: "dikdortgen", Vp: f.n(v.Vp) + " V", Np: v.Np, Ns: v.Ns }),
        text: X((w) => w("Bir neon tabelanın ideal transformatörünün birincil sargısı {Np}, ikincil sargısı {Ns} sarımdır (şekil). Birincil sargı {Vp} V'luk şebekeye bağlandığında neon lambaya uygulanan gerilim kaç V olur?",
          "The ideal transformer of a neon sign has a primary of {Np} turns and a secondary of {Ns} turns (figure). With the primary connected to the {Vp} V mains, what voltage is applied to the neon lamp, in V?",
          "Der ideale Transformator einer Neonreklame hat eine Primärwicklung mit {Np} und eine Sekundärwicklung mit {Ns} Windungen (Abbildung). Ist die Primärwicklung an das {Vp}-V-Netz angeschlossen, welche Spannung liegt an der Neonröhre, in V?")),
      },
      { // k5 kaynak makinesi, indirici, üst-alt
        unit: "V", vars: { Vp: { values: [220] }, Np: { values: [440, 880] }, Ns: { values: [40, 60, 80] } },
        figure: (v, f) => trafoFig(f, { tur: "altust", Vp: f.n(v.Vp) + " V", Np: v.Np, Ns: v.Ns }),
        text: X((w) => w("Bir kaynak makinesinin ideal transformatöründe birincil sargı {Np}, ikincil sargı {Ns} sarımlıdır (şekil). Birincil sargı {Vp} V'luk şebekeye bağlıysa kaynak elektrotlarına uygulanan gerilim kaç V'tur?",
          "In the ideal transformer of a welding machine the primary has {Np} turns and the secondary {Ns} turns (figure). If the primary is connected to the {Vp} V mains, what voltage is applied to the welding electrodes, in V?",
          "Im idealen Transformator eines Schweißgeräts hat die Primärwicklung {Np} und die Sekundärwicklung {Ns} Windungen (Abbildung). Ist die Primärwicklung an das {Vp}-V-Netz angeschlossen, welche Spannung liegt an den Schweißelektroden, in V?")),
      },
    ],
  });

  // ================== KOLAY 2) fiz11-manyetizma-jenerator-emk-kolay: dönen çerçevede ε_max = N·B·A·ω ==================
  // A cm² olarak verilir (SI'ye çevirme adımı var). Hepsi sabit ω ile dönen çerçeve; sürücü düzenek (şekil) kurguya göre değişir.
  const jenFig = (f, o) => {
    const s = f.svg(340, 196), cx = 170, cy = 80;
    s.add(f.miknatis(30, cy - 17, 70, 34, {}), f.miknatis(240, cy - 17, 70, 34, {}));
    s.add(f.arrow(104, cy - 36, 236, cy - 36, "ln", 7), f.text(100, cy - 36, "B = " + o.Bet, { a: "end", cls: "b", halo: true }));
    s.add(f.rect(cx - 36, cy - 24, 72, 48, "obj", 2), f.line(cx, cy - 60, cx, cy + 62, "dash"));
    s.add(f.text(cx, cy, "N = " + f.n(o.N), { halo: true }), f.text(cx + 44, cy + 36, "A = " + o.Aet, { a: "start", cls: "mut", halo: true }));
    s.add(f.path(`M ${cx + 24} ${cy - 62} A 28 12 0 1 1 ${cx - 24} ${cy - 62}`, "acc"), f.text(cx - 40, cy - 70, "ω = " + o.wet, { a: "end", cls: "b", halo: true }));
    if (o.dekor === "krank") s.add(f.line(cx, cy + 62, cx, cy + 70, "ln thick"), f.line(cx, cy + 70, cx + 30, cy + 70, "ln thick"), f.circle(cx + 30, cy + 70, 4), f.text(cx + 40, cy + 70, FC(f, "el krankı", "hand crank", "Handkurbel"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "turbin") { s.add(f.line(cx, cy + 62, cx, cy + 84, "ln thick")); for (const a of [90, 210, 330]) s.add(f.line(cx, cy + 84, cx + 26 * Math.cos(a * D2R), cy + 84 - 26 * Math.sin(a * D2R), "ln thick")); s.add(f.text(cx + 40, cy + 92, FC(f, "rüzgâr türbini", "wind turbine", "Windturbine"), { a: "start", cls: "mut", halo: true })); }
    else if (o.dekor === "su") s.add(f.line(cx, cy + 62, cx, cy + 76, "ln thick"), f.circle(cx, cy + 90, 14), f.path(`M ${cx - 70} ${cy + 74} q 8 6 16 0 q 8 6 16 0`, "thin"), f.text(cx + 24, cy + 90, FC(f, "su çarkı", "water wheel", "Wasserrad"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "dinamo") s.add(f.line(cx, cy + 62, cx, cy + 74, "ln thick"), f.circle(cx, cy + 86, 12), f.text(cx + 20, cy + 86, FC(f, "bisiklet tekeri", "bicycle wheel", "Fahrradrad"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "kayis") s.add(f.line(cx, cy + 62, cx, cy + 70, "ln thick"), f.circle(cx, cy + 82, 8), f.line(cx - 8, cy + 82, cx - 60, cy + 82, "thin"), f.circle(cx - 68, cy + 82, 8), f.text(cx + 16, cy + 82, FC(f, "motor kayışı", "engine belt", "Motorriemen"), { a: "start", cls: "mut", halo: true }));
    return s;
  };
  QB.add({
    id: "fiz11-manyetizma-jenerator-emk-kolay", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
    aile: "aile36-manyetizma-jenerator", outcome: "FİZ.11.2.12", beceri: ["FBAB8"],
    unit: "V", decimals: 1,
    answer: "N * B * A / 10000 * w", distractors: ["N * B * A / 10000", "B * A / 10000 * w", "N * B * A * w", "N * B * A / 10000 * w / 2"],
    steps: X((w) => [
      w("Düzgün manyetik alanda sabit açısal hızla dönen N sarımlı çerçevede en büyük emk, akının değişim hızının en büyük olduğu anda oluşur: ε_max = N·B·A·ω. Alan SI'ye çevrilir: A = {A} cm² = {=A/10000:4} m².",
        "In a coil of N turns rotating at constant angular velocity in a uniform magnetic field the greatest emf occurs when the flux changes fastest: ε_max = N·B·A·ω. Convert the area to SI: A = {A} cm² = {=A/10000:4} m².",
        "In einer Spule mit N Windungen, die sich mit konstanter Winkelgeschwindigkeit in einem homogenen Magnetfeld dreht, tritt die größte EMK auf, wenn sich der Fluss am schnellsten ändert: ε_max = N·B·A·ω. Die Fläche wird in SI umgerechnet: A = {A} cm² = {=A/10000:4} m²."),
      w("ε_max = {N} · {B} · {=A/10000:4} · {w} = {=N*B*A/10000*w:1} V.",
        "ε_max = {N} · {B} · {=A/10000:4} · {w} = {=N*B*A/10000*w:1} V.",
        "ε_max = {N} · {B} · {=A/10000:4} · {w} = {=N*B*A/10000*w:1} V."),
    ]),
    scenarios: [
      { // k1 laboratuvar, el krankı
        vars: { N: { values: [50, 100] }, B: { values: [0.1, 0.2] }, A: { values: [100, 200] }, w: { values: [10, 20, 30] } },
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", dekor: "krank" }),
        text: X((w) => w("Bir laboratuvar jeneratöründe {N} sarımlı, {A} cm² alanlı dikdörtgen çerçeve, B = {B} T'lık düzgün manyetik alanda el krankıyla ω = {w} rad/s sabit açısal hızla döndürülüyor (şekil). Çerçevede oluşan en büyük emk kaç V'tur?",
          "In a laboratory generator a rectangular coil of {N} turns and area {A} cm² is turned by a hand crank at a constant angular velocity of ω = {w} rad/s in a uniform magnetic field of B = {B} T (figure). What is the greatest emf induced in the coil, in V?",
          "In einem Laborgenerator wird eine rechteckige Spule mit {N} Windungen und {A} cm² Fläche mit einer Handkurbel mit der konstanten Winkelgeschwindigkeit ω = {w} rad/s in einem homogenen Magnetfeld von B = {B} T gedreht (Abbildung). Wie groß ist die größte in der Spule induzierte EMK, in V?")),
      },
      { // k2 rüzgâr türbini
        vars: { N: { values: [200, 400] }, B: { values: [0.5, 1] }, A: { values: [500, 1000] }, w: { values: [20, 40] } },
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", dekor: "turbin" }),
        text: X((w) => w("Bir rüzgâr türbininin jeneratöründe {N} sarımlı, {A} cm² alanlı çerçeve B = {B} T'lık düzgün alanda türbin kanatlarıyla ω = {w} rad/s açısal hızla dönmektedir (şekil). Jeneratörde oluşan en büyük emk kaç V'tur?",
          "In the generator of a wind turbine a coil of {N} turns and area {A} cm² is turned by the turbine blades at an angular velocity of ω = {w} rad/s in a uniform field of B = {B} T (figure). What is the greatest emf produced in the generator, in V?",
          "Im Generator einer Windturbine wird eine Spule mit {N} Windungen und {A} cm² Fläche von den Turbinenblättern mit der Winkelgeschwindigkeit ω = {w} rad/s in einem homogenen Feld von B = {B} T gedreht (Abbildung). Wie groß ist die größte im Generator erzeugte EMK, in V?")),
      },
      { // k3 hidroelektrik, su çarkı
        vars: { N: { values: [100, 200] }, B: { values: [0.5, 1] }, A: { values: [2000, 4000] }, w: { values: [5, 10] } },
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", dekor: "su" }),
        text: X((w) => w("Küçük bir su çarkı jeneratöründe {N} sarımlı, {A} cm² alanlı çerçeve, B = {B} T'lık düzgün alanda su çarkıyla ω = {w} rad/s açısal hızla döndürülüyor (şekil). Çıkış uçlarında oluşan en büyük emk kaç V'tur?",
          "In a small water-wheel generator a coil of {N} turns and area {A} cm² is turned by the water wheel at ω = {w} rad/s in a uniform field of B = {B} T (figure). What is the greatest emf at the output terminals, in V?",
          "In einem kleinen Wasserrad-Generator wird eine Spule mit {N} Windungen und {A} cm² Fläche vom Wasserrad mit ω = {w} rad/s in einem homogenen Feld von B = {B} T gedreht (Abbildung). Wie groß ist die größte EMK an den Ausgangsklemmen, in V?")),
      },
      { // k4 bisiklet dinamosu
        vars: { N: { values: [500, 1000] }, B: { values: [0.05, 0.1] }, A: { values: [4, 8] }, w: { values: [100, 200] } },
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", dekor: "dinamo" }),
        text: X((w) => w("Bir bisiklet dinamosunda {N} sarımlı, {A} cm² alanlı küçük bir bobin, bisiklet tekerleğinin döndürdüğü milde ω = {w} rad/s açısal hızla ve B = {B} T'lık düzgün alanda dönmektedir (şekil). Dinamonun üretebileceği en büyük emk kaç V'tur?",
          "In a bicycle dynamo a small coil of {N} turns and area {A} cm² is turned at ω = {w} rad/s on a shaft driven by the bicycle wheel, in a uniform field of B = {B} T (figure). What is the greatest emf the dynamo can produce, in V?",
          "In einem Fahrraddynamo dreht sich eine kleine Spule mit {N} Windungen und {A} cm² Fläche auf einer vom Fahrradrad angetriebenen Welle mit ω = {w} rad/s in einem homogenen Feld von B = {B} T (Abbildung). Wie groß ist die größte EMK, die der Dynamo erzeugen kann, in V?")),
      },
      { // k5 araç alternatörü, kayış
        vars: { N: { values: [60, 100] }, B: { values: [0.1, 0.2] }, A: { values: [50, 100] }, w: { values: [200, 400] } },
        figure: (v, f) => jenFig(f, { N: v.N, Bet: f.n(v.B) + " T", Aet: f.n(v.A) + " cm²", wet: f.n(v.w) + " rad/s", dekor: "kayis" }),
        text: X((w) => w("Bir otomobilin alternatöründe {N} sarımlı, {A} cm² alanlı çerçeve, motor kayışının döndürdüğü milde ω = {w} rad/s açısal hızla ve B = {B} T'lık düzgün alanda dönmektedir (şekil). Alternatörde oluşan en büyük emk kaç V'tur?",
          "In a car alternator a coil of {N} turns and area {A} cm² is turned at ω = {w} rad/s on a shaft driven by the engine belt, in a uniform field of B = {B} T (figure). What is the greatest emf produced in the alternator, in V?",
          "In der Lichtmaschine eines Autos dreht sich eine Spule mit {N} Windungen und {A} cm² Fläche auf einer vom Motorriemen angetriebenen Welle mit ω = {w} rad/s in einem homogenen Feld von B = {B} T (Abbildung). Wie groß ist die größte in der Lichtmaschine erzeugte EMK, in V?")),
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
    s.add(f.text(P4[0] - 4, P4[1] - 12, "N = " + f.n(o.N), { halo: true }), f.text(318, 176, "I = " + o.Iet, { a: "end", cls: "b", halo: true }));
    s.add(f.arrow(P2[0], P2[1] - 2, P3[0] - 5, P3[1] + 4, "acc", 7));
    const mx = m12[0] + 84;
    if (o.dekor === "komutator") s.add(f.path(`M ${mx - 10} ${m12[1] + 24} a 10 10 0 0 1 20 0`, "ln thick"), f.path(`M ${mx - 10} ${m12[1] + 30} a 10 10 0 0 0 20 0`, "ln thick"), f.text(mx + 36, m12[1] + 30, FC(f, "komütatör", "commutator", "Kommutator"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "pervane") { for (const a of [90, 210, 330]) s.add(f.line(mx + 12, m12[1] + 38, mx + 12 + 20 * Math.cos(a * D2R), m12[1] + 38 - 20 * Math.sin(a * D2R), "ln thick")); s.add(f.text(mx + 40, m12[1] + 38, FC(f, "kanat", "blade", "Flügel"), { a: "start", cls: "mut", halo: true })); }
    else if (o.dekor === "dis") s.add(f.circle(mx, m12[1] + 36, 12), f.line(mx - 12, m12[1] + 36, mx + 12, m12[1] + 36, "thin"), f.line(mx, m12[1] + 24, mx, m12[1] + 48, "thin"), f.text(mx + 20, m12[1] + 36, FC(f, "dişli", "gear", "Zahnrad"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "ibre") s.add(f.path(`M ${mx - 4} ${m12[1] + 40} a 22 22 0 0 1 44 0`, "thin"), f.line(mx + 18, m12[1] + 40, mx + 28, m12[1] + 22, "ln thick"), f.text(mx + 50, m12[1] + 38, FC(f, "ibre", "pointer", "Zeiger"), { a: "start", cls: "mut", halo: true }));
    else if (o.dekor === "makara") s.add(f.circle(mx, m12[1] + 30, 10), f.line(mx + 10, m12[1] + 30, mx + 10, m12[1] + 46, "ln"), f.rect(mx + 4, m12[1] + 46, 12, 10, "obj", 1), f.text(mx + 24, m12[1] + 50, FC(f, "yük", "load", "Last"), { a: "start", cls: "mut", halo: true }));
    return s;
  };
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
      { // k1 matkap motoru
        vars: { N: { values: [100, 200] }, B: { values: [0.4, 0.5] }, I: { values: [2, 3, 4] }, a: { values: [8, 10] }, b: { values: [5, 6] } },
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "komutator" }),
        text: X((w) => w("Bir matkap motorunda {N} sarımlı dikdörtgen çerçevenin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve, B = {B} T'lık düzgün alana paralel konumdayken içinden I = {I} A akım geçmektedir. Çerçeveye etkiyen torkun büyüklüğü kaç mN·m'dir?",
          "In a drill motor a rectangular coil of {N} turns has sides a = {a} cm and b = {b} cm (figure). While the coil lies parallel to the uniform field of B = {B} T, it carries a current of I = {I} A. What is the magnitude of the torque on the coil, in mN·m?",
          "In einem Bohrmaschinenmotor hat eine rechteckige Spule mit {N} Windungen die Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt die Spule parallel zum homogenen Feld von B = {B} T, fließt durch sie ein Strom von I = {I} A. Wie groß ist der Betrag des Drehmoments auf die Spule, in mN·m?")),
      },
      { // k2 vantilatör motoru
        vars: { N: { values: [150, 300] }, B: { values: [0.2, 0.4] }, I: { values: [1, 2] }, a: { values: [6, 10] }, b: { values: [4, 5] } },
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "pervane", ters: true }),
        text: X((w) => w("Bir vantilatör motorunun {N} sarımlı çerçevesinin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve B = {B} T'lık düzgün alana paralelken I = {I} A akım taşımaktadır. Çerçeveye etkiyen torkun büyüklüğü kaç mN·m'dir?",
          "The coil of a fan motor has {N} turns and sides a = {a} cm and b = {b} cm (figure). While parallel to the uniform field of B = {B} T it carries I = {I} A. What is the magnitude of the torque on the coil, in mN·m?",
          "Die Spule eines Ventilatormotors hat {N} Windungen und die Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt sie parallel zum homogenen Feld von B = {B} T, führt sie I = {I} A. Wie groß ist der Betrag des Drehmoments auf die Spule, in mN·m?")),
      },
      { // k3 vinç motoru (dişli)
        vars: { N: { values: [200, 400] }, B: { values: [0.5, 0.8] }, I: { values: [5, 10] }, a: { values: [15, 20] }, b: { values: [8, 10] } },
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "dis" }),
        text: X((w) => w("Küçük bir vinç motorunun dişli kutusuna bağlı rotorunda {N} sarımlı çerçevenin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve, B = {B} T'lık düzgün alana paralel konumdayken I = {I} A akım taşıyor. Çerçevenin torku kaç mN·m'dir?",
          "In the rotor of a small crane motor, connected to a gearbox, a coil of {N} turns has sides a = {a} cm and b = {b} cm (figure). While the coil is parallel to the uniform field of B = {B} T it carries I = {I} A. What is the torque on the coil, in mN·m?",
          "Im Rotor eines kleinen Kranmotors, der mit einem Getriebe verbunden ist, hat eine Spule mit {N} Windungen die Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt die Spule parallel zum homogenen Feld von B = {B} T, führt sie I = {I} A. Wie groß ist das Drehmoment auf die Spule, in mN·m?")),
      },
      { // k4 ampermetre (ibreli) bobini
        vars: { N: { values: [100, 200] }, B: { values: [0.1, 0.2] }, I: { values: [1, 2, 5] }, a: { values: [3, 4] }, b: { values: [2, 3] } },
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "ibre" }),
        text: X((w) => w("İbreli bir ölçü aletinin bobininde {N} sarımlı çerçevenin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve ilk anda B = {B} T'lık düzgün alana paralel olup I = {I} A akım taşımaktadır. Çerçeveye etkiyen ilk tork kaç mN·m'dir?",
          "In the coil of a pointer-type measuring instrument a rectangular coil of {N} turns has sides a = {a} cm and b = {b} cm (figure). At first it lies parallel to the uniform field of B = {B} T and carries I = {I} A. What is the initial torque on the coil, in mN·m?",
          "In der Spule eines Zeigermessgeräts hat eine rechteckige Spule mit {N} Windungen die Seiten a = {a} cm und b = {b} cm (Abbildung). Zunächst liegt sie parallel zum homogenen Feld von B = {B} T und führt I = {I} A. Wie groß ist das anfängliche Drehmoment auf die Spule, in mN·m?")),
      },
      { // k5 asansör makarası
        vars: { N: { values: [250, 500] }, B: { values: [0.3, 0.5] }, I: { values: [4, 6] }, a: { values: [12, 20] }, b: { values: [10, 15] } },
        figure: (v, f) => motorFig(f, { N: v.N, a: v.a, b: v.b, Bet: f.n(v.B) + " T", Iet: f.n(v.I) + " A", aet: f.n(v.a) + " cm", bet: f.n(v.b) + " cm", dekor: "makara", ters: true }),
        text: X((w) => w("Bir asansör makarasını çeviren motorun rotorunda {N} sarımlı dikdörtgen çerçevenin kenarları a = {a} cm ve b = {b} cm'dir (şekil). Çerçeve B = {B} T'lık düzgün alana paralelken I = {I} A akım geçiyor. Çerçevenin makarayı döndüren torku kaç mN·m'dir?",
          "In the rotor of the motor that turns a lift pulley a rectangular coil of {N} turns has sides a = {a} cm and b = {b} cm (figure). With the coil parallel to the uniform field of B = {B} T a current of I = {I} A flows. What is the torque of the coil that turns the pulley, in mN·m?",
          "Im Rotor des Motors, der die Aufzugrolle dreht, hat eine rechteckige Spule mit {N} Windungen die Seiten a = {a} cm und b = {b} cm (Abbildung). Liegt die Spule parallel zum homogenen Feld von B = {B} T, fließt I = {I} A. Wie groß ist das Drehmoment der Spule, die die Rolle dreht, in mN·m?")),
      },
    ],
  });

  //__ZOR__
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
