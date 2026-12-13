// FİZİK · Hareket (11. sınıf bankası, kolay) — aile-97 (#103): konum–zaman grafiği parabol olan
// sabit ivmeli hareket ve sabit ivmeyle hareket eden uzun cisimler (tren, köprü, tünel).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile97.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Konum–zaman grafiği: x(t) = x0 + v0 t + a t²/2 eğrisi; o: {v0, a, tmax, tIs (işaretli an), xIs etiketi, teget}
  const xtFig = (f, o) => {
    const s = f.svg(340, 210), n = 40, pts = [];
    const x = (t) => o.v0 * t + 0.5 * o.a * t * t;
    let ymax = 0; for (let i = 0; i <= n; i++) { const t = (o.tmax * i) / n; pts.push([t, x(t)]); ymax = Math.max(ymax, x(t)); }
    ymax *= 1.15;
    s.add(f.graph({ x: 64, y: 34, w: 210, h: 140, xmax: o.tmax, ymax, xticks: o.xticks, yticks: o.yticks, fx: o.fx, fy: o.fy, xLabel: "t (s)", yLabel: "x (m)", pts }));
    if (o.teget) { const X = (t) => 64 + (t / o.tmax) * 210, Y = (v) => 34 + 140 - (v / ymax) * 140, t2 = Math.min(o.tmax, (ymax * 0.9) / o.v0); s.add(f.dashed(X(0), Y(0), X(t2), Y(o.v0 * t2))); o.sag = [o.teget].concat(o.sag || []); }
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 22 + 20 * i, t, { a: "end" })));
    return s;
  };
  // Tren ve direk / köprü / tünel (yandan). o: {direk, kopru, tunel, ust: [...], alt}
  const trenFig = (f, o) => {
    const s = f.svg(340, 214), yb = 150, tx = o.tx ?? 40, tw = 150;
    if (o.kopru) { const [k0, k1] = o.kopru; s.add(f.rect(k0, yb + 14, k1 - k0, 22, "liq"), f.line(10, yb + 6, k0, yb + 6, "ln thick"), f.line(k1, yb + 6, 330, yb + 6, "ln thick"), f.rect(k0, yb + 6, k1 - k0, 8, "obj"), f.line(k0, yb + 6, k0, yb + 40, "ln"), f.line(k1, yb + 6, k1, yb + 40, "ln"), f.dimH(k0, k1, yb + 46, o.kopruEt, true)); }
    else s.add(f.line(10, yb + 6, 330, yb + 6, "ln thick"));
    if (o.tunel) s.add(f.rect(o.tunel[0], yb - 62, o.tunel[1] - o.tunel[0], 18, "obj"), f.rect(o.tunel[0], yb - 44, 8, 50, "obj"), f.rect(o.tunel[1] - 8, yb - 44, 8, 50, "obj"), f.dimH(o.tunel[0], o.tunel[1], yb - 70, o.tunelEt));
    for (let k = 0; k < 3; k++) { const x = tx + k * 50; s.add(f.rect(x + 2, yb - 30, 46, 30, "obj", 3), f.circle(x + 12, yb + 1, 5), f.circle(x + 38, yb + 1, 5)); }
    s.add(f.dimH(tx + 2, tx + tw - 2, yb - 40, o.boyEt));
    if (o.direk != null) s.add(f.line(o.direk, yb + 6, o.direk, yb - 58, "ln thick"), f.circle(o.direk, yb - 62, 5, "acc"), f.text(o.direk, yb - 76, FC(f, "direk", "post", "Mast"), { cls: "mut" }));
    if (o.ok) s.add(f.arrow(tx + tw + 4, yb - 16, tx + tw + 34, yb - 16, "acc"), f.text(tx + tw + 20, yb - 28, o.ok, { size: 12 }));
    (o.sag || []).forEach((t, i) => s.add(f.text(332, 20 + 18 * i, t, { a: "end" })));
    return s;
  };

  // ---------- Aile "hareket-xt-parabol" (11 | hareket | kolay) ----------
  QB.add({
    id: "fiz11-hareket-xt-parabol-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "hareket-xt-parabol",
    unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 durgun başlayan, ivme
        vars: { t1: { values: [2, 4, 5] }, x1: { values: [10, 20, 25, 40, 50] } },
        where: ["2 * x1 / (t1 * t1) >= 0.8", "2 * x1 / (t1 * t1) <= 12", tieYok("2 * x1 / (t1 * t1)", 10)],
        answer: "2 * x1 / (t1 * t1)",
        distractors: ["x1 / (t1 * t1)", "x1 / t1", "2 * x1 / t1", "x1 / (2 * t1 * t1)"],
        figure: (v, f) => xtFig(f, { v0: 0, a: (2 * v.x1) / (v.t1 * v.t1), tmax: v.t1 * 1.2, xticks: [v.t1], yticks: [v.x1], fx: (t) => f.n(t), fy: (x) => f.n(x) }),
        text: X((w) => w("Durgun hâlden harekete başlayan bir oyuncak arabanın konum–zaman grafiği şekildeki gibi bir parabol yayıdır. Grafik t = {t1} s anında x = {x1} m noktasından geçtiğine göre arabanın ivmesi kaç m/s²'dir?",
          "A toy car starts from rest and its position–time graph is the parabolic arc shown. The graph passes through x = {x1} m at t = {t1} s. What is the car's acceleration, in m/s²?",
          "Ein Spielzeugauto startet aus der Ruhe; sein Ort-Zeit-Diagramm ist der gezeigte Parabelbogen. Das Diagramm geht bei t = {t1} s durch x = {x1} m. Wie groß ist die Beschleunigung des Autos in m/s²?")),
        steps: X((w) => [
          w("Durgun başlayan sabit ivmeli harekette x = ½·a·t².", "For uniform acceleration from rest x = ½·a·t².", "Bei gleichmäßiger Beschleunigung aus der Ruhe gilt x = ½·a·t²."),
          w("a = 2·{x1}/{t1}² = {=2*x1/(t1*t1):1} m/s².", "a = 2·{x1}/{t1}² = {=2*x1/(t1*t1):1} m/s².", "a = 2·{x1}/{t1}² = {=2*x1/(t1*t1):1} m/s².")]),
      },
      { // k2 tepe noktası: ilk hız
        vars: { t0: { values: [2, 3, 4, 5] }, x0: { values: [6, 9, 12, 15, 20] } },
        where: [tieYok("2 * x0 / t0", 10)],
        answer: "2 * x0 / t0", unit: "m/s",
        distractors: ["x0 / t0", "x0 / (t0 * t0)", "2 * x0 / (t0 * t0)", "4 * x0 / t0"],
        figure: (v, f) => xtFig(f, { v0: (2 * v.x0) / v.t0, a: (-2 * v.x0) / (v.t0 * v.t0), tmax: v.t0 * 1.6, xticks: [v.t0], yticks: [v.x0], fx: (t) => f.n(t), fy: (x) => f.n(x), sag: ["v₀ = ?"] }),
        text: X((w) => w("Düz bir rampada yukarı doğru itilen bir bilye sabit ivmeyle yavaşlıyor. Bilyenin konum–zaman grafiği şekildeki parabol olup tepe noktası (t = {t0} s; x = {x0} m) noktasıdır. Bilyenin t = 0 anındaki hızı kaç m/s'dir?",
          "A marble pushed up a straight ramp slows down with constant acceleration. Its position–time graph is the parabola shown, with its top at (t = {t0} s; x = {x0} m). What was the marble's speed at t = 0, in m/s?",
          "Eine Murmel wird eine gerade Rampe hinaufgestoßen und wird gleichmäßig langsamer. Ihr Ort-Zeit-Diagramm ist die gezeigte Parabel mit dem Scheitel (t = {t0} s; x = {x0} m). Wie groß war die Geschwindigkeit der Murmel bei t = 0 in m/s?")),
        steps: X((w) => [
          w("Tepe noktasında grafiğin eğimi, yani hız sıfırdır. Hız düzgün azaldığından ortalama hız v₀/2'dir.", "At the top the slope of the graph, i.e. the velocity, is zero. The velocity drops uniformly, so the average velocity is v₀/2.", "Am Scheitel ist die Steigung, also die Geschwindigkeit, null. Sie nimmt gleichmäßig ab, die Durchschnittsgeschwindigkeit ist also v₀/2."),
          w("{x0} = (v₀/2)·{t0} → v₀ = {=2*x0/t0:1} m/s.", "{x0} = (v₀/2)·{t0} → v₀ = {=2*x0/t0:1} m/s.", "{x0} = (v₀/2)·{t0} → v₀ = {=2*x0/t0:1} m/s.")]),
      },
      { // k3 başka bir andaki konum
        vars: { t1: { values: [1, 2, 3] }, x1: { values: [2, 3, 4, 5] }, kk: { values: [2, 3] }, t2: "kk * t1" },
        answer: "x1 * kk * kk", unit: "m", decimals: 0,
        distractors: ["x1 * kk", "x1 * kk * kk * kk", "x1 * (kk * kk - 1)", "2 * x1 * kk"],
        figure: (v, f) => xtFig(f, { v0: 0, a: (2 * v.x1) / (v.t1 * v.t1), tmax: v.t2 * 1.1, xticks: [v.t1, v.t2], yticks: [v.x1], fx: (t) => f.n(t), fy: (x) => f.n(x), sag: ["t = " + v.t2 + " s → x = ?"] }),
        text: X((w) => w("Bir koşu bandının ucundan bırakılan küçük bir top, durgun hâlden sabit ivmeyle hızlanıyor; konum–zaman grafiği şekildeki parabol yayıdır. Top t = {t1} s'de x = {x1} m'de olduğuna göre t = {t2} s'de kaç metrededir?",
          "A small ball released at the end of a treadmill speeds up from rest with constant acceleration; its position–time graph is the parabolic arc shown. The ball is at x = {x1} m at t = {t1} s. Where is it at t = {t2} s, in metres?",
          "Eine kleine Kugel, am Ende eines Laufbands losgelassen, wird aus der Ruhe gleichmäßig schneller; ihr Ort-Zeit-Diagramm ist der gezeigte Parabelbogen. Bei t = {t1} s ist sie bei x = {x1} m. Wo ist sie bei t = {t2} s in Metern?")),
        steps: X((w) => [
          w("Durgun başlayınca x ∝ t²: süre {kk} katına çıkarsa konum {=kk*kk} katına çıkar.", "From rest x ∝ t²: multiplying the time by {kk} multiplies the position by {=kk*kk}.", "Aus der Ruhe gilt x ∝ t²: das {kk}-Fache der Zeit gibt das {=kk*kk}-Fache des Ortes."),
          w("x = {x1}·{=kk*kk} = {=x1*kk*kk} m.", "x = {x1}·{=kk*kk} = {=x1*kk*kk} m.", "x = {x1}·{=kk*kk} = {=x1*kk*kk} m.")]),
      },
      { // k4 belli andaki hız
        vars: { t1: { values: [2, 4, 5] }, x1: { values: [8, 10, 20, 30, 40] } },
        where: [tieYok("2 * x1 / t1", 10)],
        answer: "2 * x1 / t1", unit: "m/s",
        distractors: ["x1 / t1", "2 * x1 / (t1 * t1)", "x1 / (2 * t1)", "x1 * t1"],
        figure: (v, f) => xtFig(f, { v0: 0, a: (2 * v.x1) / (v.t1 * v.t1), tmax: v.t1 * 1.2, xticks: [v.t1], yticks: [v.x1], fx: (t) => f.n(t), fy: (x) => f.n(x), sag: ["v(" + v.t1 + " s) = ?"] }),
        text: X((w) => w("Bir bisikletli trafik ışığında durgun hâlden sabit ivmeyle harekete geçiyor. Konum–zaman grafiği şekildeki parabol yayı olup t = {t1} s anında x = {x1} m'dir. Bisikletlinin t = {t1} s anındaki hızı kaç m/s'dir?",
          "A cyclist sets off from rest at a traffic light with constant acceleration. The position–time graph is the parabolic arc shown, with x = {x1} m at t = {t1} s. What is the cyclist's speed at t = {t1} s, in m/s?",
          "Ein Radfahrer fährt an einer Ampel aus der Ruhe gleichmäßig beschleunigt an. Das Ort-Zeit-Diagramm ist der gezeigte Parabelbogen mit x = {x1} m bei t = {t1} s. Wie groß ist seine Geschwindigkeit bei t = {t1} s in m/s?")),
        steps: X((w) => [
          w("0–{t1} s arasında ortalama hız {x1}/{t1} = {=x1/t1:1} m/s; durgun başlayıp düzgün hızlandığı için bu, son hızın yarısıdır.", "The average speed over 0–{t1} s is {x1}/{t1} = {=x1/t1:1} m/s; starting from rest with uniform speed-up, this is half the final speed.", "Die Durchschnittsgeschwindigkeit in 0–{t1} s ist {x1}/{t1} = {=x1/t1:1} m/s; aus der Ruhe gleichmäßig beschleunigt ist das die Hälfte der Endgeschwindigkeit."),
          w("v = 2·{=x1/t1:1} = {=2*x1/t1:1} m/s.", "v = 2·{=x1/t1:1} = {=2*x1/t1:1} m/s.", "v = 2·{=x1/t1:1} = {=2*x1/t1:1} m/s.")]),
      },
      { // k5 ilk hız bilinen, ivme
        vars: { v0: { values: [2, 3, 4] }, t1: { values: [2, 4] }, x1: { values: [12, 16, 20, 24, 32] } },
        where: ["x1 - v0 * t1 >= 2", tieYok("2 * (x1 - v0 * t1) / (t1 * t1)", 10)],
        answer: "2 * (x1 - v0 * t1) / (t1 * t1)",
        distractors: ["2 * x1 / (t1 * t1)", "(x1 - v0 * t1) / (t1 * t1)", "(x1 / t1 - v0) / t1 * 4", "(x1 - v0 * t1) / t1"],
        figure: (v, f) => xtFig(f, { v0: v.v0, a: (2 * (v.x1 - v.v0 * v.t1)) / (v.t1 * v.t1), tmax: v.t1 * 1.15, xticks: [v.t1], yticks: [v.x1], fx: (t) => f.n(t), fy: (x) => f.n(x), teget: FC(f, "kesikli teğetin eğimi: ", "slope of dashed tangent: ", "Steigung der Tangente: ") + v.v0 + " m/s" }),
        text: X((w) => w("Bir araç t = 0 anında {v0} m/s hızla geçerken sabit ivmeyle hızlanmaya başlıyor. Konum–zaman grafiği şekildeki parabol yayıdır; grafiğin t = 0'daki teğetinin eğimi {v0} m/s'dir ve grafik t = {t1} s'de x = {x1} m'den geçer. Aracın ivmesi kaç m/s²'dir?",
          "A vehicle passes with a speed of {v0} m/s at t = 0 and starts to speed up with constant acceleration. Its position–time graph is the parabolic arc shown; the tangent at t = 0 has a slope of {v0} m/s and the graph passes through x = {x1} m at t = {t1} s. What is the acceleration, in m/s²?",
          "Ein Fahrzeug fährt bei t = 0 mit {v0} m/s vorbei und beschleunigt gleichmäßig. Sein Ort-Zeit-Diagramm ist der gezeigte Parabelbogen; die Tangente bei t = 0 hat die Steigung {v0} m/s, und das Diagramm geht bei t = {t1} s durch x = {x1} m. Wie groß ist die Beschleunigung in m/s²?")),
        steps: X((w) => [
          w("x = v₀·t + ½·a·t² → {x1} = {v0}·{t1} + ½·a·{t1}².", "x = v₀·t + ½·a·t² → {x1} = {v0}·{t1} + ½·a·{t1}².", "x = v₀·t + ½·a·t² → {x1} = {v0}·{t1} + ½·a·{t1}²."),
          w("a = 2·({x1} − {=v0*t1})/{=t1*t1} = {=2*(x1-v0*t1)/(t1*t1):1} m/s².", "a = 2·({x1} − {=v0*t1})/{=t1*t1} = {=2*(x1-v0*t1)/(t1*t1):1} m/s².", "a = 2·({x1} − {=v0*t1})/{=t1*t1} = {=2*(x1-v0*t1)/(t1*t1):1} m/s².")]),
      },
    ],
  });

  // ---------- Aile "hareket-ivmeli-uzun-cisim" (11 | hareket | kolay) ----------
  QB.add({
    id: "fiz11-hareket-ivmeli-uzun-cisim-kolay", subject: "fizik", topic: "hareket", grade: 11, level: 1,
    aile: "hareket-ivmeli-uzun-cisim",
    unit: "s", decimals: 1,
    scenarios: [
      { // k1 direğin önünden geçiş süresi
        vars: { L: { values: [50, 72, 100, 128, 162] }, a: { values: [0.5, 1, 2, 4] } },
        where: ["sqrt(2 * L / a) <= 26", tieYok("sqrt(2 * L / a)", 10)],
        answer: "sqrt(2 * L / a)",
        distractors: ["sqrt(L / a)", "2 * L / a", "L / a", "sqrt(L / (2 * a))"],
        figure: (v, f) => trenFig(f, { tx: 120, direk: 120, boyEt: "L = " + v.L + " m", ok: "a", sag: ["a = " + f.n(v.a) + " m/s²", "v₀ = 0", "t = ?"] }),
        text: X((w) => w("Boyu {L} m olan bir tren, ön ucu bir direğin hizasındayken durgun hâlden {a} m/s² sabit ivmeyle harekete başlıyor. Trenin arka ucu kaç saniye sonra direğin hizasından geçer?",
          "A train {L} m long starts from rest with a constant acceleration of {a} m/s² while its front is level with a post. After how many seconds does the rear of the train pass the post?",
          "Ein {L} m langer Zug fährt aus der Ruhe mit der konstanten Beschleunigung {a} m/s² an, während seine Spitze auf Höhe eines Mastes steht. Nach wie vielen Sekunden passiert das Zugende den Mast?")),
        steps: X((w) => [
          w("Arka uç direğe gelene kadar tren kendi boyu kadar yol alır: {L} = ½·{a}·t².", "Until the rear reaches the post the train moves its own length: {L} = ½·{a}·t².", "Bis das Ende den Mast erreicht, legt der Zug seine eigene Länge zurück: {L} = ½·{a}·t²."),
          w("t = √(2·{L}/{a}) = {=sqrt(2*L/a):1} s.", "t = √(2·{L}/{a}) = {=sqrt(2*L/a):1} s.", "t = √(2·{L}/{a}) = {=sqrt(2*L/a):1} s.")]),
      },
      { // k2 arka uç geçerken hız
        vars: { L: { values: [50, 64, 81, 100, 144] }, a: { values: [0.5, 1, 2] } },
        where: [tieYok("sqrt(2 * a * L)", 10)],
        answer: "sqrt(2 * a * L)", unit: "m/s",
        distractors: ["sqrt(a * L)", "2 * a * L", "a * L", "sqrt(a * L / 2)"],
        figure: (v, f) => trenFig(f, { tx: 120, direk: 120, boyEt: "L = " + v.L + " m", ok: "a", sag: ["a = " + f.n(v.a) + " m/s²", "v₀ = 0", FC(f, "arka uç: v = ?", "rear: v = ?", "Ende: v = ?")] }),
        text: X((w) => w("Ön ucu bir sinyal direğinin hizasında duran {L} m uzunluğundaki bir metro treni, {a} m/s² sabit ivmeyle kalkıyor. Trenin arka ucu direğin hizasından geçerken treninin hızı kaç m/s'dir?",
          "A metro train {L} m long stands with its front level with a signal post and pulls away with a constant acceleration of {a} m/s². What is the train's speed, in m/s, as its rear passes the post?",
          "Eine {L} m lange U-Bahn steht mit der Spitze auf Höhe eines Signalmastes und fährt mit {a} m/s² gleichmäßig beschleunigt an. Wie schnell ist der Zug in m/s, wenn sein Ende den Mast passiert?")),
        steps: X((w) => [
          w("Bu sürede tren {L} m yol alır: v² = 2·a·L.", "Meanwhile the train covers {L} m: v² = 2·a·L.", "Dabei legt der Zug {L} m zurück: v² = 2·a·L."),
          w("v = √(2·{a}·{L}) = {=sqrt(2*a*L):1} m/s.", "v = √(2·{a}·{L}) = {=sqrt(2*a*L):1} m/s.", "v = √(2·{a}·{L}) = {=sqrt(2*a*L):1} m/s.")]),
      },
      { // k3 köprü uzunluğu
        vars: { L: { values: [60, 80, 100] }, v0: { values: [10, 12, 15] }, a: { values: [0.5, 1] }, t: { values: [10, 12, 16, 20] } },
        where: ["v0 * t + 0.5 * a * t * t - L >= 40"],
        answer: "v0 * t + 0.5 * a * t * t - L", unit: "m", decimals: 0,
        distractors: ["v0 * t + 0.5 * a * t * t", "v0 * t + 0.5 * a * t * t + L", "v0 * t - L", "v0 * t + a * t * t - L"],
        figure: (v, f) => trenFig(f, { tx: 18, kopru: [168, 318], kopruEt: FC(f, "köprü = ?", "bridge = ?", "Brücke = ?"), boyEt: "L = " + v.L + " m", ok: "a", sag: ["v₀ = " + v.v0 + " m/s, a = " + f.n(v.a) + " m/s²"] }),
        text: X((w) => w("Boyu {L} m olan bir tren, ön ucu bir köprünün başına geldiği anda {v0} m/s hızla gidiyor ve {a} m/s² sabit ivmeyle hızlanmaya başlıyor. Ön ucun köprüye girdiği andan arka ucun köprüden çıktığı ana kadar {t} s geçtiğine göre köprü kaç metredir?",
          "A train {L} m long is moving at {v0} m/s when its front reaches the start of a bridge, and it then speeds up with a constant acceleration of {a} m/s². From the moment the front enters the bridge until the rear leaves it, {t} s pass. How long is the bridge, in metres?",
          "Ein {L} m langer Zug fährt mit {v0} m/s, als seine Spitze den Anfang einer Brücke erreicht, und beschleunigt dann gleichmäßig mit {a} m/s². Vom Einfahren der Spitze bis zum Verlassen des Zugendes vergehen {t} s. Wie lang ist die Brücke in Metern?")),
        steps: X((w) => [
          w("Bu sürede trenin aldığı yol: {v0}·{t} + ½·{a}·{t}² = {=v0*t+0.5*a*t*t} m.", "Distance covered in this time: {v0}·{t} + ½·{a}·{t}² = {=v0*t+0.5*a*t*t} m.", "In dieser Zeit zurückgelegter Weg: {v0}·{t} + ½·{a}·{t}² = {=v0*t+0.5*a*t*t} m."),
          w("Bu yol köprü + tren boyudur: köprü = {=v0*t+0.5*a*t*t} − {L} = {=v0*t+0.5*a*t*t-L} m.", "This distance is bridge + train: bridge = {=v0*t+0.5*a*t*t} − {L} = {=v0*t+0.5*a*t*t-L} m.", "Dieser Weg ist Brücke + Zug: Brücke = {=v0*t+0.5*a*t*t} − {L} = {=v0*t+0.5*a*t*t-L} m.")]),
      },
      { // k4 tünelden çıkarken durma
        vars: { L: { values: [40, 60, 80] }, T: { values: [100, 140, 160, 200] }, v0: { values: [12, 14, 16, 20] } },
        where: ["v0 * v0 / (2 * (L + T)) >= 0.25", tieYok("v0 * v0 / (2 * (L + T))", 100)],
        answer: "v0 * v0 / (2 * (L + T))", unit: "m/s²", decimals: 2,
        distractors: ["v0 * v0 / (2 * T)", "v0 * v0 / (L + T)", "v0 * v0 / (2 * L)", "v0 / (L + T)"],
        figure: (v, f) => trenFig(f, { tx: 18, tunel: [168, 318], tunelEt: "T = " + v.T + " m", boyEt: "L = " + v.L + " m", ok: "v₀", sag: [] }),
        text: X((w) => w("Boyu {L} m olan bir yük treni, ön ucu {T} m uzunluğundaki bir tünelin girişine geldiğinde {v0} m/s hızla gidiyor ve frene basılıyor. Tren sabit ivmeyle yavaşlayıp tam arka ucu tünelden çıktığı anda duruyor. Trenin yavaşlama ivmesinin büyüklüğü kaç m/s²'dir?",
          "A freight train {L} m long is moving at {v0} m/s when its front reaches the entrance of a tunnel {T} m long, and the brakes are applied. It slows down uniformly and stops just as its rear leaves the tunnel. What is the magnitude of its deceleration, in m/s²?",
          "Ein {L} m langer Güterzug fährt mit {v0} m/s, als seine Spitze den Eingang eines {T} m langen Tunnels erreicht, und es wird gebremst. Er wird gleichmäßig langsamer und hält genau, als sein Ende den Tunnel verlässt. Wie groß ist der Betrag seiner Verzögerung in m/s²?")),
        steps: X((w) => [
          w("Duruncaya kadar alınan yol tünel + tren boyudur: {T} + {L} = {=T+L} m.", "The stopping distance is tunnel + train: {T} + {L} = {=T+L} m.", "Der Bremsweg ist Tunnel + Zug: {T} + {L} = {=T+L} m."),
          w("0 = {v0}² − 2·a·{=T+L} → a = {=v0*v0/(2*(L+T)):2} m/s².", "0 = {v0}² − 2·a·{=T+L} → a = {=v0*v0/(2*(L+T)):2} m/s².", "0 = {v0}² − 2·a·{=T+L} → a = {=v0*v0/(2*(L+T)):2} m/s².")]),
      },
      { // k5 iki uçtaki hızlardan ivme
        vars: { L: { values: [50, 75, 100, 125] }, v1: { values: [5, 10, 15] }, v2: { values: [15, 20, 25] } },
        where: ["v2 > v1 + 4", tieYok("(v2 * v2 - v1 * v1) / (2 * L)", 100)],
        answer: "(v2 * v2 - v1 * v1) / (2 * L)", unit: "m/s²", decimals: 2,
        distractors: ["(v2 - v1) * (v2 - v1) / (2 * L)", "(v2 * v2 - v1 * v1) / L", "(v2 - v1) / L", "(v2 * v2 + v1 * v1) / (2 * L)"],
        figure: (v, f) => trenFig(f, { tx: 120, direk: 120, boyEt: "L = " + v.L + " m", ok: "a", sag: [FC(f, "ön uç: ", "front: ", "Spitze: ") + v.v1 + " m/s", FC(f, "arka uç: ", "rear: ", "Ende: ") + v.v2 + " m/s"] }),
        text: X((w) => w("Sabit ivmeyle hızlanan {L} m uzunluğundaki bir trenin ön ucu bir direğin önünden {v1} m/s hızla, arka ucu aynı direğin önünden {v2} m/s hızla geçiyor. Trenin ivmesi kaç m/s²'dir?",
          "A train {L} m long speeds up with constant acceleration. Its front passes a post at {v1} m/s and its rear passes the same post at {v2} m/s. What is the train's acceleration, in m/s²?",
          "Ein {L} m langer Zug beschleunigt gleichmäßig. Seine Spitze passiert einen Mast mit {v1} m/s, sein Ende denselben Mast mit {v2} m/s. Wie groß ist die Beschleunigung des Zuges in m/s²?")),
        steps: X((w) => [
          w("İki an arasında tren kendi boyu kadar, {L} m yol alır: {v2}² = {v1}² + 2·a·{L}.", "Between the two moments the train moves its own length, {L} m: {v2}² = {v1}² + 2·a·{L}.", "Zwischen beiden Zeitpunkten legt der Zug seine Länge zurück, {L} m: {v2}² = {v1}² + 2·a·{L}."),
          w("a = ({=v2*v2} − {=v1*v1})/{=2*L} = {=(v2*v2-v1*v1)/(2*L):2} m/s².", "a = ({=v2*v2} − {=v1*v1})/{=2*L} = {=(v2*v2-v1*v1)/(2*L):2} m/s².", "a = ({=v2*v2} − {=v1*v1})/{=2*L} = {=(v2*v2-v1*v1)/(2*L):2} m/s².")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
