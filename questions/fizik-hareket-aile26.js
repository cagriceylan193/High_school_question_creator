// FİZİK · hareket (10. sınıf, zor) — aile-26 (#35): eşit ardışık aralıklardan ivme, duraklar arasında en kısa
// süreli hareket ve düzgün hızlanan cismin yol ortası / zaman ortası sürati.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile26.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  // Bayraklı direk (yol kenarı işareti), tabanı (x, y)
  const direk = (f, x, y, ad) => f.line(x, y, x, y - 44, "thick") + f.poly([[x, y - 44], [x + 14, y - 39], [x, y - 34]], "obj") + f.text(x, y - 52, ad, { cls: "b" });
  // A, B, C direkleri ve iki eşit aralık (sağa doğru hareket)
  const ucDirek = (f, v, o) => {
    const s = f.svg(360, 175), y = 130;
    s.add(f.ground(10, 350, y), direk(f, 60, y, "A"), direk(f, 180, y, "B"), direk(f, 300, y, "C"),
      f.dimH(60, 180, 150, o.d || "d", true), f.dimH(180, 300, 150, o.d || "d", true),
      f.text(120, 56, "t₁ = " + f.n(v.t1) + " s", { halo: true }), f.text(240, 56, "t₂ = " + f.n(v.t2) + " s", { halo: true }),
      f.simgeBuyuk(o.ic || "car", 34, y - 12, 1.1), f.arrow(14, 96, 54, 96, "acc", 8));
    if (o.not) s.add(f.text(350, 18, o.not, { a: "end" }));
    if (o.sag) s.add(f.text(350, 38, o.sag, { a: "end", halo: true }));
    return s;
  };

  // ---------- Aile "hareket-ardisik-aralik" (10 | hareket | zor) ----------
  const tWhere = ["a * t1 <= 12"];
  const tVars = { a: { values: [1, 2, 3, 4] }, t1: { values: [3, 6] }, t2: "2 * t1 / 3",
    vA: "a * (t1 * t2 + (t2 * t2 - t1 * t1) / 2) / (t1 - t2)", d: "vA * t1 + a * t1 * t1 / 2" };
  QB.add({
    id: "fiz10-hareket-ardisik-aralik-zor", subject: "fizik", topic: "hareket", grade: 10, level: 3,
    aile: "hareket-ardisik-aralik",
    unit: "m/s²", decimals: 2,
    scenarios: [
      { // k1 eşit aralıklar, süreler → ivme
        vars: tVars, where: tWhere,
        answer: "2 * d * (t1 - t2) / (t1 * t2 * (t1 + t2))",
        distractors: ["d * (t1 - t2) / (t1 * t2 * (t1 + t2))", "4 * d * (t1 - t2) / (t1 * t2 * (t1 + t2))", "d * (t1 - t2) / (t1 * t2 * t2)", "2 * d / ((t1 + t2) * (t1 + t2))"],
        figure: (v, f) => ucDirek(f, v, { d: "d = " + f.n(v.d) + " m", sag: "a = ?" }),
        text: X((w) => w("Düz bir yolda sabit ivmeyle hızlanan bir otomobil, aralarında {d} m bulunan A ve B direklerinin arasını {t1} s'de, yine {d} m'lik B–C aralığını {t2} s'de geçiyor. Otomobilin ivmesi kaç m/s²'dir?",
          "A car speeding up with constant acceleration on a straight road covers the {d} m between posts A and B in {t1} s and the equally long {d} m from B to C in {t2} s. What is the car's acceleration, in m/s²?",
          "Ein Auto beschleunigt gleichmäßig auf gerader Straße. Die {d} m zwischen den Pfosten A und B legt es in {t1} s zurück, die ebenso langen {d} m von B nach C in {t2} s. Wie groß ist seine Beschleunigung, in m/s²?")),
        steps: X((w) => [
          w("Sabit ivmede bir aralığın ortalama sürati, o aralığın zaman ortasındaki anlık hızdır: {d}/{t1} = {=d/t1:2} m/s ve {d}/{t2} = {=d/t2:2} m/s.", "With constant acceleration, an interval's average speed equals the instantaneous speed at its time midpoint: {d}/{t1} = {=d/t1:2} m/s and {d}/{t2} = {=d/t2:2} m/s.", "Bei konstanter Beschleunigung ist die mittlere Geschwindigkeit eines Abschnitts gleich der Momentangeschwindigkeit zur Zeitmitte: {d}/{t1} = {=d/t1:2} m/s und {d}/{t2} = {=d/t2:2} m/s."),
          w("Bu iki an arasında ({t1} + {t2})/2 = {=(t1+t2)/2:1} s geçer: a = ({=d/t2:2} − {=d/t1:2}) / {=(t1+t2)/2:1} = {=2*d*(t1-t2)/(t1*t2*(t1+t2)):2} m/s².", "Between these instants ({t1} + {t2})/2 = {=(t1+t2)/2:1} s pass: a = ({=d/t2:2} − {=d/t1:2}) / {=(t1+t2)/2:1} = {=2*d*(t1-t2)/(t1*t2*(t1+t2)):2} m/s².", "Zwischen diesen Zeitpunkten vergehen ({t1} + {t2})/2 = {=(t1+t2)/2:1} s: a = ({=d/t2:2} − {=d/t1:2}) / {=(t1+t2)/2:1} = {=2*d*(t1-t2)/(t1*t2*(t1+t2)):2} m/s².")]),
      },
      { // k2 A direğindeki hız
        vars: Object.assign({}, tVars, { a: { values: [1, 2] } }),
        answer: "vA", unit: "m/s", decimals: 1,
        distractors: ["d / t1", "d / t2", "d / t1 + a * t1 / 2", "(d / t1 + d / t2) / 2"],
        figure: (v, f) => ucDirek(f, v, { ic: "bike", d: "d = " + f.n(v.d) + " m", sag: "v_A = ?", not: "a = " + f.n(v.a) + " m/s²" }),
        text: X((w) => w("Yokuş aşağı inen bir bisikletli düzgün hızlanarak yol kenarındaki eşit aralıklı A, B, C işaretlerinden geçiyor. Ardışık işaretler arası {d} m'dir; A–B aralığı {t1} s, B–C aralığı {t2} s sürüyor ve ivme {a} m/s²'dir. Bisikletli A işaretinden kaç m/s süratle geçmiştir?",
          "A cyclist riding downhill speeds up uniformly and passes equally spaced roadside markers A, B, C. Consecutive markers are {d} m apart; A to B takes {t1} s, B to C takes {t2} s, and the acceleration is {a} m/s². At what speed did the cyclist pass marker A, in m/s?",
          "Eine Radfahrerin fährt bergab, beschleunigt gleichmäßig und passiert die gleich weit entfernten Markierungen A, B, C. Benachbarte Markierungen liegen {d} m auseinander; A bis B dauert {t1} s, B bis C {t2} s, die Beschleunigung ist {a} m/s². Mit welcher Geschwindigkeit passierte sie A, in m/s?")),
        steps: X((w) => [
          w("A–B aralığının ortalama sürati {d}/{t1} = {=d/t1:2} m/s; bu, A'dan {=t1/2:1} s sonraki hızdır.", "The average speed over A–B is {d}/{t1} = {=d/t1:2} m/s; this is the speed {=t1/2:1} s after A.", "Die mittlere Geschwindigkeit auf A–B ist {d}/{t1} = {=d/t1:2} m/s; das ist die Geschwindigkeit {=t1/2:1} s nach A."),
          w("v_A = {=d/t1:2} − {a}·{=t1/2:1} = {vA} m/s.", "v_A = {=d/t1:2} − {a}·{=t1/2:1} = {vA} m/s.", "v_A = {=d/t1:2} − {a}·{=t1/2:1} = {vA} m/s.")]),
      },
      { // k3 tren vagonları gözlemcinin önünden geçiyor: ikinci vagonun sonundaki hız
        vars: Object.assign({}, tVars, { a: { values: [0.4, 0.5, 0.6] }, t1: { values: [6] } }),
        answer: "d / t2 + a * t2 / 2", unit: "m/s", decimals: 1,
        distractors: ["d / t2", "2 * d / (t1 + t2)", "d / t2 - a * t2 / 2", "vA + a * t2"],
        figure: (v, f) => {
          const s = f.svg(360, 175), y = 124;
          s.add(f.line(10, y + 6, 350, y + 6, "thick"), f.rect(50, y - 34, 120, 30, "obj", 3), f.rect(176, y - 34, 120, 30, "obj", 3), f.line(170, y - 18, 176, y - 18, "thick"),
            f.circle(70, y, 6, "obj"), f.circle(150, y, 6, "obj"), f.circle(196, y, 6, "obj"), f.circle(276, y, 6, "obj"),
            f.text(110, y - 18, "2", { cls: "b" }), f.text(236, y - 18, "1", { cls: "b" }), f.kisi(322, y + 6, 46, -1),
            f.dimH(50, 170, 154, "d = " + f.n(v.d) + " m", true), f.dimH(176, 296, 154, "d", true), f.arrow(226, 66, 280, 66, "acc", 8),
            f.text(10, 22, FC(f, "1. vagon: ", "car 1: ", "Wagen 1: ") + f.n(v.t1) + " s", { a: "start" }), f.text(10, 42, FC(f, "2. vagon: ", "car 2: ", "Wagen 2: ") + f.n(v.t2) + " s", { a: "start" }),
            f.text(350, 22, "a = " + f.n(v.a) + " m/s²", { a: "end" }));
          return s;
        },
        text: X((w) => w("Peronun ucunda duran bir görevli, düzgün hızlanarak kalkan bir trenin her biri {d} m uzunluğundaki ilk vagonunun önünden {t1} s'de, ikinci vagonun ise {t2} s'de geçtiğini ölçüyor. Trenin ivmesi {a} m/s² olduğuna göre ikinci vagonun arka ucu görevlinin hizasından geçerken trenin sürati kaç m/s'dir?",
          "A worker standing at the end of a platform measures that, as a train pulls out with uniform acceleration, its first car, {d} m long, passes the worker in {t1} s and the second car, also {d} m, in {t2} s. If the train's acceleration is {a} m/s², what is the train's speed as the rear of the second car passes the worker, in m/s?",
          "Eine Person am Bahnsteigende misst: Ein gleichmäßig anfahrender Zug fährt mit dem ersten, {d} m langen Wagen in {t1} s und mit dem zweiten, ebenfalls {d} m langen Wagen in {t2} s an ihr vorbei. Die Beschleunigung ist {a} m/s². Wie schnell ist der Zug, wenn das Ende des zweiten Wagens vorbeifährt, in m/s?")),
        steps: X((w) => [
          w("İkinci vagonun geçişinde ortalama sürat {d}/{t2} = {=d/t2:2} m/s; bu, geçişin ortasındaki ({=t2/2:1} s önceki) hızdır.", "During the second car's pass the average speed is {d}/{t2} = {=d/t2:2} m/s; it is the speed at the middle of that pass ({=t2/2:1} s earlier).", "Beim zweiten Wagen ist die mittlere Geschwindigkeit {d}/{t2} = {=d/t2:2} m/s; das ist die Geschwindigkeit zur Mitte dieser Vorbeifahrt ({=t2/2:1} s vorher)."),
          w("Arka uç geçerken: v = {=d/t2:2} + {a}·{=t2/2:1} = {=d/t2+a*t2/2:1} m/s.", "As the rear passes: v = {=d/t2:2} + {a}·{=t2/2:1} = {=d/t2+a*t2/2:1} m/s.", "Beim Ende: v = {=d/t2:2} + {a}·{=t2/2:1} = {=d/t2+a*t2/2:1} m/s.")]),
      },
      { // k4 sonraki eşit aralığın süresi
        vars: tVars, where: tWhere,
        answer: "(-(vA + a * (t1 + t2)) + sqrt((vA + a * (t1 + t2)) * (vA + a * (t1 + t2)) + 2 * a * d)) / a", unit: "s", decimals: 2,
        distractors: ["t2", "t2 * t2 / t1", "d / (vA + a * (t1 + t2))", "sqrt(2 * d / a)"],
        figure: (v, f) => ucDirek(f, v, { ic: "bike", d: "d", sag: "C → D: t₃ = ?", not: "d = " + f.n(v.d) + " m" }),
        text: X((w) => w("Bir motosiklet düz bir test yolunda sabit ivmeyle hızlanıyor. Yol üzerinde birbirinden {d} m aralıklı A, B, C, D çizgileri vardır. Motosiklet A–B arasını {t1} s'de, B–C arasını {t2} s'de geçtiğine göre C–D arasını kaç s'de geçer?",
          "A motorcycle speeds up with constant acceleration on a straight test road. Lines A, B, C, D are painted on the road {d} m apart. It covers A to B in {t1} s and B to C in {t2} s. How long does it take from C to D, in s?",
          "Ein Motorrad beschleunigt gleichmäßig auf einer geraden Teststrecke. Auf der Fahrbahn sind die Linien A, B, C, D im Abstand von {d} m markiert. Von A nach B braucht es {t1} s, von B nach C {t2} s. Wie lange braucht es von C nach D, in s?")),
        steps: X((w) => [
          w("Ardışık aralık ortalamalarından a = {a} m/s², A'daki hız {vA} m/s; C'deki hız v_C = {vA} + {a}·{=t1+t2} = {=vA+a*(t1+t2)} m/s.", "From the interval averages a = {a} m/s² and the speed at A is {vA} m/s; at C, v_C = {vA} + {a}·{=t1+t2} = {=vA+a*(t1+t2)} m/s.", "Aus den Mittelwerten folgt a = {a} m/s², die Geschwindigkeit bei A ist {vA} m/s; bei C ist v_C = {vA} + {a}·{=t1+t2} = {=vA+a*(t1+t2)} m/s."),
          w("{d} = {=vA+a*(t1+t2)}·t + ½·{a}·t² denkleminin pozitif kökü t ≈ {=(-(vA+a*(t1+t2))+sqrt((vA+a*(t1+t2))*(vA+a*(t1+t2))+2*a*d))/a:2} s.", "The positive root of {d} = {=vA+a*(t1+t2)}·t + ½·{a}·t² is t ≈ {=(-(vA+a*(t1+t2))+sqrt((vA+a*(t1+t2))*(vA+a*(t1+t2))+2*a*d))/a:2} s.", "Die positive Lösung von {d} = {=vA+a*(t1+t2)}·t + ½·{a}·t² ist t ≈ {=(-(vA+a*(t1+t2))+sqrt((vA+a*(t1+t2))*(vA+a*(t1+t2))+2*a*d))/a:2} s.")]),
      },
      { // k5 frenleyen araç: C'den sonra durma mesafesi
        vars: { b: { values: [2, 3, 4, 6] }, t1: { values: [1, 2] }, t2: "1.5 * t1",
          vA: "b * (t1 * t2 + (t2 * t2 - t1 * t1) / 2) / (t2 - t1)", d: "vA * t1 - b * t1 * t1 / 2" },
        where: ["vA <= 30"],
        answer: "(vA - b * (t1 + t2)) * (vA - b * (t1 + t2)) / (2 * b)", unit: "m", decimals: 2,
        distractors: ["d", "d / 2", "(vA - b * (t1 + t2)) / b", "vA * vA / (2 * b) - d"],
        figure: (v, f) => {
          const s = ucDirek(f, { t1: v.t1, t2: v.t2 }, { d: "d = " + f.n(v.d) + " m", sag: FC(f, "C'den sonra: x = ?", "after C: x = ?", "nach C: x = ?") });
          s.add(f.arrow(90, 26, 40, 26, "acc", 8), f.text(96, 30, FC(f, "fren", "braking", "Bremse"), { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kavşağa yaklaşan sürücü frene basıyor ve araç sabit ivmeyle yavaşlamaya başlıyor. Araç arka arkaya gelen {d} m'lik iki eşit bölümün ilkini {t1} s'de, ikincisini {t2} s'de geçiyor. Aynı şekilde yavaşlamayı sürdürürse ikinci bölümün sonundan itibaren kaç m daha giderek durur?",
          "A driver approaching a junction brakes and the car starts slowing down with constant deceleration. It covers the first of two consecutive equal {d} m sections in {t1} s and the second in {t2} s. If it keeps slowing down the same way, how many more metres does it travel after the end of the second section before stopping?",
          "Ein Fahrer bremst vor einer Kreuzung, das Auto verzögert gleichmäßig. Den ersten von zwei aufeinanderfolgenden gleich langen {d}-m-Abschnitten durchfährt es in {t1} s, den zweiten in {t2} s. Wie viele Meter fährt es nach dem Ende des zweiten Abschnitts noch, bis es steht, wenn es gleich weiter bremst?")),
        steps: X((w) => [
          w("Zaman ortası hızları {=d/t1:2} m/s ve {=d/t2:2} m/s; aralarında {=(t1+t2)/2:1} s var: yavaşlama {=(d/t1-d/t2)/((t1+t2)/2):2} m/s².", "Time-midpoint speeds: {=d/t1:2} m/s and {=d/t2:2} m/s, {=(t1+t2)/2:1} s apart: deceleration {=(d/t1-d/t2)/((t1+t2)/2):2} m/s².", "Geschwindigkeiten zur Zeitmitte: {=d/t1:2} m/s und {=d/t2:2} m/s im Abstand {=(t1+t2)/2:1} s: Verzögerung {=(d/t1-d/t2)/((t1+t2)/2):2} m/s²."),
          w("İkinci bölüm sonunda v = {=d/t2:2} − {b}·{=t2/2:1} = {=vA-b*(t1+t2):2} m/s; durma yolu v²/(2·{b}) = {=(vA-b*(t1+t2))*(vA-b*(t1+t2))/(2*b):2} m.", "At the end of the second section v = {=d/t2:2} − {b}·{=t2/2:1} = {=vA-b*(t1+t2):2} m/s; stopping distance v²/(2·{b}) = {=(vA-b*(t1+t2))*(vA-b*(t1+t2))/(2*b):2} m.", "Am Ende des zweiten Abschnitts v = {=d/t2:2} − {b}·{=t2/2:1} = {=vA-b*(t1+t2):2} m/s; Bremsweg v²/(2·{b}) = {=(vA-b*(t1+t2))*(vA-b*(t1+t2))/(2*b):2} m.")]),
      },
    ],
  });

  // İki durak arası sahne: ray, peronlar, tren simgesi, D ölçüsü
  const duraklar = (f, v, o) => {
    const s = f.svg(360, 175), y = 120;
    if (o.depo) s.add(f.zemin("beton", 10, 350, y), f.text(34, y + 24, o.A, { cls: "b" }), f.text(326, y + 24, o.B, { cls: "b" }));
    else {
      s.add(f.line(10, y, 350, y, "thick"));
      for (let x = 18; x < 350; x += 16) s.add(f.line(x, y, x, y + 6, "thin"));
      s.add(f.rect(14, y + 8, 70, 12, "obj"), f.rect(276, y + 8, 70, 12, "obj"), f.text(49, y + 34, o.A || "A", { cls: "b" }), f.text(311, y + 34, o.B || "B", { cls: "b" }));
    }
    s.add(f.simgeBuyuk(o.ic || "train", o.depo ? 86 : 58, y - 16, 1.3), f.dimH(50, 310, 66, o.D || ("D = " + f.n(v.D) + " m")));
    if (o.sol) s.add(f.text(14, 22, o.sol, { a: "start" }));
    if (o.sag) s.add(f.text(346, 22, o.sag, { a: "end" }));
    if (o.alt) s.add(f.text(346, 22, o.alt, { a: "end", halo: true }));
    return s;
  };
  const ivmeler = (f, v) => "a₁ = " + f.n(v.a1) + " m/s²   a₂ = " + f.n(v.a2) + " m/s²";

  // ---------- Aile "hareket-durak-arasi" (10 | hareket | zor) ----------
  QB.add({
    id: "fiz10-hareket-durak-arasi-en-kisa-zor", subject: "fizik", topic: "hareket", grade: 10, level: 3,
    aile: "hareket-durak-arasi",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 hız sınırı yokken ulaşılan en büyük hız
        vars: { a1: { values: [0.5, 1] }, a2: { values: [0.5, 1, 1.5, 2] }, D: { values: [400, 600, 800, 1200] } },
        where: ["abs(sqrt(2 * D * a1 * a2 / (a1 + a2)) - round(sqrt(2 * D * a1 * a2 / (a1 + a2)))) < 0.000001"],
        answer: "sqrt(2 * D * a1 * a2 / (a1 + a2))", decimals: 0,
        distractors: ["sqrt(2 * D * a1)", "sqrt(D * (a1 + a2))", "sqrt(D * a1 * a2 / (a1 + a2))", "sqrt(2 * D * a1 * a2 / (a1 + a2)) / 2"],
        figure: (v, f) => duraklar(f, v, { sol: ivmeler(f, v), alt: "v_{max} = ?" }),
        text: X((w) => w("Bir metro treni A durağında durgun hâlden {a1} m/s² ivmeyle hızlanıyor, ardından {a2} m/s² ivmeyle yavaşlayarak {D} m ötedeki B durağında duruyor. Tren bu yolu olabilecek en kısa sürede, yani sabit hızla gitmeden hızlanma ve yavaşlamadan ibaret bir hareketle alıyor. Trenin ulaştığı en büyük sürat kaç m/s'dir?",
          "A metro train starts from rest at station A, speeds up at {a1} m/s², then slows down at {a2} m/s² and stops at station B, {D} m away. It covers the distance in the shortest possible time, that is, only speeding up and then slowing down with no constant-speed part. What is the train's top speed, in m/s?",
          "Eine U-Bahn fährt in Station A aus der Ruhe mit {a1} m/s² an, bremst dann mit {a2} m/s² und hält in der {D} m entfernten Station B. Sie legt die Strecke in kürzester Zeit zurück, also nur mit Beschleunigen und Bremsen ohne Phase konstanter Geschwindigkeit. Welche Höchstgeschwindigkeit erreicht sie, in m/s?")),
        steps: X((w) => [
          w("Hızlanma yolu v²/(2·{a1}), yavaşlama yolu v²/(2·{a2}); toplamları {D} m.", "Speed-up distance v²/(2·{a1}), slow-down distance v²/(2·{a2}); they add up to {D} m.", "Anfahrweg v²/(2·{a1}), Bremsweg v²/(2·{a2}); zusammen {D} m."),
          w("v² = 2·{D}·{a1}·{a2}/({a1} + {a2}) = {=2*D*a1*a2/(a1+a2)} → v = {=sqrt(2*D*a1*a2/(a1+a2))} m/s.", "v² = 2·{D}·{a1}·{a2}/({a1} + {a2}) = {=2*D*a1*a2/(a1+a2)} → v = {=sqrt(2*D*a1*a2/(a1+a2))} m/s.", "v² = 2·{D}·{a1}·{a2}/({a1} + {a2}) = {=2*D*a1*a2/(a1+a2)} → v = {=sqrt(2*D*a1*a2/(a1+a2))} m/s.")]),
      },
      { // k2 depo robotu: en kısa süre
        vars: { a1: { values: [0.5, 1] }, a2: { values: [0.5, 1, 2] }, D: { values: [8, 12, 16, 20] } },
        answer: "sqrt(2 * D * (a1 + a2) / (a1 * a2))", unit: "s",
        distractors: ["sqrt(D * (a1 + a2) / (2 * a1 * a2))", "sqrt(2 * D / a1) + sqrt(2 * D / a2)", "sqrt(2 * D / a1)", "1.5 * sqrt(2 * D * (a1 + a2) / (a1 * a2))"],
        figure: (v, f) => {
          const s = duraklar(f, v, { depo: true, ic: "robot", A: FC(f, "raf 1", "shelf 1", "Regal 1"), B: FC(f, "raf 2", "shelf 2", "Regal 2"), sol: ivmeler(f, v), alt: "t_{min} = ?" });
          s.add(f.rect(14, 74, 40, 44, "obj"), f.rect(306, 74, 40, 44, "obj"), f.line(14, 96, 54, 96, "thin"), f.line(306, 96, 346, 96, "thin"));
          return s;
        },
        text: X((w) => w("Bir depodaki taşıma robotu, aralarında {D} m bulunan iki raf arasında yük götürüyor. Robot en çok {a1} m/s² ile hızlanabiliyor ve en çok {a2} m/s² ile yavaşlayabiliyor; hız sınırı yoktur. Durgun hâlden başlayıp öbür rafın önünde duracak şekilde gidişi en az kaç s sürer?",
          "A transport robot in a warehouse carries loads between two shelves {D} m apart. It can speed up at most at {a1} m/s² and slow down at most at {a2} m/s²; there is no speed limit. Starting from rest and stopping in front of the other shelf, what is the least time the trip can take, in s?",
          "Ein Transportroboter fährt in einem Lager zwischen zwei Regalen im Abstand von {D} m. Er kann höchstens mit {a1} m/s² beschleunigen und höchstens mit {a2} m/s² bremsen; es gibt kein Tempolimit. Wie lange dauert die Fahrt aus der Ruhe bis zum Halt vor dem anderen Regal mindestens, in s?")),
        steps: X((w) => [
          w("En kısa süre için robot önce tam ivmeyle hızlanır, sonra tam ivmeyle yavaşlar: v_max² = 2·{D}·{a1}·{a2}/({a1}+{a2}) → v_max ≈ {=sqrt(2*D*a1*a2/(a1+a2)):2} m/s.", "For the least time the robot speeds up fully, then slows down fully: v_max² = 2·{D}·{a1}·{a2}/({a1}+{a2}) → v_max ≈ {=sqrt(2*D*a1*a2/(a1+a2)):2} m/s.", "Für die kürzeste Zeit beschleunigt der Roboter voll und bremst dann voll: v_max² = 2·{D}·{a1}·{a2}/({a1}+{a2}) → v_max ≈ {=sqrt(2*D*a1*a2/(a1+a2)):2} m/s."),
          w("Ortalama sürat v_max/2 olduğundan t = 2·{D}/{=sqrt(2*D*a1*a2/(a1+a2)):2} = {=sqrt(2*D*(a1+a2)/(a1*a2)):1} s.", "Since the average speed is v_max/2, t = 2·{D}/{=sqrt(2*D*a1*a2/(a1+a2)):2} = {=sqrt(2*D*(a1+a2)/(a1*a2)):1} s.", "Da die mittlere Geschwindigkeit v_max/2 ist, t = 2·{D}/{=sqrt(2*D*a1*a2/(a1+a2)):2} = {=sqrt(2*D*(a1+a2)/(a1*a2)):1} s.")]),
      },
      { // k3 asansör: hız sınırlı en kısa süre
        vars: { a: { values: [1, 2] }, vL: { values: [4, 5, 6] }, H: { values: [60, 80, 100, 120] } },
        where: ["H > vL * vL / a + 10"],
        answer: "H / vL + vL / a", unit: "s",
        distractors: ["H / vL", "H / vL + 2 * vL / a", "2 * sqrt(H / a)", "H / vL + vL / (2 * a)"],
        figure: (v, f) => {
          const s = f.svg(300, 220);
          s.add(f.rect(120, 12, 70, 196, "thin"), f.ground(60, 250, 208), f.rect(130, 168, 50, 38, "obj", 2), f.line(155, 12, 155, 168, "thin"),
            f.line(116, 30, 194, 30, "dash"), f.dimV(214, 30, 208, "H = " + f.n(v.H) + " m"), f.text(104, 24, FC(f, "son kat", "top floor", "oberstes Stockwerk"), { a: "end" }),
            f.text(10, 110, "a = " + f.n(v.a) + " m/s²", { a: "start" }), f.text(10, 130, "v_{max} = " + f.n(v.vL) + " m/s", { a: "start" }), f.text(10, 150, "t = ?", { a: "start" }));
          return s;
        },
        text: X((w) => w("Bir gökdelendeki yük asansörü zeminden durgun hâlden kalkıp {H} m yukarıdaki son katta durgun hâle geliyor. Asansör en çok {a} m/s² ile hızlanıp yavaşlayabiliyor ve güvenlik için sürati {vL} m/s'yi aşamıyor. Bu yolculuk en az kaç s sürer?",
          "A freight lift in a skyscraper starts from rest at ground level and comes to rest at the top floor, {H} m higher. It can speed up and slow down at most at {a} m/s², and for safety its speed cannot exceed {vL} m/s. What is the least time the trip can take, in s?",
          "Ein Lastenaufzug in einem Hochhaus fährt aus der Ruhe im Erdgeschoss los und hält im {H} m höheren obersten Stockwerk. Er kann höchstens mit {a} m/s² beschleunigen und bremsen, und seine Geschwindigkeit darf {vL} m/s nicht überschreiten. Wie lange dauert die Fahrt mindestens, in s?")),
        steps: X((w) => [
          w("Hızlanma ve yavaşlama {=vL/a:1} s'şer sürer ve toplam {=vL*vL/a:1} m yol alınır; kalan {=H-vL*vL/a:1} m sabit {vL} m/s ile gidilir.", "Speeding up and slowing down take {=vL/a:1} s each and cover {=vL*vL/a:1} m in total; the remaining {=H-vL*vL/a:1} m is done at a steady {vL} m/s.", "Beschleunigen und Bremsen dauern je {=vL/a:1} s und decken zusammen {=vL*vL/a:1} m ab; die übrigen {=H-vL*vL/a:1} m werden mit konstant {vL} m/s gefahren."),
          w("t = 2·{=vL/a:1} + {=H-vL*vL/a:1}/{vL} = {=H/vL+vL/a:1} s.", "t = 2·{=vL/a:1} + {=H-vL*vL/a:1}/{vL} = {=H/vL+vL/a:1} s.", "t = 2·{=vL/a:1} + {=H-vL*vL/a:1}/{vL} = {=H/vL+vL/a:1} s.")]),
      },
      { // k4 iki trafik ışığı arası: frene nerede başlanır
        vars: { a1: { values: [2, 3, 4] }, a2: { values: [4, 5, 6] }, D: { values: [120, 180, 240, 300] } },
        where: ["a1 != a2"],
        answer: "D * a2 / (a1 + a2)", unit: "m",
        distractors: ["D / 2", "D * a1 / (a1 + a2)", "D * a1 / a2", "D * a2 / (2 * (a1 + a2))"],
        figure: (v, f) => {
          const s = f.svg(360, 175), y = 128;
          const isik = (x) => f.line(x, y, x, y - 70, "thick") + f.rect(x - 8, y - 104, 16, 36, "obj", 3) + f.circle(x, y - 96, 4, "obj") + f.circle(x, y - 86, 4, "obj") + f.circle(x, y - 76, 4, "obj");
          s.add(f.ground(10, 350, y), isik(30), isik(330), f.simgeBuyuk("car", 62, y - 12, 1.1), f.dimH(44, 316, 152, "D = " + f.n(v.D) + " m", true),
            f.dashed(220, y, 220, y - 50), f.text(220, y - 58, FC(f, "fren: x = ?", "brake: x = ?", "Bremse: x = ?"), { halo: true }),
            f.text(180, 18, ivmeler(f, v)));
          return s;
        },
        text: X((w) => w("Kırmızı ışıkta duran bir otomobil, yeşil yanınca {a1} m/s² ivmeyle hızlanıyor; {D} m ilerideki bir sonraki ışığın kırmızıya döndüğünü görünce {a2} m/s² ile frenleyip tam ışığın önünde duruyor. Sürücü bu yolu en kısa sürede almak için sabit hızla hiç gitmediyse frene ilk ışıktan kaç m uzakta basmıştır?",
          "A car waiting at a red light speeds up at {a1} m/s² when it turns green; seeing that the next light, {D} m ahead, has turned red, it brakes at {a2} m/s² and stops exactly at that light. If the driver, to cover the distance in the least time, never drove at constant speed, how far from the first light did the driver start braking, in m?",
          "Ein Auto steht an einer roten Ampel und beschleunigt bei Grün mit {a1} m/s²; als es sieht, dass die {D} m entfernte nächste Ampel rot ist, bremst es mit {a2} m/s² und hält genau dort. Wenn der Fahrer, um möglichst schnell zu sein, nie mit konstanter Geschwindigkeit fuhr: Wie weit von der ersten Ampel begann er zu bremsen, in m?")),
        steps: X((w) => [
          w("Aynı en büyük hız v için yollar ivmelerle ters orantılı: x₁/x₂ = {a2}/{a1}.", "For the same top speed v the distances are inversely proportional to the accelerations: x₁/x₂ = {a2}/{a1}.", "Bei gleicher Höchstgeschwindigkeit v verhalten sich die Wege umgekehrt wie die Beschleunigungen: x₁/x₂ = {a2}/{a1}."),
          w("x₁ = {D}·{a2}/({a1} + {a2}) = {=D*a2/(a1+a2):1} m.", "x₁ = {D}·{a2}/({a1} + {a2}) = {=D*a2/(a1+a2):1} m.", "x₁ = {D}·{a2}/({a1} + {a2}) = {=D*a2/(a1+a2):1} m.")]),
      },
      { // k5 hızlı tren: ulaşılan hızdan istasyonlar arası uzaklık
        vars: { v: { values: [20, 30, 40] }, a1: { values: [0.5, 1] }, a2: { values: [1, 2] } },
        where: ["a1 != a2"],
        answer: "v * v * (a1 + a2) / (2 * a1 * a2)", unit: "m", decimals: 0,
        distractors: ["v * v / (2 * a1)", "v * v / (2 * a2)", "v * v / (a1 + a2)", "v * v / (2 * (a1 + a2))"],
        figure: (v, f) => duraklar(f, v, { D: "D = ?", sol: ivmeler(f, v), sag: "v_{max} = " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Hızlı bir tren bir istasyondan durgun hâlden {a1} m/s² ivmeyle kalkıp {v} m/s'ye ulaşıyor ve hemen {a2} m/s² ile yavaşlayarak bir sonraki istasyonda duruyor; arada sabit hızla gittiği bir bölüm yok. İki istasyon arası kaç m'dir?",
          "A fast train leaves a station from rest at {a1} m/s², reaches {v} m/s and immediately slows down at {a2} m/s², stopping at the next station; there is no part at constant speed in between. How far apart are the two stations, in m?",
          "Ein Schnellzug fährt aus der Ruhe mit {a1} m/s² aus einem Bahnhof, erreicht {v} m/s und bremst sofort mit {a2} m/s² bis zum Halt im nächsten Bahnhof; dazwischen fährt er nicht mit konstanter Geschwindigkeit. Wie weit liegen die Bahnhöfe auseinander, in m?")),
        steps: X((w) => [
          w("Hızlanma yolu {v}²/(2·{a1}) = {=v*v/(2*a1)} m; yavaşlama yolu {v}²/(2·{a2}) = {=v*v/(2*a2)} m.", "Speed-up distance {v}²/(2·{a1}) = {=v*v/(2*a1)} m; slow-down distance {v}²/(2·{a2}) = {=v*v/(2*a2)} m.", "Anfahrweg {v}²/(2·{a1}) = {=v*v/(2*a1)} m; Bremsweg {v}²/(2·{a2}) = {=v*v/(2*a2)} m."),
          w("D = {=v*v/(2*a1)} + {=v*v/(2*a2)} = {=v*v*(a1+a2)/(2*a1*a2)} m.", "D = {=v*v/(2*a1)} + {=v*v/(2*a2)} = {=v*v*(a1+a2)/(2*a1*a2)} m.", "D = {=v*v/(2*a1)} + {=v*v/(2*a2)} = {=v*v*(a1+a2)/(2*a1*a2)} m.")]),
      },
    ],
  });

  // ---------- Aile "hareket-orta-nokta-hiz" (10 | hareket | zor) ----------
  // vA–vB çiftleri: yol ortası sürati √((vA² + vB²)/2) tam sayı olanlar
  const cift = { vA: { values: [1, 2, 3, 4, 7, 14] }, vB: { values: [7, 14, 17, 21, 23, 28, 34] } };
  const ciftWhere = ["vB > vA", "abs(sqrt((vA * vA + vB * vB) / 2) - round(sqrt((vA * vA + vB * vB) / 2))) < 0.000001"];
  // A – M – B şeridi
  const amb = (f, v, o) => {
    const s = f.svg(360, 178), y = 120;
    s.add(o.zemin ? f.zemin(o.zemin, 10, 350, y) : f.ground(10, 350, y), f.dot(50, y, 4), f.dot(180, y, 4), f.dot(310, y, 4),
      f.text(50, y + 20, "A", { cls: "b" }), f.text(180, y + 20, o.M || "M", { cls: "b" }), f.text(310, y + 20, "B", { cls: "b" }),
      f.dashed(180, y, 180, y - 64), f.text(50, 40, o.vA || ("v_A = " + f.n(v.vA) + " m/s"), { halo: true }), f.text(310, 40, o.vB || ("v_B = " + f.n(v.vB) + " m/s"), { halo: true }),
      f.text(180, 40, o.vM || "?", { halo: true }));
    if (o.ic) s.add(f.simgeBuyuk(o.ic, 50, y - 14, 1.1));
    if (o.dim) s.add(f.dimH(50, 180, 150, o.dim, true), f.dimH(180, 310, 150, o.dim, true));
    return s;
  };

  QB.add({
    id: "fiz10-hareket-orta-nokta-hiz-zor", subject: "fizik", topic: "hareket", grade: 10, level: 3,
    aile: "hareket-orta-nokta-hiz",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 yolun ortasındaki sürat
        vars: cift, where: ciftWhere,
        answer: "sqrt((vA * vA + vB * vB) / 2)",
        distractors: ["(vA + vB) / 2", "(vB - vA) / 2", "sqrt(vA * vB)", "sqrt(vA * vA + vB * vB)"],
        figure: (v, f) => amb(f, v, { ic: "car", dim: "x", vM: "v_M = ?" }),
        text: X((w) => w("Otoyolda düzgün hızlanan bir otomobil A gişesinden {vA} m/s, B gişesinden {vB} m/s süratle geçiyor. Otomobil iki gişenin tam ortasındaki M noktasından kaç m/s süratle geçmiştir?",
          "A car speeding up uniformly on a motorway passes toll booth A at {vA} m/s and toll booth B at {vB} m/s. At what speed did it pass point M, exactly halfway between the booths, in m/s?",
          "Ein Auto beschleunigt gleichmäßig auf der Autobahn und passiert Mautstelle A mit {vA} m/s und Mautstelle B mit {vB} m/s. Mit welcher Geschwindigkeit fuhr es am Punkt M genau in der Mitte zwischen beiden vorbei, in m/s?")),
        steps: X((w) => [
          w("Eşit yollarda v² eşit miktarda artar: v_M² − {vA}² = {vB}² − v_M².", "Over equal distances v² grows by equal amounts: v_M² − {vA}² = {vB}² − v_M².", "Auf gleichen Strecken wächst v² um gleiche Beträge: v_M² − {vA}² = {vB}² − v_M²."),
          w("v_M = √(({vA}² + {vB}²)/2) = √{=(vA*vA+vB*vB)/2} = {=sqrt((vA*vA+vB*vB)/2)} m/s.", "v_M = √(({vA}² + {vB}²)/2) = √{=(vA*vA+vB*vB)/2} = {=sqrt((vA*vA+vB*vB)/2)} m/s.", "v_M = √(({vA}² + {vB}²)/2) = √{=(vA*vA+vB*vB)/2} = {=sqrt((vA*vA+vB*vB)/2)} m/s.")]),
      },
      { // k2 uçak: sürenin yarısındaki sürat
        vars: { vA: { values: [10, 20, 30] }, vB: { values: [50, 60, 70, 80] } },
        answer: "(vA + vB) / 2",
        distractors: ["sqrt((vA * vA + vB * vB) / 2)", "sqrt(vA * vB)", "(vB - vA) / 2", "vB / 2"],
        figure: (v, f) => {
          const s = amb(f, v, { zemin: "beton", M: "t/2", vM: "v = ?" });
          s.add(f.poly([[22, 98], [80, 98], [88, 90], [80, 86], [30, 86], [22, 78]], "obj"), f.poly([[46, 92], [62, 92], [50, 108]], "obj"),
            f.text(115, 70, "t/2", { cls: "mut" }), f.text(245, 70, "t/2", { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Kalkış pistinde sabit ivmeyle hızlanan bir yolcu uçağının sürati, ölçümün başladığı anda {vA} m/s, ölçüm süresinin sonunda {vB} m/s'dir. Uçağın bu sürenin tam yarısı geçtiği andaki sürati kaç m/s'dir?",
          "An airliner speeding up with constant acceleration on the runway has a speed of {vA} m/s when a timing starts and {vB} m/s when it ends. What is its speed exactly halfway through that time, in m/s?",
          "Ein Verkehrsflugzeug beschleunigt gleichmäßig auf der Startbahn; zu Beginn einer Zeitmessung hat es {vA} m/s, am Ende {vB} m/s. Wie schnell ist es genau zur Hälfte dieser Zeit, in m/s?")),
        steps: X((w) => [
          w("Sabit ivmede hız zamanla doğrusal değişir; eşit sürelerde eşit artar.", "With constant acceleration speed changes linearly with time; it grows equally in equal times.", "Bei konstanter Beschleunigung ändert sich die Geschwindigkeit linear mit der Zeit."),
          w("Zaman ortasında v = ({vA} + {vB})/2 = {=(vA+vB)/2} m/s.", "At the time midpoint v = ({vA} + {vB})/2 = {=(vA+vB)/2} m/s.", "Zur Zeitmitte v = ({vA} + {vB})/2 = {=(vA+vB)/2} m/s.")]),
      },
      { // k3 kayakçı: yolun ilk yarısına harcanan süre oranı
        vars: cift, where: ciftWhere.concat(["abs(abs(100 * ((sqrt((vA * vA + vB * vB) / 2) - vA) / (vB - vA)) - floor(100 * ((sqrt((vA * vA + vB * vB) / 2) - vA) / (vB - vA)))) - 0.5) > 0.000001"]),
        answer: "(sqrt((vA * vA + vB * vB) / 2) - vA) / (vB - vA)", unit: "", decimals: 2,
        distractors: ["0.5", "(vB - sqrt((vA * vA + vB * vB) / 2)) / (vB - vA)", "vA / vB", "(sqrt((vA * vA + vB * vB) / 2) - vA) / vB"],
        figure: (v, f) => {
          const s = f.svg(360, 190);
          s.add(f.poly([[20, 40], [20, 176], [340, 176]], "obj"), f.dot(60, 57, 4), f.dot(180, 108, 4), f.dot(300, 159, 4),
            f.text(70, 82, "A: " + f.n(v.vA) + " m/s", { a: "start", halo: true }), f.text(186, 95, "M", { a: "start", cls: "b" }), f.text(292, 170, "B: " + f.n(v.vB) + " m/s", { a: "end", halo: true }),
            f.simgeBuyuk("sled", 62, 46, 0.9), f.text(330, 30, "t_{AM} / t_{AB} = ?", { a: "end" }));
          return s;
        },
        text: X((w) => w("Karla kaplı düz bir yamaçta sabit ivmeyle kayan bir kızak A bayrağından {vA} m/s, B bayrağından {vB} m/s süratle geçiyor. M noktası A ile B'nin tam ortasıdır. Kızağın A'dan B'ye gidiş süresinin ne kadarlık kesri A–M bölümünde geçer?",
          "A sled sliding with constant acceleration down a straight snowy slope passes flag A at {vA} m/s and flag B at {vB} m/s. Point M is exactly halfway between A and B. What fraction of the time from A to B does the sled spend on the A–M part?",
          "Ein Schlitten gleitet mit konstanter Beschleunigung einen geraden verschneiten Hang hinab und passiert Fahne A mit {vA} m/s und Fahne B mit {vB} m/s. Punkt M liegt genau in der Mitte zwischen A und B. Welchen Bruchteil der Zeit von A nach B verbringt der Schlitten auf dem Teil A–M?")),
        steps: X((w) => [
          w("Yol ortası sürati v_M = √(({vA}² + {vB}²)/2) = {=sqrt((vA*vA+vB*vB)/2)} m/s.", "Speed at the midpoint: v_M = √(({vA}² + {vB}²)/2) = {=sqrt((vA*vA+vB*vB)/2)} m/s.", "Geschwindigkeit in der Wegmitte: v_M = √(({vA}² + {vB}²)/2) = {=sqrt((vA*vA+vB*vB)/2)} m/s."),
          w("İvme sabit, süre hız değişimiyle orantılı: t_AM/t_AB = ({=sqrt((vA*vA+vB*vB)/2)} − {vA})/({vB} − {vA}) ≈ {=(sqrt((vA*vA+vB*vB)/2)-vA)/(vB-vA):2}.", "Acceleration is constant, so time is proportional to the change in speed: t_AM/t_AB = ({=sqrt((vA*vA+vB*vB)/2)} − {vA})/({vB} − {vA}) ≈ {=(sqrt((vA*vA+vB*vB)/2)-vA)/(vB-vA):2}.", "Die Beschleunigung ist konstant, die Zeit ist proportional zur Geschwindigkeitsänderung: t_AM/t_AB = ({=sqrt((vA*vA+vB*vB)/2)} − {vA})/({vB} − {vA}) ≈ {=(sqrt((vA*vA+vB*vB)/2)-vA)/(vB-vA):2}.")]),
      },
      { // k4 sinyaller arası: ikinci yarının süresi
        vars: { vA: { values: [1, 2, 3, 4, 7, 14] }, vB: { values: [7, 14, 17, 21, 23, 28, 34] }, d: { values: [120, 240, 360, 480] } },
        where: ciftWhere,
        answer: "d / (sqrt((vA * vA + vB * vB) / 2) + vB)", unit: "s",
        distractors: ["d / (vA + vB)", "d / (vA + sqrt((vA * vA + vB * vB) / 2))", "2 * d / (sqrt((vA * vA + vB * vB) / 2) + vB)", "d / vB"],
        figure: (v, f) => {
          const s = amb(f, v, { ic: "train", dim: "d/2", vM: "M → B: t = ?" });
          s.add(f.text(180, 18, "d = " + f.n(v.d) + " m", { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir yük treni düzgün hızlanarak A sinyalinden {vA} m/s, {d} m ötedeki B sinyalinden {vB} m/s süratle geçiyor. Tren bu yolun ikinci yarısını, yani A ile B'nin ortasından B'ye kadar olan kısmı kaç s'de alır?",
          "A freight train speeding up uniformly passes signal A at {vA} m/s and signal B, {d} m further on, at {vB} m/s. How long does the train take for the second half of this distance, from the midpoint between A and B to B, in s?",
          "Ein Güterzug beschleunigt gleichmäßig und passiert Signal A mit {vA} m/s und das {d} m entfernte Signal B mit {vB} m/s. Wie lange braucht er für die zweite Hälfte dieser Strecke, von der Mitte zwischen A und B bis B, in s?")),
        steps: X((w) => [
          w("Orta noktadaki sürat v_M = √(({vA}² + {vB}²)/2) = {=sqrt((vA*vA+vB*vB)/2)} m/s.", "Speed at the midpoint: v_M = √(({vA}² + {vB}²)/2) = {=sqrt((vA*vA+vB*vB)/2)} m/s.", "Geschwindigkeit in der Mitte: v_M = √(({vA}² + {vB}²)/2) = {=sqrt((vA*vA+vB*vB)/2)} m/s."),
          w("İkinci yarı {=d/2} m, ortalama sürati ({=sqrt((vA*vA+vB*vB)/2)} + {vB})/2: t = {=d/2}/{=(sqrt((vA*vA+vB*vB)/2)+vB)/2:1} ≈ {=d/(sqrt((vA*vA+vB*vB)/2)+vB):1} s.", "The second half is {=d/2} m with average speed ({=sqrt((vA*vA+vB*vB)/2)} + {vB})/2: t = {=d/2}/{=(sqrt((vA*vA+vB*vB)/2)+vB)/2:1} ≈ {=d/(sqrt((vA*vA+vB*vB)/2)+vB):1} s.", "Die zweite Hälfte ist {=d/2} m lang, mittlere Geschwindigkeit ({=sqrt((vA*vA+vB*vB)/2)} + {vB})/2: t = {=d/2}/{=(sqrt((vA*vA+vB*vB)/2)+vB)/2:1} ≈ {=d/(sqrt((vA*vA+vB*vB)/2)+vB):1} s.")]),
      },
      { // k5 drag yarışı arabası: başlangıç sürati
        vars: cift, where: ciftWhere,
        answer: "vA",
        distractors: ["2 * sqrt((vA * vA + vB * vB) / 2) - vB", "sqrt(vB * vB - (vA * vA + vB * vB) / 2)", "vB - sqrt((vA * vA + vB * vB) / 2)", "sqrt((vA * vA + vB * vB) / 2) / 2"],
        figure: (v, f) => {
          const s = amb(f, v, { zemin: "beton", ic: "car", vA: "v_A = ?", vM: "v_M = " + f.n(Math.sqrt((v.vA * v.vA + v.vB * v.vB) / 2)) + " m/s" });
          s.add(f.line(326, 120, 326, 58, "thick"));
          for (let i = 0; i < 4; i++) s.add(f.rect(326 + (i % 2) * 8, 58 + Math.floor(i / 2) * 8, 8, 8, i % 3 === 0 ? "obj" : "thin"));
          return s;
        },
        text: X((w) => w("Bir drag yarışında sabit ivmeyle hızlanan arabanın sürati, ölçüm bölgesinin tam ortasındaki M noktasında {=sqrt((vA*vA+vB*vB)/2)} m/s, bölgenin sonundaki B noktasında {vB} m/s olarak kaydediliyor. Araba ölçüm bölgesinin başındaki A noktasından kaç m/s süratle geçmiştir?",
          "In a drag race, a car speeding up with constant acceleration is recorded at {=sqrt((vA*vA+vB*vB)/2)} m/s at point M, exactly halfway along the timing zone, and at {vB} m/s at its end B. At what speed did the car pass point A at the start of the zone, in m/s?",
          "Bei einem Dragrennen beschleunigt ein Auto gleichmäßig; in Punkt M genau in der Mitte der Messzone werden {=sqrt((vA*vA+vB*vB)/2)} m/s erfasst, an ihrem Ende B {vB} m/s. Mit welcher Geschwindigkeit fuhr es am Anfang A der Zone vorbei, in m/s?")),
        steps: X((w) => [
          w("Eşit yollarda v² eşit artar: {=sqrt((vA*vA+vB*vB)/2)}² − v_A² = {vB}² − {=sqrt((vA*vA+vB*vB)/2)}².", "Over equal distances v² grows equally: {=sqrt((vA*vA+vB*vB)/2)}² − v_A² = {vB}² − {=sqrt((vA*vA+vB*vB)/2)}².", "Auf gleichen Strecken wächst v² gleich: {=sqrt((vA*vA+vB*vB)/2)}² − v_A² = {vB}² − {=sqrt((vA*vA+vB*vB)/2)}²."),
          w("v_A² = 2·{=(vA*vA+vB*vB)/2} − {=vB*vB} = {=vA*vA} → v_A = {vA} m/s.", "v_A² = 2·{=(vA*vA+vB*vB)/2} − {=vB*vB} = {=vA*vA} → v_A = {vA} m/s.", "v_A² = 2·{=(vA*vA+vB*vB)/2} − {=vB*vB} = {=vA*vA} → v_A = {vA} m/s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
