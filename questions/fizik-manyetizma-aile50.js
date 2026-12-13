// FİZİK · manyetizma (11. sınıf) — K14 aile-50 (#108).
//   devre-akim-kuvvet (zor): iki adım — devreden tele düşen akım (iç direnç, q/t, paralel kol, telin kendi direnci) → F = B·I·L;
//                          k4 ters yoldan (ölçülen kuvvetten akım, akımdan direnç).
//   duz-tel-alan (kolay) : akım geçen uzun düz telin çevresindeki manyetik alan B = k·I/d (k = 2·10⁻⁷ T·m/A); alan değişimi, ters soru (akım,
//                          uzaklık), orantı, güçten akım. (fiz10-manyetizma-duz-tel-alan-kolay doğrudan B = k·I/r hesabıdır; burada durumlar farklı.)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile50.js) yeniden hesaplar.
(function () {
  "use strict";

  // ================= fiz11-manyetizma-duz-tel-alan-kolay =================
  // Birimler: B μT, d cm (k1'de m), I A. B(μT) = 0,2·I/d(m) = 20·I/d(cm).
  {
    const { X, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    const sensor = (f, x, y) => f.rect(x - 7, y - 7, 14, 14, "obj", 2) + f.dot(x, y, 2.5); // ölçüm ucu (sensör)
    const K = "k = 2·10⁻⁷ T·m/A";
    const fig = (kind) => (v, f) => {
      if (kind === "kaynak") { // kaynak kablosu (yan görünüş): akım I₁'den I₂'ye çıkıyor; kablodan d cm uzakta P
        const k = 70 / 10, yw = 64, yp = yw + 20 + k * v.d, s = f.svg(340, yp + 30);
        s.add(f.akimTeli(20, yw, 320, yw, { et: "I", off: -14 }), lg(f, 16, 16, FC(f, "kablo akımı: ", "cable current: ", "Kabelstrom: ") + f.$("I1") + " A → " + f.$("I2") + " A"));
        s.add(f.dimV(240, yw + 3, yp, "d = " + f.$("d") + " cm", true, true), f.dot(240, yp, 3.5), lg(f, 250, yp + 4, "P:  ΔB = ?", "start", "b"));
        return s;
      }
      if (kind === "tesla") { // kesit: içeri akım, d cm uzakta sensör
        const k = 210 / 5, x0 = 70, y0 = 70, xp = x0 + k * v.d, s = f.svg(340, 128);
        s.add(f.dikTel(x0, y0, false), lg(f, x0, y0 - 24, "I = ?", "middle", "b"), sensor(f, xp, y0));
        s.add(f.dashed(x0 + 13, y0, xp - 9, y0), f.dimH(x0, xp, y0 + 30, "d = " + f.$("d") + " cm", true, true));
        s.add(lg(f, xp, y0 - 24, "B = " + f.$("B") + " μT", xp > 260 ? "end" : "middle", "b"), lg(f, 14, 16, FC(f, "⊗ : akım sayfaya doğru", "⊗ : current into the page", "⊗ : Strom in die Zeichenebene")));
        return s;
      }
      if (kind === "sensor") { // kesit: dışarı akım; sensör en az ne kadar uzakta?
        const x0 = 70, y0 = 76, xp = 250, s = f.svg(340, 136);
        s.add(f.dikTel(x0, y0, true), lg(f, x0, y0 - 24, "I = " + f.$("I") + " A", "middle", "b"), sensor(f, xp, y0));
        s.add(f.dashed(x0 + 13, y0, xp - 9, y0), f.dimH(x0, xp, y0 + 30, "d = ?", true, true));
        s.add(lg(f, xp, y0 - 24, "B ≤ " + f.$("Bm") + " μT", "middle", "b"), lg(f, 14, 16, FC(f, "⊙ : akım sayfadan dışarı", "⊙ : current out of the page", "⊙ : Strom aus der Zeichenebene")));
        return s;
      }
      if (kind === "oran") { // kesit: aynı tel, iki nokta
        const k = 230 / 12, x0 = 60, y0 = 70, x1 = x0 + k * v.d1, x2 = x0 + k * v.d2, s = f.svg(340, 158);
        s.add(f.dikTel(x0, y0, true), lg(f, x0, y0 - 24, "I", "middle", "b"), f.dashed(x0 + 13, y0, Math.max(x1, x2) + 12, y0));
        s.add(f.dot(x1, y0, 4), f.dot(x2, y0, 4), lg(f, x1, y0 - 14, "P₁", "middle", "b"), lg(f, x2, y0 - 14, "P₂", "middle", "b"));
        s.add(f.dimH(x0, x1, y0 + 26, "d₁ = " + f.$("d1") + " cm", true, true), f.dimH(x0, x2, y0 + 58, "d₂ = " + f.$("d2") + " cm", true, true));
        s.add(lg(f, 330, 16, "B₁ = " + f.$("B1") + " μT", "end", "b"), lg(f, 330, 36, "B₂ = ?", "end", "b"));
        return s;
      }
      // isitici: uzun düz besleme teli, telden d cm uzakta P
      const k = 50 / 5, yw = 70, yp = yw + 30 + k * v.d, s = f.svg(340, Math.max(yp, yw + 40) + 36);
      s.add(f.box(16, yw - 26, 58, 52, FC(f, "ısıtıcı", "heater", "Heizer")), f.akimTeli(74, yw, 326, yw, { et: "I", off: -14 }));
      s.add(lg(f, 16, 14, "P = " + f.$("P") + " W, U = " + f.$("U") + " V"));
      s.add(f.dimV(266, yw + 3, yp, "d = " + f.$("d") + " cm", true, true), f.dot(266, yp, 3.5), lg(f, 276, yp + 4, "B = ?", "start", "b"));
      return s;
    };
    QB.add({
      id: "fiz11-manyetizma-duz-tel-alan-kolay", subject: "fizik", topic: "manyetizma", grade: 11, level: 1,
      aile: "manyetizma-duz-tel-alan", outcome: "FİZ.11.2.5", celdiriciIsaret: true,
      unit: "μT",
      scenarios: [
        { // k1 kaynak kablosu: akım artınca aynı noktadaki alanın artışı
          vars: { I1: { values: [40, 60, 80, 100] }, I2: { values: [120, 150, 160, 200] }, d: { values: [4, 5, 8, 10] }, dB: "20 * (I2 - I1) / d" },
          where: [ex("dB", 1)],
          answer: "dB", decimals: 1, unit: "μT",
          distractors: ["20 * I2 / d", "10 * (I2 - I1) / d", "20 * (I2 + I1) / d", "40 * (I2 - I1) / d"],
          figure: fig("kaynak"),
          text: X((w) => w("Bir kaynak makinesinin uzun ve düz kabul edilen kablosundan geçen akım, kaynak başlarken I₁ = {I1} A'den I₂ = {I2} A'e çıkıyor. Kablodan d = {d} cm uzaklıktaki P noktasında kablonun akımının oluşturduğu manyetik alanın büyüklüğü kaç μT artar? (" + K + ")",
            "When welding starts, the current in the cable of a welding machine, treated as long and straight, rises from I₁ = {I1} A to I₂ = {I2} A. By how much, in μT, does the magnitude of the magnetic field produced by the cable current increase at point P, d = {d} cm from the cable? (" + K + ")",
            "Beim Beginn des Schweißens steigt der Strom im als lang und gerade geltenden Kabel eines Schweißgeräts von I₁ = {I1} A auf I₂ = {I2} A. Um wie viel μT nimmt das vom Kabelstrom erzeugte Magnetfeld im Punkt P im Abstand d = {d} cm vom Kabel zu? (" + K + ")")),
          steps: X((w) => [
            w("Uzaklık değişmediği için alan akımla orantılı değişir: ΔB = k·ΔI/d, ΔI = {I2} − {I1} = {=I2-I1} A.",
              "Since the distance does not change, the field changes in proportion to the current: ΔB = k·ΔI/d, ΔI = {I2} − {I1} = {=I2-I1} A.",
              "Da sich der Abstand nicht ändert, ändert sich das Feld proportional zum Strom: ΔB = k·ΔI/d, ΔI = {I2} − {I1} = {=I2-I1} A."),
            w("ΔB = 2·10⁻⁷·{=I2-I1}/{=d/100:2} = {=dB:1}·10⁻⁶ T = {=dB:1} μT.",
              "ΔB = 2·10⁻⁷·{=I2-I1}/{=d/100:2} = {=dB:1}·10⁻⁶ T = {=dB:1} μT.",
              "ΔB = 2·10⁻⁷·{=I2-I1}/{=d/100:2} = {=dB:1}·10⁻⁶ T = {=dB:1} μT.")]),
        },
        { // k2 laboratuvar: teslametre ölçümünden akım (ters soru)
          vars: { B: { values: [40, 50, 60, 80, 100, 120] }, d: { values: [2, 3, 4, 5] }, I: "B * d / 20" },
          where: [ex("I", 1), "I >= 3"],
          answer: "I", decimals: 1, unit: "A",
          distractors: ["B * d / 10", "B * d / 40", "B * d / 2", "20 * B / d"],
          figure: fig("tesla"),
          text: X((w) => w("Bir laboratuvarda, sayfa düzlemine dik çok uzun düz bir telden bilinmeyen bir akım geçiyor. Telden d = {d} cm uzağa yerleştirilen bir teslametrenin ölçüm ucu, telin akımından kaynaklanan B = {B} μT büyüklüğünde manyetik alan ölçüyor. Telden geçen akım kaç A'dir? (" + K + ")",
            "In a laboratory an unknown current flows in a very long straight wire perpendicular to the page. The probe of a teslameter placed d = {d} cm from the wire measures a magnetic field of magnitude B = {B} μT due to the current. What is the current in the wire, in A? (" + K + ")",
            "In einem Labor fließt ein unbekannter Strom durch einen sehr langen geraden Draht senkrecht zur Zeichenebene. Die Sonde eines Teslameters im Abstand d = {d} cm vom Draht misst ein vom Strom erzeugtes Magnetfeld B = {B} μT. Wie groß ist die Stromstärke im Draht, in A? (" + K + ")")),
          steps: X((w) => [
            w("Birimleri SI'ya çevir: B = {B}·10⁻⁶ T, d = {=d/100:2} m. B = k·I/d → I = B·d/k.",
              "Convert to SI: B = {B}·10⁻⁶ T, d = {=d/100:2} m. B = k·I/d → I = B·d/k.",
              "In SI umrechnen: B = {B}·10⁻⁶ T, d = {=d/100:2} m. B = k·I/d → I = B·d/k."),
            w("I = {B}·10⁻⁶·{=d/100:2} / (2·10⁻⁷) = {=I:1} A.",
              "I = {B}·10⁻⁶·{=d/100:2} / (2·10⁻⁷) = {=I:1} A.",
              "I = {B}·10⁻⁶·{=d/100:2} / (2·10⁻⁷) = {=I:1} A.")]),
        },
        { // k3 devre kartı: sensör en az ne kadar uzakta olmalı (sınır koşulu, uzaklık)
          vars: { I: { values: [2, 3, 4, 5, 6, 8] }, Bm: { values: [20, 25, 40, 50, 80] }, d: "20 * I / Bm" },
          where: [ex("d", 1), "d >= 0.5", "d <= 8"],
          answer: "d", decimals: 1, unit: "cm",
          distractors: ["10 * I / Bm", "40 * I / Bm", "62.8 * I / Bm", "Bm / I"],
          figure: fig("sensor"),
          text: X((w) => w("Bir devre kartındaki manyetik sensörün doğru çalışması için, yakınından geçen çok uzun düz bir güç hattının oluşturduğu manyetik alan sensörün bulunduğu yerde {Bm} μT'yi geçmemelidir. Hattan I = {I} A akım geçtiğine göre sensör hattan en az kaç cm uzağa yerleştirilmelidir? (" + K + ")",
            "For a magnetic sensor on a circuit board to work correctly, the magnetic field produced at its location by a very long straight power trace running past it must not exceed {Bm} μT. If the trace carries I = {I} A, at least how far from the trace, in cm, must the sensor be placed? (" + K + ")",
            "Damit ein Magnetsensor auf einer Leiterplatte richtig arbeitet, darf das Magnetfeld einer an ihm vorbeiführenden, sehr langen geraden Stromleitung am Ort des Sensors {Bm} μT nicht überschreiten. Die Leitung führt I = {I} A. Wie weit muss der Sensor mindestens von der Leitung entfernt sein, in cm? (" + K + ")")),
          steps: X((w) => [
            w("Alan uzaklıkla azalır (B ∝ 1/d); en küçük uzaklıkta alan tam {Bm} μT olur: d = k·I/B.",
              "The field decreases with distance (B ∝ 1/d); at the minimum distance the field is exactly {Bm} μT: d = k·I/B.",
              "Das Feld nimmt mit dem Abstand ab (B ∝ 1/d); beim kleinsten Abstand ist es genau {Bm} μT: d = k·I/B."),
            w("d = 2·10⁻⁷·{I} / ({Bm}·10⁻⁶) = {=d/100:3} m = {=d:1} cm.",
              "d = 2·10⁻⁷·{I} / ({Bm}·10⁻⁶) = {=d/100:3} m = {=d:1} cm.",
              "d = 2·10⁻⁷·{I} / ({Bm}·10⁻⁶) = {=d/100:3} m = {=d:1} cm.")]),
        },
        { // k4 aynı telin iki noktası: akım bilinmeden orantıyla alan
          vars: { d1: { values: [2, 3, 4, 6] }, d2: { values: [3, 5, 8, 9, 10, 12] }, B1: { values: [30, 40, 60, 90, 120] }, B2: "B1 * d1 / d2" },
          where: ["d2 != d1", ex("B2", 1), "B2 >= 5", "abs(B1 * d2 / d1 - B2) > 1"],
          answer: "B2", decimals: 1, unit: "μT",
          distractors: ["B1 * d2 / d1", "B1 * (d1 / d2)^2", "B1 * sqrt(d1 / d2)", "B1 * (d2 - d1) / d2"],
          figure: fig("oran"),
          text: X((w) => w("Bir elektrik panosunda sayfa düzlemine dik duran, çok uzun ve düz bir alüminyum baradan sabit bir akım geçiyor. Baradan d₁ = {d1} cm uzaklıktaki P₁ noktasında manyetik alanın büyüklüğü B₁ = {B1} μT ölçülüyor. Aynı akımla, baradan d₂ = {d2} cm uzaklıktaki P₂ noktasında manyetik alanın büyüklüğü kaç μT'dir?",
            "In an electrical switchboard a steady current flows in a very long straight aluminium busbar perpendicular to the page. At point P₁, d₁ = {d1} cm from the busbar, the magnetic field magnitude is measured as B₁ = {B1} μT. With the same current, what is the magnetic field magnitude at point P₂, d₂ = {d2} cm from the busbar, in μT?",
            "In einem Schaltschrank fließt durch eine sehr lange gerade Aluminiumschiene senkrecht zur Zeichenebene ein konstanter Strom. Im Punkt P₁ im Abstand d₁ = {d1} cm von der Schiene wird das Magnetfeld B₁ = {B1} μT gemessen. Wie groß ist bei gleichem Strom das Magnetfeld im Punkt P₂ im Abstand d₂ = {d2} cm, in μT?")),
          steps: X((w) => [
            w("Aynı akım için B = k·I/d olduğundan B·d sabittir: B₁·d₁ = B₂·d₂.",
              "For the same current B = k·I/d, so B·d is constant: B₁·d₁ = B₂·d₂.",
              "Bei gleichem Strom gilt B = k·I/d, also ist B·d konstant: B₁·d₁ = B₂·d₂."),
            w("B₂ = {B1}·{d1}/{d2} = {=B2:1} μT.",
              "B₂ = {B1}·{d1}/{d2} = {=B2:1} μT.",
              "B₂ = {B1}·{d1}/{d2} = {=B2:1} μT.")]),
        },
        { // k5 ısıtıcı: güç ve gerilimden akım, sonra besleme telinin yakınındaki alan
          vars: { P: { values: [1100, 1650, 2200] }, U: { values: [220] }, d: { values: [1, 2, 4, 5] }, I: "P / U", B: "20 * I / d" },
          where: [ex("B", 1)],
          answer: "B", decimals: 1, unit: "μT",
          distractors: ["10 * I / d", "40 * I / d", "20 * I / d^2", "20 * U / d"],
          figure: fig("isitici"),
          text: X((w) => w("Gücü P = {P} W olan bir su ısıtıcısı U = {U} V gerilimle çalışıyor. Isıtıcıyı besleyen akım teli çok uzun ve düz kabul ediliyor. Isıtıcı çalışırken telden d = {d} cm uzaklıktaki bir noktada telin akımının oluşturduğu manyetik alanın büyüklüğü kaç μT'dir? (" + K + ")",
            "A water heater of power P = {P} W operates at a voltage U = {U} V. The wire carrying its current is treated as very long and straight. While the heater is running, what is the magnitude of the magnetic field produced by the current at a point d = {d} cm from the wire, in μT? (" + K + ")",
            "Ein Wasserkocher der Leistung P = {P} W wird mit der Spannung U = {U} V betrieben. Der stromführende Zuleitungsdraht gilt als sehr lang und gerade. Wie groß ist während des Betriebs das vom Strom erzeugte Magnetfeld in einem Punkt im Abstand d = {d} cm vom Draht, in μT? (" + K + ")")),
          steps: X((w) => [
            w("Akım: I = P/U = {P}/{U} = {=I:1} A.",
              "Current: I = P/U = {P}/{U} = {=I:1} A.",
              "Stromstärke: I = P/U = {P}/{U} = {=I:1} A."),
            w("B = k·I/d = 2·10⁻⁷·{=I:1}/{=d/100:2} = {=B:1}·10⁻⁶ T = {=B:1} μT.",
              "B = k·I/d = 2·10⁻⁷·{=I:1}/{=d/100:2} = {=B:1}·10⁻⁶ T = {=B:1} μT.",
              "B = k·I/d = 2·10⁻⁷·{=I:1}/{=d/100:2} = {=B:1}·10⁻⁶ T = {=B:1} μT.")]),
        },
      ],
    });
  }

  // ================= fiz11-manyetizma-devre-akim-kuvvet-zor =================
  // İki adım: (1) devreden tele düşen akım (iç direnç, yük/süre, paralel kol, telin kendi direnci) → (2) F = B·I·L.
  // k4 ters yoldan: ölçülen kuvvetten akım, akımdan devrenin direnci. Teller alana diktir; L cm, F N.
  {
    const { X, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    // alan bölgesi: × işaretleri (sayfaya doğru), sınırları kesikli düşey çizgi
    const alan = (f, x1, x2, ys, y1, y2) => {
      const n = Math.max(2, Math.round((x2 - x1) / 26)), d = (x2 - x1) / n; let g = f.dashed(x1, y1, x1, y2) + f.dashed(x2, y1, x2, y2);
      for (let i = 0; i < n; i++) for (const y of ys) g += f.text(x1 + d * (i + 0.5), y, "×", { cls: "mut" });
      return g;
    };
    const bEt = (f, x, y, a = "start") => lg(f, x, y, FC(f, "× : B = ", "× : B = ", "× : B = ") + f.$("B") + FC(f, " T (sayfaya doğru)", " T (into the page)", " T (in die Ebene)"), a);
    const fig = (kind) => (v, f) => {
      if (kind === "pil") { // akü (iç dirençli) + reosta; üst kenardaki bakır çubuğun L kadarı alanda
        const s = f.svg(340, 200), yt = 64, yb = 158, w = 120 * v.L / 50, xa = 170 - w / 2, xb = 170 + w / 2;
        s.add(f.polyline([[140, yb], [40, yb], [40, 136]]), f.resistor(40, 136, 40, 86, ""), f.polyline([[40, 86], [40, yt], [300, yt], [300, yb], [200, yb]]));
        s.add(f.line(xa, yt, xb, yt, "ln thick"), f.battery(140, yb, 200, yb, ""), lg(f, 170, yb + 28, "ε = " + f.$("e") + " V,  r = " + f.$("r") + " Ω", "middle"));
        s.add(lg(f, 52, 111, "R = " + f.$("R") + " Ω"), alan(f, xa, xb, [42, 86], 30, 98), f.dimH(xa, xb, 116, "L = " + f.$("L") + " cm", true, true));
        s.add(bEt(f, 14, 14), lg(f, xb + 12, yt - 14, "F = ?", "start", "b"));
        return s;
      }
      if (kind === "sarj") { // şarj cihazı → akü kablosu; üst kablonun L kadarı elektromıknatıs alanında
        const s = f.svg(340, 168), y1 = 58, y2 = 100, w = 150 * v.L / 0.5, xa = 170 - w / 2, xb = 170 + w / 2;
        s.add(f.rect(14, 40, 76, 78, "obj", 4), lg(f, 52, 70, FC(f, "şarj", "charger", "Lade-"), "middle"), lg(f, 52, 88, FC(f, "cihazı", "", "gerät"), "middle"));
        s.add(f.rect(250, 46, 76, 66, "obj", 4), lg(f, 288, 79, FC(f, "akü", "battery", "Akku"), "middle"));
        s.add(f.line(90, y1, 250, y1), f.line(90, y2, 250, y2), f.line(xa, y1, xb, y1, "ln thick"), alan(f, xa, xb, [36, 80], 26, 88));
        s.add(f.dimH(xa, xb, 124, "L = " + f.$("L") + " m", true, true), lg(f, 14, 14, "q = " + f.$("q") + " C,   t = " + f.$("t") + FC(f, " dk", " min", " min")));
        s.add(bEt(f, 14, 156), lg(f, 326, 14, "F = ?", "end", "b"));
        return s;
      }
      if (kind === "paralel") { // iki paralel kol; alttaki kolun düz kısmı alanda
        const s = f.svg(340, 222), xl = 50, xr = 300, yk = 54, yl = 120, yb = 188, w = 100 * v.L / 50, xb = 286, xa = xb - w;
        s.add(f.polyline([[150, yb], [xl, yb], [xl, yk], [110, yk]]), f.resistor(110, yk, 190, yk, "R_1 = " + f.$("R1") + " Ω"), f.polyline([[190, yk], [xr, yk], [xr, yb], [200, yb]]));
        s.add(f.polyline([[xl, yl], [80, yl]]), f.resistor(80, yl, 150, yl, ""), f.polyline([[150, yl], [xr, yl]]), lg(f, 115, yl + 22, "R_2 = " + f.$("R2") + " Ω", "middle"));
        s.add(f.dot(xl, yl, 3), f.dot(xr, yl, 3), f.line(xa, yl, xb, yl, "ln thick"), alan(f, xa, xb, [96, 144], 84, 156));
        s.add(f.battery(150, yb, 200, yb, ""), f.arrow(236, yb, 270, yb, "ln", 8), lg(f, 253, yb + 16, "I = " + f.$("I") + " A", "middle"));
        s.add(f.dimH(xa, xb, 166, "L = " + f.$("L") + " cm", true, true), bEt(f, 14, 14), lg(f, xa - 8, yl - 14, "F = ?", "end", "b"));
        return s;
      }
      if (kind === "sensor") { // kuvvet sensörüne asılı çubuk; devrede bilinmeyen direnç
        const s = f.svg(340, 202), yr = 92, yb = 162, w = 120 * v.L / 50, xa = 170 - w / 2, xb = 170 + w / 2;
        s.add(f.rect(146, 18, 48, 22, "obj", 3), lg(f, 202, 29, "F = " + f.$("F") + " N", "start", "b"), f.line(170, 40, 170, yr));
        s.add(f.polyline([[xa, yr], [40, yr], [40, yb], [80, yb]]), f.battery(80, yb, 120, yb, ""), lg(f, 100, yb + 28, "ε = " + f.$("e") + " V", "middle"));
        s.add(f.polyline([[120, yb], [220, yb]]), f.resistor(220, yb, 290, yb, "R = ?"), f.polyline([[290, yb], [300, yb], [300, yr], [xb, yr]]));
        s.add(f.line(xa, yr, xb, yr, "ln thick"), alan(f, xa, xb, [70, 108], 58, 116), bEt(f, 326, yb + 28, "end"));
        // L ölçüsü alanın altında; etiket ölçü çizgisinin altına boşlukla (dar alanda kesikli sınırlara ve uç çizgilerine değmesin)
        s.add(f.dimH(xa, xb, 126, "", true, true), lg(f, 170, 145, "L = " + f.$("L") + " cm", "middle"));
        return s;
      }
      // köpük kesme makinesi: nikrom telin tamamı devrede, L kadarı alanda
      const s = f.svg(340, 200), yw = 76, yb = 162, w = 260 * v.L / (100 * v.l), xa = 170 - w / 2, xb = 170 + w / 2;
      s.add(f.line(40, yw, 300, yw, "ln thick"), f.dimH(40, 300, 32, "ℓ = " + f.$("l") + " m", false, true), alan(f, xa, xb, [54, 98], 44, 108));
      s.add(f.dimH(xa, xb, 122, "L = " + f.$("L") + " cm", true, true), f.polyline([[40, yw], [40, yb], [100, yb]]), f.battery(100, yb, 140, yb, ""), f.polyline([[140, yb], [300, yb], [300, yw]]));
      s.add(lg(f, 120, yb + 28, "ε = " + f.$("e") + " V", "middle"), lg(f, 14, 12, FC(f, "nikrom tel: ", "nichrome wire: ", "Nichromdraht: ") + f.$("lam") + " Ω/m"), bEt(f, 326, yb + 28, "end"));
      s.add(lg(f, xb + 10, yw + 14, "F = ?", "start", "b"));
      return s;
    };
    QB.add({
      id: "fiz11-manyetizma-devre-akim-kuvvet-zor", subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
      aile: "manyetizma-devre-akim-kuvvet", outcome: "FİZ.11.2.8", celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 iç direnci olan akü + reosta: önce akım (I = ε/(R + r)), sonra çubuğa etkiyen kuvvet
          vars: { e: { values: [6, 9, 12, 18] }, r: { values: [0.5, 1, 2] }, R: { values: [2.5, 4, 5, 7, 10] }, L: { values: [20, 25, 40, 50] }, B: { values: [0.2, 0.4, 0.5, 0.8] },
            I: "e / (R + r)", F: "B * I * L / 100" },
          where: [ex("I", 2), "I >= 1", "I <= 5", ex("F", 2), "F >= 0.1"],
          answer: "F", decimals: 2, unit: "N",
          distractors: ["B * e / R * L / 100", "B * e * L / 100", "100 * F", "B * I / (L / 100)"],
          figure: fig("pil"),
          text: X((w) => w("Bir öğrenci, emk'sı ε = {e} V ve iç direnci r = {r} Ω olan bir aküyü R = {R} Ω'luk bir reostaya seri bağlıyor. Devrenin üst kenarındaki yatay bakır çubuğun L = {L} cm'lik kısmı, büyüklüğü {B} T olan düzgün manyetik alanın içinde ve alana diktir (şekil). Çubuğun alandaki kısmına etkiyen manyetik kuvvetin büyüklüğü kaç N'dir?",
            "A student connects a battery of emf ε = {e} V and internal resistance r = {r} Ω in series with a rheostat of R = {R} Ω. A length L = {L} cm of the horizontal copper rod on the top side of the circuit lies inside a uniform magnetic field of {B} T, perpendicular to the field (figure). What is the magnitude of the magnetic force on the part of the rod inside the field, in N?",
            "Ein Schüler schaltet einen Akku mit der Quellenspannung ε = {e} V und dem Innenwiderstand r = {r} Ω in Reihe mit einem Schiebewiderstand R = {R} Ω. Ein Stück L = {L} cm des waagerechten Kupferstabs an der Oberseite des Stromkreises liegt senkrecht zu einem homogenen Magnetfeld von {B} T (Abbildung). Wie groß ist die magnetische Kraft auf den Teil des Stabs im Feld, in N?")),
          steps: X((w) => [
            w("1. adım (akım): iç direnç de devrede olduğundan I = ε / (R + r) = {e} / ({R} + {r}) = {=I:2} A.",
              "Step 1 (current): the internal resistance is also in the circuit, so I = ε / (R + r) = {e} / ({R} + {r}) = {=I:2} A.",
              "1. Schritt (Strom): Der Innenwiderstand liegt mit im Kreis, also I = ε / (R + r) = {e} / ({R} + {r}) = {=I:2} A."),
            w("2. adım (kuvvet): F = B·I·L = {B}·{=I:2}·{=L/100:2} = {=F:2} N (L metreye çevrildi).",
              "Step 2 (force): F = B·I·L = {B}·{=I:2}·{=L/100:2} = {=F:2} N (L converted to metres).",
              "2. Schritt (Kraft): F = B·I·L = {B}·{=I:2}·{=L/100:2} = {=F:2} N (L in Meter umgerechnet).")]),
        },
        { // k2 akü şarjı: t dakikada geçen yükten akım (I = q/t), sonra kabloya etkiyen kuvvet
          vars: { t: { values: [1, 2, 5] }, q: { values: [300, 360, 480, 600, 720, 900, 1200, 1500, 1800] }, L: { values: [0.2, 0.3, 0.4, 0.5] }, B: { values: [0.1, 0.2, 0.3, 0.5] },
            I: "q / (60 * t)", F: "B * I * L" },
          where: [ex("I", 2), "I >= 2", "I <= 20", ex("F", 2), "F >= 0.1"],
          answer: "F", decimals: 2, unit: "N",
          distractors: ["B * q / t * L", "B * q * L", "B * I / L", "B * q / (3600 * t) * L"],
          figure: fig("sarj"),
          text: X((w) => w("Bir otomobil aküsü şarj edilirken şarj cihazını aküye bağlayan kablonun kesitinden t = {t} dakikada q = {q} C yük geçiyor. Bir deneyde kablonun L = {L} m'lik düz kısmı, bir elektromıknatısın oluşturduğu {B} T'lık düzgün manyetik alana dik olarak yerleştiriliyor (şekil). Kablonun bu kısmına etkiyen manyetik kuvvet kaç N'dir?",
            "While a car battery is being charged, a charge of q = {q} C passes through a cross-section of the cable joining the charger to the battery in t = {t} minutes. In an experiment, a straight L = {L} m length of the cable is placed perpendicular to a uniform {B} T magnetic field produced by an electromagnet (figure). What is the magnetic force on this part of the cable, in N?",
            "Beim Laden eines Autoakkus fließt in t = {t} Minuten die Ladung q = {q} C durch einen Querschnitt des Kabels zwischen Ladegerät und Akku. In einem Versuch wird ein gerades Stück L = {L} m des Kabels senkrecht in ein homogenes Magnetfeld von {B} T eines Elektromagneten gebracht (Abbildung). Wie groß ist die magnetische Kraft auf dieses Kabelstück, in N?")),
          steps: X((w) => [
            w("1. adım (akım): t = {t} dk = {=60*t} s; I = q / t = {q} / {=60*t} = {=I:2} A.",
              "Step 1 (current): t = {t} min = {=60*t} s; I = q / t = {q} / {=60*t} = {=I:2} A.",
              "1. Schritt (Strom): t = {t} min = {=60*t} s; I = q / t = {q} / {=60*t} = {=I:2} A."),
            w("2. adım (kuvvet): F = B·I·L = {B}·{=I:2}·{L} = {=F:2} N.",
              "Step 2 (force): F = B·I·L = {B}·{=I:2}·{L} = {=F:2} N.",
              "2. Schritt (Kraft): F = B·I·L = {B}·{=I:2}·{L} = {=F:2} N.")]),
        },
        { // k3 paralel kollar: ana koldaki akım ikiye ayrılır; alandaki koldan geçen akım, sonra kuvvet
          vars: { I: { values: [3, 6, 9, 12] }, c: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, L: { values: [20, 25, 40, 50] }, B: { values: [0.2, 0.4, 0.5] },
            R1: "pick(c, 2, 4, 3, 6, 2, 6, 4, 8)", R2: "pick(c, 4, 2, 6, 3, 6, 2, 8, 4)", I2: "I * R1 / (R1 + R2)", F: "B * I2 * L / 100" },
          where: [ex("I2", 2), ex("F", 2), "F >= 0.1"],
          answer: "F", decimals: 2, unit: "N",
          distractors: ["B * I * L / 100", "B * I * R2 / (R1 + R2) * L / 100", "B * I / 2 * L / 100", "100 * F"],
          figure: fig("paralel"),
          text: X((w) => w("Bir deney panosunda üretecin ana kolundan I = {I} A akım geçiyor. Akım, dirençleri R<sub>1</sub> = {R1} Ω ve R<sub>2</sub> = {R2} Ω olan iki paralel kola ayrılıyor. R<sub>2</sub>'nin bulunduğu koldaki düz telin L = {L} cm'lik kısmı, {B} T'lık düzgün manyetik alanın içinde ve alana diktir (şekil). Bu tel parçasına etkiyen manyetik kuvvet kaç N'dir?",
            "On a lab board, a current I = {I} A flows in the main branch of the source. It divides between two parallel branches with resistances R<sub>1</sub> = {R1} Ω and R<sub>2</sub> = {R2} Ω. A length L = {L} cm of the straight wire in the branch containing R<sub>2</sub> lies inside a uniform {B} T magnetic field, perpendicular to it (figure). What is the magnetic force on this piece of wire, in N?",
            "Auf einer Versuchstafel fließt im Hauptzweig der Quelle der Strom I = {I} A. Er teilt sich auf zwei parallele Zweige mit den Widerständen R<sub>1</sub> = {R1} Ω und R<sub>2</sub> = {R2} Ω auf. Ein Stück L = {L} cm des geraden Drahts im Zweig mit R<sub>2</sub> liegt senkrecht in einem homogenen Magnetfeld von {B} T (Abbildung). Wie groß ist die magnetische Kraft auf dieses Drahtstück, in N?")),
          steps: X((w) => [
            w("1. adım (akım bölünmesi): paralel kollarda gerilim eşittir, akım dirençle ters orantılı bölünür: I<sub>2</sub> = I·R<sub>1</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {I}·{R1} / {=R1+R2} = {=I2:2} A.",
              "Step 1 (current division): the parallel branches have equal voltage, so the current divides inversely with resistance: I<sub>2</sub> = I·R<sub>1</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {I}·{R1} / {=R1+R2} = {=I2:2} A.",
              "1. Schritt (Stromteilung): Parallele Zweige haben dieselbe Spannung, der Strom teilt sich umgekehrt zum Widerstand: I<sub>2</sub> = I·R<sub>1</sub> / (R<sub>1</sub> + R<sub>2</sub>) = {I}·{R1} / {=R1+R2} = {=I2:2} A."),
            w("2. adım (kuvvet): F = B·I<sub>2</sub>·L = {B}·{=I2:2}·{=L/100:2} = {=F:2} N.",
              "Step 2 (force): F = B·I<sub>2</sub>·L = {B}·{=I2:2}·{=L/100:2} = {=F:2} N.",
              "2. Schritt (Kraft): F = B·I<sub>2</sub>·L = {B}·{=I2:2}·{=L/100:2} = {=F:2} N.")]),
        },
        { // k4 ters soru: kuvvet sensörünün okuduğu kuvvetten akım, akımdan devredeki direnç
          vars: { e: { values: [6, 9, 12] }, I: { values: [1.5, 2, 3, 4] }, L: { values: [20, 25, 40, 50] }, B: { values: [0.2, 0.4, 0.5] },
            F: "B * I * L / 100", R: "e / I" },
          where: [ex("R", 1), ex("F", 2)],
          answer: "R", decimals: 1, unit: "Ω",
          distractors: ["e * I", "100 * R", "e / F", "e / (F * B * L / 100)"],
          figure: fig("sensor"),
          text: X((w) => w("Yatay bir iletken çubuk, bir kuvvet sensörüne asılmıştır. Çubuğun L = {L} cm'lik kısmı {B} T'lık düzgün manyetik alanın içinde ve alana diktir. Çubuk, iç direnci önemsiz ε = {e} V'luk bir üretece ve değeri bilinmeyen bir R direncine bağlanınca sensör, manyetik kuvveti F = {F} N olarak ölçüyor (şekil). Çubuğun ve bağlantı tellerinin direnci önemsiz olduğuna göre R kaç Ω'dur?",
            "A horizontal conducting rod hangs from a force sensor. A length L = {L} cm of the rod lies inside a uniform {B} T magnetic field, perpendicular to it. When the rod is connected to a source of ε = {e} V with negligible internal resistance and an unknown resistor R, the sensor measures a magnetic force of F = {F} N (figure). If the rod and the leads have negligible resistance, what is R, in Ω?",
            "Ein waagerechter leitender Stab hängt an einem Kraftsensor. Ein Stück L = {L} cm des Stabs liegt senkrecht in einem homogenen Magnetfeld von {B} T. Wird der Stab an eine Quelle mit ε = {e} V (Innenwiderstand vernachlässigbar) und einen unbekannten Widerstand R angeschlossen, misst der Sensor die magnetische Kraft F = {F} N (Abbildung). Stab und Zuleitungen haben vernachlässigbaren Widerstand. Wie groß ist R, in Ω?")),
          steps: X((w) => [
            w("1. adım (akım): F = B·I·L → I = F / (B·L) = {F} / ({B}·{=L/100:2}) = {=I:2} A.",
              "Step 1 (current): F = B·I·L → I = F / (B·L) = {F} / ({B}·{=L/100:2}) = {=I:2} A.",
              "1. Schritt (Strom): F = B·I·L → I = F / (B·L) = {F} / ({B}·{=L/100:2}) = {=I:2} A."),
            w("2. adım (direnç): ε = I·R → R = ε / I = {e} / {=I:2} = {=R:1} Ω.",
              "Step 2 (resistance): ε = I·R → R = ε / I = {e} / {=I:2} = {=R:1} Ω.",
              "2. Schritt (Widerstand): ε = I·R → R = ε / I = {e} / {=I:2} = {=R:1} Ω.")]),
        },
        { // k5 köpük kesme makinesi: nikrom telin tamamının direncinden akım, sonra alandaki kısma etkiyen kuvvet
          vars: { e: { values: [6, 9, 12] }, lam: { values: [2, 4, 5] }, l: { values: [1, 1.5, 2] }, L: { values: [20, 25, 40, 50] }, B: { values: [0.2, 0.4, 0.5] },
            Rt: "lam * l", I: "e / Rt", F: "B * I * L / 100" },
          where: [ex("I", 2), "I >= 1", "I <= 6", ex("F", 2), "F >= 0.1"],
          answer: "F", decimals: 2, unit: "N",
          distractors: ["B * e / lam", "B * e * L / 100", "100 * F", "B * e * Rt * L / 100"],
          figure: fig("kopuk"),
          text: X((w) => w("Bir köpük kesme makinesinde, metresinin direnci {lam} Ω olan nikrom telin ℓ = {l} m uzunluğundaki tamamı, iç direnci önemsiz ε = {e} V'luk bir üretece bağlıdır. Bir deneyde telin L = {L} cm'lik kısmı {B} T'lık düzgün manyetik alanın içine, alana dik gelecek biçimde sokuluyor (şekil). Bağlantı tellerinin direnci önemsiz olduğuna göre telin alandaki kısmına etkiyen manyetik kuvvet kaç N'dir?",
            "In a foam-cutting machine, the whole ℓ = {l} m length of a nichrome wire whose resistance is {lam} Ω per metre is connected to a source of ε = {e} V with negligible internal resistance. In an experiment, a length L = {L} cm of the wire is placed inside a uniform {B} T magnetic field, perpendicular to it (figure). If the leads have negligible resistance, what is the magnetic force on the part of the wire inside the field, in N?",
            "In einer Styroporschneidemaschine ist ein Nichromdraht mit dem Widerstand {lam} Ω pro Meter auf seiner ganzen Länge ℓ = {l} m an eine Quelle mit ε = {e} V (Innenwiderstand vernachlässigbar) angeschlossen. In einem Versuch liegt ein Stück L = {L} cm des Drahts senkrecht in einem homogenen Magnetfeld von {B} T (Abbildung). Die Zuleitungen haben vernachlässigbaren Widerstand. Wie groß ist die magnetische Kraft auf den Drahtteil im Feld, in N?")),
          steps: X((w) => [
            w("1. adım (akım): telin tamamının direnci R = {lam}·{l} = {=Rt:1} Ω; I = ε / R = {e} / {=Rt:1} = {=I:2} A.",
              "Step 1 (current): resistance of the whole wire R = {lam}·{l} = {=Rt:1} Ω; I = ε / R = {e} / {=Rt:1} = {=I:2} A.",
              "1. Schritt (Strom): Widerstand des ganzen Drahts R = {lam}·{l} = {=Rt:1} Ω; I = ε / R = {e} / {=Rt:1} = {=I:2} A."),
            w("2. adım (kuvvet): yalnız alandaki kısım kuvvet görür: F = B·I·L = {B}·{=I:2}·{=L/100:2} = {=F:2} N.",
              "Step 2 (force): only the part inside the field feels a force: F = B·I·L = {B}·{=I:2}·{=L/100:2} = {=F:2} N.",
              "2. Schritt (Kraft): Nur der Teil im Feld erfährt eine Kraft: F = B·I·L = {B}·{=I:2}·{=L/100:2} = {=F:2} N.")]),
        },
      ],
    });
  }
})();
