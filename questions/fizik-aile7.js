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

  // ---------- Aile "enerji-kaykay" (11 | enerji, zor): sürtünmesiz iniş + pürüzlü yatay bölgede iş–enerji (iki adım) ----------
  {
    // pürüzlü yatay bölge çizimi: kalın çizgi + eğik tırnaklar + uzunluk ölçüsü
    const purus = (f, x1, x2, y, et, olcu) => {
      let g = f.line(x1, y - 1, x2, y - 1, "ln thick");
      for (let x = x1 + 4; x < x2; x += 7) g += f.line(x, y - 1, x - 3, y - 6, "ln");
      if (et) g += f.text((x1 + x2) / 2, y - 22, et, { cls: "mut", halo: true });
      return g + (olcu ? f.dimH(x1, x2, y + 31, olcu, false, true) : "");
    };
    QB.add({
      id: "fiz11-enerji-kaykay-purus-iki-evre", subject: "fizik", topic: "enerji", grade: 11, level: 3,
      aile: "enerji-kaykay",
      unit: "m/s", decimals: 0,
      scenarios: [
        { // k1 kaykay rampası + pürüzlü bölge: çıkış sürati
          vars: { h: { values: [2, 3, 4, 5] }, mu: { values: [0.1, 0.2, 0.25, 0.4] }, d: { values: [4, 5, 6, 8, 10] }, e: "h - mu * d" },
          where: ["e > 0", "abs(sqrt(20 * e) - round(sqrt(20 * e))) < 0.000001"],
          answer: "sqrt(20 * (h - mu * d))", decimals: 0, unit: "m/s",
          distractors: ["sqrt(20 * h)", "sqrt(20 * h - mu * d)", "sqrt(20 * (h + mu * d))", "20 * (h - mu * d)"],
          figure: (v, f) => {
            const s = f.svg(340, 200), hp = hpx(v.h, 14, 90), yb = 140, o = { x0: 20, x1: 320, yb, h: hp, profil: "rampa", rw: 110, nesne: [{ x: 34, tur: "kaykay", et: "m" }], olcu: [{ x: 14, y1: yb - hp, y2: yb, et: "h = " + f.n(v.h) + " m" }] };
            s.add(f.kaykayYolu(o), purus(f, 160, 270, yb, "μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m")); return s;
          },
          text: X((w) => w("Şekildeki pistte rampa sürtünmesizdir; zemindeki {d} m uzunluğundaki bölgede kinetik sürtünme katsayısı {mu} olarak verilmiştir. Rampanın tepesinden (zeminden {h} m yüksekten) durgun hâlde bırakılan kaykaycı pürüzlü bölgeyi geçtikten sonra kaç m/s süratle ilerler? (g = 10 m/s²)",
            "In the track shown the ramp is frictionless; on the {d} m long section of the floor the coefficient of kinetic friction is {mu}. A skateboarder released from rest at the top of the ramp ({h} m above the floor) moves at what speed after crossing the rough section, in m/s? (g = 10 m/s²)",
            "Auf der abgebildeten Bahn ist die Rampe reibungsfrei; auf dem {d} m langen Abschnitt des Bodens beträgt die Gleitreibungszahl {mu}. Ein Skateboarder, der oben auf der Rampe ({h} m über dem Boden) aus der Ruhe losgelassen wird, hat nach dem rauen Abschnitt welche Geschwindigkeit in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Rampada enerji korunur, ama pürüzlü bölgede sürtünme işi yapar: m·g·h − μ·m·g·d = ½·m·v² (m sadeleşir).", "Step 1: energy is conserved on the ramp, but friction does work on the rough section: m·g·h − μ·m·g·d = ½·m·v² (m cancels).", "Schritt 1: Auf der Rampe bleibt die Energie erhalten, im rauen Abschnitt verrichtet die Reibung Arbeit: m·g·h − μ·m·g·d = ½·m·v² (m kürzt sich)."),
            w("2. adım: v = √(2·g·(h − μ·d)) = √(2 · 10 · ({h} − {mu} · {d})) = √(20 · {=h-mu*d:2}) = {=sqrt(20*(h-mu*d)):0} m/s.", "Step 2: v = √(2·g·(h − μ·d)) = √(2 · 10 · ({h} − {mu} · {d})) = √(20 · {=h-mu*d:2}) = {=sqrt(20*(h-mu*d)):0} m/s.", "Schritt 2: v = √(2·g·(h − μ·d)) = √(2 · 10 · ({h} − {mu} · {d})) = √(20 · {=h-mu*d:2}) = {=sqrt(20*(h-mu*d)):0} m/s."),
          ]),
        },
        { // k2 kaydırak + pürüzlü zeminde durma yolu
          vars: { R: { values: [1.8, 2, 2.5, 3.2] }, mu: { values: [0.4, 0.5, 0.8] }, x: "R / mu" },
          where: "abs(x * 10 - round(x * 10)) < 0.000001",
          answer: "R / mu", decimals: 1, unit: "m",
          distractors: ["R * mu", "2 * R / mu", "R / (2 * mu)", "sqrt(20 * R) / mu"],
          figure: (v, f) => {
            const s = f.svg(340, 200), hp = 100, yb = 140, o = { x0: 30, x1: 320, yb, h: hp, profil: "cember", nesne: [{ x: 40, tur: "kisi" }], olcu: [{ x: 30 + hp + 14, y1: yb - hp, y2: yb, et: "R = " + f.n(v.R) + " m" }], seviye: [{ y: yb - hp, x1: 30, x2: 30 + hp }] };
            s.add(f.kaykayYolu(o), purus(f, 150, 320, yb, "μ = " + f.n(v.mu))); return s;
          },
          text: X((w) => w("Yarıçapı {R} m olan sürtünmesiz çeyrek çember biçimli bir kaydırağın tepesinden durgun hâlde kayan çocuk, kaydırağın dibinde kinetik sürtünme katsayısı {mu} olan pürüzlü yatay zemine geçiyor. Çocuk pürüzlü zeminde kaç m yol aldıktan sonra durur? (g = 10 m/s²)",
            "A child slides from rest down the top of a frictionless quarter-circle slide of radius {R} m and passes onto a rough horizontal floor at the bottom, where the coefficient of kinetic friction is {mu}. How far does the child travel on the rough floor before stopping, in m? (g = 10 m/s²)",
            "Ein Kind rutscht aus der Ruhe von oben auf einer reibungsfreien Viertelkreisrutsche mit Radius {R} m und gelangt unten auf einen rauen waagerechten Boden mit der Gleitreibungszahl {mu}. Wie weit rutscht das Kind auf dem rauen Boden, bis es stehen bleibt, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Kaydırakta enerji korunur: v² = 2·g·R = 2 · 10 · {R} = {=20*R:1} m²/s² (dipteki kinetik enerji = m·g·R).", "Step 1: energy is conserved on the slide: v² = 2·g·R = 2 · 10 · {R} = {=20*R:1} m²/s² (kinetic energy at the bottom = m·g·R).", "Schritt 1: Auf der Rutsche bleibt die Energie erhalten: v² = 2·g·R = 2 · 10 · {R} = {=20*R:1} m²/s² (Bewegungsenergie unten = m·g·R)."),
            w("2. adım: Sürtünme işi bütün kinetik enerjiyi tüketir: μ·m·g·x = m·g·R → x = R / μ = {R} / {mu} = {=R/mu:1} m.", "Step 2: the work of friction uses up all the kinetic energy: μ·m·g·x = m·g·R → x = R / μ = {R} / {mu} = {=R/mu:1} m.", "Schritt 2: Die Reibungsarbeit zehrt die gesamte Bewegungsenergie auf: μ·m·g·x = m·g·R → x = R / μ = {R} / {mu} = {=R/mu:1} m."),
          ]),
        },
        { // k3 tabanı pürüzlü vadi: karşı yamaçta çıkılan yükseklik
          vars: { hA: { values: [2, 3, 4, 5] }, mu: { values: [0.1, 0.2, 0.25] }, d: { values: [4, 5, 8, 10] }, e: "hA - mu * d" },
          where: ["e > 0.2", "abs(e * 20 - round(e * 20)) < 0.000001"],
          answer: "hA - mu * d", decimals: 2, unit: "m",
          distractors: ["hA", "hA - mu * d / 2", "mu * d", "hA + mu * d"],
          figure: (v, f) => {
            const s = f.svg(340, 200), hp = hpx(v.hA, 17, 90), yb = 140;
            const o = { x0: 20, x1: 320, yb, h: hp, profil: "ozel", pts: [[20, yb - hp], [55, yb - hp * 0.55], [90, yb - 6], [115, yb], [225, yb], [250, yb - 6], [285, yb - hp * 0.55], [320, yb - hp]] };
            o.nesne = [{ x: 28, tur: "kaykay", et: "m" }]; o.olcu = [{ x: 12, y1: yb - hp, y2: yb, et: "h = " + f.n(v.hA) + " m" }];
            s.add(f.kaykayYolu(o), purus(f, 115, 225, yb, "μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m")); return s;
          },
          text: X((w) => w("Şekildeki pistte yalnızca tabandaki {d} m'lik yatay bölge pürüzlüdür (kinetik sürtünme katsayısı {mu}); yamaçlar sürtünmesizdir. Soldaki yamaçta tabandan {hA} m yükseklikten durgun bırakılan kaykaycı sağdaki yamaçta tabandan en çok kaç m yüksekliğe çıkar? (g = 10 m/s²)",
            "In the track shown only the {d} m horizontal section at the bottom is rough (coefficient of kinetic friction {mu}); the slopes are frictionless. A skateboarder released from rest {hA} m above the bottom on the left slope climbs at most how high above the bottom on the right slope, in m? (g = 10 m/s²)",
            "Auf der abgebildeten Bahn ist nur der {d} m lange waagerechte Abschnitt unten rau (Gleitreibungszahl {mu}); die Hänge sind reibungsfrei. Ein Skateboarder, der am linken Hang {hA} m über dem Boden aus der Ruhe losgelassen wird, steigt am rechten Hang höchstens wie hoch über dem Boden, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Pürüzlü bölgede kaybolan enerji: W<sub>s</sub> = μ·m·g·d = m · 10 · {=mu*d:2} (J, m kg cinsinden).", "Step 1: energy lost on the rough section: W<sub>f</sub> = μ·m·g·d = m · 10 · {=mu*d:2} (J, m in kg).", "Schritt 1: Im rauen Abschnitt verlorene Energie: W<sub>R</sub> = μ·m·g·d = m · 10 · {=mu*d:2} (J, m in kg)."),
            w("2. adım: Karşı yamaçta çıkılan en büyük yükseklikte kinetik enerji sıfırdır: m·g·h′ = m·g·h<sub>A</sub> − μ·m·g·d → h′ = {hA} − {=mu*d:2} = {=hA-mu*d:2} m.", "Step 2: at the highest point on the far slope the kinetic energy is zero: m·g·h′ = m·g·h<sub>A</sub> − μ·m·g·d → h′ = {hA} − {=mu*d:2} = {=hA-mu*d:2} m.", "Schritt 2: Im höchsten Punkt am gegenüberliegenden Hang ist die Bewegungsenergie null: m·g·h′ = m·g·h<sub>A</sub> − μ·m·g·d → h′ = {hA} − {=mu*d:2} = {=hA-mu*d:2} m."),
          ]),
        },
        { // k4 ters: durma mesafesinden sürtünme katsayısı (iki durum)
          vars: { h: { values: [1.8, 3.2, 5, 7.2] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, x: "h / mu" },
          where: "abs(x * 10 - round(x * 10)) < 0.000001",
          answer: "h / x", decimals: 2, unit: "",
          distractors: ["x / h", "2 * h / x", "h / (2 * x)", "h * x"],
          figure: (v, f) => {
            const s = f.svg(340, 200), hp = hpx(v.h, 12, 100), yb = 140, o = { x0: 20, x1: 320, yb, h: hp, profil: "rampa", rw: 120, nesne: [{ x: 36, tur: "kisi" }], olcu: [{ x: 14, y1: yb - hp, y2: yb, et: "h = " + f.n(v.h) + " m" }] };
            s.add(f.kaykayYolu(o), f.dimH(140, 310, yb + 24, "x = " + f.n(v.x) + " m", false, true)); return s;
          },
          text: X((w) => w("Çocuk, zeminden {h} m yükseklikteki sürtünmesiz bir kızak yamacının tepesinden durgun hâlde kayıyor ve yamacın dibinden sonra düz zeminde {x} m kayıp duruyor. Düz zemin ile kızak arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²)",
            "A child slides from rest from the top of a frictionless sledding slope {h} m above the ground and, after the bottom of the slope, slides {x} m along level ground before stopping. What is the coefficient of kinetic friction between the sled and the level ground? (g = 10 m/s²)",
            "Ein Kind rutscht aus der Ruhe von der Spitze eines reibungsfreien Rodelhangs, {h} m über dem Boden, und gleitet nach dem Hangfuß noch {x} m über ebenen Boden, bis es stehen bleibt. Wie groß ist die Gleitreibungszahl zwischen Schlitten und ebenem Boden? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Başlangıçtaki potansiyel enerji, düz zeminde sürtünme işiyle tamamen tükenir: m·g·h = μ·m·g·x.", "Step 1: the initial potential energy is used up completely by the work of friction on level ground: m·g·h = μ·m·g·x.", "Schritt 1: Die anfängliche Lageenergie wird vollständig durch die Reibungsarbeit auf ebenem Boden aufgezehrt: m·g·h = μ·m·g·x."),
            w("2. adım: μ = h / x = {h} / {x} = {=h/x:2}.", "Step 2: μ = h / x = {h} / {x} = {=h/x:2}.", "Schritt 2: μ = h / x = {h} / {x} = {=h/x:2}."),
          ]),
        },
        { // k5 ilk hızlı kızak + kum bölgesi (özel profil)
          vars: { v0: { values: [2, 4, 6] }, h: { values: [1.8, 3.2, 5, 7.2] }, mu: { values: [0.1, 0.2, 0.25, 0.4] }, d: { values: [4, 5, 6, 8, 10] }, e: "v0 * v0 + 20 * (h - mu * d)" },
          where: ["h - mu * d > 0", "abs(sqrt(e) - round(sqrt(e))) < 0.000001"],
          answer: "sqrt(v0 * v0 + 20 * (h - mu * d))", decimals: 0, unit: "m/s",
          distractors: ["sqrt(v0 * v0 + 20 * h)", "sqrt(20 * (h - mu * d))", "v0 + sqrt(20 * (h - mu * d))", "sqrt(v0 * v0 + 20 * h - mu * d)"],
          figure: (v, f) => {
            const s = f.svg(340, 200), hp = hpx(v.h, 12, 100), yb = 140;
            const o = { x0: 20, x1: 320, yb, h: hp, profil: "ozel", pts: [[20, yb - hp], [60, yb - hp * 0.8], [105, yb - hp * 0.3], [140, yb], [320, yb]] };
            o.nesne = [{ x: 28, tur: "kisi", et: "v₀ = " + f.n(v.v0) + " m/s" }]; o.olcu = [{ x: 12, y1: yb - hp, y2: yb, et: "h = " + f.n(v.h) + " m" }];
            s.add(f.kaykayYolu(o), purus(f, 170, 290, yb, "kum: μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m")); return s;
          },
          text: X((w) => w("Bir yamacın tepesinden {v0} m/s süratle aşağı doğru fırlatılan kızaktaki çocuk, yamaç boyunca sürtünmesiz iner (yükseklik farkı {h} m) ve yamacın dibindeki {d} m'lik kum şeridine girer; kum ile kızak arasındaki kinetik sürtünme katsayısı {mu} olarak verilmiştir. Çocuğun kum şeridinden çıkış sürati kaç m/s olur? (g = 10 m/s²)",
            "A child on a sled is pushed off the top of a slope at {v0} m/s downhill and glides down the frictionless slope (height difference {h} m) onto a {d} m wide strip of sand at the foot; the coefficient of kinetic friction between sand and sled is {mu}. What is the child's speed on leaving the sand strip, in m/s? (g = 10 m/s²)",
            "Ein Kind auf einem Schlitten wird oben auf einem Hang mit {v0} m/s bergab angestoßen und gleitet reibungsfrei den Hang hinab (Höhenunterschied {h} m) auf einen {d} m breiten Sandstreifen am Hangfuß; die Gleitreibungszahl zwischen Sand und Schlitten beträgt {mu}. Wie groß ist die Geschwindigkeit des Kindes beim Verlassen des Sandstreifens in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Yamaçta enerji korunur, dipteki enerji: ½·m·v₀² + m·g·h. Kum şeridinde sürtünme işi μ·m·g·d çıkarılır.", "Step 1: energy is conserved on the slope; the energy at the foot is ½·m·v₀² + m·g·h. On the sand strip the friction work μ·m·g·d is subtracted.", "Schritt 1: Am Hang bleibt die Energie erhalten; am Fuß beträgt sie ½·m·v₀² + m·g·h. Im Sandstreifen wird die Reibungsarbeit μ·m·g·d abgezogen."),
            w("2. adım: v = √(v₀² + 2·g·(h − μ·d)) = √({v0}² + 20 · ({h} − {mu} · {d})) = √{=v0*v0+20*(h-mu*d):1} = {=sqrt(v0*v0+20*(h-mu*d)):0} m/s.", "Step 2: v = √(v₀² + 2·g·(h − μ·d)) = √({v0}² + 20 · ({h} − {mu} · {d})) = √{=v0*v0+20*(h-mu*d):1} = {=sqrt(v0*v0+20*(h-mu*d)):0} m/s.", "Schritt 2: v = √(v₀² + 2·g·(h − μ·d)) = √({v0}² + 20 · ({h} − {mu} · {d})) = √{=v0*v0+20*(h-mu*d):1} = {=sqrt(v0*v0+20*(h-mu*d)):0} m/s."),
          ]),
        },
      ],
    });
  }

})();
