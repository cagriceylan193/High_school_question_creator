// FİZİK · dalga (Maarif 10, kolay) — aile-39 (#69): aynı ortamda frekans değişince dalga boyu, ortam noktasının aldığı yol
// (4A kuralı) ve yarım dalga boyundan (tepe–çukur, sıkışma–genleşme) dalga sürati.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile39.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;

  // tam sayıya (ya da k ondalığa) iner mi
  const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // sarmal yay (boyuna dalga): x0..x1 arasında halkalar; sıkışma merkezleri s = λ/2 + nλ (lam px). Halka aralığı p px.
  const yayHalka = (f, x0, x1, y, lam, p = 7, h = 16) => {
    let g = "";
    const a = lam / 9;
    for (let s = 0; s <= x1 - x0; s += p) {
      const x = x0 + s + a * Math.sin((2 * Math.PI * s) / lam);
      if (x > x1) break;
      g += f.line(x, y - h, x, y + h, "ln");
    }
    return g + f.line(x0, y + h + 2, x1, y + h + 2, "thin");
  };

  // ---------- 1) fiz10-dalga-frekans-dalgaboyu-kolay: aynı ortamda v sabit → λ₂ = λ₁·f₁/f₂ ----------
  {
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz10-dalga-frekans-dalgaboyu-kolay", subject: "fizik", topic: "dalga", grade: 10, level: 1,
      aile: "dalga-frekans-dalgaboyu", outcome: "FİZ.10.4.4", beceri: ["FBAB3"], celdiriciIsaret: true,
      unit: "cm", decimals: 1,
      scenarios: [
        { // k1 gergin ip + vibratör: frekans artırılıyor, yeni dalga boyu
          vars: { lam: { values: [24, 30, 36, 40, 48, 60] }, f1: { values: [4, 5, 6, 8] }, f2: { values: [10, 12, 15, 16, 20] } },
          where: [isI("lam * f1 / f2", 1)],
          answer: "lam * f1 / f2", distractors: ["lam * f2 / f1", "lam", "lam * f1", "lam * (f2 - f1) / f2"],
          figure: (v, f) => {
            const s = f.svg(360, 150), y = 82, x0 = 62, L = 248, lp = 2 * v.lam;
            s.add(f.rect(14, y - 18, 48, 36, "obj", 3), f.text(38, y + 32, f.t({ tr: "vibratör", en: "vibrator", de: "Vibrator" }), { cls: "mut", halo: true }),
              f.wave(x0, y, lp, 16, L), f.duvar(x0 + L + 2, y - 30, y + 30, 1),
              f.dimH(x0 + lp / 4, x0 + (5 * lp) / 4, y - 30, "λ₁ = " + f.n(v.lam) + " cm", false, true),
              f.text(38, 24, "f₁ = " + f.n(v.f1) + " Hz", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir ucu duvara bağlı gergin bir ipin öbür ucu {f1} Hz frekanslı bir vibratörle titreştiriliyor ve ipte dalga boyu {lam} cm olan periyodik dalgalar oluşuyor. İpin gerginliği değiştirilmeden vibratörün frekansı artırılarak {f2} Hz yapılırsa ipteki dalgaların dalga boyu kaç cm olur?",
            "One end of a taut string is tied to a wall and the other end is shaken by a vibrator of frequency {f1} Hz, producing periodic waves of wavelength {lam} cm. Without changing the tension, the frequency of the vibrator is raised to {f2} Hz. What is the new wavelength of the waves on the string, in cm?",
            "Ein Ende eines gespannten Seils ist an einer Wand befestigt, das andere wird von einem Vibrator mit {f1} Hz angeregt; es entstehen periodische Wellen mit der Wellenlänge {lam} cm. Ohne die Spannung zu ändern, wird die Frequenz des Vibrators auf {f2} Hz erhöht. Wie groß ist die neue Wellenlänge auf dem Seil in cm?")),
          steps: X((w) => [
            w("Gerginlik ve ip aynı kaldığından dalganın sürati değişmez: v = λ₁·f₁ = {lam} · {f1} = {=lam*f1} cm/s. Frekansı kaynak belirler, sürati ortam.", "The string and its tension are unchanged, so the wave speed stays the same: v = λ₁·f₁ = {lam} · {f1} = {=lam*f1} cm/s. The source sets the frequency, the medium sets the speed.", "Seil und Spannung bleiben gleich, also bleibt die Wellengeschwindigkeit gleich: v = λ₁·f₁ = {lam} · {f1} = {=lam*f1} cm/s. Die Quelle bestimmt die Frequenz, das Medium die Geschwindigkeit."),
            w("λ₂ = v / f₂ = {=lam*f1} / {f2} = {=lam*f1/f2:1} cm (frekans artınca dalga boyu kısalır).", "λ₂ = v / f₂ = {=lam*f1} / {f2} = {=lam*f1/f2:1} cm (a higher frequency gives a shorter wavelength).", "λ₂ = v / f₂ = {=lam*f1} / {f2} = {=lam*f1/f2:1} cm (höhere Frequenz, kürzere Wellenlänge).")]),
        },
        { // k2 dalga leğeni (derinlik sabit): çubuğun vuruş frekansı azaltılıyor
          vars: { lam: { values: [2, 2.5, 3, 4, 5] }, f1: { values: [6, 8, 10, 12] }, f2: { values: [2, 3, 4, 5] } },
          where: ["lam * f1 >= 15", "lam * f1 <= 40", isI("lam * f1 / f2", 1)],
          answer: "lam * f1 / f2", distractors: ["lam * f2 / f1", "lam", "lam * f1", "lam * (f1 - f2) / f2"],
          figure: (v, f) => {
            const s = f.svg(360, 170), x = 24, y = 30, W = 310, H = 100, lp = 12 * v.lam, x0 = x + 22;
            s.add(f.rect(x, y, W, H, "liq"), f.rect(x + 6, y + 6, 10, H - 12, "obj", 2));
            for (let k = 0; x0 + k * lp < x + W - 4; k++) s.add(f.line(x0 + k * lp, y + 4, x0 + k * lp, y + H - 4, "ln"));
            s.add(f.dimH(x0, x0 + lp, y + H + 12, "λ₁ = " + f.n(v.lam) + " cm", true, true),
              f.text(x + W / 2, 16, FC(f, "üstten görünüş · f₁ = ", "top view · f₁ = ", "Draufsicht · f₁ = ") + f.n(v.f1) + " Hz", { halo: true }));
            return s;
          },
          text: X((w) => w("Derinliği her yerde aynı olan bir dalga leğeninde, düz bir çubuk suya saniyede {f1} kez vurarak dalga boyu {lam} cm olan doğrusal dalgalar oluşturuyor. Su derinliği değiştirilmeden çubuğun vuruş frekansı azaltılarak {f2} Hz yapılırsa oluşan dalgaların dalga boyu kaç cm olur?",
            "In a ripple tank of uniform depth, a straight bar hits the water {f1} times per second and produces straight waves of wavelength {lam} cm. Without changing the depth, the bar's frequency is lowered to {f2} Hz. What is the wavelength of the new waves, in cm?",
            "In einer Wellenwanne mit überall gleicher Tiefe schlägt ein gerader Stab {f1}-mal pro Sekunde ins Wasser und erzeugt gerade Wellen mit {lam} cm Wellenlänge. Ohne die Tiefe zu ändern, wird die Frequenz des Stabs auf {f2} Hz gesenkt. Wie groß ist die Wellenlänge der neuen Wellen in cm?")),
          steps: X((w) => [
            w("Su dalgalarının sürati derinliğe bağlıdır; derinlik değişmediği için sürat sabittir: v = {lam} · {f1} = {=lam*f1} cm/s.", "The speed of water waves depends on the depth; the depth is unchanged, so the speed is constant: v = {lam} · {f1} = {=lam*f1} cm/s.", "Die Geschwindigkeit von Wasserwellen hängt von der Tiefe ab; die Tiefe bleibt gleich, also auch die Geschwindigkeit: v = {lam} · {f1} = {=lam*f1} cm/s."),
            w("λ₂ = v / f₂ = {=lam*f1} / {f2} = {=lam*f1/f2:1} cm (frekans azalınca dalga boyu uzar).", "λ₂ = v / f₂ = {=lam*f1} / {f2} = {=lam*f1/f2:1} cm (a lower frequency gives a longer wavelength).", "λ₂ = v / f₂ = {=lam*f1} / {f2} = {=lam*f1/f2:1} cm (niedrigere Frequenz, größere Wellenlänge).")]),
        },
        { // k3 hoparlör, havada ses: dalga boyu ölçülüyor, yeni frekans soruluyor (ters)
          unit: "Hz", decimals: 0,
          vars: { i: { values: [1, 2, 3] }, f1: "pick(i, 170, 340, 680)", l1: "pick(i, 2, 1, 0.5)", l2: { values: [0.5, 0.68, 0.85, 1.7, 2, 4] } },
          where: ["l2 != l1"],
          answer: "f1 * l1 / l2", distractors: ["f1 * l2 / l1", "f1", "f1 * l1", "f1 * l1 * l2"],
          figure: (v, f) => {
            const s = f.svg(360, 150), y = 78, lp = 60 * v.l1, x0 = 62 + lp / 2;
            s.add(f.rect(14, y - 18, 16, 36, "obj", 2), f.poly([[30, y - 12], [48, y - 30], [48, y + 30], [30, y + 12]]));
            for (let k = 0; x0 + k * lp < 340; k++) { const cx = x0 + k * lp; s.add(f.line(cx - 4, y - 26, cx - 4, y + 26, "thin"), f.line(cx, y - 26, cx, y + 26, "thin"), f.line(cx + 4, y - 26, cx + 4, y + 26, "thin")); }
            const lab = "λ₁ = " + f.n(v.l1) + " m";
            s.add(f.dimH(x0, x0 + lp, y + 38, lp >= 80 ? lab : "", true, true), lp >= 80 ? "" : f.text(x0 + lp + 8, y + 50, lab, { a: "start", cls: "mut", halo: true }),
              f.text(40, 24, "f₁ = " + f.n(v.f1) + " Hz", { halo: true }), f.text(250, 24, FC(f, "hava", "air", "Luft"), { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bir hoparlör havaya {f1} Hz frekanslı ses veriyor; şekilde ardışık iki sıkışma bölgesi arasındaki uzaklık {l1} m olarak gösterilmiştir. Hoparlörün frekansı değiştirildiğinde, aynı havada ölçülen dalga boyu {l2} m oluyor. Hoparlörün yeni frekansı kaç Hz'dir?",
            "A loudspeaker emits sound of frequency {f1} Hz into the air; the figure shows that two successive compressions are {l1} m apart. When the frequency of the loudspeaker is changed, the wavelength measured in the same air becomes {l2} m. What is the new frequency of the loudspeaker, in Hz?",
            "Ein Lautsprecher sendet Schall mit {f1} Hz in die Luft; die Abbildung zeigt, dass zwei aufeinanderfolgende Verdichtungen {l1} m voneinander entfernt sind. Nach einer Änderung der Frequenz misst man in derselben Luft die Wellenlänge {l2} m. Wie groß ist die neue Frequenz des Lautsprechers in Hz?")),
          steps: X((w) => [
            w("Ardışık iki sıkışma arası bir dalga boyudur. Ses aynı havada aynı süratle yayılır: v = λ₁·f₁ = {l1} · {f1} = {=l1*f1} m/s.", "Two successive compressions are one wavelength apart. Sound travels in the same air at the same speed: v = λ₁·f₁ = {l1} · {f1} = {=l1*f1} m/s.", "Zwei aufeinanderfolgende Verdichtungen liegen eine Wellenlänge auseinander. Schall breitet sich in derselben Luft gleich schnell aus: v = λ₁·f₁ = {l1} · {f1} = {=l1*f1} m/s."),
            w("f₂ = v / λ₂ = {=l1*f1} / {l2} = {=f1*l1/l2:0} Hz (dalga boyu ile frekans ters orantılıdır).", "f₂ = v / λ₂ = {=l1*f1} / {l2} = {=f1*l1/l2:0} Hz (wavelength and frequency are inversely proportional).", "f₂ = v / λ₂ = {=l1*f1} / {l2} = {=f1*l1/l2:0} Hz (Wellenlänge und Frequenz sind umgekehrt proportional).")]),
        },
        { // k4 sarmal yay, boyuna dalga: elin itme–çekme PERİYODU değişiyor
          unit: "m", decimals: 2,
          vars: { l1: { values: [0.4, 0.5, 0.6, 0.8] }, T1: { values: [0.4, 0.5] }, T2: { values: [0.2, 0.25, 0.8, 1] } },
          where: [isI("l1 * T2 / T1", 2)],
          answer: "l1 * T2 / T1", distractors: ["l1 * T1 / T2", "l1", "l1 / T1", "l1 * T2"],
          figure: (v, f) => {
            const s = f.svg(360, 140), y = 70, lp = 150 * v.l1, x0 = 40, x1 = 330;
            s.add(f.rect(14, y - 20, 22, 40, "obj", 4), f.text(25, y + 36, FC(f, "el", "hand", "Hand"), { cls: "mut", halo: true }),
              yayHalka(f, x0, x1, y, lp), f.line(x1 + 4, y - 24, x1 + 4, y + 24, "ln thick"),
              f.dimH(x0 + lp / 2, x0 + (3 * lp) / 2, y - 32, "λ₁ = " + f.n(v.l1) + " m", false, true),
              f.text(300, 120, "T₁ = " + f.n(v.T1) + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Yatay bir masa üzerindeki uzun bir sarmal yayın ucu, elle {T1} s periyotla yay doğrultusunda ileri geri itilip çekiliyor ve yayda ardışık iki sıkışma arası {l1} m olan boyuna dalgalar oluşuyor. Yay aynı kalmak üzere elin hareketinin periyodu {T2} s yapılırsa ardışık iki sıkışma arası kaç m olur?",
            "The end of a long spring lying on a horizontal table is pushed and pulled along the spring by hand with a period of {T1} s, producing longitudinal waves in which two successive compressions are {l1} m apart. With the same spring, the period of the hand's motion is changed to {T2} s. How far apart are two successive compressions now, in m?",
            "Das Ende einer langen Schraubenfeder auf einem waagerechten Tisch wird von Hand mit der Periode {T1} s in Federrichtung hin- und hergeschoben; es entstehen Längswellen, bei denen zwei aufeinanderfolgende Verdichtungen {l1} m auseinanderliegen. Bei derselben Feder wird die Periode der Handbewegung auf {T2} s geändert. Wie weit liegen zwei aufeinanderfolgende Verdichtungen jetzt auseinander, in m?")),
          steps: X((w) => [
            w("Ardışık iki sıkışma arası dalga boyudur. Aynı yayda sürat sabittir: v = λ₁ / T₁ = {l1} / {T1} = {=l1/T1:2} m/s.", "Two successive compressions are one wavelength apart. On the same spring the speed is constant: v = λ₁ / T₁ = {l1} / {T1} = {=l1/T1:2} m/s.", "Zwei aufeinanderfolgende Verdichtungen liegen eine Wellenlänge auseinander. Auf derselben Feder ist die Geschwindigkeit konstant: v = λ₁ / T₁ = {l1} / {T1} = {=l1/T1:2} m/s."),
            w("λ₂ = v·T₂ = {=l1/T1:2} · {T2} = {=l1*T2/T1:2} m (periyot büyürse dalga boyu da büyür).", "λ₂ = v·T₂ = {=l1/T1:2} · {T2} = {=l1*T2/T1:2} m (a longer period gives a longer wavelength).", "λ₂ = v·T₂ = {=l1/T1:2} · {T2} = {=l1*T2/T1:2} m (größere Periode, größere Wellenlänge).")]),
        },
        { // k5 iki radyo vericisi (EM dalga, havada aynı sürat): iki kaynağın karşılaştırılması
          unit: "m", decimals: 1,
          vars: { i: { values: [1, 2] }, fK: "pick(i, 100, 150)", lK: "pick(i, 3, 2)", fL: { values: [60, 75, 120, 200, 300] } },
          where: ["fL != fK"],
          answer: "lK * fK / fL", distractors: ["lK * fL / fK", "lK", "lK * fK", "lK * (fK + fL) / fL"],
          figure: (v, f) => {
            const s = f.svg(360, 160), yb = 140, lp = 30 * v.lK;
            s.add(f.ground(10, 350, yb), f.kule(40, 40, yb), f.kule(310, 40, yb),
              f.text(40, 26, "K: " + f.n(v.fK) + " MHz", { halo: true }), f.text(306, 26, "L: " + f.n(v.fL) + " MHz", { a: "end", halo: true }),
              f.wave(62, 80, lp, 10, Math.min(2 * lp, 190)),
              f.dimH(62 + lp / 4, 62 + (5 * lp) / 4, 108, "λ_K = " + f.n(v.lK) + " m", true, true));
            return s;
          },
          text: X((w) => w("Bir şehirdeki K radyo vericisi {fK} MHz, L vericisi ise {fL} MHz frekansta yayın yapıyor. Havada K'nin yaydığı elektromanyetik dalgaların dalga boyu {lK} m'dir. L'nin yaydığı dalgaların havadaki dalga boyu kaç m'dir?",
            "In a city, radio transmitter K broadcasts at {fK} MHz and transmitter L at {fL} MHz. In air the electromagnetic waves from K have a wavelength of {lK} m. What is the wavelength in air of the waves from L, in m?",
            "In einer Stadt sendet der Radiosender K mit {fK} MHz und der Sender L mit {fL} MHz. In Luft haben die elektromagnetischen Wellen von K die Wellenlänge {lK} m. Wie groß ist die Wellenlänge der Wellen von L in Luft in m?")),
          steps: X((w) => [
            w("Elektromanyetik dalgalar havada aynı süratle yayılır; K'nin verisinden v = λ<sub>K</sub>·f<sub>K</sub> = {lK} · {fK}·10⁶ = {=lK*fK}·10⁶ m/s.", "Electromagnetic waves travel through air at the same speed; from K: v = λ<sub>K</sub>·f<sub>K</sub> = {lK} · {fK}·10⁶ = {=lK*fK}·10⁶ m/s.", "Elektromagnetische Wellen breiten sich in Luft gleich schnell aus; aus K: v = λ<sub>K</sub>·f<sub>K</sub> = {lK} · {fK}·10⁶ = {=lK*fK}·10⁶ m/s."),
            w("λ<sub>L</sub> = v / f<sub>L</sub> = {=lK*fK}·10⁶ / ({fL}·10⁶) = {=lK*fK/fL:1} m.", "λ<sub>L</sub> = v / f<sub>L</sub> = {=lK*fK}·10⁶ / ({fL}·10⁶) = {=lK*fK/fL:1} m.", "λ<sub>L</sub> = v / f<sub>L</sub> = {=lK*fK}·10⁶ / ({fL}·10⁶) = {=lK*fK/fL:1} m.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
