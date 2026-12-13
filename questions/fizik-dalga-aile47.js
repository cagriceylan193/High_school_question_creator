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
  // ---------- yazili-dalga-atma-yansima-iletim (zor) ----------
  {
    const { FC, L3 } = QB.ORTAK;
    // ip/yay parçası: x1→x2, y denge çizgisi; atmalar [{x, A, s}] Gauss biçimli
    const ip = (f, x1, x2, y, cls, atm = []) => {
      const p = [];
      for (let x = x1; x <= x2 + 0.01; x += 2) { let d = 0; for (const a of atm) d += a.A * Math.exp(-(((x - a.x) / (a.s || 12)) ** 2)); p.push([x, y - d]); }
      return f.polyline(p, cls);
    };
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const ok = (f, x, y, yon) => f.arrow(x - yon * 13, y, x + yon * 13, y, "acc", 7);
    // k1/k2: iki farklı ip/yay eklemi (sol ortamda atma), sağ uç uzakta direğe bağlı
    function eklemFig(f, v, ad1, ad2, kal1, kal2) {
      const W = 340, y = 104, xh = 46, xe = 46 + 170, sc = 150 / v.d, xp = xe - v.d * sc;
      const s = f.svg(W, 190);
      s.add(f.kisi(xh - 16, y + 44, 64, 1), ip(f, xh, xe, y, kal1 ? "ln thick" : "ln", [{ x: xp + 4, A: 22, s: 10 }]), ip(f, xe, W - 22, y, kal2 ? "ln thick" : "ln"));
      s.add(f.rect(W - 22, y - 40, 8, 84, "obj"), f.dot(xe, y, 4), ok(f, xp + 4, y - 40, 1));
      s.add(et(f, (xh + xe) / 2 + 10, y + 22, ad1 + ": v₁ = " + f.n(v.v1) + " m/s"), et(f, W - 32, y - 18, ad2 + ": v₂ = " + f.n(v.v2) + " m/s", { a: "end" }));
      s.add(et(f, xe, y + 40, FC(f, "eklem", "joint", "Verbindung"), { cls: "mut" }), f.dimH(xp + 4, xe, y + 58, "d = " + f.n(v.d) + " m", true, true));
      return s;
    }
    function sabitFig(f, v) { // k3: duvara bağlı ip, ilk atma
      const W = 340, y = 100, xh = 46, xw = 312, sc = (xw - xh) / v.L;
      const s = f.svg(W, 176);
      s.add(f.kisi(xh - 16, y + 44, 64, 1), ip(f, xh, xw, y, "ln thick", [{ x: xh + 26, A: 22, s: 10 }]), f.rect(xw, y - 50, 14, 100, "obj"), f.duvar(xw, y - 50, y + 50, 1));
      s.add(ok(f, xh + 26, y - 40, 1), et(f, (xh + xw) / 2 + 20, y - 18, "v = " + f.n(v.v1) + " m/s"), et(f, xw - 4, y - 62, FC(f, "duvar", "wall", "Wand"), { cls: "mut", a: "end" }));
      s.add(f.dimH(xh, xw, y + 58, "L = " + f.n(v.L) + " m", true, true), et(f, 14, 14, FC(f, "2. atma: Δt = ", "2nd pulse: Δt = ", "2. Puls: Δt = ") + f.n(v.dt) + FC(f, " s sonra", " s later", " s später"), { a: "start" }));
      void sc; return s;
    }
    function serbestFig(f, v) { // k4: düşey çubuktaki hafif halkaya bağlı ip
      const W = 340, y = 96, xh = 46, xr = 306;
      const s = f.svg(W, 176);
      s.add(f.kisi(xh - 16, y + 44, 64, 1), ip(f, xh, xr, y, "ln thick", [{ x: xh + 26, A: 22, s: 10 }]));
      s.add(f.line(xr + 4, y - 56, xr + 4, y + 62, "ln thick"), f.circle(xr + 4, y, 5, "obj"), f.ground(xr - 20, xr + 28, y + 62));
      s.add(ok(f, xh + 26, y - 40, 1), et(f, (xh + xr) / 2 + 20, y - 18, "v = " + f.n(v.v1) + " m/s"), et(f, xr - 2, y - 66, FC(f, "halka", "ring", "Ring"), { cls: "mut", a: "end" }));
      s.add(f.dimH(xh, xr + 4, y + 40, "L = " + f.n(v.L) + " m", true, true));
      return s;
    }
    function agacFig(f, v) { // k5: ağaca bağlı halat, işaret s₀'da
      const W = 340, y = 120, xh = 46, xt = 300, sc = 120 / v.s0, xi = xh + v.s0 * sc;
      const s = f.svg(W, 204);
      s.add(f.rect(xt, y - 70, 14, 110, "liq2"), f.line(xt, y - 70, xt, y + 40), f.line(xt + 14, y - 70, xt + 14, y + 40), f.circle(xt + 7, y - 86, 26, "liq"), f.ground(14, W - 14, y + 40));
      s.add(f.kisi(xh - 16, y + 40, 64, 1), ip(f, xh, xt, y, "ln thick", [{ x: xh + 24, A: 20, s: 10 }]), f.line(xi, y - 8, xi, y + 8, "ln thick"));
      s.add(ok(f, xh + 24, y - 36, 1), et(f, xi, y - 18, FC(f, "işaret", "mark", "Markierung"), { cls: "mut" }), et(f, xt - 26, y - 92, FC(f, "ağaç", "tree", "Baum"), { cls: "mut", a: "end" }));
      s.add(f.dimH(xh, xi, y + 22, "s₀ = " + f.n(v.s0) + " m", true, true), f.dimH(xh, xt, y - 58, "L = ?", false, true));
      return s;
    }

    const opt = [L3("Düz (tepe olarak)", "Upright (as a crest)", "Aufrecht (als Berg)"), L3("Ters (çukur olarak)", "Inverted (as a trough)", "Umgekehrt (als Tal)")];
    const sol1 = (tr, en, de) => ({ solution: L3(tr, en, de) });
    QB.add({
      id: "yazili-dalga-atma-yansima-iletim", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "dalga-atma-yansima", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.10.4.4",
      parts: [
        { kind: "number", points: 2, unit: "s", answer: "A1", decimals: 2,
          text: L3("Atma, elden çıktıktan kaç s sonra eklem noktasına ulaşır?", "How many seconds after leaving the hand does the pulse reach the joint?", "Wie viele Sekunden nach dem Verlassen der Hand erreicht der Puls die Verbindungsstelle?"),
          partial: [{ points: 1, text: L3("t = d / v bağıntısını kullanır.", "Uses t = d / v.", "Verwendet t = d / v.") }],
          solution: L3("t₁ = d / v₁ = {d} / {v1} = {A1:2} s", "t₁ = d / v₁ = {d} / {v1} = {A1:2} s", "t₁ = d / v₁ = {d} / {v1} = {A1:2} s") },
        { kind: "number", points: 3, unit: "m", answer: "A2", decimals: 2,
          text: L3("Atma gönderildikten t = {t} s sonra yansıyan atma ile iletilen atma arasındaki uzaklık kaç m'dir?", "What is the distance between the reflected and the transmitted pulse t = {t} s after the pulse was sent, in m?", "Wie groß ist t = {t} s nach dem Aussenden der Abstand zwischen dem reflektierten und dem durchgelassenen Puls, in m?"),
          partial: [{ points: 1, text: L3("Eklemden sonra geçen süreyi t − t₁ olarak alır.", "Takes the time after the joint as t − t₁.", "Nimmt die Zeit nach der Verbindungsstelle als t − t₁.") }, { points: 1, text: L3("İki atmanın eklemden uzaklıklarını kendi ortamlarının süratleriyle bulur.", "Finds the distances of the two pulses from the joint using the speed of each medium.", "Bestimmt die Abstände der beiden Pulse von der Verbindungsstelle mit der Geschwindigkeit des jeweiligen Mediums.") }],
          solution: L3("Eklemden sonra {=t - A1:2} s geçer. Yansıyan: v₁·{=t - A1:2} = {=v1*(t - A1):2} m geri; iletilen: v₂·{=t - A1:2} = {=v2*(t - A1):2} m ileri; aradaki uzaklık {A2:2} m",
            "{=t - A1:2} s pass after the joint. Reflected: v₁·{=t - A1:2} = {=v1*(t - A1):2} m back; transmitted: v₂·{=t - A1:2} = {=v2*(t - A1):2} m on; distance between them {A2:2} m",
            "Nach der Verbindungsstelle vergehen {=t - A1:2} s. Reflektiert: v₁·{=t - A1:2} = {=v1*(t - A1):2} m zurück; durchgelassen: v₂·{=t - A1:2} = {=v2*(t - A1):2} m weiter; Abstand {A2:2} m") },
        { kind: "select", points: 2, answer: "R", options: opt,
          text: L3("Yansıyan atma, gelen atmaya göre nasıldır?", "How is the reflected pulse compared with the incoming pulse?", "Wie ist der reflektierte Puls im Vergleich zum einlaufenden Puls?"),
          solution: L3("{if:R == 2|Atma sabit uca ya da daha yavaş ilerlediği (ağır) ortama geldiği için ters yansır.|Atma serbest uca ya da daha hızlı ilerlediği (hafif) ortama geldiği için düz yansır.}", "{if:R == 2|The pulse meets a fixed end or a medium in which it travels more slowly (heavier), so it is reflected inverted.|The pulse meets a free end or a medium in which it travels faster (lighter), so it is reflected upright.}", "{if:R == 2|Der Puls trifft auf ein festes Ende oder ein Medium, in dem er langsamer läuft (schwerer), deshalb wird er umgekehrt reflektiert.|Der Puls trifft auf ein freies Ende oder ein Medium, in dem er schneller läuft (leichter), deshalb wird er aufrecht reflektiert.}") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Bir atma yansıdığında her zaman ters döner ve yansıma sırasında sürati de değişir.” diyor. Bu görüşü bu sorudaki duruma göre değerlendiriniz.", "A classmate says: “When a pulse is reflected it is always inverted, and its speed also changes on reflection.” Evaluate this view for the situation in this problem.", "Ein Mitschüler sagt: „Wenn ein Puls reflektiert wird, kehrt er sich immer um, und bei der Reflexion ändert sich auch seine Geschwindigkeit.“ Beurteile diese Aussage für die Situation in dieser Aufgabe."),
          model: L3("Görüşe katılmam. Yansıyan atmanın ters dönüp dönmemesi, atmanın geldiği ucun ya da ortamın özelliğine bağlıdır: sabit uca ya da atmanın daha yavaş ilerlediği ortama gelen atma ters, serbest uca ya da daha hızlı ilerlediği ortama gelen atma düz yansır. Bu soruda yansıyan atma {if:R == 2|terstir|düzdür}. Sürat yansımayla değişmez; sürati ipin ya da yayın türü ve gerginliği (ortam) belirler. Yansıyan atma geldiği ortamda yine {v1} m/s ile ilerler.",
            "I disagree. Whether the reflected pulse is inverted depends on the end or medium it meets: a pulse meeting a fixed end or a medium in which it travels more slowly is reflected inverted; one meeting a free end or a medium in which it travels faster is reflected upright. In this problem the reflected pulse is {if:R == 2|inverted|upright}. Reflection does not change the speed; the speed is set by the type and tension of the rope or spring (the medium). The reflected pulse still travels at {v1} m/s in its own medium.",
            "Ich stimme nicht zu. Ob der reflektierte Puls umgekehrt ist, hängt vom Ende oder Medium ab, auf das er trifft: Trifft er auf ein festes Ende oder ein Medium, in dem er langsamer läuft, wird er umgekehrt reflektiert; an einem freien Ende oder in einem Medium, in dem er schneller läuft, aufrecht. In dieser Aufgabe ist der reflektierte Puls {if:R == 2|umgekehrt|aufrecht}. Die Reflexion ändert die Geschwindigkeit nicht; sie wird von Art und Spannung des Seils oder der Feder (dem Medium) bestimmt. Der reflektierte Puls läuft in seinem Medium weiterhin mit {v1} m/s."),
          rubric: [
            { points: 1, text: L3("Her yansımada ters dönme olmadığını belirtir.", "States that a pulse is not inverted on every reflection.", "Gibt an, dass ein Puls nicht bei jeder Reflexion umgekehrt wird.") },
            { points: 1, text: L3("Ters/düz yansıma koşulunu bu sorudaki uca ya da ortama uygular.", "Applies the condition for inverted/upright reflection to the end or medium in this problem.", "Wendet die Bedingung für umgekehrte/aufrechte Reflexion auf das Ende bzw. Medium dieser Aufgabe an.") },
            { points: 2, text: L3("Süratin ortama bağlı olduğunu ve yansımayla değişmediğini söyler.", "Says that the speed depends on the medium and does not change on reflection.", "Sagt, dass die Geschwindigkeit vom Medium abhängt und sich bei der Reflexion nicht ändert.") },
          ] },
      ],
      scenarios: [
        { // k1 ince (hafif) yay → kalın (ağır) yay: iletilen yavaş, yansıyan ters
          vars: { d: { values: [1.2, 1.5, 1.8] }, v1: { values: [2.4, 3] }, v2: { values: [1.2, 1.5, 1.8] }, t: { values: [0.8, 1, 1.2] },
            R: "2", A1: "d / v1", A2: "(v1 + v2) * (t - d / v1)" },
          where: ["v2 <= 0.7 * v1", "t >= d / v1 + 0.15", "v1 * (t - d / v1) <= d - 0.1"],
          figure: (v, f) => eklemFig(f, v, FC(f, "ince yay", "thin spring", "dünne Feder"), FC(f, "kalın yay", "thick spring", "dicke Feder"), false, true),
          text: L3("Yatay bir masa üzerinde ince bir yay, kalın ve daha ağır bir yaya eklenmiştir; kalın yayın öbür ucu uzaktaki bir direğe bağlıdır. Bir öğrenci ince yayın ucundan tek bir atma gönderiyor. Atma ince yayda v₁ = {v1} m/s, kalın yayda v₂ = {v2} m/s süratle ilerliyor. Atmanın merkezi başlangıçta eklemden d = {d} m uzaktadır. Atma ekleme ulaşınca bir kısmı yansıyor, bir kısmı kalın yaya geçiyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "On a horizontal table a thin spring is joined to a thicker, heavier spring; the far end of the thick spring is tied to a distant post. A student sends a single pulse from the end of the thin spring. The pulse travels at v₁ = {v1} m/s on the thin spring and at v₂ = {v2} m/s on the thick spring. At the start the centre of the pulse is d = {d} m from the joint. When the pulse reaches the joint, part of it is reflected and part passes into the thick spring. Answer the following questions.",
            "Auf einem waagerechten Tisch ist eine dünne Feder mit einer dickeren, schwereren Feder verbunden; das andere Ende der dicken Feder ist an einem entfernten Pfosten befestigt. Ein Schüler sendet vom Ende der dünnen Feder einen einzelnen Puls. Der Puls läuft auf der dünnen Feder mit v₁ = {v1} m/s, auf der dicken mit v₂ = {v2} m/s. Zu Beginn ist die Mitte des Pulses d = {d} m von der Verbindungsstelle entfernt. An der Verbindungsstelle wird ein Teil reflektiert, ein Teil läuft in die dicke Feder weiter. Beantworte die folgenden Fragen."),
        },
        { // k2 kalın halat → ince ip: iletilen hızlı, yansıyan düz
          vars: { d: { values: [3, 4, 5] }, v1: { values: [4, 5] }, v2: { values: [8, 10, 12] }, t: { values: [1.2, 1.5, 1.8] }, L2: { values: [8, 10] },
            R: "1", A1: "d / v1", A2: "(v1 + v2) * (t - d / v1)" },
          where: ["t >= d / v1 + 0.15", "v1 * (t - d / v1) <= d - 0.2", "v2 * (t - d / v1) <= L2 - 0.5"],
          figure: (v, f) => eklemFig(f, v, FC(f, "halat", "rope", "Tau"), FC(f, "ince ip", "thin cord", "dünne Schnur"), true, false),
          text: L3("Spor salonunda kalın ve ağır bir halatın ucuna {L2} m uzunluğunda ince, hafif bir ip eklenmiş; ipin öbür ucu bir direğe bağlanmıştır. Bir sporcu halatın ucunu bir kez sallayarak tek bir atma oluşturuyor. Atma halatta v₁ = {v1} m/s, ince ipte v₂ = {v2} m/s süratle ilerliyor; atmanın merkezi başlangıçta eklemden d = {d} m uzaktadır. Atma ekleme ulaşınca bir kısmı yansıyor, bir kısmı ince ipe geçiyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a gym a thin, light cord {L2} m long is joined to the end of a thick, heavy rope; the other end of the cord is tied to a post. An athlete shakes the end of the rope once and makes a single pulse. The pulse travels at v₁ = {v1} m/s on the rope and at v₂ = {v2} m/s on the thin cord; at the start the centre of the pulse is d = {d} m from the joint. When the pulse reaches the joint, part of it is reflected and part passes into the cord. Answer the following questions.",
            "In einer Sporthalle ist an das Ende eines dicken, schweren Taus eine {L2} m lange dünne, leichte Schnur geknüpft; das andere Ende der Schnur ist an einem Pfosten befestigt. Ein Sportler schwingt das Tauende einmal und erzeugt einen einzelnen Puls. Der Puls läuft im Tau mit v₁ = {v1} m/s, in der Schnur mit v₂ = {v2} m/s; zu Beginn ist seine Mitte d = {d} m von der Verbindungsstelle entfernt. An der Verbindungsstelle wird ein Teil reflektiert, ein Teil läuft in die Schnur weiter. Beantworte die folgenden Fragen."),
        },
        { // k3 duvara bağlı ip (sabit uç): yansıyan ters atma, Δt sonra gönderilen ikinci atmayla karşılaşır
          vars: { L: { values: [4, 5, 6] }, v1: { values: [4, 5, 6] }, dt: { values: [0.5, 0.8, 1] },
            R: "2", A1: "L / v1", A2: "L - v1 * dt / 2", d: "L" },
          where: ["L - v1 * dt / 2 >= 0.8", "dt < 2 * L / v1"],
          figure: (v, f) => sabitFig(f, v),
          text: L3("Uzunluğu L = {L} m olan gergin bir ipin bir ucu duvara sıkıca bağlıdır. Bir öğrenci ipin öbür ucundan (elinden) bir atma gönderiyor; Δt = {dt} s sonra aynı yönde ikinci bir atma gönderiyor. Atmalar ipte v = {v1} m/s süratle ilerliyor. Birinci atma duvardan yansıyıp geri dönerken ikinci atmayla karşılaşıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "One end of a taut rope of length L = {L} m is tied firmly to a wall. A student sends a pulse from the other end (the hand); Δt = {dt} s later the student sends a second pulse in the same way. The pulses travel along the rope at v = {v1} m/s. On its way back after reflecting from the wall, the first pulse meets the second pulse. Answer the following questions.",
            "Ein Ende eines gespannten, L = {L} m langen Seils ist fest an einer Wand befestigt. Ein Schüler sendet vom anderen Ende (der Hand) einen Puls; Δt = {dt} s später sendet er auf dieselbe Weise einen zweiten Puls. Die Pulse laufen mit v = {v1} m/s über das Seil. Auf dem Rückweg nach der Reflexion an der Wand trifft der erste Puls auf den zweiten. Beantworte die folgenden Fragen."),
          parts: [
            Object.assign({ text: L3("Birinci atma, elden çıktıktan kaç s sonra duvara ulaşır?", "How many seconds after leaving the hand does the first pulse reach the wall?", "Wie viele Sekunden nach dem Verlassen der Hand erreicht der erste Puls die Wand?") },
              sol1("t₁ = L / v = {L} / {v1} = {A1:2} s", "t₁ = L / v = {L} / {v1} = {A1:2} s", "t₁ = L / v = {L} / {v1} = {A1:2} s")),
            { text: L3("İki atma, öğrencinin elinden kaç m uzakta karşılaşır?", "How far from the student's hand do the two pulses meet, in m?", "In welchem Abstand von der Hand des Schülers treffen sich die beiden Pulse, in m?"),
              partial: [{ points: 1, text: L3("Yansıyan atmanın konumunu 2L − v·t ile yazar.", "Writes the position of the reflected pulse as 2L − v·t.", "Schreibt den Ort des reflektierten Pulses als 2L − v·t.") }, { points: 1, text: L3("İkinci atmanın konumunu v·(t − Δt) ile yazıp eşitler.", "Writes the position of the second pulse as v·(t − Δt) and equates them.", "Schreibt den Ort des zweiten Pulses als v·(t − Δt) und setzt gleich.") }],
              solution: L3("Elden uzaklık: yansıyan 2L − v·t, ikinci v·(t − Δt). Eşitlenirse t = (2L + v·Δt) / (2v) = {=(2*L + v1*dt)/(2*v1):2} s; x = v·(t − Δt) = L − v·Δt/2 = {A2:2} m", "Distance from the hand: reflected 2L − v·t, second v·(t − Δt). Equating gives t = (2L + v·Δt) / (2v) = {=(2*L + v1*dt)/(2*v1):2} s; x = v·(t − Δt) = L − v·Δt/2 = {A2:2} m", "Abstand von der Hand: reflektiert 2L − v·t, zweiter v·(t − Δt). Gleichsetzen ergibt t = (2L + v·Δt) / (2v) = {=(2*L + v1*dt)/(2*v1):2} s; x = v·(t − Δt) = L − v·Δt/2 = {A2:2} m") },
            {}, {}],
        },
        { // k4 düşey çubuktaki hafif halkaya bağlı ip (serbest uç): yansıyan düz; t anında halkaya uzaklık
          vars: { L: { values: [3, 4, 5] }, v1: { values: [2.5, 4, 5] }, t: { values: [1, 1.2, 1.5, 1.8] },
            R: "1", A1: "L / v1", A2: "v1 * t - L", d: "L" },
          where: ["v1 * t - L >= 0.4", "v1 * t <= 2 * L - 0.3"],
          figure: (v, f) => serbestFig(f, v),
          text: L3("Uzunluğu L = {L} m olan bir ipin bir ucu, düşey sürtünmesiz bir çubuk üzerinde serbestçe kayabilen hafif bir halkaya bağlıdır. Bir öğrenci ipin öbür ucundan tek bir atma gönderiyor; atma ipte v = {v1} m/s süratle ilerliyor. Atma halkaya ulaşınca halka çubuk üzerinde kayarak atmayı geri yansıtıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "One end of a rope of length L = {L} m is tied to a light ring that can slide freely on a vertical frictionless rod. A student sends a single pulse from the other end of the rope; it travels along the rope at v = {v1} m/s. When the pulse reaches the ring, the ring slides on the rod and the pulse is reflected back. Answer the following questions.",
            "Ein Ende eines L = {L} m langen Seils ist an einem leichten Ring befestigt, der reibungsfrei an einer senkrechten Stange gleiten kann. Ein Schüler sendet vom anderen Ende einen einzelnen Puls, der mit v = {v1} m/s über das Seil läuft. Erreicht der Puls den Ring, gleitet der Ring an der Stange und der Puls wird zurückgeworfen. Beantworte die folgenden Fragen."),
          parts: [
            Object.assign({ text: L3("Atma, elden çıktıktan kaç s sonra halkaya ulaşır?", "How many seconds after leaving the hand does the pulse reach the ring?", "Wie viele Sekunden nach dem Verlassen der Hand erreicht der Puls den Ring?") },
              sol1("t₁ = L / v = {L} / {v1} = {A1:2} s", "t₁ = L / v = {L} / {v1} = {A1:2} s", "t₁ = L / v = {L} / {v1} = {A1:2} s")),
            { text: L3("Atma gönderildikten t = {t} s sonra yansıyan atmanın merkezi halkadan kaç m uzaktadır?", "t = {t} s after the pulse was sent, how far is the centre of the reflected pulse from the ring, in m?", "Wie weit ist t = {t} s nach dem Aussenden die Mitte des reflektierten Pulses vom Ring entfernt, in m?"),
              partial: [{ points: 1, text: L3("Halkadan sonra geçen süreyi t − t₁ olarak alır.", "Takes the time after the ring as t − t₁.", "Nimmt die Zeit nach dem Ring als t − t₁.") }],
              solution: L3("Yansımadan sonra {=t - A1:2} s geçer; atma aynı süratle döner: x = v·(t − t₁) = {v1}·{=t - A1:2} = {A2:2} m", "{=t - A1:2} s pass after the reflection; the pulse returns at the same speed: x = v·(t − t₁) = {v1}·{=t - A1:2} = {A2:2} m", "Nach der Reflexion vergehen {=t - A1:2} s; der Puls läuft gleich schnell zurück: x = v·(t − t₁) = {v1}·{=t - A1:2} = {A2:2} m") },
            {}, {}],
        },
        { // k5 ağaca bağlı halat (sabit uç): sürat işaretten, yansıyan atmanın dönüş süresinden halat boyu (ters soru)
          vars: { s0: { values: [2, 3] }, t0: { values: [0.4, 0.5, 0.6] }, Td: { values: [2, 2.4, 3] },
            v1: "s0 / t0", R: "2", A1: "s0 / t0", A2: "s0 / t0 * Td / 2" },
          where: ["s0 / t0 * Td / 2 >= 4", "s0 / t0 * Td / 2 <= 15"],
          figure: (v, f) => agacFig(f, v),
          text: L3("Bir bahçede bir ucu ağaca sıkıca bağlı uzun bir halat gergin tutuluyor. Bir çocuk halatın öbür ucundan tek bir atma gönderiyor. Atma, çocuğun elinden s₀ = {s0} m uzaktaki işarete {t0} s'de ulaşıyor. Ağaçtan yansıyan atma, çocuğun eline atma gönderildikten {Td} s sonra geri geliyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a garden a long rope is held taut with one end tied firmly to a tree. A child sends a single pulse from the other end. The pulse reaches a mark s₀ = {s0} m from the child's hand in {t0} s. The pulse reflected from the tree comes back to the child's hand {Td} s after it was sent. Answer the following questions.",
            "In einem Garten wird ein langes Seil gespannt gehalten, dessen eines Ende fest an einem Baum befestigt ist. Ein Kind sendet vom anderen Ende einen einzelnen Puls. Der Puls erreicht eine Markierung s₀ = {s0} m von der Hand des Kindes in {t0} s. Der am Baum reflektierte Puls kommt {Td} s nach dem Aussenden wieder an der Hand des Kindes an. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Atmanın halattaki sürati kaç m/s'dir?", "What is the speed of the pulse on the rope, in m/s?", "Wie groß ist die Geschwindigkeit des Pulses auf dem Seil, in m/s?"), unit: "m/s",
              partial: [{ points: 1, text: L3("v = s₀ / t₀ bağıntısını kullanır.", "Uses v = s₀ / t₀.", "Verwendet v = s₀ / t₀.") }],
              solution: L3("v = s₀ / t₀ = {s0} / {t0} = {A1:2} m/s", "v = s₀ / t₀ = {s0} / {t0} = {A1:2} m/s", "v = s₀ / t₀ = {s0} / {t0} = {A1:2} m/s") },
            { text: L3("Halatın uzunluğu (çocuğun elinden ağaca uzaklık) kaç m'dir?", "What is the length of the rope (the distance from the child's hand to the tree), in m?", "Wie lang ist das Seil (Abstand von der Hand des Kindes bis zum Baum), in m?"),
              partial: [{ points: 1, text: L3("Atmanın dönüşte 2L yol aldığını kullanır.", "Uses the fact that the pulse travels 2L there and back.", "Nutzt, dass der Puls hin und zurück 2L zurücklegt.") }, { points: 1, text: L3("Yansımada süratin değişmediğini kullanır.", "Uses the fact that the speed does not change on reflection.", "Nutzt, dass sich die Geschwindigkeit bei der Reflexion nicht ändert.") }],
              solution: L3("Gidiş-dönüş yolu 2L = v·T = {A1:2}·{Td} → L = {A2:2} m", "Path there and back 2L = v·T = {A1:2}·{Td} → L = {A2:2} m", "Hin- und Rückweg 2L = v·T = {A1:2}·{Td} → L = {A2:2} m") },
            {}, {}],
        },
      ],
    });
  }

})();
