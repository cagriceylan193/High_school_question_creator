// FİZİK · bhh (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-bhh-u-tup-sivi-acik: U borusunda salınan sıvı sütunu (T = 2π√(L / 2g)), beş farklı düzenek ----------
  { // aile bhh-u-tup-sivi (g = 10 m/s², π² ≈ 10 ⇒ T = √(2L))
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // B46_U: düşey kollu U borusu. x1, x2 kol eksenleri; t iç genişlik; yt kol ağzı; yc alt yarım çemberin merkezi; yL, yR sıvı yüzeyleri
    const B46_U = (f, o) => {
      const a = o.x1 - o.t / 2, b = o.x1 + o.t / 2, c = o.x2 - o.t / 2, d = o.x2 + o.t / 2, Ro = (d - a) / 2, Ri = (c - b) / 2, F = (x) => x.toFixed(1);
      return f.path(`M ${F(a)} ${F(o.yL)} L ${F(a)} ${F(o.yc)} A ${F(Ro)} ${F(Ro)} 0 0 0 ${F(d)} ${F(o.yc)} L ${F(d)} ${F(o.yR)} L ${F(c)} ${F(o.yR)} L ${F(c)} ${F(o.yc)} A ${F(Ri)} ${F(Ri)} 0 0 1 ${F(b)} ${F(o.yc)} L ${F(b)} ${F(o.yL)} Z`, o.cls || "liq") +
        f.path(`M ${F(a)} ${F(o.yt)} L ${F(a)} ${F(o.yc)} A ${F(Ro)} ${F(Ro)} 0 0 0 ${F(d)} ${F(o.yc)} L ${F(d)} ${F(o.yt)}`, "ln") +
        f.path(`M ${F(b)} ${F(o.yt)} L ${F(b)} ${F(o.yc)} A ${F(Ri)} ${F(Ri)} 0 0 0 ${F(c)} ${F(o.yc)} L ${F(c)} ${F(o.yt)}`, "ln");
    };
    // B46_dengeY: sıvı sütunu uzunluğu Lpx (piksel) olan U borusunda denge yüzeyinin y'si
    const B46_dengeY = (yc, Rc, Lpx) => yc - Math.max(4, (Lpx - Math.PI * Rc) / 2);
    const B46_not = ["(g = 10 m/s², π² ≈ 10 alınız.)", "(Take g = 10 m/s² and π² ≈ 10.)", "(g = 10 m/s² und π² ≈ 10 verwenden.)"];
    const B46_T = ["U borusunda salınan sıvı sütununun periyodu T = 2π√(L / 2g) bağıntısıyla verilir; L, sıvı sütununun toplam uzunluğudur.",
      "The period of a liquid column oscillating in a U-tube is T = 2π√(L / 2g), where L is the total length of the liquid column.",
      "Die Periode einer in einem U-Rohr schwingenden Flüssigkeitssäule ist T = 2π√(L / 2g); L ist die Gesamtlänge der Flüssigkeitssäule."];
    const figs = {
      1: (v, f) => { // cam U borusu, boyalı su; sol yüzey A kadar aşağı itilmiş
        const s = f.svg(340, 220), x1 = 148, x2 = 192, yc = 172, y0 = B46_dengeY(yc, 22, v.L * 190), Ap = 4 * v.A, yt = y0 - 40;
        s.add(B46_U(f, { x1, x2, t: 16, yt, yc, yL: y0 + Ap, yR: y0 - Ap }),
          f.dashed(108, y0, 232, y0), f.dimV(126, y0, y0 + Ap, "A = " + f.n(v.A) + " cm", true, true),
          f.arrow(x1, yt - 26, x1, yt - 4, "acc", 7), f.text(x1 - 10, yt - 16, FC(f, "üfleme", "blow", "Pusten"), { a: "end", size: 11, cls: "mut" }),
          f.text(240, y0, FC(f, "denge", "equilibrium", "Gleichgewicht"), { a: "start", size: 11, cls: "mut" }),
          f.text(170, 210, FC(f, "su sütunu: L = ", "water column: L = ", "Wassersäule: L = ") + f.n(v.L) + " m", { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // cıvalı U borusu; kronometre ile N salınım süresi ölçülüyor
        const s = f.svg(340, 220), x1 = 110, x2 = 150, yc = 176, L = v.T * v.T / 2, y0 = B46_dengeY(yc, 20, L * 260);
        s.add(B46_U(f, { x1, x2, t: 10, yt: y0 - 40, yc, yL: y0 + 8, yR: y0 - 8, cls: "liq3" }), f.dashed(84, y0, 176, y0),
          f.arrow(x2 + 16, y0 - 2, x2 + 16, y0 - 20, "ln", 6), f.arrow(x2 + 16, y0 + 2, x2 + 16, y0 + 20, "ln", 6),
          f.text(130, 208, FC(f, "cıva: L = ?", "mercury: L = ?", "Quecksilber: L = ?"), { halo: true, size: 12, cls: "b" }),
          f.text(x1 - 12, yc + 4, "S = " + f.n(v.S) + " cm²", { a: "end", size: 12, halo: true }),
          f.circle(270, 70, 22, "obj"), f.rect(265, 42, 10, 6, "obj", 1), f.line(270, 70, 270, 54, "ln"), f.line(270, 70, 282, 76, "ln"), f.dot(270, 70, 2),
          f.text(270, 108, FC(f, f.n(v.N) + " salınım", f.n(v.N) + " oscillations", f.n(v.N) + " Schwingungen"), { size: 12, halo: true }),
          f.text(270, 126, "t = " + f.n(v.t) + " s", { size: 12, halo: true }));
        return s;
      },
      3: (v, f) => { // V biçimli boru, kollar yatayla 30°
        const s = f.svg(340, 220), xv = 170, yv = 176, h = 8 / Math.cos(Math.PI / 6), l0 = v.L * 300 / 2, lt = l0 + 46, c = 0.866, sn = 0.5, Ap = 4 * v.A;
        const Vy = (dy) => `M ${(xv - lt * c).toFixed(1)} ${(yv + dy - lt * sn).toFixed(1)} L ${xv} ${(yv + dy).toFixed(1)} L ${(xv + lt * c).toFixed(1)} ${(yv + dy - lt * sn).toFixed(1)}`;
        // sıvı: sol yüzey (yukarıdan) A kadar aşağıda, sağ yüzey A kadar yukarıda (boru boyunca)
        const lL = l0 - Ap, lR = l0 + Ap, P = (l, dy, sg) => `${(xv + sg * l * c).toFixed(1)} ${(yv + dy - l * sn).toFixed(1)}`;
        s.add(f.path(`M ${P(lL - h, h, -1)} L ${xv} ${(yv + h).toFixed(1)} L ${P(lR + h, h, 1)} L ${P(lR - h, -h, 1)} L ${xv} ${(yv - h).toFixed(1)} L ${P(lL + h, -h, -1)} Z`, "liq"),
          f.path(Vy(h), "ln"), f.path(Vy(-h), "ln"), f.line(xv, yv + h, xv + 70, yv + h, "thin"), f.path(`M ${xv + 36} ${(yv + h).toFixed(1)} A 36 36 0 0 0 ${(xv + 36 * c).toFixed(1)} ${(yv + h - 36 * sn).toFixed(1)}`, "thin"),
          f.text(xv + 46, yv + h - 8, "30°", { a: "start", size: 12, halo: true }), f.dashed(xv - (l0 + 20) * c, yv - l0 * sn, xv + (l0 + 20) * c, yv - l0 * sn),
          f.text(xv - lL * c - 18, yv - lL * sn + 12, "A = " + f.n(v.A) + " cm", { a: "end", size: 12, halo: true }),
          f.text(170, 210, FC(f, "zeytinyağı sütunu: L = ", "olive-oil column: L = ", "Ölsäule: L = ") + f.n(v.L) + " m", { halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // önce / sonra: aynı boruya ΔL kadar su ekleniyor
        const s = f.svg(340, 220), yc = 184, L1 = v.T1 * v.T1 / 2, ya = B46_dengeY(yc, 12, L1 * 180), yb = B46_dengeY(yc, 12, (L1 + v.dL) * 180);
        s.add(B46_U(f, { x1: 70, x2: 94, t: 10, yt: Math.min(yb - 30, ya - 30), yc, yL: ya, yR: ya }), B46_U(f, { x1: 230, x2: 254, t: 10, yt: Math.min(yb - 30, ya - 30), yc, yL: yb, yR: yb }),
          f.text(82, 210, FC(f, "önce", "before", "vorher"), { cls: "mut", size: 11 }), f.text(242, 210, FC(f, "sonra", "after", "nachher"), { cls: "mut", size: 11 }),
          f.text(120, ya, "T_1 = " + f.n(v.T1) + " s", { a: "start", size: 12, halo: true }), f.text(280, yb, "T_2 = ?", { a: "start", cls: "b", halo: true }),
          f.arrow(140, 40, 200, 40, "acc", 8), f.text(170, 24, "+ ΔL = " + f.n(v.dL) + " m", { size: 12, halo: true }),
          f.text(170, 58, FC(f, "su eklendi", "water added", "Wasser zugefügt"), { size: 11, cls: "mut" }));
        return s;
      },
      5: (v, f) => { // gemi kesiti: U biçimli yalpa önleme tankı
        const s = f.svg(340, 220), yb = 150, ye = 98, Ap = 40 * v.A;
        s.add(f.path("M 14 60 L 30 172 Q 170 204 310 172 L 326 60 Z", "obj"), f.line(14, 60, 326, 60, "ln thick"),
          f.rect(52, 70, 40, 92, "liq", 0), f.rect(248, 70, 40, 92, "liq", 0), f.rect(92, yb, 156, 12, "liq"),
          f.rect(52, 70, 40, ye + Ap - 70, "obj"), f.rect(248, 70, 40, ye - Ap - 70, "obj"),
          f.path(`M 52 70 L 52 162 L 288 162 L 288 70 Z`, "ln"), f.path(`M 92 70 L 92 ${yb} L 248 ${yb} L 248 70`, "ln"),
          f.dashed(40, ye, 300, ye), f.dimV(240, ye - Ap, ye, "A = " + f.n(v.A) + " m", true, true),
          f.text(170, 110, FC(f, "yalpa önleme tankı", "anti-roll tank", "Schlingertank"), { size: 11, cls: "mut" }),
          f.text(170, 134, "L = " + f.n(v.L) + " m", { size: 12, halo: true }), f.text(170, 40, FC(f, "gemi (kesit)", "ship (cross-section)", "Schiff (Querschnitt)"), { size: 11, cls: "mut" }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-u-tup-sivi-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-u-tup-sivi",
      type: "yazili",
      parts: [
        P("s", "T", 2, ["Su sütununun salınım periyodu kaç s'dir?", "What is the period of oscillation of the water column, in s?", "Wie groß ist die Schwingungsdauer der Wassersäule in s?"],
          ["T = 2π√(L / 2g) ⇒ T² = 4π²·L / 2g = 40 · {L} / 20 = {=2*L:2} s² ⇒ T = √{=2*L:2} = {T:2} s.",
            "T = 2π√(L / 2g) ⇒ T² = 4π²·L / 2g = 40 · {L} / 20 = {=2*L:2} s² ⇒ T = √{=2*L:2} = {T:2} s.",
            "T = 2π√(L / 2g) ⇒ T² = 4π²·L / 2g = 40 · {L} / 20 = {=2*L:2} s² ⇒ T = √{=2*L:2} = {T:2} s."]),
        P("cm/s", "vm", 1, ["Su yüzeyinin salınım sırasında ulaştığı en büyük sürat kaç cm/s'dir?", "What is the greatest speed reached by the water surface during the oscillation, in cm/s?", "Welche größte Geschwindigkeit in cm/s erreicht die Wasseroberfläche bei der Schwingung?"],
          ["Açısal frekans ω = √(2g / L); en büyük sürat denge konumunda: v<sub>max</sub> = A·√(2g / L) = {A} · √(20 / {L}) = {vm:1} cm/s.",
            "Angular frequency ω = √(2g / L); the greatest speed occurs at equilibrium: v<sub>max</sub> = A·√(2g / L) = {A} · √(20 / {L}) = {vm:1} cm/s.",
            "Kreisfrequenz ω = √(2g / L); die größte Geschwindigkeit tritt in der Gleichgewichtslage auf: v<sub>max</sub> = A·√(2g / L) = {A} · √(20 / {L}) = {vm:1} cm/s."]),
      ],
      scenarios: [
        { // k1: laboratuvar U borusu, boyalı su üflenip bırakılıyor — periyot ve en büyük sürat
          vars: { L: { values: [0.5, 0.72, 0.8, 0.98, 1.28] }, A: { values: [2, 3, 4, 5] }, T: "sqrt(2 * L)", vm: "A * sqrt(20 / L)" },
          figure: figs[1],
          text: X((w) => w("Düşey kolları olan, düzgün kesitli cam bir U borusunda boyalı su vardır; su sütununun toplam uzunluğu L = {L} m'dir. Sol koldaki su yüzeyi hafifçe üflenerek denge düzeyinden A = {A} cm aşağı itiliyor ve serbest bırakılıyor; su sütunu sürtünmesiz basit harmonik hareket yapıyor. " + B46_T[0] + " " + B46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "A glass U-tube of uniform cross-section with vertical arms contains dyed water; the total length of the water column is L = {L} m. The water surface in the left arm is gently blown down by A = {A} cm from equilibrium and released; the water column performs frictionless simple harmonic motion. " + B46_T[1] + " " + B46_not[1] + " Answer the questions below.",
            "Ein gläsernes U-Rohr mit senkrechten Schenkeln und gleichmäßigem Querschnitt enthält gefärbtes Wasser; die Wassersäule ist insgesamt L = {L} m lang. Die Wasseroberfläche im linken Schenkel wird durch leichtes Pusten um A = {A} cm aus dem Gleichgewicht nach unten gedrückt und losgelassen; die Wassersäule schwingt reibungsfrei harmonisch. " + B46_T[2] + " " + B46_not[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: ters — cıvalı U borusunda N salınımın süresi ölçülüyor: sütun uzunluğu, sonra cıvanın kütlesi
          vars: { N: { values: [10, 20] }, T: { values: [0.6, 0.8, 1, 1.2] }, S: { values: [0.5, 0.8, 1] }, t: "N * T", Lc: "50 * T * T", m: "13.6 * S * Lc" },
          figure: figs[2],
          text: X((w) => w("Kesit alanı S = {S} cm² olan düzgün bir U borusunda cıva bulunuyor. Cıva sütunu dengeden hafifçe ayrılıp bırakıldığında {N} tam salınımı t = {t} s'de tamamlıyor. " + B46_T[0] + " (Cıvanın özkütlesi 13,6 g/cm³; g = 10 m/s², π² ≈ 10 alınız; sürtünme önemsizdir.) Aşağıdaki soruları cevaplayınız.",
            "A uniform U-tube of cross-sectional area S = {S} cm² contains mercury. When the mercury column is slightly displaced and released it completes {N} full oscillations in t = {t} s. " + B46_T[1] + " (Density of mercury 13.6 g/cm³; take g = 10 m/s² and π² ≈ 10; friction is negligible.) Answer the questions below.",
            "Ein gleichmäßiges U-Rohr mit der Querschnittsfläche S = {S} cm² enthält Quecksilber. Leicht ausgelenkt und losgelassen, führt die Quecksilbersäule {N} volle Schwingungen in t = {t} s aus. " + B46_T[2] + " (Dichte von Quecksilber 13,6 g/cm³; g = 10 m/s² und π² ≈ 10 verwenden; Reibung vernachlässigbar.) Beantworte die folgenden Fragen.")),
          parts: [
            P("cm", "Lc", 0, ["Cıva sütununun toplam uzunluğu kaç cm'dir?", "What is the total length of the mercury column, in cm?", "Wie lang ist die Quecksilbersäule insgesamt, in cm?"],
              ["Periyot: T = t / N = {t} / {N} = {T} s. T² = 4π²·L / 2g = 2L (m) ⇒ L = T² / 2 = {=T*T:2} / 2 = {=T*T/2:2} m = {Lc} cm.",
                "Period: T = t / N = {t} / {N} = {T} s. T² = 4π²·L / 2g = 2L (m) ⇒ L = T² / 2 = {=T*T:2} / 2 = {=T*T/2:2} m = {Lc} cm.",
                "Periode: T = t / N = {t} / {N} = {T} s. T² = 4π²·L / 2g = 2L (m) ⇒ L = T² / 2 = {=T*T:2} / 2 = {=T*T/2:2} m = {Lc} cm."]),
            P("g", "m", 1, ["Borudaki cıvanın kütlesi kaç g'dır?", "What is the mass of the mercury in the tube, in g?", "Welche Masse in g hat das Quecksilber im Rohr?"],
              ["Cıvanın hacmi V = S·L = {S} · {Lc} = {=S*Lc:1} cm³. m = ρ·V = 13,6 · {=S*Lc:1} = {m:1} g.",
                "Volume of mercury V = S·L = {S} · {Lc} = {=S*Lc:1} cm³. m = ρ·V = 13.6 · {=S*Lc:1} = {m:1} g.",
                "Volumen des Quecksilbers V = S·L = {S} · {Lc} = {=S*Lc:1} cm³. m = ρ·V = 13,6 · {=S*Lc:1} = {m:1} g."]),
          ],
        },
        { // k3: model değişir — V biçimli boru (kollar yatayla 30°), zeytinyağı; geri çağırıcı kuvvet 2·ρ·g·S·x·sin θ
          vars: { L: { values: [0.25, 0.36, 0.49, 0.64, 0.81] }, A: { values: [2, 4, 6] }, T: "2 * sqrt(L)", vm: "A * sqrt(10 / L)" },
          figure: figs[3],
          text: X((w) => w("Kolları yatayla 30°'lik açı yapan, düzgün kesitli V biçimli bir boruda zeytinyağı vardır; yağ sütununun boru boyunca toplam uzunluğu L = {L} m'dir. Sol koldaki yağ yüzeyi boru boyunca A = {A} cm itilip bırakılıyor. Kolları yatayla θ açısı yapan böyle bir boruda sütunun periyodu T = 2π√(L / (2g·sin θ)) bağıntısıyla verilir. (g = 10 m/s², π² ≈ 10, sin 30° = 0,5 alınız; sürtünme önemsizdir.) Aşağıdaki soruları cevaplayınız.",
            "A V-shaped tube of uniform cross-section, whose arms make 30° with the horizontal, contains olive oil; the total length of the oil column along the tube is L = {L} m. The oil surface in the left arm is pushed A = {A} cm along the tube and released. For such a tube with arms at angle θ to the horizontal the period of the column is T = 2π√(L / (2g·sin θ)). (Take g = 10 m/s², π² ≈ 10, sin 30° = 0.5; friction is negligible.) Answer the questions below.",
            "Ein V-förmiges Rohr mit gleichmäßigem Querschnitt, dessen Schenkel 30° gegen die Waagerechte geneigt sind, enthält Olivenöl; die Ölsäule ist entlang des Rohres insgesamt L = {L} m lang. Die Öloberfläche im linken Schenkel wird entlang des Rohres um A = {A} cm verschoben und losgelassen. Für ein solches Rohr mit Neigungswinkel θ gilt T = 2π√(L / (2g·sin θ)). (g = 10 m/s², π² ≈ 10, sin 30° = 0,5 verwenden; Reibung vernachlässigbar.) Beantworte die folgenden Fragen.")),
          parts: [
            P("s", "T", 2, ["Yağ sütununun salınım periyodu kaç s'dir?", "What is the period of oscillation of the oil column, in s?", "Wie groß ist die Schwingungsdauer der Ölsäule in s?"],
              ["2g·sin 30° = 2 · 10 · 0,5 = 10 m/s². T² = 4π²·L / 10 = 40 · {L} / 10 = {=4*L:2} s² ⇒ T = {T:2} s. (Düşey kollu U borusunda T = √(2L) olurdu; eğik kollarda geri çağırıcı kuvvet küçüldüğü için periyot uzar.)",
                "2g·sin 30° = 2 · 10 · 0.5 = 10 m/s². T² = 4π²·L / 10 = 40 · {L} / 10 = {=4*L:2} s² ⇒ T = {T:2} s. (In a U-tube with vertical arms T = √(2L); with inclined arms the restoring force is smaller, so the period is longer.)",
                "2g·sin 30° = 2 · 10 · 0,5 = 10 m/s². T² = 4π²·L / 10 = 40 · {L} / 10 = {=4*L:2} s² ⇒ T = {T:2} s. (Im U-Rohr mit senkrechten Schenkeln wäre T = √(2L); bei geneigten Schenkeln ist die Rückstellkraft kleiner, die Periode länger.)"]),
            P("cm/s", "vm", 1, ["Yağın boru boyunca ulaştığı en büyük sürat kaç cm/s'dir?", "What is the greatest speed of the oil along the tube, in cm/s?", "Welche größte Geschwindigkeit in cm/s erreicht das Öl entlang des Rohres?"],
              ["ω = √(2g·sin θ / L) = √(10 / {L}) = {=sqrt(10/L):2} rad/s. v<sub>max</sub> = A·√(10 / L) = {A} · √(10 / {L}) = {vm:1} cm/s.",
                "ω = √(2g·sin θ / L) = √(10 / {L}) = {=sqrt(10/L):2} rad/s. v<sub>max</sub> = A·√(10 / L) = {A} · √(10 / {L}) = {vm:1} cm/s.",
                "ω = √(2g·sin θ / L) = √(10 / {L}) = {=sqrt(10/L):2} rad/s. v<sub>max</sub> = A·√(10 / L) = {A} · √(10 / {L}) = {vm:1} cm/s."]),
          ],
        },
        { // k4: durum değişimi — periyodu ölçülen sütuna su ekleniyor: önce ilk uzunluk, sonra yeni periyot
          vars: { T1: { values: [0.8, 1, 1.2] }, dL: { values: [0.18, 0.3, 0.4] }, L1: "T1 * T1 / 2", T2: "sqrt(2 * (L1 + dL))" },
          figure: figs[4],
          text: X((w) => w("Düşey kollu, düzgün kesitli bir U borusundaki su sütunu dengeden ayrılıp bırakıldığında T<sub>1</sub> = {T1} s periyotla salınıyor. Daha sonra boruya su eklenerek su sütununun toplam uzunluğu ΔL = {dL} m artırılıyor ve deney tekrarlanıyor. " + B46_T[0] + " " + B46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "The water column in a U-tube of uniform cross-section with vertical arms oscillates with period T<sub>1</sub> = {T1} s after being displaced and released. Water is then added so that the total length of the column increases by ΔL = {dL} m, and the experiment is repeated. " + B46_T[1] + " " + B46_not[1] + " Answer the questions below.",
            "Die Wassersäule in einem U-Rohr mit senkrechten Schenkeln und gleichmäßigem Querschnitt schwingt nach Auslenken und Loslassen mit der Periode T<sub>1</sub> = {T1} s. Danach wird Wasser nachgefüllt, sodass die Säule insgesamt um ΔL = {dL} m länger wird, und der Versuch wird wiederholt. " + B46_T[2] + " " + B46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m", "L1", 2, ["Su eklenmeden önce su sütununun toplam uzunluğu kaç m'dir?", "What was the total length of the water column before water was added, in m?", "Wie lang war die Wassersäule vor dem Nachfüllen insgesamt, in m?"],
              ["T² = 4π²·L / 2g = 2L ⇒ L<sub>1</sub> = T<sub>1</sub>² / 2 = {=T1*T1:2} / 2 = {L1:2} m.", "T² = 4π²·L / 2g = 2L ⇒ L<sub>1</sub> = T<sub>1</sub>² / 2 = {=T1*T1:2} / 2 = {L1:2} m.", "T² = 4π²·L / 2g = 2L ⇒ L<sub>1</sub> = T<sub>1</sub>² / 2 = {=T1*T1:2} / 2 = {L1:2} m."]),
            P("s", "T2", 2, ["Su eklendikten sonra yeni periyot T<sub>2</sub> kaç s olur?", "What is the new period T<sub>2</sub> after the water is added, in s?", "Wie groß ist die neue Periode T<sub>2</sub> nach dem Nachfüllen, in s?"],
              ["L<sub>2</sub> = L<sub>1</sub> + ΔL = {L1:2} + {dL} = {=L1+dL:2} m. T<sub>2</sub> = √(2L<sub>2</sub>) = √{=2*(L1+dL):2} = {T2:2} s.",
                "L<sub>2</sub> = L<sub>1</sub> + ΔL = {L1:2} + {dL} = {=L1+dL:2} m. T<sub>2</sub> = √(2L<sub>2</sub>) = √{=2*(L1+dL):2} = {T2:2} s.",
                "L<sub>2</sub> = L<sub>1</sub> + ΔL = {L1:2} + {dL} = {=L1+dL:2} m. T<sub>2</sub> = √(2L<sub>2</sub>) = √{=2*(L1+dL):2} = {T2:2} s."]),
          ],
        },
        { // k5: gemide U biçimli yalpa önleme tankı — büyük ölçekli su sütunu: periyot ve suyun en büyük sürati
          vars: { L: { values: [12.5, 18, 24.5, 32] }, A: { values: [0.3, 0.4, 0.5] }, T: "sqrt(2 * L)", vm: "A * sqrt(20 / L)" },
          figure: figs[5],
          text: X((w) => w("Bir geminin iki yanındaki tanklar, alttan bir kanalla birleştirilerek U biçimli bir yalpa önleme tankı oluşturulmuştur. Tanktaki suyun, yan tanklardaki serbest yüzeyler arasında kanal boyunca ölçülen toplam uzunluğu L = {L} m'dir. Dalgalar, sancak (sağ) tanktaki suyu denge düzeyinin A = {A} m üstüne çıkarıp bırakıyor. Tankın düzgün kesitli bir U borusu gibi davrandığını varsayınız. " + B46_T[0] + " " + B46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "The tanks on both sides of a ship are joined by a duct at the bottom to form a U-shaped anti-roll tank. The total length of the water, measured through the duct between the free surfaces in the side tanks, is L = {L} m. Waves raise the water in the starboard (right) tank A = {A} m above equilibrium and release it. Assume the tank behaves like a U-tube of uniform cross-section. " + B46_T[1] + " " + B46_not[1] + " Answer the questions below.",
            "Die Tanks auf beiden Seiten eines Schiffes sind unten durch einen Kanal zu einem U-förmigen Schlingertank verbunden. Die Wassersäule ist, durch den Kanal zwischen den freien Oberflächen der Seitentanks gemessen, insgesamt L = {L} m lang. Wellen heben das Wasser im Steuerbordtank (rechts) um A = {A} m über die Gleichgewichtslage und lassen es los. Nimm an, dass sich der Tank wie ein U-Rohr mit gleichmäßigem Querschnitt verhält. " + B46_T[2] + " " + B46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("s", "T", 1, ["Tanktaki suyun salınım periyodu kaç s'dir?", "What is the period of oscillation of the water in the tank, in s?", "Wie groß ist die Schwingungsdauer des Wassers im Tank in s?"],
              ["T² = 4π²·L / 2g = 40 · {L} / 20 = {=2*L:1} s² ⇒ T = {T:1} s. (Tank, periyodu geminin yalpa periyoduna yakın olacak biçimde tasarlanır.)",
                "T² = 4π²·L / 2g = 40 · {L} / 20 = {=2*L:1} s² ⇒ T = {T:1} s. (The tank is designed so that this period is close to the ship's rolling period.)",
                "T² = 4π²·L / 2g = 40 · {L} / 20 = {=2*L:1} s² ⇒ T = {T:1} s. (Der Tank wird so ausgelegt, dass diese Periode nahe an der Rollperiode des Schiffes liegt.)"]),
            P("m/s", "vm", 2, ["Su sütununun en büyük sürati kaç m/s'dir?", "What is the greatest speed of the water column, in m/s?", "Welche größte Geschwindigkeit in m/s erreicht die Wassersäule?"],
              ["Genlik, yüzeyin dengeden en büyük uzaklığıdır: A = {A} m. v<sub>max</sub> = A·√(2g / L) = {A} · √(20 / {L}) = {vm:2} m/s.",
                "The amplitude is the greatest distance of the surface from equilibrium: A = {A} m. v<sub>max</sub> = A·√(2g / L) = {A} · √(20 / {L}) = {vm:2} m/s.",
                "Die Amplitude ist der größte Abstand der Oberfläche von der Gleichgewichtslage: A = {A} m. v<sub>max</sub> = A·√(2g / L) = {A} · √(20 / {L}) = {vm:2} m/s."]),
          ],
        },
      ],
    });
  }
})();
