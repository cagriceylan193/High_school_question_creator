// FİZİK · manyetizma (11. sınıf) — K14 aile-50 (#108).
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
})();
