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


  // ---------- 2) fiz10-dalga-nokta-yol-genlik-kolay: ortam noktası bir periyotta 4A yol alır (dalga ise λ ilerler) ----------
  {
    const { X, FC } = QB.ORTAK;
    // su yüzeyi (yandan): dalgalı yüzey + altı su; xs..xe, orta y, lam px, A px
    const suKesit = (f, xs, xe, y, lp, ap, alt) => {
      const p = [];
      for (let x = xs; x <= xe + 0.01; x += 2) p.push([x, y - ap * Math.sin((2 * Math.PI * (x - xs)) / lp)]);
      return f.poly(p.concat([[xe, alt], [xs, alt]]), "liq") + f.polyline(p, "ln");
    };
    QB.add({
      id: "fiz10-dalga-nokta-yol-genlik-kolay", subject: "fizik", topic: "dalga", grade: 10, level: 1,
      aile: "dalga-nokta-yol", outcome: "FİZ.10.4.2", beceri: ["FBAB5"], celdiriciIsaret: true,
      unit: "cm", decimals: 0,
      scenarios: [
        { // k1 gergin ipteki K noktası: genlik ve frekans verili, t sürede alınan yol
          vars: { A: { values: [2, 3, 4, 5] }, f: { values: [2, 4, 5] }, t: { values: [2, 3, 4] }, lam: { values: [20, 30, 40] } },
          answer: "4 * A * f * t", distractors: ["lam * f * t", "2 * A * f * t", "A * f * t", "4 * A * t"],
          figure: (v, f) => {
            const s = f.svg(380, 160), y = 82, x0 = 24, lp = 3 * v.lam, ap = 6 * v.A, xK = x0 + lp / 4;
            const n = Math.floor((260 - lp / 4) / lp), L = (n + 0.25) * lp, xd = x0 + L + 16;
            s.add(f.dashed(x0, y, xd, y), f.wave(x0, y, lp, ap, L), f.circle(xK, y - ap, 4, "obj"), f.text(xK, y - ap - 13, "K", { cls: "b", halo: true }),
              f.dashed(x0 + L + 4, y - ap, xd + 5, y - ap), f.dimV(xd, y - ap, y, "A = " + f.n(v.A) + " cm", false, true),
              f.text(350, 146, "f = " + f.n(v.f) + " Hz, λ = " + f.n(v.lam) + " cm", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Gergin bir ipte genliği {A} cm, frekansı {f} Hz ve dalga boyu {lam} cm olan periyodik enine dalgalar ilerliyor. İp üzerindeki K noktası {t} s boyunca kaç cm yol alır?",
            "Periodic transverse waves of amplitude {A} cm, frequency {f} Hz and wavelength {lam} cm travel along a taut string. How far does point K of the string travel in {t} s, in cm?",
            "Auf einem gespannten Seil laufen periodische Transversalwellen mit der Amplitude {A} cm, der Frequenz {f} Hz und der Wellenlänge {lam} cm. Welchen Weg legt der Punkt K des Seils in {t} s zurück, in cm?")),
          steps: X((w) => [
            w("K noktası dalga ile ilerlemez, denge konumu çevresinde aşağı yukarı titreşir. Bir periyotta tepe → denge → çukur → denge → tepe giderek 4A = {=4*A} cm yol alır.", "Point K does not travel with the wave; it oscillates up and down about its equilibrium. In one period it goes crest → equilibrium → trough → equilibrium → crest, covering 4A = {=4*A} cm.", "Der Punkt K wandert nicht mit der Welle, er schwingt um seine Ruhelage. In einer Periode legt er Berg → Ruhelage → Tal → Ruhelage → Berg zurück, also 4A = {=4*A} cm."),
            w("{t} s'de f·t = {f} · {t} = {=f*t} tam titreşim yapar: yol = {=f*t} · {=4*A} = {=4*A*f*t} cm (λ·f·t = {=lam*f*t} cm dalganın ilerlediği uzaklıktır, noktanın yolu değil).", "In {t} s it makes f·t = {f} · {t} = {=f*t} full oscillations: path = {=f*t} · {=4*A} = {=4*A*f*t} cm (λ·f·t = {=lam*f*t} cm is how far the wave travels, not the point).", "In {t} s macht er f·t = {f} · {t} = {=f*t} volle Schwingungen: Weg = {=f*t} · {=4*A} = {=4*A*f*t} cm (λ·f·t = {=lam*f*t} cm ist die Strecke der Welle, nicht des Punktes).")]),
        },
        { // k2 göl yüzeyindeki olta mantarı: tepe–çukur DÜŞEY uzaklığı ve periyot verili
          vars: { h: { values: [4, 6, 8, 10, 12] }, T: { values: [1.5, 2, 2.5] }, t: { values: [10, 12, 15, 30] } },
          where: [isI("t / T")],
          answer: "2 * h * t / T", distractors: ["4 * h * t / T", "h * t / T", "2 * h * t", "2 * h"],
          figure: (v, f) => {
            const s = f.svg(360, 160), y = 80, x0 = 20, lp = 120, ap = 3 * v.h, xm = x0 + lp / 4;
            s.add(suKesit(f, x0, 340, y, lp, ap, 150), f.circle(xm, y - ap - 5, 5, "obj"), f.line(xm, y - ap - 10, xm, y - ap - 22, "ln"),
              f.dashed(xm + 12, y - ap, x0 + lp + lp / 4 + 30, y - ap), f.dashed(x0 + (3 * lp) / 4 - 10, y + ap, x0 + lp + lp / 4 + 30, y + ap),
              f.dimV(x0 + lp + lp / 4 + 24, y - ap, y + ap, "", false, true), f.text(x0 + lp + lp / 4 + 30, y - ap - 14, "h = " + f.n(v.h) + " cm", { a: "start", cls: "mut", halo: true }),
              f.text(xm, 16, FC(f, "mantar", "float", "Schwimmer"), { cls: "mut", halo: true }), f.text(300, 16, "T = " + f.n(v.T) + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir gölde ilerleyen düzgün dalgalarda, dalga tepesi ile dalga çukuru arasındaki düşey uzaklık {h} cm'dir. Su yüzeyinde duran bir olta mantarı, dalgalar geçerken {T} s periyotla aşağı yukarı hareket ediyor. Mantar {t} s'de düşey doğrultuda toplam kaç cm yol alır?",
            "In regular waves on a lake, the vertical distance between a crest and a trough is {h} cm. A fishing float resting on the surface moves up and down with a period of {T} s as the waves pass. What total vertical distance does the float cover in {t} s, in cm?",
            "Bei gleichmäßigen Wellen auf einem See beträgt der senkrechte Abstand zwischen Wellenberg und Wellental {h} cm. Ein Angelschwimmer auf der Oberfläche bewegt sich beim Durchlaufen der Wellen mit der Periode {T} s auf und ab. Welchen senkrechten Gesamtweg legt er in {t} s zurück, in cm?")),
          steps: X((w) => [
            w("Tepe–çukur düşey uzaklığı 2A'dır: A = {h} / 2 = {=h/2} cm. Mantar bir periyotta yukarıdan aşağı ve aşağıdan yukarı birer kez gider: 2h = {=2*h} cm (= 4A).", "The crest–trough vertical distance is 2A: A = {h} / 2 = {=h/2} cm. In one period the float goes down once and up once: 2h = {=2*h} cm (= 4A).", "Der senkrechte Abstand Berg–Tal ist 2A: A = {h} / 2 = {=h/2} cm. In einer Periode bewegt sich der Schwimmer einmal hinunter und einmal hinauf: 2h = {=2*h} cm (= 4A)."),
            w("Periyot sayısı {t} / {T} = {=t/T}; yol = {=t/T} · {=2*h} = {=2*h*t/T} cm.", "Number of periods {t} / {T} = {=t/T}; path = {=t/T} · {=2*h} = {=2*h*t/T} cm.", "Anzahl der Perioden {t} / {T} = {=t/T}; Weg = {=t/T} · {=2*h} = {=2*h*t/T} cm.")]),
        },
        { // k3 deprem: zemindeki noktanın toplam yolu ölçülmüş, GENLİK soruluyor (ters)
          vars: { A: { values: [1, 2, 3, 4] }, f: { values: [1, 2, 4] }, t: { values: [3, 5, 10] }, L: "4 * A * f * t" },
          where: ["L <= 200"],
          answer: "L / (4 * f * t)", distractors: ["L / (2 * f * t)", "L / (f * t)", "L / (4 * t)", "L / (8 * f * t)"],
          figure: (v, f) => {
            const s = f.svg(360, 160), y = 112;
            const p = []; for (let x = 20; x <= 340; x += 2) p.push([x, y - 7 * Math.sin((2 * Math.PI * (x - 20)) / 80)]);
            s.add(f.poly(p.concat([[340, 150], [20, 150]]), "liq2"), f.polyline(p, "ln"),
              f.rect(150, y - 52, 40, 46, "obj", 1), f.poly([[144, y - 52], [170, y - 72], [196, y - 52]]),
              f.arrow(214, y - 34, 214, y - 6, "ln", 7), f.arrow(214, y - 34, 214, y - 62, "ln", 7),
              f.text(26, 22, "f = " + f.n(v.f) + " Hz", { a: "start", halo: true }), f.text(26, 44, "t = " + f.n(v.t) + " s", { a: "start", halo: true }),
              f.text(334, 22, FC(f, "yol = ", "path = ", "Weg = ") + f.n(v.L) + " cm", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Bir deprem sırasında, bir binanın temelindeki ölçüm aleti zeminin {f} Hz frekansla düşey doğrultuda titreştiğini ve {t} s içinde toplam {L} cm yol aldığını kaydediyor. Titreşimin genliği sabit kabul edilirse kaç cm'dir?",
            "During an earthquake, an instrument at the foundation of a building records that the ground vibrates vertically with a frequency of {f} Hz and covers a total path of {L} cm in {t} s. Assuming a constant amplitude, what is the amplitude of the vibration, in cm?",
            "Während eines Erdbebens zeichnet ein Messgerät im Fundament eines Gebäudes auf, dass der Boden senkrecht mit {f} Hz schwingt und in {t} s insgesamt {L} cm Weg zurücklegt. Wie groß ist die (als konstant angenommene) Amplitude der Schwingung in cm?")),
          steps: X((w) => [
            w("{t} s'de titreşim sayısı f·t = {f} · {t} = {=f*t}. Her tam titreşimde zemin noktası 4A yol alır.", "In {t} s the number of oscillations is f·t = {f} · {t} = {=f*t}. In each full oscillation the ground point covers 4A.", "In {t} s ist die Anzahl der Schwingungen f·t = {f} · {t} = {=f*t}. Bei jeder vollen Schwingung legt der Bodenpunkt 4A zurück."),
            w("{L} = {=f*t} · 4A → A = {L} / {=4*f*t} = {=L/(4*f*t)} cm.", "{L} = {=f*t} · 4A → A = {L} / {=4*f*t} = {=L/(4*f*t)} cm.", "{L} = {=f*t} · 4A → A = {L} / {=4*f*t} = {=L/(4*f*t)} cm.")]),
        },
        { // k4 dalga havuzu + kenardaki cetvel: süre YARIM periyotlu (n + ½)T
          vars: { A: { values: [10, 15, 20, 25, 30] }, T: { values: [2, 4] }, n: { values: [1, 2, 3] }, t: "(n + 0.5) * T" },
          answer: "4 * A * t / T", distractors: ["4 * A * n", "2 * A * t / T", "A * t / T", "4 * A * (n + 1)"],
          figure: (v, f) => {
            const s = f.svg(360, 170), y = 92, lp = 140, ap = 1.6 * v.A, xs = 70;
            s.add(f.rect(26, 20, 14, 140, "obj"), suKesit(f, 40, 340, y, lp, ap, 160));
            for (let k = 0; k <= 12; k++) s.add(f.line(40, 26 + k * 11, k % 2 ? 46 : 50, 26 + k * 11, "thin"));
            const xc = 40 + (5 * lp) / 4;
            s.add(f.dashed(40, y, 340, y), f.dimV(xc, y, y - ap, "", false, true), f.text(xc, y - ap - 14, "A = " + f.n(v.A) + " cm", { cls: "mut", halo: true }),
              f.text(334, 14, "T = " + f.n(v.T) + " s", { a: "end", halo: true }), f.text(48, 12, FC(f, "cetvel", "ruler", "Lineal"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bir dalga havuzunda makine, genliği {A} cm ve periyodu {T} s olan dalgalar üretiyor. Havuzun kenarındaki düşey cetvelin önünde su yüzeyi, başlangıçta denge seviyesindedir. Su yüzeyinin cetvel önündeki noktası {t} s içinde düşey doğrultuda toplam kaç cm yol alır?",
            "In a wave pool a machine produces waves of amplitude {A} cm and period {T} s. In front of a vertical ruler at the edge of the pool, the water surface starts at its equilibrium level. What total vertical distance does the water surface at the ruler cover in {t} s, in cm?",
            "In einem Wellenbad erzeugt eine Maschine Wellen mit der Amplitude {A} cm und der Periode {T} s. Vor einem senkrechten Lineal am Beckenrand befindet sich die Wasseroberfläche anfangs auf Ruhehöhe. Welchen senkrechten Gesamtweg legt die Wasseroberfläche am Lineal in {t} s zurück, in cm?")),
          steps: X((w) => [
            w("{t} s = {n} tam periyot + yarım periyot ({t} / {T} = {=t/T}). Tam periyotta yol 4A, yarım periyotta (denge → tepe → denge ya da denge → çukur → denge) 2A'dır.", "{t} s = {n} full periods + half a period ({t} / {T} = {=t/T}). The path is 4A per full period and 2A per half period (equilibrium → crest → equilibrium or equilibrium → trough → equilibrium).", "{t} s = {n} volle Perioden + eine halbe Periode ({t} / {T} = {=t/T}). Der Weg ist 4A pro voller und 2A pro halber Periode (Ruhelage → Berg → Ruhelage oder Ruhelage → Tal → Ruhelage)."),
            w("Yol = {n} · 4 · {A} + 2 · {A} = {=4*A*t/T} cm.", "Path = {n} · 4 · {A} + 2 · {A} = {=4*A*t/T} cm.", "Weg = {n} · 4 · {A} + 2 · {A} = {=4*A*t/T} cm.")]),
        },
        { // k5 bas gitar telinin orta noktası: konum–zaman GRAFİĞİNDEN genlik ve periyot okunuyor
          unit: "mm",
          vars: { A: { values: [2, 3, 4] }, T: { values: [4, 5, 8, 10] }, m: { values: [3, 4, 5, 6, 7] }, t: "m * T / 2" },
          answer: "2 * A * m", distractors: ["A * m", "4 * A * m", "2 * A * (m - 1)", "4 * A"],
          figure: (v, f) => {
            const s = f.svg(360, 170);
            s.add(f.salinimGrafik({ x: 84, y: 22, w: 230, h: 120, tur: "sin", n: v.m / 2, yT: [[1, "A = " + f.n(v.A) + " mm"], [-1, "−" + f.n(v.A)]], xT: [[1, f.n(v.T) + " ms", "r"]], yEt: "y", xEt: "t (ms)" }));
            return s;
          },
          text: X((w) => w("Titreşen bir bas gitar telinin orta noktasının konum–zaman grafiği şekildeki gibidir. Telin orta noktası 0 – {t} ms aralığında toplam kaç mm yol alır?",
            "The figure shows the position–time graph of the midpoint of a vibrating bass guitar string. What total distance does the midpoint cover between 0 and {t} ms, in mm?",
            "Die Abbildung zeigt das Ort-Zeit-Diagramm des Mittelpunkts einer schwingenden Bassgitarrensaite. Welchen Gesamtweg legt der Mittelpunkt zwischen 0 und {t} ms zurück, in mm?")),
          steps: X((w) => [
            w("Grafikten A = {A} mm ve T = {T} ms okunur; {t} ms = {=t/T} periyot = {m} yarım periyot.", "From the graph A = {A} mm and T = {T} ms; {t} ms = {=t/T} periods = {m} half periods.", "Aus dem Diagramm: A = {A} mm und T = {T} ms; {t} ms = {=t/T} Perioden = {m} halbe Perioden."),
            w("Her yarım periyotta nokta 2A = {=2*A} mm yol alır: yol = {m} · {=2*A} = {=2*A*m} mm.", "In each half period the point covers 2A = {=2*A} mm: path = {m} · {=2*A} = {=2*A*m} mm.", "In jeder halben Periode legt der Punkt 2A = {=2*A} mm zurück: Weg = {m} · {=2*A} = {=2*A*m} mm.")]),
        },
      ],
    });
  }


  // ---------- 3) fiz10-dalga-yarim-dalgaboyu-surat-kolay: tepe–çukur / sıkışma–genleşme arası λ/2 → v = λ·f ----------
  {
    const { X, FC } = QB.ORTAK;
    // havada molekül katmanları: sıkışma merkezleri x0 + λ/2 + nλ (lam px)
    const havaKatman = (f, x0, x1, y, lam, p = 6, h = 26) => {
      let g = "";
      for (let s = 0; s <= x1 - x0; s += p) { const x = x0 + s + (lam / 9) * Math.sin((2 * Math.PI * s) / lam); if (x <= x1) g += f.line(x, y - h, x, y + h, "thin"); }
      return g;
    };
    QB.add({
      id: "fiz10-dalga-yarim-dalgaboyu-surat-kolay", subject: "fizik", topic: "dalga", grade: 10, level: 1,
      aile: "dalga-yarim-dalgaboyu", outcome: "FİZ.10.4.2", beceri: ["FBAB5"], celdiriciIsaret: true,
      unit: "cm/s", decimals: 0,
      scenarios: [
        { // k1 sarmal yay (boyuna): sıkışma merkezi ile ardışık genleşme merkezi arası d, frekans f
          vars: { d: { values: [10, 15, 20, 25] }, f: { values: [2, 3, 4, 5] } },
          answer: "2 * d * f", distractors: ["d * f", "4 * d * f", "2 * d / f", "d / f"],
          figure: (v, f) => {
            const s = f.svg(360, 150), y = 70, lp = 4.8 * v.d, x0 = 40, x1 = 330, xs = x0 + lp / 2, xg = x0 + lp;
            s.add(f.rect(14, y - 18, 22, 36, "obj", 4), yayHalka(f, x0, x1, y, lp),
              f.text(xs, y - 30, FC(f, "sıkışma", "compression", "Verdichtung"), { cls: "mut", halo: true }),
              f.text(xg, y - 48, FC(f, "genleşme", "rarefaction", "Verdünnung"), { cls: "mut", halo: true }),
              f.dimH(xs, xg, y + 32, "", true, true), f.text(xg + 8, y + 32, "d = " + f.n(v.d) + " cm", { a: "start", cls: "mut", halo: true }), f.text(334, 136, "f = " + f.n(v.f) + " Hz", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Masa üzerindeki uzun bir sarmal yayın ucu {f} Hz frekansla yay doğrultusunda ileri geri hareket ettirilerek boyuna dalgalar oluşturuluyor. Bir sıkışma bölgesinin ortası ile ona en yakın genleşme bölgesinin ortası arasındaki uzaklık {d} cm'dir. Dalgaların yay üzerindeki sürati kaç cm/s'dir?",
            "The end of a long spring on a table is moved back and forth along the spring at {f} Hz, producing longitudinal waves. The distance from the middle of a compression to the middle of the nearest rarefaction is {d} cm. What is the speed of the waves on the spring, in cm/s?",
            "Das Ende einer langen Schraubenfeder auf einem Tisch wird mit {f} Hz in Federrichtung hin- und herbewegt; es entstehen Längswellen. Der Abstand von der Mitte einer Verdichtung zur Mitte der nächsten Verdünnung beträgt {d} cm. Wie groß ist die Geschwindigkeit der Wellen auf der Feder in cm/s?")),
          steps: X((w) => [
            w("Sıkışmadan sonraki sıkışmaya bir dalga boyudur; sıkışma ile en yakın genleşme arası yarım dalga boyudur: λ = 2d = {=2*d} cm.", "From one compression to the next is one wavelength; from a compression to the nearest rarefaction is half a wavelength: λ = 2d = {=2*d} cm.", "Von einer Verdichtung zur nächsten ist eine Wellenlänge; von einer Verdichtung zur nächsten Verdünnung eine halbe: λ = 2d = {=2*d} cm."),
            w("v = λ·f = {=2*d} · {f} = {=2*d*f} cm/s.", "v = λ·f = {=2*d} · {f} = {=2*d*f} cm/s.", "v = λ·f = {=2*d} · {f} = {=2*d*f} cm/s.")]),
        },
        { // k2 gergin ip (enine): tepe ile ardışık çukur arası YATAY uzaklık d, periyot T
          vars: { d: { values: [15, 20, 25, 30, 40] }, T: { values: [0.2, 0.25, 0.4, 0.5] } },
          where: [isI("2 * d / T")],
          answer: "2 * d / T", distractors: ["d / T", "4 * d / T", "2 * d * T", "d * T"],
          figure: (v, f) => {
            const s = f.svg(360, 160), y = 70, lp = 4 * v.d, ap = 22, x0 = 30, xc = x0 + lp / 4, xt = x0 + (3 * lp) / 4, yd = y + ap + 30;
            s.add(f.wave(x0, y, lp, ap, Math.min(300, 3.25 * lp)), f.dashed(xc, y - ap, xc, yd + 5), f.dashed(xt, y + ap, xt, yd + 5),
              f.text(xc, y - ap - 12, FC(f, "tepe", "crest", "Berg"), { cls: "mut", halo: true }), f.text(xt - 6, y + ap + 12, FC(f, "çukur", "trough", "Tal"), { a: "end", cls: "mut", halo: true }),
              f.dimH(xc, xt, yd, "", true, true), f.text(xt + 8, yd, "d = " + f.n(v.d) + " cm", { a: "start", cls: "mut", halo: true }), f.text(334, 150, "T = " + f.n(v.T) + " s", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Gergin bir ipte periyodu {T} s olan periyodik enine dalgalar ilerliyor. Şekilde bir dalga tepesi ile ona en yakın dalga çukuru arasındaki yatay uzaklık {d} cm olarak gösterilmiştir. Dalgaların ipteki sürati kaç cm/s'dir?",
            "Periodic transverse waves with a period of {T} s travel along a taut string. The figure shows that the horizontal distance between a crest and the nearest trough is {d} cm. What is the speed of the waves on the string, in cm/s?",
            "Auf einem gespannten Seil laufen periodische Transversalwellen mit der Periode {T} s. Die Abbildung zeigt, dass der waagerechte Abstand zwischen einem Wellenberg und dem nächsten Wellental {d} cm beträgt. Wie groß ist die Geschwindigkeit der Wellen auf dem Seil in cm/s?")),
          steps: X((w) => [
            w("Tepe ile en yakın çukur arası yarım dalga boyudur: λ = 2 · {d} = {=2*d} cm.", "A crest and the nearest trough are half a wavelength apart: λ = 2 · {d} = {=2*d} cm.", "Berg und nächstes Tal liegen eine halbe Wellenlänge auseinander: λ = 2 · {d} = {=2*d} cm."),
            w("Dalga bir periyotta bir dalga boyu ilerler: v = λ / T = {=2*d} / {T} = {=2*d/T} cm/s.", "A wave advances one wavelength per period: v = λ / T = {=2*d} / {T} = {=2*d/T} cm/s.", "Eine Welle läuft in einer Periode eine Wellenlänge weit: v = λ / T = {=2*d} / {T} = {=2*d/T} cm/s.")]),
        },
        { // k3 hoparlör, havada ses (v = 340 m/s): sıkışma–seyrelme arası d → FREKANS (ters)
          unit: "Hz",
          vars: { d: { values: [0.17, 0.25, 0.34, 0.5, 0.85, 1.7] } },
          answer: "340 / (2 * d)", distractors: ["340 / d", "340 / (4 * d)", "2 * d * 340", "d * 340"],
          figure: (v, f) => {
            const s = f.svg(360, 150), y = 70, lp = Math.min(150, 70 + 50 * v.d), x0 = 52, xs = x0 + lp / 2, xg = x0 + lp;
            s.add(f.rect(14, y - 16, 14, 32, "obj", 2), f.poly([[28, y - 10], [44, y - 28], [44, y + 28], [28, y + 10]]), havaKatman(f, x0, 340, y, lp),
              f.text(xs, y - 38, FC(f, "sıkışma", "compression", "Verdichtung"), { cls: "mut", halo: true }),
              f.text(xg + 6, y - 38, FC(f, "seyrelme", "rarefaction", "Verdünnung"), { a: "start", cls: "mut", halo: true }),
              f.dimH(xs, xg, y + 40, "", true, true), f.text(xg + 8, y + 40, "d = " + f.n(v.d) + " m", { a: "start", cls: "mut", halo: true }),
              f.text(334, 140, FC(f, "havada ses: 340 m/s", "sound in air: 340 m/s", "Schall in Luft: 340 m/s"), { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Bir hoparlörün havada oluşturduğu ses dalgasında, bir sıkışma bölgesinin ortası ile ona en yakın seyrelme bölgesinin ortası arasındaki uzaklık {d} m'dir. Sesin havadaki sürati 340 m/s olduğuna göre hoparlörün frekansı kaç Hz'dir?",
            "In the sound wave produced in air by a loudspeaker, the distance from the middle of a compression to the middle of the nearest rarefaction is {d} m. The speed of sound in air is 340 m/s. What is the frequency of the loudspeaker, in Hz?",
            "In der von einem Lautsprecher in Luft erzeugten Schallwelle beträgt der Abstand von der Mitte einer Verdichtung zur Mitte der nächsten Verdünnung {d} m. Die Schallgeschwindigkeit in Luft ist 340 m/s. Wie groß ist die Frequenz des Lautsprechers in Hz?")),
          steps: X((w) => [
            w("Sıkışma ile en yakın seyrelme arası yarım dalga boyudur: λ = 2 · {d} = {=2*d} m.", "A compression and the nearest rarefaction are half a wavelength apart: λ = 2 · {d} = {=2*d} m.", "Verdichtung und nächste Verdünnung liegen eine halbe Wellenlänge auseinander: λ = 2 · {d} = {=2*d} m."),
            w("f = v / λ = 340 / {=2*d} = {=340/(2*d)} Hz.", "f = v / λ = 340 / {=2*d} = {=340/(2*d)} Hz.", "f = v / λ = 340 / {=2*d} = {=340/(2*d)} Hz.")]),
        },
        { // k4 dalga leğeni (üstten): tepe çizgisi ile ardışık çukur çizgisi arası d, sürat verili → PERİYOT
          unit: "s", decimals: 2,
          vars: { d: { values: [1, 1.5, 2, 2.5, 3] }, v: { values: [15, 20, 24, 30] } },
          where: [isI("2 * d / v", 2)],
          answer: "2 * d / v", distractors: ["d / v", "4 * d / v", "v / (2 * d)", "2 * d * v / 100"],
          figure: (v, f) => {
            const s = f.svg(360, 175), x = 24, y = 30, W = 310, H = 100, lp = 20 * v.d, x0 = x + 26;
            s.add(f.rect(x, y, W, H, "liq"), f.rect(x + 6, y + 6, 10, H - 12, "obj", 2));
            for (let k = 0; x0 + (k * lp) / 2 < x + W - 4; k++) { const xx = x0 + (k * lp) / 2; s.add(k % 2 ? f.dashed(xx, y + 4, xx, y + H - 4) : f.line(xx, y + 4, xx, y + H - 4, "ln")); }
            s.add(f.dimH(x0, x0 + lp / 2, y + H + 12, "", true, true), f.text(x0 + lp / 2 + 8, y + H + 12, "d = " + f.n(v.d) + " cm", { a: "start", cls: "mut", halo: true }),
              f.text(x + W, y + H + 34, FC(f, "— tepe   - - çukur", "— crest   - - trough", "— Berg   - - Tal"), { a: "end", cls: "mut", halo: true }),
              f.text(x + W / 2, 16, FC(f, "üstten görünüş · v = ", "top view · v = ", "Draufsicht · v = ") + f.n(v.v) + " cm/s", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir dalga leğeninde düz bir çubukla oluşturulan doğrusal dalgaların üstten görünüşü şekildeki gibidir; düz çizgiler dalga tepelerini, kesikli çizgiler dalga çukurlarını gösterir. Bir tepe çizgisi ile ona en yakın çukur çizgisi arası {d} cm, dalgaların sürati {v} cm/s'dir. Dalgaların periyodu kaç s'dir?",
            "The figure shows a top view of straight waves made by a straight bar in a ripple tank; solid lines are crests and dashed lines are troughs. A crest line is {d} cm from the nearest trough line, and the waves travel at {v} cm/s. What is the period of the waves, in s?",
            "Die Abbildung zeigt die Draufsicht gerader Wellen, die ein gerader Stab in einer Wellenwanne erzeugt; durchgezogene Linien sind Wellenberge, gestrichelte Wellentäler. Eine Berglinie ist {d} cm von der nächsten Tallinie entfernt, die Wellen laufen mit {v} cm/s. Wie groß ist die Periode der Wellen in s?")),
          steps: X((w) => [
            w("Tepe çizgisi ile en yakın çukur çizgisi arası λ/2'dir: λ = 2 · {d} = {=2*d} cm.", "A crest line and the nearest trough line are λ/2 apart: λ = 2 · {d} = {=2*d} cm.", "Berg- und nächste Tallinie liegen λ/2 auseinander: λ = 2 · {d} = {=2*d} cm."),
            w("T = λ / v = {=2*d} / {v} = {=2*d/v:2} s.", "T = λ / v = {=2*d} / {v} = {=2*d/v:2} s.", "T = λ / v = {=2*d} / {v} = {=2*d/v:2} s.")]),
        },
        { // k5 dalga kanalı: su yüzeyi yüksekliği–konum GRAFİĞİNDEN tepe ve çukur konumları okunuyor
          unit: "m/s", decimals: 1,
          vars: { x1: { values: [1, 2] }, d: { values: [1.5, 2, 2.5, 3] }, f: { values: [0.5, 1] }, x2: "x1 + d" },
          answer: "2 * d * f", distractors: ["x2 * f", "d * f", "2 * x2 * f", "4 * d * f"],
          figure: (v, f) => {
            const s = f.svg(360, 175), lam = 2 * v.d, xmax = v.x1 + 2.2 * lam, pts = [];
            for (let i = 0; i <= 200; i++) { const x = (xmax * i) / 200; pts.push([x, Math.cos((2 * Math.PI * (x - v.x1)) / lam)]); }
            s.add(f.graph({ x: 50, y: 30, w: 240, h: 110, xmax, ymin: -1.3, ymax: 1.3, xticks: [v.x1, v.x2], pts, fx: (t) => f.n(t), xLabel: "x (m)", yLabel: "y" }),
              f.text(334, 18, "f = " + f.n(v.f) + " Hz", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Uzun bir dalga kanalında periyodik dalgalar {f} Hz frekansla üretiliyor. Bir anda su yüzeyinin denge seviyesine göre yüksekliğinin kanal boyunca konuma bağlı grafiği şekildeki gibidir; x = {x1} m'de bir tepe, x = {x2} m'de ona en yakın çukur vardır. Dalgaların sürati kaç m/s'dir?",
            "Periodic waves are produced at {f} Hz in a long wave channel. At one instant, the height of the water surface relative to equilibrium along the channel is shown in the graph; there is a crest at x = {x1} m and the nearest trough at x = {x2} m. What is the speed of the waves, in m/s?",
            "In einem langen Wellenkanal werden periodische Wellen mit {f} Hz erzeugt. Das Diagramm zeigt zu einem Zeitpunkt die Höhe der Wasseroberfläche über der Ruhelage entlang des Kanals; bei x = {x1} m liegt ein Wellenberg, bei x = {x2} m das nächste Wellental. Wie groß ist die Geschwindigkeit der Wellen in m/s?")),
          steps: X((w) => [
            w("Tepe ile en yakın çukur arası {x2} − {x1} = {d} m'dir ve bu yarım dalga boyudur: λ = 2 · {d} = {=2*d} m.", "The crest and the nearest trough are {x2} − {x1} = {d} m apart, which is half a wavelength: λ = 2 · {d} = {=2*d} m.", "Berg und nächstes Tal liegen {x2} − {x1} = {d} m auseinander, eine halbe Wellenlänge: λ = 2 · {d} = {=2*d} m."),
            w("v = λ·f = {=2*d} · {f} = {=2*d*f:1} m/s.", "v = λ·f = {=2*d} · {f} = {=2*d*f:1} m/s.", "v = λ·f = {=2*d} · {f} = {=2*d*f:1} m/s.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
