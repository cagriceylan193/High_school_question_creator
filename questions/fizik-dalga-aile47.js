// FİZİK · dalga (10. sınıf, Maarif 10 · FİZ.10.4.x) — K14 aile-47 (#99): 2 açık uçlu kalıp.
//   yazili-dalga-derin-sig-gecis (orta): su dalgası derin ↔ sığ geçişinde frekans korunur, sürat ve dalga boyu değişir.
//   yazili-dalga-atma-yansima-iletim (zor): yay/ip atmasının eklem ya da uçta yansıma/iletimi; iki adım (varış süresi + sonraki konumlar).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile47.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- yazili-dalga-derin-sig-gecis ----------
  {
    const { FC, L3 } = QB.ORTAK;
    // iki bölgeli yüzey dalgası (yandan): x0→xb dalga boyu l1, xb→x1 dalga boyu l2; faz sınırda sürekli
    const yuzey = (f, x0, xb, x1, y, l1, l2, a1, a2) => {
      const p = [];
      for (let x = x0; x <= x1; x += 1.5) {
        const ph = x <= xb ? (x - x0) / l1 : (xb - x0) / l1 + (x - xb) / l2;
        p.push([x, y - (x <= xb ? a1 : a2) * Math.sin(2 * Math.PI * ph)]);
      }
      return f.polyline(p, "plot");
    };
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    // dalga boyu ölçüsü: etiket ölçünün sağında (dar ölçüde uç çizgilerine binmez)
    const lamDim = (f, x1, x2, y, s) => f.dimH(x1, x2, y, "", true, true) + f.text(x2 + 6, y, s, { a: "start", cls: "mut", halo: true });

    // k1 dalga leğeni (üstten): derin → sığ (cam levha)
    function legenFig(f, v) {
      const W = 340, x = 20, w = 300, y = 36, h = 104, sc = w / (v.L1 + v.L2), xb = x + v.L1 * sc;
      const s = f.svg(W, 196);
      s.add(f.suDalgaLegeni({ x, y, w, h, xb, lam1: v.lam1 * sc, lam2: v.A2 * sc, aci1: 0, lamEt1: "λ₁ = " + f.n(v.lam1) + " cm", et1: FC(f, "derin", "deep", "tief"), et2: FC(f, "sığ: v₂ = ", "shallow: v₂ = ", "flach: v₂ = ") + f.n(v.v2) + " cm/s", etKutu: true }));
      s.add(f.rect(x - 8, y + 6, 6, h - 12, "obj"), et(f, x - 4, 14, FC(f, "üreteç: f = ", "generator: f = ", "Erreger: f = ") + f.n(v.f) + " Hz", { a: "start" }));
      s.add(f.dimH(x, xb, y + h + 34, "L₁ = " + f.n(v.L1) + " cm", true, true), f.dimH(xb, x + w, y + h + 34, "L₂ = " + f.n(v.L2) + " cm", true, true));
      return s;
    }
    // k2 açık deniz → kumsal (yandan): periyot T, derin bölge dalga boyu λ₁
    function denizFig(f, v) {
      const W = 340, x0 = 14, x1 = 300, ys = 74, sc = (x1 - x0) / (v.L1 + v.L2), xb = x0 + v.L1 * sc, yd = 172, yg = 104;
      const s = f.svg(W, 196);
      s.add(f.poly([[x0, ys], [x1, ys], [x1, yg], [xb + 8, yg], [xb - 10, yd], [x0, yd]], "liq"));
      s.add(f.poly([[x0, yd], [xb - 10, yd], [xb + 8, yg], [x1, yg], [W - 8, ys - 10], [W - 8, 192], [x0, 192]], "liq2"), f.polyline([[x0, yd], [xb - 10, yd], [xb + 8, yg], [x1, yg], [W - 8, ys - 10]]));
      s.add(yuzey(f, x0, xb, x1, ys, v.lam1 * sc, v.A2 * sc, 7, 3));
      const c1 = x0 + v.lam1 * sc * 1.25;
      s.add(lamDim(f, c1, c1 + v.lam1 * sc, ys + 22, "λ₁ = " + f.n(v.lam1) + " m"));
      s.add(f.dimH(x0, xb, 40, "L₁ = " + f.n(v.L1) + " m", false, true), f.dimH(xb, x1, 20, "L₂ = " + f.n(v.L2) + " m", false, true));
      s.add(et(f, x0 + 6, 132, "T = " + f.n(v.T) + " s", { a: "start" }), et(f, (x0 + xb) / 2 + 20, 156, FC(f, "derin", "deep", "tief"), { cls: "mut" }));
      s.add(et(f, W - 12, 183, FC(f, "sığ: v₂ = ", "shallow: v₂ = ", "flach: v₂ = ") + f.n(v.v2) + " m/s", { a: "end" }));
      return s;
    }
    // k3 havuz: sığ çocuk bölümünden derin bölüme (yandan)
    function havuzFig(f, v) {
      const W = 340, x0 = 40, x1 = 316, ys = 70, sc = (x1 - x0) / (v.L1 + v.L2), xb = x0 + v.L1 * sc, y1 = ys + 30, y2 = ys + 96;
      const s = f.svg(W, 220);
      s.add(f.poly([[x0 - 26, ys], [x1, ys], [x1, y2], [xb + 16, y2], [xb - 4, y1], [x0 - 26, y1]], "liq"));
      s.add(f.polyline([[x0 - 26, ys - 10], [x0 - 26, y1], [xb - 4, y1], [xb + 16, y2], [x1, y2], [x1, ys - 10]], "ln thick"));
      s.add(yuzey(f, x0 - 14, xb, x1, ys, v.lam1 * sc, v.A2 * sc, 4, 4));
      s.add(f.kisi(x0 - 12, y1, 56, 1), f.line(x0 - 2, y1 - 30, x0 - 2, ys + 8, "ln thick"));
      s.add(et(f, x0 - 12, y1 - 66, FC(f, "çocuk", "child", "Kind"), { cls: "mut" }), et(f, 120, 14, FC(f, "çocuk ", "the child makes ", "das Kind erzeugt ") + f.n(v.N) + FC(f, " dalgayı " + f.n(v.tt) + " s'de oluşturuyor", " waves in " + f.n(v.tt) + " s", " Wellen in " + f.n(v.tt) + " s"), { a: "start" }));
      const c1 = x0 - 14 + v.lam1 * sc * 0.25 + v.lam1 * sc;
      s.add(lamDim(f, c1, c1 + v.lam1 * sc, ys - 22, "λ₁ = " + f.n(v.lam1) + " m"));
      s.add(et(f, (xb + x1) / 2 + 8, y2 - 14, FC(f, "derin: v₂ = ", "deep: v₂ = ", "tief: v₂ = ") + f.n(v.v2) + " m/s"), et(f, (x0 + xb) / 2 + 10, y1 + 12, FC(f, "sığ", "shallow", "flach"), { cls: "mut" }));
      s.add(f.dimH(x0, xb, y2 + 26, "L₁ = " + f.n(v.L1) + " m", true, true), f.dimH(xb, x1, y2 + 26, "L₂ = " + f.n(v.L2) + " m", true, true));
      return s;
    }
    // k4 göl (üstten): şamandıra, ardışık 5 tepe arası D, kıyıda sazlık sığlık
    function golFig(f, v) {
      const W = 340, x = 14, w = 300, y = 58, h = 110, sc = w / (v.L1 + v.L2), xb = x + v.L1 * sc, l1 = v.lam1 * sc, l2 = v.A2 * sc;
      const s = f.svg(W, 240);
      s.add(f.rect(x, y, xb - x, h, "liq"), f.rect(xb, y, x + w - xb, h, "thead"), f.rect(x + w, y, W - x - w - 4, h, "liq2"), f.line(x + w, y, x + w, y + h), f.line(xb, y, xb, y + h, "dash"));
      const fr = [];
      for (let k = 0; ; k++) { const xx = xb - l1 / 2 - k * l1; if (xx < x + 4) break; fr.push(xx); s.add(f.line(xx, y + 2, xx, y + h - 2, "acc")); }
      for (let xx = xb + l2 / 2; xx < x + w - 2; xx += l2) s.add(f.line(xx, y + 2, xx, y + h - 2, "acc"));
      fr.sort((a, b) => a - b);
      const bx = fr[0] + l1 / 2;
      s.add(f.circle(bx, y + h - 14, 6, "obj"), et(f, bx - 8, y + h + 14, FC(f, "şamandıra", "buoy", "Boje"), { cls: "mut", a: "start" }));
      s.add(f.dimH(fr[0], fr[4], y - 12, "D = " + f.n(v.D) + FC(f, " m (5 tepe)", " m (5 crests)", " m (5 Kämme)"), false, true));
      s.add(et(f, xb - 6, y + h + 14, FC(f, "derin göl", "deep lake", "tiefer See"), { cls: "mut", a: "end" }), et(f, W - 6, y + h + 32, FC(f, "sığ sazlık: v₂ = ", "shallow reeds: v₂ = ", "flaches Schilf: v₂ = ") + f.n(v.v2) + " m/s", { a: "end" }));
      s.add(f.dimH(x, xb, y + h + 50, "L₁ = " + f.n(v.L1) + " m", true, true), f.dimH(xb, x + w, y - 12, "L₂ = " + f.n(v.L2) + " m", false, true));
      s.add(et(f, x, 12, FC(f, "şamandıra dakikada ", "the buoy bobs ", "Boje: ") + f.n(v.N) + FC(f, " kez iner-çıkar", " times per minute", " Auf- und Abbewegungen pro Minute"), { a: "start" }));
      return s;
    }
    // k5 dalga kanalı (yandan): piston üreteç, derin bölüm → rampa → sığ bölüm
    function kanalFig(f, v) {
      const W = 340, x0 = 40, x1 = 316, ys = 64, sc = (x1 - x0) / (v.L1 + v.L2), xb = x0 + v.L1 * sc, yd = ys + 80, yh = ys + 34;
      const s = f.svg(W, 190);
      s.add(f.poly([[x0 - 18, ys], [x1, ys], [x1, yh], [xb + 10, yh], [xb - 10, yd], [x0 - 18, yd]], "liq"));
      s.add(f.poly([[xb - 10, yd], [xb + 10, yh], [x1, yh], [x1, yd]], "liq2"), f.rect(x0 - 22, ys - 24, W - 2 * (x0 - 22) - 2, yd - ys + 26, "ghost"));
      s.add(f.rect(x0 - 18, ys - 14, 8, yd - ys + 12, "obj"), f.arrow(x0 - 30, ys - 20, x0 - 2, ys - 20, "ln", 6), f.arrow(x0 - 2, ys - 20, x0 - 30, ys - 20, "ln", 6));
      s.add(yuzey(f, x0 - 10, xb, x1, ys, v.lam1 * sc, v.A2 * sc, 4, 3));
      const c1 = x0 - 10 + v.lam1 * sc * 2.25;
      s.add(lamDim(f, c1, c1 + v.lam1 * sc, ys + 22, "λ₁ = " + f.n(v.lam1) + " cm"));
      s.add(et(f, x0 - 22, 14, FC(f, "piston üreteç", "piston generator", "Kolbenerreger"), { a: "start", cls: "mut" }), et(f, W - 10, 14, FC(f, "sığ: v₂ = ", "shallow: v₂ = ", "flach: v₂ = ") + f.n(v.v2) + " cm/s", { a: "end" }));
      s.add(f.dimH(x0, xb, yd + 18, "L₁ = " + f.n(v.L1) + " cm", true, true), f.dimH(xb, x1, yd + 18, "L₂ = " + f.n(v.L2) + " cm", true, true));
      return s;
    }

    const soru1 = (tr, en, de, u, d) => ({ text: L3(tr, en, de), unit: u, decimals: d });
    QB.add({
      id: "yazili-dalga-derin-sig-gecis", subject: "fizik", topic: "dalga", grade: 10, level: 2,
      aile: "dalga-derin-sig-gecis", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.10.4.5",
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "A1", decimals: 1,
          text: L3("Birinci bölgede dalgaların yayılma sürati kaçtır?", "What is the speed of the waves in the first region?", "Wie groß ist die Ausbreitungsgeschwindigkeit der Wellen im ersten Bereich?"),
          partial: [{ points: 1, text: L3("v = λ·f bağıntısını yazar.", "Writes v = λ·f.", "Schreibt v = λ·f.") }],
          solution: L3("v₁ = λ₁·f = {lam1}·{f:2} = {A1:1}", "v₁ = λ₁·f = {lam1}·{f:2} = {A1:1}", "v₁ = λ₁·f = {lam1}·{f:2} = {A1:1}") },
        { kind: "number", points: 2, unit: "m", answer: "A2", decimals: 1,
          text: L3("İkinci bölgede dalgaların dalga boyu kaçtır?", "What is the wavelength of the waves in the second region?", "Wie groß ist die Wellenlänge der Wellen im zweiten Bereich?"),
          partial: [{ points: 1, text: L3("Frekansın ikinci bölgede değişmediğini kullanır.", "Uses the fact that the frequency does not change in the second region.", "Nutzt, dass sich die Frequenz im zweiten Bereich nicht ändert.") }],
          solution: L3("Frekansı kaynak belirler, değişmez (f = {f:2} Hz): λ₂ = v₂ / f = {v2} / {f:2} = {A2:1}", "The frequency is set by the source and does not change (f = {f:2} Hz): λ₂ = v₂ / f = {v2} / {f:2} = {A2:1}", "Die Frequenz wird von der Quelle bestimmt und ändert sich nicht (f = {f:2} Hz): λ₂ = v₂ / f = {v2} / {f:2} = {A2:1}") },
        { kind: "number", points: 3, unit: "s", answer: "A3", decimals: 1,
          text: L3("Bir dalga tepesi üreteçten çıktıktan kaç s sonra ikinci bölgenin sonuna ulaşır?", "How many seconds after leaving the source does a wave crest reach the end of the second region?", "Wie viele Sekunden, nachdem ein Wellenkamm die Quelle verlassen hat, erreicht er das Ende des zweiten Bereichs?"),
          partial: [{ points: 1, text: L3("Birinci bölgedeki süreyi t₁ = L₁ / v₁ ile bulur.", "Finds the time in the first region from t₁ = L₁ / v₁.", "Bestimmt die Zeit im ersten Bereich mit t₁ = L₁ / v₁.") }, { points: 1, text: L3("İkinci bölgedeki süreyi t₂ = L₂ / v₂ ile bulur.", "Finds the time in the second region from t₂ = L₂ / v₂.", "Bestimmt die Zeit im zweiten Bereich mit t₂ = L₂ / v₂.") }],
          solution: L3("t = L₁ / v₁ + L₂ / v₂ = {L1} / {v1:2} + {L2} / {v2} = {=L1/v1:2} + {=L2/v2:2} = {A3:2} s", "t = L₁ / v₁ + L₂ / v₂ = {L1} / {v1:2} + {L2} / {v2} = {=L1/v1:2} + {=L2/v2:2} = {A3:2} s", "t = L₁ / v₁ + L₂ / v₂ = {L1} / {v1:2} + {L2} / {v2} = {=L1/v1:2} + {=L2/v2:2} = {A3:2} s") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Dalga sığ suya geçince yavaşladığı için frekansı da azalır; dalga boyu ise aynı kalır.” diyor. Bu görüşe katılıp katılmadığınızı, frekansı neyin belirlediğini ve 2. maddedeki sonucunuzu kullanarak açıklayınız.",
            "A classmate says: “When the wave enters shallow water it slows down, so its frequency decreases too; the wavelength stays the same.” Explain whether you agree, using what determines the frequency and your result from part 2.",
            "Ein Mitschüler sagt: „Wenn die Welle ins flache Wasser kommt, wird sie langsamer, deshalb nimmt auch ihre Frequenz ab; die Wellenlänge bleibt gleich.“ Erkläre mit dem, was die Frequenz bestimmt, und mit deinem Ergebnis aus Teil 2, ob du zustimmst."),
          model: L3("Katılmam. Frekansı dalgayı üreten kaynak belirler; dalga bir bölgeden ötekine geçerken her saniye sınıra gelen tepe sayısı kadar tepe öbür bölgeye geçer, bu yüzden frekans değişmez. Değişen sürattir: su dalgalarının sürati derinliğe bağlıdır, sığ suda azalır. λ = v / f olduğundan dalga boyu süratle aynı oranda değişir: bu soruda λ₁ = {lam1:2} iken λ₂ = {A2:1} olur ({if:v2 < v1|sürat azaldı, dalga boyu kısaldı|sürat arttı, dalga boyu uzadı}).",
            "I disagree. The frequency is set by the source that makes the waves; as many crests pass into the next region each second as arrive at the boundary, so the frequency does not change. What changes is the speed: the speed of water waves depends on the depth and is smaller in shallow water. Since λ = v / f, the wavelength changes in the same ratio as the speed: here λ₁ = {lam1:2} and λ₂ = {A2:1} ({if:v2 < v1|the speed decreased, the wavelength became shorter|the speed increased, the wavelength became longer}).",
            "Ich stimme nicht zu. Die Frequenz wird von der Quelle bestimmt, die die Wellen erzeugt; in jeder Sekunde laufen so viele Kämme in den nächsten Bereich, wie an der Grenze ankommen, deshalb ändert sich die Frequenz nicht. Es ändert sich die Geschwindigkeit: Sie hängt bei Wasserwellen von der Tiefe ab und ist im flachen Wasser kleiner. Wegen λ = v / f ändert sich die Wellenlänge im selben Verhältnis wie die Geschwindigkeit: hier ist λ₁ = {lam1:2} und λ₂ = {A2:1} ({if:v2 < v1|die Geschwindigkeit nahm ab, die Wellenlänge wurde kürzer|die Geschwindigkeit nahm zu, die Wellenlänge wurde länger})."),
          rubric: [
            { points: 1, text: L3("Görüşe katılmadığını belirtir.", "States disagreement.", "Gibt an, nicht zuzustimmen.") },
            { points: 1, text: L3("Frekansın kaynağa bağlı olduğunu, bölge değişince değişmediğini söyler.", "Says that the frequency depends on the source and does not change between regions.", "Sagt, dass die Frequenz von der Quelle abhängt und sich beim Übergang nicht ändert.") },
            { points: 2, text: L3("Süratin derinliğe bağlı olduğunu ve λ = v / f ile dalga boyunun değiştiğini kendi sonucuyla gösterir.", "Shows with the result obtained that the speed depends on the depth and the wavelength changes according to λ = v / f.", "Zeigt mit dem eigenen Ergebnis, dass die Geschwindigkeit von der Tiefe abhängt und sich die Wellenlänge nach λ = v / f ändert.") },
          ] },
      ],
      scenarios: [
        { // k1 laboratuvar dalga leğeni (üstten): derin → sığ (cam levha), f üreteçten
          vars: { f: { values: [8, 10, 12, 15] }, lam1: { values: [2, 2.5, 3] }, v2: { values: [12, 15, 18] }, L1: { values: [15, 18, 20] }, L2: { values: [10, 12] },
            v1: "lam1 * f", A1: "lam1 * f", A2: "v2 / f", A3: "L1 / (lam1 * f) + L2 / v2" },
          where: ["v2 <= 0.75 * lam1 * f", "v2 >= 0.4 * lam1 * f"],
          figure: (v, f) => legenFig(f, v),
          text: L3("Bir dalga leğeninin sol kenarındaki düz çubuk üreteç, frekansı {f} Hz olan doğrusal su dalgaları oluşturuyor. Leğenin sağ bölümüne bir cam levha konarak su sığlaştırılmıştır. Derin bölümün genişliği L₁ = {L1} cm, sığ bölümünki L₂ = {L2} cm'dir. Derin bölümde dalga boyu λ₁ = {lam1} cm ölçülüyor; sığ bölümde dalgaların sürati v₂ = {v2} cm/s'dir. Buna göre aşağıdaki soruları cevaplayınız.",
            "A straight bar generator at the left edge of a ripple tank makes straight water waves with a frequency of {f} Hz. A glass plate has been placed in the right part of the tank to make the water shallow. The deep part is L₁ = {L1} cm wide and the shallow part L₂ = {L2} cm. In the deep part the wavelength is measured as λ₁ = {lam1} cm; in the shallow part the waves travel at v₂ = {v2} cm/s. Answer the following questions.",
            "Ein gerader Stab-Erreger am linken Rand einer Wellenwanne erzeugt gerade Wasserwellen mit der Frequenz {f} Hz. Im rechten Teil der Wanne liegt eine Glasplatte, sodass das Wasser dort flach ist. Der tiefe Teil ist L₁ = {L1} cm breit, der flache L₂ = {L2} cm. Im tiefen Teil misst man die Wellenlänge λ₁ = {lam1} cm; im flachen Teil laufen die Wellen mit v₂ = {v2} cm/s. Beantworte die folgenden Fragen."),
          parts: [{ unit: "cm/s" }, { unit: "cm" }, { decimals: 2 }, {}],
        },
        { // k2 açık deniz → kumsal sığlığı (yandan): periyot verilir
          vars: { i: { values: [1, 2, 3] }, T: "pick(i, 6, 8, 10)", lam1: "pick(i, 56, 100, 156)", v2: { values: [3, 4, 5] }, L1: { values: [300, 400, 500] }, L2: { values: [40, 50, 60] },
            f: "1 / T", v1: "lam1 / T", A1: "lam1 / T", A2: "v2 * T", A3: "L1 * T / lam1 + L2 / v2" },
          where: ["v2 * T * 286 / (L1 + L2) >= 8"],
          figure: (v, f) => denizFig(f, v),
          text: L3("Açık denizde oluşan dalgalar bir kumsala doğru ilerliyor. Derin sularda dalga boyu λ₁ = {lam1} m, dalgaların periyodu T = {T} s'dir. Derin bölgenin genişliği L₁ = {L1} m'dir; ardından kıyıya kadar L₂ = {L2} m uzunluğunda sığ bir kum seti başlıyor ve bu sığlıkta dalgaların sürati v₂ = {v2} m/s'ye düşüyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "Waves formed on the open sea move towards a beach. In deep water the wavelength is λ₁ = {lam1} m and the period of the waves is T = {T} s. The deep region is L₁ = {L1} m wide; then a shallow sandbank L₂ = {L2} m long stretches to the shore, and over it the speed of the waves drops to v₂ = {v2} m/s. Answer the following questions.",
            "Auf offener See entstandene Wellen laufen auf einen Strand zu. Im tiefen Wasser beträgt die Wellenlänge λ₁ = {lam1} m, die Periode der Wellen T = {T} s. Der tiefe Bereich ist L₁ = {L1} m breit; danach folgt bis zum Ufer eine L₂ = {L2} m lange flache Sandbank, über der die Geschwindigkeit der Wellen auf v₂ = {v2} m/s sinkt. Beantworte die folgenden Fragen."),
          parts: [
            Object.assign(soru1("Derin bölgede dalgaların yayılma sürati kaç m/s'dir?", "What is the speed of the waves in the deep region, in m/s?", "Wie groß ist die Geschwindigkeit der Wellen im tiefen Bereich, in m/s?", "m/s", 1),
              { solution: L3("f = 1/T olduğundan v₁ = λ₁ / T = {lam1} / {T} = {A1:1} m/s", "Since f = 1/T, v₁ = λ₁ / T = {lam1} / {T} = {A1:1} m/s", "Wegen f = 1/T gilt v₁ = λ₁ / T = {lam1} / {T} = {A1:1} m/s") }),
            { solution: L3("Periyot (ve frekans) kaynağa bağlıdır, değişmez: λ₂ = v₂·T = {v2}·{T} = {A2:1} m", "The period (and frequency) is set by the source and does not change: λ₂ = v₂·T = {v2}·{T} = {A2:1} m", "Periode (und Frequenz) hängen von der Quelle ab und ändern sich nicht: λ₂ = v₂·T = {v2}·{T} = {A2:1} m") },
            { text: L3("Bir dalga tepesi derin bölgenin başından kıyıya kaç s'de ulaşır?", "How many seconds does a wave crest take from the start of the deep region to the shore?", "Wie viele Sekunden braucht ein Wellenkamm vom Anfang des tiefen Bereichs bis zum Ufer?") }, {}],
        },
        { // k3 havuz: sığ çocuk bölümünden derin bölüme (dalga hızlanır); frekans sayımla
          vars: { N: { values: [10, 12, 15] }, tt: { values: [20, 30] }, lam1: { values: [2, 2.5, 3] }, v2: { values: [3, 3.5, 4] }, L1: { values: [6, 8] }, L2: { values: [10, 12] },
            f: "N / tt", v1: "lam1 * N / tt", A1: "lam1 * N / tt", A2: "v2 * tt / N", A3: "L1 * tt / (lam1 * N) + L2 / v2" },
          where: ["lam1 * N / tt >= 0.9", "lam1 * N / tt <= 2.2", "v2 * tt / N <= 9"],
          figure: (v, f) => havuzFig(f, v),
          text: L3("Bir yüzme havuzunun sığ çocuk bölümünde bir çocuk, elindeki tahtayla suyu düzenli aralıklarla iterek {tt} s'de {N} dalga oluşturuyor. Sığ bölümde dalga boyu λ₁ = {lam1} m'dir. Dalgalar L₁ = {L1} m uzunluğundaki sığ bölümü geçip L₂ = {L2} m uzunluğundaki derin bölüme giriyor; derin bölümde dalgaların sürati v₂ = {v2} m/s'dir. Buna göre aşağıdaki soruları cevaplayınız.",
            "In the shallow children's part of a swimming pool a child pushes the water with a board at regular intervals and makes {N} waves in {tt} s. In the shallow part the wavelength is λ₁ = {lam1} m. The waves cross the shallow part, L₁ = {L1} m long, and enter the deep part, L₂ = {L2} m long, where they travel at v₂ = {v2} m/s. Answer the following questions.",
            "Im flachen Kinderbereich eines Schwimmbeckens drückt ein Kind das Wasser in gleichmäßigen Abständen mit einem Brett und erzeugt {N} Wellen in {tt} s. Im flachen Bereich beträgt die Wellenlänge λ₁ = {lam1} m. Die Wellen durchlaufen den L₁ = {L1} m langen flachen Teil und gelangen in den L₂ = {L2} m langen tiefen Teil, wo sie mit v₂ = {v2} m/s laufen. Beantworte die folgenden Fragen."),
          parts: [
            Object.assign(soru1("Sığ bölümde dalgaların yayılma sürati kaç m/s'dir?", "What is the speed of the waves in the shallow part, in m/s?", "Wie groß ist die Geschwindigkeit der Wellen im flachen Teil, in m/s?", "m/s", 2),
              { solution: L3("f = {N} / {tt} = {f:2} Hz; v₁ = λ₁·f = {lam1}·{f:2} = {A1:2} m/s", "f = {N} / {tt} = {f:2} Hz; v₁ = λ₁·f = {lam1}·{f:2} = {A1:2} m/s", "f = {N} / {tt} = {f:2} Hz; v₁ = λ₁·f = {lam1}·{f:2} = {A1:2} m/s") }),
            { text: L3("Derin bölümde dalga boyu kaç m'dir?", "What is the wavelength in the deep part, in m?", "Wie groß ist die Wellenlänge im tiefen Teil, in m?") },
            { text: L3("Çocuğun oluşturduğu bir dalga tepesi kaç s sonra havuzun derin ucundaki duvara ulaşır?", "How many seconds after the child makes it does a wave crest reach the wall at the deep end?", "Nach wie vielen Sekunden erreicht ein vom Kind erzeugter Wellenkamm die Wand am tiefen Ende?") }, {}],
        },
        { // k4 göl (üstten): şamandıra dakikada N kez iner-çıkar, 5 tepe arası D; kıyıda sazlık sığlık
          vars: { N: { values: [20, 24, 30] }, D: { values: [24, 32, 40] }, v2: { values: [1.2, 1.5, 1.8] }, L1: { values: [40, 60] }, L2: { values: [10, 15] },
            f: "N / 60", lam1: "D / 4", v1: "D / 4 * N / 60", A1: "D / 4 * N / 60", A2: "v2 * 60 / N", A3: "L1 / (D / 4 * N / 60) + L2 / v2" },
          where: ["v2 <= 0.7 * D / 4 * N / 60", "L1 >= 4.7 * D / 4"],
          figure: (v, f) => golFig(f, v),
          text: L3("Rüzgâr, derin bir gölde düz cepheli dalgalar oluşturuyor. Gölde yüzen bir şamandıra dakikada {N} kez iniş-çıkış yapıyor; bir fotoğrafta ardışık 5 dalga tepesi arasındaki uzaklık D = {D} m ölçülüyor. Dalgalar L₁ = {L1} m genişliğindeki derin bölgeden sonra kıyıdaki L₂ = {L2} m genişliğindeki sığ sazlığa giriyor; sazlıkta dalgaların sürati v₂ = {v2} m/s'dir. Buna göre aşağıdaki soruları cevaplayınız.",
            "The wind produces straight-fronted waves on a deep lake. A buoy floating on the lake bobs up and down {N} times a minute; in a photograph the distance between 5 successive wave crests is measured as D = {D} m. After the deep region, L₁ = {L1} m wide, the waves enter the shallow reeds at the shore, L₂ = {L2} m wide, where they travel at v₂ = {v2} m/s. Answer the following questions.",
            "Der Wind erzeugt auf einem tiefen See Wellen mit geraden Fronten. Eine Boje auf dem See bewegt sich {N}-mal pro Minute auf und ab; auf einem Foto misst man zwischen 5 aufeinanderfolgenden Wellenkämmen den Abstand D = {D} m. Nach dem L₁ = {L1} m breiten tiefen Bereich laufen die Wellen in das L₂ = {L2} m breite flache Schilf am Ufer, wo sie sich mit v₂ = {v2} m/s ausbreiten. Beantworte die folgenden Fragen."),
          parts: [
            Object.assign(soru1("Derin bölgede dalgaların yayılma sürati kaç m/s'dir?", "What is the speed of the waves in the deep region, in m/s?", "Wie groß ist die Geschwindigkeit der Wellen im tiefen Bereich, in m/s?", "m/s", 2),
              { solution: L3("5 tepe arasında 4 dalga boyu vardır: λ₁ = {D} / 4 = {lam1:1} m; f = {N} / 60 = {f:2} Hz; v₁ = λ₁·f = {A1:2} m/s", "There are 4 wavelengths between 5 crests: λ₁ = {D} / 4 = {lam1:1} m; f = {N} / 60 = {f:2} Hz; v₁ = λ₁·f = {A1:2} m/s", "Zwischen 5 Kämmen liegen 4 Wellenlängen: λ₁ = {D} / 4 = {lam1:1} m; f = {N} / 60 = {f:2} Hz; v₁ = λ₁·f = {A1:2} m/s") }),
            { text: L3("Sazlıkta dalgaların dalga boyu kaç m'dir?", "What is the wavelength of the waves in the reeds, in m?", "Wie groß ist die Wellenlänge der Wellen im Schilf, in m?"), decimals: 2 },
            { text: L3("Bir dalga tepesi derin bölgenin başından kıyıya kaç s'de ulaşır?", "How many seconds does a wave crest take from the start of the deep region to the shore?", "Wie viele Sekunden braucht ein Wellenkamm vom Anfang des tiefen Bereichs bis zum Ufer?") }, {}],
        },
        { // k5 dalga kanalı (yandan): sürat süre ölçümünden; bu kez frekans istenir (ters soru)
          vars: { L1: { values: [60, 80, 90] }, t5: { values: [2, 2.5, 3] }, lam1: { values: [4, 5, 6] }, v2: { values: [12, 15, 18] }, L2: { values: [30, 40] },
            v1: "L1 / t5", f: "L1 / t5 / lam1", A1: "L1 / t5 / lam1", A2: "v2 * lam1 * t5 / L1", A3: "t5 + L2 / v2" },
          where: ["v2 <= 0.75 * L1 / t5", "v2 >= 0.4 * L1 / t5"],
          figure: (v, f) => kanalFig(f, v),
          text: L3("Cam duvarlı bir dalga kanalının sol ucundaki piston üreteç ileri-geri hareket ederek düzenli dalgalar oluşturuyor. Kanalın L₁ = {L1} cm uzunluğundaki derin bölümünde bir dalga tepesinin bu yolu {t5} s'de aldığı ve dalga boyunun λ₁ = {lam1} cm olduğu ölçülüyor. Derin bölümün ardından bir rampa, L₂ = {L2} cm uzunluğunda sığ bir bölüme çıkıyor; sığ bölümde dalgaların sürati v₂ = {v2} cm/s'dir. Buna göre aşağıdaki soruları cevaplayınız.",
            "A piston generator at the left end of a glass-walled wave flume moves back and forth and makes regular waves. In the deep section of the flume, L₁ = {L1} cm long, a wave crest is measured to cover this distance in {t5} s, and the wavelength is λ₁ = {lam1} cm. After the deep section a ramp leads up to a shallow section L₂ = {L2} cm long, where the waves travel at v₂ = {v2} cm/s. Answer the following questions.",
            "Ein Kolbenerreger am linken Ende einer Wellenrinne mit Glaswänden bewegt sich hin und her und erzeugt gleichmäßige Wellen. Im L₁ = {L1} cm langen tiefen Abschnitt misst man, dass ein Wellenkamm diese Strecke in {t5} s zurücklegt und die Wellenlänge λ₁ = {lam1} cm beträgt. Nach dem tiefen Abschnitt führt eine Rampe zu einem L₂ = {L2} cm langen flachen Abschnitt, in dem die Wellen mit v₂ = {v2} cm/s laufen. Beantworte die folgenden Fragen."),
          parts: [
            Object.assign(soru1("Piston üretecin frekansı kaç Hz'dir?", "What is the frequency of the piston generator, in Hz?", "Wie groß ist die Frequenz des Kolbenerregers, in Hz?", "Hz", 2),
              { partial: [{ points: 1, text: L3("Derin bölümdeki sürati v₁ = L₁ / t ile bulur.", "Finds the speed in the deep section from v₁ = L₁ / t.", "Bestimmt die Geschwindigkeit im tiefen Abschnitt mit v₁ = L₁ / t.") }],
                solution: L3("v₁ = L₁ / t = {L1} / {t5} = {v1:1} cm/s; f = v₁ / λ₁ = {v1:1} / {lam1} = {A1:2} Hz", "v₁ = L₁ / t = {L1} / {t5} = {v1:1} cm/s; f = v₁ / λ₁ = {v1:1} / {lam1} = {A1:2} Hz", "v₁ = L₁ / t = {L1} / {t5} = {v1:1} cm/s; f = v₁ / λ₁ = {v1:1} / {lam1} = {A1:2} Hz") }),
            { unit: "cm", text: L3("Sığ bölümde dalgaların dalga boyu kaç cm'dir?", "What is the wavelength of the waves in the shallow section, in cm?", "Wie groß ist die Wellenlänge der Wellen im flachen Abschnitt, in cm?"), decimals: 2 },
            { text: L3("Bir dalga tepesi derin bölümün başından kanalın sonuna kaç s'de ulaşır?", "How many seconds does a wave crest take from the start of the deep section to the end of the flume?", "Wie viele Sekunden braucht ein Wellenkamm vom Anfang des tiefen Abschnitts bis zum Ende der Rinne?"), decimals: 2,
              solution: L3("t = t₁ + L₂ / v₂ = {t5} + {L2} / {v2} = {A3:2} s", "t = t₁ + L₂ / v₂ = {t5} + {L2} / {v2} = {A3:2} s", "t = t₁ + L₂ / v₂ = {t5} + {L2} / {v2} = {A3:2} s") }, {}],
        },
      ],
    });
  }
})();
