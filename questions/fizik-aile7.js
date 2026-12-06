// FİZİK · enerji (11. sınıf) ve dalga (12. sınıf) — aile 7: kaykay/yay/eğik düzlem enerjisi, ip atması, dalga leğeni (tools/iskelet.js ile açıldı, 2026-12-06).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile7.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  // yardımcı: vadi profilinde yüksekliği hp (px) olan noktanın x'i (side: -1 sol, +1 sağ)
  const vadiX = (o, hp, side) => (o.x0 + o.x1) / 2 + side * ((o.x1 - o.x0) / 2) * Math.sqrt(hp / o.h);
  // yardımcı: yükseklik (m) → piksel (ölçek: K px/m, üst sınır mx)
  const hpx = (h, K, mx) => Math.min(mx, Math.round(K * h));

  // ---------- Aile "enerji-kaykay" (11 | enerji, kolay): sürtünmesiz yolda yükseklikten hız, v = √(2gh) ----------
  {
    QB.add({
      id: "fiz11-enerji-kaykay-hiz", subject: "fizik", topic: "enerji", grade: 11, level: 1,
      aile: "enerji-kaykay",
      unit: "m/s", decimals: 0,
      scenarios: [
        { // k1 kaykay rampası: tepeden durgun bırakılan çocuk
          vars: { h: { values: [1.8, 3.2, 5] } },
          answer: "sqrt(20 * h)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(10 * h)", "10 * h", "20 * h", "sqrt(40 * h)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), hp = hpx(v.h, 22, 110), o = { x0: 20, x1: 320, yb: 150, h: hp, profil: "rampa", rw: 170, nesne: [{ x: 42, tur: "kaykay", et: "m" }], olcu: [{ x: 14, y1: 150 - hp, y2: 150, et: "h = " + f.n(v.h) + " m" }] };
            s.add(f.kaykayYolu(o)); return s;
          },
          text: X((w) => w("Sürtünmesi önemsiz bir kaykay rampasının tepesinde, zeminden {h} m yükseklikte durgun hâlde bulunan çocuk kaykayıyla aşağı kayıyor. Rampanın dibinde (zeminde) çocuğun sürati kaç m/s olur? (g = 10 m/s²)",
            "A child standing at rest on a skateboard at the top of a frictionless ramp, {h} m above the ground, rolls down. What is the child's speed at the bottom of the ramp, in m/s? (g = 10 m/s²)",
            "Ein Kind steht auf einem Skateboard in {h} m Höhe über dem Boden oben auf einer reibungsfreien Rampe und rollt aus dem Stand hinab. Wie groß ist seine Geschwindigkeit unten an der Rampe in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Sürtünme yok: mekanik enerji korunur, potansiyel enerji kinetik enerjiye dönüşür: m·g·h = ½·m·v².", "No friction: mechanical energy is conserved, potential energy turns into kinetic energy: m·g·h = ½·m·v².", "Keine Reibung: Die mechanische Energie bleibt erhalten, Lageenergie wird zu Bewegungsenergie: m·g·h = ½·m·v²."),
            w("v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):0} m/s.", "v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):0} m/s.", "v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):0} m/s."),
          ]),
        },
        { // k2 çeyrek çember oluk: bilye
          vars: { R: { values: [0.2, 0.45, 0.8, 1.25, 1.8] } },
          answer: "sqrt(20 * R)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(10 * R)", "20 * R", "10 * R", "sqrt(20 * R) / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 170), hp = 100, o = { x0: 30, x1: 320, yb: 150, h: hp, profil: "cember", nesne: [{ x: 38, tur: "top" }], olcu: [{ x: 30 + hp + 16, y1: 150 - hp, y2: 150, et: "R = " + f.n(v.R) + " m" }], seviye: [{ y: 150 - hp, x1: 30, x2: 30 + hp }] };
            s.add(f.kaykayYolu(o)); return s;
          },
          text: X((w) => w("Yarıçapı {R} m olan, sürtünmesiz çeyrek çember biçimli bir oluğun üst ucundan durgun hâlde bırakılan bilye oluğun en alt noktasına iniyor. Bilyenin en alt noktadaki sürati kaç m/s olur? (g = 10 m/s²)",
            "A marble is released from rest at the top end of a frictionless quarter-circle groove of radius {R} m and slides down to the lowest point. What is its speed at the lowest point, in m/s? (g = 10 m/s²)",
            "Eine Murmel wird am oberen Ende einer reibungsfreien Viertelkreisrinne mit Radius {R} m aus der Ruhe losgelassen und gleitet zum tiefsten Punkt. Wie groß ist ihre Geschwindigkeit am tiefsten Punkt in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Bilye üst uçta R kadar yüksekte durgundur; oluk sürtünmesizdir, enerji korunur: m·g·R = ½·m·v².", "At the top end the marble is a height R above the bottom and at rest; the groove is frictionless, so energy is conserved: m·g·R = ½·m·v².", "Am oberen Ende liegt die Murmel um R höher und ruht; die Rinne ist reibungsfrei, die Energie bleibt erhalten: m·g·R = ½·m·v²."),
            w("v = √(2·g·R) = √(2 · 10 · {R}) = {=sqrt(20*R):0} m/s.", "v = √(2·g·R) = √(2 · 10 · {R}) = {=sqrt(20*R):0} m/s.", "v = √(2·g·R) = √(2 · 10 · {R}) = {=sqrt(20*R):0} m/s."),
          ]),
        },
        { // k3 vadi: A noktasından B noktasına
          vars: { hA: { values: [8, 10, 12, 15, 20] }, hB: { values: [2, 3, 5, 7] }, d: "hA - hB" },
          where: ["hA > hB", "abs(sqrt(20 * (hA - hB)) - round(sqrt(20 * (hA - hB)))) < 0.000001"],
          answer: "sqrt(20 * d)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(20 * hA)", "sqrt(10 * d)", "20 * d", "sqrt(20 * hB)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), o = { x0: 20, x1: 320, yb: 150, h: 120, profil: "vadi" }, pa = hpx(v.hA, 5, 118), pb = hpx(v.hB, 5, 118) + 0;
            const xa = vadiX(o, pa, -1), xb = vadiX(o, Math.max(pb, 1), 1);
            o.nesne = [{ x: xa + 6, tur: "top", et: "A" }, { x: xb - 6, tur: "top", et: "B" }];
            o.seviye = [{ y: 150 - pa, x1: xa, x2: 168 }, { y: 150 - pb, x1: 264, x2: xb }];
            s.add(f.kaykayYolu(o), f.dimV(168, 150 - pa, 150, "h_A = " + f.n(v.hA) + " m", false, true));
            if (v.hB > 0) s.add(f.dimV(264, 150 - pb, 150, "h_B = " + f.n(v.hB) + " m", false, true));
            return s;
          },
          text: X((w) => w("Şekildeki sürtünmesiz vadi biçimli pistte, tabandan {hA} m yüksekteki A noktasında durgun hâlde bırakılan hız treni arabası, tabandan {hB} m yüksekteki B noktasından geçiyor. Arabanın B noktasındaki sürati kaç m/s'dir? (g = 10 m/s²)",
            "On the frictionless valley-shaped track in the figure, a roller-coaster car released from rest at point A, {hA} m above the bottom, passes point B, {hB} m above the bottom. What is the speed of the car at B, in m/s? (g = 10 m/s²)",
            "Auf der reibungsfreien talförmigen Bahn in der Abbildung wird ein Achterbahnwagen in Punkt A, {hA} m über dem Tiefpunkt, aus der Ruhe losgelassen und fährt durch Punkt B, {hB} m über dem Tiefpunkt. Wie groß ist die Geschwindigkeit des Wagens in B in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Enerji korunur; yalnız A ile B arasındaki yükseklik farkı kinetik enerjiye dönüşür: Δh = {hA} − {hB} = {d} m.", "Energy is conserved; only the height difference between A and B turns into kinetic energy: Δh = {hA} − {hB} = {d} m.", "Die Energie bleibt erhalten; nur der Höhenunterschied zwischen A und B wird zu Bewegungsenergie: Δh = {hA} − {hB} = {d} m."),
            w("v = √(2·g·Δh) = √(2 · 10 · {d}) = {=sqrt(20*d):0} m/s.", "v = √(2·g·Δh) = √(2 · 10 · {d}) = {=sqrt(20*d):0} m/s.", "v = √(2·g·Δh) = √(2 · 10 · {d}) = {=sqrt(20*d):0} m/s."),
          ]),
        },
        { // k4 kayak pisti (özel profil)
          vars: { h: { values: [5, 7.2, 12.8, 20] } },
          answer: "sqrt(20 * h)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(10 * h)", "10 * h", "20 * h", "sqrt(20 * h) * 2"],
          figure: (v, f) => {
            const s = f.svg(340, 170), hp = hpx(v.h, 5, 112), yb = 150;
            const o = { x0: 20, x1: 320, yb, h: hp, profil: "ozel", pts: [[20, yb - hp], [70, yb - hp * 0.82], [120, yb - hp * 0.4], [165, yb - 6], [200, yb], [320, yb]] };
            o.nesne = [{ x: 30, tur: "kisi", et: "kayakçı" }]; o.olcu = [{ x: 14, y1: yb - hp, y2: yb, et: "h = " + f.n(v.h) + " m" }];
            s.add(f.kaykayYolu(o)); return s;
          },
          text: X((w) => w("Bir kayak pistinin başlangıç noktası, düz bölgeden {h} m yüksektedir. Kar ile kayak arasındaki sürtünmeyi ve hava direncini önemsemeyin. Başlangıçta durgun olan kayakçı pistten kayarak düz bölgeye indiğinde sürati kaç m/s olur? (g = 10 m/s²)",
            "The start of a ski run is {h} m above the flat section. Ignore friction between snow and skis and air resistance. A skier who starts at rest and slides down onto the flat section has what speed there, in m/s? (g = 10 m/s²)",
            "Der Start einer Skipiste liegt {h} m über dem ebenen Abschnitt. Reibung zwischen Schnee und Ski sowie Luftwiderstand sind zu vernachlässigen. Welche Geschwindigkeit hat ein Skifahrer, der aus der Ruhe startet, wenn er den ebenen Abschnitt erreicht, in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Sürtünme ve hava direnci yok: mekanik enerji korunur, m·g·h = ½·m·v² (pistin biçimi önemli değildir).", "No friction or air drag: mechanical energy is conserved, m·g·h = ½·m·v² (the shape of the run does not matter).", "Keine Reibung und kein Luftwiderstand: Die mechanische Energie bleibt erhalten, m·g·h = ½·m·v² (die Form der Piste spielt keine Rolle)."),
            w("v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):0} m/s.", "v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):0} m/s.", "v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):0} m/s."),
          ]),
        },
        { // k5 tepe: ilk hızla başlayan kaykay
          vars: { v0: { values: [2, 4, 6] }, h: { values: [0.8, 1.8, 2.4, 3.2, 4, 5, 6.4] } },
          where: "abs(sqrt(v0 * v0 + 20 * h) - round(sqrt(v0 * v0 + 20 * h))) < 0.000001",
          answer: "sqrt(v0 * v0 + 20 * h)", decimals: 0, unit: "m/s",
          distractors: ["v0 + sqrt(20 * h)", "sqrt(20 * h)", "sqrt(v0 * v0 + 10 * h)", "sqrt(v0 * v0 + 40 * h)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), hp = hpx(v.h, 14, 100), yb = 150, o = { x0: 20, x1: 320, yb, h: hp, profil: "tepe" };
            o.nesne = [{ x: 170, tur: "kaykay", et: "v₀ = " + f.n(v.v0) + " m/s" }]; o.olcu = [{ x: 118, y1: yb - hp, y2: yb, et: "h = " + f.n(v.h) + " m" }];
            o.seviye = [{ y: yb - hp, x1: 118, x2: 150 }];
            s.add(f.kaykayYolu(o)); return s;
          },
          text: X((w) => w("Düz zeminden {h} m yüksek, sürtünmesiz tepe biçimli bir pistin zirvesinden geçen kaykaycı, o anda {v0} m/s süratle tepeden aşağı doğru ilerliyor. Zemin seviyesine ulaştığında sürati kaç m/s olur? (g = 10 m/s²)",
            "A skateboarder passes the top of a frictionless hill-shaped track, {h} m above the level ground, moving downhill at {v0} m/s at that moment. What is the speed on reaching ground level, in m/s? (g = 10 m/s²)",
            "Ein Skateboarder fährt über die Spitze einer reibungsfreien, hügelförmigen Bahn, {h} m über dem ebenen Boden, und bewegt sich in diesem Moment mit {v0} m/s bergab. Wie groß ist seine Geschwindigkeit, wenn er den Boden erreicht, in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Başlangıçta hem kinetik hem potansiyel enerji var; enerji korunur: ½·m·v₀² + m·g·h = ½·m·v².", "Initially there is both kinetic and potential energy; energy is conserved: ½·m·v₀² + m·g·h = ½·m·v².", "Anfangs gibt es Bewegungs- und Lageenergie; die Energie bleibt erhalten: ½·m·v₀² + m·g·h = ½·m·v²."),
            w("v = √(v₀² + 2·g·h) = √({v0}² + 2 · 10 · {h}) = {=sqrt(v0*v0+20*h):0} m/s.", "v = √(v₀² + 2·g·h) = √({v0}² + 2 · 10 · {h}) = {=sqrt(v0*v0+20*h):0} m/s.", "v = √(v₀² + 2·g·h) = √({v0}² + 2 · 10 · {h}) = {=sqrt(v0*v0+20*h):0} m/s."),
          ]),
        },
      ],
    });
  }

})();
