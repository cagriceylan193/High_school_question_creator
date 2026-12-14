// FİZİK · Bir boyutta sabit ivmeli hareket ve serbest düşme (11. sınıf, orta/zor) — k11p1 (#106):
// v²–x grafiği, yön değiştiren sabit ivmeli hareket (yol ≠ yer değiştirme), ardışık eşit bölümlerin
// geçiş süreleri ve bilinen bir aralığı (pencere, panel) belli sürede geçen serbest düşen cisim.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k11p1.js) yeniden hesaplar. g = 10 m/s² (Ay'da 1,6 m/s²).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const tamSayi = (e) => "abs((" + e + ") - floor((" + e + ") + 0.0000001)) < 0.000001";

  // v²–x grafiği (doğrusal)
  const v2Fig = (f, o) => {
    const s = f.svg(340, 210);
    s.add(f.graph({ x: 70, y: 34, w: 200, h: 130, xmax: o.xmax, ymax: o.ymax, xticks: o.xt, yticks: o.yt,
      fx: (t) => f.n(t), fy: (v) => f.n(v), xLabel: "x (m)", yLabel: "v² (m²/s²)", pts: o.pts }));
    if (o.not) s.add(f.text(332, 20, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };

  // Yatay doğrultuda yön değiştiren hareket: başlangıç noktası O, ileri v₀, ters yönde a
  const yonFig = (f, o) => {
    const s = f.svg(340, 170), yb = 118, ox = 120;
    if (o.zemin === "su") s.add(f.su(20, 330, yb + 2));
    else if (o.zemin === "uzay") s.add(f.dashed(20, yb, 320, yb));
    else s.add(f.zemin(o.zemin || "plain", 20, 320, yb));
    s.add(f.box(ox - 26, yb - 30, 52, 30, o.et), f.text(ox, yb + 30, "O", { cls: "b", halo: true }),
      f.arrow(ox + 30, yb - 46, ox + 110, yb - 46, "acc"), f.text(ox + 70, yb - 62, o.v, { cls: "b" }),
      f.arrow(ox - 30, yb - 46, ox - 100, yb - 46), f.text(ox - 65, yb - 62, o.a, { cls: "b" }));
    if (o.ust) s.add(f.text(170, 20, o.ust, { cls: "mut", halo: true }));
    return s;
  };

  // Ardışık eşit bölümler: A, B, C işaretleri; her bölüm d, süreler t₁ ve t₂
  const esitFig = (f, o) => {
    const s = f.svg(360, 180), yb = 120, xs = [70, 190, 310];
    s.add(f.zemin(o.zemin || "plain", 16, 344, yb));
    xs.forEach((x, i) => {
      if (o.isaret === "bayrak") s.add(f.bayrak(x, yb));
      else if (o.isaret === "koni") s.add(f.poly([[x - 7, yb], [x + 7, yb], [x, yb - 18]], "obj"));
      else if (o.isaret === "cizgi") s.add(f.line(x, yb + 3, x, yb - 18, "ln thick"));
      else s.add(f.line(x, yb, x, yb - 46, "ln thick"), f.line(x - 8, yb - 46, x + 8, yb - 46));
      s.add(f.text(x, yb - ({ bayrak: 42, cizgi: 30, koni: 30 }[o.isaret] || 60), "ABC"[i], { cls: "b" }));
    });
    s.add(f.dimH(xs[0], xs[1], yb + 22, o.d, true), f.dimH(xs[1], xs[2], yb + 22, o.d, true),
      f.text((xs[0] + xs[1]) / 2, 44, o.t1, { cls: "b" }), f.text((xs[1] + xs[2]) / 2, 44, o.t2, { cls: "b" }));
    const bw = Math.max(44, 8 * String(o.et || "").length + 14);
    s.add(f.box(xs[0] - 8 - bw, yb - 22, bw, 22, o.et || ""), f.arrow(xs[0] - 6 - bw, yb - 34, xs[0] - 20, yb - 34, "acc"));
    if (o.not) s.add(f.text(350, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };

  // Serbest düşen cisim, yüksekliği L olan bir aralığın (pencere/panel) önünden geçer
  const aralikFig = (f, o) => {
    const s = f.svg(320, 250), cx = 196, yTop = 112, yBot = 186, yb = 236;
    s.add(f.rect(150, 22, 150, yb - 22, "ghost"), f.ground(140, 310, yb));
    if (o.panel) s.add(f.rect(160, yTop, 120, yBot - yTop, "liq2"), f.line(160, yTop, 280, yTop), f.line(160, yBot, 280, yBot));
    else s.add(f.rect(166, yTop, 60, yBot - yTop, "liq"), f.line(196, yTop, 196, yBot, "thin"), f.line(166, (yTop + yBot) / 2, 226, (yTop + yBot) / 2, "thin"));
    s.add(f.circle(cx, 46, 8, "obj"), f.dashed(cx, 56, cx, yBot + 30), f.arrow(cx + 26, 60, cx + 26, 96, "acc", 7));
    s.add(f.dimV(120, 46, yTop, o.h, true, true), f.dimV(120, yTop, yBot, o.L, true, true));
    s.add(f.dashed(124, 46, cx - 10, 46), f.dashed(124, yTop, 166, yTop), f.dashed(124, yBot, 166, yBot));
    if (o.dt) s.add(f.text(292, yBot + 18, o.dt, { a: "end", cls: "b", halo: true }));
    if (o.ust) s.add(f.text(10, 20, o.ust, { a: "start", cls: "mut", halo: true }));
    return s;
  };

  // ---------- Aile "k11p1-v2-konum" (11 | hareket | orta) ----------
  QB.add({
    id: "fiz11-hareket-v2-konum-grafigi-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k11p1-v2-konum",
    unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 eğimden ivme (hızlanan otomobil)
        vars: { v0: { values: [2, 4, 5] }, V: { values: [10, 12, 14] }, D: { values: [20, 30, 40] } },
        where: [tieYok("(V * V - v0 * v0) / (2 * D)", 10)],
        answer: "(V * V - v0 * v0) / (2 * D)",
        distractors: ["(V * V - v0 * v0) / D", "V * V / (2 * D)", "(V * V + v0 * v0) / (2 * D)", "(V - v0) / D"],
        figure: (v, f) => v2Fig(f, { xmax: v.D * 1.2, ymax: v.V * v.V * 1.15, xt: [v.D], yt: [v.v0 * v.v0, v.V * v.V], pts: [[0, v.v0 * v.v0], [v.D, v.V * v.V]], not: FC(f, "otomobil", "car", "Auto") }),
        text: X((w) => w("Düz bir yolda sabit ivmeyle hızlanan bir otomobilin hızının karesinin (v²) konuma (x) bağlı grafiği şekildeki gibidir. Otomobilin ivmesi kaç m/s²'dir?",
          "The graph shows the square of the speed (v²) of a car speeding up with constant acceleration on a straight road against its position (x). What is the car's acceleration, in m/s²?",
          "Das Diagramm zeigt das Quadrat der Geschwindigkeit (v²) eines Autos, das auf gerader Straße gleichmäßig beschleunigt, in Abhängigkeit vom Ort (x). Wie groß ist die Beschleunigung des Autos in m/s²?")),
        steps: X((w) => [
          w("v² = v₀² + 2·a·x olduğundan v²–x grafiğinin eğimi 2a'dır: eğim = ({=V*V} − {=v0*v0})/{D} = {=(V*V-v0*v0)/D:2} m/s².", "Since v² = v₀² + 2·a·x, the slope of the v²–x graph is 2a: slope = ({=V*V} − {=v0*v0})/{D} = {=(V*V-v0*v0)/D:2} m/s².", "Wegen v² = v₀² + 2·a·x ist die Steigung des v²–x-Diagramms 2a: Steigung = ({=V*V} − {=v0*v0})/{D} = {=(V*V-v0*v0)/D:2} m/s²."),
          w("a = eğim/2 = {=(V*V-v0*v0)/(2*D):1} m/s².", "a = slope/2 = {=(V*V-v0*v0)/(2*D):1} m/s².", "a = Steigung/2 = {=(V*V-v0*v0)/(2*D):1} m/s².")]),
      },
      { // k2 yavaşlayan kızağın ara konumdaki hızı
        vars: { v0: { values: [6, 8, 10] }, D: { values: [25, 50, 100] }, p: { values: [0.36, 0.64, 0.75] }, x1: "p * D" },
        where: [tamSayi("p * D")],
        answer: "sqrt(v0 * v0 * (1 - p))", unit: "m/s",
        distractors: ["v0 * (1 - p)", "sqrt(v0 * v0 * p)", "v0 * (1 - p / 2)", "v0 * v0 * (1 - p) / 2"],
        figure: (v, f) => v2Fig(f, { xmax: v.D * 1.2, ymax: v.v0 * v.v0 * 1.2, xt: [v.x1, v.D], yt: [v.v0 * v.v0], pts: [[0, v.v0 * v.v0], [v.D, 0]], not: FC(f, "kızak", "sled", "Schlitten") }),
        text: X((w) => w("Buz pistinde sabit ivmeyle yavaşlayarak duran bir kızağın v²–x grafiği şekilde verilmiştir. Kızağın x = {x1} m konumundaki hızı kaç m/s'dir?",
          "The v²–x graph of a sled that slows down with constant acceleration on an ice rink until it stops is shown. What is the sled's speed at position x = {x1} m, in m/s?",
          "Das v²–x-Diagramm eines Schlittens, der auf einer Eisbahn gleichmäßig abbremst, bis er steht, ist abgebildet. Wie groß ist seine Geschwindigkeit am Ort x = {x1} m in m/s?")),
        steps: X((w) => [
          w("Grafik doğrusal: v² = {=v0*v0} − ({=v0*v0}/{D})·x. Eğim −{=v0*v0/D:2} m/s² (yani a = −{=v0*v0/(2*D):2} m/s²).", "The graph is linear: v² = {=v0*v0} − ({=v0*v0}/{D})·x. Slope −{=v0*v0/D:2} m/s² (so a = −{=v0*v0/(2*D):2} m/s²).", "Das Diagramm ist linear: v² = {=v0*v0} − ({=v0*v0}/{D})·x. Steigung −{=v0*v0/D:2} m/s² (also a = −{=v0*v0/(2*D):2} m/s²)."),
          w("x = {x1} m'de v² = {=v0*v0} − {=v0*v0*p:1} = {=v0*v0*(1-p):1} m²/s² → v = {=sqrt(v0*v0*(1-p)):1} m/s.", "At x = {x1} m, v² = {=v0*v0} − {=v0*v0*p:1} = {=v0*v0*(1-p):1} m²/s² → v = {=sqrt(v0*v0*(1-p)):1} m/s.", "Bei x = {x1} m ist v² = {=v0*v0} − {=v0*v0*p:1} = {=v0*v0*(1-p):1} m²/s² → v = {=sqrt(v0*v0*(1-p)):1} m/s.")]),
      },
      { // k3 duruştan kalkan tren: grafikten ivme, sonra süre
        vars: { V1: { values: [10, 20] }, D: { values: [25, 50, 100] }, X2: { values: [72, 128, 200, 288] } },
        where: ["X2 > D", tieYok("sqrt(4 * D * X2 / (V1 * V1))", 10)],
        answer: "sqrt(4 * D * X2 / (V1 * V1))", unit: "s",
        distractors: ["sqrt(2 * D * X2 / (V1 * V1))", "2 * X2 / V1", "X2 / V1", "2 * D / V1"],
        figure: (v, f) => v2Fig(f, { xmax: v.D * 1.2, ymax: v.V1 * v.V1 * 1.15, xt: [v.D], yt: [v.V1 * v.V1], pts: [[0, 0], [v.D, v.V1 * v.V1]], not: FC(f, "tren", "train", "Zug") }),
        text: X((w) => w("Bir tren, istasyondan durgun hâlden harekete geçip düz rayda sabit ivmeyle hızlanıyor; ilk bölümün v²–x grafiği şekilde verilmiştir. Tren aynı ivmeyle hızlanmayı sürdürürse, harekete başladıktan kaç s sonra başlangıç noktasından {X2} m uzaklaşmış olur?",
          "A train starts from rest at a station and speeds up with constant acceleration on a straight track; the v²–x graph of the first part is shown. If it keeps the same acceleration, how many seconds after starting is it {X2} m from its starting point?",
          "Ein Zug fährt aus dem Stand vom Bahnhof an und beschleunigt auf gerader Strecke gleichmäßig; das v²–x-Diagramm des ersten Abschnitts ist abgebildet. Wie viele Sekunden nach dem Anfahren ist er {X2} m vom Startpunkt entfernt, wenn er gleich weiter beschleunigt?")),
        steps: X((w) => [
          w("Eğim 2a = {=V1*V1}/{D} → a = {=V1*V1/(2*D):2} m/s².", "Slope 2a = {=V1*V1}/{D} → a = {=V1*V1/(2*D):2} m/s².", "Steigung 2a = {=V1*V1}/{D} → a = {=V1*V1/(2*D):2} m/s²."),
          w("Duruştan: {X2} = ½·a·t² → t = √(2·{X2}/{=V1*V1/(2*D):2}) = {=sqrt(4*D*X2/(V1*V1)):1} s.", "From rest: {X2} = ½·a·t² → t = √(2·{X2}/{=V1*V1/(2*D):2}) = {=sqrt(4*D*X2/(V1*V1)):1} s.", "Aus dem Stand: {X2} = ½·a·t² → t = √(2·{X2}/{=V1*V1/(2*D):2}) = {=sqrt(4*D*X2/(V1*V1)):1} s.")]),
      },
      { // k4 rampada yukarı yuvarlanan bilyenin durma süresi
        vars: { v0: { values: [4, 5, 6, 8] }, D: { values: [2, 3, 4, 5] } },
        where: [tieYok("2 * D / v0", 10)],
        answer: "2 * D / v0", unit: "s",
        distractors: ["D / v0", "4 * D / v0", "v0 / D", "v0 * v0 / (2 * D)"],
        figure: (v, f) => v2Fig(f, { xmax: v.D * 1.25, ymax: v.v0 * v.v0 * 1.2, xt: [v.D], yt: [v.v0 * v.v0], pts: [[0, v.v0 * v.v0], [v.D, 0]], not: FC(f, "bilye (rampa)", "marble (ramp)", "Kugel (Rampe)") }),
        text: X((w) => w("Eğik bir rampanın alt ucundan rampa boyunca yukarı doğru yuvarlanan bir bilyenin, durana kadarki v²–x grafiği şekilde verilmiştir (x rampa boyunca ölçülüyor). Bilye yukarı çıkarken durması kaç s sürer?",
          "A marble rolls up along a sloping ramp from its lower end; its v²–x graph until it stops is shown (x is measured along the ramp). How many seconds does it take the marble to stop while going up?",
          "Eine Kugel rollt vom unteren Ende einer schiefen Rampe die Rampe hinauf; ihr v²–x-Diagramm bis zum Stillstand ist abgebildet (x längs der Rampe). Wie viele Sekunden dauert es, bis die Kugel beim Hinaufrollen stehen bleibt?")),
        steps: X((w) => [
          w("Grafikten: v₀² = {=v0*v0} m²/s² → v₀ = {v0} m/s; durma yolu {D} m. a = v₀²/(2·{D}) = {=v0*v0/(2*D):2} m/s² (yavaşlatıcı).", "From the graph: v₀² = {=v0*v0} m²/s² → v₀ = {v0} m/s; stopping distance {D} m. a = v₀²/(2·{D}) = {=v0*v0/(2*D):2} m/s² (slowing).", "Aus dem Diagramm: v₀² = {=v0*v0} m²/s² → v₀ = {v0} m/s; Bremsweg {D} m. a = v₀²/(2·{D}) = {=v0*v0/(2*D):2} m/s² (bremsend)."),
          w("t = v₀/a = {v0}/{=v0*v0/(2*D):2} = {=2*D/v0:1} s (ya da ortalama hızla: {D}/({v0}/2)).", "t = v₀/a = {v0}/{=v0*v0/(2*D):2} = {=2*D/v0:1} s (or with the mean speed: {D}/({v0}/2)).", "t = v₀/a = {v0}/{=v0*v0/(2*D):2} = {=2*D/v0:1} s (oder mit der Durchschnittsgeschwindigkeit: {D}/({v0}/2)).")]),
      },
      { // k5 yavaşlayan motosikletin toplam durma yolu (grafiği uzatma)
        vars: { v0: { values: [16, 20, 24] }, V: { values: [8, 10, 12] }, D: { values: [30, 45, 60] } },
        where: ["V < v0", tieYok("v0 * v0 * D / (v0 * v0 - V * V)", 10)],
        answer: "v0 * v0 * D / (v0 * v0 - V * V)", unit: "m",
        distractors: ["V * V * D / (v0 * v0 - V * V)", "2 * D", "D * (v0 + V) / v0", "D + V * V * D / (v0 * v0)"],
        figure: (v, f) => v2Fig(f, { xmax: v.D * 1.25, ymax: v.v0 * v.v0 * 1.15, xt: [v.D], yt: [v.V * v.V, v.v0 * v.v0], pts: [[0, v.v0 * v.v0], [v.D, v.V * v.V]], not: FC(f, "motosiklet", "motorcycle", "Motorrad") }),
        text: X((w) => w("Frene basan bir motosikletlinin sabit ivmeyle yavaşlarken ilk {D} m'lik bölümdeki v²–x grafiği şekilde verilmiştir. Motosiklet aynı ivmeyle yavaşlamayı sürdürürse x = 0 noktasından itibaren durana kadar toplam kaç m yol alır?",
          "A motorcyclist brakes and slows down with constant acceleration; the v²–x graph for the first {D} m is shown. If the motorcycle keeps slowing at the same rate, what total distance, in m, does it travel from x = 0 until it stops?",
          "Ein Motorradfahrer bremst und wird gleichmäßig langsamer; das v²–x-Diagramm der ersten {D} m ist abgebildet. Welche Gesamtstrecke in m legt das Motorrad ab x = 0 bis zum Stillstand zurück, wenn es gleich weiter abbremst?")),
        steps: X((w) => [
          w("Eğim = ({=V*V} − {=v0*v0})/{D} = −{=(v0*v0-V*V)/D:2} m/s² = 2a → |a| = {=(v0*v0-V*V)/(2*D):2} m/s².", "Slope = ({=V*V} − {=v0*v0})/{D} = −{=(v0*v0-V*V)/D:2} m/s² = 2a → |a| = {=(v0*v0-V*V)/(2*D):2} m/s².", "Steigung = ({=V*V} − {=v0*v0})/{D} = −{=(v0*v0-V*V)/D:2} m/s² = 2a → |a| = {=(v0*v0-V*V)/(2*D):2} m/s²."),
          w("Doğru v² = 0'a uzatılırsa: x = {=v0*v0} / {=(v0*v0-V*V)/D:2} = {=v0*v0*D/(v0*v0-V*V):1} m.", "Extending the line to v² = 0: x = {=v0*v0} / {=(v0*v0-V*V)/D:2} = {=v0*v0*D/(v0*v0-V*V):1} m.", "Verlängert man die Gerade bis v² = 0: x = {=v0*v0} / {=(v0*v0-V*V)/D:2} = {=v0*v0*D/(v0*v0-V*V):1} m.")]),
      },
    ],
  });

  // ---------- Aile "k11p1-yon-degistirme" (11 | hareket | orta) ----------
  const yol = "(v0 * v0 / (2 * a) + a * (t - v0 / a) * (t - v0 / a) / 2)";
  QB.add({
    id: "fiz11-hareket-yon-degistirme-yol-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
    aile: "k11p1-yon-degistirme",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 ters itici ateşleyen kapsül: t sürede toplam yol
        vars: { v0: { values: [12, 16, 20] }, a: { values: [2, 4] }, t: { values: [8, 10, 12] } },
        where: ["t > v0 / a + 1", "t < 2 * v0 / a"],
        answer: yol,
        distractors: ["v0 * t - a * t * t / 2", "v0 * v0 / (2 * a)", "v0 * t", "v0 * v0 / a"],
        figure: (v, f) => yonFig(f, { zemin: "uzay", et: FC(f, "kapsül", "capsule", "Kapsel"), v: "v₀ = " + v.v0 + " m/s", a: "a = " + v.a + " m/s²", ust: FC(f, "uzay (sürtünme yok)", "space (no friction)", "Weltraum (keine Reibung)") }),
        text: X((w) => w("Uzayda O noktasından {v0} m/s hızla geçen bir deney kapsülü, tam o anda hareket yönünün tersine bakan iticilerini çalıştırıyor ve kapsül hareket yönüne zıt yönde {a} m/s² büyüklüğünde sabit ivme kazanıyor. İticiler {t} s çalışırsa kapsül bu sürede toplam kaç m yol alır?",
          "In space a test capsule passes point O at {v0} m/s; at that instant it fires thrusters facing opposite to its motion, giving it a constant acceleration of {a} m/s² opposite to its direction of motion. If the thrusters fire for {t} s, what total distance, in m, does the capsule travel in that time?",
          "Eine Versuchskapsel passiert im Weltraum den Punkt O mit {v0} m/s; genau dann zündet sie entgegen der Bewegungsrichtung zeigende Düsen und erhält eine konstante Beschleunigung von {a} m/s² entgegen ihrer Bewegungsrichtung. Wenn die Düsen {t} s lang arbeiten, welche Gesamtstrecke in m legt die Kapsel in dieser Zeit zurück?")),
        steps: X((w) => [
          w("Kapsül t₁ = {v0}/{a} = {=v0/a:1} s'de durur; bu sürede ileri {=v0*v0/(2*a):1} m gider.", "The capsule stops after t₁ = {v0}/{a} = {=v0/a:1} s, moving {=v0*v0/(2*a):1} m forward.", "Die Kapsel steht nach t₁ = {v0}/{a} = {=v0/a:1} s still und legt dabei {=v0*v0/(2*a):1} m vorwärts zurück."),
          w("Kalan {=t-v0/a:1} s'de geri yönde ½·{a}·{=t-v0/a:1}² = {=a*(t-v0/a)*(t-v0/a)/2:1} m gider. Toplam yol = {=" + yol + ":1} m.", "In the remaining {=t-v0/a:1} s it moves back ½·{a}·{=t-v0/a:1}² = {=a*(t-v0/a)*(t-v0/a)/2:1} m. Total distance = {=" + yol + ":1} m.", "In den restlichen {=t-v0/a:1} s bewegt sie sich ½·{a}·{=t-v0/a:1}² = {=a*(t-v0/a)*(t-v0/a)/2:1} m zurück. Gesamtstrecke = {=" + yol + ":1} m.")]),
      },
      { // k2 pervaneli (fanlı) deney arabası başlangıç noktasını geçip geride kalır
        vars: { v0: { values: [0.6, 0.8, 1.2] }, a: { values: [0.2, 0.4] }, t: { values: [8, 10, 12] } },
        where: ["t > 2 * v0 / a + 1", tieYok("a * t * t / 2 - v0 * t", 10)],
        answer: "a * t * t / 2 - v0 * t",
        distractors: [yol, "v0 * t", "a * t * t / 2", "v0 * v0 / (2 * a)"],
        figure: (v, f) => yonFig(f, { zemin: "ray", et: FC(f, "araba", "cart", "Wagen"), v: "v₀ = " + f.n(v.v0) + " m/s", a: "a = " + f.n(v.a) + " m/s²", ust: FC(f, "pervane arabayı geri iter", "the fan pushes the cart back", "der Propeller schiebt den Wagen zurück") }),
        text: X((w) => w("Sürtünmesi önemsiz düz bir rayda, üstünde arkaya değil öne doğru üfleyen bir pervane bulunan deney arabası O noktasından {v0} m/s hızla ileri doğru itiliyor. Pervane arabaya geri yönde {a} m/s² büyüklüğünde sabit ivme veriyor. İtildikten {t} s sonra araba O noktasının kaç m gerisindedir?",
          "On a straight track with negligible friction, a lab cart carrying a fan that blows forward is pushed forward from point O at {v0} m/s. The fan gives the cart a constant backward acceleration of {a} m/s². How many metres behind point O is the cart {t} s after the push?",
          "Auf einer nahezu reibungsfreien geraden Schiene wird ein Versuchswagen mit einem nach vorn blasenden Propeller von Punkt O aus mit {v0} m/s nach vorn gestoßen. Der Propeller gibt dem Wagen eine konstante Rückwärtsbeschleunigung von {a} m/s². Wie viele Meter hinter O befindet sich der Wagen {t} s nach dem Stoß?")),
        steps: X((w) => [
          w("İleri yön +: x = v₀·t − ½·a·t² = {v0}·{t} − ½·{a}·{t}².", "Taking forward as +: x = v₀·t − ½·a·t² = {v0}·{t} − ½·{a}·{t}².", "Vorwärts positiv: x = v₀·t − ½·a·t² = {v0}·{t} − ½·{a}·{t}²."),
          w("x = {=v0*t:1} − {=a*t*t/2:1} = −{=a*t*t/2-v0*t:1} m: araba O'nun {=a*t*t/2-v0*t:1} m gerisindedir.", "x = {=v0*t:1} − {=a*t*t/2:1} = −{=a*t*t/2-v0*t:1} m: the cart is {=a*t*t/2-v0*t:1} m behind O.", "x = {=v0*t:1} − {=a*t*t/2:1} = −{=a*t*t/2-v0*t:1} m: Der Wagen ist {=a*t*t/2-v0*t:1} m hinter O.")]),
      },
      { // k3 rüzgâra karşı kayan buz diski: ortalama sürat
        vars: { v0: { values: [4, 5, 6] }, a: { values: [0.5, 1] }, t: { values: [12, 16, 20] } },
        where: ["t > v0 / a + 1", tieYok(yol + " / t", 10)],
        answer: yol + " / t", unit: "m/s",
        distractors: ["abs(v0 - a * t / 2)", "v0 / 2", "abs(v0 - a * t)", "(v0 + abs(v0 - a * t)) / 2 + 0.5"],
        figure: (v, f) => yonFig(f, { zemin: "buz", et: FC(f, "disk", "puck", "Puck"), v: "v₀ = " + v.v0 + " m/s", a: "a = " + f.n(v.a) + " m/s²", ust: FC(f, "rüzgâr ← (sabit)", "wind ← (steady)", "Wind ← (konstant)") }),
        text: X((w) => w("Donmuş bir gölde kayan bir disk, O noktasından {v0} m/s hızla geçerken karşıdan esen sabit rüzgâr nedeniyle hareket yönüne zıt yönde {a} m/s² büyüklüğünde sabit ivmeyle hareket ediyor (buz sürtünmesi önemsiz). Diskin O'dan geçtikten sonraki {t} s içindeki ortalama sürati kaç m/s'dir?",
          "A puck sliding on a frozen lake passes point O at {v0} m/s; because of a steady head wind it moves with a constant acceleration of {a} m/s² opposite to its direction of motion (ice friction negligible). What is the puck's average speed, in m/s, during the {t} s after it passes O?",
          "Ein auf einem zugefrorenen See gleitender Puck passiert den Punkt O mit {v0} m/s; wegen konstanten Gegenwinds bewegt er sich mit einer konstanten Beschleunigung von {a} m/s² entgegen seiner Bewegungsrichtung (Eisreibung vernachlässigbar). Wie groß ist seine mittlere Bahngeschwindigkeit in m/s in den {t} s nach O?")),
        steps: X((w) => [
          w("Disk {=v0/a:1} s'de durur (ileri {=v0*v0/(2*a):1} m), sonra geri döner ve kalan {=t-v0/a:1} s'de {=a*(t-v0/a)*(t-v0/a)/2:1} m gider; toplam yol {=" + yol + ":1} m.", "The puck stops after {=v0/a:1} s ({=v0*v0/(2*a):1} m forward), then comes back, covering {=a*(t-v0/a)*(t-v0/a)/2:1} m in the remaining {=t-v0/a:1} s; total distance {=" + yol + ":1} m.", "Der Puck steht nach {=v0/a:1} s ({=v0*v0/(2*a):1} m vorwärts), kehrt dann um und legt in den restlichen {=t-v0/a:1} s {=a*(t-v0/a)*(t-v0/a)/2:1} m zurück; Gesamtstrecke {=" + yol + ":1} m."),
          w("Ortalama sürat = toplam yol / süre = {=" + yol + ":1}/{t} = {=" + yol + "/t:1} m/s.", "Average speed = total distance / time = {=" + yol + ":1}/{t} = {=" + yol + "/t:1} m/s.", "Mittlere Bahngeschwindigkeit = Gesamtstrecke / Zeit = {=" + yol + ":1}/{t} = {=" + yol + "/t:1} m/s.")]),
      },
      { // k4 geri vitese alınan tekne: ortalama hız (yer değiştirme / süre)
        vars: { v0: { values: [6, 8, 10] }, a: { values: [0.5, 1] }, t: { values: [10, 14, 18] } },
        where: ["t > v0 / a + 1", "t < 2 * v0 / a - 1", tieYok("v0 - a * t / 2", 10)],
        answer: "v0 - a * t / 2", unit: "m/s",
        distractors: [yol + " / t", "v0 / 2", "abs(v0 - a * t)", "v0 - a * t / 4"],
        figure: (v, f) => yonFig(f, { zemin: "su", et: FC(f, "tekne", "boat", "Boot"), v: "v₀ = " + v.v0 + " m/s", a: "a = " + f.n(v.a) + " m/s²", ust: FC(f, "motor geri viteste", "engine in reverse", "Motor im Rückwärtsgang") }),
        text: X((w) => w("Durgun suda O şamandırasının yanından {v0} m/s hızla geçen bir teknenin kaptanı, tam o anda motoru geri vitese alıyor; tekne hareket yönüne zıt yönde {a} m/s² büyüklüğünde sabit ivmeyle hareket ediyor. Teknenin O'dan geçtikten sonraki {t} s içindeki ortalama hızının büyüklüğü kaç m/s'dir?",
          "A boat passes buoy O on still water at {v0} m/s; at that instant the skipper puts the engine into reverse and the boat moves with a constant acceleration of {a} m/s² opposite to its direction of motion. What is the magnitude of the boat's average velocity, in m/s, during the {t} s after it passes O?",
          "Ein Boot passiert auf ruhigem Wasser die Boje O mit {v0} m/s; genau dann legt der Skipper den Rückwärtsgang ein, und das Boot bewegt sich mit einer konstanten Beschleunigung von {a} m/s² entgegen seiner Bewegungsrichtung. Wie groß ist der Betrag seiner mittleren Geschwindigkeit in m/s in den {t} s nach O?")),
        steps: X((w) => [
          w("Yer değiştirme: x = v₀·t − ½·a·t² = {=v0*t} − {=a*t*t/2:1} = {=v0*t-a*t*t/2:1} m (tekne {=v0/a:1} s'de durup geri dönmüş olsa da hâlâ O'nun önünde).", "Displacement: x = v₀·t − ½·a·t² = {=v0*t} − {=a*t*t/2:1} = {=v0*t-a*t*t/2:1} m (the boat stopped after {=v0/a:1} s and turned back but is still ahead of O).", "Verschiebung: x = v₀·t − ½·a·t² = {=v0*t} − {=a*t*t/2:1} = {=v0*t-a*t*t/2:1} m (das Boot hielt nach {=v0/a:1} s an und kehrte um, ist aber noch vor O)."),
          w("Ortalama hız = x/t = {=v0*t-a*t*t/2:1}/{t} = {=v0-a*t/2:1} m/s.", "Average velocity = x/t = {=v0*t-a*t*t/2:1}/{t} = {=v0-a*t/2:1} m/s.", "Mittlere Geschwindigkeit = x/t = {=v0*t-a*t*t/2:1}/{t} = {=v0-a*t/2:1} m/s.")]),
      },
      { // k5 kumandalı robot: başlangıç noktasına dönene kadarki toplam yol
        vars: { v0: { values: [1.5, 2, 2.5, 3] }, a: { values: [0.25, 0.5] } },
        where: [tieYok("v0 * v0 / a", 10)],
        answer: "v0 * v0 / a",
        distractors: ["v0 * v0 / (2 * a)", "2 * v0 / a", "v0 * v0 / (4 * a)", "4 * v0 * v0 / a"],
        figure: (v, f) => yonFig(f, { zemin: "beton", et: FC(f, "robot", "robot", "Roboter"), v: "v₀ = " + f.n(v.v0) + " m/s", a: "a = " + f.n(v.a) + " m/s²", ust: FC(f, "ivme hep ← yönünde", "acceleration always ←", "Beschleunigung stets ←") }),
        text: X((w) => w("Düz bir depo zemininde O noktasından {v0} m/s hızla ileri doğru geçen paletli bir robot, kumandayla verilen komutla hareket yönüne zıt yönde {a} m/s² büyüklüğünde sabit ivmeyle hareket etmeye başlıyor ve bu ivme hiç değişmiyor. Robot yeniden O noktasından geçtiği ana kadar toplam kaç m yol almış olur?",
          "A tracked robot passes point O on a flat warehouse floor moving forward at {v0} m/s; on a remote command it starts moving with a constant acceleration of {a} m/s² opposite to its direction of motion, and this acceleration never changes. What total distance, in m, has the robot covered when it passes point O again?",
          "Ein Kettenroboter passiert auf ebenem Lagerboden den Punkt O vorwärts mit {v0} m/s; auf einen Fernbefehl hin bewegt er sich mit einer konstanten Beschleunigung von {a} m/s² entgegen seiner Bewegungsrichtung, die sich nie ändert. Welche Gesamtstrecke in m hat der Roboter zurückgelegt, wenn er wieder an O vorbeikommt?")),
        steps: X((w) => [
          w("Robotun O'dan en çok uzaklaştığı mesafe: v₀²/(2a) = {=v0*v0}/(2·{a}) = {=v0*v0/(2*a):2} m (bu noktada anlık olarak durur).", "The farthest it gets from O: v₀²/(2a) = {=v0*v0}/(2·{a}) = {=v0*v0/(2*a):2} m (it stops there for an instant).", "Größte Entfernung von O: v₀²/(2a) = {=v0*v0}/(2·{a}) = {=v0*v0/(2*a):2} m (dort steht er kurz still)."),
          w("Aynı ivmeyle O'ya geri gelirken yine {=v0*v0/(2*a):2} m gider; toplam yol {=v0*v0/a:1} m (yer değiştirme ise 0).", "Coming back to O with the same acceleration it covers another {=v0*v0/(2*a):2} m; total distance {=v0*v0/a:1} m (the displacement is 0).", "Auf dem Rückweg nach O legt er nochmals {=v0*v0/(2*a):2} m zurück; Gesamtstrecke {=v0*v0/a:1} m (die Verschiebung ist 0).")]),
      },
    ],
  });

  // ---------- Aile "k11p1-esit-bolum" (11 | hareket | zor) ----------
  // a = 2d(t1 − t2) / (t1·t2·(t1 + t2)); A'daki hız vA = d/t1 − a·t1/2
  const ivme = "(2 * d * (t1 - t2) / (t1 * t2 * (t1 + t2)))";
  const vA = "(d / t1 - " + ivme + " * t1 / 2)";
  const vC = "(d / t2 + " + ivme + " * t2 / 2)";
  QB.add({
    id: "fiz11-hareket-esit-bolum-sureleri-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k11p1-esit-bolum",
    unit: "m/s²", decimals: 2,
    scenarios: [
      { // k1 tren, ardışık elektrik direkleri: ivme
        vars: { d: { values: [40, 60, 80] }, t1: { values: [5, 6] }, t2: { values: [3, 4] } },
        where: [vA + " > 0.5", tieYok(ivme, 100)],
        answer: ivme,
        distractors: ["(d / t2 - d / t1) / (t1 + t2)", "(d / t2 - d / t1) / t2", "2 * d / (t2 * t2) - 2 * d / (t1 * t1)", "d * (t1 - t2) / (t1 * t2 * t2)"],
        figure: (v, f) => esitFig(f, { d: f.n(v.d) + " m", t1: "t₁ = " + v.t1 + " s", t2: "t₂ = " + v.t2 + " s", et: FC(f, "tren", "train", "Zug"), not: FC(f, "direkler", "poles", "Masten") }),
        text: X((w) => w("Düz bir rayda sabit ivmeyle hızlanan bir trenin ön ucu, aralarında {d} m bulunan ardışık üç elektrik direğinden (A, B, C) geçiyor. Ön uç A'dan B'ye {t1} s'de, B'den C'ye {t2} s'de varıyor. Trenin ivmesi kaç m/s²'dir?",
          "The front of a train speeding up with constant acceleration on a straight track passes three consecutive electricity poles (A, B, C) that are {d} m apart. The front gets from A to B in {t1} s and from B to C in {t2} s. What is the train's acceleration, in m/s²?",
          "Die Spitze eines gleichmäßig beschleunigenden Zuges passiert auf gerader Strecke drei aufeinanderfolgende Strommasten (A, B, C) mit je {d} m Abstand. Von A nach B braucht sie {t1} s, von B nach C {t2} s. Wie groß ist die Beschleunigung des Zuges in m/s²?")),
        steps: X((w) => [
          w("Her bölümün ortalama hızı, o bölümün orta anındaki hıza eşittir: AB'nin ortası {=d/t1:2} m/s, BC'nin ortası {=d/t2:2} m/s.", "The average velocity over each section equals the velocity at its middle instant: middle of AB {=d/t1:2} m/s, middle of BC {=d/t2:2} m/s.", "Die Durchschnittsgeschwindigkeit jedes Abschnitts ist die Geschwindigkeit zu seinem mittleren Zeitpunkt: Mitte AB {=d/t1:2} m/s, Mitte BC {=d/t2:2} m/s."),
          w("Bu iki an arasında ({t1} + {t2})/2 = {=(t1+t2)/2:1} s geçer: a = ({=d/t2:2} − {=d/t1:2})/{=(t1+t2)/2:1} = {=" + ivme + ":2} m/s².", "Between these two instants ({t1} + {t2})/2 = {=(t1+t2)/2:1} s pass: a = ({=d/t2:2} − {=d/t1:2})/{=(t1+t2)/2:1} = {=" + ivme + ":2} m/s².", "Zwischen beiden Zeitpunkten vergehen ({t1} + {t2})/2 = {=(t1+t2)/2:1} s: a = ({=d/t2:2} − {=d/t1:2})/{=(t1+t2)/2:1} = {=" + ivme + ":2} m/s².")]),
      },
      { // k2 koşucu, işaret konileri: A'daki hız
        vars: { d: { values: [10, 12, 15] }, t1: { values: [2.5, 3] }, t2: { values: [1.5, 2] } },
        where: [vA + " > 0.5", tieYok(vA, 10)],
        answer: vA, unit: "m/s", decimals: 1,
        distractors: ["d / t1", "(d / t1 + d / t2) / 2", vC, "abs(d / t1 - " + ivme + " * t1)"],
        figure: (v, f) => esitFig(f, { isaret: "koni", zemin: "cimen", d: f.n(v.d) + " m", t1: "t₁ = " + f.n(v.t1) + " s", t2: "t₂ = " + f.n(v.t2) + " s", et: FC(f, "koşucu", "runner", "Läufer"), not: FC(f, "koniler", "cones", "Hütchen") }),
        text: X((w) => w("Antrenmanda düz bir çizgi üzerinde sabit ivmeyle hızlanan bir koşucu, aralarında {d} m bulunan ardışık üç koniden (A, B, C) geçiyor. A'dan B'ye {t1} s'de, B'den C'ye {t2} s'de koşuyor. Koşucunun A konisinden geçerken hızı kaç m/s'dir?",
          "In training, a runner speeding up with constant acceleration along a straight line passes three consecutive cones (A, B, C) that are {d} m apart. She runs from A to B in {t1} s and from B to C in {t2} s. What is her speed, in m/s, as she passes cone A?",
          "Beim Training passiert eine gleichmäßig beschleunigende Läuferin auf gerader Linie drei aufeinanderfolgende Hütchen (A, B, C) mit je {d} m Abstand. Von A nach B braucht sie {t1} s, von B nach C {t2} s. Wie groß ist ihre Geschwindigkeit in m/s an Hütchen A?")),
        steps: X((w) => [
          w("Bölüm ortalamaları orta anlardaki hızlardır: {=d/t1:2} m/s ve {=d/t2:2} m/s; aradaki süre {=(t1+t2)/2:2} s → a = {=" + ivme + ":2} m/s².", "Section averages are the velocities at the middle instants: {=d/t1:2} m/s and {=d/t2:2} m/s; the time between is {=(t1+t2)/2:2} s → a = {=" + ivme + ":2} m/s².", "Die Abschnittsmittel sind die Geschwindigkeiten zu den mittleren Zeitpunkten: {=d/t1:2} m/s und {=d/t2:2} m/s; Zeit dazwischen {=(t1+t2)/2:2} s → a = {=" + ivme + ":2} m/s²."),
          w("A, AB'nin orta anından {=t1/2:2} s öncedir: v_A = {=d/t1:2} − {=" + ivme + ":2}·{=t1/2:2} = {=" + vA + ":1} m/s.", "A is {=t1/2:2} s before the middle instant of AB: v_A = {=d/t1:2} − {=" + ivme + ":2}·{=t1/2:2} = {=" + vA + ":1} m/s.", "A liegt {=t1/2:2} s vor der Mitte von AB: v_A = {=d/t1:2} − {=" + ivme + ":2}·{=t1/2:2} = {=" + vA + ":1} m/s.")]),
      },
      { // k3 köpek kızağı, bayraklar: C'deki hız
        vars: { d: { values: [20, 30] }, t1: { values: [4, 5] }, t2: { values: [2, 3] } },
        where: [vA + " > 0.5", tieYok(vC, 10)],
        answer: vC, unit: "m/s", decimals: 1,
        distractors: ["d / t2", "2 * d / t2", vA, "(d / t1 + d / t2) / 2"],
        figure: (v, f) => esitFig(f, { isaret: "bayrak", zemin: "kar", d: f.n(v.d) + " m", t1: "t₁ = " + v.t1 + " s", t2: "t₂ = " + v.t2 + " s", et: FC(f, "kızak", "sled", "Schlitten"), not: FC(f, "bayraklar", "flags", "Fahnen") }),
        text: X((w) => w("Düz ve karlı bir ovada köpeklerin çektiği bir kızak sabit ivmeyle hızlanıyor ve rota boyunca aralarında {d} m bulunan üç bayrağın (A, B, C) yanından geçiyor. Kızak A'dan B'ye {t1} s'de, B'den C'ye {t2} s'de gidiyor. Kızağın C bayrağının yanından geçerken hızı kaç m/s'dir?",
          "A dog sled speeds up with constant acceleration on a flat snowy plain and passes three flags (A, B, C) that are {d} m apart along the route. It goes from A to B in {t1} s and from B to C in {t2} s. What is the sled's speed, in m/s, as it passes flag C?",
          "Ein Hundeschlitten beschleunigt gleichmäßig auf einer flachen, verschneiten Ebene und passiert drei Fahnen (A, B, C), die längs der Strecke je {d} m auseinanderliegen. Von A nach B braucht er {t1} s, von B nach C {t2} s. Wie groß ist seine Geschwindigkeit in m/s an Fahne C?")),
        steps: X((w) => [
          w("Orta anlardaki hızlar {=d/t1:2} m/s ve {=d/t2:2} m/s, aralarındaki süre {=(t1+t2)/2:1} s → a = {=" + ivme + ":2} m/s².", "Velocities at the middle instants {=d/t1:2} m/s and {=d/t2:2} m/s, time between {=(t1+t2)/2:1} s → a = {=" + ivme + ":2} m/s².", "Geschwindigkeiten zu den mittleren Zeitpunkten {=d/t1:2} m/s und {=d/t2:2} m/s, Zeit dazwischen {=(t1+t2)/2:1} s → a = {=" + ivme + ":2} m/s²."),
          w("C, BC'nin orta anından {=t2/2:1} s sonradır: v_C = {=d/t2:2} + {=" + ivme + ":2}·{=t2/2:1} = {=" + vC + ":1} m/s.", "C is {=t2/2:1} s after the middle instant of BC: v_C = {=d/t2:2} + {=" + ivme + ":2}·{=t2/2:1} = {=" + vC + ":1} m/s.", "C liegt {=t2/2:1} s nach der Mitte von BC: v_C = {=d/t2:2} + {=" + ivme + ":2}·{=t2/2:1} = {=" + vC + ":1} m/s.")]),
      },
      { // k4 yavaşlayan araç: C'den sonra durana kadar ek yol
        vars: { d: { values: [30, 40, 50] }, t1: { values: [2, 3] }, t2: { values: [4, 5] } },
        where: [vC + " > 1", tieYok(vC + " * " + vC + " / (2 * abs(" + ivme + "))", 10)],
        answer: vC + " * " + vC + " / (2 * abs(" + ivme + "))", unit: "m", decimals: 1,
        distractors: ["d", vC + " * " + vC + " / abs(" + ivme + ")", vC + " * t2 / 2", "d * t2 / t1 - d"],
        figure: (v, f) => esitFig(f, { d: f.n(v.d) + " m", t1: "t₁ = " + v.t1 + " s", t2: "t₂ = " + v.t2 + " s", et: FC(f, "araç", "car", "Auto"), not: FC(f, "frenli, düzgün yavaşlıyor", "braking evenly", "bremst gleichmäßig") }),
        text: X((w) => w("Frene basan bir sürücünün otomobili düz bir yolda sabit ivmeyle yavaşlarken yol kenarında aralarında {d} m bulunan üç kilometre direğinden (A, B, C) geçiyor. Otomobil A'dan B'ye {t1} s'de, B'den C'ye {t2} s'de gidiyor. Otomobil aynı ivmeyle yavaşlamayı sürdürürse C direğini geçtikten sonra durana kadar kaç m daha yol alır?",
          "A driver brakes and the car slows down with constant acceleration on a straight road, passing three roadside marker posts (A, B, C) that are {d} m apart. It takes {t1} s from A to B and {t2} s from B to C. If the car keeps slowing at the same rate, how many more metres does it travel after passing post C until it stops?",
          "Ein Fahrer bremst, und das Auto wird auf gerader Straße gleichmäßig langsamer; es passiert drei Leitpfosten (A, B, C) mit je {d} m Abstand. Von A nach B braucht es {t1} s, von B nach C {t2} s. Wie viele Meter fährt es nach Pfosten C noch bis zum Stillstand, wenn es gleich weiter abbremst?")),
        steps: X((w) => [
          w("Orta anlardaki hızlar {=d/t1:2} m/s ve {=d/t2:2} m/s, aralarındaki süre {=(t1+t2)/2:1} s → a = −{=abs(" + ivme + "):3} m/s².", "Velocities at the middle instants {=d/t1:2} m/s and {=d/t2:2} m/s, time between {=(t1+t2)/2:1} s → a = −{=abs(" + ivme + "):3} m/s².", "Geschwindigkeiten zu den mittleren Zeitpunkten {=d/t1:2} m/s und {=d/t2:2} m/s, Zeit dazwischen {=(t1+t2)/2:1} s → a = −{=abs(" + ivme + "):3} m/s²."),
          w("v_C = {=d/t2:2} − {=abs(" + ivme + "):3}·{=t2/2:1} = {=" + vC + ":2} m/s; ek yol = v_C²/(2|a|) = {=" + vC + "*" + vC + "/(2*abs(" + ivme + ")):1} m.", "v_C = {=d/t2:2} − {=abs(" + ivme + "):3}·{=t2/2:1} = {=" + vC + ":2} m/s; extra distance = v_C²/(2|a|) = {=" + vC + "*" + vC + "/(2*abs(" + ivme + ")):1} m.", "v_C = {=d/t2:2} − {=abs(" + ivme + "):3}·{=t2/2:1} = {=" + vC + ":2} m/s; zusätzliche Strecke = v_C²/(2|a|) = {=" + vC + "*" + vC + "/(2*abs(" + ivme + ")):1} m.")]),
      },
      { // k5 hava rayında ağırlıkla çekilen araba, işaret çizgileri: B'deki hız
        vars: { d: { values: [0.6, 0.8, 1] }, t1: { values: [0.5, 0.4] }, t2: { values: [0.3, 0.25] } },
        where: [vA + " > 0.2", "t2 < t1", tieYok("d / t1 + " + ivme + " * t1 / 2", 100)],
        answer: "d / t1 + " + ivme + " * t1 / 2", unit: "m/s",
        distractors: ["(d / t1 + d / t2) / 2", "2 * d / (t1 + t2)", "d / t1", "d / t2"],
        figure: (v, f) => esitFig(f, { isaret: "cizgi", zemin: "ray", d: f.n(v.d) + " m", t1: "t₁ = " + f.n(v.t1) + " s", t2: "t₂ = " + f.n(v.t2) + " s", et: FC(f, "araba", "glider", "Gleiter"), not: FC(f, "yatay hava rayı, işaret çizgileri", "horizontal air track, marker lines", "waagerechte Luftkissenbahn, Markierungen") }),
        text: X((w) => w("Bir fizik deneyinde, yatay bir hava rayındaki araba, makaradan sarkan bir ağırlıkla çekilerek sabit ivmeyle hızlanıyor ve ray üzerinde aralarında {d} m bulunan üç işaret çizgisinden (A, B, C) geçiyor; araba A'dan B'ye {t1} s'de, B'den C'ye {t2} s'de gidiyor. Arabanın B çizgisinden geçerken hızı kaç m/s'dir?",
          "In a physics experiment a glider on a horizontal air track is pulled by a weight hanging over a pulley and speeds up with constant acceleration, passing three marker lines (A, B, C) that are {d} m apart on the track; it goes from A to B in {t1} s and from B to C in {t2} s. What is the glider's speed, in m/s, as it passes line B?",
          "In einem Physikversuch wird ein Gleiter auf einer waagerechten Luftkissenbahn von einem über eine Rolle hängenden Gewicht gezogen und beschleunigt gleichmäßig; er passiert drei Markierungslinien (A, B, C) mit je {d} m Abstand; von A nach B braucht er {t1} s, von B nach C {t2} s. Wie groß ist seine Geschwindigkeit in m/s an Linie B?")),
        steps: X((w) => [
          w("Orta anlardaki hızlar {=d/t1:2} m/s ve {=d/t2:2} m/s, aralarındaki süre {=(t1+t2)/2:3} s → a = {=" + ivme + ":2} m/s².", "Velocities at the middle instants {=d/t1:2} m/s and {=d/t2:2} m/s, time between {=(t1+t2)/2:3} s → a = {=" + ivme + ":2} m/s².", "Geschwindigkeiten zu den mittleren Zeitpunkten {=d/t1:2} m/s und {=d/t2:2} m/s, Zeit dazwischen {=(t1+t2)/2:3} s → a = {=" + ivme + ":2} m/s²."),
          w("B, AB'nin orta anından {=t1/2:2} s sonradır: v_B = {=d/t1:2} + {=" + ivme + ":2}·{=t1/2:2} = {=d/t1+" + ivme + "*t1/2:2} m/s.", "B is {=t1/2:2} s after the middle instant of AB: v_B = {=d/t1:2} + {=" + ivme + ":2}·{=t1/2:2} = {=d/t1+" + ivme + "*t1/2:2} m/s.", "B liegt {=t1/2:2} s nach der Mitte von AB: v_B = {=d/t1:2} + {=" + ivme + ":2}·{=t1/2:2} = {=d/t1+" + ivme + "*t1/2:2} m/s.")]),
      },
    ],
  });

  // ---------- Aile "k11p1-aralik-gecis" (11 | hareket | zor) ----------
  // Aralığın orta anındaki hız vm = L/Δt; o ana kadar geçen süre vm/g; üst kenara varış t_ü = vm/g − Δt/2
  const tU = "(L / dt / g - dt / 2)";
  QB.add({
    id: "fiz11-hareket-aralik-gecis-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
    aile: "k11p1-aralik-gecis",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 balkondan düşen saksı, pencere: bırakıldığı yerin pencere üst kenarına uzaklığı
        vars: { g: 10, L: { values: [1.5, 2, 2.4] }, dt: { values: [0.1, 0.15, 0.2] } },
        where: [tU + " > 0.3", tieYok("g * " + tU + " * " + tU + " / 2", 10)],
        answer: "g * " + tU + " * " + tU + " / 2",
        distractors: ["g * (L / dt / g) * (L / dt / g) / 2", "(L / dt) * (L / dt) / g", "g * " + tU + " * " + tU + " / 2 + L", "L / dt * " + tU],
        figure: (v, f) => aralikFig(f, { h: "h = ?", L: f.n(v.L) + " m", dt: "Δt = " + f.n(v.dt) + " s", ust: FC(f, "saksı, v₀ = 0", "flower pot, v₀ = 0", "Blumentopf, v₀ = 0") }),
        text: X((w) => w("Bir balkonun kenarından durgun hâlden düşen saksı, alt kattaki {L} m yüksekliğindeki bir pencerenin önünden {dt} s'de geçiyor. Saksı, pencerenin üst kenarının kaç m yukarısından düşmüştür? (Hava direnci önemsiz; g = 10 m/s²)",
          "A flower pot falls from rest off the edge of a balcony and passes a window {L} m tall on a lower floor in {dt} s. How many metres above the top edge of the window did it start falling? (Air resistance negligible; g = 10 m/s²)",
          "Ein Blumentopf fällt aus der Ruhe von einer Balkonkante und passiert ein {L} m hohes Fenster in einem unteren Stockwerk in {dt} s. Wie viele Meter über der Oberkante des Fensters begann er zu fallen? (Luftwiderstand vernachlässigbar; g = 10 m/s²)")),
        steps: X((w) => [
          w("Pencere önündeki ortalama hız, geçişin orta anındaki hızdır: {L}/{dt} = {=L/dt:1} m/s; bu hıza bırakıldıktan {=L/dt/g:3} s sonra ulaşılır.", "The average speed past the window is the speed at the middle instant of the passage: {L}/{dt} = {=L/dt:1} m/s, reached {=L/dt/g:3} s after release.", "Die mittlere Geschwindigkeit am Fenster ist die Geschwindigkeit zur Mitte des Vorbeiflugs: {L}/{dt} = {=L/dt:1} m/s, erreicht {=L/dt/g:3} s nach dem Loslassen."),
          w("Üst kenara varış: t = {=L/dt/g:3} − {=dt/2:3} = {=" + tU + ":3} s → h = ½·10·t² = {=g*" + tU + "*" + tU + "/2:1} m.", "Arrival at the top edge: t = {=L/dt/g:3} − {=dt/2:3} = {=" + tU + ":3} s → h = ½·10·t² = {=g*" + tU + "*" + tU + "/2:1} m.", "Ankunft an der Oberkante: t = {=L/dt/g:3} − {=dt/2:3} = {=" + tU + ":3} s → h = ½·10·t² = {=g*" + tU + "*" + tU + "/2:1} m.")]),
      },
      { // k2 çatıdan kopan buz parçası: pencerenin alt kenarındaki hız
        vars: { g: 10, L: { values: [1.6, 1.8, 2.5] }, dt: { values: [0.2, 0.25] } },
        where: [tU + " > 0.3", tieYok("L / dt + g * dt / 2", 10)],
        answer: "L / dt + g * dt / 2", unit: "m/s",
        distractors: ["L / dt", "L / dt - g * dt / 2", "2 * L / dt", "L / dt + g * dt"],
        figure: (v, f) => aralikFig(f, { h: "", L: f.n(v.L) + " m", dt: "Δt = " + f.n(v.dt) + " s", ust: FC(f, "buz parçası, v₀ = 0", "piece of ice, v₀ = 0", "Eisstück, v₀ = 0") }),
        text: X((w) => w("Bir binanın saçağından kopan küçük bir buz parçası durgun hâlden düşüyor ve aşağıdaki {L} m yüksekliğindeki bir pencerenin önünden {dt} s'de geçiyor. Buz parçasının pencerenin alt kenarı hizasındaki hızı kaç m/s'dir? (Hava direnci önemsiz; g = 10 m/s²)",
          "A small piece of ice breaks off the eaves of a building, falls from rest and passes a window {L} m tall below in {dt} s. What is its speed, in m/s, level with the bottom edge of the window? (Air resistance negligible; g = 10 m/s²)",
          "Ein kleines Eisstück bricht von der Dachtraufe eines Gebäudes ab, fällt aus der Ruhe und passiert ein {L} m hohes Fenster darunter in {dt} s. Wie groß ist seine Geschwindigkeit in m/s auf Höhe der Fensterunterkante? (Luftwiderstand vernachlässigbar; g = 10 m/s²)")),
        steps: X((w) => [
          w("Geçişteki ortalama hız = orta andaki hız = {L}/{dt} = {=L/dt:1} m/s.", "Average speed during the passage = speed at the middle instant = {L}/{dt} = {=L/dt:1} m/s.", "Mittlere Geschwindigkeit beim Vorbeiflug = Geschwindigkeit zur Mitte = {L}/{dt} = {=L/dt:1} m/s."),
          w("Alt kenar orta andan {=dt/2:3} s sonradır: v = {=L/dt:1} + 10·{=dt/2:3} = {=L/dt+g*dt/2:1} m/s.", "The bottom edge is {=dt/2:3} s after the middle instant: v = {=L/dt:1} + 10·{=dt/2:3} = {=L/dt+g*dt/2:1} m/s.", "Die Unterkante wird {=dt/2:3} s nach der Mitte erreicht: v = {=L/dt:1} + 10·{=dt/2:3} = {=L/dt+g*dt/2:1} m/s.")]),
      },
      { // k3 iskeleden düşen eldiven, kaplama paneli: alt kenara varış süresi
        vars: { g: 10, L: { values: [2.4, 3, 3.6] }, dt: { values: [0.2, 0.3] } },
        where: [tU + " > 0.3", tieYok("L / dt / g + dt / 2", 100)],
        answer: "L / dt / g + dt / 2", unit: "s", decimals: 2,
        distractors: ["L / dt / g", "L / dt / g - dt / 2", "L / dt / g + dt", "sqrt(2 * L / g)"],
        figure: (v, f) => aralikFig(f, { panel: true, h: "", L: f.n(v.L) + " m", dt: "Δt = " + f.n(v.dt) + " s", ust: FC(f, "eldiven, v₀ = 0", "glove, v₀ = 0", "Handschuh, v₀ = 0") }),
        text: X((w) => w("Bir inşaat iskelesinden durgun hâlden düşen bir iş eldiveni, binanın cephesindeki {L} m yüksekliğindeki bir kaplama panelinin önünden {dt} s'de geçiyor. Eldiven düşmeye başladıktan kaç s sonra panelin alt kenarı hizasına ulaşır? (Hava direnci önemsiz; g = 10 m/s²)",
          "A work glove falls from rest off a building scaffold and passes a cladding panel {L} m tall on the façade in {dt} s. How many seconds after it starts falling does it reach the level of the panel's bottom edge? (Air resistance negligible; g = 10 m/s²)",
          "Ein Arbeitshandschuh fällt aus der Ruhe von einem Baugerüst und passiert eine {L} m hohe Verkleidungsplatte an der Fassade in {dt} s. Wie viele Sekunden nach Fallbeginn erreicht er die Höhe der Plattenunterkante? (Luftwiderstand vernachlässigbar; g = 10 m/s²)")),
        steps: X((w) => [
          w("Panel önündeki ortalama hız {L}/{dt} = {=L/dt:1} m/s, geçişin orta anındaki hızdır; bu ana kadar geçen süre {=L/dt:1}/10 = {=L/dt/g:2} s.", "The average speed past the panel, {L}/{dt} = {=L/dt:1} m/s, is the speed at the middle instant; time up to then {=L/dt:1}/10 = {=L/dt/g:2} s.", "Die mittlere Geschwindigkeit an der Platte, {L}/{dt} = {=L/dt:1} m/s, ist die Geschwindigkeit zur Mitte; Zeit bis dahin {=L/dt:1}/10 = {=L/dt/g:2} s."),
          w("Alt kenar bundan {=dt/2:2} s sonradır: t = {=L/dt/g:2} + {=dt/2:2} = {=L/dt/g+dt/2:2} s.", "The bottom edge is {=dt/2:2} s later: t = {=L/dt/g:2} + {=dt/2:2} = {=L/dt/g+dt/2:2} s.", "Die Unterkante folgt {=dt/2:2} s später: t = {=L/dt/g:2} + {=dt/2:2} = {=L/dt/g+dt/2:2} s.")]),
      },
      { // k4 Ay'da düşen sonda, araç kapısının önünden: bırakma yüksekliği
        vars: { g: 1.6, L: { values: [0.8, 1.2] }, dt: { values: [0.25, 0.4, 0.5] } },
        where: [tU + " > 0.3", tieYok("g * " + tU + " * " + tU + " / 2", 10)],
        answer: "g * " + tU + " * " + tU + " / 2",
        distractors: ["(L / dt) * (L / dt) / (2 * g)", "(L / dt) * (L / dt) / g", "g * " + tU + " * " + tU + " / 2 + L", "g * (L / dt / g) * (L / dt / g) / 2"],
        figure: (v, f) => aralikFig(f, { panel: true, h: "h = ?", L: f.n(v.L) + " m", dt: "Δt = " + f.n(v.dt) + " s", ust: FC(f, "Ay: g = 1,6 m/s²", "Moon: g = 1.6 m/s²", "Mond: g = 1,6 m/s²") }),
        text: X((w) => w("Ay yüzeyindeki bir keşif aracının üst platformundan durgun hâlden bırakılan bir numune kabı, aracın yan yüzündeki {L} m yüksekliğindeki bir kapağın önünden {dt} s'de geçiyor. Kap, kapağın üst kenarının kaç m yukarısından bırakılmıştır? (Ay'da g = 1,6 m/s²; atmosfer yok)",
          "On the Moon a sample container is released from rest from the top platform of a rover and passes a hatch {L} m tall on the rover's side in {dt} s. How many metres above the top edge of the hatch was it released? (On the Moon g = 1.6 m/s²; no atmosphere)",
          "Auf dem Mond wird ein Probenbehälter aus der Ruhe von der oberen Plattform eines Rovers losgelassen und passiert eine {L} m hohe Klappe an dessen Seite in {dt} s. Wie viele Meter über der Oberkante der Klappe wurde er losgelassen? (Auf dem Mond g = 1,6 m/s²; keine Atmosphäre)")),
        steps: X((w) => [
          w("Kapak önündeki ortalama hız {L}/{dt} = {=L/dt:2} m/s = orta andaki hız; bu ana kadar {=L/dt:2}/1,6 = {=L/dt/g:3} s geçer.", "Average speed past the hatch {L}/{dt} = {=L/dt:2} m/s = speed at the middle instant; that takes {=L/dt:2}/1.6 = {=L/dt/g:3} s.", "Mittlere Geschwindigkeit an der Klappe {L}/{dt} = {=L/dt:2} m/s = Geschwindigkeit zur Mitte; das dauert {=L/dt:2}/1,6 = {=L/dt/g:3} s."),
          w("Üst kenara varış t = {=L/dt/g:3} − {=dt/2:3} = {=" + tU + ":3} s → h = ½·1,6·t² = {=g*" + tU + "*" + tU + "/2:1} m.", "Arrival at the top edge t = {=L/dt/g:3} − {=dt/2:3} = {=" + tU + ":3} s → h = ½·1.6·t² = {=g*" + tU + "*" + tU + "/2:1} m.", "Ankunft an der Oberkante t = {=L/dt/g:3} − {=dt/2:3} = {=" + tU + ":3} s → h = ½·1,6·t² = {=g*" + tU + "*" + tU + "/2:1} m.")]),
      },
      { // k5 ters: bilinen yükseklikten bırakılan anahtar, kapı aralığını geçme süresi
        vars: { g: 10, h: { values: [1.25, 1.8, 3.2, 5] }, L: { values: [1.8, 2, 2.2] } },
        where: [tieYok("sqrt(2 * (h + L) / g) - sqrt(2 * h / g)", 100)],
        answer: "sqrt(2 * (h + L) / g) - sqrt(2 * h / g)", unit: "s", decimals: 2,
        distractors: ["sqrt(2 * L / g)", "sqrt(2 * (h + L) / g)", "L / sqrt(2 * g * h)", "sqrt(2 * (h + L) / g) - sqrt(h / g)"],
        figure: (v, f) => aralikFig(f, { h: f.n(v.h) + " m", L: f.n(v.L) + " m", dt: "Δt = ?", ust: FC(f, "anahtar, v₀ = 0", "keys, v₀ = 0", "Schlüssel, v₀ = 0") }),
        text: X((w) => w("Bir apartmanın üst katındaki pencereden durgun hâlden düşürülen anahtarlık, düştüğü noktanın {h} m altında üst kenarı bulunan, {L} m yüksekliğindeki bir pencerenin önünden geçiyor. Anahtarlık bu pencerenin önünden kaç s'de geçer? (Hava direnci önemsiz; g = 10 m/s²)",
          "A key ring is dropped from rest from an upper-floor window of an apartment block and falls past another window {L} m tall whose top edge is {h} m below the release point. How many seconds does it take to pass that window? (Air resistance negligible; g = 10 m/s²)",
          "Ein Schlüsselbund wird aus der Ruhe aus einem oberen Fenster eines Wohnhauses fallen gelassen und fällt an einem {L} m hohen Fenster vorbei, dessen Oberkante {h} m unter der Abwurfstelle liegt. Wie viele Sekunden braucht er, um an diesem Fenster vorbeizufallen? (Luftwiderstand vernachlässigbar; g = 10 m/s²)")),
        steps: X((w) => [
          w("Üst kenara varış: {h} = ½·10·t₁² → t₁ = {=sqrt(2*h/g):3} s; alt kenara varış: {=h+L} = ½·10·t₂² → t₂ = {=sqrt(2*(h+L)/g):3} s.", "Arrival at the top edge: {h} = ½·10·t₁² → t₁ = {=sqrt(2*h/g):3} s; at the bottom edge: {=h+L} = ½·10·t₂² → t₂ = {=sqrt(2*(h+L)/g):3} s.", "Ankunft an der Oberkante: {h} = ½·10·t₁² → t₁ = {=sqrt(2*h/g):3} s; an der Unterkante: {=h+L} = ½·10·t₂² → t₂ = {=sqrt(2*(h+L)/g):3} s."),
          w("Δt = t₂ − t₁ = {=sqrt(2*(h+L)/g)-sqrt(2*h/g):2} s.", "Δt = t₂ − t₁ = {=sqrt(2*(h+L)/g)-sqrt(2*h/g):2} s.", "Δt = t₂ − t₁ = {=sqrt(2*(h+L)/g)-sqrt(2*h/g):2} s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
