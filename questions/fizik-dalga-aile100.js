// FİZİK · dalga (10. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile100.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz10-dalga-frekans-degisimi-zor: ortam aynı kalınca sürat değişmez (v = λ·f), yeni dalga boyu / frekans ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const isInt = (e) => `abs((${e}) - round(${e})) < 0.000001`;
    const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) > 0.05`); return out; };
    const lbl = (f, x, y, s, a, mut) => f.text(x, y, s, { halo: true, a: a || "middle", cls: mut ? "mut" : undefined });
    const sonra = (f) => FC(f, "sonra: ", "then: ", "danach: ");
    QB.add({
      id: "fiz10-dalga-frekans-degisimi-zor", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "dalga-frekans-degisimi", celdiriciIsaret: true,
      unit: "cm", decimals: 0,
      scenarios: [
        { // k1 gergin ip + vibratör: frekans artırılıyor, ip aynı → yeni dalga boyu
          vars: { f1: { values: [4, 5, 6] }, l1: { values: [30, 36, 40, 48, 60] }, f2: { values: [8, 10, 12, 15] }, v: "l1 * f1", l2: "v / f2" },
          where: [isInt("l2"), ...dist(["l2", "l1", "l1 * f2 / f1", "v", "l1 * f1 * f1 / (f2 * f2)"])],
          answer: "l2", distractors: ["l1", "l1 * f2 / f1", "v", "l1 * f1 * f1 / (f2 * f2)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), lp = 2.5 * v.l1, y = 84, L = Math.floor(264 / (lp / 2)) * (lp / 2);
            s.add(f.box(14, y - 18, 40, 36, ""), f.line(54, y, 66, y), f.wave(66, y, lp, 22, L), f.line(66 + L, y - 30, 66 + L, y + 30, "ln thick"),
              f.dimH(66 + lp / 4, 66 + lp * 1.25, y - 36, "λ_1 = " + f.$("l1") + " cm", false, true),
              lbl(f, 34, y + 34, "f_1 = " + f.$("f1") + " Hz"), lbl(f, 66, 156, sonra(f) + "f_2 = " + f.$("f2") + " Hz", "start", true));
            return s;
          },
          text: X((w) => w("Gergin bir ipin ucuna bağlı vibratör {f1} Hz frekansla titreşirken ipte oluşan dalgaların dalga boyu {l1} cm'dir. Gerilme kuvveti değiştirilmeden vibratörün frekansı {f2} Hz'e çıkarılıyor. Buna göre ipteki yeni dalgaların dalga boyu kaç cm olur?",
            "A vibrator attached to the end of a taut string vibrates at {f1} Hz, and the waves on the string have a wavelength of {l1} cm. Without changing the tension, the vibrator frequency is raised to {f2} Hz. What is the new wavelength of the waves on the string, in cm?",
            "Ein Vibrator am Ende eines gespannten Seils schwingt mit {f1} Hz, und die Wellen auf dem Seil haben eine Wellenlänge von {l1} cm. Ohne die Spannkraft zu ändern, wird die Frequenz auf {f2} Hz erhöht. Wie groß ist die neue Wellenlänge in cm?")),
          steps: X((w) => [
            w("1. adım: Dalganın sürati ortama (ipin gerilmesi ve cinsine) bağlıdır, kaynağa değil: v = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v} cm/s ve frekans değişse de aynı kalır.", "Step 1: The wave speed depends on the medium (tension and type of string), not on the source: v = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v} cm/s, and it stays the same when the frequency changes.", "Schritt 1: Die Wellengeschwindigkeit hängt vom Medium (Spannkraft und Art des Seils) ab, nicht von der Quelle: v = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v} cm/s und bleibt bei Frequenzänderung gleich."),
            w("2. adım: λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {l2} cm (frekans artınca dalga boyu kısalır).", "Step 2: λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {l2} cm (a higher frequency gives a shorter wavelength).", "Schritt 2: λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {l2} cm (höhere Frequenz, kürzere Wellenlänge).")]),
        },
        { // k2 dalga leğeni (düzlem dalga): istenen dalga boyu için çubuğun frekansı (ters soru)
          unit: "Hz",
          vars: { f1: { values: [5, 6, 8, 10] }, l1: { values: [2, 2.4, 3, 4] }, l2: { values: [1.5, 2, 2.5, 3, 4, 5, 6] }, v: "l1 * f1", f2: "v / l2" },
          where: ["abs(l2 - l1) > 0.1", isInt("f2"), ...dist(["f2", "f1", "f1 * l2 / l1", "v", "f1 * l1 * l1 / (l2 * l2)"])],
          answer: "f2", distractors: ["f1", "f1 * l2 / l1", "v", "f1 * l1 * l1 / (l2 * l2)"],
          figure: (v, f) => {
            const s = f.svg(340, 196), lp = 14 * v.l1;
            s.add(f.suDalgaLegeni({ x: 20, y: 40, w: 300, h: 110, xb: 320, lam1: lp, lam2: 10, lamEt1: "λ_1 = " + f.$("l1") + " cm" }), f.rect(23, 46, 7, 98, "obj"), f.arrow(30, 28, 70, 28, "ln"),
              lbl(f, 20, 170, "f_1 = " + f.$("f1") + " Hz", "start"), lbl(f, 320, 170, FC(f, "istenen: ", "wanted: ", "gewünscht: ") + "λ_2 = " + f.$("l2") + " cm", "end", true));
            return s;
          },
          text: X((w) => w("Bir dalga leğeninde sabit derinlikteki suya {f1} Hz frekansla vuran düz bir çubuk, dalga boyu {l1} cm olan düzlem dalgalar oluşturuyor. Su derinliği değiştirilmeden dalga boyunun {l2} cm olması isteniyor. Çubuğun vuruş frekansı kaç Hz yapılmalıdır?",
            "In a ripple tank, a straight bar striking water of constant depth at {f1} Hz produces plane waves of wavelength {l1} cm. Without changing the water depth, the wavelength is to become {l2} cm. What should the striking frequency of the bar be, in Hz?",
            "In einer Wellenwanne erzeugt ein gerader Stab, der mit {f1} Hz auf Wasser konstanter Tiefe schlägt, ebene Wellen mit der Wellenlänge {l1} cm. Ohne die Wassertiefe zu ändern, soll die Wellenlänge {l2} cm werden. Mit welcher Frequenz in Hz muss der Stab schlagen?")),
          steps: X((w) => [
            w("1. adım: Su dalgalarının sürati derinliğe bağlıdır; derinlik aynı olduğundan v = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v} cm/s değişmez.", "Step 1: The speed of water waves depends on the depth; the depth is unchanged, so v = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v} cm/s stays the same.", "Schritt 1: Die Geschwindigkeit von Wasserwellen hängt von der Tiefe ab; die Tiefe bleibt gleich, also bleibt v = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v} cm/s."),
            w("2. adım: f<sub>2</sub> = v / λ<sub>2</sub> = {v} / {l2} = {f2} Hz.", "Step 2: f<sub>2</sub> = v / λ<sub>2</sub> = {v} / {l2} = {f2} Hz.", "Schritt 2: f<sub>2</sub> = v / λ<sub>2</sub> = {v} / {l2} = {f2} Hz.")]),
        },
        { // k3 sarmal yay (boyuna dalga): el frekansı düşürülüyor; yay boyunca kaç tam dalga sığar
          unit: "",
          vars: { L: { values: [3, 4, 6] }, l1: { values: [40, 50, 60, 75] }, f1: { values: [2, 3, 4] }, f2: { values: [1, 1.5, 2, 2.5] }, v: "l1 * f1", l2: "v / f2", n: "100 * L / l2" },
          where: ["f2 < f1", isInt("n"), ...dist(["n", "100 * L / l1", "100 * L * f1 / (l1 * f2)", "2 * n", "100 * L * f2 / (l1 * f1) + 1"])],
          answer: "n", distractors: ["100 * L / l1", "2 * n", "n + 1", "100 * L * f2 * f2 / (l1 * f1 * f1)"],
          decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 170), lp = 2 * v.l1, y = 80, x0 = 40;
            const par = [];
            for (let x = x0; x < 322; x += lp) { const a = Math.min(x + 0.35 * lp, 322), b = Math.min(x + lp, 322); par.push(f.yayCiz(x, y, a, y, 8, 12)); if (b > a + 2) par.push(f.yayCiz(a, y, b, y, 3, 12)); }
            s.add(...par, f.box(10, y - 14, 30, 28, ""), f.dimH(x0 + 0.175 * lp, x0 + 1.175 * lp, y - 32, "λ_1 = " + f.$("l1") + " cm", false, true),
              lbl(f, 25, y + 32, "f_1 = " + f.$("f1") + " Hz", "start"), lbl(f, 25, 140, sonra(f) + "f_2 = " + f.$("f2") + " Hz", "start", true),
              lbl(f, 320, 140, FC(f, "yay boyu ", "spring length ", "Federlänge ") + f.$("L") + " m", "end", true));
            return s;
          },
          text: X((w) => w("Yerde gergin duran {L} m uzunluğundaki sarmal bir yayın ucu {f1} Hz frekansla ileri geri itilip çekildiğinde yayda dalga boyu {l1} cm olan boyuna dalgalar oluşuyor. Yayın gerginliği değiştirilmeden frekans {f2} Hz'e düşürülüyor. Bu durumda yayın tüm uzunluğu boyunca kaç tam dalga bulunur?",
            "A stretched coil spring {L} m long lies on the floor. When its end is pushed and pulled at {f1} Hz, longitudinal waves of wavelength {l1} cm form on it. Without changing the stretch, the frequency is lowered to {f2} Hz. How many complete waves then fit along the whole length of the spring?",
            "Eine gespannte, {L} m lange Schraubenfeder liegt auf dem Boden. Wird ihr Ende mit {f1} Hz vor und zurück bewegt, entstehen Longitudinalwellen mit der Wellenlänge {l1} cm. Ohne die Spannung zu ändern, wird die Frequenz auf {f2} Hz gesenkt. Wie viele vollständige Wellen passen dann auf die ganze Länge der Feder?")),
          steps: X((w) => [
            w("1. adım: Yay aynı kaldığından sürat değişmez: v = {l1} · {f1} = {v} cm/s; yeni dalga boyu λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {l2} cm.", "Step 1: The spring is unchanged, so the speed stays: v = {l1} · {f1} = {v} cm/s; new wavelength λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {l2} cm.", "Schritt 1: Die Feder bleibt gleich, also bleibt die Geschwindigkeit: v = {l1} · {f1} = {v} cm/s; neue Wellenlänge λ<sub>2</sub> = v / f<sub>2</sub> = {v} / {f2} = {l2} cm."),
            w("2. adım: Tam dalga sayısı = yay boyu / λ<sub>2</sub> = {=100*L} cm / {l2} cm = {n} (bir tam dalga = bir sıkışma + bir genleşme).", "Step 2: Number of complete waves = spring length / λ<sub>2</sub> = {=100*L} cm / {l2} cm = {n} (one complete wave = one compression + one rarefaction).", "Schritt 2: Anzahl vollständiger Wellen = Federlänge / λ<sub>2</sub> = {=100*L} cm / {l2} cm = {n} (eine Welle = eine Verdichtung + eine Verdünnung).")]),
        },
        { // k4 su kanalı (yandan): tepenin aldığı yol ve süreden sürat, kaynak frekansından dalga boyu
          decimals: 1,
          vars: { d: { values: [60, 80, 90, 120] }, t: { values: [2, 3, 4] }, f: { values: [2, 3, 4, 5] }, v: "d / t", l: "v / f" },
          where: [isInt("10 * l"), isInt("v"), ...dist(["l", "v", "d * f / t", "d / f", "2 * l"])],
          answer: "l", distractors: ["v", "d * f / t", "d / f", "2 * l"],
          figure: (v, f) => {
            const s = f.svg(340, 180), k = 200 / v.d, lp = v.l * k, x0 = 50, ys = 92, xa = 100, xb = xa + v.d * k;
            s.add(f.vessel(30, 50, 300, 100, 58), f.rect(36, ys - 22, 10, 40, "obj"), f.wave(46, ys, lp, 7, 278),
              f.line(xa, 56, xa, 140, "dash"), f.line(xb, 56, xb, 140, "dash"), f.dimH(xa, xb, 40, "d = " + f.$("d") + " cm", false, true),
              lbl(f, 42, 166, "f = " + f.$("f") + " Hz", "start"), lbl(f, 322, 166, FC(f, "tepe: ", "crest: ", "Wellenberg: ") + "t = " + f.$("t") + " s", "end", true));
            return s;
          },
          text: X((w) => w("Su dolu uzun bir kanalın ucundaki dalga üreteci suya {f} Hz frekansla vurarak periyodik dalgalar oluşturuyor. Bir dalga tepesinin, şekilde gösterilen {d} cm'lik yolu {t} s'de aldığı ölçülüyor. Buna göre kanaldaki dalgaların dalga boyu kaç cm'dir?",
            "A wave generator at the end of a long water channel strikes the water at {f} Hz and produces periodic waves. A wave crest is measured to cover the {d} cm distance shown in {t} s. What is the wavelength of the waves in the channel, in cm?",
            "Ein Wellenerzeuger am Ende einer langen, mit Wasser gefüllten Rinne schlägt mit {f} Hz auf das Wasser und erzeugt periodische Wellen. Ein Wellenberg legt die gezeigte Strecke von {d} cm in {t} s zurück. Wie groß ist die Wellenlänge der Wellen in cm?")),
          steps: X((w) => [
            w("1. adım: Tepenin sürati dalganın süratidir: v = d / t = {d} / {t} = {v} cm/s.", "Step 1: The speed of the crest is the wave speed: v = d / t = {d} / {t} = {v} cm/s.", "Schritt 1: Die Geschwindigkeit des Wellenbergs ist die Wellengeschwindigkeit: v = d / t = {d} / {t} = {v} cm/s."),
            w("2. adım: Frekans kaynağa bağlıdır: λ = v / f = {v} / {f} = {l} cm.", "Step 2: The frequency is set by the source: λ = v / f = {v} / {f} = {l} cm.", "Schritt 2: Die Frequenz gibt die Quelle vor: λ = v / f = {v} / {f} = {l} cm.")]),
        },
        { // k5 makaradan sarkan kütle 4 katına çıkıyor (sürat 2 katı) ve frekans değişiyor
          vars: { l1: { values: [20, 24, 30, 40] }, f1: { values: [5, 6, 8] }, f2: { values: [10, 12, 15, 16, 20] }, m: { values: [0.5, 1, 2] }, M: "4 * m", v1: "l1 * f1", v2: "2 * v1", l2: "v2 / f2" },
          where: ["f2 != f1", isInt("l2"), ...dist(["l2", "v1 / f2", "4 * v1 / f2", "2 * l1", "2 * l1 * f2 / f1"])],
          answer: "l2", distractors: ["v1 / f2", "4 * v1 / f2", "2 * l1", "2 * l1 * f2 / f1"],
          decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 200), lp = 3 * v.l1, y = 60, xm = 290, L = Math.floor((xm - 66) / (lp / 2)) * (lp / 2);
            s.add(f.box(10, y - 16, 34, 32, ""), f.line(44, y, 56, y), f.wave(56, y, lp, 16, L), f.line(56 + L, y, xm, y),
              f.line(xm, y + 12, xm - 22, y + 44, "ln thick"), f.makara(xm, y + 12, 12), f.line(xm + 12, y + 12, xm + 12, 120), f.box(xm - 2, 120, 28, 26, "m"),
              f.dimH(56 + lp / 4, 56 + lp * 1.25, y - 30, "λ_1 = " + f.$("l1") + " cm", false, true),
              lbl(f, 27, y + 30, "f_1 = " + f.$("f1") + " Hz"), lbl(f, 304, 166, "m = " + f.$("m") + " kg", "end"),
              lbl(f, 20, 186, sonra(f) + "4m, f_2 = " + f.$("f2") + " Hz", "start", true));
            return s;
          },
          text: X((w) => w("Yatay bir ipin bir ucu {f1} Hz frekansla titreşen bir vibratöre bağlı; diğer ucu sürtünmesiz bir makaradan geçirilip {m} kg kütleli bir cisme bağlanmış ve ipte dalga boyu {l1} cm olan dalgalar oluşuyor. Asılan kütle {M} kg yapılınca ipteki dalga sürati 2 katına çıkıyor; aynı anda vibratörün frekansı {f2} Hz'e ayarlanıyor. İpteki yeni dalgaların dalga boyu kaç cm olur?",
            "One end of a horizontal string is attached to a vibrator oscillating at {f1} Hz; the other end passes over a frictionless pulley and holds a {m} kg mass, and waves of wavelength {l1} cm form on the string. When the hanging mass is made {M} kg, the wave speed on the string doubles; at the same time the vibrator is set to {f2} Hz. What is the new wavelength on the string, in cm?",
            "Ein Ende eines waagerechten Seils hängt an einem Vibrator mit {f1} Hz; das andere Ende läuft über eine reibungsfreie Rolle und trägt eine Masse von {m} kg, und auf dem Seil entstehen Wellen der Wellenlänge {l1} cm. Wird die angehängte Masse auf {M} kg erhöht, verdoppelt sich die Wellengeschwindigkeit; gleichzeitig wird der Vibrator auf {f2} Hz eingestellt. Wie groß ist die neue Wellenlänge in cm?")),
          steps: X((w) => [
            w("1. adım: İlk sürat v<sub>1</sub> = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v1} cm/s. Gerilme 4 katına çıkınca sürat 2 katı olur: v<sub>2</sub> = {v2} cm/s (sürat gerilmeyle doğru orantılı değildir).", "Step 1: Initial speed v<sub>1</sub> = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v1} cm/s. With four times the tension the speed doubles: v<sub>2</sub> = {v2} cm/s (speed is not proportional to tension).", "Schritt 1: Anfangsgeschwindigkeit v<sub>1</sub> = λ<sub>1</sub>·f<sub>1</sub> = {l1} · {f1} = {v1} cm/s. Bei vierfacher Spannkraft verdoppelt sich die Geschwindigkeit: v<sub>2</sub> = {v2} cm/s (nicht proportional zur Spannkraft)."),
            w("2. adım: λ<sub>2</sub> = v<sub>2</sub> / f<sub>2</sub> = {v2} / {f2} = {l2} cm.", "Step 2: λ<sub>2</sub> = v<sub>2</sub> / f<sub>2</sub> = {v2} / {f2} = {l2} cm.", "Schritt 2: λ<sub>2</sub> = v<sub>2</sub> / f<sub>2</sub> = {v2} / {f2} = {l2} cm.")]),
        },
      ],
    });
  }
})();
