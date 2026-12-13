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

  // ---------- Aile "oran-olcekleme" (11 | hareket | orta): sabit ivmeli harekette x ∝ t² ve x ∝ v² oranları ----------
  // Ortak model: ivme bilinmeden iki durumun oranı kurulur (durgun başlangıçta x = a·t²/2, v² = 2·a·x; durana kadar yavaşlamada tersi).
  {
    const { X, FC } = QB.ORTAK;
    const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    QB.add({
      id: "fiz11-hareket-oran-olcekleme-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "oran-olcekleme", celdiriciIsaret: true,
      unit: "s",
      scenarios: [
        { // k1 metro treni: ilk d₁ metre t₁ sürede → D metre kaç saniyede (x ∝ t²)
          vars: { t1: { values: [2, 3, 4, 5] }, d1: { values: [3, 4, 5, 6, 8] }, n: { values: [9, 16, 25] }, D: "n * d1" },
          where: ["2 * d1 / (t1 * t1) >= 0.5", "2 * d1 / (t1 * t1) <= 1.5", "D <= 200"],
          answer: "t1 * sqrt(n)", decimals: 1, unit: "s",
          distractors: ["t1 * n", "t1 * (sqrt(n) - 1)", "t1 * n / 2", "t1 * sqrt(2 * n)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yg = 70, x0 = 40, x1 = 40 + 270 / v.n, x2 = 310;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.simge("train", x0, yg - 13), f.line(x1, yg - 6, x1, yg + 6), f.line(x2, yg - 6, x2, yg + 6),
              f.dimH(x0, x1, yg + 34, "", true), et(f, x0, yg + 62, f.n(v.d1) + " m, " + f.n(v.t1) + " s", "start"),
              f.dimH(x0, x2, yg + 80, f.n(v.D) + " m, t = ?", true), et(f, x0 + 30, yg - 36, FC(f, "durgun hâlden", "from rest", "aus der Ruhe"), "start"));
            return s;
          },
          text: X((w) => w("Bir metro treni duraktan durgun hâlden sabit ivmeyle harekete geçiyor ve ilk {t1} saniyede {d1} m yol alıyor. Tren aynı ivmeyle hızlanmayı sürdürürse kalkıştan itibaren {D} m yolu kaç saniyede alır?",
            "A metro train leaves a station from rest with constant acceleration and covers {d1} m in the first {t1} seconds. If it keeps speeding up with the same acceleration, how many seconds after departure has it covered {D} m?",
            "Eine U-Bahn fährt aus dem Stand mit konstanter Beschleunigung an und legt in den ersten {t1} Sekunden {d1} m zurück. Wie viele Sekunden nach der Abfahrt hat sie {D} m zurückgelegt, wenn sie mit derselben Beschleunigung weiter beschleunigt?")),
          steps: X((w) => [
            w("Durgun başlangıçta x = a·t²/2 olduğundan yol zamanın karesiyle orantılıdır: {D}/{d1} = (t/{t1})².", "Starting from rest, x = a·t²/2, so the distance is proportional to the square of the time: {D}/{d1} = (t/{t1})².", "Aus der Ruhe gilt x = a·t²/2, der Weg ist also proportional zum Quadrat der Zeit: {D}/{d1} = (t/{t1})²."),
            w("t/{t1} = √{n} = {=sqrt(n)} → t = {t1}·{=sqrt(n)} = {=t1*sqrt(n):1} s.", "t/{t1} = √{n} = {=sqrt(n)} → t = {t1}·{=sqrt(n)} = {=t1*sqrt(n):1} s.", "t/{t1} = √{n} = {=sqrt(n)} → t = {t1}·{=sqrt(n)} = {=t1*sqrt(n):1} s.")]),
        },
        { // k2 uçak pistte: v₁ hızına d₁ metrede ulaşıyor → kalkış hızı v₂ için pist uzunluğu (x ∝ v²)
          vars: { v1: { values: [20, 25, 30] }, d1: { values: [80, 100, 120, 150, 200, 250] }, v2: { values: [60, 70, 75, 80] } },
          where: ["v1 * v1 / (2 * d1) >= 1.5", "v1 * v1 / (2 * d1) <= 4", E1("d1 * v2 * v2 / (v1 * v1)"), "d1 * v2 * v2 / (v1 * v1) <= 3000"],
          answer: "d1 * v2 * v2 / (v1 * v1)", decimals: 1, unit: "m",
          distractors: ["d1 * v2 / v1", "d1 * v2 * v2 / (v1 * v1) - d1", "2 * d1 * v2 / v1", "d1 * sqrt(v2 / v1)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yg = 86, x0 = 40, x1 = 120, x2 = 312, px = x0 - 12;
            s.add(f.ground(14, 326, yg),
              f.path(`M${px},${yg - 12} L${px + 46},${yg - 12} Q${px + 56},${yg - 12} ${px + 56},${yg - 17} Q${px + 56},${yg - 22} ${px + 46},${yg - 22} L${px + 10},${yg - 22} L${px + 4},${yg - 34} L${px - 2},${yg - 34} L${px},${yg - 22} Z`, "obj"),
              f.line(px + 18, yg - 17, px + 34, yg - 17), f.line(px + 26, yg - 12, px + 26, yg - 4), f.dot(px + 26, yg - 3, 2.5),
              f.line(x1, yg - 6, x1, yg + 6), f.line(x2, yg - 6, x2, yg + 6),
              et(f, x1 + 4, yg - 34, "v₁ = " + f.n(v.v1) + " m/s"), et(f, x2, yg - 22, "v₂ = " + f.n(v.v2) + " m/s", "end"),
              f.dimH(x0, x1, yg + 30, f.n(v.d1) + " m", true), f.dimH(x0, x2, yg + 50, "?", true));
            return s;
          },
          text: X((w) => w("Bir yolcu uçağı pistin başından durgun hâlden sabit ivmeyle hızlanıyor ve {d1} m yol aldığında hızı {v1} m/s oluyor. Uçağın havalanabilmesi için hızının {v2} m/s'ye ulaşması gerekiyor. Aynı ivmeyle hızlanan uçak için pistin başından itibaren en az kaç m pist gerekir?",
            "An airliner speeds up from rest at the start of the runway with constant acceleration and reaches {v1} m/s after covering {d1} m. To take off it must reach {v2} m/s. What minimum runway length, in m from the start, does the plane need when it keeps the same acceleration?",
            "Ein Passagierflugzeug beschleunigt am Anfang der Startbahn aus der Ruhe konstant und hat nach {d1} m die Geschwindigkeit {v1} m/s. Zum Abheben muss es {v2} m/s erreichen. Wie viele Meter Startbahn braucht das Flugzeug bei gleicher Beschleunigung mindestens, vom Anfang aus gemessen?")),
          steps: X((w) => [
            w("Durgun başlangıçta v² = 2·a·x; ivme aynı olduğundan yol hızın karesiyle orantılıdır: x/{d1} = ({v2}/{v1})².", "From rest, v² = 2·a·x; with the same acceleration the distance is proportional to the square of the speed: x/{d1} = ({v2}/{v1})².", "Aus der Ruhe gilt v² = 2·a·x; bei gleicher Beschleunigung ist der Weg proportional zum Quadrat der Geschwindigkeit: x/{d1} = ({v2}/{v1})²."),
            w("x = {d1}·({=v2/v1:2})² = {=d1*v2*v2/(v1*v1):1} m.", "x = {d1}·({=v2/v1:2})² = {=d1*v2*v2/(v1*v1):1} m.", "x = {d1}·({=v2/v1:2})² = {=d1*v2*v2/(v1*v1):1} m.")]),
        },
        { // k3 eğik makaralı rampada kayan koli: ilk L₁ metrede v₁ → rampanın sonunda hız (v ∝ √x)
          vars: { L1: { values: [1, 1.5, 2, 3] }, v1: { values: [1, 1.5, 2] }, n: { values: [4, 9, 16] }, L: "n * L1" },
          where: ["v1 * v1 / (2 * L1) >= 0.3", "v1 * v1 / (2 * L1) <= 2", "L <= 30"],
          answer: "v1 * sqrt(n)", decimals: 1, unit: "m/s",
          distractors: ["v1 * n", "v1 * sqrt(n - 1)", "v1 * sqrt(n + 1)", "v1 * sqrt(2 * n)"],
          figure: (v, f) => {
            const s = f.svg(340, 214), U = 270, xm = U / v.n, c = Math.cos(18 * Math.PI / 180), sn = Math.sin(18 * Math.PI / 180);
            const P = (u, w) => [30 + u * c - w * sn, 40 + u * sn + w * c];  // u: rampa boyunca, w: rampaya dik (aşağı +)
            const L = (u1, w1, u2, w2, cls) => { const [a1, b1] = P(u1, w1), [a2, b2] = P(u2, w2); return f.line(a1, b1, a2, b2, cls); };
            const olcu = (u1, u2, w, yaz) => { const [tx, ty] = P((u1 + u2) / 2, w + 16); return L(u1, w, u2, w, "thin") + L(u1, w - 5, u1, w + 5, "thin") + L(u2, w - 5, u2, w + 5, "thin") + et(f, tx, ty + 4, yaz); };
            const [mx, my] = P(xm, -14), [ex, ey] = P(U, -14);
            s.add(L(0, 0, U, 0, "ln thick"), f.poly([P(0, 0), P(16, 0), P(16, -13), P(0, -13)], "obj"), L(xm, -6, xm, 6), L(U, -6, U, 6),
              et(f, mx, my, "v₁ = " + f.n(v.v1) + " m/s", "start"), et(f, ex, ey, "v = ?", "end"),
              olcu(0, xm, 18, f.n(v.L1) + " m"), olcu(0, U, 60, f.n(v.L) + " m"), et(f, 190, 34, FC(f, "durgun hâlden kayar", "slides from rest", "gleitet aus der Ruhe"), "start"));
            return s;
          },
          text: X((w) => w("Bir kargo deposunda eğik makaralı bir rampanın üst ucuna bırakılan koli, durgun hâlden sabit ivmeyle kaymaya başlıyor. Koli rampa boyunca ilk {L1} m'yi aldığında hızı {v1} m/s oluyor. Rampanın uzunluğu {L} m olduğuna göre koli rampanın alt ucuna kaç m/s hızla ulaşır?",
            "In a cargo depot a parcel is released at the top of an inclined roller ramp and slides from rest with constant acceleration. After the first {L1} m along the ramp its speed is {v1} m/s. The ramp is {L} m long. At what speed, in m/s, does the parcel reach the bottom of the ramp?",
            "In einem Frachtlager wird ein Paket oben auf eine schräge Rollenbahn gelegt und gleitet aus der Ruhe mit konstanter Beschleunigung. Nach den ersten {L1} m entlang der Bahn ist es {v1} m/s schnell. Die Rollenbahn ist {L} m lang. Mit welcher Geschwindigkeit in m/s erreicht das Paket das untere Ende?")),
          steps: X((w) => [
            w("Durgun başlangıçta v² = 2·a·x; ivme sabit olduğundan v² yolla orantılıdır: (v/{v1})² = {L}/{L1} = {n}.", "From rest, v² = 2·a·x; with constant acceleration v² is proportional to the distance: (v/{v1})² = {L}/{L1} = {n}.", "Aus der Ruhe gilt v² = 2·a·x; bei konstanter Beschleunigung ist v² proportional zum Weg: (v/{v1})² = {L}/{L1} = {n}."),
            w("v = {v1}·√{n} = {v1}·{=sqrt(n)} = {=v1*sqrt(n):1} m/s.", "v = {v1}·√{n} = {v1}·{=sqrt(n)} = {=v1*sqrt(n):1} m/s.", "v = {v1}·√{n} = {v1}·{=sqrt(n)} = {=v1*sqrt(n):1} m/s.")]),
        },
        { // k4 durağa yaklaşan tramvay: son 1 saniyedeki yol ve toplam fren süresi → fren başındaki hız
          vars: { x1: { values: [0.5, 0.6, 0.75, 1] }, T: { values: [5, 6, 8, 10, 12] } },
          where: ["2 * x1 * T <= 16", "2 * x1 * T >= 5"],
          answer: "2 * x1 * T", decimals: 1, unit: "m/s",
          distractors: ["x1 * T", "x1 * T * T", "x1 * (2 * T - 1)", "2 * x1"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yg = 86, xs = 300, xb = 236;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.simge("train", 60, yg - 13), f.arrow(86, yg - 34, 130, yg - 34), et(f, 140, yg - 34, "v₀ = ?", "start"),
              f.line(xs, yg, xs, yg - 56), f.rect(xs - 14, yg - 74, 28, 18, "obj", 2), et(f, xs - 20, yg - 64, FC(f, "durak", "stop", "Haltestelle"), "end"),
              f.line(xb, yg - 6, xb, yg + 6), f.dimH(xb, xs, yg + 30, ""), f.text((xb + xs) / 2, yg + 48, FC(f, "son 1 s: ", "last 1 s: ", "letzte 1 s: ") + f.n(v.x1) + " m", { cls: "mut", halo: true }),
              et(f, 40, yg + 52, FC(f, "fren süresi: ", "braking time: ", "Bremsdauer: ") + f.n(v.T) + " s", "start"));
            return s;
          },
          text: X((w) => w("Durağa yaklaşan bir tramvay frene basıldığı andan itibaren sabit ivmeyle yavaşlayarak {T} s'de duruyor. Tramvay durmadan önceki son 1 saniyede {x1} m yol aldığına göre frenin başladığı andaki hızı kaç m/s'dir?",
            "A tram approaching a stop slows down with constant deceleration from the moment the brakes are applied and stops after {T} s. In the last 1 second before stopping it covers {x1} m. What was its speed, in m/s, when braking began?",
            "Eine Straßenbahn bremst vor einer Haltestelle ab dem Bremsbeginn gleichmäßig ab und steht nach {T} s still. In der letzten Sekunde vor dem Stillstand legt sie {x1} m zurück. Wie groß war ihre Geschwindigkeit bei Bremsbeginn, in m/s?")),
          steps: X((w) => [
            w("Durana kadar yavaşlayan hareket, tersten bakınca durgun hâlden hızlanmadır: son 1 s'deki yol a·1²/2 = {x1} → a = {=2*x1:1} m/s².", "Seen backwards, slowing down to rest is speeding up from rest: the distance in the last 1 s is a·1²/2 = {x1} → a = {=2*x1:1} m/s².", "Rückwärts betrachtet ist das Abbremsen bis zum Stillstand ein Beschleunigen aus der Ruhe: Weg in der letzten 1 s a·1²/2 = {x1} → a = {=2*x1:1} m/s²."),
            w("v₀ = a·T = {=2*x1:1}·{T} = {=2*x1*T:1} m/s.", "v₀ = a·T = {=2*x1:1}·{T} = {=2*x1*T:1} m/s.", "v₀ = a·T = {=2*x1:1}·{T} = {=2*x1*T:1} m/s.")]),
        },
        { // k5 curling taşı: hız v₀'dan v₀/n'e düşene kadar d metre → durana kadar kalan yol
          vars: { n: { values: [2, 3, 4] }, r: { values: [2, 2.5, 3, 4, 5] }, d: "(n * n - 1) * r" },
          where: ["d <= 40", "d >= 6"],
          answer: "d / (n * n - 1)", decimals: 1, unit: "m",
          distractors: ["d / n", "d / (n * n)", "d / (n - 1)", "d * n / (n * n - 1)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yg = 80, x0 = 40, xm = 220, xe = 300;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.simge("stone", x0, yg - 13), f.arrow(x0 + 24, yg - 34, x0 + 64, yg - 34), et(f, x0 + 72, yg - 34, "v₀", "start"),
              f.line(xm, yg - 6, xm, yg + 6), f.line(xe, yg - 6, xe, yg + 6), et(f, xm, yg - 16, "v₀/" + v.n), et(f, xe, yg - 16, "v = 0"),
              f.dimH(x0, xm, yg + 30, f.n(v.d) + " m", true), f.dimH(xm, xe, yg + 30, "?", true));
            return s;
          },
          text: X((w) => w("Buz pistinde fırlatılan bir curling taşı, buzla sürtünme yüzünden sabit ivmeyle yavaşlıyor. Taşın hızı ilk hızının 1/{n} katına düşene kadar taş {d} m yol alıyor. Bu noktadan sonra taş durana kadar kaç m daha gider?",
            "A curling stone slides on the ice and slows down with constant deceleration because of friction. By the time its speed has dropped to 1/{n} of the initial speed it has covered {d} m. How many more metres does the stone travel from that point until it stops?",
            "Ein Curlingstein gleitet über das Eis und wird durch die Reibung gleichmäßig langsamer. Bis seine Geschwindigkeit auf 1/{n} der Anfangsgeschwindigkeit gesunken ist, legt er {d} m zurück. Wie viele Meter legt der Stein von dort aus noch bis zum Stillstand zurück?")),
          steps: X((w) => [
            w("Sabit ivmede v² değişimi yolla orantılıdır: ilk bölümde v₀² − v₀²/{=n*n} = 2·a·{d}, ikinci bölümde v₀²/{=n*n} = 2·a·x.", "With constant deceleration the change in v² is proportional to the distance: first part v₀² − v₀²/{=n*n} = 2·a·{d}, second part v₀²/{=n*n} = 2·a·x.", "Bei konstanter Verzögerung ist die Änderung von v² proportional zum Weg: erster Teil v₀² − v₀²/{=n*n} = 2·a·{d}, zweiter Teil v₀²/{=n*n} = 2·a·x."),
            w("Oranlanırsa x/{d} = 1/({=n*n} − 1) → x = {d}/{=n*n-1} = {=d/(n*n-1):1} m.", "Dividing: x/{d} = 1/({=n*n} − 1) → x = {d}/{=n*n-1} = {=d/(n*n-1):1} m.", "Division: x/{d} = 1/({=n*n} − 1) → x = {d}/{=n*n-1} = {=d/(n*n-1):1} m.")]),
        },
      ],
    });
  }

  // ---------- Aile "dusus-frenleme" (11 | hareket | zor): önce serbest düşme (g = 10 m/s²), sonra sabit ivmeyle yavaşlama — iki ayrı evre ----------
  // Ortak model: 1. evrenin sonundaki hız (v² = v₀² + 2·g·h) 2. evrenin başlangıç hızıdır; 2. evrede v² = v₁² − 2·a·d ve d = (v₁ + v₂)·t/2.
  {
    const { X, FC } = QB.ORTAK;
    const Ed = (e, d) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    const su = (f, x1, x2, y) => f.path(`M${x1},${y} ` + Array.from({ length: Math.floor((x2 - x1) / 20) }, () => "q5,-4 10,0 q5,4 10,0").join(" "), "thin");
    QB.add({
      id: "fiz11-hareket-dusus-frenleme-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "dusus-frenleme", celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1 paraşütçü: serbest düşme + paraşütle yavaşlama → atlama yüksekliği
          vars: { h1: { values: [45, 80, 125, 180] }, a: { values: [5, 6, 8, 10] }, vf: { values: [4, 5, 6] } },
          where: [Ed("h1 + (20 * h1 - vf * vf) / (2 * a)", 1)],
          answer: "h1 + (20 * h1 - vf * vf) / (2 * a)", decimals: 1, unit: "m",
          distractors: ["(20 * h1 - vf * vf) / (2 * a)", "h1 + 20 * h1 / (2 * a)", "2 * h1", "h1 + (20 * h1 - vf * vf) / a"],
          figure: (v, f) => {
            const s = f.svg(340, 220), x = 150, yt = 18, yo = 92, yg = 204;
            s.add(f.ground(60, 260, yg), f.simge("person", x, yt + 13), f.line(x, yt + 28, x, yo - 30, "dash"), f.path(`M${x - 34},${yo - 4} Q${x},${yo - 40} ${x + 34},${yo - 4}`), f.line(x - 34, yo - 4, x - 4, yo + 10, "thin"), f.line(x + 34, yo - 4, x + 4, yo + 10, "thin"),
              f.simge("person", x, yo + 22), f.line(x, yo + 38, x, yg - 6, "dash"), f.dimV(70, yt, yo, f.n(v.h1) + " m", true), f.dimV(290, yt, yg, "H = ?"),
              et(f, x + 20, yt + 14, FC(f, "serbest düşme", "free fall", "freier Fall"), "start"), et(f, x + 44, yo + 30, "a = " + f.n(v.a) + " m/s²", "start"),
              f.arrow(x + 50, yo + 40, x + 50, yo + 70), et(f, x + 14, yg - 14, "v = " + f.n(v.vf) + " m/s", "start"));
            return s;
          },
          text: X((w) => w("Bir paraşütçü, havada asılı duran bir helikopterden durgun hâlden atlıyor ve {h1} m boyunca paraşütü kapalı olarak serbest düşüyor (hava direnci önemsiz). Paraşüt açılınca sabit {a} m/s² büyüklüğünde ivmeyle yavaşlıyor ve yere {vf} m/s süratle iniyor. Helikopter yerden kaç m yükseklikteydi? (g = 10 m/s²)",
            "A parachutist jumps from rest out of a hovering helicopter and falls freely for {h1} m with the parachute closed (air resistance negligible). When the parachute opens, the parachutist slows down with a constant deceleration of magnitude {a} m/s² and lands at {vf} m/s. How high above the ground, in m, was the helicopter? (g = 10 m/s²)",
            "Ein Fallschirmspringer springt aus der Ruhe aus einem schwebenden Hubschrauber und fällt {h1} m frei mit geschlossenem Schirm (Luftwiderstand vernachlässigbar). Nach dem Öffnen des Schirms wird er gleichmäßig mit {a} m/s² langsamer und landet mit {vf} m/s. In welcher Höhe über dem Boden, in m, schwebte der Hubschrauber? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. evre (serbest düşme): v₁² = 2·g·h₁ = 20·{h1} = {=20*h1} → v₁ = {=sqrt(20*h1)} m/s.", "Phase 1 (free fall): v₁² = 2·g·h₁ = 20·{h1} = {=20*h1} → v₁ = {=sqrt(20*h1)} m/s.", "Phase 1 (freier Fall): v₁² = 2·g·h₁ = 20·{h1} = {=20*h1} → v₁ = {=sqrt(20*h1)} m/s."),
            w("2. evre (yavaşlama): d = (v₁² − v²)/(2a) = ({=20*h1} − {=vf*vf})/{=2*a} = {=(20*h1-vf*vf)/(2*a):2} m.", "Phase 2 (slowing): d = (v₁² − v²)/(2a) = ({=20*h1} − {=vf*vf})/{=2*a} = {=(20*h1-vf*vf)/(2*a):2} m.", "Phase 2 (Abbremsen): d = (v₁² − v²)/(2a) = ({=20*h1} − {=vf*vf})/{=2*a} = {=(20*h1-vf*vf)/(2*a):2} m."),
            w("Yükseklik H = {h1} + {=(20*h1-vf*vf)/(2*a):2} = {=h1+(20*h1-vf*vf)/(2*a):1} m.", "Height H = {h1} + {=(20*h1-vf*vf)/(2*a):2} = {=h1+(20*h1-vf*vf)/(2*a):1} m.", "Höhe H = {h1} + {=(20*h1-vf*vf)/(2*a):2} = {=h1+(20*h1-vf*vf)/(2*a):1} m.")]),
        },
        { // k2 tramplenden suya düşen dalgıç: suda durma derinliğinden suyun içindeki yavaşlama ivmesi
          vars: { h: { values: [3, 5, 7.5, 10] }, d: { values: [2, 2.5, 3, 4] } },
          where: [Ed("10 * h / d", 1)],
          answer: "10 * h / d", decimals: 1, unit: "m/s²",
          distractors: ["10 * d / h", "20 * h / d", "10 * h / (h + d)", "10 * (h + d) / d"],
          figure: (v, f) => {
            const s = f.svg(340, 210), yp = 30, yw = 120, x = 160;
            s.add(f.rect(40, yp, 90, 8, "obj", 1), f.line(50, yp + 8, 50, 200), f.simge("person", 116, yp - 13), su(f, 40, 320, yw), f.line(x, yp + 10, x, yw, "dash"), f.line(x, yw, x, yw + 18 * v.d, "dash"),
              f.dot(x, yw + 18 * v.d, 3), f.dimV(250, yp + 4, yw, f.n(v.h) + " m"), f.dimV(250, yw, yw + 18 * v.d, f.n(v.d) + " m"),
              et(f, x - 10, yw - 40, FC(f, "serbest düşme", "free fall", "freier Fall"), "end"), et(f, x - 12, yw + 30, "a = ?", "end"));
            return s;
          },
          text: X((w) => w("Bir dalgıç, su yüzeyinden {h} m yükseklikteki atlama platformunun kenarından kendini durgun hâlden bırakıyor ve suya kadar serbest düşüyor (hava direnci önemsiz). Suya girdikten sonra düşey doğrultuda sabit ivmeyle yavaşlayarak su yüzeyinin {d} m altında duruyor. Dalgıcın sudaki yavaşlama ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s²)",
            "A diver lets go from rest at the edge of a platform {h} m above the water and falls freely down to the water (air resistance negligible). After entering the water the diver slows down vertically with constant deceleration and stops {d} m below the surface. What is the magnitude of the diver's deceleration in the water, in m/s²? (g = 10 m/s²)",
            "Ein Turmspringer lässt sich aus der Ruhe von der Kante einer Plattform {h} m über dem Wasser fallen und fällt frei bis zum Wasser (Luftwiderstand vernachlässigbar). Im Wasser wird er senkrecht gleichmäßig langsamer und kommt {d} m unter der Oberfläche zur Ruhe. Wie groß ist der Betrag seiner Verzögerung im Wasser, in m/s²? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. evre: suya giriş hızı v² = 2·g·h = 20·{h} = {=20*h} → v = {=sqrt(20*h):2} m/s.", "Phase 1: entry speed v² = 2·g·h = 20·{h} = {=20*h} → v = {=sqrt(20*h):2} m/s.", "Phase 1: Eintrittsgeschwindigkeit v² = 2·g·h = 20·{h} = {=20*h} → v = {=sqrt(20*h):2} m/s."),
            w("2. evre: 0 = v² − 2·a·d → a = {=20*h}/(2·{d}) = {=10*h/d:1} m/s².", "Phase 2: 0 = v² − 2·a·d → a = {=20*h}/(2·{d}) = {=10*h/d:1} m/s².", "Phase 2: 0 = v² − 2·a·d → a = {=20*h}/(2·{d}) = {=10*h/d:1} m/s².")]),
        },
        { // k3 yumurta düşürme yarışması: köpük minderde geçen durma süresi (ms)
          vars: { h: { values: [1.25, 1.8, 3.2, 5] }, d: { values: [4, 5, 8, 10] } },
          where: [Ed("20 * d / sqrt(20 * h)", 1)],
          answer: "20 * d / sqrt(20 * h)", decimals: 1, unit: "ms",
          distractors: ["10 * d / sqrt(20 * h)", "1000 * sqrt(2 * h / 10)", "40 * d / sqrt(20 * h)", "20 * d / sqrt(10 * h)"],
          figure: (v, f) => {
            const s = f.svg(340, 200), x = 160, ye = 26, yk = 150, hk = 30;
            s.add(f.path(`M${x},${ye - 10} C${x + 9},${ye - 10} ${x + 9},${ye + 10} ${x},${ye + 10} C${x - 9},${ye + 10} ${x - 9},${ye - 10} ${x},${ye - 10} Z`, "obj"), f.line(x, ye + 14, x, yk - 4, "dash"),
              f.rect(90, yk, 140, hk, "ghost", 3), f.line(70, yk + hk, 250, yk + hk, "ln thick"), f.dimV(270, ye + 10, yk, f.n(v.h) + " m"), f.dimV(70, yk, yk + 18, f.n(v.d) + " cm", true),
              et(f, 160, yk + 22, FC(f, "köpük minder", "foam pad", "Schaumstoffmatte")), et(f, x + 14, 80, FC(f, "serbest düşme", "free fall", "freier Fall"), "start"));
            return s;
          },
          text: X((w) => w("Bir yumurta düşürme yarışmasında yumurta, köpük minderin {h} m yukarısından durgun hâlden bırakılıyor ve mindere kadar serbest düşüyor (hava direnci önemsiz). Yumurta minderin içine {d} cm gömülerek sabit ivmeyle yavaşlayıp duruyor ve kırılmıyor. Yumurtanın minderin içinde yavaşlayarak durması kaç milisaniye sürer? (g = 10 m/s²)",
            "In an egg-drop contest an egg is released from rest {h} m above a foam pad and falls freely down to the pad (air resistance negligible). The egg sinks {d} cm into the pad, slowing down with constant deceleration until it stops, and does not break. How many milliseconds does it take the egg to stop inside the pad? (g = 10 m/s²)",
            "Bei einem Eierfall-Wettbewerb wird ein Ei aus der Ruhe {h} m über einer Schaumstoffmatte losgelassen und fällt frei bis zur Matte (Luftwiderstand vernachlässigbar). Das Ei sinkt {d} cm in die Matte ein, wird dabei gleichmäßig langsamer, bleibt liegen und zerbricht nicht. Wie viele Millisekunden dauert das Abbremsen in der Matte? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. evre: mindere çarpma hızı v = √(2·g·h) = √{=20*h} = {=sqrt(20*h)} m/s.", "Phase 1: impact speed on the pad v = √(2·g·h) = √{=20*h} = {=sqrt(20*h)} m/s.", "Phase 1: Aufprallgeschwindigkeit v = √(2·g·h) = √{=20*h} = {=sqrt(20*h)} m/s."),
            w("2. evre: sabit ivmede ortalama hız v/2 olduğundan d = (v/2)·t → t = 2·{=d/100:2}/{=sqrt(20*h)} s = {=20*d/sqrt(20*h):1} ms.", "Phase 2: with constant deceleration the average speed is v/2, so d = (v/2)·t → t = 2·{=d/100:2}/{=sqrt(20*h)} s = {=20*d/sqrt(20*h):1} ms.", "Phase 2: Bei konstanter Verzögerung ist die mittlere Geschwindigkeit v/2, also d = (v/2)·t → t = 2·{=d/100:2}/{=sqrt(20*h)} s = {=20*d/sqrt(20*h):1} ms.")]),
        },
        { // k4 aşağı inen asansörün halatı kopuyor: serbest düşme + acil fren → kopmadan durmaya kadar yol
          vars: { v0: { values: [1, 2] }, t1: { values: [0.5, 1, 1.5] }, a: { values: [15, 20, 25] } },
          where: [Ed("v0 * t1 + 5 * t1 * t1 + (v0 + 10 * t1) * (v0 + 10 * t1) / (2 * a)", 1)],
          answer: "v0 * t1 + 5 * t1 * t1 + (v0 + 10 * t1) * (v0 + 10 * t1) / (2 * a)", decimals: 1, unit: "m",
          distractors: ["5 * t1 * t1 + 100 * t1 * t1 / (2 * a)", "v0 * t1 + 5 * t1 * t1", "(v0 + 10 * t1) * (v0 + 10 * t1) / (2 * a)", "v0 * t1 + 5 * t1 * t1 + (v0 + 10 * t1) * (v0 + 10 * t1) / a"],
          figure: (v, f) => {
            const s = f.svg(340, 210), x = 160;
            s.add(f.line(110, 6, 110, 204), f.line(210, 6, 210, 204), f.line(x, 6, x, 30), f.polyline([[x, 30], [x - 5, 36], [x + 5, 42], [x - 3, 48]]), f.polyline([[x + 3, 60], [x - 5, 66], [x + 4, 72], [x, 78]]),
              f.rect(x - 30, 80, 60, 50, "obj", 2), f.arrow(x + 64, 90, x + 64, 130), et(f, x + 72, 112, "v₀ = " + f.n(v.v0) + " m/s", "start"),
              et(f, x - 56, 60, FC(f, "halat koptu", "cable snapped", "Seil gerissen"), "end"), et(f, x - 56, 150, FC(f, "fren: ", "brake: ", "Bremse: ") + f.n(v.a) + " m/s²", "end"),
              f.line(x, 130, x, 196, "dash"), et(f, x + 6, 190, FC(f, "durma", "stop", "Halt"), "start"));
            return s;
          },
          text: X((w) => w("Bir yük asansörünün kabini {v0} m/s sabit hızla aşağı inerken taşıyıcı halatı kopuyor. Kabin {t1} s boyunca serbest düşüyor (sürtünme önemsiz); bu sürenin sonunda acil durum frenleri devreye giriyor ve kabin {a} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak duruyor. Halatın koptuğu andan kabin durana kadar kabin kaç m yol alır? (g = 10 m/s²)",
            "The car of a goods lift is moving down at a constant {v0} m/s when its hoisting cable snaps. The car falls freely for {t1} s (friction negligible); then the emergency brakes engage and the car slows down with a constant deceleration of magnitude {a} m/s² until it stops. How far, in m, does the car travel from the moment the cable snaps until it stops? (g = 10 m/s²)",
            "Die Kabine eines Lastenaufzugs fährt mit konstant {v0} m/s abwärts, als das Tragseil reißt. Die Kabine fällt {t1} s lang frei (Reibung vernachlässigbar); dann greifen die Notbremsen und die Kabine wird mit konstant {a} m/s² bis zum Stillstand langsamer. Welchen Weg, in m, legt die Kabine vom Reißen des Seils bis zum Stillstand zurück? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. evre (ilk hızlı serbest düşme): v₁ = {v0} + 10·{t1} = {=v0+10*t1} m/s, yol d₁ = {v0}·{t1} + 5·{t1}² = {=v0*t1+5*t1*t1:2} m.", "Phase 1 (free fall with initial speed): v₁ = {v0} + 10·{t1} = {=v0+10*t1} m/s, distance d₁ = {v0}·{t1} + 5·{t1}² = {=v0*t1+5*t1*t1:2} m.", "Phase 1 (freier Fall mit Anfangsgeschwindigkeit): v₁ = {v0} + 10·{t1} = {=v0+10*t1} m/s, Weg d₁ = {v0}·{t1} + 5·{t1}² = {=v0*t1+5*t1*t1:2} m."),
            w("2. evre (fren): d₂ = v₁²/(2a) = {=(v0+10*t1)*(v0+10*t1)}/{=2*a} = {=(v0+10*t1)*(v0+10*t1)/(2*a):2} m.", "Phase 2 (braking): d₂ = v₁²/(2a) = {=(v0+10*t1)*(v0+10*t1)}/{=2*a} = {=(v0+10*t1)*(v0+10*t1)/(2*a):2} m.", "Phase 2 (Bremsen): d₂ = v₁²/(2a) = {=(v0+10*t1)*(v0+10*t1)}/{=2*a} = {=(v0+10*t1)*(v0+10*t1)/(2*a):2} m."),
            w("Toplam yol {=v0*t1+5*t1*t1:2} + {=(v0+10*t1)*(v0+10*t1)/(2*a):2} = {=v0*t1+5*t1*t1+(v0+10*t1)*(v0+10*t1)/(2*a):1} m.", "Total distance {=v0*t1+5*t1*t1:2} + {=(v0+10*t1)*(v0+10*t1)/(2*a):2} = {=v0*t1+5*t1*t1+(v0+10*t1)*(v0+10*t1)/(2*a):1} m.", "Gesamtweg {=v0*t1+5*t1*t1:2} + {=(v0+10*t1)*(v0+10*t1)/(2*a):2} = {=v0*t1+5*t1*t1+(v0+10*t1)*(v0+10*t1)/(2*a):1} m.")]),
        },
        { // k5 bungee: ip gerilene kadar serbest düşme, sonra (yaklaşık) sabit ivmeyle yavaşlama → en alt noktaya toplam süre
          vars: { L: { values: [20, 45, 80] }, e: { values: [10, 15, 20, 30] }, D: "L + e" },
          where: [Ed("sqrt(L / 5) + 2 * e / sqrt(20 * L)", 2)],
          answer: "sqrt(L / 5) + 2 * e / sqrt(20 * L)", decimals: 2, unit: "s",
          distractors: ["sqrt(D / 5)", "sqrt(L / 5)", "sqrt(L / 5) + e / sqrt(20 * L)", "sqrt(L / 5) + 2 * D / sqrt(20 * L)"],
          figure: (v, f) => {
            const s = f.svg(340, 220), x = 160, yb = 24, sc = 170 / v.D, yL = yb + sc * v.L, yD = yb + sc * v.D;
            s.add(f.rect(40, yb - 12, 240, 12, "obj", 1), f.line(x, yb, x, yL), f.polyline([[x, yL], [x - 6, yL + (yD - yL) * 0.25], [x + 6, yL + (yD - yL) * 0.5], [x - 6, yL + (yD - yL) * 0.75], [x, yD - 27]]), f.simge("person", x, yD - 13),
              f.dimV(250, yb, yL, f.n(v.L) + " m"), f.dimV(300, yb, yD, f.n(v.D) + " m"), f.line(x + 10, yL, 244, yL, "thin"), f.line(x + 10, yD, 294, yD, "thin"),
              et(f, x - 12, (yb + yL) / 2, FC(f, "gevşek ip", "slack cord", "schlaffes Seil"), "end"), et(f, x - 12, (yL + yD) / 2 + 6, FC(f, "gergin ip", "taut cord", "straffes Seil"), "end"));
            return s;
          },
          text: X((w) => w("Bir köprüden kendini durgun hâlden bırakan bir bungee atlayıcısı, {L} m uzunluğundaki ipi gerilinceye kadar serbest düşüyor (hava direnci önemsiz). İp gerildikten sonra atlayıcının sabit ivmeyle yavaşladığı ve köprünün {D} m altında anlık olarak durduğu kabul ediliyor. Atlayıcı, köprüden ayrıldıktan kaç saniye sonra en alt noktaya ulaşır? (g = 10 m/s²)",
            "A bungee jumper lets go from rest on a bridge and falls freely until the {L} m cord becomes taut (air resistance negligible). After that the jumper is assumed to slow down with constant deceleration and to come momentarily to rest {D} m below the bridge. How many seconds after leaving the bridge does the jumper reach the lowest point? (g = 10 m/s²)",
            "Ein Bungeespringer lässt sich aus der Ruhe von einer Brücke fallen und fällt frei, bis das {L} m lange Seil straff wird (Luftwiderstand vernachlässigbar). Danach soll er gleichmäßig langsamer werden und {D} m unter der Brücke kurz zur Ruhe kommen. Wie viele Sekunden nach dem Absprung erreicht er den tiefsten Punkt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. evre (serbest düşme): t₁ = √(2·{L}/10) = {=sqrt(L/5)} s, ip gerildiğinde v = √(20·{L}) = {=sqrt(20*L)} m/s.", "Phase 1 (free fall): t₁ = √(2·{L}/10) = {=sqrt(L/5)} s; when the cord becomes taut v = √(20·{L}) = {=sqrt(20*L)} m/s.", "Phase 1 (freier Fall): t₁ = √(2·{L}/10) = {=sqrt(L/5)} s; wenn das Seil straff wird, v = √(20·{L}) = {=sqrt(20*L)} m/s."),
            w("2. evre (sabit ivmeyle yavaşlama, {=D-L} m): ortalama hız v/2 → t₂ = 2·{=D-L}/{=sqrt(20*L)} = {=2*e/sqrt(20*L):2} s.", "Phase 2 (constant deceleration over {=D-L} m): average speed v/2 → t₂ = 2·{=D-L}/{=sqrt(20*L)} = {=2*e/sqrt(20*L):2} s.", "Phase 2 (gleichmäßiges Abbremsen auf {=D-L} m): mittlere Geschwindigkeit v/2 → t₂ = 2·{=D-L}/{=sqrt(20*L)} = {=2*e/sqrt(20*L):2} s."),
            w("Toplam t = {=sqrt(L/5)} + {=2*e/sqrt(20*L):2} = {=sqrt(L/5)+2*e/sqrt(20*L):2} s.", "Total t = {=sqrt(L/5)} + {=2*e/sqrt(20*L):2} = {=sqrt(L/5)+2*e/sqrt(20*L):2} s.", "Gesamt t = {=sqrt(L/5)} + {=2*e/sqrt(20*L):2} = {=sqrt(L/5)+2*e/sqrt(20*L):2} s.")]),
        },
      ],
    });
  }

  // ---------- Aile "geri-donus-yol" (11 | hareket | zor): hıza zıt sabit ivmeyle durup geri dönen cisimlerde yol, konum ve ortalama sürat ----------
  // Ortak model: 1. evre durana kadar (t₁ = v₀/a, d₁ = v₀²/(2a)), 2. evre durgun hâlden geri hızlanma (d₂ = a·t₂²/2); yol = d₁ + d₂, yer değiştirme = d₁ − d₂.
  {
    const { X, FC } = QB.ORTAK;
    const Ed = (e, d) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    const YOL = (v0, a, T) => `(${v0} * ${v0} / (2 * ${a}) + ${a} * (${T} - ${v0} / ${a}) * (${T} - ${v0} / ${a}) / 2)`;
    // eğik yüzey sahnesi: o = {simge, rot (derece), v0 yazısı, a yazısı, ad (yüzey adı)}
    const egik = (f, o) => {
      const s = f.svg(340, 190), x0 = 30, y0 = 175, x1 = 310, y1 = 65, ang = Math.atan2(y0 - y1, x1 - x0), c = Math.cos(ang), sn = Math.sin(ang);
      const P = (u, w) => [x0 + u * c + w * sn, y0 - u * sn + w * c];
      const [bx, by] = P(60, -14), [ax1, ay1] = P(40, -45), [ax2, ay2] = P(100, -45), [cx1, cy1] = P(240, -45), [cx2, cy2] = P(180, -45);
      s.add(f.line(x0, y0, x1, y1, "ln thick"), f.line(x0, y0, x1, y0), f.line(x1, y0, x1, y1, "thin"), o.cisim(bx, by, -ang * 180 / Math.PI),
        f.arrow(ax1, ay1, ax2, ay2), et(f, (ax1 + ax2) / 2, Math.min(ay1, ay2) - 8, o.v0), f.arrow(cx1, cy1, cx2, cy2), et(f, (cx1 + cx2) / 2, Math.min(cy1, cy2) - 8, o.a), et(f, 220, y0 - 10, o.ad));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-geri-donus-yol-zor", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "geri-donus-yol", celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1 mini golf: rampaya çıkıp geri dönen top → T sürede alınan toplam yol
          vars: { v0: { values: [2, 3, 4] }, a: { values: [1.5, 2, 2.5] }, T: { values: [2, 2.5, 3, 4] } },
          where: ["T > v0 / a + 0.2", "T < 2 * v0 / a", Ed(YOL("v0", "a", "T"), 2)],
          answer: YOL("v0", "a", "T"), decimals: 2, unit: "m",
          distractors: ["abs(v0 * T - a * T * T / 2)", "v0 * v0 / (2 * a)", "v0 * T", "v0 * v0 / a"],
          figure: (v, f) => egik(f, { cisim: (x, y) => f.circle(x, y + 4, 7, "obj"), v0: "v₀ = " + f.n(v.v0) + " m/s", a: "a = " + f.n(v.a) + " m/s²", ad: FC(f, "rampa", "ramp", "Rampe") }),
          text: X((w) => w("Bir mini golf parkurunda vurulan top, rampanın dibinden rampa boyunca yukarı doğru {v0} m/s süratle çıkmaya başlıyor. Top rampa üzerinde, rampa boyunca aşağı yönlü {a} m/s² büyüklüğünde sabit ivmeyle hareket ediyor; bir süre çıktıktan sonra durup geri dönüyor. Rampa yeterince uzun olduğuna göre top, rampaya girdiği andan {T} s sonrasına kadar kaç m yol alır?",
            "On a mini-golf course a ball that has been hit starts up a ramp from its foot at {v0} m/s. On the ramp the ball moves with a constant acceleration of {a} m/s² directed down the ramp; after climbing for a while it stops and comes back. The ramp is long enough. What distance, in m, does the ball cover from the moment it enters the ramp until {T} s later?",
            "Auf einer Minigolfbahn rollt ein geschlagener Ball vom Fuß einer Rampe mit {v0} m/s die Rampe hinauf. Auf der Rampe bewegt er sich mit einer konstanten, rampenabwärts gerichteten Beschleunigung von {a} m/s²; nach einer Weile hält er an und rollt zurück. Die Rampe ist lang genug. Welchen Weg, in m, legt der Ball vom Erreichen der Rampe bis {T} s später zurück?")),
          steps: X((w) => [
            w("1. evre (çıkış): durma anı t₁ = {v0}/{a} = {=v0/a:2} s, çıkılan yol d₁ = {=v0*v0}/(2·{a}) = {=v0*v0/(2*a):2} m.", "Phase 1 (up): it stops at t₁ = {v0}/{a} = {=v0/a:2} s after climbing d₁ = {=v0*v0}/(2·{a}) = {=v0*v0/(2*a):2} m.", "Phase 1 (hinauf): Halt bei t₁ = {v0}/{a} = {=v0/a:2} s nach d₁ = {=v0*v0}/(2·{a}) = {=v0*v0/(2*a):2} m."),
            w("2. evre (dönüş): kalan {=T-v0/a:2} s'de durgun hâlden d₂ = {a}·{=T-v0/a:2}²/2 = {=a*(T-v0/a)*(T-v0/a)/2:2} m.", "Phase 2 (back): in the remaining {=T-v0/a:2} s, from rest, d₂ = {a}·{=T-v0/a:2}²/2 = {=a*(T-v0/a)*(T-v0/a)/2:2} m.", "Phase 2 (zurück): in den restlichen {=T-v0/a:2} s aus der Ruhe d₂ = {a}·{=T-v0/a:2}²/2 = {=a*(T-v0/a)*(T-v0/a)/2:2} m."),
            w("Yol = d₁ + d₂ = {=" + YOL("v0", "a", "T") + ":2} m (yer değiştirme değil, toplam yol).", "Distance = d₁ + d₂ = {=" + YOL("v0", "a", "T") + ":2} m (total path, not displacement).", "Weg = d₁ + d₂ = {=" + YOL("v0", "a", "T") + ":2} m (Gesamtweg, nicht Verschiebung).")]),
        },
        { // k2 uzay sondası: hıza zıt itici ile → T süredeki ortalama sürat
          vars: { v0: { values: [20, 30, 40] }, a: { values: [2, 4, 5] }, T: { values: [15, 20, 25, 30] } },
          where: ["T > v0 / a + 1", Ed(YOL("v0", "a", "T") + " / T", 2)],
          answer: YOL("v0", "a", "T") + " / T", decimals: 2, unit: "m/s",
          distractors: ["abs(v0 - a * T / 2)", "v0 / 2", "(v0 + abs(v0 - a * T)) / 2", "v0 * v0 / (2 * a * T)"],
          figure: (v, f) => {
            const s = f.svg(340, 140), y = 70, x = 150;
            s.add(f.rect(x - 34, y - 16, 56, 32, "obj", 6), f.rect(x + 22, y - 4, 10, 8, "obj", 1), f.path(`M${x + 32},${y - 4} L${x + 46},${y - 8} L${x + 46},${y + 8} L${x + 32},${y + 4}`, "thin"),
              f.arrow(x - 40, y - 34, x + 10, y - 34), et(f, x - 15, y - 44, "v₀ = " + f.n(v.v0) + " m/s"), f.arrow(x - 40, y + 34, x - 90, y + 34), et(f, x - 65, y + 52, "a = " + f.n(v.a) + " m/s²"),
              et(f, x + 40, y + 24, FC(f, "itici", "thruster", "Triebwerk"), "start"));
            return s;
          },
          text: X((w) => w("Uzayda {v0} m/s süratle doğrusal giden bir sondanın ön tarafındaki itici çalıştırılıyor ve sondaya hızına zıt yönde {a} m/s² büyüklüğünde sabit ivme kazandırıyor. Sonda önce yavaşlayıp duruyor, sonra ters yönde hızlanıyor. İtici çalışmaya başladıktan sonraki {T} s içinde sondanın ortalama sürati kaç m/s'dir?",
            "In space a probe moves in a straight line at {v0} m/s. A thruster on its front is fired and gives the probe a constant acceleration of magnitude {a} m/s² opposite to its velocity. The probe first slows down and stops, then speeds up in the opposite direction. What is the probe's average speed, in m/s, during the {T} s after the thruster is switched on?",
            "Eine Raumsonde fliegt im All geradlinig mit {v0} m/s. Ein Triebwerk an ihrer Vorderseite wird gezündet und erteilt ihr eine konstante Beschleunigung vom Betrag {a} m/s² entgegen ihrer Geschwindigkeit. Die Sonde wird erst langsamer und hält an, dann beschleunigt sie in Gegenrichtung. Wie groß ist ihre mittlere Bahngeschwindigkeit (Durchschnittstempo) in den {T} s nach dem Zünden, in m/s?")),
          steps: X((w) => [
            w("1. evre: t₁ = {v0}/{a} = {=v0/a:2} s'de durur, d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):2} m.", "Phase 1: it stops at t₁ = {v0}/{a} = {=v0/a:2} s, d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):2} m.", "Phase 1: Halt nach t₁ = {v0}/{a} = {=v0/a:2} s, d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):2} m."),
            w("2. evre: kalan {=T-v0/a:2} s'de ters yönde d₂ = {a}·{=T-v0/a:2}²/2 = {=a*(T-v0/a)*(T-v0/a)/2:2} m.", "Phase 2: in the remaining {=T-v0/a:2} s, backwards d₂ = {a}·{=T-v0/a:2}²/2 = {=a*(T-v0/a)*(T-v0/a)/2:2} m.", "Phase 2: in den restlichen {=T-v0/a:2} s rückwärts d₂ = {a}·{=T-v0/a:2}²/2 = {=a*(T-v0/a)*(T-v0/a)/2:2} m."),
            w("Ortalama sürat = toplam yol/süre = {=" + YOL("v0", "a", "T") + ":2}/{T} = {=" + YOL("v0", "a", "T") + "/T:2} m/s.", "Average speed = total path/time = {=" + YOL("v0", "a", "T") + ":2}/{T} = {=" + YOL("v0", "a", "T") + "/T:2} m/s.", "Durchschnittstempo = Gesamtweg/Zeit = {=" + YOL("v0", "a", "T") + ":2}/{T} = {=" + YOL("v0", "a", "T") + "/T:2} m/s.")]),
        },
        { // k3 vitesi boşta otomobil yokuş yukarı çıkıp geri kayıyor → toplam yol S olduğunda geçen süre
          vars: { v0: { values: [10, 12, 15] }, a: { values: [2, 2.5, 3] }, t2: { values: [2, 4, 6] }, S: "v0 * v0 / (2 * a) + a * t2 * t2 / 2" },
          where: [Ed("S", 2), Ed("v0 / a + t2", 2)],
          answer: "v0 / a + t2", decimals: 2, unit: "s",
          distractors: ["v0 / a", "2 * v0 / a", "sqrt(2 * S / a)", "v0 / a + sqrt(S / a)"],
          figure: (v, f) => egik(f, { cisim: (x, y, r) => f.simgeBuyuk("car", x, y - 4, 1.2, r), v0: "v₀ = " + f.n(v.v0) + " m/s", a: "a = " + f.n(v.a) + " m/s²", ad: FC(f, "yokuş", "slope", "Steigung") }),
          text: X((w) => w("Vitesi boşta, motoru kapalı bir otomobil yokuşun dibinden {v0} m/s süratle yokuş yukarı çıkmaya başlıyor. Otomobil yokuş boyunca aşağı yönlü {a} m/s² büyüklüğünde sabit ivmeyle hareket ediyor; durduktan sonra geri kayıyor. Otomobilin yokuşa girdiği andan itibaren aldığı toplam yol {S} m olduğunda kaç saniye geçmiştir?",
            "A car with the engine off and in neutral starts up a slope from its foot at {v0} m/s. Along the slope the car has a constant acceleration of magnitude {a} m/s² pointing down the slope; after stopping it rolls back. How many seconds after entering the slope has the car covered a total path of {S} m?",
            "Ein Auto mit abgestelltem Motor im Leerlauf rollt vom Fuß einer Steigung mit {v0} m/s hinauf. Entlang der Steigung hat es eine konstante, hangabwärts gerichtete Beschleunigung vom Betrag {a} m/s²; nach dem Anhalten rollt es zurück. Wie viele Sekunden nach dem Erreichen der Steigung hat das Auto insgesamt einen Weg von {S} m zurückgelegt?")),
          steps: X((w) => [
            w("1. evre: otomobil t₁ = {v0}/{a} = {=v0/a:2} s'de durur ve d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):2} m çıkar. {S} m bu yoldan büyük olduğundan geri dönüşteyiz.", "Phase 1: the car stops at t₁ = {v0}/{a} = {=v0/a:2} s after climbing d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):2} m. {S} m is larger, so the car is already rolling back.", "Phase 1: Das Auto hält nach t₁ = {v0}/{a} = {=v0/a:2} s nach d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):2} m. {S} m ist größer, das Auto rollt also schon zurück."),
            w("2. evre: geri kayma yolu {S} − {=v0*v0/(2*a):2} = {=a*t2*t2/2:2} m = {a}·t₂²/2 → t₂ = {t2} s.", "Phase 2: rolling back {S} − {=v0*v0/(2*a):2} = {=a*t2*t2/2:2} m = {a}·t₂²/2 → t₂ = {t2} s.", "Phase 2: Rückrollweg {S} − {=v0*v0/(2*a):2} = {=a*t2*t2/2:2} m = {a}·t₂²/2 → t₂ = {t2} s."),
            w("Toplam süre {=v0/a:2} + {t2} = {=v0/a+t2:2} s.", "Total time {=v0/a:2} + {t2} = {=v0/a+t2:2} s.", "Gesamtzeit {=v0/a:2} + {t2} = {=v0/a+t2:2} s.")]),
        },
        { // k4 rüzgâra karşı giden buz yatı: rüzgâr geri iter → T anında başlangıç noktasının ne kadar gerisinde
          vars: { v0: { values: [8, 10, 12] }, a: { values: [1, 2] }, t2: { values: [12, 15, 16, 20] }, T: "v0 / a + t2" },
          where: ["t2 > v0 / a + 1", Ed("a * t2 * t2 / 2 - v0 * v0 / (2 * a)", 1)],
          answer: "a * t2 * t2 / 2 - v0 * v0 / (2 * a)", decimals: 1, unit: "m",
          distractors: ["a * t2 * t2 / 2", "v0 * v0 / (2 * a)", "a * t2 * t2 / 2 + v0 * v0 / (2 * a)", "a * T * T / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yg = 108, x = 170;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.line(x - 30, yg - 4, x + 26, yg - 4), f.line(x - 30, yg - 4, x - 36, yg - 10), f.poly([[x - 6, yg - 8], [x - 6, yg - 66], [x + 24, yg - 12]], "obj"), f.line(x - 6, yg - 8, x - 6, yg - 4),
              f.arrow(x + 40, yg - 26, x + 90, yg - 26), et(f, x + 65, yg - 36, "v₀ = " + f.n(v.v0) + " m/s"), f.arrow(x - 40, yg + 20, x - 90, yg + 20), et(f, x - 96, yg + 24, "a = " + f.n(v.a) + " m/s²", "end"));
            for (const yy of [30, 46, 62]) s.add(f.arrow(320, yy, 270, yy));
            s.add(et(f, 296, 20, FC(f, "rüzgâr", "wind", "Wind")), f.line(x - 30, yg - 2, x - 30, yg + 8, "thin"), et(f, x - 30, yg + 40, FC(f, "başlangıç", "start", "Start")));
            return s;
          },
          text: X((w) => w("Donmuş bir gölde bir buz yatı, rüzgâra karşı {v0} m/s süratle ilerlerken yelkeni rüzgâra dik gelecek biçimde ayarlanıyor; bu andan itibaren rüzgâr yata hareket yönüne zıt yönde {a} m/s² büyüklüğünde sabit ivme kazandırıyor. Yat önce yavaşlayıp duruyor, sonra rüzgârla geri doğru hızlanıyor. Bu andan {T} s sonra yat, ayarın yapıldığı noktanın kaç m gerisindedir?",
            "On a frozen lake an ice yacht sailing into the wind at {v0} m/s has its sail set across the wind; from then on the wind gives the yacht a constant acceleration of magnitude {a} m/s² opposite to its motion. The yacht first slows down and stops, then speeds up backwards with the wind. {T} s after that moment, how many metres behind the point where the sail was set is the yacht?",
            "Auf einem zugefrorenen See segelt eine Eisjacht mit {v0} m/s gegen den Wind; dann wird ihr Segel quer zum Wind gestellt, und von da an erteilt der Wind ihr eine konstante Beschleunigung vom Betrag {a} m/s² entgegen der Bewegung. Die Jacht wird erst langsamer und hält an, dann beschleunigt sie mit dem Wind rückwärts. Wie viele Meter hinter dem Punkt, an dem das Segel gestellt wurde, befindet sich die Jacht {T} s danach?")),
          steps: X((w) => [
            w("1. evre: yat t₁ = {v0}/{a} = {=v0/a:1} s'de durur; ileri gittiği yol d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):1} m.", "Phase 1: the yacht stops at t₁ = {v0}/{a} = {=v0/a:1} s after moving forward d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):1} m.", "Phase 1: Die Jacht hält nach t₁ = {v0}/{a} = {=v0/a:1} s, vorwärts d₁ = {=v0*v0}/{=2*a} = {=v0*v0/(2*a):1} m."),
            w("2. evre: kalan {t2} s'de durgun hâlden geri d₂ = {a}·{=t2*t2}/2 = {=a*t2*t2/2:1} m gider.", "Phase 2: in the remaining {t2} s it moves back from rest d₂ = {a}·{=t2*t2}/2 = {=a*t2*t2/2:1} m.", "Phase 2: in den restlichen {t2} s fährt sie aus der Ruhe d₂ = {a}·{=t2*t2}/2 = {=a*t2*t2/2:1} m zurück."),
            w("Başlangıç noktasının gerisinde d₂ − d₁ = {=a*t2*t2/2:1} − {=v0*v0/(2*a):1} = {=a*t2*t2/2-v0*v0/(2*a):1} m.", "Behind the starting point by d₂ − d₁ = {=a*t2*t2/2:1} − {=v0*v0/(2*a):1} = {=a*t2*t2/2-v0*v0/(2*a):1} m.", "Hinter dem Startpunkt um d₂ − d₁ = {=a*t2*t2/2:1} − {=v0*v0/(2*a):1} = {=a*t2*t2/2-v0*v0/(2*a):1} m.")]),
        },
        { // k5 trambolinden düşey fırlayan akrobat → T süredeki toplam yol (henüz trambolin üstünde)
          vars: { v0: { values: [8, 10, 12] }, T: { values: [1.2, 1.5, 1.6, 1.8] } },
          where: ["T > v0 / 10 + 0.1", "T < 2 * v0 / 10", Ed(YOL("v0", "10", "T"), 2)],
          answer: YOL("v0", "10", "T"), decimals: 2, unit: "m",
          distractors: ["abs(v0 * T - 5 * T * T)", "v0 * v0 / 20", "v0 * v0 / 10", "v0 * T"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yt = 160, x = 170;
            s.add(f.line(14, 184, 326, 184), f.line(100, yt, 240, yt, "ln thick"), f.line(110, yt, 104, 184), f.line(230, yt, 236, 184), f.simgeBuyuk("person", x, yt - 40, 1.6),
              f.arrow(x + 36, yt - 30, x + 36, yt - 90), et(f, x + 44, yt - 60, "v₀ = " + f.n(v.v0) + " m/s", "start"), f.line(x, yt - 64, x, 20, "dash"), et(f, x - 10, 40, FC(f, "tepe", "top", "Scheitel"), "end"),
              et(f, 60, yt - 6, FC(f, "trambolin", "trampoline", "Trampolin"), "middle"));
            return s;
          },
          text: X((w) => w("Bir sirk akrobatı trambolinden ayrıldığı anda düşey yukarı yönde {v0} m/s sürate sahiptir. Hava direnci önemsiz olduğuna göre akrobat trambolinden ayrıldıktan sonraki {T} s içinde (henüz tramboline dönmeden) kaç m yol alır? (g = 10 m/s²)",
            "A circus acrobat has a vertical upward speed of {v0} m/s at the moment of leaving the trampoline. With air resistance negligible, what distance, in m, does the acrobat cover during the {T} s after leaving the trampoline (before landing on it again)? (g = 10 m/s²)",
            "Ein Zirkusakrobat hat beim Verlassen des Trampolins eine senkrecht nach oben gerichtete Geschwindigkeit von {v0} m/s. Welchen Weg, in m, legt er in den {T} s nach dem Absprung zurück (bevor er wieder auf dem Trampolin landet), wenn der Luftwiderstand vernachlässigbar ist? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. evre (yükseliş): tepeye t₁ = {v0}/10 = {=v0/10:1} s'de ulaşır, h = {=v0*v0}/20 = {=v0*v0/20:2} m.", "Phase 1 (rising): it reaches the top at t₁ = {v0}/10 = {=v0/10:1} s, h = {=v0*v0}/20 = {=v0*v0/20:2} m.", "Phase 1 (Steigen): Scheitel nach t₁ = {v0}/10 = {=v0/10:1} s, h = {=v0*v0}/20 = {=v0*v0/20:2} m."),
            w("2. evre (iniş): kalan {=T-v0/10:2} s'de serbest düşme 5·{=T-v0/10:2}² = {=5*(T-v0/10)*(T-v0/10):2} m.", "Phase 2 (falling): in the remaining {=T-v0/10:2} s free fall gives 5·{=T-v0/10:2}² = {=5*(T-v0/10)*(T-v0/10):2} m.", "Phase 2 (Fallen): in den restlichen {=T-v0/10:2} s freier Fall 5·{=T-v0/10:2}² = {=5*(T-v0/10)*(T-v0/10):2} m."),
            w("Toplam yol {=v0*v0/20:2} + {=5*(T-v0/10)*(T-v0/10):2} = {=" + YOL("v0", "10", "T") + ":2} m.", "Total path {=v0*v0/20:2} + {=5*(T-v0/10)*(T-v0/10):2} = {=" + YOL("v0", "10", "T") + ":2} m.", "Gesamtweg {=v0*v0/20:2} + {=5*(T-v0/10)*(T-v0/10):2} = {=" + YOL("v0", "10", "T") + ":2} m.")]),
        },
      ],
    });
  }
})();
