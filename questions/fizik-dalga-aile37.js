// FİZİK · dalga (10. sınıf, Maarif 10 · FİZ.10.4.4) — K14 aile-37 (#63): 1 açık uçlu kalıp.
//   Aynı kaynaktan aynı anda çıkan, farklı süratle yayılan iki dalganın varış süresi farkından kaynağın uzaklığı;
//   yavaş dalganın varış süresi ve dalga boyu (λ = v/f); farkın uzaklıkla değişimi ve gerekçe.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;

  // ---- şekil parçaları (yandan görünüş; ölçeksiz sahne, uzaklık "d = ?" ile) ----
  const hizOk = (f, x1, x2, y, et) => f.arrow(x1, y, x2, y, "acc", 8) + f.text((x1 + x2) / 2, y - 11, et, { halo: true, size: 11 });
  const W = 340, H = 190;
  function depremFig(f, v) {
    const s = f.svg(W, H), yz = 60, ox = 60, oy = 160, ix = 290;
    s.add(f.rect(14, yz, W - 28, H - yz - 6, "liq2"), f.line(14, yz, W - 14, yz));
    s.add(f.rect(ix - 14, yz - 22, 28, 22, "obj", 2), f.text(ix, yz - 34, FC(f, "istasyon", "station", "Station"), { cls: "mut", halo: true }));
    s.add(f.circle(ox, oy, 6, "obj"), f.text(ox, oy + 18, FC(f, "odak", "focus", "Herd"), { cls: "mut", halo: true }));
    s.add(f.dashed(ox + 6, oy - 3, ix - 4, yz + 2), f.text(150, 102, "d = ?", { halo: true }));
    s.add(f.text(24, 80, "P: " + f.n(v.v1) + " km/s", { halo: true, size: 11, a: "start" }), f.text(24, 98, "S: " + f.n(v.v2) + " km/s", { halo: true, size: 11, a: "start" }));
    s.add(f.text(14, 14, "Δt = " + f.n(v.dt) + " s", { a: "start", halo: true }));
    return s;
  }
  function rayFig(f, v) {
    const s = f.svg(W, H), yr = 150;
    s.add(f.zemin("ray", 14, W - 14, yr), f.kisi(44, yr, 50, 1), f.line(61, yr - 34, 70, yr - 6), f.rect(64, yr - 8, 12, 6, "obj", 1));
    // kulağı raya dayalı, çömelmiş çocuk
    s.add(f.circle(292, yr - 7, 6, "obj"), f.line(297, yr - 10, 316, yr - 24), f.line(316, yr - 24, 326, yr), f.line(316, yr - 24, 308, yr), f.line(306, yr - 16, 300, yr - 2));
    s.add(f.text(44, yr - 62, FC(f, "işçi", "worker", "Arbeiter"), { cls: "mut", halo: true }), f.text(308, yr - 40, FC(f, "çocuk", "child", "Kind"), { cls: "mut", halo: true }));
    s.add(hizOk(f, 96, 250, 72, FC(f, "hava: ", "air: ", "Luft: ") + f.n(v.v2) + " m/s"), hizOk(f, 96, 250, 118, FC(f, "çelik ray: ", "steel rail: ", "Stahlschiene: ") + f.n(v.v1) + " m/s"));
    s.add(f.dimH(70, 292, 172, "d = ?", true, true), f.text(W - 10, 14, "Δt = " + f.n(v.dt) + " s", { a: "end", halo: true }));
    return s;
  }
  function golFig(f, v) {
    const s = f.svg(W, H), ys = 96;
    s.add(f.rect(14, ys, W - 60, H - ys - 8, "liq"), f.line(14, ys, W - 46, ys), f.poly([[W - 46, ys], [W - 14, ys - 30], [W - 14, H - 8], [W - 46, H - 8]], "liq2"));
    s.add(f.circle(40, ys - 2, 9, "obj"), f.line(40, ys + 7, 40, ys + 22), f.text(40, ys - 22, FC(f, "şamandıra", "buoy", "Boje"), { cls: "mut", halo: true }));
    s.add(f.circle(W - 60, ys + 50, 5, "obj"), f.text(W - 60, ys + 66, FC(f, "hidrofon", "hydrophone", "Hydrofon"), { cls: "mut", halo: true }));
    s.add(f.circle(W - 40, ys - 44, 5, "obj"), f.line(W - 40, ys - 39, W - 40, ys - 22), f.text(W - 40, ys - 58, FC(f, "mikrofon", "microphone", "Mikrofon"), { cls: "mut", halo: true }));
    s.add(hizOk(f, 70, 230, ys - 36, FC(f, "hava: ", "air: ", "Luft: ") + f.n(v.v2) + " m/s"), hizOk(f, 70, 230, ys + 46, FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.v1) + " m/s"));
    s.add(f.text(150, 14, "Δt = " + f.n(v.dt) + " s", { halo: true }));
    return s;
  }
  function telFig(f, v) {
    const s = f.svg(W, 214), yz = 164, h = 58, yh = 125;
    s.add(f.ground(14, W - 14, yz), f.rect(65, yh - 6, 6, yz - yh + 6, "obj"), f.rect(W - 71, yh - 6, 6, yz - yh + 6, "obj"), f.line(61, yh, W - 61, yh));
    s.add(f.kisi(40, yz, h, 1), f.text(40, yz - h - 10, FC(f, "öğrenci", "student", "Schüler"), { cls: "mut", halo: true }));
    s.add(f.kisi(W - 40, yz, h, -1), f.text(W - 40, yz - h - 10, FC(f, "arkadaş", "friend", "Freund"), { cls: "mut", halo: true }));
    s.add(hizOk(f, 230, 100, 40, FC(f, "hava: ", "air: ", "Luft: ") + f.n(v.v1) + " m/s"), hizOk(f, 230, 100, 92, FC(f, "tel: ", "wire: ", "Draht: ") + f.n(v.v2) + " m/s"));
    s.add(f.dimH(68, W - 68, yz + 24, "d = ?", true, true), f.text(W - 10, 14, "Δt = " + f.n(v.dt) + " s", { a: "end", halo: true }));
    return s;
  }
  function simsekFig(f, v) {
    const s = f.svg(W, H), yz = 158;
    s.add(f.ground(14, W - 14, yz), f.path("M 30 40 q 10 -22 30 -12 q 14 -16 32 -2 q 22 -4 20 16 z", "obj"));
    s.add(f.polyline([[66, 44], [56, 80], [70, 80], [58, 120], [74, 116], [62, 156]], "ln thick"));
    s.add(f.kisi(296, yz, 44, -1), f.text(296, yz - 56, FC(f, "gözlemci", "observer", "Beobachter"), { cls: "mut", halo: true }));
    s.add(hizOk(f, 100, 260, 70, FC(f, "ışık: 3·10⁸ m/s", "light: 3·10⁸ m/s", "Licht: 3·10⁸ m/s")), hizOk(f, 100, 260, 116, FC(f, "ses: ", "sound: ", "Schall: ") + f.n(v.v2) + " m/s"));
    s.add(f.dimH(62, 296, yz + 16, "d = ?", true, true), f.text(W - 10, 14, "Δt = " + f.n(v.dt) + " s", { a: "end", halo: true }));
    return s;
  }

  // ---- maddeler: 1) d = Δt·v₁·v₂/(v₁ − v₂)  2) yavaş dalganın varış süresi  3) yavaş dalganın dalga boyu  4) uzaklık değişince Δt  5) gerekçe ----
  const D = "dt * v1 * v2 / (v1 - v2)";
  const VARS = (o) => Object.assign({}, o, { q: { values: [0, 1] }, d: D, t2: "(" + D + ") / v2", lam: "v2 / f" });
  // kurgu maddeleri: u (uzaklık birimi), ul (dalga boyu birimi), dd (uzaklık ondalığı), s1..s3 madde metinleri {tr,en,de}
  const mad = (o) => [
    Object.assign({ unit: o.u, decimals: o.dd, text: o.s1 }, o.sol1 ? { solution: o.sol1 } : {}),
    { text: o.s2 },
    { unit: o.ul, text: o.s3 },
    {},
    {},
  ];
  QB.add({
    id: "yazili-dalga-iki-dalga-varis-farki", subject: "fizik", topic: "dalga", grade: 10, level: 2,
    aile: "dalga-varis-farki", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.10.4.4",
    parts: [
      { kind: "number", points: 3, unit: "km", answer: "d", decimals: 1,
        text: L3("Kaynağın gözlem noktasına uzaklığı kaçtır?", "How far is the source from the observation point?", "Wie weit ist die Quelle vom Beobachtungspunkt entfernt?"),
        partial: [{ points: 1, text: L3("Varış sürelerini t = d / v ile yazar.", "Writes the arrival times as t = d / v.", "Schreibt die Laufzeiten als t = d / v.") }, { points: 1, text: L3("d/v₂ − d/v₁ = Δt eşitliğini kurar.", "Sets up d/v₂ − d/v₁ = Δt.", "Stellt d/v₂ − d/v₁ = Δt auf.") }],
        solution: L3("d/v₂ − d/v₁ = Δt → d = Δt·v₁·v₂ / (v₁ − v₂) = {dt}·{v1}·{v2} / ({v1} − {v2}) = {d:1}", "d/v₂ − d/v₁ = Δt → d = Δt·v₁·v₂ / (v₁ − v₂) = {dt}·{v1}·{v2} / ({v1} − {v2}) = {d:1}", "d/v₂ − d/v₁ = Δt → d = Δt·v₁·v₂ / (v₁ − v₂) = {dt}·{v1}·{v2} / ({v1} − {v2}) = {d:1}") },
      { kind: "number", points: 2, unit: "s", answer: "t2", decimals: 2,
        text: L3("Yavaş dalga kaynaktan kaç s sonra ulaşır?", "How many seconds after leaving the source does the slower wave arrive?", "Wie viele Sekunden nach dem Aussenden kommt die langsamere Welle an?"),
        partial: [{ points: 1, text: L3("t₂ = d / v₂ bağıntısını kullanır.", "Uses t₂ = d / v₂.", "Verwendet t₂ = d / v₂.") }],
        solution: L3("t₂ = d / v₂ = {d:1} / {v2} = {t2:2} s", "t₂ = d / v₂ = {d:1} / {v2} = {t2:2} s", "t₂ = d / v₂ = {d:1} / {v2} = {t2:2} s") },
      { kind: "number", points: 2, unit: "m", answer: "lam", decimals: 2,
        text: L3("Yavaş dalganın frekansı {f} Hz ise dalga boyu kaçtır?", "If the frequency of the slower wave is {f} Hz, what is its wavelength?", "Wie groß ist die Wellenlänge der langsameren Welle, wenn ihre Frequenz {f} Hz beträgt?"),
        partial: [{ points: 1, text: L3("λ = v / f bağıntısını yazar.", "Writes λ = v / f.", "Schreibt λ = v / f.") }],
        solution: L3("λ = v₂ / f = {v2} / {f} = {lam:2}", "λ = v₂ / f = {v2} / {f} = {lam:2}", "λ = v₂ / f = {v2} / {f} = {lam:2}") },
      { kind: "select", points: 2,
        text: L3("Kaynak gözlem noktasına {if:q == 0|iki kat daha uzak|yarı uzaklıkta} olsaydı iki dalganın varış süreleri arasındaki fark (Δt) nasıl değişirdi?", "How would the difference between the arrival times (Δt) change if the source were {if:q == 0|twice as far from|half as far from} the observation point?", "Wie würde sich der Unterschied der Ankunftszeiten (Δt) ändern, wenn die Quelle {if:q == 0|doppelt so weit vom|halb so weit vom} Beobachtungspunkt entfernt wäre?"),
        change: { before: "dt", after: "if(q == 0, 2 * dt, dt / 2)" },
        solution: L3("Δt = d·(1/v₂ − 1/v₁) uzaklıkla doğru orantılıdır: {if:q == 0|d iki katına çıkınca Δt de iki katına çıkar → artar.|d yarıya inince Δt de yarıya iner → azalır.}", "Δt = d·(1/v₂ − 1/v₁) is proportional to the distance: {if:q == 0|doubling d doubles Δt → increases.|halving d halves Δt → decreases.}", "Δt = d·(1/v₂ − 1/v₁) ist proportional zum Abstand: {if:q == 0|verdoppelt sich d, verdoppelt sich Δt → nimmt zu.|halbiert sich d, halbiert sich Δt → nimmt ab.}") },
      { kind: "text", points: 4,
        text: L3("Bir arkadaşınız “Hızlı dalga önce ulaşır, çünkü kaynak onu daha önce üretir; kaynak ne kadar uzakta olursa olsun iki dalga arasındaki süre farkı aynı kalır.” diyor. Bu görüşe katılıp katılmadığınızı, dalgaların yayılma süratini neyin belirlediğini ve 1. ile 4. maddelerdeki sonuçlarınızı kullanarak açıklayınız.",
          "A classmate says: “The faster wave arrives first because the source produces it earlier; however far away the source is, the time difference between the two waves stays the same.” Explain whether you agree, using what determines the speed of a wave and your results from parts 1 and 4.",
          "Ein Mitschüler sagt: „Die schnellere Welle kommt zuerst an, weil die Quelle sie früher erzeugt; wie weit die Quelle auch entfernt ist, der Zeitunterschied zwischen den beiden Wellen bleibt gleich.“ Erkläre mit dem, was die Ausbreitungsgeschwindigkeit einer Welle bestimmt, und mit deinen Ergebnissen aus den Teilen 1 und 4, ob du zustimmst."),
        model: L3("Katılmam. İki dalga kaynaktan aynı anda çıkar; önce ulaşan, yayıldığı ortamda (ya da dalga türü nedeniyle) daha hızlı olandır. Yayılma süratini kaynak değil, dalganın türü ve ortamın özellikleri belirler. Varış süreleri d/v₁ ve d/v₂ olduğundan fark Δt = d·(1/v₂ − 1/v₁) uzaklıkla doğru orantılıdır: bu ölçümde d = {d:1} için Δt = {dt} s'dir; kaynak iki kat uzakta olsaydı Δt de iki katına çıkardı. Bu yüzden süre farkından uzaklık hesaplanabilir.",
          "I disagree. Both waves leave the source at the same moment; the one that arrives first is the one that travels faster in its medium (or because of its wave type). The speed is set by the type of wave and the properties of the medium, not by the source. The arrival times are d/v₁ and d/v₂, so the difference Δt = d·(1/v₂ − 1/v₁) is proportional to the distance: here d = {d:1} gives Δt = {dt} s; with the source twice as far away, Δt would double. That is why the distance can be calculated from the time difference.",
          "Ich stimme nicht zu. Beide Wellen verlassen die Quelle im selben Augenblick; zuerst kommt die an, die sich in ihrem Medium (oder wegen ihrer Wellenart) schneller ausbreitet. Die Geschwindigkeit wird von der Wellenart und den Eigenschaften des Mediums bestimmt, nicht von der Quelle. Die Laufzeiten sind d/v₁ und d/v₂, der Unterschied Δt = d·(1/v₂ − 1/v₁) ist also proportional zum Abstand: hier gehört zu d = {d:1} der Wert Δt = {dt} s; bei doppeltem Abstand wäre Δt doppelt so groß. Deshalb lässt sich der Abstand aus dem Zeitunterschied berechnen."),
        rubric: [
          { points: 1, text: L3("Görüşe katılmadığını ve iki dalganın aynı anda çıktığını belirtir.", "States disagreement and that both waves leave at the same moment.", "Gibt an, nicht zuzustimmen, und dass beide Wellen gleichzeitig starten.") },
          { points: 1, text: L3("Süratin kaynağa değil dalga türüne/ortama bağlı olduğunu söyler.", "Says that the speed depends on the wave type/medium, not on the source.", "Sagt, dass die Geschwindigkeit von Wellenart/Medium und nicht von der Quelle abhängt.") },
          { points: 2, text: L3("Δt'nin uzaklıkla doğru orantılı olduğunu kendi sonuçlarıyla (d ve Δt) gösterir.", "Uses the results obtained (d and Δt) to show that Δt is proportional to the distance.", "Zeigt mit den eigenen Ergebnissen (d und Δt), dass Δt proportional zum Abstand ist.") },
        ] },
    ],
    scenarios: [
      { // k1 deprem: P ve S dalgaları, sismograf istasyonu (km, km/s)
        vars: VARS({ i: { values: [0, 1, 2] }, v1: "pick(i + 1, 6, 8, 7.5)", v2: "pick(i + 1, 4, 4.8, 4.5)", dt: { values: [5, 8, 10, 15, 20] }, f: { values: [0.5, 1, 2] } }),
        figure: (v, f) => depremFig(f, v),
        text: X((w) => w("Bir depremin odağından aynı anda P ve S dalgaları yayılıyor. Kayalarda P dalgasının sürati {v1} km/s, S dalgasınınki {v2} km/s'dir. Bir sismograf istasyonu S dalgasını, P dalgasından Δt = {dt} s sonra kaydediyor. Dalgaların odaktan istasyona düz bir yol boyunca sabit süratle gittiğini kabul ederek aşağıdaki soruları cevaplayınız.",
          "P and S waves spread out at the same moment from the focus of an earthquake. In the rocks the P wave travels at {v1} km/s and the S wave at {v2} km/s. A seismograph station records the S wave Δt = {dt} s after the P wave. Assuming the waves travel along a straight path from the focus to the station at constant speed, answer the following questions.",
          "Vom Herd eines Erdbebens breiten sich gleichzeitig P- und S-Wellen aus. Im Gestein läuft die P-Welle mit {v1} km/s, die S-Welle mit {v2} km/s. Eine Seismografenstation zeichnet die S-Welle Δt = {dt} s nach der P-Welle auf. Nimm an, dass die Wellen auf geradem Weg mit konstanter Geschwindigkeit vom Herd zur Station laufen, und beantworte die folgenden Fragen.")),
        parts: mad({ u: "km", ul: "km", dd: 1,
          s1: L3("Depremin odağı ile istasyon arasındaki uzaklık kaç km'dir?", "What is the distance between the focus of the earthquake and the station, in km?", "Wie groß ist der Abstand zwischen dem Erdbebenherd und der Station, in km?"),
          s2: L3("S dalgası, deprem başladıktan kaç s sonra istasyona ulaşır?", "How many seconds after the start of the earthquake does the S wave reach the station?", "Wie viele Sekunden nach Beginn des Bebens erreicht die S-Welle die Station?"),
          s3: L3("S dalgasının frekansı {f} Hz ise kayalardaki dalga boyu kaç km'dir?", "If the frequency of the S wave is {f} Hz, what is its wavelength in the rocks, in km?", "Wie groß ist die Wellenlänge der S-Welle im Gestein, in km, wenn ihre Frequenz {f} Hz beträgt?") }),
      },
      { // k2 rayda ve havada ses: kulağını raya dayayan çocuk, çekiçle vuran işçi
        vars: VARS({ v1: { values: [5100] }, v2: { values: [340] }, dt: { values: [0.5, 1, 1.5, 2] }, f: { values: [680, 850, 1360] } }),
        figure: (v, f) => rayFig(f, v),
        text: X((w) => w("Bir demiryolu hattında işçi, rayın ucuna çekiçle bir kez vuruyor. Uzaktaki bir çocuk kulağını raya dayamış durumda; çocuk sesi önce raydan, Δt = {dt} s sonra da havadan duyuyor. Sesin çelik raydaki sürati {v1} m/s, havadaki sürati {v2} m/s'dir. Buna göre aşağıdaki soruları cevaplayınız.",
          "On a railway line a worker strikes the end of a rail once with a hammer. A child some distance away has an ear pressed to the rail; the child hears the sound first through the rail and Δt = {dt} s later through the air. The speed of sound in the steel rail is {v1} m/s and in air {v2} m/s. Answer the following questions.",
          "An einer Bahnstrecke schlägt ein Arbeiter einmal mit dem Hammer auf das Ende einer Schiene. Ein Kind in einiger Entfernung hält das Ohr an die Schiene; es hört den Schlag zuerst über die Schiene und Δt = {dt} s später über die Luft. Die Schallgeschwindigkeit beträgt im Stahl der Schiene {v1} m/s, in Luft {v2} m/s. Beantworte die folgenden Fragen.")),
        parts: mad({ u: "m", ul: "m", dd: 0,
          s1: L3("Çekicin vurduğu nokta ile çocuk arasındaki uzaklık kaç m'dir?", "What is the distance between the point struck by the hammer and the child, in m?", "Wie groß ist der Abstand zwischen der Schlagstelle und dem Kind, in m?"),
          s2: L3("Havadan gelen ses, vuruştan kaç s sonra çocuğa ulaşır?", "How many seconds after the strike does the sound through the air reach the child?", "Wie viele Sekunden nach dem Schlag erreicht der Luftschall das Kind?"),
          s3: L3("Havadaki sesin frekansı {f} Hz ise dalga boyu kaç m'dir?", "If the frequency of the sound in air is {f} Hz, what is its wavelength, in m?", "Wie groß ist die Wellenlänge des Luftschalls in m, wenn seine Frequenz {f} Hz beträgt?") }),
      },
      { // k3 göl: şamandıradaki kaynak, kıyıda su altı hidrofonu ve havada mikrofon
        vars: VARS({ v1: { values: [1500] }, v2: { values: [340] }, dt: { values: [1, 1.5, 2, 3] }, f: { values: [170, 340, 425] } }),
        figure: (v, f) => golFig(f, v),
        text: X((w) => w("Bir gölde şamandıraya bağlı bir kaynak kısa bir ses darbesi yayıyor; ses hem suda hem havada yayılıyor. Kıyıdaki bir ölçüm istasyonunun su içindeki hidrofonu darbeyi, havadaki mikrofonundan Δt = {dt} s önce algılıyor. Sesin sudaki sürati {v1} m/s, havadaki sürati {v2} m/s'dir; hidrofon ve mikrofonun kaynağa uzaklıkları eşit kabul ediliyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "On a lake a source fixed to a buoy emits a short sound pulse that travels both through the water and through the air. The underwater hydrophone of a measuring station on the shore detects the pulse Δt = {dt} s before the station's microphone in the air. The speed of sound is {v1} m/s in water and {v2} m/s in air; the hydrophone and the microphone are taken to be equally far from the source. Answer the following questions.",
          "Auf einem See sendet eine an einer Boje befestigte Quelle einen kurzen Schallimpuls aus, der sich im Wasser und in der Luft ausbreitet. Das Unterwasser-Hydrofon einer Messstation am Ufer registriert den Impuls Δt = {dt} s früher als das Mikrofon der Station in der Luft. Die Schallgeschwindigkeit beträgt in Wasser {v1} m/s, in Luft {v2} m/s; Hydrofon und Mikrofon gelten als gleich weit von der Quelle entfernt. Beantworte die folgenden Fragen.")),
        parts: mad({ u: "m", ul: "m", dd: 0,
          s1: L3("Şamandıra ile ölçüm istasyonu arasındaki uzaklık kaç m'dir?", "What is the distance between the buoy and the measuring station, in m?", "Wie groß ist der Abstand zwischen der Boje und der Messstation, in m?"),
          s2: L3("Havadaki ses, darbe yayıldıktan kaç s sonra mikrofona ulaşır?", "How many seconds after the pulse is emitted does the sound in air reach the microphone?", "Wie viele Sekunden nach dem Aussenden erreicht der Luftschall das Mikrofon?"),
          s3: L3("Darbenin frekansı {f} Hz ise havadaki dalga boyu kaç m'dir?", "If the frequency of the pulse is {f} Hz, what is its wavelength in air, in m?", "Wie groß ist die Wellenlänge in Luft in m, wenn die Frequenz des Impulses {f} Hz beträgt?") }),
      },
      { // k4 gergin tel: bu kez yavaş olan teldeki atma, hızlı olan havadaki ses
        vars: VARS({ v1: { values: [340] }, v2: { values: [68, 170] }, dt: { values: [0.2, 0.3, 0.4, 0.5, 1, 1.5] }, f: { values: [5, 10, 17] } }),
        where: ["(" + D + ") >= 40", "(" + D + ") <= 150"],
        figure: (v, f) => telFig(f, v),
        text: X((w) => w("İki direk arasına uzun bir çelik tel gerilmiştir. Bir uçta duran arkadaşınız tele kısa bir darbe vuruyor; darbe teli tıklatıp bir ses çıkarırken telde de bir atma oluşturuyor. Diğer uçta teli hafifçe tutan öğrenci, tıklama sesini duyduktan Δt = {dt} s sonra atmayı elinde hissediyor. Atma telde {v2} m/s süratle ilerler; ses ise havada {v1} m/s süratle yayılır. Buna göre aşağıdaki soruları cevaplayınız.",
          "A long steel wire is stretched between two poles. A friend at one end gives the wire a short blow; the blow makes a click and also sends a pulse along the wire. The student lightly holding the other end feels the pulse in the hand Δt = {dt} s after hearing the click. The pulse travels along the wire at {v2} m/s, while sound travels through the air at {v1} m/s. Answer the following questions.",
          "Zwischen zwei Masten ist ein langer Stahldraht gespannt. Ein Freund an einem Ende gibt dem Draht einen kurzen Schlag; dabei entsteht ein Klick und zugleich ein Puls auf dem Draht. Der Schüler, der das andere Ende leicht festhält, spürt den Puls Δt = {dt} s, nachdem er den Klick gehört hat. Der Puls läuft mit {v2} m/s über den Draht, der Schall breitet sich in Luft mit {v1} m/s aus. Beantworte die folgenden Fragen.")),
        parts: mad({ u: "m", ul: "m", dd: 1,
          s1: L3("Telin iki ucu arasındaki uzaklık kaç m'dir?", "What is the distance between the two ends of the wire, in m?", "Wie groß ist der Abstand zwischen den beiden Drahtenden, in m?"),
          s2: L3("Atma, darbeden kaç s sonra öğrencinin eline ulaşır?", "How many seconds after the blow does the pulse reach the student's hand?", "Wie viele Sekunden nach dem Schlag erreicht der Puls die Hand des Schülers?"),
          s3: L3("Tel {f} Hz frekansla titreştirilirse teldeki dalganın dalga boyu kaç m olur?", "If the wire is made to vibrate at {f} Hz, what is the wavelength of the wave on the wire, in m?", "Wie groß ist die Wellenlänge der Welle auf dem Draht in m, wenn er mit {f} Hz in Schwingung versetzt wird?") }),
      },
      { // k5 şimşek ve gök gürültüsü: ışık neredeyse anında gelir
        vars: VARS({ v1: { values: [300000000] }, v2: { values: [340] }, dt: { values: [3, 4.5, 6, 9] }, f: { values: [50, 85, 100] } }),
        figure: (v, f) => simsekFig(f, v),
        text: X((w) => w("Bir gözlemci, uzaktaki bir şimşeğin ışığını gördükten Δt = {dt} s sonra gök gürültüsünü duyuyor. Işığın havadaki sürati yaklaşık 3·10⁸ m/s, sesin havadaki sürati {v2} m/s'dir. Işık ve ses şimşeğin düştüğü yerden aynı anda çıkıp düz bir yol boyunca yayılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "An observer hears the thunder Δt = {dt} s after seeing the flash of a distant lightning strike. The speed of light in air is about 3·10⁸ m/s and the speed of sound in air is {v2} m/s. The light and the sound leave the point of the strike at the same moment and travel along a straight path. Answer the following questions.",
          "Ein Beobachter hört den Donner Δt = {dt} s, nachdem er den Blitz eines entfernten Gewitters gesehen hat. Die Lichtgeschwindigkeit in Luft beträgt etwa 3·10⁸ m/s, die Schallgeschwindigkeit in Luft {v2} m/s. Licht und Schall starten gleichzeitig am Einschlagort und breiten sich geradlinig aus. Beantworte die folgenden Fragen.")),
        parts: mad({ u: "m", ul: "m", dd: 0,
          sol1: L3("Işık {=d/3e8*1e6:2} μs'de gelir; bu süre Δt yanında ihmal edilir. d ≈ v<sub>ses</sub>·Δt; tam hesap: d = Δt·c·v<sub>ses</sub> / (c − v<sub>ses</sub>) = {dt} · {v2} ≈ {d:0} m",
            "The light arrives after {=d/3e8*1e6:2} μs, negligible compared with Δt. d ≈ v<sub>sound</sub>·Δt; exactly: d = Δt·c·v<sub>sound</sub> / (c − v<sub>sound</sub>) = {dt} · {v2} ≈ {d:0} m",
            "Das Licht braucht {=d/3e8*1e6:2} μs, vernachlässigbar gegenüber Δt. d ≈ v<sub>Schall</sub>·Δt; genau: d = Δt·c·v<sub>Schall</sub> / (c − v<sub>Schall</sub>) = {dt} · {v2} ≈ {d:0} m"),
          s1: L3("Şimşeğin düştüğü yer ile gözlemci arasındaki uzaklık kaç m'dir? (Işığın yolculuk süresinin ihmal edilebilecek kadar küçük olduğunu gösteriniz.)", "What is the distance between the point of the strike and the observer, in m? (Show that the travel time of the light is negligibly small.)", "Wie groß ist der Abstand zwischen Einschlagort und Beobachter, in m? (Zeige, dass die Laufzeit des Lichts vernachlässigbar klein ist.)"),
          s2: L3("Gök gürültüsü, şimşekten kaç s sonra gözlemciye ulaşır?", "How many seconds after the strike does the thunder reach the observer?", "Wie viele Sekunden nach dem Blitz erreicht der Donner den Beobachter?"),
          s3: L3("Gök gürültüsünün baskın frekansı {f} Hz ise dalga boyu kaç m'dir?", "If the dominant frequency of the thunder is {f} Hz, what is its wavelength, in m?", "Wie groß ist die Wellenlänge des Donners in m, wenn seine vorherrschende Frequenz {f} Hz beträgt?") }),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
