// FİZİK · hareket (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile49.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "karsilikli-yaklasma" (11 | hareket | orta): birbirine doğru hareket eden iki cisim (en az biri sabit ivmeli) ----------
  // Ortak model: iki cismin aldığı yolların toplamı aradaki uzaklığa eşittir (x₁ + x₂ = d); konum–zaman bağıntısı x = v₀·t + a·t²/2.
  {
    const { X, FC } = QB.ORTAK;
    const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    const ters = (f, ad, cx, cy) => `<g transform="translate(${2 * cx} 0) scale(-1 1)">${f.simge(ad, cx, cy)}</g>`;
    // yatay yol sahnesi: soldaki cisim sağa, sağdaki sola bakar; o = {sol, sag (simge adı), etL, etR (üstte), okL, okR (ok yazıları), d (ölçü yazısı)}
    const yol = (f, o) => {
      const s = f.svg(340, 156), yg = 96, xL = 50, xR = 290;
      s.add(f.ground(14, 326, yg), f.simge(o.sol, xL, yg - 13), ters(f, o.sag, xR, yg - 13),
        f.arrow(xL + 26, 52, xL + 70, 52), et(f, xL + 48, 38, o.okL), f.arrow(xR - 26, 52, xR - 70, 52), et(f, xR - 48, 38, o.okR),
        et(f, 14, 66, o.etL, "start"), et(f, 326, 66, o.etR, "end"), f.dimH(xL, xR, 128, o.d, true));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-karsilikli-yaklasma-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "karsilikli-yaklasma", celdiriciIsaret: true,
      unit: "s",
      scenarios: [
        { // k1 paralel raylarda iki tren duruştan birbirine doğru → yan yana gelme süresi
          vars: { a1: { values: [0.5, 1, 1.5] }, a2: { values: [1, 1.5, 2] }, t: { values: [10, 12, 15, 20] }, d: "(a1 + a2) * t * t / 2" },
          where: ["abs(a1 - a2) > 0.1", E1("d")],
          answer: "t", decimals: 1, unit: "s",
          distractors: ["t / sqrt(2)", "t * sqrt(2)", "t * sqrt((a1 + a2) / a1)", "t * sqrt((a1 + a2) / a2)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), y1 = 56, y2 = 112, xL = 50, xR = 290;
            s.add(f.line(14, y1, 326, y1, "ln thick"), f.line(14, y2, 326, y2, "ln thick"),
              f.simge("train", xL, y1 - 13), ters(f, "train", xR, y2 - 13),
              f.arrow(xL + 26, y1 - 32, xL + 66, y1 - 32), et(f, xL + 76, y1 - 32, "A: " + f.n(v.a1) + " m/s²", "start"),
              f.arrow(xR - 26, y2 - 32, xR - 66, y2 - 32), et(f, xR - 76, y2 - 32, "B: " + f.n(v.a2) + " m/s²", "end"),
              f.dimH(xL, xR, 140, f.n(v.d) + " m"));
            return s;
          },
          text: X((w) => w("Birbirine paralel iki rayın üzerindeki A ve B trenlerinin ön uçları arasında yatay doğrultuda {d} m vardır. İki tren aynı anda durgun hâlden birbirine doğru harekete geçiyor; A {a1} m/s², B {a2} m/s² sabit ivmeyle hızlanıyor. Trenlerin ön uçları kaç saniye sonra yan yana gelir?",
            "Trains A and B stand on two parallel tracks with their fronts {d} m apart along the track. Both start from rest at the same moment towards each other; A speeds up at a constant {a1} m/s² and B at {a2} m/s². After how many seconds are the fronts of the trains level with each other?",
            "Die Züge A und B stehen auf zwei parallelen Gleisen; ihre Spitzen sind entlang der Strecke {d} m voneinander entfernt. Beide fahren gleichzeitig aus der Ruhe aufeinander zu; A beschleunigt konstant mit {a1} m/s², B mit {a2} m/s². Nach wie vielen Sekunden sind die Zugspitzen auf gleicher Höhe?")),
          steps: X((w) => [
            w("t anında A'nın yolu {a1}·t²/2, B'nin yolu {a2}·t²/2'dir; yan yana gelince yolların toplamı {d} m olur.", "At time t, A has covered {a1}·t²/2 and B {a2}·t²/2; when they are level the distances add up to {d} m.", "Zur Zeit t hat A {a1}·t²/2 und B {a2}·t²/2 zurückgelegt; auf gleicher Höhe ergeben die Wege zusammen {d} m."),
            w("({a1} + {a2})·t²/2 = {d} → t² = 2·{d}/{=a1+a2:1} = {=t*t} → t = {t} s.", "({a1} + {a2})·t²/2 = {d} → t² = 2·{d}/{=a1+a2:1} = {=t*t} → t = {t} s.", "({a1} + {a2})·t²/2 = {d} → t² = 2·{d}/{=a1+a2:1} = {=t*t} → t = {t} s.")]),
        },
        { // k2 sabit hızlı bisikletli ile karşıdan duruştan hızlanan otomobil → otomobilin aldığı yol
          vars: { v: { values: [4, 5, 6] }, a: { values: [1, 2, 3] }, t: { values: [4, 6, 8, 10] }, d: "v * t + a * t * t / 2" },
          where: ["abs(v * t - a * t * t / 2) > 1", "d <= 200"],
          answer: "a * t * t / 2", decimals: 0, unit: "m",
          distractors: ["v * t", "d / 2", "a * t * t", "d"],
          figure: (v, f) => yol(f, { sol: "bike", sag: "car", etL: FC(f, "bisikletli", "cyclist", "Radfahrer"), etR: FC(f, "otomobil", "car", "Auto"),
            okL: f.n(v.v) + " m/s", okR: f.n(v.a) + " m/s²", d: f.n(v.d) + " m" }),
          text: X((w) => w("Düz bir yolda {v} m/s sabit hızla giden bir bisikletli, karşısında {d} m ileride duran bir otomobile doğru ilerliyor. Tam o anda otomobil durgun hâlden bisikletliye doğru {a} m/s² sabit ivmeyle harekete geçiyor. Karşılaşıncaya kadar otomobil kaç m yol alır?",
            "On a straight road a cyclist moving at a constant {v} m/s heads towards a car standing {d} m ahead. At that very moment the car starts from rest towards the cyclist with a constant acceleration of {a} m/s². How far, in m, does the car travel before they meet?",
            "Auf einer geraden Straße fährt ein Radfahrer mit konstant {v} m/s auf ein {d} m entferntes, stehendes Auto zu. Genau in diesem Moment fährt das Auto aus der Ruhe mit der konstanten Beschleunigung {a} m/s² auf den Radfahrer zu. Wie viele Meter legt das Auto bis zum Treffen zurück?")),
          steps: X((w) => [
            w("Yolların toplamı {d} m: {v}·t + {a}·t²/2 = {d}. Bu denklemin pozitif kökü t = {t} s'dir ({v}·{t} + {a}·{=t*t}/2 = {d}).", "The distances add up to {d} m: {v}·t + {a}·t²/2 = {d}. The positive root is t = {t} s ({v}·{t} + {a}·{=t*t}/2 = {d}).", "Die Wege ergeben zusammen {d} m: {v}·t + {a}·t²/2 = {d}. Die positive Lösung ist t = {t} s ({v}·{t} + {a}·{=t*t}/2 = {d})."),
            w("Otomobilin yolu x = a·t²/2 = {a}·{=t*t}/2 = {=a*t*t/2} m (bisikletli {=v*t} m gider).", "The car's distance x = a·t²/2 = {a}·{=t*t}/2 = {=a*t*t/2} m (the cyclist covers {=v*t} m).", "Weg des Autos x = a·t²/2 = {a}·{=t*t}/2 = {=a*t*t/2} m (der Radfahrer fährt {=v*t} m).")]),
        },
        { // k3 asansör kabini ile karşı ağırlığı aynı halatla zıt yönde ivmeleniyor → aynı yüksekliğe gelme süresi
          vars: { a: { values: [0.5, 1, 1.5, 2] }, t: { values: [3, 4, 5, 6] }, h: "a * t * t" },
          where: ["h >= 8", "h <= 60"],
          answer: "t", decimals: 1, unit: "s",
          distractors: ["t * sqrt(2)", "t / sqrt(2)", "2 * t", "t / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 200), xk = 164, xa = 196, yt = 14, yb = 190, yk = 78, ya = 162;
            s.add(f.tavan(130, 230, yt), f.line(180, yt, 180, yt + 14), f.makara(180, yt + 28, 16, 2.5), f.line(xk, yt + 28, xk, yk - 22), f.line(xa, yt + 28, xa, ya - 14),
              f.rect(xk - 18, yk - 22, 36, 44, "obj", 2), f.rect(xa - 12, ya - 14, 24, 28, "obj", 2), f.line(100, yb, 260, yb),
              f.arrow(xk - 28, yk - 12, xk - 28, yk + 24), et(f, xk - 34, yk + 6, FC(f, "kabin", "car", "Kabine"), "end"),
              f.arrow(xa + 22, ya + 10, xa + 22, ya - 26), et(f, xa - 20, ya + 4, FC(f, "karşı ağırlık", "counterweight", "Gegengewicht"), "end"),
              f.dimV(300, yk, ya, f.n(v.h) + " m"), et(f, 40, 120, "a = " + f.n(v.a) + " m/s²", "start"));
            return s;
          },
          text: X((w) => w("Bir asansörün kabini ile karşı ağırlığı, makaradan geçen aynı halatın iki ucuna bağlıdır. Başlangıçta durgun olan kabinin orta noktası, karşı ağırlığın orta noktasından {h} m yukarıdadır. Motor çalışınca kabin aşağı, karşı ağırlık yukarı doğru, ikisi de {a} m/s² büyüklüğünde sabit ivmeyle harekete geçiyor. Kabin ile karşı ağırlığın orta noktaları kaç saniye sonra aynı yüksekliğe gelir?",
            "The car of a lift and its counterweight are tied to the two ends of the same rope over a pulley. At the start both are at rest and the midpoint of the car is {h} m above the midpoint of the counterweight. When the motor starts, the car moves down and the counterweight up, both with a constant acceleration of magnitude {a} m/s². After how many seconds are the midpoints of the car and the counterweight at the same height?",
            "Die Kabine eines Aufzugs und ihr Gegengewicht hängen an den beiden Enden desselben Seils über einer Rolle. Anfangs ruhen beide, und die Mitte der Kabine liegt {h} m über der Mitte des Gegengewichts. Beim Start des Motors bewegt sich die Kabine nach unten und das Gegengewicht nach oben, beide mit konstanter Beschleunigung vom Betrag {a} m/s². Nach wie vielen Sekunden sind die Mitten von Kabine und Gegengewicht auf gleicher Höhe?")),
          steps: X((w) => [
            w("Halat aynı olduğundan iki cisim eşit yol alır: her biri {a}·t²/2. Aynı yükseklikte iki yolun toplamı {h} m'dir.", "Since the rope is shared, both move equal distances, each {a}·t²/2. At the same height the two distances add up to {h} m.", "Wegen des gemeinsamen Seils legen beide gleiche Wege zurück, jeweils {a}·t²/2. Auf gleicher Höhe ergeben die beiden Wege zusammen {h} m."),
            w("2·({a}·t²/2) = {h} → t² = {h}/{a} = {=t*t} → t = {t} s.", "2·({a}·t²/2) = {h} → t² = {h}/{a} = {=t*t} → t = {t} s.", "2·({a}·t²/2) = {h} → t² = {h}/{a} = {=t*t} → t = {t} s.")]),
        },
        { // k4 dar yolda karşılıklı iki araç aynı anda fren yapıyor → çarpışmamak için en küçük uzaklık
          vars: { v1: { values: [10, 15, 20] }, v2: { values: [10, 12, 16] }, a1: { values: [5] }, a2: { values: [4] } },
          where: [E1("v1 * v1 / 10 + v2 * v2 / 8")],
          answer: "v1 * v1 / 10 + v2 * v2 / 8", decimals: 1, unit: "m",
          distractors: ["v1 * v1 / 10", "(v1 + v2) * (v1 + v2) / 18", "v1 * v1 / 5 + v2 * v2 / 4", "(v1 * v1 + v2 * v2) / 9"],
          figure: (v, f) => yol(f, { sol: "car", sag: "wagon", etL: FC(f, "otomobil: ", "car: ", "Auto: ") + "5 m/s²", etR: FC(f, "kamyonet: ", "van: ", "Transporter: ") + "4 m/s²",
            okL: f.n(v.v1) + " m/s", okR: f.n(v.v2) + " m/s", d: "d = ?" }),
          text: X((w) => w("Tek şeritli dar bir köy yolunda bir otomobil {v1} m/s, karşıdan gelen bir kamyonet {v2} m/s hızla birbirine doğru gidiyor. Sürücüler birbirini görür görmez aynı anda frene basıyor; otomobil 5 m/s², kamyonet 4 m/s² büyüklüğünde sabit ivmeyle yavaşlıyor. Araçların çarpışmadan durabilmesi için fren anında aralarındaki uzaklık d en az kaç m olmalıdır?",
            "On a narrow single-lane village road a car at {v1} m/s and an oncoming van at {v2} m/s head towards each other. The drivers see each other and brake at the same moment; the car slows down at a constant 5 m/s² and the van at 4 m/s². What is the smallest distance d between them at the moment of braking, in m, for both to stop without colliding?",
            "Auf einer schmalen, einspurigen Dorfstraße fahren ein Auto mit {v1} m/s und ein entgegenkommender Transporter mit {v2} m/s aufeinander zu. Die Fahrer bremsen gleichzeitig, sobald sie sich sehen; das Auto verzögert konstant mit 5 m/s², der Transporter mit 4 m/s². Wie groß muss der Abstand d beim Bremsbeginn mindestens sein, damit beide ohne Zusammenstoß anhalten, in m?")),
          steps: X((w) => [
            w("Her aracın durma yolu v²/(2a): otomobil {=v1*v1}/10 = {=v1*v1/10:1} m, kamyonet {=v2*v2}/8 = {=v2*v2/8:1} m.", "Each vehicle's stopping distance is v²/(2a): car {=v1*v1}/10 = {=v1*v1/10:1} m, van {=v2*v2}/8 = {=v2*v2/8:1} m.", "Anhalteweg jedes Fahrzeugs v²/(2a): Auto {=v1*v1}/10 = {=v1*v1/10:1} m, Transporter {=v2*v2}/8 = {=v2*v2/8:1} m."),
            w("İkisi de durana kadar yollar toplanır: d = {=v1*v1/10:1} + {=v2*v2/8:1} = {=v1*v1/10+v2*v2/8:1} m.", "The distances until both have stopped add up: d = {=v1*v1/10:1} + {=v2*v2/8:1} = {=v1*v1/10+v2*v2/8:1} m.", "Die Wege bis zum Stillstand beider addieren sich: d = {=v1*v1/10:1} + {=v2*v2/8:1} = {=v1*v1/10+v2*v2/8:1} m.")]),
        },
        { // k5 biri sabit hızla giderken diğeri gecikmeli ve duruştan hızlanarak karşıdan geliyor → karşılaşma anı
          vars: { vA: { values: [3, 4, 5] }, T0: { values: [2, 3, 4] }, a: { values: [1, 2] }, t: { values: [2, 4, 6] }, d: "vA * (T0 + t) + a * t * t / 2" },
          where: ["d <= 120", "abs(d / vA - (T0 + t)) > 0.5", "abs(T0 + 2 * t - d / vA) > 0.5"],
          answer: "T0 + t", decimals: 1, unit: "s",
          distractors: ["t", "d / vA", "T0 + 2 * t", "T0 + t * sqrt(2)"],
          figure: (v, f) => yol(f, { sol: "cart", sag: "robot", etL: FC(f, "bagaj arabası", "baggage tug", "Gepäckschlepper"), etR: FC(f, "forklift", "forklift", "Gabelstapler"),
            okL: f.n(v.vA) + " m/s", okR: f.n(v.a) + " m/s²", d: f.n(v.d) + " m" }),
          text: X((w) => w("Bir hangarda, aralarında {d} m bulunan iki noktadan birinden elektrikli bir bagaj arabası {vA} m/s sabit hızla diğerine doğru yola çıkıyor. Bundan {T0} s sonra öbür noktada duran bir forklift, durgun hâlden {a} m/s² sabit ivmeyle bagaj arabasına doğru harekete geçiyor. Bagaj arabası yola çıktıktan kaç saniye sonra iki araç karşılaşır?",
            "In a hangar two points are {d} m apart. An electric baggage tug leaves one point towards the other at a constant {vA} m/s. {T0} s later a forklift standing at the other point starts from rest towards the tug with a constant acceleration of {a} m/s². How many seconds after the tug sets off do the two vehicles meet?",
            "In einer Halle liegen zwei Punkte {d} m auseinander. Ein elektrischer Gepäckschlepper fährt vom einen Punkt mit konstant {vA} m/s zum anderen los. {T0} s später fährt ein am anderen Punkt stehender Gabelstapler aus der Ruhe mit der konstanten Beschleunigung {a} m/s² auf den Schlepper zu. Wie viele Sekunden nach der Abfahrt des Schleppers treffen sich die beiden Fahrzeuge?")),
          steps: X((w) => [
            w("İlk {T0} s'de bagaj arabası {=vA*T0} m gider; aralarında {=d-vA*T0} m kalır. Forklift kalktıktan t s sonra: {vA}·t + {a}·t²/2 = {=d-vA*T0}.", "In the first {T0} s the tug covers {=vA*T0} m, leaving {=d-vA*T0} m. t s after the forklift starts: {vA}·t + {a}·t²/2 = {=d-vA*T0}.", "In den ersten {T0} s fährt der Schlepper {=vA*T0} m; es bleiben {=d-vA*T0} m. t s nach dem Start des Gabelstaplers: {vA}·t + {a}·t²/2 = {=d-vA*T0}."),
            w("Pozitif kök t = {t} s; bagaj arabasının yola çıkışından itibaren geçen süre {T0} + {t} = {=T0+t} s.", "The positive root is t = {t} s; the time since the tug set off is {T0} + {t} = {=T0+t} s.", "Die positive Lösung ist t = {t} s; seit der Abfahrt des Schleppers vergehen {T0} + {t} = {=T0+t} s.")]),
        },
      ],
    });
  }
})();
