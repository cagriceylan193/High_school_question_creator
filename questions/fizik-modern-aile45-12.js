// FİZİK · modern (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-modern-esik-frekans-grafik-kolay: fotoelektrik K_maks–f grafiği okuma (eşik frekansı, bağlanma enerjisi, h = eğim) ----------
  { // aile modern-esik-frekans-grafik (frekanslar 10¹⁴ Hz, enerjiler eV; h grafiğin eğiminden)
    const { X, FC } = QB.ORTAK;
    const M45_ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const M45_yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;
    // M45_graf: K_maks–f grafiği. o: {xmax, ymin, ymax, cizgi: [[f0, fSon, s (eğim, eV / 10¹⁴ Hz), et]], xt, yt, nokta: [[f, K]], uzat (W'ye kesikli uzantı)}
    const M45_graf = (f, o) => {
      const s = f.svg(340, 206), gx = 56, gy = 30, gw = 200, gh = 140, ymin = o.ymin || 0;
      const X0 = (t) => gx + (t / o.xmax) * gw, Y0 = (v) => gy + gh - ((v - ymin) / (o.ymax - ymin)) * gh;
      s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.xmax, ymin, ymax: o.ymax, xticks: o.xt, yticks: o.yt, fx: f.n, fy: f.n, xLabel: "f", yLabel: FC(f, "K_{maks} (eV)", "K_{max} (eV)", "K_{max} (eV)"), pts: [[o.cizgi[0][0], 0], [o.cizgi[0][1], o.cizgi[0][2] * (o.cizgi[0][1] - o.cizgi[0][0])]] }));
      o.cizgi.forEach(([f0, f1, sl, et], i) => {
        if (i > 0) s.add(f.line(X0(f0), Y0(0), X0(f1), Y0(sl * (f1 - f0)), "plot"));
        if (et) s.add(f.text(X0(f1) + 8, Y0(sl * (f1 - f0)), et, { a: "start", cls: "b", halo: true }));
        if (o.uzat) s.add(f.line(X0(0), Y0(-sl * f0), X0(f0), Y0(0), "dash"));
      });
      (o.nokta || []).forEach(([t, v]) => s.add(f.dot(X0(t), Y0(v), 3.5)));
      s.add(f.text(334, Y0(0) + 18, "(10¹⁴ Hz)", { a: "end", cls: "mut", size: 11 }));
      return s;
    };
    const figs = {
      1: (v, f) => M45_graf(f, { xmax: v.f1 + 2, ymax: v.K1 + 0.6, cizgi: [[v.f0, v.f1 + 1.5, 0.4]], xt: [v.f0, v.f1], yt: [v.K1], nokta: [[v.f1, v.K1]] }),
      2: (v, f) => M45_graf(f, { xmax: v.f1 + 2, ymin: -v.W - 0.5, ymax: v.K1 + 0.6, cizgi: [[v.f0, v.f1 + 1.5, 0.4]], xt: [v.f1], yt: [v.K1, -v.W], nokta: [[v.f1, v.K1], [0, -v.W]], uzat: true }),
      3: (v, f) => M45_graf(f, { xmax: v.f2 + 1.5, ymax: v.K2 + 0.5, cizgi: [[v.f0, v.f2 + 1, v.s]], xt: [v.f1, v.f2], yt: [v.K1, v.K2], nokta: [[v.f1, v.K1], [v.f2, v.K2]] }),
      4: (v, f) => M45_graf(f, { xmax: v.f + 1.5, ymax: v.KA + 0.7, cizgi: [[v.fA, v.f + 1, 0.4, "A"], [v.fB, v.f + 1, 0.4, "B"]], xt: [v.fA, v.fB, v.f], yt: [v.KA], nokta: [[v.f, v.KA]] }),
      5: (v, f) => M45_graf(f, { xmax: Math.max(v.ans, v.f1) + 1.5, ymax: Math.max(v.K1, v.Kt) + 0.5, cizgi: [[v.f0, Math.max(v.ans, v.f1) + 0.6, 0.4]], xt: [v.f0, v.f1], yt: [v.K1, v.Kt], nokta: [[v.f1, v.K1]] }),
    };
    const GRAF = X((w) => w("Grafikte frekans 10¹⁴ Hz, K<sub>maks</sub> eV birimindedir.", "In the graph the frequency is in 10¹⁴ Hz and K<sub>max</sub> in eV.", "Im Diagramm ist die Frequenz in 10¹⁴ Hz und K<sub>max</sub> in eV angegeben."));
    QB.add({
      id: "fiz12-modern-esik-frekans-grafik-kolay", subject: "fizik", topic: "modern", grade: 12, level: 1,
      aile: "modern-esik-frekans-grafik", outcome: "FİZ.12.4.2",
      celdiriciIsaret: true,
      unit: "eV", decimals: 2,
      scenarios: [
        { // k1: kapı sensörü fotoseli — eşik frekansı ve bir noktadan eğim → bağlanma enerjisi
          vars: { f0: { values: [5, 5.5, 6, 7] }, d: { values: [2, 3, 4, 5] }, f1: "f0 + d", K1: "0.4 * d", ans: "K1 / (f1 - f0) * f0",
            d1: "K1", d2: "0.4 * f1", d3: "K1 * f0 / f1", d4: "f0 / 4" },
          where: [...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), M45_yd("ans", 2)],
          answer: "ans", unit: "eV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w, l) => w("Bir otomatik kapı sensöründeki fotoselin katot metali için, gelen ışığın frekansı f ile sökülen fotoelektronların en büyük kinetik enerjisi K<sub>maks</sub> arasındaki ilişki şekildeki grafikte verilmiştir. " + GRAF[l] + " Bu metalin bağlanma enerjisi (iş fonksiyonu) kaç eV'tur?",
            "The graph shows, for the cathode metal of the photocell in an automatic door sensor, the relation between the frequency f of the incident light and the maximum kinetic energy K<sub>max</sub> of the emitted photoelectrons. " + GRAF[l] + " What is the work function of this metal, in eV?",
            "Das Diagramm zeigt für das Kathodenmetall der Fotozelle eines automatischen Türsensors den Zusammenhang zwischen der Frequenz f des einfallenden Lichts und der größten kinetischen Energie K<sub>max</sub> der herausgelösten Fotoelektronen. " + GRAF[l] + " Wie groß ist die Austrittsarbeit dieses Metalls in eV?")),
          steps: X((w) => [
            w("Doğru frekans eksenini eşik frekansında keser: f<sub>0</sub> = {f0}·10¹⁴ Hz. Eğim h'dir: h = ΔK / Δf = {K1} eV / ({f1} − {f0})·10¹⁴ Hz = {=K1/d*10:1}·10⁻¹⁵ eV·s.",
              "The line cuts the frequency axis at the threshold frequency: f<sub>0</sub> = {f0}·10¹⁴ Hz. The slope is h: h = ΔK / Δf = {K1} eV / ({f1} − {f0})·10¹⁴ Hz = {=K1/d*10:1}·10⁻¹⁵ eV·s.",
              "Die Gerade schneidet die Frequenzachse bei der Grenzfrequenz: f<sub>0</sub> = {f0}·10¹⁴ Hz. Die Steigung ist h: h = ΔK / Δf = {K1} eV / ({f1} − {f0})·10¹⁴ Hz = {=K1/d*10:1}·10⁻¹⁵ eV·s."),
            w("Eşikte K<sub>maks</sub> = 0 ⇒ W = h·f<sub>0</sub> = {=K1/d*10:1}·10⁻¹⁵ · {f0}·10¹⁴ = {ans:2} eV.",
              "At threshold K<sub>max</sub> = 0 ⇒ W = h·f<sub>0</sub> = {=K1/d*10:1}·10⁻¹⁵ · {f0}·10¹⁴ = {ans:2} eV.",
              "An der Grenze ist K<sub>max</sub> = 0 ⇒ W = h·f<sub>0</sub> = {=K1/d*10:1}·10⁻¹⁵ · {f0}·10¹⁴ = {ans:2} eV."),
          ]),
        },
        { // k2: ters — uzay aracı levhası; grafiğin geriye uzantısı −W'yi gösteriyor → eşik frekansı
          vars: { f0: { values: [9, 10, 11, 12] }, d: { values: [2, 3, 4] }, f1: "f0 + d", W: "0.4 * f0", K1: "0.4 * d", ans: "W * f1 / (K1 + W)",
            d1: "f1", d2: "W * f1 / K1", d3: "d", d4: "f1 - W" },
          where: [...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), M45_yd("ans", 1)],
          answer: "ans", unit: "·10¹⁴ Hz", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w, l) => w("Bir uzay aracının gövdesindeki metal levha, Güneş'in mor ötesi ışığıyla fotoelektron salar. Bu levha için K<sub>maks</sub>–f grafiği şekilde verilmiş; doğrunun kesikli uzantısı düşey ekseni −{W} eV'ta kesmektedir. " + GRAF[l] + " Levhanın eşik frekansı kaç ·10¹⁴ Hz'dir?",
            "A metal plate on the hull of a spacecraft emits photoelectrons in the Sun's ultraviolet light. The K<sub>max</sub>–f graph for this plate is shown; the dashed extension of the line cuts the vertical axis at −{W} eV. " + GRAF[l] + " What is the threshold frequency of the plate, in units of 10¹⁴ Hz?",
            "Eine Metallplatte an der Hülle eines Raumfahrzeugs sendet im Ultraviolettlicht der Sonne Fotoelektronen aus. Das K<sub>max</sub>-f-Diagramm dieser Platte ist abgebildet; die gestrichelte Verlängerung der Geraden schneidet die senkrechte Achse bei −{W} eV. " + GRAF[l] + " Wie groß ist die Grenzfrequenz der Platte in Einheiten von 10¹⁴ Hz?")),
          steps: X((w) => [
            w("K<sub>maks</sub> = h·f − W doğrusunun düşey eksen kesişimi −W'dir: W = {W} eV. Eğim: h = ({K1} − (−{W})) / ({f1} − 0) = {=(K1+W)/f1:2} eV / 10¹⁴ Hz.",
              "The line K<sub>max</sub> = h·f − W cuts the vertical axis at −W: W = {W} eV. Slope: h = ({K1} − (−{W})) / ({f1} − 0) = {=(K1+W)/f1:2} eV per 10¹⁴ Hz.",
              "Die Gerade K<sub>max</sub> = h·f − W schneidet die senkrechte Achse bei −W: W = {W} eV. Steigung: h = ({K1} − (−{W})) / ({f1} − 0) = {=(K1+W)/f1:2} eV pro 10¹⁴ Hz."),
            w("Eşikte K<sub>maks</sub> = 0: f<sub>0</sub> = W / h = {W} / {=(K1+W)/f1:2} = {ans:1}·10¹⁴ Hz.",
              "At threshold K<sub>max</sub> = 0: f<sub>0</sub> = W / h = {W} / {=(K1+W)/f1:2} = {ans:1}·10¹⁴ Hz.",
              "An der Grenze ist K<sub>max</sub> = 0: f<sub>0</sub> = W / h = {W} / {=(K1+W)/f1:2} = {ans:1}·10¹⁴ Hz."),
          ]),
        },
        { // k3: öğrenci deneyi — iki renk filtresiyle iki ölçüm noktası → Planck sabiti (eğim)
          vars: { f1: { values: [6, 7, 7.5] }, f2: { values: [9.5, 10, 11.5] }, f0: { values: [4.5, 5, 5.5] }, s: { values: [0.38, 0.4, 0.42, 0.44] },
            K1: "s * (f1 - f0)", K2: "s * (f2 - f0)", ans: "(K2 - K1) / (f2 - f1) * 10", d1: "K2 / f2 * 10", d2: "K1 / f1 * 10", d3: "(f2 - f1) / (K2 - K1)", d4: "K2 / (f2 - f1) * 10" },
          where: [...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 1)],
          answer: "ans", unit: "·10⁻¹⁵ eV·s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w, l) => w("Bir öğrenci, cıva lambasının önüne sırayla iki farklı renk filtresi koyarak bir fotoselin katoduna iki ayrı frekansta ışık gönderiyor ve her seferinde fotoelektronların en büyük kinetik enerjisini ölçüyor. Ölçüm noktaları ve bunlardan geçen doğru şekildeki grafikte verilmiştir. " + GRAF[l] + " Bu ölçümlere göre Planck sabiti kaç ·10⁻¹⁵ eV·s bulunur?",
            "A student puts two different colour filters in turn in front of a mercury lamp, sends light of two different frequencies onto the cathode of a photocell and each time measures the maximum kinetic energy of the photoelectrons. The measured points and the line through them are shown in the graph. " + GRAF[l] + " What value of Planck's constant do these measurements give, in units of 10⁻¹⁵ eV·s?",
            "Eine Schülerin stellt nacheinander zwei verschiedene Farbfilter vor eine Quecksilberlampe, bestrahlt die Kathode einer Fotozelle mit Licht zweier Frequenzen und misst jeweils die größte kinetische Energie der Fotoelektronen. Die Messpunkte und die Gerade durch sie zeigt das Diagramm. " + GRAF[l] + " Welchen Wert der Planck-Konstante in Einheiten von 10⁻¹⁵ eV·s liefern diese Messungen?")),
          steps: X((w) => [
            w("K<sub>maks</sub> = h·f − W doğrusunun eğimi h'dir; iki ölçüm noktası arasındaki farkları al: ΔK = {K2} − {K1} = {=K2-K1:2} eV, Δf = {f2} − {f1} = {=f2-f1:1}·10¹⁴ Hz.",
              "The slope of the line K<sub>max</sub> = h·f − W is h; take the differences between the two measured points: ΔK = {K2} − {K1} = {=K2-K1:2} eV, Δf = {f2} − {f1} = {=f2-f1:1}·10¹⁴ Hz.",
              "Die Steigung der Geraden K<sub>max</sub> = h·f − W ist h; Differenzen der beiden Messpunkte: ΔK = {K2} − {K1} = {=K2-K1:2} eV, Δf = {f2} − {f1} = {=f2-f1:1}·10¹⁴ Hz."),
            w("h = ΔK / Δf = {=K2-K1:2} / ({=f2-f1:1}·10¹⁴) = {ans:1}·10⁻¹⁵ eV·s. (Tek noktayı orijinden geçiyormuş gibi kullanmak yanlıştır; doğru orijinden geçmez.)",
              "h = ΔK / Δf = {=K2-K1:2} / ({=f2-f1:1}·10¹⁴) = {ans:1}·10⁻¹⁵ eV·s. (Using one point as if the line passed through the origin is wrong; it does not.)",
              "h = ΔK / Δf = {=K2-K1:2} / ({=f2-f1:1}·10¹⁴) = {ans:1}·10⁻¹⁵ eV·s. (Einen Punkt so zu verwenden, als ginge die Gerade durch den Ursprung, ist falsch; das tut sie nicht.)"),
          ]),
        },
        { // k4: iki metal (A, B) paralel doğrular — aynı ışıkta B'nin K_maks değeri
          vars: { fA: { values: [5, 5.5, 6] }, D: { values: [1, 1.5, 2, 2.5] }, e: { values: [1, 2, 3] }, fB: "fA + D", f: "fB + e", KA: "0.4 * (f - fA)",
            ans: "KA * (f - fB) / (f - fA)", d1: "KA", d2: "KA + 0.4 * D", d3: "0.4 * D", d4: "KA * fA / fB" },
          where: [...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), M45_yd("ans", 2)],
          answer: "ans", unit: "eV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w, l) => w("A ve B metal levhaları için K<sub>maks</sub>–f grafikleri şekilde verilmiştir; iki doğru birbirine paraleldir. Frekansı f = {f}·10¹⁴ Hz olan aynı ışık iki levhaya da düşürülüyor. " + GRAF[l] + " B levhasından sökülen fotoelektronların en büyük kinetik enerjisi kaç eV'tur?",
            "The K<sub>max</sub>–f graphs of metal plates A and B are shown; the two lines are parallel. The same light of frequency f = {f}·10¹⁴ Hz falls on both plates. " + GRAF[l] + " What is the maximum kinetic energy of the photoelectrons emitted from plate B, in eV?",
            "Das Diagramm zeigt die K<sub>max</sub>-f-Geraden der Metallplatten A und B; die beiden Geraden sind parallel. Dasselbe Licht der Frequenz f = {f}·10¹⁴ Hz fällt auf beide Platten. " + GRAF[l] + " Wie groß ist die größte kinetische Energie der aus Platte B herausgelösten Fotoelektronen in eV?")),
          steps: X((w) => [
            w("A doğrusundan eğim: h = {KA} / ({f} − {fA}) = {=KA/(f-fA):2} eV / 10¹⁴ Hz. Doğrular paralel olduğundan eğim (h) iki metal için de aynıdır; yalnız eşik frekansları farklıdır.",
              "Slope from line A: h = {KA} / ({f} − {fA}) = {=KA/(f-fA):2} eV per 10¹⁴ Hz. The lines are parallel, so the slope (h) is the same for both metals; only the threshold frequencies differ.",
              "Steigung aus Gerade A: h = {KA} / ({f} − {fA}) = {=KA/(f-fA):2} eV pro 10¹⁴ Hz. Die Geraden sind parallel, die Steigung (h) ist also für beide Metalle gleich; nur die Grenzfrequenzen unterscheiden sich."),
            w("B için: K<sub>maks</sub> = h·(f − f<sub>0B</sub>) = {=KA/(f-fA):2} · ({f} − {fB}) = {ans:2} eV.",
              "For B: K<sub>max</sub> = h·(f − f<sub>0B</sub>) = {=KA/(f-fA):2} · ({f} − {fB}) = {ans:2} eV.",
              "Für B: K<sub>max</sub> = h·(f − f<sub>0B</sub>) = {=KA/(f-fA):2} · ({f} − {fB}) = {ans:2} eV."),
          ]),
        },
        { // k5: ters — istenen K_maks için gereken ışık frekansı
          vars: { f0: { values: [4.5, 5, 5.5, 6] }, d: { values: [2, 3, 4] }, Kt: { values: [0.6, 1, 1.4, 2] }, f1: "f0 + d", K1: "0.4 * d",
            ans: "f0 + Kt * (f1 - f0) / K1", d1: "Kt / 0.4", d2: "f0 + 0.4 * Kt", d3: "f1 * Kt / K1", d4: "f1 + Kt / 0.4" },
          where: ["Kt != K1", ...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), M45_yd("ans", 1)],
          answer: "ans", unit: "·10¹⁴ Hz", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w, l) => w("Bir fotokatot için K<sub>maks</sub>–f grafiği şekilde verilmiştir. Katottan sökülen fotoelektronların en büyük kinetik enerjisinin K<sub>maks</sub> = {Kt} eV olması isteniyor. " + GRAF[l] + " Katoda düşürülecek ışığın frekansı kaç ·10¹⁴ Hz olmalıdır?",
            "The K<sub>max</sub>–f graph of a photocathode is shown. The maximum kinetic energy of the photoelectrons emitted from the cathode is to be K<sub>max</sub> = {Kt} eV. " + GRAF[l] + " What must the frequency of the light falling on the cathode be, in units of 10¹⁴ Hz?",
            "Das Diagramm zeigt die K<sub>max</sub>-f-Gerade einer Fotokathode. Die größte kinetische Energie der herausgelösten Fotoelektronen soll K<sub>max</sub> = {Kt} eV betragen. " + GRAF[l] + " Welche Frequenz in Einheiten von 10¹⁴ Hz muss das auf die Kathode fallende Licht haben?")),
          steps: X((w) => [
            w("Grafikten eşik frekansı f<sub>0</sub> = {f0}·10¹⁴ Hz ve eğim h = {K1} / ({f1} − {f0}) = {=K1/d:2} eV / 10¹⁴ Hz.",
              "From the graph the threshold frequency is f<sub>0</sub> = {f0}·10¹⁴ Hz and the slope h = {K1} / ({f1} − {f0}) = {=K1/d:2} eV per 10¹⁴ Hz.",
              "Aus dem Diagramm: Grenzfrequenz f<sub>0</sub> = {f0}·10¹⁴ Hz, Steigung h = {K1} / ({f1} − {f0}) = {=K1/d:2} eV pro 10¹⁴ Hz."),
            w("K<sub>maks</sub> = h·(f − f<sub>0</sub>) ⇒ f = f<sub>0</sub> + K<sub>maks</sub> / h = {f0} + {Kt} / {=K1/d:2} = {ans:1}·10¹⁴ Hz.",
              "K<sub>max</sub> = h·(f − f<sub>0</sub>) ⇒ f = f<sub>0</sub> + K<sub>max</sub> / h = {f0} + {Kt} / {=K1/d:2} = {ans:1}·10¹⁴ Hz.",
              "K<sub>max</sub> = h·(f − f<sub>0</sub>) ⇒ f = f<sub>0</sub> + K<sub>max</sub> / h = {f0} + {Kt} / {=K1/d:2} = {ans:1}·10¹⁴ Hz."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-modern-fotoelektron-elektrik-alan-zor: foton enerjisi → K_maks = E_foton − W → fotoelektronun düzgün elektrik alandaki hareketi ----------
  { // aile modern-fotoelektron-alan (h·c = 1240 eV·nm, e = 1,6·10⁻¹⁹ C, m_e = 9,1·10⁻³¹ kg; metinde verilir)
    const { X, FC } = QB.ORTAK;
    const M45_ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const M45_yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;
    // M45_levha: iki paralel levha (sol: ışık alan metal), dalgalı ışık oku, alan okları, fotoelektron ve isteğe bağlı ızgara/ölçü.
    //   o: {xk, xa, y1, y2, isK, isA (levha işaretleri), alan (+1 sağa, −1 sola), alanEt, isikEt, metalEt, eOk (elektron oku px), eEt, izgara, dEt, dimS (s ölçüsü px), sEt}
    const M45_levha = (f, o) => {
      const xk = o.xk || 92, xa = o.xa || 258, y1 = o.y1 || 40, y2 = o.y2 || 170, ym = (y1 + y2) / 2;
      let g = f.rect(xk - 8, y1, 8, y2 - y1, "obj") + (o.izgara ? f.line(xa, y1, xa, y2, "dash") + f.line(xa - 3, y1, xa + 3, y1) + f.line(xa - 3, y2, xa + 3, y2) : f.rect(xa, y1, 8, y2 - y1, "obj"));
      if (o.isK) g += f.text(xk - 4, y1 - 12, o.isK, { cls: "b" });
      if (o.isA) g += f.text(xa + 4, y1 - 12, o.isA, { cls: "b" });
      // ışık: sol üstten levhaya dalgalı ok
      const sx = xk - 70, sy = y1 + 6, ex = xk - 10, ey = ym - 6, L = Math.hypot(ex - sx, ey - sy), ux = (ex - sx) / L, uy = (ey - sy) / L;
      let d = `M ${sx} ${sy}`;
      for (let t = 6; t <= L - 12; t += 6) { const q = (t / 6) % 2 ? 3 : -3; d += ` L ${(sx + ux * t - uy * q).toFixed(1)} ${(sy + uy * t + ux * q).toFixed(1)}`; }
      g += f.path(d, "acc") + f.arrow(sx + ux * (L - 12), sy + uy * (L - 12), ex, ey, "acc", 7);
      if (o.isikEt) g += f.text(sx - 4, 14, o.isikEt, { a: "start", halo: true, size: 12 });
      if (o.metalEt) g += f.text(xk - 14, y2 - 8, o.metalEt, { a: "end", halo: true, size: 12 });
      if (o.alan) for (const yy of [y1 + 14, y2 - 14]) g += o.alan > 0 ? f.arrow(xk + 40, yy, xa - 14, yy, "ln", 7) : f.arrow(xa - 14, yy, xk + 40, yy, "ln", 7);
      if (o.alanEt) g += f.text((xk + xa) / 2 + 14, y1 + 28, o.alanEt, { halo: true, size: 12 });
      g += f.circle(xk + 12, ym, 5, "obj") + f.text(xk + 12, ym, "−", { size: 9 });
      if (o.eOk) g += f.arrow(xk + 19, ym, xk + 19 + o.eOk, ym, "acc", 8);
      if (o.eEt) g += f.text(xk + 19 + (o.eOk || 30) / 2, ym + 16, o.eEt, { halo: true, size: 12 });
      if (o.dimS) g += f.line(xk + 12 + o.dimS, ym - 10, xk + 12 + o.dimS, ym + 10, "dash") + f.dimH(xk, xk + 12 + o.dimS, ym + 26, "", true, true) + f.text(xk + 6, ym + 42, o.sEt, { a: "start", halo: true, size: 12 });
      if (o.dEt) g += f.dimH(xk, xa, y2 + 22, o.dEt, true, true);
      return g;
    };
    const figs = {
      1: (v, f) => { // geciktirici alan: elektron s kadar ilerleyip durur
        const s = f.svg(340, 214);
        s.add(M45_levha(f, { isK: "+", isA: "−", alan: 1, isikEt: "λ = " + f.n(v.lam) + " nm", metalEt: "W = " + f.n(v.W) + " eV", eOk: 34, eEt: "s = ?", dEt: "d = " + f.n(v.d) + " cm" }),
          f.text(334, 16, "U = " + f.n(v.U) + " V", { a: "end", halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // hızlandırıcı gerilim: katot → anot, anoda varış hızı
        const s = f.svg(340, 214);
        s.add(M45_levha(f, { isK: "−", isA: "+", alan: -1, isikEt: "λ = " + f.n(v.lam) + " nm", metalEt: "W = " + f.n(v.W) + " eV", eOk: 40 }),
          f.arrow(212, 131, 250, 131, "acc", 8), f.text(231, 117, "v = ?", { halo: true, size: 12 }),
          f.text(175, 202, "U = " + f.n(v.U) + " V", { halo: true, size: 12 }), f.text(76, 202, FC(f, "katot", "cathode", "Kathode"), { cls: "mut", size: 11 }), f.text(262, 202, FC(f, "anot", "anode", "Anode"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // uzay aracı levhası + ızgara; elektronlar ızgaraya ulaşmasın
        const s = f.svg(340, 214);
        s.add(M45_levha(f, { izgara: true, alan: 1, alanEt: "E = ?", isikEt: "f = " + f.n(v.fr) + "·10¹⁵ Hz", metalEt: "W = " + f.n(v.W) + " eV", eOk: 30, dEt: "d = " + f.n(v.d) + " cm" }),
          f.text(266, 56, FC(f, "ızgara", "grid", "Gitter"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // ters: ölçülen durma mesafesinden ışığın dalga boyu
        const s = f.svg(340, 214);
        s.add(M45_levha(f, { isK: "+", isA: "−", alan: 1, alanEt: "E = " + f.n(v.E) + " V/m", isikEt: "λ = ?", metalEt: "W = " + f.n(v.W) + " eV", eOk: 24, dimS: 24 + 8 * v.s, sEt: "s = " + f.n(v.s) + " mm" }));
        return s;
      },
      5: (v, f) => { // geciktirici alanda durma süresi
        const s = f.svg(340, 214);
        s.add(M45_levha(f, { isK: "+", isA: "−", alan: 1, alanEt: "E = " + f.n(v.E) + " V/m", isikEt: "λ = " + f.n(v.lam) + " nm", metalEt: "W = " + f.n(v.W) + " eV", eOk: 40, eEt: "t = ?" }));
        return s;
      },
    };
    const SAB = X((w) => w("(h·c = 1240 eV·nm; e = 1,6·10⁻¹⁹ C; m<sub>e</sub> = 9,1·10⁻³¹ kg)", "(h·c = 1240 eV·nm; e = 1.6·10⁻¹⁹ C; m<sub>e</sub> = 9.1·10⁻³¹ kg)", "(h·c = 1240 eV·nm; e = 1,6·10⁻¹⁹ C; m<sub>e</sub> = 9,1·10⁻³¹ kg)"));
    QB.add({
      id: "fiz12-modern-fotoelektron-elektrik-alan-zor", subject: "fizik", topic: "modern", grade: 12, level: 3,
      aile: "modern-fotoelektron-alan", outcome: "FİZ.12.4.2",
      celdiriciIsaret: true,
      unit: "mm", decimals: 2,
      scenarios: [
        { // k1: geciktirici alanda en hızlı fotoelektronun gidebildiği uzaklık
          vars: { lam: { values: [400, 420, 450, 470] }, W: { values: [1.9, 2.1, 2.3] }, U: { values: [4, 6, 8] }, d: { values: [2, 3, 4] },
            Ef: "1240 / lam", K: "Ef - W", ans: "10 * K * d / U", d1: "10 * Ef * d / U", d2: "10 * W * d / U", d3: "5 * K * d / U", d4: "1000 * K / U" },
          where: ["K >= 0.3", "ans < 10 * d", ...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), M45_yd("ans", 2)],
          answer: "ans", unit: "mm", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w, l) => w("Bağlanma enerjisi W = {W} eV olan bir metal levha ile ona paralel ikinci bir levha arasındaki uzaklık d = {d} cm'dir. Levhalar arasına U = {U} V gerilim uygulanmış, metal levha pozitif kutba bağlanmıştır; levhalar arasındaki elektrik alanı düzgündür. Metal levhaya dalga boyu λ = {lam} nm olan mavi-mor ışık düşürülüyor. Levhadan dik doğrultuda sökülen en hızlı fotoelektron, metal levhadan en çok kaç mm uzaklaşabilir? " + SAB[l],
            "A metal plate with work function W = {W} eV and a second, parallel plate are d = {d} cm apart. A voltage U = {U} V is applied between them with the metal plate connected to the positive terminal; the electric field between the plates is uniform. Blue-violet light of wavelength λ = {lam} nm falls on the metal plate. How far, at most, in mm, can the fastest photoelectron, emitted perpendicular to the plate, move away from the metal plate? " + SAB[l],
            "Eine Metallplatte mit der Austrittsarbeit W = {W} eV und eine zweite, parallele Platte haben den Abstand d = {d} cm. Zwischen ihnen liegt die Spannung U = {U} V, die Metallplatte am Pluspol; das elektrische Feld zwischen den Platten ist homogen. Blauviolettes Licht der Wellenlänge λ = {lam} nm fällt auf die Metallplatte. Wie weit in mm kann sich das schnellste, senkrecht zur Platte herausgelöste Fotoelektron höchstens von der Metallplatte entfernen? " + SAB[l])),
          steps: X((w) => [
            w("1. adım — fotonun enerjisi ve K<sub>maks</sub>: E<sub>foton</sub> = h·c / λ = 1240 / {lam} ≈ {Ef:3} eV; K<sub>maks</sub> = E<sub>foton</sub> − W = {Ef:3} − {W} ≈ {K:3} eV.",
              "Step 1 — photon energy and K<sub>max</sub>: E<sub>photon</sub> = h·c / λ = 1240 / {lam} ≈ {Ef:3} eV; K<sub>max</sub> = E<sub>photon</sub> − W = {Ef:3} − {W} ≈ {K:3} eV.",
              "Schritt 1 — Photonenenergie und K<sub>max</sub>: E<sub>Photon</sub> = h·c / λ = 1240 / {lam} ≈ {Ef:3} eV; K<sub>max</sub> = E<sub>Photon</sub> − W = {Ef:3} − {W} ≈ {K:3} eV."),
            w("2. adım — alan: E = U / d = {U} / {=d/100:2} = {=U*100/d:1} V/m. Metal levha pozitif olduğundan alan, elektronu metal levhaya geri çeker (geciktirici).",
              "Step 2 — field: E = U / d = {U} / {=d/100:2} = {=U*100/d:1} V/m. The metal plate is positive, so the field pulls the electron back towards it (retarding).",
              "Schritt 2 — Feld: E = U / d = {U} / {=d/100:2} = {=U*100/d:1} V/m. Die Metallplatte ist positiv, das Feld zieht das Elektron also zu ihr zurück (bremsend)."),
            w("3. adım — iş–enerji: e·E·s = K<sub>maks</sub> ⇒ s = K<sub>maks</sub>(eV) / E = {K:3} / {=U*100/d:1} ≈ {=ans/1000:5} m ≈ {ans:2} mm.",
              "Step 3 — work–energy: e·E·s = K<sub>max</sub> ⇒ s = K<sub>max</sub>(eV) / E = {K:3} / {=U*100/d:1} ≈ {=ans/1000:5} m ≈ {ans:2} mm.",
              "Schritt 3 — Arbeit und Energie: e·E·s = K<sub>max</sub> ⇒ s = K<sub>max</sub>(eV) / E = {K:3} / {=U*100/d:1} ≈ {=ans/1000:5} m ≈ {ans:2} mm."),
          ]),
        },
        { // k2: hızlandırıcı gerilim — fotoelektronun anoda varış hızı
          vars: { lam: { values: [250, 280, 310] }, W: { values: [2.3, 3] }, U: { values: [2, 5, 10] },
            Ef: "1240 / lam", K: "Ef - W", Ka: "K + U", ans: "sqrt(2 * Ka * 1.6e-19 / 9.1e-31) / 1e6",
            d1: "sqrt(2 * K * 1.6e-19 / 9.1e-31) / 1e6", d2: "sqrt(2 * (Ef + U) * 1.6e-19 / 9.1e-31) / 1e6", d3: "sqrt(2 * U * 1.6e-19 / 9.1e-31) / 1e6", d4: "sqrt(Ka * 1.6e-19 / 9.1e-31) / 1e6" },
          where: [...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), M45_yd("ans", 2)],
          answer: "ans", unit: "·10⁶ m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w, l) => w("Bir vakum fotoselinde bağlanma enerjisi W = {W} eV olan katoda, bir mor ötesi LED'den dalga boyu λ = {lam} nm olan ışık düşürülüyor. Anot, katoda göre U = {U} V daha yüksek potansiyeldedir (elektronları hızlandırır). Katottan sökülen en hızlı fotoelektron anoda kaç ·10⁶ m/s süratle ulaşır? " + SAB[l],
            "In a vacuum photocell, light of wavelength λ = {lam} nm from an ultraviolet LED falls on a cathode with work function W = {W} eV. The anode is at a potential U = {U} V higher than the cathode (it accelerates the electrons). With what speed, in units of 10⁶ m/s, does the fastest photoelectron from the cathode reach the anode? " + SAB[l],
            "In einer Vakuum-Fotozelle fällt Licht der Wellenlänge λ = {lam} nm einer Ultraviolett-LED auf eine Kathode mit der Austrittsarbeit W = {W} eV. Die Anode liegt um U = {U} V höher als die Kathode (sie beschleunigt die Elektronen). Mit welcher Geschwindigkeit in Einheiten von 10⁶ m/s erreicht das schnellste Fotoelektron die Anode? " + SAB[l])),
          steps: X((w) => [
            w("1. adım — E<sub>foton</sub> = 1240 / {lam} ≈ {Ef:3} eV; katottan çıkışta K<sub>maks</sub> = {Ef:3} − {W} ≈ {K:3} eV.",
              "Step 1 — E<sub>photon</sub> = 1240 / {lam} ≈ {Ef:3} eV; on leaving the cathode K<sub>max</sub> = {Ef:3} − {W} ≈ {K:3} eV.",
              "Schritt 1 — E<sub>Photon</sub> = 1240 / {lam} ≈ {Ef:3} eV; beim Austritt K<sub>max</sub> = {Ef:3} − {W} ≈ {K:3} eV."),
            w("2. adım — alan elektron üzerinde e·U kadar iş yapar: K<sub>anot</sub> = K<sub>maks</sub> + e·U = {K:3} + {U} = {Ka:3} eV = {=Ka*1.6:3}·10⁻¹⁹ J.",
              "Step 2 — the field does work e·U on the electron: K<sub>anode</sub> = K<sub>max</sub> + e·U = {K:3} + {U} = {Ka:3} eV = {=Ka*1.6:3}·10⁻¹⁹ J.",
              "Schritt 2 — das Feld verrichtet am Elektron die Arbeit e·U: K<sub>Anode</sub> = K<sub>max</sub> + e·U = {K:3} + {U} = {Ka:3} eV = {=Ka*1.6:3}·10⁻¹⁹ J."),
            w("3. adım — v = √(2K / m<sub>e</sub>) = √(2 · {=Ka*1.6:3}·10⁻¹⁹ / 9,1·10⁻³¹) ≈ {ans:2}·10⁶ m/s.",
              "Step 3 — v = √(2K / m<sub>e</sub>) = √(2 · {=Ka*1.6:3}·10⁻¹⁹ / 9.1·10⁻³¹) ≈ {ans:2}·10⁶ m/s.",
              "Schritt 3 — v = √(2K / m<sub>e</sub>) = √(2 · {=Ka*1.6:3}·10⁻¹⁹ / 9,1·10⁻³¹) ≈ {ans:2}·10⁶ m/s."),
          ]),
        },
        { // k3: uzay aracı levhası — fotoelektronlar ızgaraya ulaşmasın diye gereken en küçük alan (frekans verilir)
          vars: { fr: { values: [1.2, 1.4, 1.5] }, W: { values: [4.1, 4.3, 4.5] }, d: { values: [1, 1.5, 2] },
            Ef: "4.14 * fr", K: "Ef - W", ans: "100 * K / d", d1: "100 * Ef / d", d2: "100 * W / d", d3: "50 * K / d", d4: "200 * K / d" },
          where: ["K >= 0.4", ...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 0), M45_yd("ans", 0)],
          answer: "ans", unit: "V/m", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir uzay aracının bağlanma enerjisi W = {W} eV olan metal gövde levhasına Güneş'ten frekansı f = {fr}·10¹⁵ Hz olan mor ötesi ışık düşüyor. Levhanın d = {d} cm önünde, levhaya paralel ince bir ölçüm ızgarası vardır. Levha ile ızgara arasına, sökülen fotoelektronları levhaya geri döndüren düzgün bir elektrik alan uygulanacaktır. Hiçbir fotoelektronun ızgaraya ulaşmaması için alanın büyüklüğü en az kaç V/m olmalıdır? (h = 4,14·10⁻¹⁵ eV·s)",
            "Ultraviolet light of frequency f = {fr}·10¹⁵ Hz from the Sun falls on a metal hull plate of a spacecraft with work function W = {W} eV. A thin measuring grid stands d = {d} cm in front of the plate, parallel to it. A uniform electric field that turns the emitted photoelectrons back to the plate is to be applied between plate and grid. What minimum magnitude, in V/m, must the field have so that no photoelectron reaches the grid? (h = 4.14·10⁻¹⁵ eV·s)",
            "Ultraviolettes Sonnenlicht der Frequenz f = {fr}·10¹⁵ Hz fällt auf eine Metallplatte der Hülle eines Raumfahrzeugs mit der Austrittsarbeit W = {W} eV. Im Abstand d = {d} cm vor der Platte steht parallel ein dünnes Messgitter. Zwischen Platte und Gitter soll ein homogenes elektrisches Feld angelegt werden, das die Fotoelektronen zur Platte zurücklenkt. Welchen Betrag in V/m muss das Feld mindestens haben, damit kein Fotoelektron das Gitter erreicht? (h = 4,14·10⁻¹⁵ eV·s)")),
          steps: X((w) => [
            w("1. adım — E<sub>foton</sub> = h·f = 4,14·10⁻¹⁵ · {fr}·10¹⁵ ≈ {Ef:3} eV; K<sub>maks</sub> = {Ef:3} − {W} ≈ {K:3} eV.",
              "Step 1 — E<sub>photon</sub> = h·f = 4.14·10⁻¹⁵ · {fr}·10¹⁵ ≈ {Ef:3} eV; K<sub>max</sub> = {Ef:3} − {W} ≈ {K:3} eV.",
              "Schritt 1 — E<sub>Photon</sub> = h·f = 4,14·10⁻¹⁵ · {fr}·10¹⁵ ≈ {Ef:3} eV; K<sub>max</sub> = {Ef:3} − {W} ≈ {K:3} eV."),
            w("2. adım — en hızlı elektron tam ızgarada durmalı: e·E·d = K<sub>maks</sub> ⇒ E = K<sub>maks</sub>(eV) / d = {K:3} / {=d/100:3} ≈ {ans:0} V/m.",
              "Step 2 — the fastest electron must stop exactly at the grid: e·E·d = K<sub>max</sub> ⇒ E = K<sub>max</sub>(eV) / d = {K:3} / {=d/100:3} ≈ {ans:0} V/m.",
              "Schritt 2 — das schnellste Elektron muss genau am Gitter anhalten: e·E·d = K<sub>max</sub> ⇒ E = K<sub>max</sub>(eV) / d = {K:3} / {=d/100:3} ≈ {ans:0} V/m."),
          ]),
        },
        { // k4: ters — ölçülen durma mesafesinden ışığın dalga boyu
          vars: { E: { values: [100, 200, 250] }, s: { values: [2, 4, 5, 6] }, W: { values: [1.9, 2.1, 2.3] },
            K: "E * s / 1000", Ef: "K + W", ans: "1240 / Ef", d1: "1240 / K", d2: "1240 / W", d3: "1240 / (W - K)", d4: "1240 / (W + K / 2)" },
          where: ["K >= 0.2", "K <= W - 0.4", "ans >= 380", ...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 0), M45_yd("ans", 0)],
          answer: "ans", unit: "nm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bağlanma enerjisi W = {W} eV olan bir metal levha, büyüklüğü E = {E} V/m olan düzgün bir elektrik alanın içindedir; alan, levhadan sökülen elektronları levhaya geri çekecek yöndedir. Levhaya rengi bilinmeyen bir lazerin ışığı düşürülüyor ve levhaya dik çıkan en hızlı fotoelektronların levhadan en çok s = {s} mm uzaklaşabildiği ölçülüyor. Lazer ışığının dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)",
            "A metal plate with work function W = {W} eV is in a uniform electric field of magnitude E = {E} V/m, directed so that it pulls electrons emitted from the plate back to it. Light from a laser of unknown colour falls on the plate, and the fastest photoelectrons leaving perpendicular to the plate are measured to get at most s = {s} mm away from it. What is the wavelength of the laser light, in nm? (h·c = 1240 eV·nm)",
            "Eine Metallplatte mit der Austrittsarbeit W = {W} eV befindet sich in einem homogenen elektrischen Feld vom Betrag E = {E} V/m, das herausgelöste Elektronen zur Platte zurückzieht. Licht eines Lasers unbekannter Farbe fällt auf die Platte; die schnellsten, senkrecht austretenden Fotoelektronen entfernen sich höchstens s = {s} mm von ihr. Welche Wellenlänge in nm hat das Laserlicht? (h·c = 1240 eV·nm)")),
          steps: X((w) => [
            w("1. adım — alanın yaptığı iş K<sub>maks</sub>'ı sıfırlar: K<sub>maks</sub> = e·E·s ⇒ K<sub>maks</sub>(eV) = E·s = {E} · {=s/1000:3} = {K:3} eV.",
              "Step 1 — the work done by the field removes K<sub>max</sub>: K<sub>max</sub> = e·E·s ⇒ K<sub>max</sub>(eV) = E·s = {E} · {=s/1000:3} = {K:3} eV.",
              "Schritt 1 — die Arbeit des Feldes zehrt K<sub>max</sub> auf: K<sub>max</sub> = e·E·s ⇒ K<sub>max</sub>(eV) = E·s = {E} · {=s/1000:3} = {K:3} eV."),
            w("2. adım — E<sub>foton</sub> = K<sub>maks</sub> + W = {K:3} + {W} = {Ef:3} eV; λ = h·c / E<sub>foton</sub> = 1240 / {Ef:3} ≈ {ans:0} nm.",
              "Step 2 — E<sub>photon</sub> = K<sub>max</sub> + W = {K:3} + {W} = {Ef:3} eV; λ = h·c / E<sub>photon</sub> = 1240 / {Ef:3} ≈ {ans:0} nm.",
              "Schritt 2 — E<sub>Photon</sub> = K<sub>max</sub> + W = {K:3} + {W} = {Ef:3} eV; λ = h·c / E<sub>Photon</sub> = 1240 / {Ef:3} ≈ {ans:0} nm."),
          ]),
        },
        { // k5: geciktirici alanda en hızlı fotoelektronun durma süresi
          vars: { lam: { values: [200, 220, 240] }, W: { values: [4.2, 4.3] }, E: { values: [500, 1000, 2000] },
            Ef: "1240 / lam", K: "Ef - W", v: "sqrt(2 * K * 1.6e-19 / 9.1e-31)", a: "1.6e-19 * E / 9.1e-31", ans: "v / a * 1e9",
            d1: "sqrt(2 * Ef * 1.6e-19 / 9.1e-31) / a * 1e9", d2: "2 * ans", d3: "sqrt(K * 1.6e-19 / 9.1e-31) / a * 1e9", d4: "sqrt(2 * W * 1.6e-19 / 9.1e-31) / a * 1e9" },
          where: [...M45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), M45_yd("ans", 2)],
          answer: "ans", unit: "ns", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w, l) => w("Bağlanma enerjisi W = {W} eV olan bir çinko levhaya, bir mor ötesi lambadan dalga boyu λ = {lam} nm olan ışık düşürülüyor. Levhanın önünde, sökülen elektronları levhaya geri çeken, büyüklüğü E = {E} V/m olan düzgün bir elektrik alan vardır. Levhaya dik çıkan en hızlı fotoelektron, levhadan ayrıldıktan kaç ns sonra anlık olarak durur? " + SAB[l],
            "Light of wavelength λ = {lam} nm from an ultraviolet lamp falls on a zinc plate with work function W = {W} eV. In front of the plate there is a uniform electric field of magnitude E = {E} V/m that pulls emitted electrons back to the plate. How many ns after leaving the plate does the fastest photoelectron, emitted perpendicular to the plate, come momentarily to rest? " + SAB[l],
            "Licht der Wellenlänge λ = {lam} nm einer Ultraviolettlampe fällt auf eine Zinkplatte mit der Austrittsarbeit W = {W} eV. Vor der Platte herrscht ein homogenes elektrisches Feld vom Betrag E = {E} V/m, das herausgelöste Elektronen zur Platte zurückzieht. Wie viele ns nach dem Verlassen der Platte kommt das schnellste, senkrecht austretende Fotoelektron kurz zur Ruhe? " + SAB[l])),
          steps: X((w) => [
            w("1. adım — E<sub>foton</sub> = 1240 / {lam} = {Ef:3} eV; K<sub>maks</sub> = {Ef:3} − {W} = {K:3} eV = {=K*1.6:3}·10⁻¹⁹ J.",
              "Step 1 — E<sub>photon</sub> = 1240 / {lam} = {Ef:3} eV; K<sub>max</sub> = {Ef:3} − {W} = {K:3} eV = {=K*1.6:3}·10⁻¹⁹ J.",
              "Schritt 1 — E<sub>Photon</sub> = 1240 / {lam} = {Ef:3} eV; K<sub>max</sub> = {Ef:3} − {W} = {K:3} eV = {=K*1.6:3}·10⁻¹⁹ J."),
            w("2. adım — ilk hız: v<sub>0</sub> = √(2K / m<sub>e</sub>) ≈ {=v/1e6:3}·10⁶ m/s; alandaki yavaşlama: a = e·E / m<sub>e</sub> = 1,6·10⁻¹⁹ · {E} / 9,1·10⁻³¹ ≈ {=a/1e14:3}·10¹⁴ m/s².",
              "Step 2 — initial speed: v<sub>0</sub> = √(2K / m<sub>e</sub>) ≈ {=v/1e6:3}·10⁶ m/s; deceleration in the field: a = e·E / m<sub>e</sub> = 1.6·10⁻¹⁹ · {E} / 9.1·10⁻³¹ ≈ {=a/1e14:3}·10¹⁴ m/s².",
              "Schritt 2 — Anfangsgeschwindigkeit: v<sub>0</sub> = √(2K / m<sub>e</sub>) ≈ {=v/1e6:3}·10⁶ m/s; Verzögerung im Feld: a = e·E / m<sub>e</sub> = 1,6·10⁻¹⁹ · {E} / 9,1·10⁻³¹ ≈ {=a/1e14:3}·10¹⁴ m/s²."),
            w("3. adım — düzgün yavaşlayan hareket: t = v<sub>0</sub> / a ≈ {ans:2}·10⁻⁹ s = {ans:2} ns (dönüş süresi bu kadar daha sürer).",
              "Step 3 — uniformly decelerated motion: t = v<sub>0</sub> / a ≈ {ans:2}·10⁻⁹ s = {ans:2} ns (the way back takes as long again).",
              "Schritt 3 — gleichmäßig verzögerte Bewegung: t = v<sub>0</sub> / a ≈ {ans:2}·10⁻⁹ s = {ans:2} ns (der Rückweg dauert noch einmal so lange)."),
          ]),
        },
      ],
    });
  }

})();
