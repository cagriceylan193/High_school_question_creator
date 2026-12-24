// FİZİK · hareket (11. sınıf) — aile 8: hız–zaman grafiği, durgun kalkışlı ivmeli hareket ve yetişme (tools/iskelet.js ile açıldı, 2026-12-06).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile8.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;

  const { X, FC, L3 } = QB.ORTAK;

  // v–t grafiği sahnesi: sağda nesne simgesi. o: {pts, xmax, ymin, ymax, xt, yt, fx, fy, ikon, ad, ek (X,Y → ek şekil parçası)}
  const vtFig = (f, o) => {
    const s = f.svg(340, 172), g = { x: 52, y: 26, w: 180, h: 112 }, ymin = o.ymin || 0;
    s.add(f.graph({ ...g, xmax: o.xmax, ymin, ymax: o.ymax, xticks: o.xt || [], yticks: o.yt || [], fx: o.fx || ((x) => f.n(x)), fy: o.fy || ((y) => f.n(y)), xLabel: "t (s)", yLabel: "v (m/s)", pts: o.pts }));
    if (o.ek) s.add(o.ek((t) => g.x + (t / o.xmax) * g.w, (v) => g.y + g.h - ((v - ymin) / (o.ymax - ymin)) * g.h));
    if (o.ikon) { // t ekseni etiketi simgeye yaklaşırsa simgeyi alta al
      const y0 = g.y + g.h - ((0 - ymin) / (o.ymax - ymin)) * g.h, iy = Math.abs(y0 - 52) < 24 ? 112 : 40;
      s.add(f.simgeBuyuk(o.ikon, 304, iy, 1.0), f.text(304, iy + 26, o.ad, { cls: "mut", size: 10 }));
    }
    return s;
  };
  const EN = (f, tr, en, de) => FC(f, tr, en, de);
  // önde-arka araç sahnesi (f.bagil): alt şerit K (durgun kalkan, arkada), üst şerit L (sabit hızlı, d ile orantılı ilerde)
  const onde = (f, o) => {
    const lx = 20 + Math.round(40 + Math.min(o.d, 300) / 300 * 150);
    return f.svg(340, 190).add(f.bagil({ x1: 10, x2: 330, y0: 70, araclar: [{ x: lx, serit: 0, et: "", v: o.eL + " · " + o.v, yon: 1, tur: o.tL }, { x: 20, serit: 1, et: o.eK, v: o.a, yon: 1, tur: o.tK }], olcu: [{ xa: 43, xb: lx + 23, serit: 1, et: o.dEt }] }));
  };

  // ---------- Aile "hareket-vt-grafik" (11 | hareket, kolay): v–t grafiğinin eğimi = ivme ----------
  {
    QB.add({
      id: "fiz11-hareket-vt-egim", subject: "fizik", topic: "hareket", grade: 11, level: 1,
      aile: "hareket-vt-grafik",
      unit: "m/s²",
      scenarios: [
        { // k1 hızlanan otomobil
          vars: { v1: { values: [6, 8, 10] }, v2: { values: [18, 22, 26, 30] }, T: { values: [4, 6, 8] } },
          where: ["(v2 - v1) * 2 % T == 0", "(v2 - v1) / T <= 4"],
          answer: "(v2 - v1) / T", decimals: 1, unit: "m/s²",
          distractors: ["(v1 + v2) / T", "v2 - v1", "(v2 - v1) * T", "v2 / T", "(v2 - v1) / (2 * T)"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v1], [v.T, v.v2]], xmax: v.T * 1.25, ymax: v.v2 * 1.25, xt: [v.T], yt: [v.v1, v.v2], ikon: "car", ad: EN(f, "otomobil", "car", "Auto") }),
          text: X((w) => w("Düz bir yolda hareket eden otomobilin hız–zaman grafiği şekildeki gibidir. Otomobilin ivmesi kaç m/s²'dir?",
            "The velocity–time graph of a car moving on a straight road is shown. What is the acceleration of the car, in m/s²?",
            "Das Geschwindigkeit-Zeit-Diagramm eines Autos auf gerader Strecke ist abgebildet. Wie groß ist die Beschleunigung des Autos in m/s²?")),
          steps: X((w) => [
            w("v–t grafiğinde eğim ivmeyi verir: a = Δv / Δt.", "On a v–t graph the slope gives the acceleration: a = Δv / Δt.", "Im v-t-Diagramm ergibt die Steigung die Beschleunigung: a = Δv / Δt."),
            w("a = ({v2} − {v1}) / {T} = {=(v2-v1)/T:1} m/s².", "a = ({v2} − {v1}) / {T} = {=(v2-v1)/T:1} m/s².", "a = ({v2} − {v1}) / {T} = {=(v2-v1)/T:1} m/s²."),
          ]),
        },
        { // k2 frenleyen tren: ivmenin büyüklüğü
          vars: { v1: { values: [20, 24, 30] }, v2: { values: [4, 6, 8, 10] }, T: { values: [10, 12, 16, 20] } },
          where: ["(v1 - v2) * 2 % T == 0", "(v1 - v2) / T <= 1.5"],
          answer: "(v1 - v2) / T", decimals: 1, unit: "m/s²",
          distractors: ["(v1 + v2) / T", "v1 - v2", "(v1 - v2) * T", "v1 / T", "v1 / T"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v1], [v.T, v.v2]], xmax: v.T * 1.25, ymax: v.v1 * 1.25, xt: [v.T], yt: [v.v2, v.v1], ikon: "train", ad: EN(f, "tren", "train", "Zug") }),
          text: X((w) => w("Frene basan bir trenin hız–zaman grafiği şekildeki gibidir. Trenin ivmesinin büyüklüğü kaç m/s²'dir?",
            "The velocity–time graph of a braking train is shown. What is the magnitude of the train's acceleration, in m/s²?",
            "Das Geschwindigkeit-Zeit-Diagramm eines bremsenden Zuges ist abgebildet. Wie groß ist der Betrag der Beschleunigung des Zuges in m/s²?")),
          steps: X((w) => [
            w("Eğim ivmedir; grafik aşağı doğru olduğundan ivme hareket yönüne zıttır, büyüklüğü |Δv| / Δt.", "The slope is the acceleration; the graph falls, so the acceleration opposes the motion, with magnitude |Δv| / Δt.", "Die Steigung ist die Beschleunigung; der Graph fällt, die Beschleunigung ist also der Bewegung entgegengerichtet, mit dem Betrag |Δv| / Δt."),
            w("|a| = ({v1} − {v2}) / {T} = {=(v1-v2)/T:1} m/s².", "|a| = ({v1} − {v2}) / {T} = {=(v1-v2)/T:1} m/s².", "|a| = ({v1} − {v2}) / {T} = {=(v1-v2)/T:1} m/s²."),
          ]),
        },
        { // k3 aynı eksende durgun halden kalkan iki bisikletçi: ivme farkı
          vars: { vA: { values: [4, 6, 8] }, vB: { values: [10, 12, 14, 16] }, T: { values: [2, 4, 5] } },
          where: ["(vB - vA) * 2 % T == 0", "(vB - vA) / T <= 4"],
          answer: "(vB - vA) / T", decimals: 1, unit: "m/s²",
          distractors: ["(vA + vB) / T", "vB - vA", "(vB - vA) * T", "vB / T", "vA / T"],
          figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T, v.vB]], xmax: v.T * 1.35, ymax: v.vB * 1.25, xt: [v.T], yt: [v.vA, v.vB], ikon: "bike", ad: EN(f, "bisikletçiler", "cyclists", "Radfahrer"),
            ek: (X, Y) => f.polyline([[X(0), Y(0)], [X(v.T), Y(v.vA)]], "plot") + f.text(X(v.T) + 8, Y(v.vA), "A", { cls: "b", a: "start", halo: true }) + f.text(X(v.T) + 8, Y(v.vB), "B", { cls: "b", a: "start", halo: true }) }),
          text: X((w) => w("Aynı noktadan durgun halden harekete geçen A ve B bisikletçilerinin hız–zaman grafikleri aynı eksen takımında şekildeki gibidir. B'nin ivmesi, A'nın ivmesinden kaç m/s² fazladır?",
            "The velocity–time graphs of cyclists A and B, who both start from rest at the same point, are drawn on the same axes as shown. By how much, in m/s², is B's acceleration greater than A's?",
            "Die Geschwindigkeit-Zeit-Diagramme der Radfahrer A und B, die am selben Punkt aus der Ruhe starten, sind in denselben Achsen abgebildet. Um wie viel m/s² ist die Beschleunigung von B größer als die von A?")),
          steps: X((w) => [
            w("Her doğrunun eğimi o bisikletçinin ivmesidir; ikisi de orijinden başlar.", "The slope of each line is that cyclist's acceleration; both start at the origin.", "Die Steigung jeder Geraden ist die Beschleunigung des jeweiligen Radfahrers; beide beginnen im Ursprung."),
            w("a_A = {vA} / {T} = {=vA/T:2} m/s², a_B = {vB} / {T} = {=vB/T:2} m/s².", "a_A = {vA} / {T} = {=vA/T:2} m/s², a_B = {vB} / {T} = {=vB/T:2} m/s².", "a_A = {vA} / {T} = {=vA/T:2} m/s², a_B = {vB} / {T} = {=vB/T:2} m/s²."),
            w("Fark: a_B − a_A = {=vB/T:2} − {=vA/T:2} = {=(vB-vA)/T:1} m/s².", "Difference: a_B − a_A = {=vB/T:2} − {=vA/T:2} = {=(vB-vA)/T:1} m/s².", "Differenz: a_B − a_A = {=vB/T:2} − {=vA/T:2} = {=(vB-vA)/T:1} m/s²."),
          ]),
        },
        { // k4 ilk hızı olan kaykaycı: eğim yalnız grafikte işaretli iki iç noktadan okunur
          vars: { v0: { values: [1, 2, 3] }, a: { values: [1, 2, 3] }, t1: { values: [2, 3, 4] }, t2: { values: [6, 8, 10] }, va: "v0 + a * t1", vb: "v0 + a * t2", ymx: "v0 + a * (t2 + 2)" },
          answer: "(vb - va) / (t2 - t1)", decimals: 1, unit: "m/s²",
          distractors: ["vb / t2", "va / t1", "(vb - va) / t2", "(vb - va) / t1", "vb - va"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v0], [v.t2 + 2, v.ymx]], xmax: (v.t2 + 2) * 1.2, ymax: v.ymx * 1.15, xt: [v.t1, v.t2], yt: [v.va, v.vb], ikon: "skate", ad: EN(f, "kaykaycı", "skater", "Skater"),
            ek: (X, Y) => f.dot(X(v.t1), Y(v.va)) + f.dot(X(v.t2), Y(v.vb)) }),
          text: X((w) => w("Bir kaykaycının hız–zaman grafiği şekildeki gibidir; grafikte yalnızca işaretli iki noktadaki hız değerleri okunabilmektedir. Kaykaycının ivmesi kaç m/s²'dir?",
            "The velocity–time graph of a skateboarder is shown; only the velocity values at the two marked points can be read. What is the skateboarder's acceleration, in m/s²?",
            "Das Geschwindigkeit-Zeit-Diagramm eines Skaters ist abgebildet; nur die Geschwindigkeitswerte an den zwei markierten Punkten sind ablesbar. Wie groß ist die Beschleunigung des Skaters in m/s²?")),
          steps: X((w) => [
            w("Doğrunun başlangıç hızı bilinmiyor; eğim, işaretli iki noktadan hesaplanır: a = Δv / Δt.", "The initial velocity is unknown; the slope is found from the two marked points: a = Δv / Δt.", "Die Anfangsgeschwindigkeit ist unbekannt; die Steigung folgt aus den zwei markierten Punkten: a = Δv / Δt."),
            w("a = ({vb} − {va}) / ({t2} − {t1}) = {=(vb-va)/(t2-t1):1} m/s².", "a = ({vb} − {va}) / ({t2} − {t1}) = {=(vb-va)/(t2-t1):1} m/s².", "a = ({vb} − {va}) / ({t2} − {t1}) = {=(vb-va)/(t2-t1):1} m/s²."),
          ]),
        },
        { // k5 önce sabit hızla koşan, sonra hızlanan koşucu: yalnız ikinci bölümün eğimi
          vars: { v1: { values: [4, 5, 6] }, v2: { values: [8, 9, 10] }, T0: { values: [3, 4, 5] }, T: { values: [2, 3, 4] } },
          where: ["(v2 - v1) * 2 % T == 0", "(v2 - v1) / T <= 3"],
          answer: "(v2 - v1) / T", decimals: 1, unit: "m/s²",
          distractors: ["(v2 - v1) / (T0 + T)", "v2 / (T0 + T)", "(v1 + v2) / T", "0", "(v2 - v1) * T"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v1], [v.T0, v.v1], [v.T0 + v.T, v.v2]], xmax: (v.T0 + v.T) * 1.25, ymax: v.v2 * 1.25, xt: [v.T0, v.T0 + v.T], yt: [v.v1, v.v2], ikon: "person", ad: EN(f, "koşucu", "runner", "Läufer") }),
          text: X((w) => w("Bir koşucu önce sabit hızla koşuyor, sonra finişe doğru hızlanıyor; hız–zaman grafiği şekildeki gibidir. Koşucunun hızlandığı bölümdeki ivmesi kaç m/s²'dir?",
            "A runner first runs at constant speed and then speeds up towards the finish; the velocity–time graph is shown. What is the runner's acceleration during the speeding-up part, in m/s²?",
            "Ein Läufer läuft zuerst mit konstanter Geschwindigkeit und beschleunigt dann auf das Ziel zu; das Geschwindigkeit-Zeit-Diagramm ist abgebildet. Wie groß ist die Beschleunigung im Abschnitt des Beschleunigens in m/s²?")),
          steps: X((w) => [
            w("Yatay bölümde ivme sıfırdır; hızlanma yalnız eğimli bölümdedir ve bu bölümün süresi {T} s'dir.", "On the flat part the acceleration is zero; the speeding up is only on the sloping part, which lasts {T} s.", "Im waagerechten Abschnitt ist die Beschleunigung null; das Beschleunigen findet nur im geneigten Abschnitt statt, der {T} s dauert."),
            w("a = ({v2} − {v1}) / {T} = {=(v2-v1)/T:1} m/s².", "a = ({v2} − {v1}) / {T} = {=(v2-v1)/T:1} m/s².", "a = ({v2} − {v1}) / {T} = {=(v2-v1)/T:1} m/s²."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "hareket-vt-grafik" (11 | hareket, orta): ters soru — v–t grafiğinde alan (yer değiştirme) verilir, eksik nicelik sorulur ----------
  {
    QB.add({
      id: "fiz11-hareket-vt-alan", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "hareket-vt-grafik",
      unit: "s",
      scenarios: [
        { // k1 tren: hızlanma süresi bilinmiyor (yer değiştirme = yamuk alanı)
          vars: { v1: { values: [4, 6, 8] }, v2: { values: [12, 14, 16, 20] }, T: { values: [8, 10, 12, 15] }, x: "(v1 + v2) * T / 2" },
          answer: "T", decimals: 0, unit: "s",
          distractors: ["x / (v1 + v2)", "2 * x / (v2 - v1)", "x / v2", "2 * x / v1"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v1], [v.T, v.v2]], xmax: v.T * 1.3, ymax: v.v2 * 1.25, xt: [v.T], yt: [v.v1, v.v2], fx: () => "?", ikon: "train", ad: EN(f, "tren", "train", "Zug") }),
          text: X((w) => w("Düz rayda {v1} m/s hızla giden bir tren sabit ivmeyle hızlanıyor ve hızı {v2} m/s olana kadar {x} m yol alıyor (grafik). Bu hızlanma kaç saniye sürmüştür?",
            "A train moving at {v1} m/s on a straight track accelerates uniformly and covers {x} m while its speed rises to {v2} m/s (graph). How many seconds does this speeding up take?",
            "Ein Zug fährt mit {v1} m/s auf gerader Strecke, beschleunigt gleichmäßig und legt {x} m zurück, bis seine Geschwindigkeit {v2} m/s beträgt (Diagramm). Wie viele Sekunden dauert dieses Beschleunigen?")),
          steps: X((w) => [
            w("Yer değiştirme grafiğin altındaki yamuk alanıdır: x = (v₁ + v₂)·t / 2.", "The displacement is the trapezoid area under the graph: x = (v₁ + v₂)·t / 2.", "Die Verschiebung ist die Trapezfläche unter dem Graphen: x = (v₁ + v₂)·t / 2."),
            w("t = 2x / (v₁ + v₂) = 2 · {x} / ({v1} + {v2}) = {=2*x/(v1+v2):0} s.", "t = 2x / (v₁ + v₂) = 2 · {x} / ({v1} + {v2}) = {=2*x/(v1+v2):0} s.", "t = 2x / (v₁ + v₂) = 2 · {x} / ({v1} + {v2}) = {=2*x/(v1+v2):0} s."),
          ]),
        },
        { // k2 motosiklet: son hız bilinmiyor
          vars: { v1: { values: [2, 4, 6] }, v2: { values: [10, 12, 14, 16, 18] }, T: { values: [4, 5, 8, 10] }, x: "(v1 + v2) * T / 2" },
          answer: "v2", decimals: 0, unit: "m/s",
          distractors: ["x / T", "2 * x / T + v1", "x / T - v1", "x / (2 * T)"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v1], [v.T, v.v2]], xmax: v.T * 1.25, ymax: v.v2 * 1.25, xt: [v.T], yt: [v.v1, v.v2], fy: (y) => (y === v.v2 ? "?" : f.n(y)), ikon: "car", ad: EN(f, "motosikletli", "motorcyclist", "Motorradfahrer") }),
          text: X((w) => w("{v1} m/s hızla giden bir motosikletli, sabit ivmeyle hızlanarak {T} s içinde {x} m yol alıyor. Hızlanmanın sonunda motosikletlinin hızı kaç m/s olur?",
            "A motorcyclist travelling at {v1} m/s accelerates uniformly and covers {x} m in {T} s. What is the speed at the end of the acceleration, in m/s?",
            "Ein Motorradfahrer mit {v1} m/s beschleunigt gleichmäßig und legt in {T} s eine Strecke von {x} m zurück. Wie groß ist die Geschwindigkeit am Ende des Beschleunigens in m/s?")),
          steps: X((w) => [
            w("x = (v₁ + v₂)·t / 2 → ortalama hız x / t = (v₁ + v₂) / 2.", "x = (v₁ + v₂)·t / 2 → the average speed is x / t = (v₁ + v₂) / 2.", "x = (v₁ + v₂)·t / 2 → die mittlere Geschwindigkeit ist x / t = (v₁ + v₂) / 2."),
            w("v₂ = 2x / t − v₁ = 2 · {x} / {T} − {v1} = {=2*x/T-v1:0} m/s.", "v₂ = 2x / t − v₁ = 2 · {x} / {T} − {v1} = {=2*x/T-v1:0} m/s.", "v₂ = 2x / t − v₁ = 2 · {x} / {T} − {v1} = {=2*x/T-v1:0} m/s."),
          ]),
        },
        { // k3 bisikletçi: duruştan, yol ve son hız verilmiş, ivme sorulur
          vars: { v: { values: [4, 6, 8, 10] }, a: { values: [0.5, 1, 2] }, x: "v * v / (2 * a)" },
          where: ["x == round(x)"],
          answer: "a", decimals: 1, unit: "m/s²",
          distractors: ["v / x", "v * v / x", "v * v / (4 * x)", "2 * x / v"],
          figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.v / v.a, v.v]], xmax: (v.v / v.a) * 1.3, ymax: v.v * 1.25, xt: [v.v / v.a], yt: [v.v], fx: () => "?", ikon: "bike", ad: EN(f, "bisikletçi", "cyclist", "Radfahrer") }),
          text: X((w) => w("Durgun halden harekete geçen bir bisikletçi, sabit ivmeyle hızlanarak {x} m yol aldığında hızı {v} m/s oluyor (grafik). Bisikletçinin ivmesi kaç m/s²'dir?",
            "A cyclist starts from rest and accelerates uniformly; after covering {x} m the speed is {v} m/s (graph). What is the cyclist's acceleration, in m/s²?",
            "Eine Radfahrerin fährt aus der Ruhe gleichmäßig beschleunigt an; nach {x} m beträgt ihre Geschwindigkeit {v} m/s (Diagramm). Wie groß ist ihre Beschleunigung in m/s²?")),
          steps: X((w) => [
            w("Alan x = v·t / 2 olduğundan t = 2x / v = 2 · {x} / {v} = {=2*x/v} s.", "The area is x = v·t / 2, so t = 2x / v = 2 · {x} / {v} = {=2*x/v} s.", "Die Fläche ist x = v·t / 2, also t = 2x / v = 2 · {x} / {v} = {=2*x/v} s."),
            w("a = v / t = {v} / {=2*x/v} = {=v*v/(2*x):1} m/s².", "a = v / t = {v} / {=2*x/v} = {=v*v/(2*x):1} m/s².", "a = v / t = {v} / {=2*x/v} = {=v*v/(2*x):1} m/s²."),
          ]),
        },
        { // k4 koşucu: ivmelenme + sabit hız; sabit hızlı bölümün süresi sorulur
          vars: { V: { values: [6, 8, 10] }, T1: { values: [3, 4, 5] }, T0: { values: [3, 4, 5, 6, 8] }, x: "V * T1 / 2 + V * T0" },
          where: ["x == round(x)"],
          answer: "T0", decimals: 0, unit: "s",
          distractors: ["x / V", "x / V - T1", "(x - V * T1) / V", "2 * x / V - T1"],
          figure: (v, f) => vtFig(f, { pts: [[0, 0], [v.T1, v.V], [v.T1 + v.T0, v.V]], xmax: (v.T1 + v.T0) * 1.2, ymax: v.V * 1.25, xt: [v.T1], yt: [v.V], ikon: "person", ad: EN(f, "koşucu", "runner", "Läufer"),
            ek: (X2, Y2) => f.text(X2(v.T1 + v.T0 / 2), Y2(v.V) - 8, "T = ?", { cls: "mut", halo: true }) }),
          text: X((w) => w("Duruştan harekete geçen bir koşucu, {T1} s boyunca düzgün hızlanarak {V} m/s hıza ulaşıyor, sonra bu hızla sabit koşuyor (grafik). Koşucu başlangıçtan itibaren toplam {x} m yol aldığında sabit hızla koştuğu süre kaç saniyedir?",
            "A runner starts from rest, accelerates uniformly for {T1} s to {V} m/s and then runs at this constant speed (graph). If the runner has covered {x} m in total, for how many seconds did the runner run at constant speed?",
            "Ein Läufer startet aus der Ruhe, beschleunigt {T1} s lang gleichmäßig auf {V} m/s und läuft dann mit dieser konstanten Geschwindigkeit (Diagramm). Insgesamt hat er {x} m zurückgelegt. Wie viele Sekunden lief er mit konstanter Geschwindigkeit?")),
          steps: X((w) => [
            w("Hızlanma bölümünün alanı (üçgen): x₁ = V·T₁ / 2 = {V} · {T1} / 2 = {=V*T1/2:0} m.", "Area of the speeding-up part (triangle): x₁ = V·T₁ / 2 = {V} · {T1} / 2 = {=V*T1/2:0} m.", "Fläche des Beschleunigungsabschnitts (Dreieck): x₁ = V·T₁ / 2 = {V} · {T1} / 2 = {=V*T1/2:0} m."),
            w("Sabit hızlı bölüm (dikdörtgen): x₂ = {x} − {=V*T1/2:0} = {=V*T0:0} m.", "Constant-speed part (rectangle): x₂ = {x} − {=V*T1/2:0} = {=V*T0:0} m.", "Konstanter Abschnitt (Rechteck): x₂ = {x} − {=V*T1/2:0} = {=V*T0:0} m."),
            w("T = x₂ / V = {=V*T0:0} / {V} = {T0} s.", "T = x₂ / V = {=V*T0:0} / {V} = {T0} s.", "T = x₂ / V = {=V*T0:0} / {V} = {T0} s."),
          ]),
        },
        { // k5 limana yaklaşan tekne: frenleme süresi sorulur (alan = durma yolu)
          vars: { v1: { values: [6, 8, 10] }, T: { values: [4, 5, 6, 8, 10] }, x: "v1 * T / 2" },
          where: ["x == round(x)"],
          answer: "T", decimals: 0, unit: "s",
          distractors: ["x / v1", "2 * x / v1 + v1", "x * v1", "x / (2 * v1)"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v1], [v.T, 0]], xmax: v.T * 1.25, ymax: v.v1 * 1.25, xt: [v.T], yt: [v.v1], fx: () => "?", ikon: "boat", ad: EN(f, "tekne", "boat", "Boot") }),
          text: X((w) => w("Limana yaklaşan bir tekne, motoru kapatıldıktan sonra {v1} m/s hızla sabit ivmeyle yavaşlayarak {x} m yol alıp duruyor (grafik). Tekne motor kapatıldıktan kaç saniye sonra durmuştur?",
            "A boat approaching a harbour has its engine switched off at {v1} m/s, slows down uniformly and stops after covering {x} m (graph). How many seconds after the engine is switched off does the boat stop?",
            "Ein Boot nähert sich einem Hafen; nach dem Abstellen des Motors bei {v1} m/s wird es gleichmäßig langsamer und kommt nach {x} m zum Stehen (Diagramm). Wie viele Sekunden nach dem Abstellen des Motors steht das Boot?")),
          steps: X((w) => [
            w("Alan üçgendir: x = v₁·t / 2 (son hız 0).", "The area is a triangle: x = v₁·t / 2 (final speed 0).", "Die Fläche ist ein Dreieck: x = v₁·t / 2 (Endgeschwindigkeit 0)."),
            w("t = 2x / v₁ = 2 · {x} / {v1} = {T} s.", "t = 2x / v₁ = 2 · {x} / {v1} = {T} s.", "t = 2x / v₁ = 2 · {x} / {v1} = {T} s."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "hareket-vt-grafik" (11 | hareket, zor): üç evreli v–t grafiği (hızlanma, sabit hız, yavaşlama) — iki/üç adım ----------
  {
    const grf = (v) => [[0, 0], [v.T1, v.V], [v.T1 + v.T2, v.V], [v.T1 + v.T2 + v.T3, 0]];
    const toplam = (v) => v.T1 + v.T2 + v.T3;
    QB.add({
      id: "fiz11-hareket-vt-uc-evre", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "hareket-vt-grafik",
      unit: "m",
      scenarios: [
        { // k1 metro: iki istasyon arası toplam yol
          vars: { V: { values: [10, 12, 15, 20] }, T1: { values: [8, 10, 12, 15] }, T2: { values: [20, 30, 40] }, T3: { values: [6, 8, 10] }, x: "V * (T1 + 2 * T2 + T3) / 2" },
          where: ["x == round(x)", "V / T1 <= 1.6", "V / T3 <= 2"],
          answer: "x", decimals: 0, unit: "m",
          distractors: ["V * (T1 + T2 + T3)", "V * (T1 + T2 + T3) / 2", "V * T2", "V * (T1 + 2 * T2 + T3)"],
          figure: (v, f) => vtFig(f, { pts: grf(v), xmax: toplam(v) * 1.15, ymax: v.V * 1.25, xt: [v.T1, v.T1 + v.T2, toplam(v)], yt: [v.V], ikon: "train", ad: EN(f, "metro", "metro", "U-Bahn") }),
          text: X((w) => w("Bir metro treni iki istasyon arasında şekildeki hız–zaman grafiğine uygun hareket ediyor. İstasyonlar arasındaki uzaklık kaç metredir?",
            "A metro train moves between two stations as described by the velocity–time graph. What is the distance between the stations, in metres?",
            "Eine U-Bahn fährt zwischen zwei Stationen gemäß dem abgebildeten Geschwindigkeit-Zeit-Diagramm. Wie groß ist der Abstand der Stationen in Metern?")),
          steps: X((w) => [
            w("Yol, grafiğin altındaki alandır. Grafikteki zamanlardan T₁ = {T1} s, T₂ = {=T2} s, T₃ = {T3} s okunur; alan üç parçadır: hızlanma (üçgen), sabit hız (dikdörtgen), yavaşlama (üçgen).", "Distance is the area under the graph. The times on the graph give T₁ = {T1} s, T₂ = {=T2} s, T₃ = {T3} s; the area has three parts: speeding up (triangle), constant speed (rectangle), slowing down (triangle).", "Der Weg ist die Fläche unter dem Graphen. Aus den Zeiten im Diagramm folgen T₁ = {T1} s, T₂ = {=T2} s, T₃ = {T3} s; die Fläche hat drei Teile: Beschleunigen (Dreieck), konstante Geschwindigkeit (Rechteck), Abbremsen (Dreieck)."),
            w("x₁ = {V}·{T1}/2 = {=V*T1/2} m,  x₂ = {V}·{T2} = {=V*T2} m,  x₃ = {V}·{T3}/2 = {=V*T3/2} m.", "x₁ = {V}·{T1}/2 = {=V*T1/2} m,  x₂ = {V}·{T2} = {=V*T2} m,  x₃ = {V}·{T3}/2 = {=V*T3/2} m.", "x₁ = {V}·{T1}/2 = {=V*T1/2} m,  x₂ = {V}·{T2} = {=V*T2} m,  x₃ = {V}·{T3}/2 = {=V*T3/2} m."),
            w("x = {=V*T1/2} + {=V*T2} + {=V*T3/2} = {x} m.", "x = {=V*T1/2} + {=V*T2} + {=V*T3/2} = {x} m.", "x = {=V*T1/2} + {=V*T2} + {=V*T3/2} = {x} m."),
          ]),
        },
        { // k2 bisikletçi: tüm yolculuktaki ortalama sürat
          vars: { V: { values: [4, 6, 8, 10, 12] }, T1: { values: [10, 20] }, T2: { values: [40, 60, 80, 100] }, T3: { values: [10, 20] }, x: "V * (T1 + 2 * T2 + T3) / 2" },
          where: ["x == round(x)", "(x * 10) % (T1 + T2 + T3) == 0"],
          answer: "x / (T1 + T2 + T3)", decimals: 1, unit: "m/s",
          distractors: ["V / 2", "V", "x / T2", "x / (T1 + T3)", "(V + 0) * T2 / (T1 + T2 + T3)"],
          figure: (v, f) => vtFig(f, { pts: grf(v), xmax: toplam(v) * 1.15, ymax: v.V * 1.25, xt: [v.T1, v.T1 + v.T2, toplam(v)], yt: [v.V], ikon: "bike", ad: EN(f, "bisikletçi", "cyclist", "Radfahrer") }),
          text: X((w) => w("Bir bisikletçi, düz bir yolda şekildeki hız–zaman grafiğine uygun hareket ediyor. Bisikletçinin tüm hareketi boyunca ortalama sürati kaç m/s'dir?",
            "A cyclist moves on a straight road according to the velocity–time graph. What is the cyclist's average speed over the whole trip, in m/s?",
            "Eine Radfahrerin bewegt sich auf gerader Straße gemäß dem Geschwindigkeit-Zeit-Diagramm. Wie groß ist ihre mittlere Geschwindigkeit über die gesamte Fahrt in m/s?")),
          steps: X((w) => [
            w("Grafikteki zamanlar: T₁ = {T1} s, T₂ = {T2} s, T₃ = {T3} s. Toplam yol = grafiğin altındaki alan: x = {V}·({T1} + 2·{T2} + {T3})/2 = {x} m.", "Times on the graph: T₁ = {T1} s, T₂ = {T2} s, T₃ = {T3} s. Total distance = area under the graph: x = {V}·({T1} + 2·{T2} + {T3})/2 = {x} m.", "Zeiten im Diagramm: T₁ = {T1} s, T₂ = {T2} s, T₃ = {T3} s. Gesamtweg = Fläche unter dem Graphen: x = {V}·({T1} + 2·{T2} + {T3})/2 = {x} m."),
            w("Toplam süre {T1} + {T2} + {T3} = {=T1+T2+T3} s.", "Total time {T1} + {T2} + {T3} = {=T1+T2+T3} s.", "Gesamtzeit {T1} + {T2} + {T3} = {=T1+T2+T3} s."),
            w("Ortalama sürat = {x} / {=T1+T2+T3} = {=x/(T1+T2+T3):1} m/s.", "Average speed = {x} / {=T1+T2+T3} = {=x/(T1+T2+T3):1} m/s.", "Mittlere Geschwindigkeit = {x} / {=T1+T2+T3} = {=x/(T1+T2+T3):1} m/s."),
          ]),
        },
        { // k3 tekne: toplam yol verilmiş, sabit hızlı bölümün süresi sorulur
          vars: { V: { values: [4, 5, 6, 8] }, T1: { values: [4, 6, 8, 10] }, T2: { values: [10, 15, 20, 30] }, T3: { values: [4, 6, 8, 10] }, x: "V * (T1 + 2 * T2 + T3) / 2" },
          where: ["x == round(x)", "V / T1 <= 1.5", "V / T3 <= 1.5"],
          answer: "T2", decimals: 0, unit: "s",
          distractors: ["x / V", "x / V - T1 - T3", "x / V - (T1 + T3) / 2 + 1", "(x - V * (T1 + T3)) / V"],
          figure: (v, f) => vtFig(f, { pts: grf(v), xmax: toplam(v) * 1.15, ymax: v.V * 1.25, xt: [v.T1], yt: [v.V], ikon: "boat", ad: EN(f, "tekne", "boat", "Boot"),
            ek: (X2, Y2) => f.text(X2(v.T1 + v.T2 / 2), Y2(v.V) - 8, "T₂ = ?", { cls: "mut", halo: true }) }),
          text: X((w) => w("Bir tekne, limandan kalkıp {T1} s düzgün hızlanarak {V} m/s hıza ulaşıyor, bir süre bu hızla gidiyor ve son {T3} s içinde düzgün yavaşlayarak karşı iskelede duruyor (grafik). İskeleler arası uzaklık {x} m ise tekne sabit hızla kaç saniye gitmiştir?",
            "A boat leaves a harbour, accelerates uniformly to {V} m/s in {T1} s, travels at this speed for a while and finally slows down uniformly during the last {T3} s to stop at the opposite pier (graph). If the pier-to-pier distance is {x} m, for how many seconds did the boat travel at constant speed?",
            "Ein Boot fährt vom Hafen ab, beschleunigt in {T1} s gleichmäßig auf {V} m/s, fährt eine Weile mit dieser Geschwindigkeit und bremst in den letzten {T3} s gleichmäßig bis zum Halt am gegenüberliegenden Steg (Diagramm). Der Abstand der Stege beträgt {x} m. Wie viele Sekunden fuhr das Boot mit konstanter Geschwindigkeit?")),
          steps: X((w) => [
            w("Hızlanma ve yavaşlama alanları (üçgenler): {V}·{T1}/2 + {V}·{T3}/2 = {=V*(T1+T3)/2} m.", "Speeding-up and slowing-down areas (triangles): {V}·{T1}/2 + {V}·{T3}/2 = {=V*(T1+T3)/2} m.", "Flächen von Beschleunigen und Abbremsen (Dreiecke): {V}·{T1}/2 + {V}·{T3}/2 = {=V*(T1+T3)/2} m."),
            w("Sabit hızlı bölümün yolu: {x} − {=V*(T1+T3)/2} = {=V*T2} m.", "Distance of the constant-speed part: {x} − {=V*(T1+T3)/2} = {=V*T2} m.", "Weg des konstanten Abschnitts: {x} − {=V*(T1+T3)/2} = {=V*T2} m."),
            w("T₂ = {=V*T2} / {V} = {T2} s.", "T₂ = {=V*T2} / {V} = {T2} s.", "T₂ = {=V*T2} / {V} = {T2} s."),
          ]),
        },
        { // k4 roket kızağı: ivmeler ve sabit hız süresi verilmiş, yol sorulur
          vars: { V: { values: [12, 16, 20, 24] }, a1: { values: [2, 4] }, a3: { values: [4, 6, 8] }, T2: { values: [5, 10, 15] }, T1: "V / a1", T3: "V / a3", x: "V * V / (2 * a1) + V * T2 + V * V / (2 * a3)" },
          where: ["V * V % (2 * a1) == 0", "V * V % (2 * a3) == 0", "a1 < a3"],
          answer: "x", decimals: 0, unit: "m",
          distractors: ["V * T2", "V * V / (2 * a1) + V * T2", "V * (T1 + T2 + T3)", "V * V / a1 + V * T2 + V * V / a3"],
          figure: (v, f) => { const s = vtFig(f, { pts: grf(v), xmax: toplam(v) * 1.15, ymax: v.V * 1.25, yt: [v.V], ikon: "sled", ad: EN(f, "kızak", "sled", "Schlitten") }); s.add(f.text(170, 168, "a₁ = " + v.a1 + " m/s²   ·   T₂ = " + v.T2 + " s   ·   a₃ = " + v.a3 + " m/s²", { cls: "mut" })); return s; },
          text: X((w) => w("Düz bir rayda duran deney kızağı, ivmesinin büyüklüğü {a1} m/s² olan sabit ivmeyle hızlanıyor ve {V} m/s hıza ulaşınca {T2} s boyunca bu hızla gidiyor; sonra büyüklüğü {a3} m/s² olan sabit ivmeyle yavaşlayıp duruyor (grafik). Kızağın başlangıçtan durduğu yere kadar aldığı yol kaç metredir?",
            "A test sled at rest on a straight track speeds up with a constant acceleration of magnitude {a1} m/s², reaches {V} m/s and then moves at this speed for {T2} s; then it slows down with a constant acceleration of magnitude {a3} m/s² until it stops (graph). What distance does the sled cover from the start to the stop, in metres?",
            "Ein Versuchsschlitten ruht auf einer geraden Schiene, beschleunigt mit konstanter Beschleunigung vom Betrag {a1} m/s², erreicht {V} m/s und fährt dann {T2} s lang mit dieser Geschwindigkeit; danach bremst er mit konstanter Beschleunigung vom Betrag {a3} m/s² bis zum Stillstand (Diagramm). Welche Strecke legt der Schlitten vom Start bis zum Halt zurück, in Metern?")),
          steps: X((w) => [
            w("Evre süreleri: T₁ = V / a₁ = {V} / {a1} = {=V/a1} s,  T₃ = V / a₃ = {V} / {a3} = {=V/a3} s.", "Phase durations: T₁ = V / a₁ = {V} / {a1} = {=V/a1} s,  T₃ = V / a₃ = {V} / {a3} = {=V/a3} s.", "Dauer der Phasen: T₁ = V / a₁ = {V} / {a1} = {=V/a1} s,  T₃ = V / a₃ = {V} / {a3} = {=V/a3} s."),
            w("Alanlar: x₁ = V·T₁/2 = {=V*V/(2*a1)} m,  x₂ = V·T₂ = {=V*T2} m,  x₃ = V·T₃/2 = {=V*V/(2*a3)} m.", "Areas: x₁ = V·T₁/2 = {=V*V/(2*a1)} m,  x₂ = V·T₂ = {=V*T2} m,  x₃ = V·T₃/2 = {=V*V/(2*a3)} m.", "Flächen: x₁ = V·T₁/2 = {=V*V/(2*a1)} m,  x₂ = V·T₂ = {=V*T2} m,  x₃ = V·T₃/2 = {=V*V/(2*a3)} m."),
            w("x = {=V*V/(2*a1)} + {=V*T2} + {=V*V/(2*a3)} = {x} m.", "x = {=V*V/(2*a1)} + {=V*T2} + {=V*V/(2*a3)} = {x} m.", "x = {=V*V/(2*a1)} + {=V*T2} + {=V*V/(2*a3)} = {x} m."),
          ]),
        },
        { // k5 koşucu: toplam yol ve süreler verilmiş, yavaşlama ivmesi sorulur
          vars: { V: { values: [8, 10, 12] }, T1: { values: [3, 4, 5] }, T2: { values: [10, 15, 20] }, T3: { values: [2, 4, 5] }, x: "V * (T1 + 2 * T2 + T3) / 2" },
          where: ["V % T3 == 0", "x == round(x)", "V / T3 <= 4"],
          answer: "V / T3", decimals: 0, unit: "m/s²",
          distractors: ["x / T3", "V / (T1 + T3)", "2 * x / (T1 + T2 + T3) / T3", "V / T1", "x / V"],
          figure: (v, f) => vtFig(f, { pts: grf(v), xmax: toplam(v) * 1.15, ymax: v.V * 1.25, xt: [v.T1, v.T1 + v.T2, toplam(v)], yt: [v.V], fy: () => "V", ikon: "person", ad: EN(f, "koşucu", "runner", "Läufer") }),
          text: X((w) => w("Bir koşucu, düz pistte duruştan harekete geçip hızlanıyor, sonra sabit hızla koşuyor ve en sonunda yavaşlayarak duruyor; şekildeki grafikte hareket süreleri gösterilmiştir. Koşucu toplam {x} m yol aldığına göre yavaşlama bölümündeki ivmesinin büyüklüğü kaç m/s²'dir?",
            "A runner starts from rest on a straight track, speeds up, then runs at constant speed and finally slows down to a stop; the graph shows the durations. If the runner covers {x} m in total, what is the magnitude of the acceleration in the slowing-down part, in m/s²?",
            "Ein Läufer startet auf gerader Bahn aus der Ruhe, beschleunigt, läuft dann mit konstanter Geschwindigkeit und bremst am Ende bis zum Stillstand; das Diagramm zeigt die Zeitdauern. Der Läufer legt insgesamt {x} m zurück. Wie groß ist der Betrag der Beschleunigung im Abbremsabschnitt in m/s²?")),
          steps: X((w) => [
            w("Toplam alan x = V·(T₁ + 2T₂ + T₃)/2 → V = 2x / (T₁ + 2T₂ + T₃) = 2 · {x} / {=T1+2*T2+T3} = {V} m/s (zamanlar grafikten: T₁ = {T1} s, T₂ = {T2} s, T₃ = {T3} s).", "Total area x = V·(T₁ + 2T₂ + T₃)/2 → V = 2x / (T₁ + 2T₂ + T₃) = 2 · {x} / {=T1+2*T2+T3} = {V} m/s (zamanlar grafikten: T₁ = {T1} s, T₂ = {T2} s, T₃ = {T3} s).", "Gesamtfläche x = V·(T₁ + 2T₂ + T₃)/2 → V = 2x / (T₁ + 2T₂ + T₃) = 2 · {x} / {=T1+2*T2+T3} = {V} m/s (zamanlar grafikten: T₁ = {T1} s, T₂ = {T2} s, T₃ = {T3} s)."),
            w("Yavaşlama bölümü: |a| = V / T₃ = {V} / {T3} = {=V/T3} m/s².", "Slowing-down part: |a| = V / T₃ = {V} / {T3} = {=V/T3} m/s².", "Abbremsabschnitt: |a| = V / T₃ = {V} / {T3} = {=V/T3} m/s²."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "hareket-vt-grafik" (11 | hareket, açık uçlu): hız işaret değiştirir — durma anı, yer değiştirme ≠ yol ----------
  {
    const grf = (v) => [[0, v.v0], [v.T, v.vT]];
    const fig = (ikon, ad) => (v, f) => vtFig(f, { pts: grf(v), xmax: v.T * 1.2, ymin: v.vT * 1.35, ymax: v.v0 * 1.3, xt: [v.T], yt: [v.v0, v.vT], ikon, ad: EN(f, ...ad) });
    const ortak = { td: "v0 / a", vT: "v0 - a * T", x: "v0 * T - a * T * T / 2", yol: "v0 * v0 / (2 * a) + (a * T - v0) * (a * T - v0) / (2 * a)" };
    const ek = { where: ["T > v0 / a", "v0 % a == 0", "x == round(x)", "yol == round(yol)"] };
    QB.add({
      id: "yazili-hareket-vt-yon-degistirme", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "hareket-vt-grafik",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "s", answer: "td", decimals: 0,
          text: L3("Cisim, harekete başladıktan kaç saniye sonra bir an için durur?", "How many seconds after the start does the object come to rest for an instant?", "Wie viele Sekunden nach dem Start kommt der Körper kurz zum Stillstand?"),
          solution: L3("v = 0 olduğunda: t = v₀ / a = {v0} / {a} = {td} s.", "When v = 0: t = v₀ / a = {v0} / {a} = {td} s.", "Bei v = 0: t = v₀ / a = {v0} / {a} = {td} s.") },
        { kind: "number", points: 2, unit: "m/s", answer: "vT", decimals: 0,
          text: L3("t = {T} s anında cismin hızı kaç m/s'dir? (Başlangıçtaki hareket yönünü pozitif alınız; yön işaretle gösterilir.)", "What is the velocity of the object at t = {T} s, in m/s? (Take the initial direction of motion as positive; the direction is given by the sign.)", "Wie groß ist die Geschwindigkeit des Körpers bei t = {T} s in m/s? (Die anfängliche Bewegungsrichtung gilt als positiv; die Richtung wird durch das Vorzeichen angegeben.)"),
          solution: L3("v = v₀ − a·t = {v0} − {a} · {T} = {vT} m/s (eksi işaret: başlangıca zıt yön).", "v = v₀ − a·t = {v0} − {a} · {T} = {vT} m/s (the minus sign means opposite to the initial direction).", "v = v₀ − a·t = {v0} − {a} · {T} = {vT} m/s (das Minus bedeutet: entgegen der Anfangsrichtung).") },
        { kind: "number", points: 3, unit: "m", answer: "x", decimals: 0,
          text: L3("İlk {T} s içindeki yer değiştirme kaç m'dir? (Başlangıçtaki yönü pozitif alınız.)", "What is the displacement during the first {T} s, in m? (Take the initial direction as positive.)", "Wie groß ist die Verschiebung in den ersten {T} s in m? (Die Anfangsrichtung gilt als positiv.)"),
          solution: L3("x = v₀·t − a·t²/2 = {v0}·{T} − {a}·{T}²/2 = {x} m. Grafikte: durma anına kadar pozitif alan {=v0*td/2:1} m, sonrası negatif alan {=(vT*vT)/(2*a):1} m.", "x = v₀·t − a·t²/2 = {v0}·{T} − {a}·{T}²/2 = {x} m. On the graph: positive area up to the stop {=v0*td/2:1} m, negative area afterwards {=(vT*vT)/(2*a):1} m.", "x = v₀·t − a·t²/2 = {v0}·{T} − {a}·{T}²/2 = {x} m. Im Diagramm: positive Fläche bis zum Halt {=v0*td/2:1} m, danach negative Fläche {=(vT*vT)/(2*a):1} m.") },
        { kind: "number", points: 3, unit: "m", answer: "yol", decimals: 0,
          text: L3("Cismin ilk {T} s içinde aldığı yol kaç m'dir?", "What is the total distance the object travels during the first {T} s, in m?", "Welchen Gesamtweg legt der Körper in den ersten {T} s zurück, in m?"),
          solution: L3("Yol = alanların mutlak değerleri toplamı: {=v0*td/2:1} + {=(vT*vT)/(2*a):1} = {yol} m.", "Distance = sum of the absolute values of the areas: {=v0*td/2:1} + {=(vT*vT)/(2*a):1} = {yol} m.", "Weg = Summe der Beträge der Flächen: {=v0*td/2:1} + {=(vT*vT)/(2*a):1} = {yol} m.") },
        { kind: "text",
          text: L3("Grafiğe bakarak cismin hareket yönünü ne zaman değiştirdiğini nasıl anlarsınız? Yer değiştirme ile yolun neden aynı olmadığını bu grafik üzerinden açıklayınız.",
            "How can you tell from the graph when the object changes its direction of motion? Using this graph, explain why displacement and distance travelled are not the same.",
            "Woran erkennst du im Diagramm, wann der Körper seine Bewegungsrichtung ändert? Erkläre anhand dieses Diagramms, warum Verschiebung und zurückgelegter Weg nicht gleich sind."),
          model: L3("Hız–zaman grafiği zaman eksenini {td} s anında keser; hız pozitiften negatife geçer, yani cisim o anda durup yön değiştirir. Eksenin üstündeki alan ilk yöndeki hareketi ({=v0*td/2:1} m), altındaki alan ters yöndeki hareketi ({=(vT*vT)/(2*a):1} m) gösterir. Yer değiştirme bu alanların işaretli toplamıdır ({x} m); yol ise işaret gözetmeden toplamıdır ({yol} m). Cisim geri döndüğü için yol, yer değiştirmenin mutlak değerinden büyüktür.",
            "The velocity–time graph crosses the time axis at {td} s; the velocity changes from positive to negative, so the object stops and reverses there. The area above the axis is the motion in the first direction ({=v0*td/2:1} m), the area below is the motion in the opposite direction ({=(vT*vT)/(2*a):1} m). Displacement is the signed sum of these areas ({x} m); distance is the sum without signs ({yol} m). Because the object turns back, the distance is larger than the magnitude of the displacement.",
            "Das Geschwindigkeit-Zeit-Diagramm schneidet die Zeitachse bei {td} s; die Geschwindigkeit wechselt von positiv zu negativ, der Körper hält also an und kehrt um. Die Fläche über der Achse ist die Bewegung in die erste Richtung ({=v0*td/2:1} m), die Fläche darunter die Bewegung in die Gegenrichtung ({=(vT*vT)/(2*a):1} m). Die Verschiebung ist die Summe mit Vorzeichen ({x} m), der Weg die Summe ohne Vorzeichen ({yol} m). Da der Körper zurückkehrt, ist der Weg größer als der Betrag der Verschiebung."),
          rubric: [
            { points: 2, text: L3("Hızın işaret değiştirdiğini (grafiğin zaman eksenini kestiği an, {td} s) belirtir.", "States that the velocity changes sign (the graph crosses the time axis, at {td} s).", "Gibt an, dass die Geschwindigkeit das Vorzeichen wechselt (der Graph schneidet die Zeitachse bei {td} s).") },
            { points: 2, text: L3("Eksenin altındaki alanın ters yöndeki yer değiştirme olduğunu söyler.", "Says that the area below the axis is displacement in the opposite direction.", "Sagt, dass die Fläche unter der Achse eine Verschiebung in Gegenrichtung ist.") },
            { points: 2, text: L3("Yer değiştirmeyi işaretli ({x} m), yolu işaretsiz alan toplamı ({yol} m) olarak ayırt eder.", "Distinguishes displacement as the signed ({x} m) and distance as the unsigned ({yol} m) sum of areas.", "Unterscheidet Verschiebung als Summe mit Vorzeichen ({x} m) und Weg als Summe ohne Vorzeichen ({yol} m).") },
          ] },
      ],
      scenarios: [
        { // k1 buzlu yokuşta yukarı itilen kızak
          vars: { v0: { values: [6, 8, 10] }, a: { values: [1, 2] }, T: { values: [5, 6, 8, 10] }, ...ortak }, ...ek,
          figure: fig("sled", ["kızak", "sled", "Schlitten"]),
          text: X((w) => w("Buzlu bir yokuşun dibinden yukarı doğru {v0} m/s hızla itilen bir kızak, sürtünmesiz yüzeyde yokuş aşağı yönde sabit {a} m/s² ivmeyle hareket ediyor. Kızak durup geri kayıyor; hız–zaman grafiği şekildeki gibidir (yokuş yukarısı pozitif yön). Aşağıdaki soruları cevaplayınız.",
            "A sled is pushed up an icy slope from the bottom at {v0} m/s and, on the frictionless surface, has a constant acceleration of {a} m/s² directed down the slope. It stops and slides back; the velocity–time graph is shown (up the slope is positive). Answer the questions.",
            "Ein Schlitten wird am Fuß eines vereisten Hangs mit {v0} m/s nach oben angestoßen und hat auf der reibungsfreien Fläche eine konstante Beschleunigung von {a} m/s² den Hang hinab. Er hält an und rutscht zurück; das Geschwindigkeit-Zeit-Diagramm ist abgebildet (bergauf positiv). Beantworte die Fragen.")),
        },
        { // k2 balkondan yukarı atılan top (ivme g)
          vars: { v0: { values: [10, 20] }, a: { values: [10] }, T: { values: [3, 4, 5] }, ...ortak }, ...ek,
          figure: fig("ball", ["top", "ball", "Ball"]),
          text: X((w) => w("Bir balkondan düşey olarak yukarı {v0} m/s hızla atılan top, hava direnci önemsenmediğinde aşağı yönde sabit {a} m/s² ivmeyle hareket eder (yukarı yön pozitif). Top yere çarpmadan önceki hız–zaman grafiği şekildeki gibidir. Aşağıdaki soruları cevaplayınız.",
            "A ball is thrown vertically upwards from a balcony at {v0} m/s; neglecting air resistance it has a constant downward acceleration of {a} m/s² (up is positive). The velocity–time graph before it hits the ground is shown. Answer the questions.",
            "Ein Ball wird von einem Balkon mit {v0} m/s senkrecht nach oben geworfen; ohne Luftwiderstand hat er eine konstante Beschleunigung von {a} m/s² nach unten (oben positiv). Das Geschwindigkeit-Zeit-Diagramm vor dem Aufprall ist abgebildet. Beantworte die Fragen.")),
        },
        { // k3 eğik hava rayında araba
          vars: { v0: { values: [10, 15, 20] }, a: { values: [5] }, T: { values: [3, 4, 5, 6] }, ...ortak }, ...ek,
          figure: fig("cart", ["araba", "cart", "Wagen"]),
          text: X((w) => w("Eğik bir hava rayında yukarı doğru {v0} m/s hızla fırlatılan bir araba, sürtünme olmadığından rayın alt yönünde sabit {a} m/s² ivmeyle hareket ediyor. Arabanın hız–zaman grafiği şekildeki gibidir (rayın yukarı yönü pozitif). Araba rayın üst ucuna ulaşmıyor. Aşağıdaki soruları cevaplayınız.",
            "A cart is launched up an inclined air track at {v0} m/s. With no friction it has a constant acceleration of {a} m/s² directed down the track. Its velocity–time graph is shown (up the track is positive). The cart does not reach the upper end. Answer the questions.",
            "Ein Wagen wird auf einer geneigten Luftkissenbahn mit {v0} m/s nach oben gestoßen. Ohne Reibung hat er eine konstante Beschleunigung von {a} m/s² die Bahn hinab. Sein Geschwindigkeit-Zeit-Diagramm ist abgebildet (bahnaufwärts positiv). Der Wagen erreicht das obere Ende nicht. Beantworte die Fragen.")),
        },
        { // k4 akıntıya karşı giden tekne
          vars: { v0: { values: [4, 6, 8] }, a: { values: [1, 2] }, T: { values: [6, 8, 10] }, ...ortak }, ...ek,
          figure: fig("boat", ["tekne", "boat", "Boot"]),
          text: X((w) => w("Motoru arızalanan bir tekne, akıntıya karşı {v0} m/s hızla giderken akıntı nedeniyle akıntı yönünde sabit {a} m/s² ivmeyle hareket ediyor ve sonunda geri sürükleniyor (grafik; akıntıya karşı yön pozitif). Aşağıdaki soruları cevaplayınız.",
            "A boat whose engine has failed moves against the current at {v0} m/s and, because of the current, has a constant acceleration of {a} m/s² in the current's direction; in the end it drifts backwards (graph; against the current is positive). Answer the questions.",
            "Ein Boot mit ausgefallenem Motor fährt mit {v0} m/s gegen die Strömung und hat wegen der Strömung eine konstante Beschleunigung von {a} m/s² in Strömungsrichtung; schließlich treibt es rückwärts (Diagramm; gegen die Strömung positiv). Beantworte die Fragen.")),
        },
        { // k5 rampada yukarı çıkıp geri inen kaykaycı
          vars: { v0: { values: [4, 6, 8] }, a: { values: [2, 4] }, T: { values: [3, 4, 5] }, ...ortak }, ...ek,
          figure: fig("skate", ["kaykaycı", "skater", "Skater"]),
          text: X((w) => w("Eğimli bir rampada yukarı doğru {v0} m/s hızla yuvarlanan bir kaykaycı, rampa boyunca aşağı yönde sabit {a} m/s² ivmeyle hareket ediyor ve bir süre sonra geri iniyor (grafik; rampa yukarısı pozitif). Aşağıdaki soruları cevaplayınız.",
            "A skateboarder rolls up an inclined ramp at {v0} m/s and has a constant acceleration of {a} m/s² down the ramp; after a while the skateboarder rolls back down (graph; up the ramp is positive). Answer the questions.",
            "Ein Skater rollt mit {v0} m/s eine geneigte Rampe hinauf und hat eine konstante Beschleunigung von {a} m/s² die Rampe hinab; nach einer Weile rollt er zurück (Diagramm; rampenaufwärts positiv). Beantworte die Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "hareket-kalkis" (11 | hareket, kolay): sabit ivmeli harekette yer değiştirme x = v₀t ± ½at² ----------
  {
    // sahne: ikon + zemin + a, t, v₀ etiketleri + "x = ?" ölçüsü. o: {ikon, ad, zemin, a, t, v0, xa, k (ikon ölçeği)}
    const kol = (f, o) => {
      const s = f.svg(340, 150), yz = 112;
      s.add(f.zemin(o.zemin || "plain", 20, 320, yz), f.simgeBuyuk(o.ikon, 62, yz - 24, o.k || 1.4));
      s.add(f.dimH(62, 300, 36, "x = ?", false, true));
      if (o.a) s.add(f.arrow(o.xa || 130, yz - 16, (o.xa || 130) + 50, yz - 16, "acc", 9), f.text((o.xa || 130) + 25, yz - 28, o.a, { halo: true }));
      if (o.v0) s.add(f.text(62, 60, o.v0, { cls: "mut", halo: true, a: "start" }));
      if (o.t) s.add(f.text(300, 60, o.t, { cls: "mut", halo: true, a: "end" }));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-kalkis-konum", subject: "fizik", topic: "hareket", grade: 11, level: 1,
      aile: "hareket-kalkis",
      unit: "m",
      scenarios: [
        { // k1 durgun kalkan otomobil
          vars: { a: { values: [2, 4] }, t: { values: [4, 5, 6, 8, 10] } },
          answer: "a * t * t / 2", decimals: 0, unit: "m",
          distractors: ["a * t * t", "a * t", "a * t / 2", "a * t * t / 4"],
          figure: (v, f) => kol(f, { ikon: "car", v0: "v₀ = 0", a: "a = " + f.$("a") + " m/s²", t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Düz bir yolda durmakta olan bir otomobil, sabit {a} m/s² ivmeyle harekete geçiyor. Harekete geçtikten {t} s sonra otomobil başlangıç noktasından kaç m uzaklaşmıştır?",
            "A car at rest on a straight road starts moving with a constant acceleration of {a} m/s². How far from the starting point is the car {t} s after it starts, in m?",
            "Ein Auto steht auf gerader Straße und fährt mit konstanter Beschleunigung {a} m/s² an. Wie weit ist das Auto {t} s nach dem Anfahren vom Startpunkt entfernt, in m?")),
          steps: X((w) => [
            w("Başlangıç hızı sıfır olduğundan x = ½·a·t².", "The initial speed is zero, so x = ½·a·t².", "Die Anfangsgeschwindigkeit ist null, also x = ½·a·t²."),
            w("x = ½ · {a} · {t}² = {=a*t*t/2:0} m.", "x = ½ · {a} · {t}² = {=a*t*t/2:0} m.", "x = ½ · {a} · {t}² = {=a*t*t/2:0} m."),
          ]),
        },
        { // k2 istasyondan kalkan tren (küçük ivme, uzun süre)
          vars: { a: { values: [0.5, 1] }, t: { values: [20, 30, 40] }, x: "a * t * t / 2" },
          where: ["x == round(x)"],
          answer: "x", decimals: 0, unit: "m",
          distractors: ["a * t * t", "a * t", "a * t / 2", "a * t * t / 4"],
          figure: (v, f) => kol(f, { ikon: "train", k: 1.5, v0: "v₀ = 0", a: "a = " + f.$("a") + " m/s²", t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("İstasyonda duran bir tren, kalkış anından itibaren {a} m/s² sabit ivmeyle hızlanıyor. Kalkıştan {t} s sonra tren istasyondan kaç m ilerlemiştir?",
            "A train standing in a station accelerates at a constant {a} m/s² from the moment it departs. How far has the train moved from the station {t} s after departure, in m?",
            "Ein im Bahnhof stehender Zug beschleunigt ab der Abfahrt mit konstanten {a} m/s². Wie weit ist der Zug {t} s nach der Abfahrt vom Bahnhof entfernt, in m?")),
          steps: X((w) => [
            w("Duruştan kalkış: x = ½·a·t².", "Starting from rest: x = ½·a·t².", "Anfahren aus der Ruhe: x = ½·a·t²."),
            w("x = ½ · {a} · {t}² = {x} m.", "x = ½ · {a} · {t}² = {x} m.", "x = ½ · {a} · {t}² = {x} m."),
          ]),
        },
        { // k3 ilk hızı olan hızlanan bisikletçi: x = v0 t + ½ a t²
          vars: { v0: { values: [4, 6] }, a: { values: [0.5, 1, 2] }, t: { values: [4, 6, 8] }, x: "v0 * t + a * t * t / 2" },
          where: ["x == round(x)"],
          answer: "x", decimals: 0, unit: "m",
          distractors: ["a * t * t / 2", "v0 * t", "v0 * t + a * t * t", "(v0 + a * t) * t"],
          figure: (v, f) => kol(f, { ikon: "bike", k: 1.4, v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s²", t: "t = " + f.$("t") + " s", xa: 150 }),
          text: X((w) => w("{v0} m/s hızla giden bir bisikletçi, sabit {a} m/s² ivmeyle hızlanmaya başlıyor. Hızlanmaya başladıktan {t} s içinde bisikletçi kaç m yol alır?",
            "A cyclist travelling at {v0} m/s starts to accelerate at a constant {a} m/s². How far does the cyclist travel in the {t} s after starting to accelerate, in m?",
            "Eine Radfahrerin mit {v0} m/s beschleunigt mit konstanten {a} m/s². Welche Strecke legt sie in den {t} s nach Beginn des Beschleunigens zurück, in m?")),
          steps: X((w) => [
            w("İlk hız sıfır değil: x = v₀·t + ½·a·t².", "The initial speed is not zero: x = v₀·t + ½·a·t².", "Die Anfangsgeschwindigkeit ist nicht null: x = v₀·t + ½·a·t²."),
            w("x = {v0}·{t} + ½·{a}·{t}² = {=v0*t:0} + {=a*t*t/2} = {x} m.", "x = {v0}·{t} + ½·{a}·{t}² = {=v0*t:0} + {=a*t*t/2} = {x} m.", "x = {v0}·{t} + ½·{a}·{t}² = {=v0*t:0} + {=a*t*t/2} = {x} m."),
          ]),
        },
        { // k4 frenleyen otomobil (durmadan önce): x = v0 t − ½ a t²
          vars: { v0: { values: [16, 20, 24] }, a: { values: [2, 4] }, t: { values: [2, 3, 4] }, x: "v0 * t - a * t * t / 2" },
          where: ["t < v0 / a", "x == round(x)"],
          answer: "x", decimals: 0, unit: "m",
          distractors: ["v0 * t + a * t * t / 2", "v0 * t", "v0 * t - a * t * t", "a * t * t / 2"],
          figure: (v, f) => kol(f, { ikon: "car", v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s² " + FC(f, "(fren)", "(braking)", "(Bremsen)"), t: "t = " + f.$("t") + " s", xa: 150 }),
          text: X((w) => w("{v0} m/s hızla giden bir otomobil, sürücünün frene basmasıyla hareket yönüne zıt yönde sabit {a} m/s² ivmeyle yavaşlıyor. Frene basıldıktan {t} s içinde (araç henüz durmadan) otomobil kaç m yol alır?",
            "A car travelling at {v0} m/s slows down when the driver brakes, with a constant acceleration of {a} m/s² opposite to its motion. How far does the car travel in the {t} s after braking begins (before it has stopped), in m?",
            "Ein Auto mit {v0} m/s wird durch Bremsen des Fahrers mit konstanter Beschleunigung {a} m/s² entgegen der Bewegung langsamer. Welche Strecke legt es in den {t} s nach Beginn des Bremsens zurück (noch bevor es steht), in m?")),
          steps: X((w) => [
            w("İvme harekete zıt olduğundan x = v₀·t − ½·a·t².", "The acceleration opposes the motion, so x = v₀·t − ½·a·t².", "Die Beschleunigung ist der Bewegung entgegengerichtet, also x = v₀·t − ½·a·t²."),
            w("x = {v0}·{t} − ½·{a}·{t}² = {=v0*t:0} − {=a*t*t/2} = {x} m.", "x = {v0}·{t} − ½·{a}·{t}² = {=v0*t:0} − {=a*t*t/2} = {x} m.", "x = {v0}·{t} − ½·{a}·{t}² = {=v0*t:0} − {=a*t*t/2} = {x} m."),
          ]),
        },
        { // k5 eğimli rampada bırakılan deney arabası (duruştan)
          vars: { a: { values: [1, 2, 3] }, t: { values: [2, 4, 5, 6] }, x: "a * t * t / 2" },
          where: ["x == round(x)"],
          answer: "x", decimals: 0, unit: "m",
          distractors: ["a * t * t", "a * t", "a * t * t / 4", "a * t / 2"],
          figure: (v, f) => kol(f, { ikon: "cart", k: 1.4, v0: "v₀ = 0", a: "a = " + f.$("a") + " m/s²", t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Hafif eğimli bir rampada durgun halden bırakılan bir deney arabası, rampa boyunca sabit {a} m/s² ivmeyle hızlanıyor. Bırakıldıktan {t} s sonra araba kaç m yol almıştır?",
            "A laboratory cart released from rest on a gentle ramp accelerates along the ramp at a constant {a} m/s². How far has the cart travelled {t} s after being released, in m?",
            "Ein Experimentierwagen wird aus der Ruhe auf einer leichten Rampe losgelassen und beschleunigt längs der Rampe mit konstanten {a} m/s². Welche Strecke hat er {t} s nach dem Loslassen zurückgelegt, in m?")),
          steps: X((w) => [
            w("Durgun halden: x = ½·a·t².", "From rest: x = ½·a·t².", "Aus der Ruhe: x = ½·a·t²."),
            w("x = ½ · {a} · {t}² = {x} m.", "x = ½ · {a} · {t}² = {x} m.", "x = ½ · {a} · {t}² = {x} m."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "hareket-kalkis" (11 | hareket, orta): ters soru — durgun kalkan araç aynı noktadan sabit hızlı araca yetişir (t = 2v/a, x = 2v²/a) ----------
  {
    // sahne: iki şeritli yol; üst şerit sabit hızlı araç, alt şerit durgun kalkan araç, aynı çizgiden. o: {e1, e2 (araç adları), v (etiket), a (etiket), x (ölçü etiketi), tur2}
    const yetis = (f, o) => f.svg(340, 190).add(f.bagil({ x1: 10, x2: 330, y0: 70, araclar: [{ x: 22, serit: 0, et: "", v: o.e1 + " · " + o.v, yon: 1, tur: o.tur1 }, { x: 22, serit: 1, et: o.e2, v: o.a, vSag: true, yon: 1, tur: o.tur2 }], olcu: o.x ? [{ xa: 45, xb: 290, serit: 1, et: o.x }] : [] }));
    // arkada sabit hızlı araç (üst şerit), önde durgun kalkan araç (alt şerit); aralarındaki d ölçekli. o: {eA, eB, v, a, d, dEt}
    const arkaOnde = (f, o) => {
      const lx = 20 + Math.round(40 + Math.min(o.d, 300) / 300 * 150);
      return f.svg(340, 190).add(f.bagil({ x1: 10, x2: 330, y0: 70, araclar: [{ x: 20, serit: 0, et: "", v: o.eA + " · " + o.v, yon: 1 }, { x: lx, serit: 1, et: o.eB, v: o.a, yon: 1, tur: "bus", vSag: true }], olcu: [{ xa: 43, xb: lx + 23, serit: 1, et: o.dEt }] }));
    };
    const ortak = { t: "2 * v / a", x: "v * t" };
    const var1 = { v: { values: [10, 15, 20, 25] }, a: { values: [1, 2, 2.5, 4, 5] }, ...ortak };
    const wh = ["t == round(t)", "t <= 30"];
    QB.add({
      id: "fiz11-hareket-kalkis-yetisme", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "hareket-kalkis",
      unit: "m/s²",
      scenarios: [
        { // k1 polis aracı ivmeyi arıyor
          vars: var1, where: wh,
          answer: "a", decimals: 1, unit: "m/s²",
          distractors: ["v / t", "2 * v * t", "v * v / t", "v / (2 * t)"],
          figure: (v, f) => yetis(f, { e1: FC(f, "otomobil", "car", "Auto"), e2: FC(f, "polis", "police", "Polizei"), v: "v = " + f.$("v") + " m/s", a: "a = ?" }),
          text: X((w) => w("Bir otomobil, durmakta olan bir polis aracının yanından {v} m/s sabit hızla geçiyor; aynı anda polis aracı da durgun halden sabit ivmeyle harekete geçiyor ve otomobile {t} s sonra yetişiyor. Polis aracının ivmesi kaç m/s²'dir?",
            "A car passes a stationary police car at a constant {v} m/s; at that instant the police car starts from rest with a constant acceleration and catches the car {t} s later. What is the acceleration of the police car, in m/s²?",
            "Ein Auto fährt mit konstant {v} m/s an einem stehenden Polizeiwagen vorbei; im selben Moment fährt der Polizeiwagen aus der Ruhe mit konstanter Beschleunigung an und holt das Auto {t} s später ein. Wie groß ist die Beschleunigung des Polizeiwagens in m/s²?")),
          steps: X((w) => [
            w("Yetişme anında yollar eşittir: v·t = ½·a·t² → a = 2v / t.", "At the catch-up the distances are equal: v·t = ½·a·t² → a = 2v / t.", "Beim Einholen sind die Wege gleich: v·t = ½·a·t² → a = 2v / t."),
            w("a = 2 · {v} / {t} = {a} m/s².", "a = 2 · {v} / {t} = {a} m/s².", "a = 2 · {v} / {t} = {a} m/s²."),
          ]),
        },
        { // k2 arkadaki sabit hızlı otomobil, önde durgun halden kalkan otobüse yetişir: ilk açıklık sorulur
          vars: { v: { values: [10, 12, 15, 20] }, a: { values: [1, 2, 2.5, 4] }, T: { values: [2, 3, 4, 5, 6] }, d: "v * T - a * T * T / 2" },
          where: ["d == round(d)", "a * T < v", "d <= 120"],
          answer: "d", decimals: 0, unit: "m",
          distractors: ["v * T", "a * T * T / 2", "v * T + a * T * T / 2", "v * T - a * T * T"],
          figure: (v, f) => arkaOnde(f, { eA: FC(f, "otomobil", "car", "Auto"), eB: FC(f, "otobüs", "bus", "Bus"), v: "v = " + f.$("v") + " m/s", a: "a = " + f.$("a") + " m/s²", d: v.d, dEt: "d = ?" }),
          text: X((w) => w("Bir otomobil {v} m/s sabit hızla gidiyor. Otomobilin önünde durmakta olan bir otobüs, tam o anda durgun halden {a} m/s² sabit ivmeyle harekete geçiyor ve otomobil otobüse {T} s sonra yetişiyor. Otobüs harekete geçtiği anda otomobil ile otobüs arasındaki uzaklık kaç m'dir?",
            "A car travels at a constant {v} m/s. A bus standing ahead of the car starts from rest at that very instant with a constant acceleration of {a} m/s², and the car catches up with the bus {T} s later. How far apart are the car and the bus at the moment the bus starts, in m?",
            "Ein Auto fährt mit konstant {v} m/s. Ein vor dem Auto stehender Bus fährt genau in diesem Moment aus der Ruhe mit konstanter Beschleunigung {a} m/s² an, und das Auto holt den Bus {T} s später ein. Wie weit sind Auto und Bus voneinander entfernt, wenn der Bus losfährt, in m?")),
          steps: X((w) => [
            w("Yetişme anında otomobil, otobüsten başlangıç uzaklığı kadar fazla yol almıştır: v·T = d + ½·a·T².", "At the catch-up the car has covered the initial gap more than the bus: v·T = d + ½·a·T².", "Beim Einholen hat das Auto die anfängliche Lücke mehr zurückgelegt als der Bus: v·T = d + ½·a·T²."),
            w("d = {v} · {T} − ½ · {a} · {T}² = {=v*T:1} − {=a*T*T/2:1} = {d} m.", "d = {v} · {T} − ½ · {a} · {T}² = {=v*T:1} − {=a*T*T/2:1} = {d} m.", "d = {v} · {T} − ½ · {a} · {T}² = {=v*T:1} − {=a*T*T/2:1} = {d} m."),
          ]),
        },
        { // k3 ambulans sabit hızlı kamyona nerede yetişir
          vars: { v: { values: [10, 12, 15, 20] }, a: { values: [2, 2.5, 4, 5] }, ...ortak }, where: wh,
          answer: "x", decimals: 0, unit: "m",
          distractors: ["v * t / 2", "a * t * t", "v * v / (2 * a)", "3 * v * t / 2", "v * t / 3"],
          figure: (v, f) => yetis(f, { e1: FC(f, "kamyon", "lorry", "Lkw"), e2: FC(f, "ambulans", "ambulance", "Krankenwagen"), v: "v = " + f.$("v") + " m/s", a: "a = " + f.$("a") + " m/s²", x: "x = ?" }),
          text: X((w) => w("Işık yeşile dönünce aynı çizgiden iki araç aynı anda harekete geçiyor: ambulans durgun halden {a} m/s² sabit ivmeyle kalkıyor, yanındaki kamyon ise hemen {v} m/s sabit hızla gidiyor. Ambulans kamyona çizgiden kaç m ilerde yetişir?",
            "When the light turns green two vehicles start from the same line at the same instant: an ambulance from rest with a constant acceleration of {a} m/s² and a lorry beside it that immediately moves at a constant {v} m/s. How far from the line does the ambulance catch the lorry, in m?",
            "Wenn die Ampel grün wird, fahren zwei Fahrzeuge zugleich von derselben Linie los: ein Krankenwagen aus der Ruhe mit konstanter Beschleunigung {a} m/s² und ein Lkw daneben, der sofort mit konstant {v} m/s fährt. In welchem Abstand von der Linie holt der Krankenwagen den Lkw ein, in m?")),
          steps: X((w) => [
            w("Yetişme süresi: v·t = ½·a·t² → t = 2v / a = 2 · {v} / {a} = {t} s.", "Catch-up time: v·t = ½·a·t² → t = 2v / a = 2 · {v} / {a} = {t} s.", "Einholzeit: v·t = ½·a·t² → t = 2v / a = 2 · {v} / {a} = {t} s."),
            w("Yol: x = v·t = {v} · {t} = {x} m.", "Distance: x = v·t = {v} · {t} = {x} m.", "Strecke: x = v·t = {v} · {t} = {x} m."),
          ]),
        },
        { // k4 hızlar eşitlenince açıklık en büyük: kalkan araç ile sabit hızlı araç arasındaki en büyük uzaklık
          vars: { v: { values: [10, 15, 20, 25] }, a: { values: [1, 2, 2.5, 4, 5] }, tm: "v / a", dm: "v * v / (2 * a)" },
          where: ["dm == round(dm)", "dm <= 200"],
          answer: "dm", decimals: 0, unit: "m",
          distractors: ["v * v / a", "v * v / (4 * a)", "a * v * v / 2", "v / a", "2 * v * v / a"],
          figure: (v, f) => yetis(f, { e1: FC(f, "kamyon", "lorry", "Lkw"), e2: FC(f, "spor otomobil", "sports car", "Sportwagen"), v: "v = " + f.$("v") + " m/s", a: "a = " + f.$("a") + " m/s²", x: "d = ?", tur1: "bus" }),
          text: X((w) => w("Bir kamyon, durmakta olan bir spor otomobilin yanından {v} m/s sabit hızla geçerken otomobil tam o anda durgun halden {a} m/s² sabit ivmeyle harekete geçiyor. Otomobil kamyona yetişene kadar ikisi arasındaki uzaklık en fazla kaç m olur?",
            "A lorry passes a stationary sports car at a constant {v} m/s; at that very instant the car starts from rest with a constant acceleration of {a} m/s². What is the greatest distance between the two before the car catches up with the lorry, in m?",
            "Ein Lkw fährt mit konstant {v} m/s an einem stehenden Sportwagen vorbei; genau in diesem Moment fährt der Sportwagen aus der Ruhe mit konstanter Beschleunigung {a} m/s² an. Wie groß ist der größte Abstand zwischen beiden, bevor der Sportwagen den Lkw einholt, in m?")),
          steps: X((w) => [
            w("Otomobil kamyondan yavaşken aradaki uzaklık artar; hızlar eşit olunca uzaklık en büyüktür: a·t = v → t = v / a = {v} / {a} = {tm} s.", "While the car is slower than the lorry the gap grows; it is greatest when the speeds are equal: a·t = v → t = v / a = {v} / {a} = {tm} s.", "Solange der Wagen langsamer ist als der Lkw, wächst der Abstand; er ist am größten, wenn die Geschwindigkeiten gleich sind: a·t = v → t = v / a = {v} / {a} = {tm} s."),
            w("d_max = v·t − ½·a·t² = {v} · {tm} − ½ · {a} · {tm}² = {dm} m.", "d_max = v·t − ½·a·t² = {v} · {tm} − ½ · {a} · {tm}² = {dm} m.", "d_max = v·t − ½·a·t² = {v} · {tm} − ½ · {a} · {tm}² = {dm} m."),
          ]),
        },
        { // k5 hız–zaman grafiğinden yetişme anı
          vars: { v: { values: [10, 15, 20, 25] }, a: { values: [2, 2.5, 4, 5] }, t: "2 * v / a", Te: "t + 4", vE: "a * Te" },
          where: ["t == round(t)", "t <= 30"],
          answer: "2 * v * Te / vE", decimals: 0, unit: "s",
          distractors: ["v * Te / vE", "vE / v", "Te", "4 * v * Te / vE", "vE * Te / v"],
          figure: (v, f) => vtFig(f, { pts: [[0, v.v], [v.Te, v.v]], xmax: v.Te * 1.3, ymax: v.vE * 1.2, xt: [v.Te], yt: [v.v, v.vE], ikon: "car", ad: EN(f, "A ve B", "A and B", "A und B"),
            ek: (X, Y) => f.polyline([[X(0), Y(0)], [X(v.Te), Y(v.vE)]], "plot") + f.text(X(v.Te) + 8, Y(v.v), "A", { cls: "b", a: "start", halo: true }) + f.text(X(v.Te) + 8, Y(v.vE), "B", { cls: "b", a: "start", halo: true }) }),
          text: X((w) => w("A ve B araçları aynı çizgiden aynı anda (t = 0) geçiyor; A sabit hızla gidiyor, B ise durgun halden harekete geçiyor. İki aracın hız–zaman grafiği şekildeki gibi olduğuna göre B, A'ya kaç s sonra yetişir?",
            "Vehicles A and B pass the same line at the same instant (t = 0); A moves at a constant speed while B starts from rest. If the velocity–time graphs of the two vehicles are as shown, after how many seconds does B catch up with A?",
            "Die Fahrzeuge A und B passieren dieselbe Linie im selben Moment (t = 0); A fährt mit konstanter Geschwindigkeit, B startet aus der Ruhe. Wenn die Geschwindigkeit-Zeit-Diagramme beider Fahrzeuge wie abgebildet sind, nach wie vielen Sekunden holt B A ein?")),
          steps: X((w) => [
            w("B'nin ivmesi doğrunun eğimidir: a = {vE} / {Te} = {=vE/Te:2} m/s². A'nın hızı v = {v} m/s'dir.", "B's acceleration is the slope of its line: a = {vE} / {Te} = {=vE/Te:2} m/s². A's speed is v = {v} m/s.", "Die Beschleunigung von B ist die Steigung seiner Geraden: a = {vE} / {Te} = {=vE/Te:2} m/s². A hat die Geschwindigkeit v = {v} m/s."),
            w("Yetişme anında yollar eşittir (grafik altı alanlar): v·t = ½·a·t² → t = 2v / a = 2 · {v} / {=vE/Te:2} = {t} s.", "At the catch-up the distances (areas under the graphs) are equal: v·t = ½·a·t² → t = 2v / a = 2 · {v} / {=vE/Te:2} = {t} s.", "Beim Einholen sind die Wege (Flächen unter den Graphen) gleich: v·t = ½·a·t² → t = 2v / a = 2 · {v} / {=vE/Te:2} = {t} s."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "hareket-kalkis" (11 | hareket, zor): önde giden sabit hızlı araca durgun kalkan araç yetişir — ½at² = d + vt (iki adım) ----------
  {
    // K (arkada, durgun kalkıyor, alt şerit) ve L (önde, sabit hızlı, üst şerit); L'nin konumu d ile orantılı. o: {eK, eL, tK, a, v, d (sayı), dEt}
    const ortak = { d: "a * t * t / 2 - v * t" };
    const vv = { a: { values: [1, 2, 3, 4] }, v: { values: [8, 10, 12, 15, 20] }, t: { values: [6, 8, 10, 12, 15, 20] }, ...ortak };
    const wh = ["d > 0", "d == round(d)", "d <= 300", "a * t <= 40"];
    const fgr = (eK, eL, tK, tL, soru) => (v, f) => onde(f, { eK: FC(f, ...eK), eL: FC(f, ...eL), tK, tL, a: soru === "a" ? "a = ?" : "a = " + f.$("a") + " m/s²", v: "v = " + f.$("v") + " m/s", d: v.d, dEt: soru === "d" ? "d = ?" : "d = " + f.$("d") + " m" });
    QB.add({
      id: "fiz11-hareket-kalkis-onde-arac", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "hareket-kalkis",
      unit: "s",
      scenarios: [
        { // k1 şehir içi: ışıkta bekleyen taksi, önde belediye otobüsü; yakalama süresi (ikinci derece denklem)
          vars: { a: { values: [2, 2.5, 3] }, v: { values: [8, 10, 12] }, t: { values: [6, 8, 10, 12] }, ...ortak }, where: ["d > 0", "d == round(d)", "d <= 150"],
          answer: "t", decimals: 0, unit: "s",
          distractors: ["d / v", "d / (v + a)", "2 * d / a", "d / (a + v) + 1"],
          figure: fgr(["taksi", "taxi", "Taxi"], ["belediye otobüsü", "city bus", "Stadtbus"], "car", "bus"),
          text: X((w) => w("Kırmızı ışıkta bekleyen taksi K, ışık yeşile dönünce durgun halden {a} m/s² sabit ivmeyle kalkıyor. Aynı anda, taksinin {d} m ilerisinde ışığı sarıda geçmiş olan belediye otobüsü L, {v} m/s sabit hızla gidiyor. Taksi, kalkışından kaç saniye sonra otobüse yetişir?",
            "Taxi K waiting at a red light starts from rest with a constant {a} m/s² when the light turns green. At the same instant the city bus L, which went through on amber {d} m ahead of the taxi, moves at a constant {v} m/s. How many seconds after starting does the taxi catch up with the bus?",
            "Das an einer roten Ampel wartende Taxi K fährt bei Grün aus der Ruhe mit konstanten {a} m/s² an. Im selben Moment fährt der Stadtbus L, der bei Gelb {d} m vor dem Taxi durchgefahren ist, mit konstant {v} m/s. Wie viele Sekunden nach dem Anfahren holt das Taxi den Bus ein?")),
          steps: X((w) => [
            w("Yetişme anında K'nın yolu, L'nin yolu ile aradaki mesafenin toplamına eşittir: ½·a·t² = v·t + d.", "At the catch-up K's distance equals L's distance plus the gap: ½·a·t² = v·t + d.", "Beim Einholen ist K's Weg gleich L's Weg plus Abstand: ½·a·t² = v·t + d."),
            w("½ · {a} · t² = {v}·t + {d} → {=a/2}·t² − {v}·t − {d} = 0.", "½ · {a} · t² = {v}·t + {d} → {=a/2}·t² − {v}·t − {d} = 0.", "½ · {a} · t² = {v}·t + {d} → {=a/2}·t² − {v}·t − {d} = 0."),
            w("Pozitif kök: t = [{v} + √({v}² + 2·{a}·{d})] / {a} = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "Positive root: t = [{v} + √({v}² + 2·{a}·{d})] / {a} = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "Positive Lösung: t = [{v} + √({v}² + 2·{a}·{d})] / {a} = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s."),
          ]),
        },
        { // k2 otoyol: hastane kapısındaki ambulans, kamyon önde; yakalama anındaki hız (süre, sonra v = a t)
          vars: { a: { values: [2, 3, 4] }, v: { values: [10, 12, 15, 20, 25] }, t: { values: [8, 10, 12, 15, 20] }, ...ortak }, where: ["d > 0", "d == round(d)", "d <= 300", "a * t <= 40", "d / t >= 3"],
          answer: "a * t", decimals: 0, unit: "m/s",
          distractors: ["v", "a * t / 2", "v + a * t", "d / t"],
          figure: fgr(["ambulans", "ambulance", "Krankenwagen"], ["kamyon", "lorry", "Lkw"], undefined, "bus"),
          text: X((w) => w("Bir hastanenin kapısında bekleyen ambulans K, kendisinden {d} m ilerideki yolda, aynı anda {v} m/s sabit hızla giden kamyon L'ye yetişmek için durgun halden {a} m/s² sabit ivmeyle harekete geçiyor. Ambulans kamyona yetiştiği anda hızı kaç m/s olur?",
            "Ambulance K waiting at a hospital gate starts from rest with a constant acceleration of {a} m/s² to reach lorry L, which is {d} m ahead on the road and moving at a constant {v} m/s. What is the ambulance's speed at the moment it catches the lorry, in m/s?",
            "Der vor einem Krankenhaustor wartende Krankenwagen K fährt aus der Ruhe mit konstanter Beschleunigung {a} m/s² an, um den Lkw L einzuholen, der {d} m voraus auf der Straße mit konstant {v} m/s fährt. Wie groß ist die Geschwindigkeit des Krankenwagens beim Einholen in m/s?")),
          steps: X((w) => [
            w("Yetişme süresi: ½·a·t² = v·t + d → t = [v + √(v² + 2ad)] / a = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "Catch-up time: ½·a·t² = v·t + d → t = [v + √(v² + 2ad)] / a = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "Einholzeit: ½·a·t² = v·t + d → t = [v + √(v² + 2ad)] / a = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s."),
            w("K'nın hızı: v_K = a·t = {a} · {t} = {=a*t} m/s (L'nin hızından büyüktür, K yetişip geçer).", "K's speed: v_K = a·t = {a} · {t} = {=a*t} m/s (larger than L's speed, so K passes L).", "Geschwindigkeit von K: v_K = a·t = {a} · {t} = {=a*t} m/s (größer als die von L, K überholt)."),
          ]),
        },
        { // k3 köy yolu: bekleyen otomobil, önde yavaş traktör; yakalama noktası, K'nın başlangıç noktasından uzaklık
          vars: { a: { values: [1, 1.5, 2] }, v: { values: [4, 5, 6, 8] }, t: { values: [10, 12, 15, 20] }, ...ortak }, where: ["d > 0", "d == round(d)", "d <= 250"],
          answer: "a * t * t / 2", decimals: 0, unit: "m",
          distractors: ["v * t", "d + v", "a * t * t", "d"],
          figure: fgr(["otomobil", "car", "Auto"], ["traktör", "tractor", "Traktor"], "car", "bus"),
          text: X((w) => w("Bir köy yolunda dar bir sapağın önünde bekleyen otomobil K, kendisinden {d} m ilerideki yolda {v} m/s sabit hızla giden traktör L'yi geçmek için durgun halden {a} m/s² sabit ivmeyle harekete geçiyor (traktör bu sırada hızını korur). Otomobil traktöre, kendi çıkış noktasından kaç m ileride yetişir?",
            "A car K waiting at a narrow junction on a country road starts from rest with a constant {a} m/s² to overtake a tractor L, which is {d} m ahead and moving at a constant {v} m/s (the tractor keeps its speed). How far from the car's starting point does it catch up with the tractor, in m?",
            "Ein an einer schmalen Einmündung auf einer Landstraße wartendes Auto K fährt aus der Ruhe mit konstanten {a} m/s² an, um den {d} m voraus mit konstant {v} m/s fahrenden Traktor L zu überholen (der Traktor behält seine Geschwindigkeit). Wie weit von seinem Startpunkt entfernt holt das Auto den Traktor ein, in m?")),
          steps: X((w) => [
            w("Önce süre: ½·a·t² = v·t + d → t = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "First the time: ½·a·t² = v·t + d → t = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "Zuerst die Zeit: ½·a·t² = v·t + d → t = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s."),
            w("K'nın yolu: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m. (Kontrol: L: {d} + {v}·{t} = {=d+v*t} m.)", "K's distance: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m. (Check: L: {d} + {v}·{t} = {=d+v*t} m.)", "K's Weg: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m. (Probe: L: {d} + {v}·{t} = {=d+v*t} m.)"),
          ]),
        },
        { // k4 geç kalkış: sabit hızlı araç T0 s önce geçmiş (d = v·T0); yetişme noktası sorulur
          vars: { a: { values: [3, 4, 5] }, v: { values: [8, 10, 12] }, t: { values: [6, 8, 10, 12] }, d: "a * t * t / 2 - v * t", T0: "d / v" },
          where: ["d > 0", "d <= 300", "T0 == round(T0)", "T0 >= 2", "T0 <= 20", "a * t <= 40"],
          answer: "a * t * t / 2", decimals: 0, unit: "m",
          distractors: ["v * T0", "v * t", "a * t * t", "v * (T0 + t) / 2"],
          figure: fgr(["jandarma aracı", "patrol car", "Streifenwagen"], ["kamyonet", "pickup", "Pritschenwagen"], "car", "bus", "d"),
          text: X((w) => w("Okul bölgesinde yol kenarında bekleyen jandarma aracı K'nın önünden bir kamyonet (L) {v} m/s sabit hızla geçiyor. Jandarma aracı, kamyonet önünden geçtikten {T0} s sonra durgun halden {a} m/s² sabit ivmeyle harekete geçiyor. Jandarma aracı kamyonete kendi çıkış noktasından kaç m ileride yetişir?",
            "A pickup L passes a patrol car K waiting at the roadside in a school zone, at a constant {v} m/s. {T0} s after the pickup has passed, the patrol car starts from rest with a constant acceleration of {a} m/s². How far from its starting point does the patrol car catch the pickup, in m?",
            "Ein Pritschenwagen L fährt mit konstant {v} m/s an einem in einer Schulzone am Straßenrand wartenden Streifenwagen K vorbei. {T0} s nach dem Vorbeifahren fährt der Streifenwagen aus der Ruhe mit konstanter Beschleunigung {a} m/s² an. Wie weit von seinem Startpunkt entfernt holt der Streifenwagen den Pritschenwagen ein, in m?")),
          steps: X((w) => [
            w("Jandarma aracı çıkarken kamyonet {v} · {T0} = {d} m ilerdedir. Yetişme: ½·a·t² = v·t + d → t = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "When the patrol car sets off the pickup is {v} · {T0} = {d} m ahead. Catch-up: ½·a·t² = v·t + d → t = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "Beim Losfahren ist der Pritschenwagen {v} · {T0} = {d} m voraus. Einholen: ½·a·t² = v·t + d → t = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s."),
            w("Jandarma aracının yolu: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m.", "The patrol car's distance: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m.", "Weg des Streifenwagens: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m."),
          ]),
        },
        { // k5 model değişir: iki araç da durgun kalkar (aK > aL); yetişme anında bağıl hız (iki adım)
          vars: { aK: { values: [2, 2.5, 3, 4] }, aL: { values: [0.5, 1, 1.5] }, t: { values: [6, 8, 10, 12] }, d: "(aK - aL) * t * t / 2" },
          where: ["aK > aL", "d == round(d)", "d <= 250", "(aK - aL) * t == round((aK - aL) * t)", "aK * t <= 40"],
          answer: "(aK - aL) * t", decimals: 0, unit: "m/s",
          distractors: ["aK * t", "(aK + aL) * t", "aL * t", "(aK - aL) * t / 2", "d / 2"],
          figure: (v, f) => onde(f, { eK: FC(f, "otomobil", "car", "Auto"), eL: FC(f, "kamyon", "lorry", "Lkw"), tK: "car", tL: "bus", a: "aK = " + f.$("aK") + " m/s²", v: "aL = " + f.$("aL") + " m/s²", d: v.d, dEt: "d = " + f.$("d") + " m" }),
          text: X((w) => w("Bir kavşakta iki araç da durgun halde bekliyor: otomobil K ile onun {d} m ilerisindeki kamyon L. Yeşil ışıkta ikisi de aynı anda harekete geçiyor; K {aK} m/s², L ise {aL} m/s² sabit ivmeyle hızlanıyor. K, L'ye yetiştiği anda K'nın L'ye göre hızı (hızlarının farkı) kaç m/s'dir?",
            "At a junction two vehicles wait at rest: car K and lorry L, {d} m ahead of it. At the green light both start at the same instant; K accelerates at a constant {aK} m/s² and L at a constant {aL} m/s². At the moment K catches L, what is K's speed relative to L (the difference of their speeds), in m/s?",
            "An einer Kreuzung warten zwei Fahrzeuge in Ruhe: das Auto K und der {d} m vor ihm stehende Lkw L. Bei Grün fahren beide im selben Moment an; K beschleunigt mit konstant {aK} m/s², L mit konstant {aL} m/s². Wie groß ist beim Einholen die Geschwindigkeit von K relativ zu L (Geschwindigkeitsdifferenz) in m/s?")),
          steps: X((w) => [
            w("Yetişme anında K'nın yolu, L'nin yolu ile aradaki mesafenin toplamına eşittir: ½·aK·t² = ½·aL·t² + d → t = √(2d / (aK − aL)) = √(2·{d} / {=aK-aL}) = {t} s.", "At the catch-up K's distance equals L's distance plus the gap: ½·aK·t² = ½·aL·t² + d → t = √(2d / (aK − aL)) = √(2·{d} / {=aK-aL}) = {t} s.", "Beim Einholen ist K's Weg gleich L's Weg plus Abstand: ½·aK·t² = ½·aL·t² + d → t = √(2d / (aK − aL)) = √(2·{d} / {=aK-aL}) = {t} s."),
            w("Hızlar: v_K = {aK}·{t} = {=aK*t} m/s, v_L = {aL}·{t} = {=aL*t} m/s. Bağıl hız = {=aK*t} − {=aL*t} = {=(aK-aL)*t} m/s.", "Speeds: v_K = {aK}·{t} = {=aK*t} m/s, v_L = {aL}·{t} = {=aL*t} m/s. Relative speed = {=aK*t} − {=aL*t} = {=(aK-aL)*t} m/s.", "Geschwindigkeiten: v_K = {aK}·{t} = {=aK*t} m/s, v_L = {aL}·{t} = {=aL*t} m/s. Relativgeschwindigkeit = {=aK*t} − {=aL*t} = {=(aK-aL)*t} m/s."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "hareket-kalkis" (11 | hareket, açık uçlu): önde giden sabit hızlı araca yetişme + v–t grafiği yorumu ----------
  {
    const ortak = { d: "a * t * t / 2 - v * t", te: "v / a" };
    const vv = { a: { values: [1, 2, 3, 4] }, v: { values: [8, 10, 12, 15, 20] }, t: { values: [6, 8, 10, 12, 15, 20] }, ...ortak };
    const wh = { where: ["d > 0", "d == round(d)", "d <= 300", "a * t <= 40", "te == round(te * 2) / 2"] };
    const fgr = (eK, eL, tK, tL) => (v, f) => onde(f, { eK: FC(f, ...eK), eL: FC(f, ...eL), tK, tL, a: "a = " + f.$("a") + " m/s²", v: "v = " + f.$("v") + " m/s", d: v.d, dEt: "d = " + f.$("d") + " m" });
    QB.add({
      id: "yazili-hareket-kalkis-polis", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "hareket-kalkis",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "s", answer: "t", decimals: 0,
          text: L3("Arkadaki K aracı, harekete geçtikten kaç saniye sonra öndeki L aracına yetişir?", "How many seconds after it starts does the rear vehicle K catch up with the front vehicle L?", "Wie viele Sekunden nach dem Anfahren holt das hintere Fahrzeug K das vordere Fahrzeug L ein?"),
          partial: [{ points: 1, text: L3("Yetişme koşulunu doğru yazar: ½·a·t² = v·t + d.", "Writes the catch-up condition correctly: ½·a·t² = v·t + d.", "Schreibt die Einholbedingung richtig auf: ½·a·t² = v·t + d.") }],
          solution: L3("½·{a}·t² = {v}·t + {d} → t = [{v} + √({v}² + 2·{a}·{d})] / {a} = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "½·{a}·t² = {v}·t + {d} → t = [{v} + √({v}² + 2·{a}·{d})] / {a} = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.", "½·{a}·t² = {v}·t + {d} → t = [{v} + √({v}² + 2·{a}·{d})] / {a} = ({v} + {=sqrt(v*v+2*a*d)}) / {a} = {t} s.") },
        { kind: "number", points: 2, unit: "m/s", answer: "a * t", decimals: 0,
          text: L3("K aracı yetiştiği anda hızı kaç m/s'dir?", "What is K's speed at the moment it catches up?", "Wie groß ist die Geschwindigkeit von K im Moment des Einholens?"),
          solution: L3("v_K = a·t = {a} · {t} = {=a*t} m/s.", "v_K = a·t = {a} · {t} = {=a*t} m/s.", "v_K = a·t = {a} · {t} = {=a*t} m/s.") },
        { kind: "number", points: 2, unit: "m", answer: "a * t * t / 2", decimals: 0,
          text: L3("K aracı yetişene kadar kaç m yol alır?", "How far does K travel until it catches up?", "Welche Strecke legt K bis zum Einholen zurück?"),
          solution: L3("x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m.", "x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m.", "x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m.") },
        { kind: "text",
          text: L3("İki aracın hız–zaman grafiklerini aynı eksende nasıl çizersiniz? K ile L'nin hızlarının eşit olduğu anın, yetişme anından neden farklı olduğunu grafik üzerinden açıklayınız.",
            "How would you draw the velocity–time graphs of both vehicles on the same axes? Using the graph, explain why the moment when K and L have equal speeds is different from the moment of catching up.",
            "Wie würdest du die Geschwindigkeit-Zeit-Diagramme beider Fahrzeuge in dasselbe Koordinatensystem zeichnen? Erkläre anhand des Diagramms, warum der Moment gleicher Geschwindigkeit von K und L nicht der Moment des Einholens ist."),
          model: L3("L'nin grafiği {v} m/s'de yatay bir doğrudur; K'nın grafiği orijinden başlayan, eğimi {a} m/s² olan eğik bir doğrudur. Doğrular t = {te} s anında kesişir; bu an hızların eşit olduğu andır ve K hâlâ L'nin gerisindedir, çünkü bu ana kadar K'nın alanı (yolu) L'ninkinden küçüktür. Mesafe en çok bu anda azalmaya başlar. Yetişme, grafiklerin altındaki alanlar farkının başlangıç mesafesine ({d} m) eşit olduğu t = {t} s anında olur; K bu anda L'den daha hızlıdır ({=a*t} m/s > {v} m/s).",
            "L's graph is a horizontal line at {v} m/s; K's graph is a sloping line from the origin with slope {a} m/s². The lines cross at t = {te} s; this is the moment of equal speeds, and K is still behind L, because up to then K's area (distance) is smaller than L's. After this moment the gap starts to shrink. The catch-up happens at t = {t} s, when the difference of the areas under the graphs equals the initial gap ({d} m); K is then faster than L ({=a*t} m/s > {v} m/s).",
            "Der Graph von L ist eine waagerechte Gerade bei {v} m/s; der Graph von K ist eine Ursprungsgerade mit der Steigung {a} m/s². Die Geraden schneiden sich bei t = {te} s; das ist der Moment gleicher Geschwindigkeit, und K liegt noch hinter L, da K's Fläche (Weg) bis dahin kleiner als die von L ist. Danach schrumpft der Abstand. Das Einholen geschieht bei t = {t} s, wenn der Unterschied der Flächen unter den Graphen dem anfänglichen Abstand ({d} m) entspricht; K ist dann schneller als L ({=a*t} m/s > {v} m/s)."),
          rubric: [
            { points: 2, text: L3("L için yatay, K için orijinden başlayan eğik doğru çizer (eğim = ivme).", "Draws a horizontal line for L and a sloping line from the origin for K (slope = acceleration).", "Zeichnet für L eine waagerechte Gerade und für K eine Ursprungsgerade (Steigung = Beschleunigung).") },
            { points: 2, text: L3("Kesişim anını (t = {te} s) hızların eşit olduğu an olarak yorumlar.", "Interprets the crossing (t = {te} s) as the moment of equal speeds.", "Deutet den Schnittpunkt (t = {te} s) als Moment gleicher Geschwindigkeit.") },
            { points: 2, text: L3("Yetişmenin, alanlar farkı = {d} m olduğunda (t = {t} s) gerçekleştiğini ve K'nın o anda daha hızlı olduğunu söyler.", "Says that the catch-up occurs when the difference of the areas = {d} m (t = {t} s) and that K is then faster.", "Sagt, dass das Einholen stattfindet, wenn der Flächenunterschied = {d} m ist (t = {t} s), und dass K dann schneller ist.") },
          ] },
      ],
      scenarios: [
        { // k1 kavşak: polis aracı – otomobil, aynı anda kalkış
          vars: { a: { values: [2, 3, 4] }, v: { values: [10, 15, 20] }, t: { values: [8, 10, 12, 15] }, ...ortak }, where: ["d > 0", "d == round(d)", "d <= 200", "a * t <= 40", "te == round(te * 2) / 2"],
          figure: fgr(["polis aracı", "police car", "Polizeiwagen"], ["otomobil", "car", "Auto"], "car", undefined),
          text: X((w) => w("Bir kavşakta K polis aracı durgun halden {a} m/s² sabit ivmeyle harekete geçiyor; aynı anda polis aracının {d} m ilerisindeki L otomobili {v} m/s sabit hızla geçiyor. Aşağıdaki soruları cevaplayınız.",
            "At a junction police car K starts from rest with a constant acceleration of {a} m/s²; at the same instant car L, {d} m ahead of the police car, drives at a constant {v} m/s. Answer the questions.",
            "An einer Kreuzung fährt der Polizeiwagen K aus der Ruhe mit konstanter Beschleunigung {a} m/s² an; im selben Moment fährt das Auto L, {d} m vor dem Polizeiwagen, mit konstant {v} m/s. Beantworte die Fragen.")),
        },
        { // k2 pist: yarış arabası – servis aracı (yüksek ivme, kısa süre)
          vars: { a: { values: [4, 5] }, v: { values: [10, 15, 20] }, t: { values: [4, 5, 6, 8, 10] }, ...ortak }, where: ["d > 0", "d == round(d)", "d <= 200", "a * t <= 40", "te == round(te * 2) / 2"],
          figure: fgr(["yarış arabası", "race car", "Rennwagen"], ["servis aracı", "service van", "Servicefahrzeug"], "car", "bus"),
          text: X((w) => w("Bir deneme pistinde start çizgisinde bekleyen K yarış arabası, {a} m/s² sabit ivmeyle kalkıyor; aynı anda çizgiden {d} m ilerideki L servis aracı {v} m/s sabit hızla pistte ilerliyor. Aşağıdaki soruları cevaplayınız.",
            "On a test track a race car K waiting at the start line pulls away with a constant {a} m/s²; at the same instant a service van L, {d} m beyond the line, moves along the track at a constant {v} m/s. Answer the questions.",
            "Auf einer Teststrecke fährt der an der Startlinie wartende Rennwagen K mit konstanten {a} m/s² an; im selben Moment fährt ein Servicefahrzeug L, {d} m hinter der Linie, mit konstant {v} m/s über die Strecke. Beantworte die Fragen.")),
        },
        { // k3 kırmızı ışık: kamyon T0 s önce geçmiş, ambulans sonradan kalkıyor (d = v·T0)
          vars: { a: { values: [2, 2.5, 3, 4] }, v: { values: [5, 6, 8, 10, 12] }, t: { values: [6, 8, 10, 12] }, ...ortak, T0: "d / v" }, where: ["d > 0", "d <= 250", "a * t <= 40", "te == round(te * 2) / 2", "T0 == round(T0)", "T0 >= 2", "T0 <= 20"],
          figure: fgr(["ambulans", "ambulance", "Krankenwagen"], ["kamyon", "lorry", "Lkw"], undefined, "bus"),
          text: X((w) => w("Kırmızı ışıkta bekleyen K ambulansının önünden, ışık yanıp sönerken L kamyonu {v} m/s sabit hızla geçiyor. Ambulans, kamyon geçtikten {T0} s sonra durgun halden {a} m/s² sabit ivmeyle kalkıyor; kalkış anında kamyon ambulansın d = {d} m ilerisindedir. Aşağıdaki soruları cevaplayınız.",
            "Lorry L drives past ambulance K, which is waiting at a red light, at a constant {v} m/s. {T0} s after the lorry has passed, the ambulance starts from rest with a constant {a} m/s²; at that instant the lorry is d = {d} m ahead of the ambulance. Answer the questions.",
            "Der Lkw L fährt mit konstant {v} m/s am an einer roten Ampel wartenden Krankenwagen K vorbei. {T0} s nach dem Vorbeifahren fährt der Krankenwagen aus der Ruhe mit konstanten {a} m/s² an; in diesem Moment ist der Lkw d = {d} m vor dem Krankenwagen. Beantworte die Fragen.")),
        },
        { // k4 itfaiye istasyonu: sıkışık trafikte yavaş otobüs, itfaiye aracı gecikmeli çıkıyor (d = v·T0)
          vars: { a: { values: [1, 1.5, 2] }, v: { values: [5, 6, 8] }, t: { values: [10, 12, 16, 18, 20, 24] }, ...ortak, T0: "d / v" }, where: ["d > 0", "d <= 150", "a * t <= 40", "te == round(te * 2) / 2", "T0 == round(T0)", "T0 >= 2", "T0 <= 20"],
          figure: fgr(["itfaiye aracı", "fire engine", "Feuerwehr"], ["otobüs", "bus", "Bus"], undefined, "bus"),
          text: X((w) => w("Sıkışık trafikte {v} m/s sabit hızla ilerleyen L otobüsü, itfaiye istasyonunun önünden geçiyor. Alarm {T0} s sonra çalıyor ve K itfaiye aracı durgun halden {a} m/s² sabit ivmeyle istasyondan çıkıyor; bu anda otobüs d = {d} m ilerdedir. Aşağıdaki soruları cevaplayınız.",
            "In heavy traffic bus L, moving at a constant {v} m/s, passes a fire station. The alarm sounds {T0} s later and fire engine K leaves the station from rest with a constant {a} m/s²; at that moment the bus is d = {d} m ahead. Answer the questions.",
            "Im dichten Verkehr fährt der Bus L mit konstant {v} m/s an einer Feuerwache vorbei. {T0} s später ertönt der Alarm, und das Feuerwehrauto K fährt aus der Ruhe mit konstanten {a} m/s² aus der Wache; in diesem Moment ist der Bus d = {d} m voraus. Beantworte die Fragen.")),
        },
        { // k5 motorlu kurye – minibüs (yüksek ivme, yavaş minibüs), aynı anda kalkış
          vars: { a: { values: [3, 4, 5] }, v: { values: [6, 8, 10, 12] }, t: { values: [4, 5, 6, 8, 9, 10] }, ...ortak }, where: ["d > 0", "d == round(d)", "d <= 120", "a * t <= 40", "te == round(te * 2) / 2"],
          figure: fgr(["kurye", "courier", "Kurier"], ["minibüs", "minibus", "Kleinbus"], "car", "bus"),
          text: X((w) => w("Bir motorlu kurye (K) kırmızı ışıktan durgun halden {a} m/s² sabit ivmeyle kalkıyor; aynı anda {d} m ilerisinde L minibüsü {v} m/s sabit hızla ışığı geçiyor. Aşağıdaki soruları cevaplayınız.",
            "A motorcycle courier (K) pulls away from a red light from rest with a constant {a} m/s²; at the same instant minibus L, {d} m ahead, drives through the light at a constant {v} m/s. Answer the questions.",
            "Ein Motorradkurier (K) fährt an einer roten Ampel aus der Ruhe mit konstanten {a} m/s² an; im selben Moment fährt der Kleinbus L, {d} m voraus, mit konstant {v} m/s durch die Ampel. Beantworte die Fragen.")),
        },
      ],
    });
  }
  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
