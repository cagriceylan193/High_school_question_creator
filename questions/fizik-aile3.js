// FİZİK · Soru aileleri 3 (K7 parti 2) — 11. sınıf hareket (serbest düşme, bağıl hareket, farklı gezegenlerde düşme).
// Aile = aynı düzenek, farklı soru (kolay → orta → zor); aynı `aile` alanını taşıyan kalıplar aynı v2 testine birlikte girmez.
//   serbest-dusme-temel (11|hareket):   fiz11-serbest-dusme-yukseklikten-sure-hiz (kolay), fiz11-serbest-dusme-ters-yukseklik (orta), fiz11-serbest-dusme-iki-durum (zor)
//   bagil-hareket-dogru (11|hareket):   fiz11-bagil-hareket-hiz-toplama (kolay), fiz11-bagil-hareket-ters-hiz (orta), fiz11-bagil-hareket-gidis-donus-gecis (zor)
//   dusme-gezegen (11|hareket):         fiz11-dusme-gezegen-sure-hiz (kolay), fiz11-dusme-gezegen-g-bulma (orta), fiz11-dusme-gezegen-iki-ortam (zor)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js, tools/solvers-aile3.js içindeki bağımsız benzetimle yeniden hesaplar. Aksi belirtilmedikçe g = 10 m/s², hava direnci önemsiz.
(function () {
  "use strict";
  const TX = (tr, en, de) => ({ tr, en, de });
  // ST([tr, en, de], …): adım dizisi; tek elemanlı adım üç dilde aynıdır (yalnız sayı/formül)
  const ST = (...a) => ({ tr: a.map((x) => x[0]), en: a.map((x) => x[1] || x[0]), de: a.map((x) => x[2] || x[0]) });
  const add = (topic, grade, t) => QB.add({ subject: "fizik", topic, grade, ...t });
  const FC = (f, tr, en, de) => f.t({ tr, en, de });
  const GV = "g = 10 m/s²";

  // ---------- ortak şekil parçaları ----------
  // Düşey bırakma sahnesi: o = {tur: bina|kopru|ucurum|kule|dron, ad (nesne türü), hl (yükseklik etiketi), vl (zemin yanı etiket), hp (piksel yükseklik), ek: [...]}
  function dusFig(f, o) {
    const s = f.svg(300, 156), gy = 142, hp = o.hp || 96, bx = 150, ox = bx - 26, oy = gy - hp - 4;
    let top = gy - hp;
    if (o.tur === "kopru") {
      top = gy - hp;
      s.add(f.su(10, 290, gy), f.rect(40, top, 220, 6, "obj"), f.rect(60, top + 6, 8, hp - 6, "obj"), f.rect(232, top + 6, 8, hp - 6, "obj"));
    } else {
      s.add(f.ground(10, 290, gy));
      if (o.tur === "bina") s.add(f.rect(bx, top, 66, hp, "obj"), [0, 1, 2].map((i) => f.rect(bx + 10 + i * 20, top + 10, 10, 12, "ghost")).join(""));
      else if (o.tur === "ucurum") s.add(f.poly([[10, gy], [10, top], [bx, top], [bx, gy]], "obj"));
      else if (o.tur === "kule") s.add(f.kule(bx + 8, top, gy));
      else if (o.tur === "dron") s.add(f.dron(bx - 15, top - 6, ""));
    }
    const cx = o.tur === "kopru" ? 150 : bx - 15, yTop = o.tur === "dron" ? top + 10 : top - 24;
    s.add(f.nesne(o.ad || "ball", cx - 11, yTop, 22, 22, ""));
    s.add(f.dashed(cx, yTop + 22, cx, gy - 12), f.arrow(cx, gy - 40, cx, gy - 14, "acc", 8));
    if (o.hl) s.add(f.dimV(o.tur === "kopru" ? 100 : bx - 62, yTop + 22, gy, o.hl, true, true));
    if (o.vl) s.add(f.text(cx + 10, gy - 28, o.vl, { a: "start", cls: "b", halo: true }));
    for (const p of o.ek || []) s.add(p);
    return s;
  }

  // =============== AİLE: serbest-dusme-temel (11 | hareket) ===============
  const A_SD = "serbest-dusme-temel";
  const sd = (level, t) => add("hareket", 11, { aile: A_SD, level, outcome: "FİZ.11.1.1", ...t });

  // ---------- 1) Kolay: yükseklikten süre / hız ----------
  sd(1, {
    id: "fiz11-serbest-dusme-yukseklikten-sure-hiz", unit: "s", decimals: 0,
    scenarios: [
      { // k1 yükseklik → süre
        vars: { h: { values: [5, 20, 45, 80, 125, 180] } },
        answer: "sqrt(h / 5)", unit: "s",
        distractors: ["sqrt(h / 10)", "h / 5", "sqrt(2 * h)", "2 * sqrt(h / 5)", "sqrt(h / 20)"],
        figure: (v, f) => dusFig(f, { tur: "bina", ad: "stone", hl: "h = " + f.$("h") + " m", vl: "t = ?" }),
        text: TX("Yüksekliği {h} m olan bir inşaat iskelesinin tepesinden bir çekiç serbest bırakılıyor. Çekiç, yere kaç saniyede ulaşır? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A hammer is released from the top of a construction scaffold {h} m high. In how many seconds does the hammer reach the ground? (Air resistance is negligible, g = 10 m/s²)",
          "Von der Spitze eines {h} m hohen Baugerüsts wird ein Hammer losgelassen. Nach wie vielen Sekunden erreicht der Hammer den Boden? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Serbest düşmede ilk hız sıfırdır: h = ½·g·t² ve g = 10 m/s².", "In free fall the initial speed is zero: h = ½·g·t² with g = 10 m/s².", "Beim freien Fall ist die Anfangsgeschwindigkeit null: h = ½·g·t² mit g = 10 m/s²."],
          ["t = √(2h / g) = √(2 · {h} / 10) = √{=h/5:0} = {=sqrt(h/5):0} s."]),
      },
      { // k2 yükseklik → çarpma hızı
        vars: { h: { values: [5, 20, 45, 80, 125, 180] } },
        answer: "sqrt(20 * h)", unit: "m/s",
        distractors: ["sqrt(10 * h)", "20 * h", "2 * sqrt(20 * h)", "sqrt(5 * h)", "h / 2"],
        figure: (v, f) => dusFig(f, { tur: "kopru", ad: "rock", hl: "h = " + f.$("h") + " m", vl: "v = ?", hp: 92 }),
        text: TX("Bir nehrin üzerindeki köprüden, su yüzünden {h} m yukarıda duran bir çocuk elindeki taşı serbest bırakıyor. Taş, suya kaç m/s hızla çarpar? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A child standing on a bridge {h} m above the surface of a river lets go of a stone. At what speed, in m/s, does the stone hit the water? (Air resistance is negligible, g = 10 m/s²)",
          "Ein Kind steht auf einer Brücke {h} m über der Wasseroberfläche eines Flusses und lässt einen Stein los. Mit welcher Geschwindigkeit in m/s trifft der Stein auf das Wasser? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Zamansız hız bağıntısı: v² = 2·g·h (ilk hız sıfır).", "Time-independent relation: v² = 2·g·h (zero initial speed).", "Zeitfreie Beziehung: v² = 2·g·h (Anfangsgeschwindigkeit null)."],
          ["v = √(2 · 10 · {h}) = √{=20*h:0} = {=sqrt(20*h):0} m/s."]),
      },
      { // k3 süre → yükseklik
        vars: { t: { values: [1, 2, 3, 4, 5, 6] } },
        answer: "5 * t * t", unit: "m",
        distractors: ["10 * t * t", "5 * t", "10 * t", "2.5 * t * t", "t * t / 5"],
        figure: (v, f) => dusFig(f, { tur: "ucurum", ad: "rock", hl: "h = ?", vl: "t = " + f.$("t") + " s", hp: 100 }),
        text: TX("Bir uçurumun kenarından serbest bırakılan taş, {t} s sonra yere çarpıyor. Uçurumun yüksekliği kaç m'dir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A stone released from the edge of a cliff hits the ground {t} s later. How high is the cliff, in m? (Air resistance is negligible, g = 10 m/s²)",
          "Ein vom Rand einer Klippe losgelassener Stein schlägt {t} s später am Boden auf. Wie hoch ist die Klippe in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Serbest düşmede alınan yol h = ½·g·t² bağıntısıyla bulunur."], ["h = ½ · 10 · {t}² = 5 · {=t*t:0} = {=5*t*t:0} m."]),
      },
      { // k4 süre → hız
        vars: { t: { values: [1, 2, 3, 4, 5, 6] } },
        answer: "10 * t", unit: "m/s",
        distractors: ["5 * t", "5 * t * t", "10 * t * t", "20 * t", "t / 10"],
        figure: (v, f) => dusFig(f, { tur: "dron", ad: "parcel", vl: "t = " + f.$("t") + " s", ek: [f.text(214, 30, "v = ?", { cls: "b", halo: true })] }),
        text: TX("Havada asılı duran bir dronun taşıdığı paket serbest bırakılıyor. Paket {t} s düştükten sonra hızı kaç m/s olur? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A parcel carried by a hovering drone is released. What is its speed, in m/s, after it has fallen for {t} s? (Air resistance is negligible, g = 10 m/s²)",
          "Ein Paket, das eine schwebende Drohne trägt, wird losgelassen. Welche Geschwindigkeit in m/s hat es nach {t} s Fall? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Serbest düşmede hız v = g·t ile artar (ilk hız sıfır)."], ["v = 10 · {t} = {=10*t:0} m/s."]),
      },
      { // k5 hız → süre
        vars: { v: { values: [10, 20, 30, 40, 50, 60] } },
        answer: "v / 10", unit: "s",
        distractors: ["v / 5", "10 * v", "v * v / 10", "v / 20", "sqrt(v / 5)"],
        figure: (v, f) => dusFig(f, { tur: "kule", ad: "ball", vl: "v = " + f.$("v") + " m/s", ek: [f.text(240, 30, "t = ?", { cls: "b", halo: true })] }),
        text: TX("Bir kuleden serbest bırakılan top, hızı {v} m/s olana kadar kaç saniye düşmüş olur? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A ball released from a tower falls for how many seconds before its speed reaches {v} m/s? (Air resistance is negligible, g = 10 m/s²)",
          "Ein von einem Turm losgelassener Ball fällt wie viele Sekunden, bis seine Geschwindigkeit {v} m/s erreicht? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["v = g·t bağıntısından t = v / g bulunur."], ["t = {v} / 10 = {=v/10:0} s."]),
      },
    ],
  });

  // ---------- 2) Orta: ters soru ----------
  sd(2, {
    id: "fiz11-serbest-dusme-ters-yukseklik", unit: "m", decimals: 0,
    scenarios: [
      { // k1 çarpma hızı → yükseklik
        vars: { v: { values: [10, 20, 30, 40, 50] } },
        answer: "v * v / 20", unit: "m",
        distractors: ["v * v / 10", "v / 10", "v * v / 40", "v * v", "v / 20"],
        figure: (v, f) => dusFig(f, { tur: "kule", ad: "weight", hl: "h = ?", vl: "v = " + f.$("v") + " m/s" }),
        text: TX("Bir yükseklikten serbest bırakılan çelik bilye yere {v} m/s hızla çarpıyor. Bilyenin bırakıldığı yer, yerden kaç m yüksektedir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A steel ball released from some height hits the ground at {v} m/s. How high above the ground was it released, in m? (Air resistance is negligible, g = 10 m/s²)",
          "Eine aus einer Höhe losgelassene Stahlkugel schlägt mit {v} m/s am Boden auf. In welcher Höhe in m wurde sie losgelassen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["v² = 2·g·h bağıntısından h = v² / (2g) bulunur."], ["h = {v}² / (2 · 10) = {=v*v:0} / 20 = {=v*v/20:0} m."]),
      },
      { // k2 yüksekliğin yarısında hız
        vars: { h: { values: [10, 40, 90, 160, 250] } },
        answer: "sqrt(10 * h)", unit: "m/s",
        distractors: ["sqrt(20 * h)", "sqrt(5 * h)", "10 * h", "sqrt(h)", "2 * sqrt(10 * h)"],
        figure: (v, f) => dusFig(f, { tur: "bina", ad: "stone", hl: "h = " + f.$("h") + " m", vl: "v = ?", ek: [f.dashed(60, 94, 150, 94), f.text(150, 85, "h/2", { cls: "mut", a: "end", halo: true })] }),
        text: TX("{h} m yüksekliğindeki bir binanın çatısından bir taş serbest bırakılıyor. Taş, bırakıldığı yerle yer arasındaki yüksekliğin tam ortasından geçerken hızı kaç m/s'dir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A stone is released from the roof of a {h} m high building. What is its speed, in m/s, as it passes the point halfway between the release point and the ground? (Air resistance is negligible, g = 10 m/s²)",
          "Von einem {h} m hohen Dach wird ein Stein losgelassen. Welche Geschwindigkeit in m/s hat er, wenn er die Mitte zwischen Abwurfstelle und Boden passiert? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Yarı yükseklikte alınan yol h/2 = {=h/2:0} m olduğundan v² = 2·g·(h/2) = g·h."], ["v = √(10 · {h}) = √{=10*h:0} = {=sqrt(10*h):0} m/s."]),
      },
      { // k3 yerden y yükseklikte hız verilmiş → bırakıldığı yükseklik
        vars: { y: { values: [15, 20, 30, 35, 40] }, v: { values: [10, 20, 30] } },
        answer: "y + v * v / 20", unit: "m",
        distractors: ["v * v / 20", "y + v * v / 10", "abs(y - v * v / 20)", "y + v / 2", "y + v * v / 40"],
        figure: (v, f) => dusFig(f, { tur: "ucurum", ad: "ball", hl: "H = ?", ek: [f.dashed(150, 142 - 38, 220, 142 - 38), f.dimV(224, 142 - 38, 142, "y = " + f.$("y") + " m", false, true), f.text(168, 142 - 50, "v = " + f.$("v") + " m/s", { a: "start", cls: "b", halo: true })] }),
        text: TX("Serbest bırakılan bir cisim, yerden {y} m yükseklikteki bir noktadan {v} m/s hızla geçiyor. Cismin bırakıldığı nokta yerden kaç m yüksektedir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A freely released object passes a point {y} m above the ground at a speed of {v} m/s. How high above the ground was the object released, in m? (Air resistance is negligible, g = 10 m/s²)",
          "Ein losgelassener Körper passiert einen Punkt {y} m über dem Boden mit {v} m/s. In welcher Höhe in m über dem Boden wurde er losgelassen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Bırakıldığı noktadan o noktaya kadar düşülen yol: v² = 2·g·x → x = {v}² / 20 = {=v*v/20:0} m."], ["Bırakılma yüksekliği = {y} + {=v*v/20:0} = {=y+v*v/20:0} m.", "Release height = {y} + {=v*v/20:0} = {=y+v*v/20:0} m.", "Abwurfhöhe = {y} + {=v*v/20:0} = {=y+v*v/20:0} m."]),
      },
      { // k4 düşme süresi → süre yarısında yerden yükseklik
        vars: { t: { values: [2, 4, 6, 8] } },
        answer: "3.75 * t * t", unit: "m",
        distractors: ["1.25 * t * t", "5 * t * t", "2.5 * t * t", "1.875 * t * t", "7.5 * t * t"],
        figure: (v, f) => dusFig(f, { tur: "kule", ad: "stone", hl: "h = ?", vl: "T = " + f.$("t") + " s", ek: [f.dashed(60, 98, 190, 98), f.text(34, 98, "T/2", { cls: "mut", halo: true })] }),
        text: TX("Bir kuleden serbest bırakılan taş, yere {t} s'de çarpıyor. Taşın bırakıldıktan sonra {=t/2:0} s geçtiği anda yerden yüksekliği kaç m'dir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A stone released from a tower hits the ground after {t} s. How high above the ground is it {=t/2:0} s after being released, in m? (Air resistance is negligible, g = 10 m/s²)",
          "Ein von einem Turm losgelassener Stein schlägt nach {t} s am Boden auf. Wie hoch über dem Boden in m ist er {=t/2:0} s nach dem Loslassen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Kule yüksekliği H = ½·g·t² = 5 · {t}² = {=5*t*t:0} m."], ["{=t/2:0} s'de düşülen yol x = 5 · {=t/2:0}² = {=1.25*t*t:0} m.", "Distance fallen in {=t/2:0} s: x = 5 · {=t/2:0}² = {=1.25*t*t:0} m.", "In {=t/2:0} s zurückgelegter Weg: x = 5 · {=t/2:0}² = {=1.25*t*t:0} m."],
          ["Yerden yükseklik = {=5*t*t:0} − {=1.25*t*t:0} = {=3.75*t*t:0} m.", "Height above the ground = {=5*t*t:0} − {=1.25*t*t:0} = {=3.75*t*t:0} m.", "Höhe über dem Boden = {=5*t*t:0} − {=1.25*t*t:0} = {=3.75*t*t:0} m."]),
      },
      { // k5 iki hız arasında geçen süre
        vars: { v1: { values: [10, 20] }, v2: { values: [30, 40, 50, 60] } },
        answer: "(v2 - v1) / 10", unit: "s",
        distractors: ["(v2 + v1) / 10", "(v2 - v1) / 20", "(v2 * v2 - v1 * v1) / 20", "v2 / 10", "(v2 - v1) / 5"],
        figure: (v, f) => dusFig(f, { tur: "bina", ad: "ball", hl: "", ek: [f.text(76, 50, "v₁ = " + f.$("v1") + " m/s", { cls: "b", halo: true }), f.text(76, 100, "v₂ = " + f.$("v2") + " m/s", { cls: "b", halo: true })] }),
        text: TX("Bir balkondan serbest bırakılan top, yere düşerken hızı önce {v1} m/s, sonra {v2} m/s olarak ölçülüyor. Bu iki ölçüm arasında kaç saniye geçmiştir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A ball released from a balcony is measured at {v1} m/s and, later, at {v2} m/s while falling. How many seconds pass between the two measurements? (Air resistance is negligible, g = 10 m/s²)",
          "Ein von einem Balkon losgelassener Ball hat beim Fallen zuerst {v1} m/s, später {v2} m/s. Wie viele Sekunden liegen zwischen den beiden Messungen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Hız her saniye 10 m/s artar: Δv = g·Δt."], ["Δt = ({v2} − {v1}) / 10 = {=(v2-v1)/10:0} s."]),
      },
    ],
  });

  // ---------- 3) Zor: iki durum ----------
  sd(3, {
    id: "fiz11-serbest-dusme-iki-durum", unit: "m", decimals: 0,
    scenarios: [
      { // k1 son saniyedeki yol → yükseklik
        vars: { T: { values: [3, 4, 5, 6, 7] }, X: "5 * (2 * T - 1)" },
        answer: "5 * ((X / 5 + 1) / 2) ^ 2", unit: "m",
        distractors: ["5 * X", "X * X / 20", "5 * (X / 5) ^ 2", "X * (X / 5 + 1) / 2", "10 * X"],
        figure: (v, f) => dusFig(f, { tur: "kule", ad: "stone", hl: "h = ?", ek: [f.dimV(244, 106, 142, FC(f, "son 1 s: ", "last 1 s: ", "letzte 1 s: ") + f.$("X") + " m", false, true)] }),
        text: TX("Bir kuleden serbest bırakılan taş, yere çarpmadan önceki son 1 saniyede {X} m yol alıyor. Kulenin yüksekliği kaç m'dir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A stone released from a tower travels {X} m in the last 1 second before it hits the ground. How high is the tower, in m? (Air resistance is negligible, g = 10 m/s²)",
          "Ein von einem Turm losgelassener Stein legt in der letzten Sekunde vor dem Aufprall {X} m zurück. Wie hoch ist der Turm in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Toplam düşme süresi T olsun. Son saniyedeki yol: X = ½·g·T² − ½·g·(T − 1)² = 5·(2T − 1)."],
          ["{X} = 5 · (2T − 1) → 2T − 1 = {=X/5:0} → T = {=(X/5+1)/2:0} s."],
          ["H = ½ · 10 · {=(X/5+1)/2:0}² = {=5*((X/5+1)/2)^2:0} m."]),
      },
      { // k2 iki cisim arasındaki uzaklık
        vars: { T: { values: [1, 2, 3, 4] }, t0: { values: [1, 2, 3] } },
        answer: "5 * (T + t0) ^ 2 - 5 * T * T", unit: "m",
        distractors: ["5 * t0 * t0", "10 * t0", "5 * (T + t0) ^ 2", "10 * t0 * T", "5 * (2 * T * t0 + t0 * t0) / 2"],
        figure: (v, f) => dusFig(f, { tur: "bina", ad: "ball", ek: [f.top(135, 38, 7, ""), f.text(110, 38, "1", { cls: "mut", halo: true }), f.text(110, 78, "2", { cls: "mut", halo: true }), f.top(135, 78, 7, ""), f.dimV(268, 38, 78, "d = ?", false, true)] }),
        text: TX("Aynı noktadan iki bilye aynı yöndeki düşeyde serbest bırakılıyor; ikinci bilye birincisinden {t0} s sonra bırakılıyor. İkinci bilye bırakıldıktan {T} s sonra iki bilye arasındaki uzaklık kaç m olur? (Bilyeler yere çarpmamıştır; hava direnci önemsizdir, g = 10 m/s²)",
          "Two marbles are released from the same point, the second one {t0} s after the first. How far apart, in m, are the marbles {T} s after the second one is released? (Neither has hit the ground; air resistance is negligible, g = 10 m/s²)",
          "Zwei Kugeln werden vom selben Punkt losgelassen, die zweite {t0} s nach der ersten. Wie weit in m sind die Kugeln {T} s nach dem Loslassen der zweiten voneinander entfernt? (Keine hat den Boden erreicht; Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["İlk bilye {=T+t0:0} s, ikinci bilye {T} s düşmüştür."],
          ["x₁ = 5 · {=T+t0:0}² = {=5*(T+t0)^2:0} m ve x₂ = 5 · {T}² = {=5*T*T:0} m."],
          ["d = {=5*(T+t0)^2:0} − {=5*T*T:0} = {=5*(T+t0)^2-5*T*T:0} m."]),
      },
      { // k3 son 2 saniyedeki yol
        vars: { T: { values: [3, 4, 5, 6, 7, 8] } },
        answer: "20 * (T - 1)", unit: "m",
        distractors: ["20 * T", "5 * T * T", "10 * (T - 1)", "5 * T * T - 5 * (T - 1) ^ 2", "20 * (T - 2)"],
        figure: (v, f) => dusFig(f, { tur: "ucurum", ad: "rock", hl: "", vl: "T = " + f.$("T") + " s", hp: 104, ek: [f.dimV(240, 118, 142, FC(f, "son 2 s: ?", "last 2 s: ?", "letzte 2 s: ?"), false, true)] }),
        text: TX("Bir uçurumdan serbest bırakılan taş, yere {T} s'de çarpıyor. Taşın çarpmadan önceki son 2 saniyede aldığı yol kaç m'dir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "A stone released from a cliff hits the ground after {T} s. What distance, in m, does it cover in the last 2 seconds before impact? (Air resistance is negligible, g = 10 m/s²)",
          "Ein von einer Klippe losgelassener Stein schlägt nach {T} s am Boden auf. Welchen Weg in m legt er in den letzten 2 Sekunden vor dem Aufprall zurück? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Toplam yol: 5 · {T}² = {=5*T*T:0} m; ilk {=T-2:0} s'de alınan yol: 5 · {=T-2:0}² = {=5*(T-2)^2:0} m."],
          ["Son 2 s'deki yol = {=5*T*T:0} − {=5*(T-2)^2:0} = {=20*(T-1):0} m.", "Distance in the last 2 s = {=5*T*T:0} − {=5*(T-2)^2:0} = {=20*(T-1):0} m.", "Weg in den letzten 2 s = {=5*T*T:0} − {=5*(T-2)^2:0} = {=20*(T-1):0} m."]),
      },
      { // k4 pencere boyu
        vars: { v1: { values: [10, 20] }, v2: { values: [30, 40, 50] } },
        answer: "(v2 * v2 - v1 * v1) / 20", unit: "m",
        distractors: ["(v2 - v1) ^ 2 / 20", "(v2 * v2 + v1 * v1) / 20", "(v2 - v1) * 5", "v2 * v2 / 20", "(v2 * v2 - v1 * v1) / 10"],
        figure: (v, f) => {
          const s = f.svg(300, 156);
          s.add(f.ground(10, 290, 144), f.rect(110, 10, 80, 134, "obj"), f.rect(130, 56, 40, 50, "ghost"), f.dimV(204, 56, 106, "h = ?", false, true),
            f.arrow(60, 40, 60, 60, "acc", 7), f.text(60, 100, "v₁ = " + f.$("v1") + " m/s", { cls: "b", halo: true }), f.text(60, 120, "v₂ = " + f.$("v2") + " m/s", { cls: "b", halo: true }), f.top(60, 70, 6, ""), f.dashed(60, 76, 60, 96));
          return s;
        },
        text: TX("Bir gökdelenin dışında serbest düşen bir cisim, bir pencerenin üst kenarından {v1} m/s, alt kenarından {v2} m/s hızla geçiyor. Pencerenin yüksekliği kaç m'dir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "An object falling freely past a skyscraper moves past the top edge of a window at {v1} m/s and the bottom edge at {v2} m/s. How tall is the window, in m? (Air resistance is negligible, g = 10 m/s²)",
          "Ein frei fallender Körper an einem Hochhaus passiert die Oberkante eines Fensters mit {v1} m/s und die Unterkante mit {v2} m/s. Wie hoch ist das Fenster in m? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["Pencerenin üst kenarına kadar düşülen yol: h₁ = {v1}² / 20 = {=v1*v1/20:0} m."],
          ["Alt kenara kadar: h₂ = {v2}² / 20 = {=v2*v2/20:0} m."],
          ["Pencere yüksekliği = {=v2*v2/20:0} − {=v1*v1/20:0} = {=(v2*v2-v1*v1)/20:0} m.", "Window height = {=v2*v2/20:0} − {=v1*v1/20:0} = {=(v2*v2-v1*v1)/20:0} m.", "Fensterhöhe = {=v2*v2/20:0} − {=v1*v1/20:0} = {=(v2*v2-v1*v1)/20:0} m."]),
      },
      { // k5 n katı yükseklik: A çarptığında B'nin yüksekliği
        vars: { n: { values: [2, 3, 4] }, t: { values: [1, 2, 3, 4] } },
        answer: "(n - 1) * 5 * t * t", unit: "m",
        distractors: ["n * 5 * t * t", "5 * t * t", "(n - 1) * 5 * t", "(n - 1) * 10 * t * t", "n * 5 * t"],
        figure: (v, f) => {
          const s = f.svg(300, 156), gy = 144, bh = 30 * v.n;
          s.add(f.ground(10, 290, gy), f.rect(70, gy - 30, 40, 30, "obj"), f.rect(180, gy - bh, 40, bh, "obj"),
            f.text(90, gy - 42, "A", { cls: "b" }), f.text(200, gy - bh - 12, "B", { cls: "b" }),
            f.dimV(58, gy - 30, gy, "h", true, true), f.dimV(232, gy - bh, gy, v.n + "h", false, true));
          return s;
        },
        text: TX("A bilyesi bir yükseklikten, B bilyesi ise bunun {n} katı yükseklikten aynı anda serbest bırakılıyor. A bilyesi bırakıldıktan {t} s sonra yere çarptığı anda B bilyesinin yerden yüksekliği kaç m'dir? (Hava direnci önemsizdir, g = 10 m/s²)",
          "Marble A is released from some height and marble B from a height {n} times as great, at the same moment. When A hits the ground {t} s later, how high above the ground is B, in m? (Air resistance is negligible, g = 10 m/s²)",
          "Kugel A wird aus einer Höhe und Kugel B gleichzeitig aus der {n}-fachen Höhe losgelassen. Wie hoch in m über dem Boden ist B, wenn A nach {t} s am Boden aufschlägt? (Luftwiderstand vernachlässigbar, g = 10 m/s²)"),
        steps: ST(["A'nın bırakıldığı yükseklik: h = 5 · {t}² = {=5*t*t:0} m; B'nin yüksekliği {n}h = {=n*5*t*t:0} m."],
          ["B de {t} s'de {=5*t*t:0} m düşmüştür; yerden yüksekliği {=n*5*t*t:0} − {=5*t*t:0} = {=(n-1)*5*t*t:0} m.", "B has also fallen {=5*t*t:0} m in {t} s; its height is {=n*5*t*t:0} − {=5*t*t:0} = {=(n-1)*5*t*t:0} m.", "B ist in {t} s ebenfalls {=5*t*t:0} m gefallen; seine Höhe ist {=n*5*t*t:0} − {=5*t*t:0} = {=(n-1)*5*t*t:0} m."]),
      },
    ],
  });

  // =============== AİLE: bagil-hareket-dogru (11 | hareket) ===============
  const A_BH = "bagil-hareket-dogru";
  const bh = (level, t) => add("hareket", 11, { aile: A_BH, level, ...t });
  const yk = (f, x, y, s, o = {}) => f.text(x, y, s, { cls: "b", halo: true, ...o });
  // yan yana iki araç sahnesi: a = {x, et, yon}, b = {x, et, yon}; yon +1 sağa, −1 sola
  function ikiArac(f, a, b, ek) {
    const s = f.svg(320, 124);
    s.add(f.zemin("plain", 10, 310, 84));
    for (const c of [a, b]) {
      s.add(f.car(c.x, 84, 46, ""), f.arrow(c.yon > 0 ? c.x + 8 : c.x + 38, 52, c.yon > 0 ? c.x + 44 : c.x + 2, 52, "acc", 8), yk(f, c.x + 23, 36, c.et));
    }
    for (const p of ek || []) s.add(p);
    return s;
  }

  // ---------- 4) Kolay: hız toplama / çıkarma ----------
  bh(1, {
    id: "fiz11-bagil-hareket-hiz-toplama", unit: "km/h", decimals: 0,
    scenarios: [
      { // k1 nehir, akıntı yönünde
        vars: { vt: { values: [10, 12, 15, 18, 20] }, u: { values: [2, 3, 4, 5] } },
        answer: "vt + u", unit: "km/h",
        distractors: ["vt - u", "vt * u", "vt", "u", "vt + 2 * u"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.su(10, 310, 92), f.tekne(120, 92, "", 56), f.arrow(150, 62, 210, 62, "acc", 8), yk(f, 232, 62, "v = " + f.$("vt") + " km/h", { a: "start" }),
            f.arrow(60, 110, 100, 110, "ln", 8), f.text(112, 110, FC(f, "akıntı: ", "current: ", "Strömung: ") + f.$("u") + " km/h", { a: "start", cls: "mut" }));
          return s;
        },
        text: TX("Suya göre {vt} km/h hızla giden bir motor, hızı {u} km/h olan bir nehirde akıntı yönünde ilerliyor. Motorun kıyıya göre hızı kaç km/h'dir?",
          "A motorboat travelling at {vt} km/h relative to the water moves downstream in a river whose current flows at {u} km/h. What is the boat's speed relative to the bank, in km/h?",
          "Ein Motorboot fährt mit {vt} km/h relativ zum Wasser stromabwärts in einem Fluss mit {u} km/h Strömungsgeschwindigkeit. Welche Geschwindigkeit in km/h hat das Boot relativ zum Ufer?"),
        steps: ST(["Aynı yönlü hızlar toplanır: v(kıyı) = v(su) + v(akıntı)."], ["v = {vt} + {u} = {=vt+u:0} km/h."]),
      },
      { // k2 trende yolcu, trenle aynı yönde
        vars: { vt: { values: [20, 25, 30, 35, 40] }, vy: { values: [1, 2, 3] } },
        answer: "vt + vy", unit: "m/s",
        distractors: ["vt - vy", "vt * vy", "vt", "vy", "vt + 2 * vy"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.zemin("ray", 10, 310, 92), f.nesne("wagon", 80, 44, 150, 48, ""), f.kisi(150, 90, 36, 1), f.arrow(166, 58, 196, 58, "acc", 7),
            yk(f, 150, 24, FC(f, "tren: ", "train: ", "Zug: ") + f.$("vt") + " m/s"), yk(f, 262, 58, f.$("vy") + " m/s", { a: "start" }));
          return s;
        },
        text: TX("Yere göre {vt} m/s hızla düz rayda giden trenin koridorunda bir yolcu, trenin gittiği yönde trene göre {vy} m/s hızla yürüyor. Yolcunun yere göre hızı kaç m/s'dir?",
          "A passenger walks along the corridor of a train moving on a straight track at {vt} m/s relative to the ground, in the direction of travel at {vy} m/s relative to the train. What is the passenger's speed relative to the ground, in m/s?",
          "In einem Zug, der mit {vt} m/s relativ zum Boden auf gerader Strecke fährt, geht ein Fahrgast im Gang in Fahrtrichtung mit {vy} m/s relativ zum Zug. Welche Geschwindigkeit in m/s hat der Fahrgast relativ zum Boden?"),
        steps: ST(["Yolcunun yere göre hızı = trenin hızı + yolcunun trene göre hızı (aynı yön)."], ["v = {vt} + {vy} = {=vt+vy:0} m/s."]),
      },
      { // k3 yürüyen merdiven, ters yön
        vars: { vm: { values: [0.5, 1] }, vy: { values: [1.5, 2, 2.5] } },
        answer: "vy - vm", unit: "m/s", decimals: 1,
        distractors: ["vy + vm", "vy * vm", "abs(vm - vy) + 1", "vy", "vm"],
        figure: (v, f) => {
          const s = f.svg(320, 124), o = { x: 70, yb: 108, L: 170, aci: 28, yon: 1 }, p = f.egikNokta(o, 0.5);
          s.add(f.egikDuzlem({ ...o, aciEt: "" }), f.kisi(p[0], p[1], 30, -1), f.arrow(p[0] - 6, p[1] - 38, p[0] - 30, p[1] - 30, "acc", 7), yk(f, p[0] - 38, p[1] - 44, f.$("vy") + " m/s", { a: "end" }),
            f.arrow(180, 90, 210, 74, "ln", 7), f.text(14, 30, FC(f, "merdiven: ", "escalator: ", "Rolltreppe: ") + f.$("vm") + " m/s", { a: "start", cls: "mut" }));
          return s;
        },
        text: TX("Yukarı doğru {vm} m/s hızla çıkan bir yürüyen merdivende bir kişi, merdivene göre aşağı yönde {vy} m/s hızla yürüyor. Kişinin yere göre hızı kaç m/s'dir?",
          "On an escalator going up at {vm} m/s, a person walks downward at {vy} m/s relative to the escalator. What is the person's speed relative to the ground, in m/s?",
          "Auf einer mit {vm} m/s aufwärts fahrenden Rolltreppe geht eine Person relativ zur Treppe mit {vy} m/s abwärts. Welche Geschwindigkeit in m/s hat die Person relativ zum Boden?"),
        steps: ST(["Hızlar zıt yönlü olduğundan çıkarılır; kişi merdivenden hızlı yürüdüğü için aşağı yönde ilerler."], ["v = {vy} − {vm} = {=vy-vm:1} m/s (aşağı yönde).", "v = {vy} − {vm} = {=vy-vm:1} m/s (downward).", "v = {vy} − {vm} = {=vy-vm:1} m/s (abwärts)."]),
      },
      { // k4 zıt yönde iki araç
        vars: { v1: { values: [60, 70, 80, 90] }, v2: { values: [50, 60, 70, 80, 100] } },
        answer: "v1 + v2", unit: "km/h",
        distractors: ["abs(v1 - v2)", "abs(v2 - v1) + 10", "v1 * v2 / 100", "v1", "2 * (v1 + v2)"],
        figure: (v, f) => ikiArac(f, { x: 40, et: "A: " + v.v1, yon: 1 }, { x: 234, et: "B: " + v.v2, yon: -1 }, [yk(f, 160, 110, "km/h", { cls: "mut" })]),
        text: TX("Doğrusal bir yolda birbirine doğru giden A otomobili yere göre {v1} km/h, B otomobili {v2} km/h hızla ilerliyor. A'daki sürücü, B otomobilinin hızını kaç km/h ölçer?",
          "Two cars drive toward each other on a straight road: car A at {v1} km/h and car B at {v2} km/h relative to the ground. What speed of car B, in km/h, does the driver of A measure?",
          "Zwei Autos fahren auf gerader Straße aufeinander zu: Auto A mit {v1} km/h und Auto B mit {v2} km/h relativ zum Boden. Welche Geschwindigkeit in km/h von B misst der Fahrer von A?"),
        steps: ST(["Zıt yönlü hareketlerde bağıl hız, hızların toplamıdır."], ["v(B/A) = {v1} + {v2} = {=v1+v2:0} km/h."]),
      },
      { // k5 aynı yönde, B daha hızlı
        vars: { vB: { values: [90, 100, 110, 120] }, vA: { values: [60, 70, 80] } },
        answer: "vB - vA", unit: "km/h",
        distractors: ["vB + vA", "vA", "vB", "vB / 2", "(vB + vA) / 2"],
        figure: (v, f) => ikiArac(f, { x: 40, et: "B: " + v.vB, yon: 1 }, { x: 170, et: "A: " + v.vA, yon: 1 }, [yk(f, 160, 110, "km/h", { cls: "mut" })]),
        text: TX("Aynı yönde giden iki araçtan arkadaki B aracı yere göre {vB} km/h, öndeki A aracı {vA} km/h hızla gidiyor. A'daki yolcuya göre B aracının hızı kaç km/h'dir?",
          "Of two vehicles travelling in the same direction, the one behind (B) moves at {vB} km/h and the one in front (A) at {vA} km/h relative to the ground. What is the speed of B relative to a passenger in A, in km/h?",
          "Von zwei Fahrzeugen in gleicher Richtung fährt das hintere (B) mit {vB} km/h, das vordere (A) mit {vA} km/h relativ zum Boden. Welche Geschwindigkeit in km/h hat B relativ zu einem Fahrgast in A?"),
        steps: ST(["Aynı yönlü hareketlerde bağıl hız, hızların farkıdır."], ["v(B/A) = {vB} − {vA} = {=vB-vA:0} km/h."]),
      },
    ],
  });

  // ---------- 5) Orta: ters soru ----------
  bh(2, {
    id: "fiz11-bagil-hareket-ters-hiz", unit: "km/h", decimals: 0,
    scenarios: [
      { // k1 motorun suya göre hızı
        vars: { vk: { values: [14, 15, 18, 20, 25] }, u: { values: [2, 3, 4, 5] } },
        answer: "vk - u", unit: "km/h",
        distractors: ["vk + u", "u", "vk", "vk - 2 * u", "vk * u"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.su(10, 310, 92), f.tekne(120, 92, "", 56), f.arrow(150, 62, 210, 62, "acc", 8), yk(f, 222, 62, FC(f, "kıyıya göre ", "to bank ", "zum Ufer ") + f.$("vk"), { a: "start" }),
            f.arrow(60, 110, 100, 110, "ln", 8), f.text(112, 110, FC(f, "akıntı: ", "current: ", "Strömung: ") + f.$("u") + " km/h", { a: "start", cls: "mut" }));
          return s;
        },
        text: TX("Hızı {u} km/h olan bir nehirde akıntı yönünde giden bir sandal, kıyıdaki bir gözlemciye göre {vk} km/h hızla ilerliyor. Sandalın suya göre hızı kaç km/h'dir?",
          "A rowing boat going downstream in a river with a {u} km/h current moves at {vk} km/h relative to an observer on the bank. What is the boat's speed relative to the water, in km/h?",
          "Ein Ruderboot fährt in einem Fluss mit {u} km/h Strömung stromabwärts und bewegt sich relativ zu einem Beobachter am Ufer mit {vk} km/h. Welche Geschwindigkeit in km/h hat das Boot relativ zum Wasser?"),
        steps: ST(["v(kıyı) = v(su) + v(akıntı) olduğundan v(su) = v(kıyı) − v(akıntı)."], ["v(su) = {vk} − {u} = {=vk-u:0} km/h."]),
      },
      { // k2 trenin hızı
        vars: { vg: { values: [21, 26, 31, 32, 42] }, vy: { values: [1, 2] } },
        answer: "vg - vy", unit: "m/s",
        distractors: ["vg + vy", "vy", "vg", "vg - 2 * vy", "vg * vy"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.zemin("ray", 10, 310, 92), f.nesne("wagon", 80, 44, 150, 48, ""), f.kisi(150, 90, 36, 1), f.arrow(166, 58, 196, 58, "acc", 7),
            yk(f, 150, 24, FC(f, "tren: ?", "train: ?", "Zug: ?")), yk(f, 206, 58, FC(f, "yere göre ", "to ground ", "zum Boden ") + f.$("vg"), { a: "start" }));
          return s;
        },
        text: TX("Düz rayda giden bir trenin içinde, trenin gidiş yönünde trene göre {vy} m/s hızla yürüyen bir çocuğun yere göre hızı {vg} m/s olarak ölçülüyor. Trenin yere göre hızı kaç m/s'dir?",
          "A child walks inside a train moving on a straight track, in the direction of travel at {vy} m/s relative to the train, and is measured at {vg} m/s relative to the ground. What is the speed of the train relative to the ground, in m/s?",
          "Ein Kind geht in einem Zug auf gerader Strecke in Fahrtrichtung mit {vy} m/s relativ zum Zug und wird relativ zum Boden mit {vg} m/s gemessen. Welche Geschwindigkeit in m/s hat der Zug relativ zum Boden?"),
        steps: ST(["v(yere göre) = v(tren) + v(çocuk, trene göre) olduğundan v(tren) bulunur."], ["v(tren) = {vg} − {vy} = {=vg-vy:0} m/s."]),
      },
      { // k3 aynı yönde, A (önde) uzaklaşıyor → B'nin hızı
        vars: { v1: { values: [80, 90, 100, 110] }, vr: { values: [10, 20, 30, 40] } },
        answer: "v1 - vr", unit: "km/h",
        distractors: ["v1 + vr", "vr", "v1", "vr - 10", "v1 * vr / 10"],
        figure: (v, f) => ikiArac(f, { x: 40, et: "B: ?", yon: 1 }, { x: 190, et: "A: " + v.v1, yon: 1 }, [yk(f, 160, 110, FC(f, "B'ye göre A: ", "A relative to B: ", "A relativ zu B: ") + v.vr + " km/h", { cls: "mut" })]),
        text: TX("Aynı yönde giden iki araçtan öndeki A aracı yere göre {v1} km/h hızla ilerliyor. Arkadaki B aracındaki yolcu, A aracının kendisinden {vr} km/h hızla uzaklaştığını görüyor. B aracının yere göre hızı kaç km/h'dir?",
          "Of two vehicles going in the same direction, the front one (A) moves at {v1} km/h relative to the ground. A passenger in the rear vehicle B sees A pulling away at {vr} km/h. What is the speed of B relative to the ground, in km/h?",
          "Von zwei Fahrzeugen in gleicher Richtung fährt das vordere (A) mit {v1} km/h relativ zum Boden. Ein Fahrgast im hinteren Fahrzeug B sieht, dass A sich mit {vr} km/h entfernt. Welche Geschwindigkeit in km/h hat B relativ zum Boden?"),
        steps: ST(["B'ye göre A'nın hızı v(A) − v(B) olduğundan v(B) = v(A) − v(bağıl)."], ["v(B) = {v1} − {vr} = {=v1-vr:0} km/h."]),
      },
      { // k4 zıt yönde: B'nin hızı
        vars: { vr: { values: [110, 130, 150, 160] }, v1: { values: [50, 60, 70, 80] } },
        answer: "vr - v1", unit: "km/h",
        distractors: ["vr + v1", "v1", "vr", "vr / 2", "abs(vr - 2 * v1)"],
        figure: (v, f) => ikiArac(f, { x: 40, et: "A: " + v.v1, yon: 1 }, { x: 234, et: "B: ?", yon: -1 }, [yk(f, 160, 110, FC(f, "A'ya göre B: ", "B relative to A: ", "B relativ zu A: ") + v.vr + " km/h", { cls: "mut" })]),
        text: TX("Karşılıklı yaklaşan iki araçtan A aracı yere göre {v1} km/h hızla gidiyor. A'daki sürücü, B aracının kendisine {vr} km/h hızla yaklaştığını ölçüyor. B aracının yere göre hızı kaç km/h'dir?",
          "Two cars approach each other; car A moves at {v1} km/h relative to the ground. The driver of A measures that car B approaches at {vr} km/h. What is the speed of B relative to the ground, in km/h?",
          "Zwei Autos nähern sich einander; Auto A fährt mit {v1} km/h relativ zum Boden. Der Fahrer von A misst, dass B sich mit {vr} km/h nähert. Welche Geschwindigkeit in km/h hat B relativ zum Boden?"),
        steps: ST(["Zıt yönde yaklaşırken bağıl hız v(A) + v(B) olduğundan v(B) = v(bağıl) − v(A)."], ["v(B) = {vr} − {v1} = {=vr-v1:0} km/h."]),
      },
      { // k5 uçak, karşı rüzgâr: hava hızı
        vars: { vg: { values: [240, 260, 280, 300] }, w: { values: [20, 40, 50, 60] } },
        answer: "vg + w", unit: "km/h",
        distractors: ["vg - w", "w", "vg", "vg * w / 100", "vg + 2 * w"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.dron(150, 60, ""), f.arrow(200, 56, 260, 56, "acc", 8), yk(f, 270, 56, FC(f, "yere göre ", "to ground ", "zum Boden ") + f.$("vg"), { a: "start", size: 10 }),
            f.arrow(280, 96, 220, 96, "ln", 8), f.text(40, 96, FC(f, "karşı rüzgâr: ", "headwind: ", "Gegenwind: ") + f.$("w") + " km/h", { a: "start", cls: "mut" }));
          return s;
        },
        text: TX("Karşıdan esen {w} km/h hızlı rüzgârda uçan bir küçük uçak, yere göre {vg} km/h hızla ilerliyor. Uçağın havaya göre hızı kaç km/h'dir?",
          "A small aircraft flying into a headwind of {w} km/h moves at {vg} km/h relative to the ground. What is the speed of the aircraft relative to the air, in km/h?",
          "Ein Kleinflugzeug fliegt gegen einen Wind von {w} km/h und bewegt sich mit {vg} km/h relativ zum Boden. Welche Geschwindigkeit in km/h hat das Flugzeug relativ zur Luft?"),
        steps: ST(["Karşı rüzgârda yere göre hız = hava hızı − rüzgâr hızı olduğundan hava hızı = yere göre hız + rüzgâr hızı."], ["v(hava) = {vg} + {w} = {=vg+w:0} km/h."]),
      },
    ],
  });

  // ---------- 6) Zor: gidiş–dönüş ve geçiş ----------
  bh(3, {
    id: "fiz11-bagil-hareket-gidis-donus-gecis", unit: "m/s", decimals: 0,
    scenarios: [
      { // k1 iki süreden akıntı hızı
        vars: { vs: { values: [5, 6, 8, 10] }, u: { values: [1, 2, 3] }, L: { values: [120, 240, 360, 480, 600, 720] }, t1: "L / (vs + u)", t2: "L / (vs - u)" },
        where: ["vs > u", "abs(t1 - round(t1)) < 0.000001", "abs(t2 - round(t2)) < 0.000001"],
        answer: "(L / t1 - L / t2) / 2", unit: "m/s",
        distractors: ["(L / t1 + L / t2) / 2", "L / t1 - L / t2", "L / (t1 + t2)", "(L / t1 + L / t2) / 4", "L / t2"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.su(10, 310, 92), f.tekne(70, 92, "", 44), f.tekne(250, 92, "", 44), f.dimH(70, 250, 108, "L = " + v.L + " m", true, true),
            f.arrow(100, 56, 160, 56, "acc", 8), yk(f, 190, 56, "t₁ = " + f.$("t1") + " s", { a: "start" }), f.arrow(220, 40, 160, 40, "ln", 8), yk(f, 130, 40, "t₂ = " + f.$("t2") + " s", { a: "end" }));
          return s;
        },
        text: TX("Bir motor, aralarındaki uzaklık {L} m olan iki iskele arasını akıntı yönünde {t1} s, akıntıya karşı {t2} s'de alıyor. Motorun suya göre hızı sabit olduğuna göre akıntının hızı kaç m/s'dir?",
          "A motorboat covers the {L} m between two piers in {t1} s downstream and in {t2} s upstream. If its speed relative to the water is constant, what is the speed of the current, in m/s?",
          "Ein Motorboot legt die {L} m zwischen zwei Anlegern stromabwärts in {t1} s und stromaufwärts in {t2} s zurück. Wie groß ist die Strömungsgeschwindigkeit in m/s, wenn die Geschwindigkeit relativ zum Wasser konstant ist?"),
        steps: ST(["Akıntı yönünde: v + u = L / t₁ = {L} / {t1} = {=L/t1:0} m/s."], ["Akıntıya karşı: v − u = L / t₂ = {L} / {t2} = {=L/t2:0} m/s."],
          ["Taraf tarafa çıkarınca 2u = {=L/t1:0} − {=L/t2:0} → u = {=(L/t1-L/t2)/2:0} m/s.", "Subtracting the equations gives 2u = {=L/t1:0} − {=L/t2:0} → u = {=(L/t1-L/t2)/2:0} m/s.", "Subtraktion ergibt 2u = {=L/t1:0} − {=L/t2:0} → u = {=(L/t1-L/t2)/2:0} m/s."]),
      },
      { // k2 gidiş-dönüş toplam süre
        vars: { vs: { values: [5, 6, 8, 10] }, u: { values: [1, 2, 3] }, L: { values: [120, 240, 360, 480, 600, 720] } },
        where: ["vs > u", "abs(L / (vs + u) - round(L / (vs + u))) < 0.000001", "abs(L / (vs - u) - round(L / (vs - u))) < 0.000001"],
        answer: "L / (vs + u) + L / (vs - u)", unit: "s",
        distractors: ["2 * L / vs", "L / (vs + u)", "L / (vs - u)", "2 * L / (vs + u)", "L / u"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.su(10, 310, 92), f.tekne(90, 92, "", 44), f.dimH(60, 260, 108, "L = " + v.L + " m", true, true), f.dashed(60, 50, 60, 100), f.dashed(260, 50, 260, 100),
            f.arrow(40, 40, 100, 40, "ln", 7), f.text(110, 40, FC(f, "akıntı: ", "current: ", "Strömung: ") + f.$("u") + " m/s", { a: "start", cls: "mut" }), yk(f, 200, 70, "v = " + f.$("vs") + " m/s"));
          return s;
        },
        text: TX("Suya göre {vs} m/s hızla giden bir sal, hızı {u} m/s olan bir nehirde A iskelesinden akıntı yönünde {L} m uzaktaki B iskelesine gidip hemen A'ya dönüyor. Gidiş–dönüş toplam kaç saniye sürer?",
          "A raft moving at {vs} m/s relative to the water goes from pier A downstream to pier B, {L} m away, in a river with a {u} m/s current, and returns immediately to A. How many seconds does the round trip take in total?",
          "Ein Floß mit {vs} m/s relativ zum Wasser fährt in einem Fluss mit {u} m/s Strömung von Anleger A stromabwärts zum {L} m entfernten Anleger B und sofort zurück nach A. Wie viele Sekunden dauert die Hin- und Rückfahrt insgesamt?"),
        steps: ST(["Gidiş (akıntı yönünde): hız {vs} + {u} = {=vs+u:0} m/s, süre {L} / {=vs+u:0} = {=L/(vs+u):0} s."], ["Dönüş (akıntıya karşı): hız {vs} − {u} = {=vs-u:0} m/s, süre {L} / {=vs-u:0} = {=L/(vs-u):0} s."],
          ["Toplam süre = {=L/(vs+u):0} + {=L/(vs-u):0} = {=L/(vs+u)+L/(vs-u):0} s.", "Total time = {=L/(vs+u):0} + {=L/(vs-u):0} = {=L/(vs+u)+L/(vs-u):0} s.", "Gesamtzeit = {=L/(vs+u):0} + {=L/(vs-u):0} = {=L/(vs+u)+L/(vs-u):0} s."]),
      },
      { // k3 yürüyen merdiven: ikisi birlikte
        vars: { t1: { values: [20, 24, 30, 40, 60] }, t2: { values: [20, 30, 40, 60] } },
        where: ["t1 != t2", "abs(t1 * t2 / (t1 + t2) - round(t1 * t2 / (t1 + t2))) < 0.000001"],
        answer: "t1 * t2 / (t1 + t2)", unit: "s",
        distractors: ["(t1 + t2) / 2", "t1 + t2", "abs(t1 - t2)", "t1 * t2 / abs(t1 - t2)", "sqrt(t1 * t2)"],
        figure: (v, f) => {
          const s = f.svg(320, 124), o = { x: 60, yb: 108, L: 180, aci: 28, yon: 1 }, p = f.egikNokta(o, 0.4);
          s.add(f.egikDuzlem({ ...o, aciEt: "" }), f.kisi(p[0], p[1], 30, 1), f.text(210, 28, FC(f, "durağan: ", "at rest: ", "stehend: ") + "t₁ = " + f.$("t1") + " s", { a: "start", cls: "b", halo: true }),
            f.text(210, 48, FC(f, "kişi durur: ", "person still: ", "Person steht: ") + "t₂ = " + f.$("t2") + " s", { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: TX("Bir kişi, çalışmayan yürüyen merdiveni yürüyerek {t1} s'de çıkıyor. Aynı kişi hareket eden merdivende hareketsiz dururken merdivenin kendisi onu {t2} s'de yukarı taşıyor. Kişi hareket eden merdivende, aynı hızla yürüyerek çıkarsa kaç saniyede yukarı varır?",
          "A person climbs a stationary escalator by walking in {t1} s. Standing still on the moving escalator, the same person is carried up in {t2} s. How many seconds does it take if the person walks up the moving escalator at the same walking speed?",
          "Eine Person steigt eine stehende Rolltreppe gehend in {t1} s hinauf. Ruhig auf der fahrenden Rolltreppe stehend, wird sie in {t2} s hinaufgetragen. Wie viele Sekunden braucht sie, wenn sie mit gleicher Gehgeschwindigkeit auf der fahrenden Rolltreppe hinaufgeht?"),
        steps: ST(["Merdivenin uzunluğu L olsun: yürüme hızı L / {t1}, merdivenin hızı L / {t2}."], ["Hızlar aynı yönde toplanır: v = L · (1/{t1} + 1/{t2}) = L · {=(t1+t2)/(t1*t2):3}."],
          ["t = L / v = {t1} · {t2} / ({t1} + {t2}) = {=t1*t2/(t1+t2):0} s."]),
      },
      { // k4 karşılıklı trenlerin geçiş süresi
        vars: { L1: { values: [100, 150, 200, 250] }, L2: { values: [150, 200, 300] }, v1: { values: [20, 25, 30] }, v2: { values: [10, 15, 20, 25] } },
        where: "abs((L1 + L2) / (v1 + v2) - round((L1 + L2) / (v1 + v2))) < 0.000001",
        answer: "(L1 + L2) / (v1 + v2)", unit: "s",
        distractors: ["(L1 + L2) / abs(v1 - v2)", "L1 / (v1 + v2)", "(L1 + L2) / v1", "(L1 + L2) / 2 / (v1 + v2)", "(v1 + v2) / (L1 + L2)"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.zemin("ray", 10, 310, 92), f.nesne("wagon", 20, 50, 110, 38, "L₁ = " + v.L1), f.nesne("wagon", 190, 50, 110, 38, "L₂ = " + v.L2),
            f.arrow(60, 34, 110, 34, "acc", 7), f.arrow(260, 34, 210, 34, "acc", 7), yk(f, 84, 20, f.$("v1") + " m/s"), yk(f, 236, 20, f.$("v2") + " m/s"));
          return s;
        },
        text: TX("Birbirine paralel iki rayda, zıt yönlerde {v1} m/s ve {v2} m/s hızlarla giden {L1} m ve {L2} m boyundaki iki tren, karşılaşmaya başladıkları andan tamamen birbirini geçene kadar kaç saniye geçer?",
          "Two trains {L1} m and {L2} m long travel in opposite directions on parallel tracks at {v1} m/s and {v2} m/s. How many seconds pass from the moment their fronts meet until they have completely passed each other?",
          "Zwei {L1} m und {L2} m lange Züge fahren auf parallelen Gleisen in entgegengesetzter Richtung mit {v1} m/s und {v2} m/s. Wie viele Sekunden vergehen vom Aufeinandertreffen der Zugspitzen, bis sie einander vollständig passiert haben?"),
        steps: ST(["Birinin diğerine göre hızı: {v1} + {v2} = {=v1+v2:0} m/s."], ["Geçiş için bağıl alınan yol L₁ + L₂ = {=L1+L2:0} m."], ["t = {=L1+L2:0} / {=v1+v2:0} = {=(L1+L2)/(v1+v2):0} s."]),
      },
      { // k5 aynı yönde geçiş
        vars: { L1: { values: [100, 150, 200, 250] }, L2: { values: [150, 200, 300] }, v1: { values: [30, 35, 40] }, v2: { values: [10, 15, 20, 25] } },
        where: "abs((L1 + L2) / (v1 - v2) - round((L1 + L2) / (v1 - v2))) < 0.000001",
        answer: "(L1 + L2) / (v1 - v2)", unit: "s",
        distractors: ["(L1 + L2) / (v1 + v2)", "L1 / (v1 - v2)", "(L1 + L2) / v1", "(L1 + L2) / 2 / (v1 - v2)", "L2 / (v1 - v2)"],
        figure: (v, f) => {
          const s = f.svg(320, 124);
          s.add(f.zemin("ray", 10, 310, 92), f.nesne("cart", 20, 50, 110, 38, "L₁ = " + v.L1), f.nesne("cart", 190, 50, 110, 38, "L₂ = " + v.L2), f.dimH(20, 130, 108, FC(f, "hızlı", "fast", "schnell"), true, true), f.dimH(190, 300, 108, FC(f, "yavaş", "slow", "langsam"), true, true),
            f.arrow(60, 34, 110, 34, "acc", 7), f.arrow(220, 34, 270, 34, "acc", 7), yk(f, 84, 20, f.$("v1") + " m/s"), yk(f, 246, 20, f.$("v2") + " m/s"));
          return s;
        },
        text: TX("Paralel iki rayda aynı yönde giden {L1} m boyundaki hızlı tren {v1} m/s, {L2} m boyundaki yavaş tren {v2} m/s hızla ilerliyor. Hızlı trenin ön ucu yavaş trenin arka ucuyla yan yana geldiği andan, tamamen geçip arkasını bırakana kadar kaç saniye geçer?",
          "On parallel tracks, a fast {L1} m long train moves at {v1} m/s and a slow {L2} m long train moves in the same direction at {v2} m/s. How many seconds pass from the moment the front of the fast train is level with the rear of the slow train until the fast train has completely passed it?",
          "Auf parallelen Gleisen fährt ein schneller, {L1} m langer Zug mit {v1} m/s und ein langsamer, {L2} m langer Zug in gleicher Richtung mit {v2} m/s. Wie viele Sekunden vergehen, vom Moment an, in dem die Spitze des schnellen Zuges auf Höhe des Endes des langsamen Zuges ist, bis der schnelle ihn vollständig überholt hat?"),
        steps: ST(["Aynı yönde bağıl hız: {v1} − {v2} = {=v1-v2:0} m/s."], ["Geçiş için bağıl alınan yol L₁ + L₂ = {=L1+L2:0} m."], ["t = {=L1+L2:0} / {=v1-v2:0} = {=(L1+L2)/(v1-v2):0} s."]),
      },
    ],
  });

  // =============== AİLE: dusme-gezegen (11 | hareket) ===============
  const A_GZ = "dusme-gezegen";
  const gz = (level, t) => add("hareket", 11, { aile: A_GZ, level, outcome: "FİZ.11.1.1", ...t });
  const gcap = (f, tr, en, de) => f.text(150, 12, FC(f, tr, en, de), { cls: "mut" });

  // ---------- 7) Kolay: başka gök cisimlerinde düşme ----------
  gz(1, {
    id: "fiz11-dusme-gezegen-sure-hiz", unit: "s", decimals: 0,
    scenarios: [
      { // k1 Ay: yükseklik → süre
        vars: { h: { values: [0.8, 3.2, 7.2, 12.8, 20] } },
        answer: "sqrt(h / 0.8)", unit: "s",
        distractors: ["sqrt(h / 1.6)", "sqrt(h / 5)", "h / 0.8", "2 * sqrt(h / 0.8)", "sqrt(1.6 * h)"],
        figure: (v, f) => dusFig(f, { tur: "ucurum", ad: "shot", hl: "h = " + f.$("h") + " m", vl: "t = ?", ek: [gcap(f, "Ay: g = 1,6 m/s²", "Moon: g = 1.6 m/s²", "Mond: g = 1,6 m/s²")] }),
        text: TX("Ay yüzeyinde bir astronot, elindeki çekici yerden {h} m yükseklikten serbest bırakıyor. Ay'da yerçekimi ivmesi 1,6 m/s² olduğuna göre çekiç yere kaç saniyede düşer? (Ay'da hava yoktur.)",
          "On the surface of the Moon an astronaut releases a hammer from a height of {h} m. The gravitational acceleration on the Moon is 1.6 m/s². How many seconds does the hammer take to reach the ground? (There is no air on the Moon.)",
          "Auf der Mondoberfläche lässt ein Astronaut einen Hammer aus {h} m Höhe los. Die Fallbeschleunigung auf dem Mond beträgt 1,6 m/s². Nach wie vielen Sekunden erreicht der Hammer den Boden? (Auf dem Mond gibt es keine Luft.)"),
        steps: ST(["h = ½·g·t² bağıntısında Ay için g = 1,6 m/s² alınır.", "In h = ½·g·t² the Moon's g = 1.6 m/s² is used.", "In h = ½·g·t² wird für den Mond g = 1,6 m/s² eingesetzt."],
          ["t = √(2h / g) = √(2 · {h} / 1,6) = √{=h/0.8:0} = {=sqrt(h/0.8):0} s.", "t = √(2h / g) = √(2 · {h} / 1.6) = √{=h/0.8:0} = {=sqrt(h/0.8):0} s.", "t = √(2h / g) = √(2 · {h} / 1,6) = √{=h/0.8:0} = {=sqrt(h/0.8):0} s."]),
      },
      { // k2 g = 4: süre → hız
        vars: { t: { values: [1, 2, 3, 4, 5] } },
        answer: "4 * t", unit: "m/s",
        distractors: ["10 * t", "2 * t", "2 * t * t", "4 * t * t", "t / 4"],
        figure: (v, f) => dusFig(f, { tur: "bina", ad: "marble", hl: "", vl: "t = " + f.$("t") + " s", ek: [gcap(f, "g = 4 m/s²", "g = 4 m/s²", "g = 4 m/s²"), f.text(236, 40, "v = ?", { cls: "b", halo: true })] }),
        text: TX("Yerçekimi ivmesi 4 m/s² olan bir gezegenin yüzeyinde bir bilye, bir kayalıktan serbest bırakılıyor. Bilyenin {t} s sonraki hızı kaç m/s'dir? (Gezegende hava yoktur.)",
          "On the surface of a planet whose gravitational acceleration is 4 m/s², a marble is released from a rock ledge. What is its speed after {t} s, in m/s? (The planet has no air.)",
          "Auf der Oberfläche eines Planeten mit der Fallbeschleunigung 4 m/s² wird eine Murmel von einem Felsvorsprung losgelassen. Welche Geschwindigkeit in m/s hat sie nach {t} s? (Der Planet hat keine Luft.)"),
        steps: ST(["Serbest düşmede v = g·t; bu gezegende g = 4 m/s²."], ["v = 4 · {t} = {=4*t:0} m/s."]),
      },
      { // k3 g = 25: yükseklik → hız
        vars: { h: { values: [2, 8, 18, 32, 50] } },
        answer: "sqrt(50 * h)", unit: "m/s",
        distractors: ["sqrt(25 * h)", "sqrt(20 * h)", "50 * h", "sqrt(100 * h)", "25 * h"],
        figure: (v, f) => dusFig(f, { tur: "kule", ad: "weight", hl: "h = " + f.$("h") + " m", vl: "v = ?", ek: [gcap(f, "g = 25 m/s²", "g = 25 m/s²", "g = 25 m/s²")] }),
        text: TX("Yerçekimi ivmesi 25 m/s² olan dev bir gezegende, yerden {h} m yüksekteki bir gözlem kulesinden bir ağırlık serbest bırakılıyor. Ağırlık yere kaç m/s hızla çarpar? (Hava direnci önemsizdir.)",
          "On a giant planet with gravitational acceleration 25 m/s², a weight is released from an observation tower {h} m above the ground. At what speed, in m/s, does the weight hit the ground? (Air resistance is negligible.)",
          "Auf einem riesigen Planeten mit der Fallbeschleunigung 25 m/s² wird von einem {h} m hohen Beobachtungsturm ein Gewicht losgelassen. Mit welcher Geschwindigkeit in m/s schlägt es am Boden auf? (Luftwiderstand vernachlässigbar.)"),
        steps: ST(["v² = 2·g·h bağıntısında g = 25 m/s² alınır."], ["v = √(2 · 25 · {h}) = √{=50*h:0} = {=sqrt(50*h):0} m/s."]),
      },
      { // k4 küçük asteroit g = 0.5: yükseklik → süre
        vars: { h: { values: [1, 4, 9, 16, 25] } },
        answer: "2 * sqrt(h)", unit: "s",
        distractors: ["sqrt(h)", "4 * sqrt(h)", "sqrt(2 * h)", "sqrt(h / 2)", "2 * h"],
        figure: (v, f) => dusFig(f, { tur: "ucurum", ad: "rock", hl: "h = " + f.$("h") + " m", vl: "t = ?", hp: 80, ek: [gcap(f, "g = 0,5 m/s²", "g = 0.5 m/s²", "g = 0,5 m/s²")] }),
        text: TX("Küçük bir asteroidin yüzeyindeki yerçekimi ivmesi 0,5 m/s²'dir. Bir uzay aracı, asteroidin yüzeyinden {h} m yüksekten küçük bir kaya parçasını serbest bırakıyor. Parça yüzeye kaç saniyede ulaşır?",
          "The gravitational acceleration at the surface of a small asteroid is 0.5 m/s². A spacecraft releases a small rock fragment {h} m above the surface. How many seconds does the fragment take to reach the surface?",
          "Die Fallbeschleunigung an der Oberfläche eines kleinen Asteroiden beträgt 0,5 m/s². Eine Raumsonde lässt {h} m über der Oberfläche ein kleines Gesteinsstück los. Nach wie vielen Sekunden erreicht es die Oberfläche?"),
        steps: ST(["t = √(2h / g) bağıntısında g = 0,5 m/s².", "In t = √(2h / g) we use g = 0.5 m/s².", "In t = √(2h / g) ist g = 0,5 m/s²."],
          ["t = √(2 · {h} / 0,5) = √{=4*h:0} = {=2*sqrt(h):0} s.", "t = √(2 · {h} / 0.5) = √{=4*h:0} = {=2*sqrt(h):0} s.", "t = √(2 · {h} / 0,5) = √{=4*h:0} = {=2*sqrt(h):0} s."]),
      },
      { // k5 Ay: hız → süre
        vars: { v: { values: [8, 16, 24, 32] } },
        answer: "v / 1.6", unit: "s",
        distractors: ["v / 10", "v * 1.6", "v / 3.2", "v * v / 3.2", "v / 0.8"],
        figure: (v, f) => dusFig(f, { tur: "bina", ad: "stone", hl: "", vl: "v = " + f.$("v") + " m/s", ek: [gcap(f, "Ay: g = 1,6 m/s²", "Moon: g = 1.6 m/s²", "Mond: g = 1,6 m/s²"), f.text(236, 40, "t = ?", { cls: "b", halo: true })] }),
        text: TX("Ay yüzeyinde bir kaya parçası bir tepeden serbest bırakılıyor. Ay'da yerçekimi ivmesi 1,6 m/s² olduğuna göre parçanın hızı {v} m/s olana kadar kaç saniye geçer?",
          "A rock fragment is released from a hill on the surface of the Moon, where the gravitational acceleration is 1.6 m/s². How many seconds pass before its speed reaches {v} m/s?",
          "Ein Gesteinsstück wird auf der Mondoberfläche, wo die Fallbeschleunigung 1,6 m/s² beträgt, von einem Hügel losgelassen. Wie viele Sekunden vergehen, bis seine Geschwindigkeit {v} m/s erreicht?"),
        steps: ST(["v = g·t bağıntısından t = v / g."], ["t = {v} / 1,6 = {=v/1.6:0} s.", "t = {v} / 1.6 = {=v/1.6:0} s.", "t = {v} / 1,6 = {=v/1.6:0} s."]),
      },
    ],
  });

  // ---------- 8) Orta: ters soru, yerçekimi ivmesini bulma ----------
  gz(2, {
    id: "fiz11-dusme-gezegen-g-bulma", unit: "m/s²", decimals: 1,
    scenarios: [
      { // k1 yükseklik ve süre
        vars: { g: { values: [1.6, 2, 4, 6, 8, 25] }, t: { values: [2, 3, 4, 5] }, h: "g * t * t / 2" },
        answer: "2 * h / (t * t)", unit: "m/s²",
        distractors: ["h / (t * t)", "2 * h / t", "h / t", "4 * h / (t * t)", "h * t * t / 2"],
        figure: (v, f) => dusFig(f, { tur: "ucurum", ad: "rock", hl: "h = " + f.$("h") + " m", vl: "t = " + f.$("t") + " s", ek: [gcap(f, "g = ?", "g = ?", "g = ?")] }),
        text: TX("Bir gezegende yüzeyden {h} m yükseklikte serbest bırakılan taş yüzeye {t} s'de ulaşıyor. Gezegenin yüzeyindeki yerçekimi ivmesi kaç m/s²'dir? (Gezegende hava yoktur.)",
          "On a planet a stone released {h} m above the surface reaches the surface in {t} s. What is the gravitational acceleration at the planet's surface, in m/s²? (The planet has no air.)",
          "Auf einem Planeten erreicht ein {h} m über der Oberfläche losgelassener Stein die Oberfläche nach {t} s. Wie groß ist die Fallbeschleunigung an der Oberfläche in m/s²? (Der Planet hat keine Luft.)"),
        steps: ST(["h = ½·g·t² bağıntısından g = 2h / t²."], ["g = 2 · {h} / {t}² = {=2*h:1} / {=t*t:0} = {=2*h/(t*t):1} m/s²."]),
      },
      { // k2 hız ve yükseklik
        vars: { v: { values: [4, 8, 10, 12, 16, 20] }, h: { values: [4, 5, 8, 10, 16, 20, 25, 40] } },
        where: "abs(10 * v * v / (2 * h) - round(10 * v * v / (2 * h))) < 0.000001",
        answer: "v * v / (2 * h)", unit: "m/s²",
        distractors: ["v * v / h", "v / h", "2 * v * v / h", "v / (2 * h)", "v * v * h / 2"],
        figure: (v, f) => dusFig(f, { tur: "kule", ad: "ball", hl: "h = " + f.$("h") + " m", vl: "v = " + f.$("v") + " m/s", ek: [gcap(f, "g = ?", "g = ?", "g = ?")] }),
        text: TX("Bir gezegende {h} m yükseklikten serbest bırakılan top yüzeye {v} m/s hızla çarpıyor. Gezegenin yüzeyindeki yerçekimi ivmesi kaç m/s²'dir? (Hava direnci önemsizdir.)",
          "On a planet a ball released from a height of {h} m hits the surface at {v} m/s. What is the gravitational acceleration at the surface of the planet, in m/s²? (Air resistance is negligible.)",
          "Auf einem Planeten schlägt ein aus {h} m Höhe losgelassener Ball mit {v} m/s auf der Oberfläche auf. Wie groß ist die Fallbeschleunigung an der Oberfläche in m/s²? (Luftwiderstand vernachlässigbar.)"),
        steps: ST(["v² = 2·g·h bağıntısından g = v² / (2h)."], ["g = {v}² / (2 · {h}) = {=v*v:0} / {=2*h:0} = {=v*v/(2*h):1} m/s²."]),
      },
      { // k3 hız ve süre
        vars: { v: { values: [8, 12, 20, 24] }, t: { values: [2, 3, 4, 5, 6] } },
        where: "abs(10 * v / t - round(10 * v / t)) < 0.000001",
        answer: "v / t", unit: "m/s²",
        distractors: ["v * t", "v / (2 * t)", "2 * v / t", "v / (t * t)", "v * v / t"],
        figure: (v, f) => dusFig(f, { tur: "bina", ad: "marble", hl: "", vl: "v = " + f.$("v") + " m/s", ek: [f.text(236, 40, "t = " + f.$("t") + " s", { cls: "b", halo: true }), gcap(f, "g = ?", "g = ?", "g = ?")] }),
        text: TX("Bir araştırma robotu, bilinmeyen bir gök cisminin yüzeyinde bir bilyeyi serbest bırakıyor. Bilyenin hızı {t} s sonra {v} m/s ölçülüyor. Bu gök cisminin yüzeyindeki yerçekimi ivmesi kaç m/s²'dir?",
          "A research robot releases a marble on the surface of an unknown celestial body. The marble's speed is measured as {v} m/s after {t} s. What is the gravitational acceleration at this body's surface, in m/s²?",
          "Ein Forschungsroboter lässt auf der Oberfläche eines unbekannten Himmelskörpers eine Murmel los. Ihre Geschwindigkeit wird nach {t} s mit {v} m/s gemessen. Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Himmelskörpers in m/s²?"),
        steps: ST(["Serbest düşmede v = g·t olduğundan g = v / t."], ["g = {v} / {t} = {=v/t:1} m/s²."]),
      },
      { // k4 iki hız ölçümü
        vars: { g: { values: [1.6, 2, 2.5, 4, 5, 8] }, t1: { values: [1, 2] }, t2: { values: [3, 4, 5] }, v1: "g * t1", v2: "g * t2" },
        answer: "(v2 - v1) / (t2 - t1)", unit: "m/s²",
        distractors: ["(v2 + v1) / (t2 + t1)", "(v2 - v1) / (t2 + t1)", "v2 / t1", "(v2 - v1) * (t2 - t1)", "v1 / t2"],
        figure: (v, f) => dusFig(f, { tur: "kule", ad: "weight", hl: "", ek: [f.text(236, 40, FC(f, "t₁ = ", "t₁ = ", "t₁ = ") + f.$("t1") + " s: " + f.$("v1") + " m/s", { a: "end", cls: "b", halo: true }), f.text(280, 72, "t₂ = " + f.$("t2") + " s: " + f.$("v2") + " m/s", { a: "end", cls: "b", halo: true }), gcap(f, "g = ?", "g = ?", "g = ?")] }),
        text: TX("Bir gezegende serbest bırakılan cismin hızı, bırakıldıktan {t1} s sonra {v1} m/s, {t2} s sonra {v2} m/s ölçülüyor. Gezegenin yüzeyindeki yerçekimi ivmesi kaç m/s²'dir?",
          "On a planet the speed of a freely released object is measured as {v1} m/s {t1} s after release and {v2} m/s {t2} s after release. What is the gravitational acceleration at the planet's surface, in m/s²?",
          "Auf einem Planeten wird die Geschwindigkeit eines losgelassenen Körpers {t1} s nach dem Loslassen mit {v1} m/s und {t2} s danach mit {v2} m/s gemessen. Wie groß ist die Fallbeschleunigung an der Oberfläche in m/s²?"),
        steps: ST(["Hız eşit sürelerde eşit artar; ivme hız–zaman eğimidir: g = Δv / Δt."], ["g = ({v2} − {v1}) / ({t2} − {t1}) = {=v2-v1:1} / {=t2-t1:0} = {=(v2-v1)/(t2-t1):1} m/s²."]),
      },
      { // k5 Dünya'ya oranı
        vars: { g: { values: [2, 4, 5, 8], }, t: { values: [2, 3, 4, 5] }, h: "g * t * t / 2" },
        answer: "2 * h / (t * t) / 10", unit: "", decimals: 1,
        distractors: ["2 * h / (t * t)", "10 / (2 * h / (t * t))", "h / (t * t) / 10", "4 * h / (t * t) / 10", "2 * h / t / 10"],
        figure: (v, f) => dusFig(f, { tur: "ucurum", ad: "stone", hl: "h = " + f.$("h") + " m", vl: "t = " + f.$("t") + " s", ek: [gcap(f, "g(gezegen) / g(Dünya) = ?", "g(planet) / g(Earth) = ?", "g(Planet) / g(Erde) = ?")] }),
        text: TX("Bir gezegenin yüzeyinde {h} m yükseklikten serbest bırakılan taş yüzeye {t} s'de çarpıyor. Bu gezegendeki yerçekimi ivmesi, Dünya'daki yerçekimi ivmesinin (10 m/s²) kaç katıdır?",
          "On the surface of a planet a stone released from a height of {h} m hits the surface after {t} s. How many times the gravitational acceleration on Earth (10 m/s²) is the gravitational acceleration on this planet?",
          "Auf der Oberfläche eines Planeten schlägt ein aus {h} m Höhe losgelassener Stein nach {t} s auf. Das Wievielfache der Fallbeschleunigung auf der Erde (10 m/s²) beträgt die Fallbeschleunigung auf diesem Planeten?"),
        steps: ST(["Gezegenin ivmesi g = 2h / t² = 2 · {h} / {t}² = {=2*h/(t*t):1} m/s²."], ["Oran = {=2*h/(t*t):1} / 10 = {=2*h/(t*t)/10:1}.", "Ratio = {=2*h/(t*t):1} / 10 = {=2*h/(t*t)/10:1}.", "Verhältnis = {=2*h/(t*t):1} / 10 = {=2*h/(t*t)/10:1}."]),
      },
    ],
  });

  // ---------- 9) Zor: iki ortam karşılaştırması ----------
  gz(3, {
    id: "fiz11-dusme-gezegen-iki-ortam", unit: "m/s²", decimals: 2,
    scenarios: [
      { // k1 iki süreden gezegenin g'si
        vars: { tD: { values: [2, 3, 4, 5] }, r: { values: [2, 2.5, 5] }, tx: "r * tD" },
        answer: "10 * tD * tD / (tx * tx)", unit: "m/s²",
        distractors: ["10 * tx * tx / (tD * tD)", "10 * tD / tx", "10 * tx / tD", "5 * tD * tD / (tx * tx)", "20 * tD * tD / (tx * tx)"],
        figure: (v, f) => {
          const s = f.svg(300, 156);
          s.add(f.ground(10, 140, 142), f.ground(160, 290, 142), f.rect(50, 52, 30, 90, "obj"), f.rect(200, 52, 30, 90, "obj"),
            f.nesne("ball", 54, 28, 22, 22, ""), f.nesne("ball", 204, 28, 22, 22, ""), f.text(65, 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }), f.text(215, 14, FC(f, "gezegen", "planet", "Planet"), { cls: "b" }),
            f.text(65, 94, "t = " + f.$("tD") + " s", { cls: "b", halo: true, a: "middle" }), f.text(215, 94, "t = " + f.$("tx") + " s", { cls: "b", halo: true }));
          return s;
        },
        text: TX("Aynı yükseklikten serbest bırakılan bir taş, Dünya'da {tD} s'de, başka bir gezegende {tx} s'de yere düşüyor. Dünya'daki yerçekimi ivmesi 10 m/s² olduğuna göre bu gezegenin yüzeyindeki yerçekimi ivmesi kaç m/s²'dir? (Hava direnci önemsizdir.)",
          "A stone released from the same height reaches the ground in {tD} s on Earth and in {tx} s on another planet. If the gravitational acceleration on Earth is 10 m/s², what is it at the surface of this planet, in m/s²? (Air resistance is negligible.)",
          "Ein aus derselben Höhe losgelassener Stein erreicht den Boden auf der Erde nach {tD} s, auf einem anderen Planeten nach {tx} s. Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Planeten in m/s², wenn sie auf der Erde 10 m/s² beträgt? (Luftwiderstand vernachlässigbar.)"),
        steps: ST(["Dünya'da yükseklik h = ½ · 10 · {tD}² = {=5*tD*tD:0} m."], ["Gezegende aynı h için h = ½·g·{tx}² → g = 2h / {tx}² = {=10*tD*tD:0} / {=tx*tx:2} = {=10*tD*tD/(tx*tx):2} m/s².", "On the planet the same h gives h = ½·g·{tx}² → g = 2h / {tx}² = {=10*tD*tD:0} / {=tx*tx:2} = {=10*tD*tD/(tx*tx):2} m/s².", "Auf dem Planeten gilt für dasselbe h: h = ½·g·{tx}² → g = 2h / {tx}² = {=10*tD*tD:0} / {=tx*tx:2} = {=10*tD*tD/(tx*tx):2} m/s²."]),
      },
      { // k2 Dünya'daki hız → Ay'daki hız
        vars: { vD: { values: [10, 20, 30, 40, 50] } },
        answer: "sqrt(3.2 * vD * vD / 20)", unit: "m/s", decimals: 0,
        distractors: ["vD", "vD * 1.6 / 10", "vD / 10 * 1.6 * 10", "vD * sqrt(10 / 1.6)", "vD / 4"],
        figure: (v, f) => {
          const s = f.svg(300, 156);
          s.add(f.ground(10, 140, 142), f.ground(160, 290, 142), f.rect(50, 52, 30, 90, "obj"), f.rect(200, 52, 30, 90, "obj"),
            f.nesne("shot", 54, 28, 22, 22, ""), f.nesne("shot", 204, 28, 22, 22, ""), f.text(65, 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }), f.text(215, 14, FC(f, "Ay", "Moon", "Mond"), { cls: "b" }),
            f.text(65, 94, "v = " + f.$("vD") + " m/s", { cls: "b", halo: true }), f.text(215, 94, "v = ?", { cls: "b", halo: true }));
          return s;
        },
        text: TX("Bir cisim, Dünya'da belirli bir yükseklikten serbest bırakıldığında yere {vD} m/s hızla çarpıyor. Aynı cisim Ay'da aynı yükseklikten serbest bırakılsaydı yüzeye kaç m/s hızla çarpardı? (Dünya'da g = 10 m/s², Ay'da g = 1,6 m/s²; hava direnci önemsizdir.)",
          "An object released from a certain height on Earth hits the ground at {vD} m/s. At what speed, in m/s, would it hit the surface if released from the same height on the Moon? (g = 10 m/s² on Earth, g = 1.6 m/s² on the Moon; air resistance is negligible.)",
          "Ein auf der Erde aus einer bestimmten Höhe losgelassener Körper schlägt mit {vD} m/s am Boden auf. Mit welcher Geschwindigkeit in m/s würde er auf der Mondoberfläche aufschlagen, wenn er aus derselben Höhe losgelassen würde? (Erde: g = 10 m/s², Mond: g = 1,6 m/s²; Luftwiderstand vernachlässigbar.)"),
        steps: ST(["Dünya'da yükseklik: h = v² / (2g) = {vD}² / 20 = {=vD*vD/20:0} m."], ["Ay'da v = √(2 · 1,6 · {=vD*vD/20:0}) = √{=3.2*vD*vD/20:0} = {=sqrt(3.2*vD*vD/20):0} m/s.", "On the Moon v = √(2 · 1.6 · {=vD*vD/20:0}) = √{=3.2*vD*vD/20:0} = {=sqrt(3.2*vD*vD/20):0} m/s.", "Auf dem Mond v = √(2 · 1,6 · {=vD*vD/20:0}) = √{=3.2*vD*vD/20:0} = {=sqrt(3.2*vD*vD/20):0} m/s."]),
      },
      { // k3 Ay'daki süre → Dünya'daki süre
        vars: { tA: { values: [5, 10, 15, 20] } },
        answer: "sqrt(1.6 * tA * tA / 10)", unit: "s", decimals: 0,
        distractors: ["tA", "tA * 1.6 / 10", "tA * 10 / 1.6", "tA * sqrt(10 / 1.6)", "tA / 2"],
        figure: (v, f) => {
          const s = f.svg(300, 156);
          s.add(f.ground(10, 140, 142), f.ground(160, 290, 142), f.rect(50, 52, 30, 90, "obj"), f.rect(200, 52, 30, 90, "obj"),
            f.nesne("stone", 54, 28, 22, 22, ""), f.nesne("stone", 204, 28, 22, 22, ""), f.text(65, 14, FC(f, "Ay", "Moon", "Mond"), { cls: "b" }), f.text(215, 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }),
            f.text(65, 94, "t = " + f.$("tA") + " s", { cls: "b", halo: true }), f.text(215, 94, "t = ?", { cls: "b", halo: true }));
          return s;
        },
        text: TX("Ay'da bir yükseklikten serbest bırakılan taş yüzeye {tA} s'de ulaşıyor. Aynı taş Dünya'da aynı yükseklikten serbest bırakılsaydı kaç saniyede yere düşerdi? (Ay'da g = 1,6 m/s², Dünya'da g = 10 m/s²; hava direnci önemsizdir.)",
          "A stone released from some height on the Moon reaches the surface in {tA} s. How many seconds would it take to reach the ground if released from the same height on Earth? (g = 1.6 m/s² on the Moon, g = 10 m/s² on Earth; air resistance is negligible.)",
          "Ein auf dem Mond aus einer Höhe losgelassener Stein erreicht die Oberfläche nach {tA} s. Wie viele Sekunden würde er auf der Erde aus derselben Höhe bis zum Boden brauchen? (Mond: g = 1,6 m/s², Erde: g = 10 m/s²; Luftwiderstand vernachlässigbar.)"),
        steps: ST(["Ay'da yükseklik: h = ½ · 1,6 · {tA}² = {=0.8*tA*tA:0} m.", "On the Moon: h = ½ · 1.6 · {tA}² = {=0.8*tA*tA:0} m.", "Auf dem Mond: h = ½ · 1,6 · {tA}² = {=0.8*tA*tA:0} m."],
          ["Dünya'da t = √(2h / 10) = √(2 · {=0.8*tA*tA:0} / 10) = {=sqrt(1.6*tA*tA/10):0} s.", "On Earth t = √(2h / 10) = √(2 · {=0.8*tA*tA:0} / 10) = {=sqrt(1.6*tA*tA/10):0} s.", "Auf der Erde t = √(2h / 10) = √(2 · {=0.8*tA*tA:0} / 10) = {=sqrt(1.6*tA*tA/10):0} s."]),
      },
      { // k4 g = 40 gezegeni: Dünya'daki süreden çarpma hızı
        vars: { tD: { values: [1, 2, 3, 4] } },
        answer: "20 * tD", unit: "m/s", decimals: 0,
        distractors: ["10 * tD", "40 * tD", "sqrt(400) * tD * tD", "5 * tD", "80 * tD"],
        figure: (v, f) => {
          const s = f.svg(300, 156);
          s.add(f.ground(10, 140, 142), f.ground(160, 290, 142), f.rect(50, 52, 30, 90, "obj"), f.rect(200, 52, 30, 90, "obj"),
            f.nesne("weight", 54, 28, 22, 22, ""), f.nesne("weight", 204, 28, 22, 22, ""), f.text(65, 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }), f.text(215, 14, "g = 40 m/s²", { cls: "b" }),
            f.text(65, 94, "t = " + f.$("tD") + " s", { cls: "b", halo: true }), f.text(215, 94, "v = ?", { cls: "b", halo: true }));
          return s;
        },
        text: TX("Dünya'da bir yükseklikten serbest bırakılan cisim yere {tD} s'de ulaşıyor. Aynı cisim, yerçekimi ivmesi 40 m/s² olan bir gezegende aynı yükseklikten serbest bırakılırsa yüzeye kaç m/s hızla çarpar? (Dünya'da g = 10 m/s²; hava direnci önemsizdir.)",
          "An object released from some height on Earth reaches the ground in {tD} s. At what speed, in m/s, does it hit the surface if released from the same height on a planet with gravitational acceleration 40 m/s²? (g = 10 m/s² on Earth; air resistance is negligible.)",
          "Ein auf der Erde aus einer Höhe losgelassener Körper erreicht den Boden nach {tD} s. Mit welcher Geschwindigkeit in m/s schlägt er auf, wenn er aus derselben Höhe auf einem Planeten mit der Fallbeschleunigung 40 m/s² losgelassen wird? (Erde: g = 10 m/s²; Luftwiderstand vernachlässigbar.)"),
        steps: ST(["Dünya'da yükseklik: h = ½ · 10 · {tD}² = {=5*tD*tD:0} m."], ["Diğer gezegende v = √(2 · 40 · {=5*tD*tD:0}) = √{=400*tD*tD:0} = {=20*tD:0} m/s.", "On the other planet v = √(2 · 40 · {=5*tD*tD:0}) = √{=400*tD*tD:0} = {=20*tD:0} m/s.", "Auf dem anderen Planeten v = √(2 · 40 · {=5*tD*tD:0}) = √{=400*tD*tD:0} = {=20*tD:0} m/s."]),
      },
      { // k5 Ay'da kazanılan hızı Dünya'da kazanmak için gereken yükseklik
        vars: { tA: { values: [5, 10, 15, 20] } },
        answer: "(1.6 * tA) ^ 2 / 20", unit: "m", decimals: 1,
        distractors: ["(1.6 * tA) ^ 2 / 3.2", "1.6 * tA / 10", "(1.6 * tA) ^ 2 / 10", "0.8 * tA * tA", "1.6 * tA * tA / 20"],
        figure: (v, f) => {
          const s = f.svg(300, 156);
          s.add(f.ground(10, 140, 142), f.ground(160, 290, 142), f.rect(50, 52, 30, 90, "obj"), f.rect(200, 52, 30, 90, "obj"),
            f.nesne("ball", 54, 28, 22, 22, ""), f.nesne("ball", 204, 62, 22, 22, ""), f.text(65, 14, FC(f, "Ay", "Moon", "Mond"), { cls: "b" }), f.text(215, 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }),
            f.text(65, 94, "t = " + f.$("tA") + " s", { cls: "b", halo: true }), f.dimV(250, 84, 142, "h = ?", false, true));
          return s;
        },
        text: TX("Ay'da serbest bırakılan bir cisim {tA} s sonra belirli bir hıza ulaşıyor. Aynı hıza Dünya'da serbest bırakılan bir cismin ulaşabilmesi için kaç m yükseklikten bırakılması gerekir? (Ay'da g = 1,6 m/s², Dünya'da g = 10 m/s²; hava direnci önemsizdir.)",
          "An object released on the Moon reaches a certain speed after {tA} s. From what height, in m, must an object be released on Earth to reach the same speed? (g = 1.6 m/s² on the Moon, g = 10 m/s² on Earth; air resistance is negligible.)",
          "Ein auf dem Mond losgelassener Körper erreicht nach {tA} s eine bestimmte Geschwindigkeit. Aus welcher Höhe in m muss ein Körper auf der Erde losgelassen werden, um dieselbe Geschwindigkeit zu erreichen? (Mond: g = 1,6 m/s², Erde: g = 10 m/s²; Luftwiderstand vernachlässigbar.)"),
        steps: ST(["Ay'da hız: v = 1,6 · {tA} = {=1.6*tA:0} m/s.", "On the Moon: v = 1.6 · {tA} = {=1.6*tA:0} m/s.", "Auf dem Mond: v = 1,6 · {tA} = {=1.6*tA:0} m/s."],
          ["Dünya'da h = v² / (2g) = {=(1.6*tA)^2:0} / 20 = {=(1.6*tA)^2/20:1} m.", "On Earth h = v² / (2g) = {=(1.6*tA)^2:0} / 20 = {=(1.6*tA)^2/20:1} m.", "Auf der Erde h = v² / (2g) = {=(1.6*tA)^2:0} / 20 = {=(1.6*tA)^2/20:1} m."]),
      },
    ],
  });
})();
