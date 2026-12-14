// FİZİK · enerji (11. sınıf) ve dalga (12. sınıf) — aile 7: kaykay/yay/eğik düzlem enerjisi, ip atması, dalga leğeni (tools/iskelet.js ile açıldı, 2026-12-06).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile7.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, L3, FC } = QB.ORTAK;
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
            const s = f.svg(340, 170), hp = hpx(v.h, 22, 110), o = { x0: 20, x1: 320, yb: 150, h: hp, profil: "rampa", rw: 170, nesne: [{ x: 42, tur: "kaykay", et: "m" }], seviye: [{ y: 150 - hp, x1: 56, x2: 202 }], olcu: [{ x: 202, y1: 150 - hp, y2: 150, et: "" }] };
            s.add(f.kaykayYolu(o), f.text(194, 150 - hp - 9, "h = " + f.n(v.h) + " m", { a: "end", cls: "mut", halo: true })); return s;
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
          vars: { hA: { values: [8, 10, 12, 12.2, 15, 16.25, 20, 22] }, hB: { values: [2, 3, 5, 7] }, d: "hA - hB" },
          where: ["hA > hB", "abs(sqrt(20 * (hA - hB)) - round(sqrt(20 * (hA - hB)))) < 0.000001"],
          answer: "sqrt(20 * d)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(20 * hA)", "sqrt(10 * d)", "20 * d", "sqrt(20 * hB)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), o = { x0: 20, x1: 320, yb: 150, h: 120, profil: "vadi" }, pa = hpx(v.hA, 5, 118), pb = hpx(v.hB, 5, 118), rr = 5;
            // top yüzeye oturur: merkezi seviye çizgisinde olsun diye yüzey yüksekliği (ölçek: 5 px/m) rr + 1 px aşağıda aranır
            const xa = vadiX(o, pa - rr - 1, -1), xb = vadiX(o, pb - rr - 1, 1);
            o.nesne = [{ x: xa, tur: "top", r: rr, et: "A" }, { x: xb, tur: "top", r: rr, et: "B" }];
            o.seviye = [{ y: 150 - pa, x1: xa, x2: 168 }, { y: 150 - pb, x1: xb, x2: 264 }];
            s.add(f.kaykayYolu(o), f.dimV(168, 150 - pa, 150, "", false, true), f.text(160, 150 - pa - 13, "h_A = " + f.n(v.hA) + " m", { a: "end", cls: "mut", halo: true }));
            s.add(f.dimV(264, 150 - pb, 150, "h_B = " + f.n(v.hB) + " m", false, true));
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
        { // k4 zincirli salıncak: düşeyle 60° açıdan bırakılan çocuk, yükseklik geometriden bulunur (h = L − L·cos60°)
          vars: { L: { values: [2.5, 3.6, 4.9, 6.4] } },
          answer: "sqrt(10 * L)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(20 * L)", "sqrt(5 * L)", "5 * L", "sqrt(10 * L) * 2"],
          figure: (v, f) => {
            const s = f.svg(340, 182);
            s.add(f.sarkac({ px: 120, py: 24, L: 116, aci: 60, r: 10, ad: "m", adL: "L = " + f.$("L") + " m", adAci: "60°" }), f.circle(120, 140, 10, "ghost"), f.text(120, 166, "v = ?", { cls: "b", halo: true }));
            return s;
          },
          text: X((w) => w("Zinciri {L} m uzunluğunda olan bir salıncakta oturan çocuk, zincirler düşeyle 60° açı yapacak biçimde çekilip durgun hâlde bırakılıyor. Sürtünmeyi ve hava direncini önemsemeyin. Çocuk en alt noktadan geçerken sürati kaç m/s olur? (g = 10 m/s², cos 60° = 0,5)",
            "A child sits on a swing with chains {L} m long; the chains are pulled back to make an angle of 60° with the vertical and the child is released from rest. Ignore friction and air resistance. What is the child's speed when passing the lowest point, in m/s? (g = 10 m/s², cos 60° = 0.5)",
            "Ein Kind sitzt auf einer Schaukel mit {L} m langen Ketten; die Ketten werden so zurückgezogen, dass sie den Winkel 60° mit der Senkrechten bilden, und das Kind wird aus der Ruhe losgelassen. Reibung und Luftwiderstand sind zu vernachlässigen. Welche Geschwindigkeit hat das Kind beim Durchgang durch den tiefsten Punkt, in m/s? (g = 10 m/s², cos 60° = 0,5)")),
          steps: X((w) => [
            w("En alt noktaya göre yükseklik: h = L − L·cos 60° = {L} − {L} · 0,5 = {=L/2:2} m.", "Height above the lowest point: h = L − L·cos 60° = {L} − {L} · 0.5 = {=L/2:2} m.", "Höhe über dem tiefsten Punkt: h = L − L·cos 60° = {L} − {L} · 0,5 = {=L/2:2} m."),
            w("Mekanik enerji korunur: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {=L/2:2}) = {=sqrt(10*L):0} m/s.", "Mechanical energy is conserved: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {=L/2:2}) = {=sqrt(10*L):0} m/s.", "Die mechanische Energie bleibt erhalten: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {=L/2:2}) = {=sqrt(10*L):0} m/s.")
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
            const s = f.svg(340, 200), hp = hpx(v.h, 14, 90), yb = 140, o = { x0: 20, x1: 320, yb, h: hp, profil: "rampa", rw: 110, nesne: [{ x: 34, tur: "kaykay", et: "m" }], seviye: [{ y: yb - hp, x1: 56, x2: 142 }], olcu: [{ x: 142, y1: yb - hp, y2: yb, et: "" }] };
            s.add(f.kaykayYolu(o), f.text(134, yb - hp - 9, "h = " + f.n(v.h) + " m", { a: "end", cls: "mut", halo: true }), purus(f, 160, 270, yb, "μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m")); return s;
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
            o.nesne = [{ x: 28, tur: "kaykay", et: "m" }];
            // yükseklik ölçüsü yamacın dışında, boş havada: kesikli seviye + ölçü çizgisi, etiket çizginin üstünde
            o.seviye = [{ y: yb - hp, x1: 44, x2: 102 }]; o.olcu = [{ x: 102, y1: yb - hp, y2: yb, et: "" }];
            s.add(f.kaykayYolu(o), f.text(94, yb - hp - 9, "h = " + f.n(v.hA) + " m", { a: "end", cls: "mut", halo: true }), purus(f, 115, 225, yb, "μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m")); return s;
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
            const s = f.svg(340, 200), hp = hpx(v.h, 12, 100), yb = 140, o = { x0: 20, x1: 320, yb, h: hp, profil: "rampa", rw: 120, nesne: [{ x: 36, tur: "kisi" }], seviye: [{ y: yb - hp, x1: 44, x2: 152 }], olcu: [{ x: 152, y1: yb - hp, y2: yb, et: "" }] };
            s.add(f.kaykayYolu(o), f.text(144, yb - hp - 9, "h = " + f.n(v.h) + " m", { a: "end", cls: "mut", halo: true }), f.dimH(140, 310, yb + 38, "x = " + f.n(v.x) + " m", false, true)); return s;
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
          distractors: ["sqrt(v0 * v0 + 20 * h)", "sqrt(20 * (h - mu * d))", "v0 + sqrt(20 * (h - mu * d))", "sqrt(v0 * v0 + 20 * (h + mu * d))", "sqrt(v0 * v0 + 10 * (h - mu * d))"],
          figure: (v, f) => {
            const s = f.svg(340, 200), hp = hpx(v.h, 12, 100), yb = 140;
            const o = { x0: 20, x1: 320, yb, h: hp, profil: "ozel", pts: [[20, yb - hp], [60, yb - hp * 0.8], [105, yb - hp * 0.3], [140, yb], [320, yb]] };
            o.nesne = [{ x: 28, tur: "kisi", et: "v₀ = " + f.n(v.v0) + " m/s" }]; o.seviye = [{ y: yb - hp, x1: 36, x2: 150 }]; o.olcu = [{ x: 150, y1: yb - hp, y2: yb, et: "" }];
            s.add(f.kaykayYolu(o), f.text(144, yb - hp - 9, "h = " + f.n(v.h) + " m", { a: "end", cls: "mut", halo: true }), purus(f, 170, 290, yb, FC(f, "kum", "sand", "Sand") + ": μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m")); return s;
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

  // ---------- Aile "enerji-kaykay" (11 | enerji, açık uçlu): sürtünmesiz iniş + pürüzlü bölge, çok maddeli yazılı ----------
  {
    const purus = (f, x1, x2, y, et, olcu) => {
      let g = f.line(x1, y - 1, x2, y - 1, "ln thick");
      for (let x = x1 + 4; x < x2; x += 7) g += f.line(x, y - 1, x - 3, y - 6, "ln");
      if (et) g += f.text((x1 + x2) / 2, y - 22, et, { cls: "mut", halo: true });
      return g + (olcu ? f.dimH(x1, x2, y + 31, olcu, false, true) : "");
    };
    const W = { h: { values: [1.8, 2, 2.5, 3.2, 4, 5] }, mu: { values: [0.1, 0.2, 0.25, 0.4, 0.5] }, d: { values: [3, 4, 5, 6, 8, 10] }, e: "h - mu * d" };
    const WH = ["e > 0", "abs(sqrt(20 * e) - round(sqrt(20 * e))) < 0.000001"];
    // profil çizen ortak yardımcı: tur: rampa | cember | ozel
    const sahne = (v, f, tur, nes, adNes) => {
      const s = f.svg(340, 200), hp = tur === "cember" ? 100 : tur === "ozel2" ? Math.max(75, hpx(v.h, 17, 100)) : hpx(v.h, 17, 100), yb = 140, o = { x0: 20, x1: 320, yb, h: hp, profil: tur };
      if (tur === "rampa") o.rw = 120;
      if (tur === "rampa30") { o.profil = "rampa"; o.rw = Math.round(hp * Math.sqrt(3)); } // gerçek 30°: taban = h/tan 30°
      if (tur === "ozel") o.pts = [[20, yb - hp], [60, yb - hp * 0.8], [105, yb - hp * 0.3], [140, yb], [320, yb]];
      if (tur === "ozel2") { o.profil = "ozel"; o.pts = [[20, yb - hp], [38, yb - hp * 0.5], [70, yb - hp * 0.14], [115, yb - 2], [140, yb], [320, yb]]; }
      o.nesne = [{ x: tur === "cember" ? 40 : 30, tur: nes, et: adNes }];
      o.olcu = [{ x: tur === "cember" ? 20 + hp + 14 : tur === "ozel2" ? 150 : 12, y1: yb - hp, y2: yb, et: "h = " + f.n(v.h) + " m" }];
      if (tur === "cember") o.seviye = [{ y: yb - hp, x1: 20, x2: 20 + hp }];
      if (tur === "ozel2") o.seviye = [{ y: yb - hp, x1: 20, x2: 150 }];
      if (tur === "rampa30") { // yükseklik verilmez: yamaç boyu L ve 30° yazılır (yamaç boyunca)
        o.olcu = []; const xf = 20 + o.rw, xm = 20 + o.rw / 2, ym = yb - hp / 2;
        o.nesne[0].x = 34;
        s.add(f.kaykayYolu(o), f.text(xm + 10, ym - 12, "L = " + f.n(v.L) + " m", { a: "start", cls: "mut", halo: true }), f.text(xf - 24, yb - 5, "30°", { a: "end", cls: "mut", halo: true }), purus(f, 170, 290, yb, "μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m"));
        return s;
      }
      if (tur === "ozel" || tur === "rampa") { o.olcu = [{ x: 152, y1: yb - hp, y2: yb, et: "" }]; o.seviye = [{ y: yb - hp, x1: 36, x2: 152 }]; } // etiket yamaca taşmasın: boş havada, ölçü çizgisinin üstünde
      s.add(f.kaykayYolu(o), purus(f, 170, 290, yb, "μ = " + f.n(v.mu), "d = " + f.n(v.d) + " m")); if (tur === "ozel" || tur === "rampa") s.add(f.text(144, yb - hp - 9, "h = " + f.n(v.h) + " m", { a: "end", cls: "mut", halo: true })); return s;
    };
    QB.add({
      id: "fiz11-enerji-kaykay-yazili", subject: "fizik", topic: "enerji", grade: 11, level: 2,
      aile: "enerji-kaykay",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "sqrt(20 * h)", decimals: 1,
          text: L3("Cismin sürtünmesiz bölümün sonunda (pürüzlü bölgeye girerken) sürati kaç m/s'dir?", "What is the speed of the object at the end of the frictionless part (as it enters the rough section), in m/s?", "Wie groß ist die Geschwindigkeit des Körpers am Ende des reibungsfreien Teils (beim Eintritt in den rauen Abschnitt) in m/s?"),
          solution: L3("{if:kurgu==3|Önce yükseklik: h = L·sin 30° = {L} · 0,5 = {h} m. |}Enerji korunur: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):1} m/s.", "{if:kurgu==3|First the height: h = L·sin 30° = {L} · 0.5 = {h} m. |}Energy is conserved: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):1} m/s.", "{if:kurgu==3|Zuerst die Höhe: h = L·sin 30° = {L} · 0,5 = {h} m. |}Die Energie bleibt erhalten: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {h}) = {=sqrt(20*h):1} m/s.") },
        { kind: "number", points: 2, unit: "J", answer: "m * 10 * h", decimals: 1,
          text: L3("Cismin pürüzlü bölgeye girerken kinetik enerjisi kaç J'dür?", "What is the kinetic energy of the object as it enters the rough section, in J?", "Wie groß ist die Bewegungsenergie des Körpers beim Eintritt in den rauen Abschnitt in J?"),
          solution: L3("E<sub>k</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h:1} J (ya da ½·m·v²).", "E<sub>k</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h:1} J (or ½·m·v²).", "E<sub>k</sub> = m·g·h = {m} · 10 · {h} = {=m*10*h:1} J (oder ½·m·v²).") },
        { kind: "number", points: 2, unit: "J", answer: "mu * m * 10 * d", decimals: 1,
          text: L3("Pürüzlü bölgede sürtünme kuvvetinin yaptığı iş kaç J'dür (büyüklük olarak)?", "How much work, in J (magnitude), does the friction force do on the rough section?", "Wie viel Arbeit (Betrag) verrichtet die Reibungskraft im rauen Abschnitt in J?"),
          solution: L3("Sürtünme kuvveti F = μ·m·g = {mu} · {m} · 10 = {=mu*m*10:1} N; W = F·d = {=mu*m*10:1} · {d} = {=mu*m*10*d:1} J.", "Friction force F = μ·m·g = {mu} · {m} · 10 = {=mu*m*10:1} N; W = F·d = {=mu*m*10:1} · {d} = {=mu*m*10*d:1} J.", "Reibungskraft F = μ·m·g = {mu} · {m} · 10 = {=mu*m*10:1} N; W = F·d = {=mu*m*10:1} · {d} = {=mu*m*10*d:1} J.") },
        { kind: "number", points: 3, unit: "m/s", answer: "sqrt(20 * e)", decimals: 1,
          partial: [{ points: 1, text: L3("İş–enerji teoremini yazar: E<sub>son</sub> = E<sub>ilk</sub> − W<sub>sürtünme</sub>.", "Writes the work–energy theorem: E<sub>final</sub> = E<sub>initial</sub> − W<sub>friction</sub>.", "Schreibt den Arbeit-Energie-Satz: E<sub>end</sub> = E<sub>anfang</sub> − W<sub>Reibung</sub>.") }],
          text: L3("Cisim pürüzlü bölgeyi geçtikten sonra sürati kaç m/s olur?", "What is the speed of the object after it has crossed the rough section, in m/s?", "Wie groß ist die Geschwindigkeit des Körpers nach dem rauen Abschnitt in m/s?"),
          solution: L3("½·m·v² = m·g·h − μ·m·g·d → v = √(2·g·(h − μ·d)) = √(20 · {=h-mu*d:2}) = {=sqrt(20*(h-mu*d)):1} m/s.", "½·m·v² = m·g·h − μ·m·g·d → v = √(2·g·(h − μ·d)) = √(20 · {=h-mu*d:2}) = {=sqrt(20*(h-mu*d)):1} m/s.", "½·m·v² = m·g·h − μ·m·g·d → v = √(2·g·(h − μ·d)) = √(20 · {=h-mu*d:2}) = {=sqrt(20*(h-mu*d)):1} m/s.") },
        { kind: "text", points: 3,
          text: L3("Pürüzlü bölgede cismin kaybettiği kinetik enerjiye ne olduğunu, “enerji yok oldu” yorumunun neden yanlış olduğunu açıklayınız.", "Explain what happens to the kinetic energy the object loses on the rough section and why saying “the energy disappeared” is wrong.", "Erkläre, was mit der Bewegungsenergie geschieht, die der Körper im rauen Abschnitt verliert, und warum die Aussage „die Energie ist verschwunden“ falsch ist."),
          model: L3("Sürtünme kuvveti cismin hareketine karşı iş yapar; kaybolan {=mu*m*10*d:1} J kinetik enerji, cismin ve zeminin ısınmasına (iç enerjiye) dönüşür. Enerji yok olmaz, yalnızca biçim değiştirir: toplam enerji (mekanik + ısı) korunur, yalnızca mekanik enerji azalır.", "Friction does work against the motion; the {=mu*m*10*d:1} J of kinetic energy that is lost turns into heating of the object and the floor (internal energy). Energy does not vanish, it only changes form: total energy (mechanical + heat) is conserved, only the mechanical energy decreases.", "Die Reibung verrichtet Arbeit gegen die Bewegung; die verlorenen {=mu*m*10*d:1} J Bewegungsenergie werden zur Erwärmung von Körper und Boden (innere Energie). Energie verschwindet nicht, sie ändert nur ihre Form: Die Gesamtenergie (mechanisch + Wärme) bleibt erhalten, nur die mechanische Energie nimmt ab."),
          rubric: [
            { points: 2, text: L3("Kaybolan kinetik enerjinin ısıya / iç enerjiye dönüştüğünü belirtir.", "States that the lost kinetic energy turns into heat / internal energy.", "Gibt an, dass die verlorene Bewegungsenergie in Wärme / innere Energie übergeht.") },
            { points: 1, text: L3("Toplam enerjinin korunduğunu, yalnız mekanik enerjinin azaldığını söyler.", "Says that total energy is conserved and only the mechanical energy decreases.", "Sagt, dass die Gesamtenergie erhalten bleibt und nur die mechanische Energie abnimmt.") },
          ] },
      ],
      scenarios: [
        { // k1 kaykay rampası
          vars: Object.assign({ m: { values: [40, 45, 50, 55] } }, W), where: WH,
          figure: (v, f) => sahne(v, f, "rampa", "kaykay", "m"),
          text: X((w) => w("Şekildeki pistte, kütlesi {m} kg olan kaykaycı rampanın tepesinden (zeminden {h} m yükseklikten) durgun hâlde kaymaya başlıyor. Rampa sürtünmesizdir; zemindeki {d} m'lik bölgede kinetik sürtünme katsayısı {mu} olarak verilmiştir. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
            "In the track shown, a skateboarder of mass {m} kg starts from rest at the top of the ramp ({h} m above the floor). The ramp is frictionless; on the {d} m long section of the floor the coefficient of kinetic friction is {mu}. (g = 10 m/s²) Answer the following questions.",
            "Auf der abgebildeten Bahn startet ein Skateboarder der Masse {m} kg oben auf der Rampe ({h} m über dem Boden) aus der Ruhe. Die Rampe ist reibungsfrei; auf dem {d} m langen Abschnitt des Bodens beträgt die Gleitreibungszahl {mu}. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
        { // k2 çeyrek çember kaydırak
          vars: Object.assign({ m: { values: [25, 30, 35] } }, W), where: WH.concat(["h <= 3.2"]),
          figure: (v, f) => sahne(v, f, "cember", "kisi", ""),
          text: X((w) => w("Bir oyun parkında, yarıçapı {h} m olan sürtünmesiz çeyrek çember biçimli kaydırağın tepesinden {m} kg kütleli bir çocuk durgun hâlde kaymaya başlıyor. Kaydırağın dibinde, {d} m uzunluğunda kinetik sürtünme katsayısı {mu} olan kauçuk bir zemin vardır. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
            "On a playground a child of mass {m} kg starts from rest at the top of a frictionless quarter-circle slide of radius {h} m. At the foot of the slide there is a {d} m long rubber floor with a coefficient of kinetic friction of {mu}. (g = 10 m/s²) Answer the following questions.",
            "Auf einem Spielplatz startet ein Kind der Masse {m} kg oben auf einer reibungsfreien Viertelkreisrutsche mit Radius {h} m aus der Ruhe. Am Fuß der Rutsche liegt ein {d} m langer Gummiboden mit der Gleitreibungszahl {mu}. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
        { // k3 kar kızağı: yükseklik verilmez, yamaç boyu L ve 30° verilir (h = L·sin 30°)
          vars: { m: { values: [30, 36, 42, 48] }, L: { values: [3.6, 4, 5, 6.4, 8, 10] }, h: "L * 0.5", mu: W.mu, d: W.d, e: "h - mu * d" }, where: WH,
          figure: (v, f) => sahne(v, f, "rampa30", "kisi", ""),
          text: X((w) => w("Kütlesi {m} kg olan bir çocuk, kızağıyla yatayla 30° açı yapan, {L} m uzunluğundaki sürtünmesiz bir yamacın tepesinden durgun hâlde kaymaya başlıyor. Yamacın dibindeki {d} m'lik kumlu bölgede kinetik sürtünme katsayısı {mu} olarak alınır. (g = 10 m/s², sin 30° = 0,5) Buna göre aşağıdaki soruları cevaplayınız. (Yamacın tepesinin zeminden yüksekliğini önce siz bulun.)",
            "A child of mass {m} kg on a sled starts from rest at the top of a frictionless slope {L} m long that makes an angle of 30° with the horizontal. On the {d} m sandy section at the foot the coefficient of kinetic friction is taken as {mu}. (g = 10 m/s², sin 30° = 0.5) Answer the following questions. (First find the height of the top of the slope above the ground.)",
            "Ein Kind der Masse {m} kg startet mit dem Schlitten oben auf einem reibungsfreien, {L} m langen Hang, der 30° zur Waagerechten geneigt ist, aus der Ruhe. Auf dem {d} m langen Sandabschnitt am Hangfuß wird die Gleitreibungszahl mit {mu} angenommen. (g = 10 m/s², sin 30° = 0,5) Beantworte die folgenden Fragen. (Bestimme zuerst die Höhe des Hangs über dem Boden.)")),
        },
        { // k4 çeyrek boru (skatepark), kaykay
          vars: Object.assign({ m: { values: [55, 60, 65, 70] } }, W, { h: { values: [1.8, 2, 2.5, 3.2] } }), where: WH,
          figure: (v, f) => sahne(v, f, "ozel2", "kaykay", ""),
          text: X((w) => w("Bir kaykay parkında, üstte dik alta doğru yumuşayan {h} m yüksekliğinde sürtünmesiz bir iniş rampasının üst kenarından, kütlesi {m} kg olan kaykaycı durgun hâlde aşağı kayıyor. Rampanın çıkışındaki {d} m'lik beton zeminde kinetik sürtünme katsayısı {mu} olarak ölçülmüştür. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
            "At a skate park a skateboarder of mass {m} kg drops in from rest at the upper edge of a frictionless descent ramp {h} m high, steep at the top and flattening towards the bottom. On the {d} m concrete floor at the exit the coefficient of kinetic friction has been measured as {mu}. (g = 10 m/s²) Answer the following questions.",
            "In einem Skatepark fährt ein Skateboarder der Masse {m} kg aus der Ruhe vom oberen Rand einer {h} m hohen reibungsfreien Abfahrtsrampe hinab, die oben steil ist und nach unten flacher wird. Auf dem {d} m langen Betonboden am Ausgang wurde die Gleitreibungszahl mit {mu} gemessen. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
        { // k5 kayak, rampa profili
          vars: Object.assign({ m: { values: [50, 60, 70, 80] } }, W, { h: { values: [3.2, 4, 5] } }), where: WH,
          figure: (v, f) => sahne(v, f, "rampa", "kisi", ""),
          text: X((w) => w("Kütlesi {m} kg olan bir kayakçı, düz zeminden {h} m yüksekteki sürtünmesiz bir yamacın tepesinden durgun hâlde kaymaya başlıyor. Yamacın dibinde karı temizlenmiş {d} m'lik bir yolda kinetik sürtünme katsayısı {mu} olarak verilmiştir. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
            "A skier of mass {m} kg starts from rest at the top of a frictionless slope {h} m above level ground. At the foot of the slope, on a {d} m stretch cleared of snow, the coefficient of kinetic friction is {mu}. (g = 10 m/s²) Answer the following questions.",
            "Ein Skifahrer der Masse {m} kg startet oben auf einem reibungsfreien Hang, {h} m über dem ebenen Boden, aus der Ruhe. Am Hangfuß beträgt die Gleitreibungszahl auf einer {d} m langen schneefreien Strecke {mu}. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "enerji-yay" (11 | enerji, kolay): sıkışmış yayın enerjisi → hız, ½kx² = ½mv² ----------
  {
    // yay sahnesi: tur (nesne türü), ad, bw/bh, xEt (sıkışma yazısı), ek: ek etiket [x, y, yazı]
    const yay = (f, tur, bw, bh, xEt, ek) => {
      const s = f.svg(340, 150);
      s.add(f.yayAtici({ xW: 20, yz: 112, xb: 62, bw, bh, tur, ad: "m", x2: 320, xDoga: 100, xEt }));
      if (ek) s.add(f.text(ek[0], ek[1], ek[2], { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-enerji-yay-hiz", subject: "fizik", topic: "enerji", grade: 11, level: 1,
      aile: "enerji-yay",
      unit: "m/s", decimals: 0,
      scenarios: [
        { // k1 tahta blok: k (N/m), x (cm), m (kg)
          vars: { k: { values: [200, 400, 800, 1600] }, m: { values: [0.5, 1, 2, 4] }, x: { values: [10, 20, 30] }, v: "x / 100 * sqrt(k / m)" },
          where: "abs(v - round(v)) < 0.000001",
          answer: "x / 100 * sqrt(k / m)", decimals: 0, unit: "m/s",
          distractors: ["x / 100 * k / m", "sqrt(k / m)", "x / 100 * sqrt(2 * k / m)", "x / 100 * sqrt(k * m)"],
          figure: (v, f) => yay(f, "wood", 40, 28, "x = " + f.n(v.x) + " cm", [200, 60, "k = " + f.n(v.k) + " N/m"]),
          text: X((w) => w("Yay sabiti {k} N/m olan bir yay, duvara bağlıdır ve sürtünmesiz yatay zeminde {m} kg kütleli tahta bir blok tarafından {x} cm sıkıştırılmıştır. Blok serbest bırakılırsa yayın doğal boyuna geldiği anda sürati kaç m/s olur?",
            "A spring with spring constant {k} N/m is attached to a wall and compressed by {x} cm by a wooden block of mass {m} kg on a frictionless horizontal floor. If the block is released, what is its speed at the moment the spring reaches its natural length, in m/s?",
            "Eine Feder mit der Federkonstante {k} N/m ist an einer Wand befestigt und wird von einem Holzklotz der Masse {m} kg auf reibungsfreiem waagerechtem Boden um {x} cm zusammengedrückt. Wie groß ist die Geschwindigkeit des Klotzes, wenn er losgelassen wird und die Feder ihre natürliche Länge erreicht, in m/s?")),
          steps: X((w) => [
            w("Yayın depoladığı enerji kinetik enerjiye dönüşür: ½·k·x² = ½·m·v² → v = x·√(k/m). Sıkışma x = {x} cm = {=x/100:2} m.", "The energy stored in the spring turns into kinetic energy: ½·k·x² = ½·m·v² → v = x·√(k/m). Compression x = {x} cm = {=x/100:2} m.", "Die in der Feder gespeicherte Energie wird zu Bewegungsenergie: ½·k·x² = ½·m·v² → v = x·√(k/m). Stauchung x = {x} cm = {=x/100:2} m."),
            w("v = {=x/100:2} · √({k} / {m}) = {=x/100:2} · {=sqrt(k/m):1} = {=x/100*sqrt(k/m):0} m/s.", "v = {=x/100:2} · √({k} / {m}) = {=x/100:2} · {=sqrt(k/m):1} = {=x/100*sqrt(k/m):0} m/s.", "v = {=x/100:2} · √({k} / {m}) = {=x/100:2} · {=sqrt(k/m):1} = {=x/100*sqrt(k/m):0} m/s."),
          ]),
        },
        { // k2 hokey diski: kütle gram
          vars: { k: { values: [250, 400, 1000, 2500] }, mg: { values: [100, 160, 250, 400] }, x: { values: [4, 5, 8, 10] }, v: "x / 100 * sqrt(k / (mg / 1000))" },
          where: "abs(v - round(v)) < 0.000001",
          answer: "x / 100 * sqrt(k / (mg / 1000))", decimals: 0, unit: "m/s",
          distractors: ["x / 100 * sqrt(k * mg / 1000)", "x * sqrt(k / (mg / 1000))", "x / 100 * k / (mg / 1000)", "x / 100 * sqrt(2 * k / (mg / 1000))", "x / 100 * sqrt(k / (2 * mg / 1000))"],
          figure: (v, f) => yay(f, "puck", 40, 22, "x = " + f.n(v.x) + " cm", [200, 60, "k = " + f.n(v.k) + " N/m"]),
          text: X((w) => w("Buz pistinde, yay sabiti {k} N/m olan bir yay tabancası kütlesi {mg} g olan bir hokey diskini {x} cm sıkıştırıyor. Buz ile disk arasındaki sürtünme önemsizdir. Disk serbest bırakıldığında yay doğal boyuna geldiği anda diskin sürati kaç m/s olur?",
            "On an ice rink, a spring launcher with spring constant {k} N/m compresses an ice-hockey puck of mass {mg} g by {x} cm. Friction between the ice and the puck is negligible. When the puck is released, what is its speed at the moment the spring reaches its natural length, in m/s?",
            "Auf einer Eisbahn drückt ein Federschussgerät mit der Federkonstante {k} N/m einen Eishockey-Puck der Masse {mg} g um {x} cm zusammen. Die Reibung zwischen Eis und Puck ist vernachlässigbar. Wie groß ist die Geschwindigkeit des Pucks, wenn er losgelassen wird und die Feder ihre natürliche Länge erreicht, in m/s?")),
          steps: X((w) => [
            w("Birimleri SI'ya çevir: m = {mg} g = {=mg/1000:3} kg, x = {x} cm = {=x/100:2} m. Enerji korunur: ½·k·x² = ½·m·v².", "Convert to SI: m = {mg} g = {=mg/1000:3} kg, x = {x} cm = {=x/100:2} m. Energy is conserved: ½·k·x² = ½·m·v².", "In SI umrechnen: m = {mg} g = {=mg/1000:3} kg, x = {x} cm = {=x/100:2} m. Die Energie bleibt erhalten: ½·k·x² = ½·m·v²."),
            w("v = x·√(k/m) = {=x/100:2} · √({k} / {=mg/1000:3}) = {=x/100*sqrt(k/(mg/1000)):0} m/s.", "v = x·√(k/m) = {=x/100:2} · √({k} / {=mg/1000:3}) = {=x/100*sqrt(k/(mg/1000)):0} m/s.", "v = x·√(k/m) = {=x/100:2} · √({k} / {=mg/1000:3}) = {=x/100*sqrt(k/(mg/1000)):0} m/s."),
          ]),
        },
        { // k3 oyuncak araba: k (N/cm)
          vars: { kc: { values: [1, 2, 4, 8] }, m: { values: [0.25, 0.5, 1, 2] }, x: { values: [5, 10, 20] }, v: "x / 100 * sqrt(100 * kc / m)" },
          where: "abs(v - round(v)) < 0.000001",
          answer: "x / 100 * sqrt(100 * kc / m)", decimals: 0, unit: "m/s",
          distractors: ["x / 100 * sqrt(kc / m)", "x / 100 * 100 * kc / m", "x * sqrt(100 * kc / m)", "x / 100 * sqrt(200 * kc / m)"],
          figure: (v, f) => yay(f, "cart", 44, 26, "x = " + f.n(v.x) + " cm", [200, 60, "k = " + f.n(v.kc) + " N/cm"]),
          text: X((w) => w("Bir dinamik laboratuvarında, yay sabiti {kc} N/cm olan bir yay, kütlesi {m} kg olan bir arabayı sürtünmesiz rayda {x} cm sıkıştırılmış hâlde tutmaktadır. Araba serbest bırakıldığında yayın doğal boyuna geldiği anda sürati kaç m/s olur?",
            "In a mechanics lab, a spring of spring constant {kc} N/cm holds a cart of mass {m} kg compressed by {x} cm on a frictionless track. When the cart is released, what is its speed at the moment the spring reaches its natural length, in m/s?",
            "In einem Mechaniklabor hält eine Feder mit der Federkonstante {kc} N/cm einen Wagen der Masse {m} kg auf einer reibungsfreien Schiene um {x} cm zusammengedrückt. Wie groß ist die Geschwindigkeit des Wagens, wenn er losgelassen wird und die Feder ihre natürliche Länge erreicht, in m/s?")),
          steps: X((w) => [
            w("Yay sabitini N/m'ye çevir: k = {kc} N/cm = {=100*kc:0} N/m; x = {x} cm = {=x/100:2} m.", "Convert the spring constant to N/m: k = {kc} N/cm = {=100*kc:0} N/m; x = {x} cm = {=x/100:2} m.", "Federkonstante in N/m umrechnen: k = {kc} N/cm = {=100*kc:0} N/m; x = {x} cm = {=x/100:2} m."),
            w("½·k·x² = ½·m·v² → v = x·√(k/m) = {=x/100:2} · √({=100*kc:0} / {m}) = {=x/100*sqrt(100*kc/m):0} m/s.", "½·k·x² = ½·m·v² → v = x·√(k/m) = {=x/100:2} · √({=100*kc:0} / {m}) = {=x/100*sqrt(100*kc/m):0} m/s.", "½·k·x² = ½·m·v² → v = x·√(k/m) = {=x/100:2} · √({=100*kc:0} / {m}) = {=x/100*sqrt(100*kc/m):0} m/s."),
          ]),
        },
        { // k4 yayda depolanan enerji verilmiş
          vars: { E: { values: [0.5, 1, 2, 4.5, 8] }, m: { values: [0.25, 0.5, 1, 2, 4] }, x: { values: [10, 15, 20] }, v: "sqrt(2 * E / m)" },
          where: "abs(v - round(v)) < 0.000001 and v >= 2",
          answer: "sqrt(2 * E / m)", decimals: 0, unit: "m/s",
          distractors: ["2 * E / m", "sqrt(2 * E * m)", "sqrt(E / m)", "sqrt(4 * E / m)", "E / m", "2 * E"],
          figure: (v, f) => yay(f, "robot", 40, 30, "x = " + f.n(v.x) + " cm", [200, 60, "E = " + f.n(v.E) + " J"]),
          text: X((w) => w("Oyuncak bir robotun itme mekanizması, sürtünmesiz zeminde yayı {x} cm sıkıştırılmış hâlde tutuyor ve yayda {E} J enerji depolanmıştır. Robotun kütlesi {m} kg olduğuna göre, kilit açıldığında yay doğal boyuna geldiği anda robotun sürati kaç m/s olur?",
            "The pushing mechanism of a toy robot holds its spring compressed by {x} cm on a frictionless floor, and {E} J of energy is stored in the spring. If the mass of the robot is {m} kg, what is its speed at the moment the spring reaches its natural length after the latch is released, in m/s?",
            "Der Schiebemechanismus eines Spielzeugroboters hält seine Feder auf reibungsfreiem Boden um {x} cm zusammengedrückt; in der Feder sind {E} J Energie gespeichert. Die Masse des Roboters beträgt {m} kg. Wie groß ist seine Geschwindigkeit, wenn nach dem Lösen der Sperre die Feder ihre natürliche Länge erreicht, in m/s?")),
          steps: X((w) => [
            w("Yayın depoladığı enerjinin tamamı robotun kinetik enerjisine dönüşür: E = ½·m·v² (sıkışma miktarı gerekmez).", "All of the energy stored in the spring becomes the robot's kinetic energy: E = ½·m·v² (the compression is not needed).", "Die gesamte in der Feder gespeicherte Energie wird zur Bewegungsenergie des Roboters: E = ½·m·v² (die Stauchung wird nicht gebraucht)."),
            w("v = √(2·E/m) = √(2 · {E} / {m}) = {=sqrt(2*E/m):0} m/s.", "v = √(2·E/m) = √(2 · {E} / {m}) = {=sqrt(2*E/m):0} m/s.", "v = √(2·E/m) = √(2 · {E} / {m}) = {=sqrt(2*E/m):0} m/s."),
          ]),
        },
        { // k5 yayı sıkıştırmak için gereken kuvvet verilmiş
          vars: { F: { values: [20, 40, 80, 120, 200] }, x: { values: [10, 20, 25, 40] }, m: { values: [0.5, 1, 2, 4] }, v: "sqrt(F * x / 100 / m)" },
          where: "abs(v - round(v)) < 0.000001",
          answer: "sqrt(F * x / 100 / m)", decimals: 0, unit: "m/s",
          distractors: ["sqrt(2 * F * x / 100 / m)", "sqrt(F * x / m)", "F * x / 100 / m", "sqrt(F / m)"],
          figure: (v, f) => yay(f, "crate", 40, 30, "x = " + f.n(v.x) + " cm", [200, 60, "F = " + f.n(v.F) + " N"]),
          text: X((w) => w("Bir yayı {x} cm sıkıştırıp o konumda tutmak için {F} N'luk bir kuvvet gerekiyor. Bu yay, sürtünmesiz zeminde {x} cm sıkıştırılmış hâlde duran {m} kg kütleli bir sandığa dayalıdır. Sandık serbest bırakıldığında yay doğal boyuna geldiği anda sandığın sürati kaç m/s olur?",
            "A force of {F} N is needed to compress a spring by {x} cm and hold it there. This spring is pressed against a crate of mass {m} kg on a frictionless floor, compressed by {x} cm. When the crate is released, what is its speed at the moment the spring reaches its natural length, in m/s?",
            "Um eine Feder um {x} cm zusammenzudrücken und dort zu halten, ist eine Kraft von {F} N nötig. Diese Feder liegt an einer Kiste der Masse {m} kg auf reibungsfreiem Boden an und ist um {x} cm gestaucht. Wie groß ist die Geschwindigkeit der Kiste, wenn sie losgelassen wird und die Feder ihre natürliche Länge erreicht, in m/s?")),
          steps: X((w) => [
            w("Yay sabiti: k = F/x = {F} / {=x/100:2} = {=F/(x/100):0} N/m. Depolanan enerji ½·k·x² = ½·F·x = ½ · {F} · {=x/100:2} = {=F*x/200:2} J.", "Spring constant: k = F/x = {F} / {=x/100:2} = {=F/(x/100):0} N/m. Stored energy ½·k·x² = ½·F·x = ½ · {F} · {=x/100:2} = {=F*x/200:2} J.", "Federkonstante: k = F/x = {F} / {=x/100:2} = {=F/(x/100):0} N/m. Gespeicherte Energie ½·k·x² = ½·F·x = ½ · {F} · {=x/100:2} = {=F*x/200:2} J."),
            w("½·m·v² = {=F*x/200:2} J → v = √(2 · {=F*x/200:2} / {m}) = {=sqrt(F*x/100/m):0} m/s.", "½·m·v² = {=F*x/200:2} J → v = √(2 · {=F*x/200:2} / {m}) = {=sqrt(F*x/100/m):0} m/s.", "½·m·v² = {=F*x/200:2} J → v = √(2 · {=F*x/200:2} / {m}) = {=sqrt(F*x/100/m):0} m/s."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "enerji-yay" (11 | enerji, zor): yay → pürüzlü bölge → (rampa); iki adımlı enerji hesabı ----------
  {
    // yay + pürüzlü bölge (+ rampa) sahnesi
    const yayPur = (f, tur, o) => {
      const s = f.svg(340, 160);
      const rp = o.rampa ? { x: o.rampa.x, L: o.rampa.L, aci: o.rampa.aci } : undefined;
      s.add(f.yayAtici({ xW: 20, yz: 118, xb: 56, bw: 36, bh: 26, tur, ad: "m", x2: 322, xDoga: 92, xEt: o.xEt || "x = " + f.n(o.x) + " cm", purus: o.purus, purusEt: o.pEt, rampa: rp }));
      if (o.rampa) { // yükseklik ölçüsü: etiket rampanın üstünde
        const q = o.rampa, H = q.L * Math.tan((q.aci * Math.PI) / 180);
        s.add(f.dimV(q.x + q.L + 12, 118 - H, 118, "", false, true), f.text(q.x + q.L + 12, 118 - H - 9, q.et, { cls: "mut", halo: true, a: "end" }));
      }
      if (o.ek) s.add(f.text(o.ek[0], o.ek[1], o.ek[2], { cls: "mut", halo: true }));
      return s;
    };
    const V = { m: { values: [0.5, 1, 2] }, k: { values: [100, 200, 400, 800] }, x: { values: [10, 20, 30] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, d: { values: [0.5, 1, 1.5, 2] },
      Ep: "0.5 * k * x * x / 10000", Wf: "mu * m * 10 * d" };
    const ram = (h) => ({ x: 236, L: 80, aci: 30, et: h });
    QB.add({
      id: "fiz11-enerji-yay-purus-rampa", subject: "fizik", topic: "enerji", grade: 11, level: 3,
      aile: "enerji-yay",
      unit: "m", decimals: 2,
      scenarios: [
        { // k1 yay + pürüzlü bölge + rampa: çıkılan yükseklik
          vars: V,
          where: ["Ep - Wf > 0.1", "(Ep - Wf) / (m * 10) <= 2.5", "abs((Ep - Wf) / (m * 10) * 100 - round((Ep - Wf) / (m * 10) * 100)) < 0.000001"],
          answer: "(Ep - Wf) / (m * 10)", decimals: 2, unit: "m",
          distractors: ["Ep / (m * 10)", "(Ep - Wf) / m", "(Ep + Wf) / (m * 10)", "(Ep - mu * d) / (m * 10)"],
          figure: (v, f) => yayPur(f, "wood", { x: v.x, purus: [110, 210], pEt: "μ = " + f.n(v.mu) + ", d = " + f.n(v.d) + " m", rampa: ram("h = ?"), ek: [190, 40, "k = " + f.n(v.k) + " N/m, m = " + f.n(v.m) + " kg"] }),
          text: X((w) => w("Yay sabiti {k} N/m olan yay, {m} kg kütleli bir bloğu {x} cm sıkıştırılmış hâlde tutuyor. Yay doğal boyuna geldikten sonra blok, kinetik sürtünme katsayısı {mu} olan {d} m uzunluğunda pürüzlü bir yola giriyor; yayın bulunduğu bölge ve rampa sürtünmesizdir. Blok rampada en çok kaç m yüksekliğe çıkar? (g = 10 m/s²)",
            "A spring with spring constant {k} N/m holds a block of mass {m} kg compressed by {x} cm. After the spring reaches its natural length the block enters a rough stretch {d} m long with a coefficient of kinetic friction of {mu}; the part where the spring is and the ramp are frictionless. To what maximum height does the block rise on the ramp, in m? (g = 10 m/s²)",
            "Eine Feder mit der Federkonstante {k} N/m hält einen Klotz der Masse {m} kg um {x} cm zusammengedrückt. Nachdem die Feder ihre natürliche Länge erreicht hat, gelangt der Klotz auf eine {d} m lange raue Strecke mit der Gleitreibungszahl {mu}; der Bereich der Feder und die Rampe sind reibungsfrei. Wie hoch steigt der Klotz höchstens an der Rampe, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Yayda depolanan enerji E = ½·k·x² = ½ · {k} · {=x/100:2}² = {=0.5*k*x*x/10000:2} J. Pürüzlü yolda sürtünme işi W = μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d:2} J.", "Step 1: energy stored in the spring E = ½·k·x² = ½ · {k} · {=x/100:2}² = {=0.5*k*x*x/10000:2} J. Friction work on the rough stretch W = μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d:2} J.", "Schritt 1: In der Feder gespeicherte Energie E = ½·k·x² = ½ · {k} · {=x/100:2}² = {=0.5*k*x*x/10000:2} J. Reibungsarbeit auf der rauen Strecke W = μ·m·g·d = {mu} · {m} · 10 · {d} = {=mu*m*10*d:2} J."),
            w("2. adım: Rampanın en yüksek noktasında kalan enerji potansiyel enerjidir: m·g·h = E − W → h = ({=0.5*k*x*x/10000:2} − {=mu*m*10*d:2}) / ({m} · 10) = {=(0.5*k*x*x/10000-mu*m*10*d)/(m*10):2} m.", "Step 2: at the highest point on the ramp the remaining energy is potential energy: m·g·h = E − W → h = ({=0.5*k*x*x/10000:2} − {=mu*m*10*d:2}) / ({m} · 10) = {=(0.5*k*x*x/10000-mu*m*10*d)/(m*10):2} m.", "Schritt 2: Im höchsten Punkt der Rampe ist die verbleibende Energie Lageenergie: m·g·h = E − W → h = ({=0.5*k*x*x/10000:2} − {=mu*m*10*d:2}) / ({m} · 10) = {=(0.5*k*x*x/10000-mu*m*10*d)/(m*10):2} m."),
          ]),
        },
        { // k2 pürüzlü bölge sonundaki sürat (rampa yok)
          vars: V,
          where: ["Ep - Wf > 0.1", "sqrt(2 * (Ep - Wf) / m) <= 10", "abs(sqrt(2 * (Ep - Wf) / m) * 2 - round(sqrt(2 * (Ep - Wf) / m) * 2)) < 0.000001"],
          answer: "sqrt(2 * (Ep - Wf) / m)", decimals: 1, unit: "m/s",
          distractors: ["sqrt(2 * Ep / m)", "sqrt((Ep - Wf) / m)", "sqrt(2 * (Ep + Wf) / m)", "2 * (Ep - Wf) / m"],
          figure: (v, f) => yayPur(f, "puck", { x: v.x, purus: [130, 250], pEt: "μ = " + f.n(v.mu) + ", d = " + f.n(v.d) + " m", ek: [190, 40, "k = " + f.n(v.k) + " N/m, m = " + f.n(v.m) + " kg"] }),
          text: X((w) => w("Buz pistinde yay sabiti {k} N/m olan bir yay, {m} kg kütleli bir diski {x} cm sıkıştırılmış hâlde tutuyor. Disk bırakılınca yayın doğal boyundan sonra, kinetik sürtünme katsayısı {mu} olan {d} m uzunluğundaki kumlu bir şeride giriyor (yayın bulunduğu bölge sürtünmesizdir). Diskin şeridi terk ederkenki sürati kaç m/s olur? (g = 10 m/s²)",
            "On an ice rink, a spring with spring constant {k} N/m holds a puck of mass {m} kg compressed by {x} cm. When the puck is released, after the spring's natural length it enters a sandy strip {d} m long with a coefficient of kinetic friction of {mu} (the part where the spring is has no friction). What is the speed of the puck as it leaves the strip, in m/s? (g = 10 m/s²)",
            "Auf einer Eisbahn hält eine Feder mit der Federkonstante {k} N/m einen Puck der Masse {m} kg um {x} cm zusammengedrückt. Nach dem Loslassen gelangt der Puck hinter der natürlichen Federlänge auf einen {d} m langen Sandstreifen mit der Gleitreibungszahl {mu} (im Bereich der Feder gibt es keine Reibung). Wie groß ist die Geschwindigkeit des Pucks beim Verlassen des Streifens in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Yayın enerjisi E = ½·k·x² = {=0.5*k*x*x/10000:2} J; şeritte sürtünme işi W = μ·m·g·d = {=mu*m*10*d:2} J.", "Step 1: spring energy E = ½·k·x² = {=0.5*k*x*x/10000:2} J; friction work on the strip W = μ·m·g·d = {=mu*m*10*d:2} J.", "Schritt 1: Federenergie E = ½·k·x² = {=0.5*k*x*x/10000:2} J; Reibungsarbeit im Streifen W = μ·m·g·d = {=mu*m*10*d:2} J."),
            w("2. adım: ½·m·v² = E − W → v = √(2·({=0.5*k*x*x/10000:2} − {=mu*m*10*d:2}) / {m}) = {=sqrt(2*(0.5*k*x*x/10000-mu*m*10*d)/m):1} m/s.", "Step 2: ½·m·v² = E − W → v = √(2·({=0.5*k*x*x/10000:2} − {=mu*m*10*d:2}) / {m}) = {=sqrt(2*(0.5*k*x*x/10000-mu*m*10*d)/m):1} m/s.", "Schritt 2: ½·m·v² = E − W → v = √(2·({=0.5*k*x*x/10000:2} − {=mu*m*10*d:2}) / {m}) = {=sqrt(2*(0.5*k*x*x/10000-mu*m*10*d)/m):1} m/s."),
          ]),
        },
        { // k3 sonsuz pürüzlü zemin: durma mesafesi
          vars: { m: { values: [0.5, 1, 2] }, k: { values: [200, 400, 800] }, x: { values: [10, 20, 30] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, Ep: "0.5 * k * x * x / 10000", s: "Ep / (mu * m * 10)" },
          where: ["s <= 12", "s >= 0.5", "abs(s * 10 - round(s * 10)) < 0.000001"],
          answer: "Ep / (mu * m * 10)", decimals: 1, unit: "m",
          distractors: ["Ep / (m * 10)", "Ep / mu", "2 * Ep / (mu * m * 10)", "Ep / (mu * m)"],
          figure: (v, f) => yayPur(f, "crate", { x: v.x, purus: [110, 320], pEt: "μ = " + f.n(v.mu), ek: [190, 40, "k = " + f.n(v.k) + " N/m, m = " + f.n(v.m) + " kg"] }),
          text: X((w) => w("Yay sabiti {k} N/m olan yay, {m} kg kütleli bir sandığı {x} cm sıkıştırılmış hâlde tutuyor. Sandık bırakılınca yayın doğal boyundan itibaren kinetik sürtünme katsayısı {mu} olan pürüzlü zeminde ilerleyip duruyor (yayın bulunduğu bölge sürtünmesizdir). Sandık pürüzlü zeminde kaç m yol alır? (g = 10 m/s²)",
            "A spring with spring constant {k} N/m holds a crate of mass {m} kg compressed by {x} cm. When the crate is released it moves from the spring's natural length onto a rough floor with a coefficient of kinetic friction of {mu} and comes to rest (the part where the spring is has no friction). How far does the crate travel on the rough floor, in m? (g = 10 m/s²)",
            "Eine Feder mit der Federkonstante {k} N/m hält eine Kiste der Masse {m} kg um {x} cm zusammengedrückt. Nach dem Loslassen gleitet die Kiste ab der natürlichen Federlänge über einen rauen Boden mit der Gleitreibungszahl {mu} und bleibt stehen (im Bereich der Feder gibt es keine Reibung). Wie weit rutscht die Kiste auf dem rauen Boden in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Yayın depoladığı enerji E = ½·k·x² = ½ · {k} · {=x/100:2}² = {=0.5*k*x*x/10000:2} J; sandık yayı bu enerjiyle terk eder.", "Step 1: energy stored in the spring E = ½·k·x² = ½ · {k} · {=x/100:2}² = {=0.5*k*x*x/10000:2} J; the crate leaves the spring with this energy.", "Schritt 1: In der Feder gespeicherte Energie E = ½·k·x² = ½ · {k} · {=x/100:2}² = {=0.5*k*x*x/10000:2} J; die Kiste verlässt die Feder mit dieser Energie."),
            w("2. adım: Sürtünme işi enerjiyi tüketir: μ·m·g·s = E → s = {=0.5*k*x*x/10000:2} / ({mu} · {m} · 10) = {=0.5*k*x*x/10000/(mu*m*10):1} m.", "Step 2: friction work uses up the energy: μ·m·g·s = E → s = {=0.5*k*x*x/10000:2} / ({mu} · {m} · 10) = {=0.5*k*x*x/10000/(mu*m*10):1} m.", "Schritt 2: Die Reibungsarbeit zehrt die Energie auf: μ·m·g·s = E → s = {=0.5*k*x*x/10000:2} / ({mu} · {m} · 10) = {=0.5*k*x*x/10000/(mu*m*10):1} m."),
          ]),
        },
        { // k4 ters: rampada h'ye çıkması için gereken sıkışma
          vars: { m: { values: [0.5, 1, 2] }, k: { values: [200, 400, 800] }, h: { values: [0.2, 0.25, 0.4, 0.5] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, d: { values: [0.5, 1, 1.5, 2] },
            xc: "100 * sqrt(2 * m * 10 * (h + mu * d) / k)" },
          where: ["abs(xc - round(xc)) < 0.000001", "xc >= 5", "xc <= 40"],
          answer: "100 * sqrt(2 * m * 10 * (h + mu * d) / k)", decimals: 0, unit: "cm",
          distractors: ["100 * sqrt(2 * m * 10 * h / k)", "100 * sqrt(m * 10 * (h + mu * d) / k)", "100 * sqrt(2 * m * 10 * (h - mu * d) / k)", "100 * m * 10 * (h + mu * d) / k"],
          figure: (v, f) => yayPur(f, "wood", { xEt: "x = ?", purus: [110, 210], pEt: "μ = " + f.n(v.mu) + ", d = " + f.n(v.d) + " m", rampa: ram("h = " + f.n(v.h) + " m"), ek: [190, 40, "k = " + f.n(v.k) + " N/m, m = " + f.n(v.m) + " kg"] }),
          text: X((w) => w("Yay sabiti {k} N/m olan yay, {m} kg kütleli bir bloğu fırlatıyor. Yay doğal boyuna geldikten sonra blok, kinetik sürtünme katsayısı {mu} olan {d} m uzunluğundaki pürüzlü yoldan geçip sürtünmesiz rampada en çok {h} m yüksekliğe çıkıyor. Yay kaç cm sıkıştırılmıştı? (g = 10 m/s²)",
            "A spring with spring constant {k} N/m launches a block of mass {m} kg. After the spring reaches its natural length the block crosses a rough stretch {d} m long with a coefficient of kinetic friction of {mu} and rises to a maximum height of {h} m on a frictionless ramp. By how many cm was the spring compressed? (g = 10 m/s²)",
            "Eine Feder mit der Federkonstante {k} N/m schleudert einen Klotz der Masse {m} kg ab. Nachdem die Feder ihre natürliche Länge erreicht hat, überquert der Klotz eine {d} m lange raue Strecke mit der Gleitreibungszahl {mu} und steigt an einer reibungsfreien Rampe höchstens {h} m hoch. Um wie viele cm war die Feder zusammengedrückt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Rampadaki en yüksek noktada enerji m·g·h; buna pürüzlü yolda kaybedilen μ·m·g·d eklenir: E = m·g·(h + μ·d) = {m} · 10 · ({h} + {=mu*d:2}) = {=m*10*(h+mu*d):2} J.", "Step 1: at the highest point on the ramp the energy is m·g·h; add the μ·m·g·d lost on the rough stretch: E = m·g·(h + μ·d) = {m} · 10 · ({h} + {=mu*d:2}) = {=m*10*(h+mu*d):2} J.", "Schritt 1: Im höchsten Punkt der Rampe beträgt die Energie m·g·h; dazu kommt die auf der rauen Strecke verlorene Energie μ·m·g·d: E = m·g·(h + μ·d) = {m} · 10 · ({h} + {=mu*d:2}) = {=m*10*(h+mu*d):2} J."),
            w("2. adım: Bu enerji yaydan gelir: ½·k·x² = E → x = √(2·E/k) = √(2 · {=m*10*(h+mu*d):2} / {k}) = {=sqrt(2*m*10*(h+mu*d)/k):2} m = {=100*sqrt(2*m*10*(h+mu*d)/k):0} cm.", "Step 2: this energy comes from the spring: ½·k·x² = E → x = √(2·E/k) = √(2 · {=m*10*(h+mu*d):2} / {k}) = {=sqrt(2*m*10*(h+mu*d)/k):2} m = {=100*sqrt(2*m*10*(h+mu*d)/k):0} cm.", "Schritt 2: Diese Energie stammt aus der Feder: ½·k·x² = E → x = √(2·E/k) = √(2 · {=m*10*(h+mu*d):2} / {k}) = {=sqrt(2*m*10*(h+mu*d)/k):2} m = {=100*sqrt(2*m*10*(h+mu*d)/k):0} cm."),
          ]),
        },
        { // k5 rampadan geri dönüş: pürüzlü yola ikinci giriş, durma yolu (üç adım)
          vars: V,
          where: ["Ep - Wf > 0.1", "Ep - Wf <= Wf", "abs((Ep - Wf) / (mu * m * 10) * 100 - round((Ep - Wf) / (mu * m * 10) * 100)) < 0.000001"],
          answer: "(Ep - Wf) / (mu * m * 10)", decimals: 2, unit: "m",
          distractors: ["Ep / (mu * m * 10)", "(Ep - Wf) / (m * 10)", "(Ep + Wf) / (mu * m * 10)", "d - (Ep - Wf) / (mu * m * 10)"],
          figure: (v, f) => yayPur(f, "rubber", { x: v.x, purus: [110, 210], pEt: "μ = " + f.n(v.mu) + ", d = " + f.n(v.d) + " m", rampa: ram("h"), ek: [190, 40, "k = " + f.n(v.k) + " N/m, m = " + f.n(v.m) + " kg"] }),
          text: X((w) => w("Yay sabiti {k} N/m olan yay, {m} kg kütleli bir lastik bloğu {x} cm sıkıştırılmış hâlde tutuyor. Yay doğal boyuna geldikten sonra blok, kinetik sürtünme katsayısı {mu} olan {d} m uzunluğundaki pürüzlü yoldan geçip sürtünmesiz bir rampaya çıkıyor, rampada durup geri dönüyor ve pürüzlü yola ikinci kez giriyor. Blok bu ikinci geçişte, yola girdiği noktadan başlayarak kaç m ilerleyip durur? (Bloğun yola girdiği noktadan {d} m'den kısa bir mesafede durduğu bilinmektedir; g = 10 m/s²)",
            "A spring with spring constant {k} N/m holds a rubber block of mass {m} kg compressed by {x} cm. After the spring reaches its natural length the block crosses a rough stretch {d} m long with a coefficient of kinetic friction of {mu}, goes up a frictionless ramp, stops there, comes back and enters the rough stretch a second time. How far does the block travel on this second pass, measured from the point where it enters the stretch, before it stops? (It is known to stop within less than {d} m of the point where it enters; g = 10 m/s²)",
            "Eine Feder mit der Federkonstante {k} N/m hält einen Gummiklotz der Masse {m} kg um {x} cm zusammengedrückt. Nachdem die Feder ihre natürliche Länge erreicht hat, überquert der Klotz eine {d} m lange raue Strecke mit der Gleitreibungszahl {mu}, fährt eine reibungsfreie Rampe hinauf, hält dort an, kehrt um und gelangt zum zweiten Mal auf die raue Strecke. Wie weit rutscht der Klotz bei diesem zweiten Durchgang, vom Eintrittspunkt aus gemessen, bis er anhält? (Es ist bekannt, dass er weniger als {d} m hinter dem Eintrittspunkt anhält; g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım: Yayın enerjisi E = ½·k·x² = {=0.5*k*x*x/10000:2} J; ilk geçişte sürtünme W = μ·m·g·d = {=mu*m*10*d:2} J; rampaya giren enerji E − W = {=0.5*k*x*x/10000-mu*m*10*d:2} J.", "Step 1: spring energy E = ½·k·x² = {=0.5*k*x*x/10000:2} J; friction on the first pass W = μ·m·g·d = {=mu*m*10*d:2} J; energy entering the ramp E − W = {=0.5*k*x*x/10000-mu*m*10*d:2} J.", "Schritt 1: Federenergie E = ½·k·x² = {=0.5*k*x*x/10000:2} J; Reibung beim ersten Durchgang W = μ·m·g·d = {=mu*m*10*d:2} J; in die Rampe eintretende Energie E − W = {=0.5*k*x*x/10000-mu*m*10*d:2} J."),
            w("2. adım: Rampa sürtünmesiz olduğundan blok geri dönerken pürüzlü yola aynı enerjiyle ({=0.5*k*x*x/10000-mu*m*10*d:2} J) girer.", "Step 2: the ramp is frictionless, so on the way back the block enters the rough stretch with the same energy ({=0.5*k*x*x/10000-mu*m*10*d:2} J).", "Schritt 2: Da die Rampe reibungsfrei ist, erreicht der Klotz beim Zurückkommen die raue Strecke mit derselben Energie ({=0.5*k*x*x/10000-mu*m*10*d:2} J)."),
            w("3. adım: Sürtünme işi bu enerjiyi tüketir: μ·m·g·s = E − W → s = {=0.5*k*x*x/10000-mu*m*10*d:2} / ({mu} · {m} · 10) = {=(0.5*k*x*x/10000-mu*m*10*d)/(mu*m*10):2} m.", "Step 3: friction work uses up this energy: μ·m·g·s = E − W → s = {=0.5*k*x*x/10000-mu*m*10*d:2} / ({mu} · {m} · 10) = {=(0.5*k*x*x/10000-mu*m*10*d)/(mu*m*10):2} m.", "Schritt 3: Die Reibungsarbeit zehrt diese Energie auf: μ·m·g·s = E − W → s = {=0.5*k*x*x/10000-mu*m*10*d:2} / ({mu} · {m} · 10) = {=(0.5*k*x*x/10000-mu*m*10*d)/(mu*m*10):2} m."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "enerji-egik" (11 | enerji, kolay): eğik düzlemde yükselme/alçalma ve potansiyel enerji değişimi ----------
  {
    // eğik düzlem sahnesi: aci (°), blok etiketi, kenar etiketi (L / taban), yön (1 çıkış, -1 iniş: blok tepede), ek yazılar
    const egik = (f, aci, tur, o) => {
      const s = f.svg(340, 180), yb = 150, a = (aci * Math.PI) / 180, Lp = Math.round(110 / Math.tan(a)), x0 = 40;
      const d = { x: x0, yb, L: Lp, aci, aciEt: aci + "°", zemin: true };
      s.add(f.egikDuzlem(d));
      // nesne yüzeye oturur ve eğimle döner
      const sn = o.s != null ? o.s : 0.35, [px, py] = f.egikNokta(d, sn), W = 36, H = 26;
      s.add(`<g transform="rotate(${-aci} ${px.toFixed(1)} ${py.toFixed(1)})">${f.nesne(tur, px - W / 2, py - H, W, H, "")}</g>`);
      const nx = -Math.sin(a), ny = -Math.cos(a), ux = Math.cos(a), uy = -Math.sin(a), up = o.ok > 0 ? 1 : -1;
      const ax = px + nx * 36 - up * ux * 16, ay = py + ny * 36 - up * uy * 16;
      s.add(f.arrow(ax, ay, ax + up * ux * 34, ay + up * uy * 34, "acc", 7));
      (Array.isArray(o.yan) ? o.yan : o.yan ? [o.yan] : []).forEach((t, i, A) => s.add(f.text(x0 + 0.68 * Lp, yb - 14 - 16 * (A.length - 1 - i), t, { cls: "mut", halo: true })));
      if (o.taban) s.add(f.dimH(x0, x0 + Lp, yb + 24, o.taban, false, true));
      return s;
    };
    // önce düz yol, sonra eğik düzlem: aci (°), x (düz yol m), L (rampa m), m (kg)
    const duzRampa = (f, aci, o) => {
      const s = f.svg(340, 180), yb = 150, x0 = 24, xf = x0 + 9 * o.x, a = (aci * Math.PI) / 180, Lp = Math.round(105 / Math.tan(a));
      const d = { x: xf, yb, L: Lp, aci, aciEt: aci + "°", zemin: true };
      s.add(f.zemin("plain", x0 - 10, xf, yb), f.egikDuzlem(d), f.nesne("parcel", x0 + 6, yb - 26, 36, 26, ""), f.arrow(x0 + 4, yb - 40, x0 + 40, yb - 40, "acc", 7),
        f.dimH(x0, xf, yb + 24, "x = " + f.n(o.x) + " m", false, true), f.text(xf + 0.64 * Lp, yb - 32, "m = " + f.n(o.m) + " kg", { cls: "mut", halo: true }), f.text(xf + 0.64 * Lp, yb - 16, "L = " + f.n(o.L) + " m", { cls: "mut", halo: true }));
      return s;
    };
    // iki ardışık rampa (otopark): L1 (30°), araya düz geçiş, L2 (37°); yükseklikler ölçekli (5 px / m yol)
    const ikiRampa = (f, o) => {
      const s = f.svg(340, 190), yb = 166, k = 5, x0 = 76, a1 = Math.PI / 6, a2 = (37 * Math.PI) / 180;
      const h1 = o.L1 * Math.sin(a1) * k, h2 = o.L2 * Math.sin(a2) * k, x1 = x0 + o.L1 * Math.cos(a1) * k, x2 = x1 + 40, x3 = x2 + o.L2 * Math.cos(a2) * k, y1 = yb - h1, y2 = yb - h1 - h2;
      const arc = (cx, cy, ang, et) => f.path(`M ${cx + 22} ${cy} A 22 22 0 0 0 ${(cx + 22 * Math.cos(ang)).toFixed(1)} ${(cy - 22 * Math.sin(ang)).toFixed(1)}`, "thin") + f.text(cx + 30 + 6 * Math.cos(ang), cy - 6, et, { cls: "mut", a: "start", halo: true });
      s.add(f.zemin("plain", 10, x3 + 12, yb), f.poly([[x0, yb], [x1, y1], [x2, y1], [x3, y2], [x3, yb]], "obj"), f.car(14, yb - 1, 46), f.text(37, yb + 14, "m = " + f.n(o.m) + " kg", { cls: "mut", halo: true }),
        f.dashed(x2, y1, x2 + 34, y1), arc(x0, yb, a1, "30°"), arc(x2, y1, a2, "37°"),
        f.text((x0 + x1) / 2 - 6, (yb + y1) / 2 - 10, "L₁ = " + f.n(o.L1) + " m", { a: "end", cls: "mut", halo: true }),
        f.text((x2 + x3) / 2 - 6, (y1 + y2) / 2 - 10, "L₂ = " + f.n(o.L2) + " m", { a: "end", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-enerji-egik-yukselme-is", subject: "fizik", topic: "enerji", grade: 11, level: 1,
      aile: "enerji-egik",
      unit: "J", decimals: 0,
      scenarios: [
        { // k1 sandık, 30°, yol boyunca L
          vars: { m: { values: [20, 30, 40, 50] }, L: { values: [2, 3, 4, 5] } },
          answer: "m * 10 * L * 0.5", decimals: 0, unit: "J",
          distractors: ["m * 10 * L", "m * L * 0.5", "m * 10 * L * 0.87", "m * 10 * L * 2"],
          figure: (v, f) => egik(f, 30, "crate", { yan: ["m = " + f.n(v.m) + " kg", "L = " + f.n(v.L) + " m"], ok: 1 }),
          text: X((w) => w("Bir depo işçisi, {m} kg kütleli bir sandığı yatayla 30° açı yapan sürtünmesiz bir eğik düzlem boyunca {L} m yukarı, sabit süratle çekiyor. Sandığın yer çekimi potansiyel enerjisi kaç J artar? (g = 10 m/s², sin 30° = 0,5)",
            "A warehouse worker pulls a crate of mass {m} kg {L} m up a frictionless incline at 30° to the horizontal at constant speed. By how many joules does the gravitational potential energy of the crate increase? (g = 10 m/s², sin 30° = 0.5)",
            "Ein Lagerarbeiter zieht eine Kiste der Masse {m} kg mit konstanter Geschwindigkeit {L} m an einer reibungsfreien schiefen Ebene mit 30° zur Waagerechten hinauf. Um wie viel Joule nimmt die Lageenergie der Kiste zu? (g = 10 m/s², sin 30° = 0,5)")),
          steps: X((w) => [
            w("Yükselme: yolun düşey bileşeni h = L·sin 30° = {L} · 0,5 = {=L*0.5:1} m.", "Rise: the vertical component of the path is h = L·sin 30° = {L} · 0.5 = {=L*0.5:1} m.", "Anstieg: Die senkrechte Komponente des Wegs ist h = L·sin 30° = {L} · 0,5 = {=L*0.5:1} m."),
            w("ΔE<sub>p</sub> = m·g·h = {m} · 10 · {=L*0.5:1} = {=m*10*L*0.5:0} J.", "ΔE<sub>p</sub> = m·g·h = {m} · 10 · {=L*0.5:1} = {=m*10*L*0.5:0} J.", "ΔE<sub>p</sub> = m·g·h = {m} · 10 · {=L*0.5:1} = {=m*10*L*0.5:0} J."),
          ]),
        },
        { // k2 37° rampa; çekme kuvveti F ve yol L verilir (kütle verilmez): ΔEp = F·L (sabit hız, sürtünmesiz)
          vars: { F: { values: [60, 120, 150, 300] }, L: { values: [5, 10, 15, 20] } },
          answer: "F * L", decimals: 0, unit: "J",
          distractors: ["F * L * 0.6", "F * L * 0.8", "F * L / 0.6", "F * L * 10"],
          figure: (v, f) => egik(f, 37, "wagon", { yan: ["F = " + f.n(v.F) + " N", "L = " + f.n(v.L) + " m"], ok: 1 }),
          text: X((w) => w("Bir kamyonun kasasına yük çıkarmak için kullanılan sürtünmesiz rampa, yatayla 37° açı yapmaktadır. Bir işçi yükü rampa boyunca doğrultusu rampaya paralel, büyüklüğü {F} N olan sabit bir kuvvetle, sabit süratle {L} m yukarı çekiyor. Yükün yer çekimi potansiyel enerjisi kaç J artar? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)",
            "A frictionless ramp used to load a truck makes an angle of 37° with the horizontal. A worker pulls a load {L} m up along the ramp at constant speed with a constant force of {F} N parallel to the ramp. By how many joules does the gravitational potential energy of the load increase? (g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8)",
            "Eine reibungsfreie Rampe zum Beladen eines Lkw schließt mit der Waagerechten einen Winkel von 37° ein. Ein Arbeiter zieht eine Last mit einer konstanten Kraft von {F} N parallel zur Rampe mit konstanter Geschwindigkeit {L} m die Rampe hinauf. Um wie viel Joule nimmt die Lageenergie der Last zu? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)")),
          steps: X((w) => [
            w("Hız sabit ve sürtünme yok: çekme kuvveti yükün ağırlığının rampa bileşenine eşittir; işçinin yaptığı iş tamamen potansiyel enerjiye gider (kütle ve açı gerekmez).", "Speed is constant and there is no friction: the pulling force equals the component of the weight along the ramp; all the work done by the worker goes into potential energy (mass and angle are not needed).", "Die Geschwindigkeit ist konstant und es gibt keine Reibung: Die Zugkraft ist gleich der Hangabtriebskomponente der Gewichtskraft; die gesamte Arbeit des Arbeiters wird zu Lageenergie (Masse und Winkel werden nicht gebraucht)."),
            w("ΔE<sub>p</sub> = W = F·L = {F} · {L} = {=F*L:0} J.", "ΔE<sub>p</sub> = W = F·L = {F} · {L} = {=F*L:0} J.", "ΔE<sub>p</sub> = W = F·L = {F} · {L} = {=F*L:0} J."),
          ]),
        },
        { // k3 önce düz yol, sonra rampa: yalnız rampadaki yükselme enerjiyi değiştirir
          vars: { m: { values: [10, 20, 30, 40] }, x: { values: [4, 6, 8] }, L: { values: [5, 10, 15, 20] } },
          answer: "m * 10 * L * 0.6", decimals: 0, unit: "J",
          distractors: ["m * 10 * (x + L) * 0.6", "m * 10 * (x + L)", "m * 10 * L", "m * 10 * L * 0.8"],
          figure: (v, f) => duzRampa(f, 37, { m: v.m, x: v.x, L: v.L }),
          text: X((w) => w("{m} kg kütleli bir kutu, sürtünmesiz bir yolda önce yatay zeminde {x} m, sonra yatayla 37° açı yapan bir rampada rampa boyunca {L} m olmak üzere sabit süratle çekiliyor. Kutunun yer çekimi potansiyel enerjisi toplam kaç J artar? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)",
            "A box of mass {m} kg is pulled at constant speed along a frictionless path: first {x} m on level ground, then {L} m along a ramp that makes an angle of 37° with the horizontal. By how many joules does the gravitational potential energy of the box increase in total? (g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8)",
            "Eine Kiste der Masse {m} kg wird mit konstanter Geschwindigkeit auf einem reibungsfreien Weg gezogen: zuerst {x} m auf ebenem Boden, dann {L} m entlang einer Rampe, die den Winkel 37° mit der Waagerechten bildet. Um wie viel Joule nimmt die Lageenergie der Kiste insgesamt zu? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8)")),
          steps: X((w) => [
            w("Yatay yolda yükseklik değişmez, potansiyel enerji artmaz. Yalnız rampada yükselme olur: h = L·sin 37° = {L} · 0,6 = {=L*0.6:1} m.", "On level ground the height does not change, so the potential energy does not increase. The rise happens only on the ramp: h = L·sin 37° = {L} · 0.6 = {=L*0.6:1} m.", "Auf ebenem Boden ändert sich die Höhe nicht, die Lageenergie nimmt dort nicht zu. Nur auf der Rampe steigt die Kiste: h = L·sin 37° = {L} · 0,6 = {=L*0.6:1} m."),
            w("ΔE<sub>p</sub> = m·g·h = {m} · 10 · {=L*0.6:1} = {=m*10*L*0.6:0} J.", "ΔE<sub>p</sub> = m·g·h = {m} · 10 · {=L*0.6:1} = {=m*10*L*0.6:0} J.", "ΔE<sub>p</sub> = m·g·h = {m} · 10 · {=L*0.6:1} = {=m*10*L*0.6:0} J."),
          ]),
        },
        { // k4 iniş: potansiyel enerji azalması
          vars: { m: { values: [30, 40, 50] }, L: { values: [6, 8, 10, 12] } },
          answer: "m * 10 * L * 0.5", decimals: 0, unit: "J",
          distractors: ["m * 10 * L", "m * L * 0.5", "m * 10 * L * 0.87", "m * 10 * L * 0.25"],
          figure: (v, f) => egik(f, 30, "sled", { s: 0.78, yan: ["m = " + f.n(v.m) + " kg", "L = " + f.n(v.L) + " m"], ok: -1 }),
          text: X((w) => w("Kütlesi {m} kg olan bir çocuk, yatayla 30° açı yapan kar yamacında kızağıyla yamaç boyunca {L} m aşağı kayıyor. Bu sırada çocuğun yer çekimi potansiyel enerjisi kaç J azalır? (g = 10 m/s², sin 30° = 0,5)",
            "A child of mass {m} kg slides {L} m down a snowy slope at 30° to the horizontal on a sled. By how many joules does the child's gravitational potential energy decrease? (g = 10 m/s², sin 30° = 0.5)",
            "Ein Kind der Masse {m} kg rutscht mit dem Schlitten {L} m an einem verschneiten Hang mit 30° zur Waagerechten hinab. Um wie viel Joule nimmt die Lageenergie des Kindes ab? (g = 10 m/s², sin 30° = 0,5)")),
          steps: X((w) => [
            w("Alçalma: h = L·sin 30° = {L} · 0,5 = {=L*0.5:1} m.", "Drop: h = L·sin 30° = {L} · 0.5 = {=L*0.5:1} m.", "Abstieg: h = L·sin 30° = {L} · 0,5 = {=L*0.5:1} m."),
            w("|ΔE<sub>p</sub>| = m·g·h = {m} · 10 · {=L*0.5:1} = {=m*10*L*0.5:0} J.", "|ΔE<sub>p</sub>| = m·g·h = {m} · 10 · {=L*0.5:1} = {=m*10*L*0.5:0} J.", "|ΔE<sub>p</sub>| = m·g·h = {m} · 10 · {=L*0.5:1} = {=m*10*L*0.5:0} J."),
          ]),
        },
        { // k5 otopark: 30° ve 37° iki ardışık rampa, yükselmeler toplanır
          vars: { m: { values: [800, 1000, 1200, 1500] }, L1: { values: [10, 20] }, L2: { values: [10, 15, 20] } },
          where: ["m * 10 * (L1 * 0.5 + L2 * 0.6) / 1000 == round(m * 10 * (L1 * 0.5 + L2 * 0.6) / 1000)"],
          answer: "m * 10 * (L1 * 0.5 + L2 * 0.6) / 1000", decimals: 0, unit: "kJ",
          distractors: ["m * 10 * (L1 + L2) / 1000", "m * 10 * L2 * 0.6 / 1000", "m * 10 * L1 * 0.5 / 1000", "m * 10 * (L1 * 0.5 + L2 * 0.8) / 1000", "m * 10 * (L1 * 0.87 + L2 * 0.6) / 1000"],
          figure: (v, f) => ikiRampa(f, { m: v.m, L1: v.L1, L2: v.L2 }),
          text: X((w) => w("Toplam kütlesi {m} kg olan bir otomobil, çok katlı bir otoparkta önce yatayla 30° açı yapan {L1} m uzunluğundaki rampadan çıkıyor; kısa bir düz geçişten sonra yatayla 37° açı yapan {L2} m uzunluğundaki ikinci rampadan çıkıyor. Otomobilin yer çekimi potansiyel enerjisi toplam kaç kJ artar? (g = 10 m/s², sin 30° = 0,5, sin 37° = 0,6)",
            "A car of total mass {m} kg in a multi-storey car park first drives up a {L1} m long ramp at 30° to the horizontal; after a short level stretch it drives up a second {L2} m long ramp at 37° to the horizontal. By how many kJ does the car's gravitational potential energy increase in total? (g = 10 m/s², sin 30° = 0.5, sin 37° = 0.6)",
            "Ein Auto mit einer Gesamtmasse von {m} kg fährt in einem Parkhaus zuerst eine {L1} m lange Rampe mit 30° zur Waagerechten hinauf; nach einem kurzen ebenen Stück fährt es eine zweite, {L2} m lange Rampe mit 37° zur Waagerechten hinauf. Um wie viel kJ nimmt die Lageenergie des Autos insgesamt zu? (g = 10 m/s², sin 30° = 0,5, sin 37° = 0,6)")),
          steps: X((w) => [
            w("Her rampadaki yükselme ayrı bulunur: h₁ = L₁·sin 30° = {L1} · 0,5 = {=L1*0.5:1} m; h₂ = L₂·sin 37° = {L2} · 0,6 = {=L2*0.6:1} m. Düz geçişte yükselme yoktur.", "The rise on each ramp is found separately: h₁ = L₁·sin 30° = {L1} · 0.5 = {=L1*0.5:1} m; h₂ = L₂·sin 37° = {L2} · 0.6 = {=L2*0.6:1} m. There is no rise on the level stretch.", "Der Anstieg auf jeder Rampe wird getrennt bestimmt: h₁ = L₁·sin 30° = {L1} · 0,5 = {=L1*0.5:1} m; h₂ = L₂·sin 37° = {L2} · 0,6 = {=L2*0.6:1} m. Auf dem ebenen Stück gibt es keinen Anstieg."),
            w("ΔE<sub>p</sub> = m·g·(h₁ + h₂) = {m} · 10 · {=L1*0.5+L2*0.6:1} = {=m*10*(L1*0.5+L2*0.6):0} J = {=m*10*(L1*0.5+L2*0.6)/1000:0} kJ.", "ΔE<sub>p</sub> = m·g·(h₁ + h₂) = {m} · 10 · {=L1*0.5+L2*0.6:1} = {=m*10*(L1*0.5+L2*0.6):0} J = {=m*10*(L1*0.5+L2*0.6)/1000:0} kJ.", "ΔE<sub>p</sub> = m·g·(h₁ + h₂) = {m} · 10 · {=L1*0.5+L2*0.6:1} = {=m*10*(L1*0.5+L2*0.6):0} J = {=m*10*(L1*0.5+L2*0.6)/1000:0} kJ."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "dalga-atma" (12 | dalga, kolay): ip/yay üzerinde atma, uçtan yansıma, gidiş–dönüş süresi ----------
  {
    // ip sahnesi: L (toplam ip, m), xm (atmanın ucundan konumu, m — soldan), uc: "sabit" | "serbest", A (px), yon, ek etiketler
    const ipSahne = (f, o) => {
      const s = f.svg(340, 160), x1 = 20, x2 = 300, y = 70, px = (m) => x1 + (x2 - x1) * m / o.L;
      s.add(f.ipAtmasi({ x1, x2, y, uc: o.uc, denge: true, atmalar: [{ x: px(o.xm), A: o.A || 30, s: 14, yon: o.yon != null ? o.yon : 1, et: o.vEt }] }));
      if (o.dim) s.add(f.dimH(px(o.dim[0]), px(o.dim[1]), y + ((o.A || 30) < 0 ? 84 : 52), o.dim[2], false, true));
      if (o.Lt) s.add(f.dimH(x1, x2, y + 76, o.Lt, false, true));
      if (o.not) s.add(f.text(o.nx || (o.xm / o.L > 0.5 ? 55 : 265), o.ny || 18, o.not, { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz12-dalga-atma-gidis-donus", subject: "fizik", topic: "dalga", grade: 12, level: 1,
      aile: "dalga-atma",
      unit: "s", decimals: 1,
      scenarios: [
        { // k1 sabit uç (duvar): atma ortadan, aynı noktaya dönüş süresi
          vars: { d: { values: [3, 4, 6, 8, 10] }, v: { values: [2, 4, 5] }, L: { values: [12, 14, 16] } },
          answer: "2 * d / v", decimals: 1, unit: "s",
          distractors: ["d / v", "d * v", "2 * d * v", "4 * d / v"],
          figure: (v, f) => ipSahne(f, { L: v.L, xm: v.L - v.d, uc: "sabit", vEt: "v = " + f.n(v.v) + " m/s", dim: [v.L - v.d, v.L, "d = " + f.n(v.d) + " m"], not: FC(f, "sabit uç", "fixed end", "festes Ende") }),
          text: X((w) => w("Bir ucu duvara sabitlenmiş gergin halat üzerinde, şekildeki atma duvara doğru {v} m/s süratle ilerliyor; atmanın duvara uzaklığı {d} m'dir. Atma duvardan yansıyıp başlangıçtaki konumuna döndüğünde kaç s geçmiş olur? (Atmanın sürati ip boyunca değişmez.)",
            "On a taut rope fixed to a wall at one end, the pulse in the figure moves towards the wall at {v} m/s; its distance from the wall is {d} m. How many seconds have passed when the pulse has reflected from the wall and returned to its starting position? (The speed of the pulse does not change along the rope.)",
            "Auf einem straffen Seil, das an einem Ende an einer Wand befestigt ist, bewegt sich der abgebildete Puls mit {v} m/s auf die Wand zu; sein Abstand von der Wand beträgt {d} m. Wie viele Sekunden sind vergangen, wenn der Puls an der Wand reflektiert wurde und zu seiner Ausgangsposition zurückgekehrt ist? (Die Geschwindigkeit des Pulses ändert sich entlang des Seils nicht.)")),
          steps: X((w) => [
            w("Atma duvara {d} m gider, yansır ve {d} m geri gelir (yansımada sürat değişmez, yalnız yön tersine döner ve atma ters çevrilir): toplam yol 2d = {=2*d:0} m.", "The pulse travels {d} m to the wall, reflects and travels {d} m back (speed is unchanged on reflection; only the direction reverses and the pulse is inverted): total path 2d = {=2*d:0} m.", "Der Puls läuft {d} m zur Wand, wird reflektiert und läuft {d} m zurück (die Geschwindigkeit bleibt bei der Reflexion gleich; nur die Richtung kehrt sich um und der Puls wird umgekehrt): Gesamtweg 2d = {=2*d:0} m."),
            w("t = 2d / v = {=2*d:0} / {v} = {=2*d/v:1} s.", "t = 2d / v = {=2*d:0} / {v} = {=2*d/v:1} s.", "t = 2d / v = {=2*d:0} / {v} = {=2*d/v:1} s."),
          ]),
        },
        { // k2 serbest uç: yay (slinky)
          vars: { d: { values: [1.5, 2, 3, 4.5] }, v: { values: [1, 1.5, 2, 3] }, L: { values: [6, 8] } },
          where: "abs(2 * d / v * 10 - round(2 * d / v * 10)) < 0.000001",
          answer: "2 * d / v", decimals: 1, unit: "s",
          distractors: ["d / v", "d * v", "2 * d * v", "d / (2 * v)"],
          figure: (v, f) => ipSahne(f, { L: v.L, xm: v.L - v.d, uc: "serbest", A: -30, vEt: "v = " + f.n(v.v) + " m/s", dim: [v.L - v.d, v.L, "d = " + f.n(v.d) + " m"], not: FC(f, "serbest uç", "free end", "freies Ende") }),
          text: X((w) => w("Bir ucu ince bir çubuk üzerinde serbestçe kayabilen halkaya bağlı gergin bir yay üzerinde, şekildeki atma serbest uca doğru {v} m/s süratle ilerliyor; atmanın serbest uca uzaklığı {d} m'dir. Atma serbest uçtan yansıyıp başlangıçtaki konumuna döndüğünde kaç s geçmiş olur?",
            "On a taut spring whose end is tied to a ring that slides freely on a thin rod, the pulse in the figure moves towards the free end at {v} m/s; its distance from the free end is {d} m. How many seconds have passed when the pulse has reflected from the free end and returned to its starting position?",
            "Auf einer gespannten Feder, deren Ende an einem Ring befestigt ist, der frei auf einer dünnen Stange gleiten kann, bewegt sich der abgebildete Puls mit {v} m/s auf das freie Ende zu; sein Abstand vom freien Ende beträgt {d} m. Wie viele Sekunden sind vergangen, wenn der Puls am freien Ende reflektiert wurde und zu seiner Ausgangsposition zurückgekehrt ist?")),
          steps: X((w) => [
            w("Serbest uçta atma ters dönmeden yansır; sürat yine {v} m/s kalır. Gidiş–dönüş yolu 2d = {=2*d:1} m.", "At a free end the pulse reflects without inversion; the speed stays {v} m/s. Round-trip path 2d = {=2*d:1} m.", "Am freien Ende wird der Puls ohne Umkehrung reflektiert; die Geschwindigkeit bleibt {v} m/s. Hin- und Rückweg 2d = {=2*d:1} m."),
            w("t = 2d / v = {=2*d:1} / {v} = {=2*d/v:1} s.", "t = 2d / v = {=2*d:1} / {v} = {=2*d/v:1} s.", "t = 2d / v = {=2*d:1} / {v} = {=2*d/v:1} s."),
          ]),
        },
        { // k3 yansımadan sonra konum: ucun ne kadar uzağında
          vars: { d: { values: [2, 3, 4, 5] }, v: { values: [2, 4, 5] }, t: { values: [2, 3, 4, 5] }, L: { values: [12] }, x: "v * t - d" },
          where: ["x > 0", "x < L", "x * 10 == round(x * 10)"],
          answer: "v * t - d", decimals: 1, unit: "m",
          distractors: ["v * t + d", "v * t", "v * t / 2", "(v * t - d) / 2"],
          figure: (v, f) => ipSahne(f, { L: v.L, xm: v.L - v.d, uc: "sabit", vEt: "v = " + f.n(v.v) + " m/s", dim: [v.L - v.d, v.L, "d = " + f.n(v.d) + " m"], not: f.t({ tr: "t = 0 anı", en: "instant t = 0", de: "Zeitpunkt t = 0" }) }),
          text: X((w) => w("Bir ucu duvara sabitlenmiş gergin bir ip üzerindeki atma, t = 0 anında duvara {d} m uzaklıktadır ve duvara doğru {v} m/s süratle ilerlemektedir. Atma yansıdıktan sonra, t = {t} s anında duvardan kaç m uzaktadır? (Atma henüz ipin öteki ucuna ulaşmamıştır.)",
            "At t = 0 a pulse on a taut rope fixed to a wall at one end is {d} m from the wall and moves towards the wall at {v} m/s. After reflecting, how far from the wall is the pulse at t = {t} s, in m? (The pulse has not yet reached the other end of the rope.)",
            "Ein Puls auf einem straffen Seil, das an einem Ende an einer Wand befestigt ist, ist zur Zeit t = 0 {d} m von der Wand entfernt und bewegt sich mit {v} m/s auf die Wand zu. Wie weit ist der Puls nach der Reflexion zur Zeit t = {t} s von der Wand entfernt, in m? (Der Puls hat das andere Ende des Seils noch nicht erreicht.)")),
          steps: X((w) => [
            w("{t} s'de atmanın aldığı toplam yol: v·t = {v} · {t} = {=v*t:0} m. İlk {d} m'si duvara varmak için kullanılır.", "Total path travelled in {t} s: v·t = {v} · {t} = {=v*t:0} m. The first {d} m are used to reach the wall.", "Gesamtweg in {t} s: v·t = {v} · {t} = {=v*t:0} m. Die ersten {d} m werden gebraucht, um die Wand zu erreichen."),
            w("Kalan yol yansımadan sonra duvardan uzaklaşmak için kullanılır: x = v·t − d = {=v*t:0} − {d} = {=v*t-d:1} m.", "The remaining path is spent moving away from the wall after reflection: x = v·t − d = {=v*t:0} − {d} = {=v*t-d:1} m.", "Der restliche Weg führt nach der Reflexion von der Wand weg: x = v·t − d = {=v*t:0} − {d} = {=v*t-d:1} m."),
          ]),
        },
        { // k4 elle sallanan ucundan gönderilen atma, öteki uçta duvar: kaynağa dönüş
          vars: { L: { values: [6, 8, 10, 12] }, v: { values: [2, 4, 5, 6] } },
          where: "abs(2 * L / v * 10 - round(2 * L / v * 10)) < 0.000001",
          answer: "2 * L / v", decimals: 1, unit: "s",
          distractors: ["L / v", "L * v", "4 * L / v", "2 * L * v"],
          figure: (v, f) => ipSahne(f, { L: v.L, xm: 0.1 * v.L, uc: "sabit", vEt: "v = " + f.n(v.v) + " m/s", Lt: "L = " + f.n(v.L) + " m", not: FC(f, "el", "hand", "Hand"), nx: 26, ny: 104 }),
          text: X((w) => w("Bir çocuk, {L} m uzunluğundaki gergin bir ipin bir ucunu elle bir kez çırparak ipte bir atma oluşturuyor; atma {v} m/s süratle ilerliyor. İpin öteki ucu duvara sabitlenmiştir. Atma duvardan yansıyıp çocuğun eline geri döndüğünde, atmanın oluşmasından itibaren kaç s geçmiştir?",
            "A child makes a pulse by flicking one end of a taut rope {L} m long once; the pulse travels at {v} m/s. The other end of the rope is fixed to a wall. How many seconds after the pulse is created does it return to the child's hand after reflecting from the wall?",
            "Ein Kind erzeugt einen Puls auf einem {L} m langen straffen Seil, indem es ein Ende einmal mit der Hand ruckt; der Puls läuft mit {v} m/s. Das andere Ende des Seils ist an einer Wand befestigt. Wie viele Sekunden nach der Entstehung kehrt der Puls nach der Reflexion an der Wand zur Hand des Kindes zurück?")),
          steps: X((w) => [
            w("Atma ipin uzunluğu kadar gider ve aynı yolu geri döner: toplam yol 2L = {=2*L:0} m.", "The pulse travels the length of the rope and the same distance back: total path 2L = {=2*L:0} m.", "Der Puls läuft die Seillänge hin und denselben Weg zurück: Gesamtweg 2L = {=2*L:0} m."),
            w("t = 2L / v = {=2*L:0} / {v} = {=2*L/v:1} s.", "t = 2L / v = {=2*L:0} / {v} = {=2*L/v:1} s.", "t = 2L / v = {=2*L:0} / {v} = {=2*L/v:1} s."),
          ]),
        },
        { // k5 sürat cm/s: ince yay
          vars: { L: { values: [2, 3, 4, 6] }, vc: { values: [40, 50, 60, 80, 120] } },
          where: "abs(2 * L / (vc / 100) * 10 - round(2 * L / (vc / 100) * 10)) < 0.000001",
          answer: "2 * L / (vc / 100)", decimals: 1, unit: "s",
          distractors: ["2 * L / vc", "L / (vc / 100)", "2 * L * vc / 100", "4 * L / (vc / 100)"],
          figure: (v, f) => ipSahne(f, { L: v.L, xm: 0.1 * v.L, uc: "sabit", vEt: "v = " + f.n(v.vc) + " cm/s", Lt: "L = " + f.n(v.L) + " m", not: f.t({ tr: "yumuşak yay", en: "soft spring", de: "weiche Feder" }) }),
          text: X((w) => w("Boyu {L} m olan yumuşak bir yayın bir ucundan gönderilen bir atma, yay boyunca {vc} cm/s süratle ilerliyor ve yayın duvara sabit öteki ucundan yansıyıp başladığı uca geri dönüyor. Atmanın gidiş–dönüşü kaç s sürer?",
            "A pulse sent from one end of a soft spring {L} m long travels along it at {vc} cm/s, reflects from the other end, which is fixed to a wall, and returns to the end where it started. How many seconds does the round trip take?",
            "Ein Puls, der an einem Ende einer {L} m langen weichen Feder gesendet wird, läuft mit {vc} cm/s an ihr entlang, wird am anderen, an der Wand befestigten Ende reflektiert und kehrt zum Ausgangsende zurück. Wie viele Sekunden dauert der Hin- und Rückweg?")),
          steps: X((w) => [
            w("Sürati SI'ya çevir: v = {vc} cm/s = {=vc/100:2} m/s. Gidiş–dönüş yolu 2L = {=2*L:0} m.", "Convert the speed to SI: v = {vc} cm/s = {=vc/100:2} m/s. Round-trip path 2L = {=2*L:0} m.", "Geschwindigkeit in SI umrechnen: v = {vc} cm/s = {=vc/100:2} m/s. Hin- und Rückweg 2L = {=2*L:0} m."),
            w("t = 2L / v = {=2*L:0} / {=vc/100:2} = {=2*L/(vc/100):1} s.", "t = 2L / v = {=2*L:0} / {=vc/100:2} = {=2*L/(vc/100):1} s.", "t = 2L / v = {=2*L:0} / {=vc/100:2} = {=2*L/(vc/100):1} s."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "dalga-atma" (12 | dalga, zor): gerilme ve doğrusal yoğunluktan atma sürati (v = √(T/μ)), sonra süre (iki adım) ----------
  {
    // sol ucu duvara bağlı ip; sağ ucu makaradan geçip M kütlesini taşır (asılı: true) ya da sağ ucu sabit; atma ortada
    const ipGerilme = (f, o) => {
      const s = f.svg(340, 170);
      let y = 56;
      if (o.egik) { // ip makaradan geçip sürtünmesiz eğik düzlemdeki bloğa gider (açı 37°; blok ip tarafından tutulur)
        const a = (37 * Math.PI) / 180, X0 = 236, L = 84, yb = 126, Hh = L * Math.tan(a), nx = Math.sin(a), ny = -Math.cos(a), cx = X0 + 7 * nx, cy = yb - Hh + 7 * ny;
        y = Math.round((cy - 7) * 10) / 10;
        s.add(f.duvar(19, y - 28, y + 28, -1));
        s.add(f.ipAtmasi({ x1: 20, x2: cx, y, uc: "", denge: true, atmalar: [{ x: 80, A: 24, s: 14, yon: 1, et: o.vEt }] }));
        const d = { x: X0, yb, L, aci: 37, aciEt: "37°", zemin: true, yon: -1, blok: { s: 0.5, w: 30, h: 20 } };
        s.add(f.egikDuzlem(d), f.circle(cx, cy, 7));
        const [px, py] = f.egikNokta(d, 0.5), wx = -Math.cos(a), wy = -Math.sin(a);
        s.add(f.line(cx + 7 * nx, cy + 7 * ny, px + 15 * wx + 14 * nx, py + 15 * wy + 14 * ny, "ln"), f.text(px + 24 * nx - 2 * wx, py + 24 * ny - 2 * wy, "M", { halo: true }));
        s.add(f.dimH(20, cx, 148, o.Lt, false, true));
        if (o.ek) s.add(f.text(o.ekx || 130, o.eky || 100, o.ek, { cls: "mut", halo: true }));
        return s;
      }
      s.add(f.duvar(19, y - 28, y + 28, -1));
      if (o.bilesik) { // iki parçalı ip: sol parça ince (μ₁), sağ parça kalın (μ₂); iki ucu duvarda, T sabit
        const xj = 20 + (280 * o.bilesik.L1) / (o.bilesik.L1 + o.bilesik.L2);
        s.add(f.ipAtmasi({ x1: 20, x2: 300, y, uc: "sabit", denge: true, atmalar: [{ x: 80, A: 24, s: 14, yon: 1, et: o.vEt }] }));
        s.add(f.line(xj, y - 1.6, 300, y - 1.6, "ln thick"), f.line(xj, y + 1.6, 300, y + 1.6, "ln thick"), f.circle(xj, y, 3.5));
        s.add(f.dimH(20, xj, 148, o.bilesik.e1, false, true), f.dimH(xj, 300, 148, o.bilesik.e2, false, true));
        if (o.ek) s.add(f.text(o.ekx || 170, o.eky || 118, o.ek, { cls: "mut", halo: true }));
        return s;
      }
      if (o.asili) {
        s.add(f.ipAtmasi({ x1: 20, x2: 250, y, uc: "", denge: true, atmalar: [{ x: 80, A: 24, s: 14, yon: 1, et: o.vEt }] }));
        s.add(f.circle(258, y + 8, 8), f.line(250, y, 258, y, "ln thick"), f.line(266, y + 8, 266, 112), f.nesne("weight", 252, 112, 28, 26, "M"));
      } else {
        s.add(f.ipAtmasi({ x1: 20, x2: 300, y, uc: o.uc || "sabit", denge: true, atmalar: [{ x: 80, A: 24, s: 14, yon: 1, et: o.vEt }] }));
      }
      s.add(f.dimH(20, o.asili ? 250 : 300, 148, o.Lt, false, true));
      if (o.ek) s.add(f.text(o.ekx || 170, o.eky || 118, o.ek, { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz12-dalga-atma-gerilme-hiz-sure", subject: "fizik", topic: "dalga", grade: 12, level: 3,
      aile: "dalga-atma",
      unit: "s", decimals: 2,
      scenarios: [
        { // k1 asılı kütle: T = M·g, v = √(T/μ), t = L / v
          vars: { M: { values: [2, 4, 5, 8] }, mu: { values: [0.05, 0.1, 0.2, 0.25] }, L: { values: [5, 10, 12, 15, 20] }, vv: "sqrt(M * 10 / mu)", t: "L / sqrt(M * 10 / mu)" },
          where: ["abs(vv - round(vv)) < 0.000001", "abs(t * 100 - round(t * 100)) < 0.000001"],
          answer: "L / sqrt(M * 10 / mu)", decimals: 2, unit: "s",
          distractors: ["L / (M * 10 / mu)", "L / sqrt(M / mu)", "L * sqrt(M * 10 / mu)", "L / sqrt(M * 10 * mu)"],
          figure: (v, f) => ipGerilme(f, { asili: true, Lt: "L = " + f.n(v.L) + " m", ek: "μ = " + f.n(v.mu) + " kg/m, M = " + f.n(v.M) + " kg", ekx: 130, eky: 100 }),
          text: X((w) => w("Bir ucu duvara bağlı, diğer ucu makaradan geçip {M} kg kütleli bir cismi taşıyan {L} m uzunluğundaki gergin bir ipin doğrusal kütle yoğunluğu {mu} kg/m'dir. İpte oluşturulan bir atma, ipin makara ucundan duvara kadar olan {L} m'lik kısmı kaç s'de alır? (g = 10 m/s²; makara ve sürtünme önemsiz, v = √(T/μ))",
            "A taut rope {L} m long, tied to a wall at one end and carrying a mass of {M} kg over a pulley at the other end, has a linear mass density of {mu} kg/m. How many seconds does a pulse on the rope need to travel the {L} m between the pulley end and the wall? (g = 10 m/s²; ignore the pulley and friction, v = √(T/μ))",
            "Ein straffes Seil von {L} m Länge, das an einem Ende an einer Wand befestigt ist und am anderen Ende über eine Rolle eine Masse von {M} kg trägt, hat eine lineare Massendichte von {mu} kg/m. Wie viele Sekunden braucht ein Puls auf dem Seil für die {L} m zwischen dem Rollenende und der Wand? (g = 10 m/s²; Rolle und Reibung vernachlässigbar, v = √(T/μ))")),
          steps: X((w) => [
            w("1. adım: İpteki gerilme asılı cismin ağırlığına eşittir: T = M·g = {M} · 10 = {=M*10:0} N. Atma sürati v = √(T/μ) = √({=M*10:0} / {mu}) = {=sqrt(M*10/mu):0} m/s.", "Step 1: the tension equals the weight of the hanging mass: T = M·g = {M} · 10 = {=M*10:0} N. Pulse speed v = √(T/μ) = √({=M*10:0} / {mu}) = {=sqrt(M*10/mu):0} m/s.", "Schritt 1: Die Seilkraft ist gleich der Gewichtskraft der hängenden Masse: T = M·g = {M} · 10 = {=M*10:0} N. Pulsgeschwindigkeit v = √(T/μ) = √({=M*10:0} / {mu}) = {=sqrt(M*10/mu):0} m/s."),
            w("2. adım: t = L / v = {L} / {=sqrt(M*10/mu):0} = {=L/sqrt(M*10/mu):2} s.", "Step 2: t = L / v = {L} / {=sqrt(M*10/mu):0} = {=L/sqrt(M*10/mu):2} s.", "Schritt 2: t = L / v = {L} / {=sqrt(M*10/mu):0} = {=L/sqrt(M*10/mu):2} s."),
          ]),
        },
        { // k2 gitar teli: μ g/m, gidiş-dönüş süresi ms
          vars: { T: { values: [40, 90, 160, 250, 360] }, mug: { values: [0.4, 0.9, 1, 2.5, 4] }, L: { values: [0.6, 0.65, 0.7] }, vv: "sqrt(T / (mug / 1000))", t: "2 * L / sqrt(T / (mug / 1000)) * 1000" },
          where: ["abs(vv - round(vv)) < 0.000001", "abs(t * 100 - round(t * 100)) < 0.000001"],
          answer: "2 * L / sqrt(T / (mug / 1000)) * 1000", decimals: 2, unit: "ms",
          distractors: ["L / sqrt(T / (mug / 1000)) * 1000", "2 * L / sqrt(T / mug) * 1000", "2 * L / (T / (mug / 1000)) * 1000", "2 * L * sqrt(T / (mug / 1000))"],
          figure: (v, f) => ipGerilme(f, { uc: "sabit", Lt: "L = " + f.n(v.L) + " m", ek: "T = " + f.n(v.T) + " N, μ = " + f.n(v.mug) + " g/m", ekx: 170, eky: 118 }),
          text: X((w) => w("Bir gitarın {L} m uzunluğundaki teli {T} N kuvvetle gerilmiştir ve telin doğrusal kütle yoğunluğu {mug} g/m'dir. Telin bir ucunda oluşturulan bir atma, öteki uçtan (sabit uç) yansıyıp başladığı uca dönene kadar kaç ms geçer? (v = √(T/μ))",
            "A guitar string {L} m long is stretched with a force of {T} N, and its linear mass density is {mug} g/m. A pulse created at one end of the string reflects from the other (fixed) end and returns to where it started. How many milliseconds does this take? (v = √(T/μ))",
            "Eine {L} m lange Gitarrensaite ist mit einer Kraft von {T} N gespannt, ihre lineare Massendichte beträgt {mug} g/m. Ein an einem Ende der Saite erzeugter Puls wird am anderen (festen) Ende reflektiert und kehrt zum Ausgangspunkt zurück. Wie viele Millisekunden dauert das? (v = √(T/μ))")),
          steps: X((w) => [
            w("1. adım: μ = {mug} g/m = {=mug/1000:4} kg/m. v = √(T/μ) = √({T} / {=mug/1000:4}) = {=sqrt(T/(mug/1000)):0} m/s.", "Step 1: μ = {mug} g/m = {=mug/1000:4} kg/m. v = √(T/μ) = √({T} / {=mug/1000:4}) = {=sqrt(T/(mug/1000)):0} m/s.", "Schritt 1: μ = {mug} g/m = {=mug/1000:4} kg/m. v = √(T/μ) = √({T} / {=mug/1000:4}) = {=sqrt(T/(mug/1000)):0} m/s."),
            w("2. adım: Gidiş–dönüş yolu 2L = {=2*L:2} m; t = 2L / v = {=2*L:2} / {=sqrt(T/(mug/1000)):0} = {=2*L/sqrt(T/(mug/1000))*1000:2} ms.", "Step 2: round-trip path 2L = {=2*L:2} m; t = 2L / v = {=2*L:2} / {=sqrt(T/(mug/1000)):0} = {=2*L/sqrt(T/(mug/1000))*1000:2} ms.", "Schritt 2: Hin- und Rückweg 2L = {=2*L:2} m; t = 2L / v = {=2*L:2} / {=sqrt(T/(mug/1000)):0} = {=2*L/sqrt(T/(mug/1000))*1000:2} ms."),
          ]),
        },
        { // k3 ters: ölçülen süreden doğrusal yoğunluk
          vars: { T: { values: [40, 100, 160, 250] }, v: { values: [10, 20, 40, 50] }, L: { values: [8, 10, 20, 40] }, t: "L / v", mu: "T / (v * v)" },
          where: ["abs(mu * 100 - round(mu * 100)) < 0.000001", "abs(t * 100 - round(t * 100)) < 0.000001", "mu >= 0.05", "mu <= 0.5"],
          answer: "T / ((L / t) * (L / t))", decimals: 2, unit: "kg/m",
          distractors: ["T / (L / t)", "T * (L / t) * (L / t)", "T / (L / t) / 2", "T * t * t / L"],
          figure: (v, f) => ipGerilme(f, { uc: "sabit", Lt: "L = " + f.n(v.L) + " m", ek: "T = " + f.n(v.T) + " N", ekx: 170, eky: 118 }),
          text: X((w) => w("Bir ucu sabit, gergin bir halatın boyu {L} m'dir ve {T} N kuvvetle gerilmiştir. Halatın serbest ucunda oluşturulan bir atmanın sabit uca ulaşması {t} s sürüyor. Halatın doğrusal kütle yoğunluğu kaç kg/m'dir? (v = √(T/μ))",
            "A taut rope {L} m long, fixed at one end, is stretched with a force of {T} N. A pulse created at the free end takes {t} s to reach the fixed end. What is the linear mass density of the rope, in kg/m? (v = √(T/μ))",
            "Ein straffes Seil von {L} m Länge, an einem Ende befestigt, ist mit einer Kraft von {T} N gespannt. Ein am freien Ende erzeugter Puls braucht {t} s bis zum festen Ende. Wie groß ist die lineare Massendichte des Seils in kg/m? (v = √(T/μ))")),
          steps: X((w) => [
            w("1. adım: Atmanın sürati v = L / t = {L} / {t} = {=L/t:0} m/s.", "Step 1: speed of the pulse v = L / t = {L} / {t} = {=L/t:0} m/s.", "Schritt 1: Geschwindigkeit des Pulses v = L / t = {L} / {t} = {=L/t:0} m/s."),
            w("2. adım: v = √(T/μ) → μ = T / v² = {T} / {=(L/t)*(L/t):0} = {=T/((L/t)*(L/t)):2} kg/m.", "Step 2: v = √(T/μ) → μ = T / v² = {T} / {=(L/t)*(L/t):0} = {=T/((L/t)*(L/t)):2} kg/m.", "Schritt 2: v = √(T/μ) → μ = T / v² = {T} / {=(L/t)*(L/t):0} = {=T/((L/t)*(L/t)):2} kg/m."),
          ]),
        },
        { // k4 bileşik ip: iki farklı yoğunluklu parça, aynı gerilme; toplam süre
          vars: { T: { values: [100, 400] }, mu1: { values: [0.04, 0.16, 0.25, 1] }, mu2: { values: [0.25, 1, 4] }, L1: { values: [4, 6, 8, 10, 12, 15] }, L2: { values: [4, 6, 8, 10, 12, 15] },
            v1: "sqrt(T / mu1)", v2: "sqrt(T / mu2)", t: "L1 / sqrt(T / mu1) + L2 / sqrt(T / mu2)" },
          where: ["mu2 > mu1", "abs(v1 - round(v1)) < 0.000001", "abs(v2 - round(v2)) < 0.000001", "abs(t * 100 - round(t * 100)) < 0.000001", "t <= 3"],
          answer: "L1 / sqrt(T / mu1) + L2 / sqrt(T / mu2)", decimals: 2, unit: "s",
          distractors: ["(L1 + L2) / sqrt(T / mu1)", "(L1 + L2) / sqrt(T / mu2)", "(L1 + L2) / ((sqrt(T / mu1) + sqrt(T / mu2)) / 2)", "L1 / sqrt(T / mu1)"],
          figure: (v, f) => ipGerilme(f, { bilesik: { L1: v.L1, L2: v.L2, e1: "L₁ = " + f.n(v.L1) + " m", e2: "L₂ = " + f.n(v.L2) + " m" }, ek: "T = " + f.n(v.T) + " N, μ₁ = " + f.n(v.mu1) + " kg/m, μ₂ = " + f.n(v.mu2) + " kg/m", ekx: 170, eky: 112 }),
          text: X((w) => w("Bir sirk gösterisinde ince bir ip, boyu {L1} m olan ({mu1} kg/m) bir parça ile boyu {L2} m olan daha kalın ({mu2} kg/m) bir parçanın uç uca eklenmesiyle oluşturulmuş; iki ucu direklere bağlı ip {T} N kuvvetle geriliyor. İnce parçanın serbest ucunda oluşturulan bir atma, ipin öteki ucuna kaç s'de ulaşır? (İpin her yerindeki gerilme aynıdır; v = √(T/μ))",
            "In a circus show a thin rope is made by joining a piece {L1} m long ({mu1} kg/m) end to end with a thicker piece {L2} m long ({mu2} kg/m); both ends are tied to posts and the rope is stretched with a force of {T} N. A pulse created at the free end of the thin piece needs how many seconds to reach the other end of the rope? (The tension is the same everywhere; v = √(T/μ))",
            "In einer Zirkusvorstellung wird ein dünnes Seil aus einem {L1} m langen Stück ({mu1} kg/m) und einem dickeren {L2} m langen Stück ({mu2} kg/m) zusammengesetzt; beide Enden sind an Pfosten befestigt, und das Seil wird mit {T} N gespannt. Ein am freien Ende des dünnen Stücks erzeugter Puls braucht wie viele Sekunden bis zum anderen Ende des Seils? (Die Seilkraft ist überall gleich; v = √(T/μ))")),
          steps: X((w) => [
            w("1. adım: Gerilme her yerde {T} N; iki parçadaki sürat farklıdır: v₁ = √({T} / {mu1}) = {=sqrt(T/mu1):0} m/s, v₂ = √({T} / {mu2}) = {=sqrt(T/mu2):0} m/s.", "Step 1: the tension is {T} N everywhere; the speeds in the two pieces differ: v₁ = √({T} / {mu1}) = {=sqrt(T/mu1):0} m/s, v₂ = √({T} / {mu2}) = {=sqrt(T/mu2):0} m/s.", "Schritt 1: Die Seilkraft beträgt überall {T} N; die Geschwindigkeiten in den beiden Stücken sind verschieden: v₁ = √({T} / {mu1}) = {=sqrt(T/mu1):0} m/s, v₂ = √({T} / {mu2}) = {=sqrt(T/mu2):0} m/s."),
            w("2. adım: Süreler toplanır: t = L₁/v₁ + L₂/v₂ = {L1} / {=sqrt(T/mu1):0} + {L2} / {=sqrt(T/mu2):0} = {=L1/sqrt(T/mu1):2} + {=L2/sqrt(T/mu2):2} = {=L1/sqrt(T/mu1)+L2/sqrt(T/mu2):2} s.", "Step 2: the times add up: t = L₁/v₁ + L₂/v₂ = {L1} / {=sqrt(T/mu1):0} + {L2} / {=sqrt(T/mu2):0} = {=L1/sqrt(T/mu1):2} + {=L2/sqrt(T/mu2):2} = {=L1/sqrt(T/mu1)+L2/sqrt(T/mu2):2} s.", "Schritt 2: Die Zeiten addieren sich: t = L₁/v₁ + L₂/v₂ = {L1} / {=sqrt(T/mu1):0} + {L2} / {=sqrt(T/mu2):0} = {=L1/sqrt(T/mu1):2} + {=L2/sqrt(T/mu2):2} = {=L1/sqrt(T/mu1)+L2/sqrt(T/mu2):2} s."),
          ]),
        },
        { // k5 eğik düzlemdeki blok ipi gerer: T = M·g·sin 37°
          vars: { M: { values: [4, 6, 10, 15, 20] }, mu: { values: [0.04, 0.06, 0.09, 0.1, 0.15, 0.24, 0.3, 0.36, 0.6] }, L: { values: [10, 12, 15, 20, 24, 30] }, vv: "sqrt(M * 6 / mu)", t: "L / sqrt(M * 6 / mu)" },
          where: ["abs(vv - round(vv)) < 0.000001", "abs(t * 100 - round(t * 100)) < 0.000001", "vv >= 5", "vv <= 40"],
          answer: "L / sqrt(M * 10 * 0.6 / mu)", decimals: 2, unit: "s",
          distractors: ["L / sqrt(M * 10 / mu)", "L / sqrt(M * 10 * 0.8 / mu)", "L / (M * 10 * 0.6 / mu)", "L * sqrt(M * 10 * 0.6 / mu)"],
          figure: (v, f) => ipGerilme(f, { egik: true, Lt: "L = " + f.n(v.L) + " m", ek: "μ = " + f.n(v.mu) + " kg/m, M = " + f.n(v.M) + " kg", ekx: 118, eky: 100 }),
          text: X((w) => w("Bir ucu duvara bağlı, doğrusal kütle yoğunluğu {mu} kg/m olan {L} m uzunluğundaki yatay bir ip, makaradan geçerek yatayla 37° açı yapan sürtünmesiz bir eğik düzlemdeki {M} kg kütleli bir bloğa bağlanmıştır; blok ip tarafından tutulmakta ve denge hâlindedir. İpte oluşturulan bir atma, ipin makara ucundan duvara kadar olan {L} m'lik kısmı kaç s'de alır? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8; makara önemsiz, v = √(T/μ))",
            "A horizontal rope {L} m long with a linear mass density of {mu} kg/m is tied to a wall at one end; at the other end it passes over a pulley to a block of mass {M} kg on a frictionless incline at 37° to the horizontal. The rope holds the block, which is in equilibrium. How many seconds does a pulse on the rope need to travel the {L} m between the pulley end and the wall? (g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8; ignore the pulley, v = √(T/μ))",
            "Ein waagerechtes Seil von {L} m Länge mit einer linearen Massendichte von {mu} kg/m ist an einem Ende an einer Wand befestigt; am anderen Ende läuft es über eine Rolle zu einem Block der Masse {M} kg auf einer reibungsfreien schiefen Ebene mit 37° zur Waagerechten. Das Seil hält den Block, der im Gleichgewicht ist. Wie viele Sekunden braucht ein Puls auf dem Seil für die {L} m zwischen dem Rollenende und der Wand? (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8; Rolle vernachlässigbar, v = √(T/μ))")),
          steps: X((w) => [
            w("1. adım: Blok dengede: ipteki gerilme ağırlığın eğim boyunca bileşenine eşittir: T = M·g·sin 37° = {M} · 10 · 0,6 = {=M*6:0} N.", "Step 1: the block is in equilibrium: the tension equals the component of the weight along the incline: T = M·g·sin 37° = {M} · 10 · 0.6 = {=M*6:0} N.", "Schritt 1: Der Block ist im Gleichgewicht: Die Seilkraft ist gleich der Hangabtriebskomponente der Gewichtskraft: T = M·g·sin 37° = {M} · 10 · 0,6 = {=M*6:0} N."),
            w("2. adım: Atma sürati v = √(T/μ) = √({=M*6:0} / {mu}) = {=sqrt(M*6/mu):0} m/s.", "Step 2: pulse speed v = √(T/μ) = √({=M*6:0} / {mu}) = {=sqrt(M*6/mu):0} m/s.", "Schritt 2: Pulsgeschwindigkeit v = √(T/μ) = √({=M*6:0} / {mu}) = {=sqrt(M*6/mu):0} m/s."),
            w("3. adım: t = L / v = {L} / {=sqrt(M*6/mu):0} = {=L/sqrt(M*6/mu):2} s.", "Step 3: t = L / v = {L} / {=sqrt(M*6/mu):0} = {=L/sqrt(M*6/mu):2} s.", "Schritt 3: t = L / v = {L} / {=sqrt(M*6/mu):0} = {=L/sqrt(M*6/mu):2} s."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "dalga-atma" (12 | dalga, açık uçlu): ip atması — sürat, gidiş–dönüş, yansıma, çok maddeli yazılı ----------
  {
    const ipSahne9 = (f, o) => { // sol uçta atma oluşturan kaynak, sağ uç sabit ya da serbest
      const s = f.svg(340, 150), x1 = 20, x2 = 300, y = 62;
      s.add(f.ipAtmasi({ x1, x2, y, uc: o.uc, denge: true, atmalar: [{ x: 70, A: 24, s: 14, yon: 1, et: o.vEt }] }));
      s.add(f.dimH(x1, x2, y + 60, "L = " + o.L + " m", false, true), f.text(o.ekx || 170, y + 34, o.ek, { cls: "mut", halo: true }));
      return s;
    };
    const W = (T, mu, L) => ({ T: { values: T }, mu: { values: mu }, L: { values: L }, vv: "sqrt(T / mu)", ucs: { values: [1] } });
    const WH = ["abs(vv - round(vv)) < 0.000001", "abs(2 * L / vv * 100 - round(2 * L / vv * 100)) < 0.000001", "abs(1.5 * L / vv * 100 - round(1.5 * L / vv * 100)) < 0.000001"];
    QB.add({
      id: "fiz12-dalga-atma-yazili", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-atma",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "sqrt(T / mu)", decimals: 0,
          text: L3("İpteki atmanın sürati kaç m/s'dir? (v = √(T/μ))", "What is the speed of the pulse on the rope, in m/s? (v = √(T/μ))", "Wie groß ist die Geschwindigkeit des Pulses auf dem Seil in m/s? (v = √(T/μ))"),
          solution: L3("v = √(T/μ) = √({T} / {mu}) = {=sqrt(T/mu):0} m/s.", "v = √(T/μ) = √({T} / {mu}) = {=sqrt(T/mu):0} m/s.", "v = √(T/μ) = √({T} / {mu}) = {=sqrt(T/mu):0} m/s.") },
        { kind: "number", points: 2, unit: "s", answer: "2 * L / sqrt(T / mu)", decimals: 2,
          text: L3("Atma karşı uca ulaşıp yansıdıktan sonra başlangıç ucuna dönene kadar kaç s geçer?", "How many seconds pass until the pulse, after reaching the far end and reflecting, returns to the end where it started?", "Wie viele Sekunden vergehen, bis der Puls nach Erreichen des anderen Endes und Reflexion zum Ausgangsende zurückkehrt?"),
          solution: L3("Gidiş–dönüş yolu 2L = {=2*L:1} m; t = 2L / v = {=2*L:1} / {=sqrt(T/mu):0} = {=2*L/sqrt(T/mu):2} s.", "Round-trip path 2L = {=2*L:1} m; t = 2L / v = {=2*L:1} / {=sqrt(T/mu):0} = {=2*L/sqrt(T/mu):2} s.", "Hin- und Rückweg 2L = {=2*L:1} m; t = 2L / v = {=2*L:1} / {=sqrt(T/mu):0} = {=2*L/sqrt(T/mu):2} s.") },
        { kind: "number", points: 3, unit: "s", answer: "1.5 * L / sqrt(T / mu)", decimals: 2,
          partial: [{ points: 1, text: L3("Atmanın aldığı toplam yolu L + L/2 = 1,5·L olarak yazar.", "Writes the total path of the pulse as L + L/2 = 1.5·L.", "Schreibt den Gesamtweg des Pulses als L + L/2 = 1,5·L.") }],
          text: L3("Yansıyan atma, ipin tam ortasından (başlangıç ucundan L/2 uzaklıkta) geçerken, atmanın oluşmasından itibaren kaç s geçmiştir?", "How many seconds after the pulse was created is the reflected pulse passing the exact middle of the rope (L/2 from the starting end)?", "Wie viele Sekunden nach der Entstehung des Pulses passiert der reflektierte Puls die genaue Mitte des Seils (L/2 vom Ausgangsende)?"),
          solution: L3("Atma önce L kadar gidip yansır, sonra başlangıç ucuna doğru L/2 yol daha alır: toplam {=1.5*L:2} m; t = {=1.5*L:2} / {=sqrt(T/mu):0} = {=1.5*L/sqrt(T/mu):2} s.", "The pulse first travels L, reflects, and then covers L/2 more towards the starting end: total {=1.5*L:2} m; t = {=1.5*L:2} / {=sqrt(T/mu):0} = {=1.5*L/sqrt(T/mu):2} s.", "Der Puls läuft zuerst L, wird reflektiert und legt dann noch L/2 zum Ausgangsende zurück: insgesamt {=1.5*L:2} m; t = {=1.5*L:2} / {=sqrt(T/mu):0} = {=1.5*L/sqrt(T/mu):2} s.") },
        { kind: "text", points: 3,
          text: L3("Atma karşı uçtan yansırken biçiminin (üst tarafa mı alt tarafa mı döndüğünün) nasıl değiştiğini, uç türüne dayanarak açıklayınız.", "Explain, based on the type of the far end, how the shape of the pulse (whether it points up or down) changes on reflection.", "Erkläre anhand der Art des anderen Endes, wie sich die Form des Pulses (ob er nach oben oder unten zeigt) bei der Reflexion ändert."),
          model: L3("{if:ucs|Uç sabit olduğu için ip uçta yukarı hareket edemez; uç, ipe gelen atmaya zıt yönde bir kuvvet uygular ve atma ters (genliği aynı, yönü zıt) yansır.|Uç serbest olduğu için ip uçta serbestçe hareket eder; atma ters dönmeden, aynı yönde ve aynı genlikle yansır.} Her iki durumda da sürat ({=sqrt(T/mu):0} m/s) ve genlik değişmez.", "{if:ucs|Because the end is fixed, the rope cannot move at the end; the end exerts a force on the rope opposite to the incoming pulse, and the pulse is reflected inverted (same amplitude, opposite side).|Because the end is free, the rope can move freely at the end; the pulse is reflected without inversion, on the same side and with the same amplitude.} In both cases the speed ({=sqrt(T/mu):0} m/s) and the amplitude do not change.", "{if:ucs|Weil das Ende fest ist, kann sich das Seil am Ende nicht bewegen; das Ende übt eine der ankommenden Störung entgegengesetzte Kraft aus, und der Puls wird umgekehrt reflektiert (gleiche Amplitude, andere Seite).|Weil das Ende frei ist, kann sich das Seil am Ende frei bewegen; der Puls wird ohne Umkehrung, auf derselben Seite und mit gleicher Amplitude reflektiert.} In beiden Fällen ändern sich Geschwindigkeit ({=sqrt(T/mu):0} m/s) und Amplitude nicht."),
          rubric: [
            { points: 2, text: L3("Uç türüne göre yansımanın ters (sabit uç) ya da aynı yönde (serbest uç) olduğunu doğru belirtir.", "States correctly that the reflection is inverted (fixed end) or on the same side (free end), according to the end type.", "Gibt je nach Endtyp richtig an, dass die Reflexion umgekehrt (festes Ende) oder auf derselben Seite (freies Ende) erfolgt.") },
            { points: 1, text: L3("Yansımada sürat ve genliğin değişmediğini söyler.", "Says that speed and amplitude do not change on reflection.", "Sagt, dass sich Geschwindigkeit und Amplitude bei der Reflexion nicht ändern.") },
          ] },
      ],
      scenarios: [
        { // k1 halat, sabit uç (duvar)
          vars: W([64, 100, 144, 225], [0.25, 0.4, 0.5, 1], [8, 10, 12, 16, 20]), where: WH,
          figure: (v, f) => ipSahne9(f, { uc: "sabit", L: f.n(v.L), vEt: "v", ek: f.t({ tr: "halat", en: "rope", de: "Seil" }) + ": T = " + f.n(v.T) + " N, μ = " + f.n(v.mu) + " kg/m" }),
          text: X((w) => w("Okul bahçesinde bir ucu duvara sabitlenmiş {L} m uzunluğundaki bir halat {T} N kuvvetle gerilmiştir; halatın doğrusal kütle yoğunluğu {mu} kg/m'dir. Bir öğrenci halatın serbest ucunu bir kez çırparak sağa doğru ilerleyen bir atma oluşturuyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a school yard a rope {L} m long, fixed to a wall at one end, is stretched with a force of {T} N; its linear mass density is {mu} kg/m. A student flicks the free end once and creates a pulse travelling to the right. Answer the following questions.",
            "Auf einem Schulhof ist ein {L} m langes Seil, das an einem Ende an einer Wand befestigt ist, mit {T} N gespannt; seine lineare Massendichte beträgt {mu} kg/m. Eine Schülerin ruckt das freie Ende einmal und erzeugt einen nach rechts laufenden Puls. Beantworte die folgenden Fragen.")),
        },
        { // k2 yay, serbest uç → ucs = 0
          vars: Object.assign(W([4, 9, 16, 36], [0.25, 0.5, 1], [3, 4, 6, 8]), { ucs: { values: [0] } }), where: WH,
          figure: (v, f) => ipSahne9(f, { uc: "serbest", L: f.n(v.L), vEt: "v", ek: f.t({ tr: "yay", en: "spring", de: "Feder" }) + ": T = " + f.n(v.T) + " N, μ = " + f.n(v.mu) + " kg/m" }),
          text: X((w) => w("Bir fizik laboratuvarında, {L} m uzunluğundaki gergin bir yayın bir ucu, ince bir çubuk üzerinde sürtünmesiz kayabilen bir halkaya bağlanmıştır (serbest uç). Yay {T} N kuvvetle gerilmiş, doğrusal kütle yoğunluğu {mu} kg/m'dir. Öteki uçta elle bir kez itilerek yayda sağa doğru ilerleyen bir atma oluşturuluyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a physics lab one end of a taut spring {L} m long is tied to a ring that slides without friction on a thin rod (free end). The spring is stretched with a force of {T} N and has a linear mass density of {mu} kg/m. By pushing the other end once by hand, a pulse travelling to the right is created in the spring. Answer the following questions.",
            "In einem Physiklabor ist ein Ende einer {L} m langen gespannten Feder an einem Ring befestigt, der reibungsfrei auf einer dünnen Stange gleitet (freies Ende). Die Feder ist mit {T} N gespannt und hat eine lineare Massendichte von {mu} kg/m. Durch einmaliges Anstoßen des anderen Endes mit der Hand entsteht in der Feder ein nach rechts laufender Puls. Beantworte die folgenden Fragen.")),
        },
        { // k3 çelik tel (sabit uç): küçük T büyük μ
          vars: W([200, 450, 800, 1250], [0.5, 2, 8, 12.5], [4, 5, 6, 10]), where: WH,
          figure: (v, f) => ipSahne9(f, { uc: "sabit", L: f.n(v.L), vEt: "v", ek: f.t({ tr: "çelik halat", en: "steel cable", de: "Stahlseil" }) + ": T = " + f.n(v.T) + " N, μ = " + f.n(v.mu) + " kg/m" }),
          text: X((w) => w("İki direk arasına bağlanmış {L} m uzunluğundaki bir çelik halat {T} N kuvvetle gerilmiştir ve doğrusal kütle yoğunluğu {mu} kg/m'dir. Halatın bir ucuna çekiçle vurulunca halatta öteki (direğe sabit) uca doğru ilerleyen bir atma oluşuyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A steel cable {L} m long stretched between two posts is under a tension of {T} N and has a linear mass density of {mu} kg/m. Striking one end of the cable with a hammer creates a pulse travelling towards the other end (fixed to the post). Answer the following questions.",
            "Ein {L} m langes Stahlseil zwischen zwei Pfosten steht unter einer Spannung von {T} N und hat eine lineare Massendichte von {mu} kg/m. Ein Hammerschlag auf ein Ende erzeugt einen Puls, der zum anderen (am Pfosten befestigten) Ende läuft. Beantworte die folgenden Fragen.")),
        },
        { // k4 ince ip, serbest uç (halka)
          vars: Object.assign(W([9, 16, 25, 49], [0.01, 0.04, 0.09, 0.16], [2, 3, 4, 6]), { ucs: { values: [0] } }), where: WH,
          figure: (v, f) => ipSahne9(f, { uc: "serbest", L: f.n(v.L), vEt: "v", ek: f.t({ tr: "ince ip", en: "thin string", de: "dünne Schnur" }) + ": T = " + f.n(v.T) + " N, μ = " + f.n(v.mu) + " kg/m" }),
          text: X((w) => w("Bir deney düzeneğinde, {L} m uzunluğundaki ince bir ipin sağ ucu dikey bir çubukta serbestçe kayabilen bir halkaya bağlıdır; ip {T} N kuvvetle gerilmiştir ve doğrusal kütle yoğunluğu {mu} kg/m'dir. Sol uçtan bir kez sallanan bir motor, ipte sağa doğru ilerleyen bir atma oluşturuyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In an experiment the right end of a thin string {L} m long is tied to a ring that slides freely on a vertical rod; the string is stretched with a force of {T} N and has a linear mass density of {mu} kg/m. A motor shaking the left end once creates a pulse travelling to the right along the string. Answer the following questions.",
            "In einem Versuch ist das rechte Ende einer {L} m langen dünnen Schnur an einem Ring befestigt, der frei auf einer senkrechten Stange gleitet; die Schnur ist mit {T} N gespannt und hat eine lineare Massendichte von {mu} kg/m. Ein Motor, der das linke Ende einmal schüttelt, erzeugt einen nach rechts laufenden Puls. Beantworte die folgenden Fragen.")),
        },
        { // k5 tırmanma/halat köprü korkuluğu: sabit uç, orta gerilim
          vars: W([36, 81, 144, 324], [0.04, 0.09, 0.16, 0.36], [3, 4, 6, 8]), where: WH,
          figure: (v, f) => ipSahne9(f, { uc: "sabit", L: f.n(v.L), vEt: "v", ek: f.t({ tr: "tel", en: "wire", de: "Draht" }) + ": T = " + f.n(v.T) + " N, μ = " + f.n(v.mu) + " kg/m" }),
          text: X((w) => w("Bir sirk gösterisinde {L} m uzunluğundaki bir tel, bir ucu direğe sabit olacak biçimde {T} N kuvvetle gerilmiştir; telin doğrusal kütle yoğunluğu {mu} kg/m'dir. Akrobat telin öteki ucunu bir kez çekip bırakınca tel boyunca direğe doğru ilerleyen bir atma oluşuyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a circus show a wire {L} m long is stretched with a force of {T} N so that one end is fixed to a pole; the wire has a linear mass density of {mu} kg/m. When the acrobat pulls and releases the other end once, a pulse travelling along the wire towards the pole is created. Answer the following questions.",
            "In einer Zirkusvorstellung ist ein {L} m langer Draht mit {T} N so gespannt, dass ein Ende an einem Mast befestigt ist; der Draht hat eine lineare Massendichte von {mu} kg/m. Wenn der Akrobat das andere Ende einmal anzieht und loslässt, entsteht ein Puls, der längs des Drahtes zum Mast läuft. Beantworte die folgenden Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "dalga-legen" (12 | dalga, kolay): derinlik değişince dalga boyu ve sürat değişir, frekans değişmez ----------
  {
    // dalga leğeni sahnesi (dik gelme): r = λ₂/λ₁ oranı ölçekli; ad1/ad2 bölge adları; ek: alt yazı
    const legen = (f, r, ad1, ad2, ek) => {
      const s = f.svg(340, 170), l1 = 36;
      s.add(f.suDalgaLegeni({ x: 20, y: 28, w: 300, h: 100, xb: 170, lam1: l1, lam2: Math.round(l1 * r * 10) / 10, et1: f.t(ad1), et2: f.t(ad2), lamEt1: "λ₁", lamEt2: "λ₂", ok: true, okKalin: true, etKutu: true }));
      s.add(f.text(170, 162, ek, { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz12-dalga-legen-hiz-dalgaboyu", subject: "fizik", topic: "dalga", grade: 12, level: 1,
      aile: "dalga-legen",
      unit: "cm/s", decimals: 1,
      scenarios: [
        { // k1 v1, λ1, λ2 → v2
          vars: { v1: { values: [10, 15, 20, 24] }, l1: { values: [3, 4, 5, 6] }, l2: { values: [1.5, 2, 2.5, 3, 4] }, v2: "v1 * l2 / l1" },
          where: ["l2 < l1", "abs(v2 * 10 - round(v2 * 10)) < 0.000001"],
          answer: "v1 * l2 / l1", decimals: 1, unit: "cm/s",
          distractors: ["v1 * l1 / l2", "v1", "v1 + l2 - l1", "v1 * l2"],
          figure: (v, f) => legen(f, v.l2 / v.l1, { tr: "derin", en: "deep", de: "tief" }, { tr: "sığ", en: "shallow", de: "flach" }, "v₁ = " + f.n(v.v1) + " cm/s, λ₁ = " + f.n(v.l1) + " cm, λ₂ = " + f.n(v.l2) + " cm"),
          text: X((w) => w("Bir dalga leğeninin derin bölgesinde düzlem su dalgalarının dalga boyu {l1} cm, sürati {v1} cm/s'dir. Dalgalar dik olarak sığ bölgeye geçtiğinde dalga boyu {l2} cm oluyor. Sığ bölgedeki dalgaların sürati kaç cm/s olur?",
            "In the deep part of a ripple tank plane water waves have a wavelength of {l1} cm and a speed of {v1} cm/s. When the waves pass perpendicularly into the shallow part, the wavelength becomes {l2} cm. What is the speed of the waves in the shallow part, in cm/s?",
            "Im tiefen Teil einer Wellenwanne haben ebene Wasserwellen eine Wellenlänge von {l1} cm und eine Geschwindigkeit von {v1} cm/s. Treffen die Wellen senkrecht auf den flachen Teil, wird die Wellenlänge {l2} cm. Wie groß ist die Geschwindigkeit der Wellen im flachen Teil, in cm/s?")),
          steps: X((w) => [
            w("Dalgayı kaynak üretir; ortam değişince frekans değişmez: f = v₁/λ₁ = v₂/λ₂.", "The source produces the wave; the frequency does not change with the medium: f = v₁/λ₁ = v₂/λ₂.", "Die Quelle erzeugt die Welle; die Frequenz ändert sich beim Mediumwechsel nicht: f = v₁/λ₁ = v₂/λ₂."),
            w("v₂ = v₁·λ₂/λ₁ = {v1} · {l2} / {l1} = {=v1*l2/l1:1} cm/s.", "v₂ = v₁·λ₂/λ₁ = {v1} · {l2} / {l1} = {=v1*l2/l1:1} cm/s.", "v₂ = v₁·λ₂/λ₁ = {v1} · {l2} / {l1} = {=v1*l2/l1:1} cm/s."),
          ]),
        },
        { // k2 f, λ2 → v2 (λ1 şekilde)
          vars: { f: { values: [4, 5, 6, 8, 10] }, l1: { values: [3, 4, 5, 6] }, l2: { values: [1, 1.5, 2, 2.5, 3] }, v2: "f * l2" },
          where: ["l2 < l1"],
          answer: "f * l2", decimals: 1, unit: "cm/s",
          distractors: ["f * l1", "f / l2", "f + l2", "f * l1 * l2"],
          figure: (v, f) => legen(f, v.l2 / v.l1, { tr: "açık su", en: "open water", de: "offenes Wasser" }, { tr: "levha üstü", en: "over plate", de: "über Platte" }, "f = " + f.n(v.f) + " Hz, λ₁ = " + f.n(v.l1) + " cm, λ₂ = " + f.n(v.l2) + " cm"),
          text: X((w) => w("Bir dalga leğeninde dalgaları {f} Hz frekansla titreşen bir çubuk üretiyor. Leğenin bir bölümüne yerleştirilen cam levha suyu sığlaştırdığından, levhanın üstünde dalga boyu {l2} cm olurken açık sudaki dalga boyu {l1} cm'dir. Levhanın üstündeki dalgaların sürati kaç cm/s'dir?",
            "In a ripple tank a rod vibrating at {f} Hz produces the waves. A glass plate placed in part of the tank makes the water shallow, so over the plate the wavelength is {l2} cm while in the open water it is {l1} cm. What is the speed of the waves over the plate, in cm/s?",
            "In einer Wellenwanne erzeugt ein mit {f} Hz schwingender Stab die Wellen. Eine in einen Teil der Wanne gelegte Glasplatte macht das Wasser flach, sodass die Wellenlänge über der Platte {l2} cm beträgt, im offenen Wasser dagegen {l1} cm. Wie groß ist die Geschwindigkeit der Wellen über der Platte, in cm/s?")),
          steps: X((w) => [
            w("Frekans kaynağa bağlıdır, her iki bölgede {f} Hz'dir. Levha üstündeki dalga boyu λ₂ = {l2} cm.", "The frequency depends on the source and is {f} Hz in both regions. The wavelength over the plate is λ₂ = {l2} cm.", "Die Frequenz hängt von der Quelle ab und beträgt in beiden Bereichen {f} Hz. Die Wellenlänge über der Platte ist λ₂ = {l2} cm."),
            w("v₂ = f·λ₂ = {f} · {l2} = {=f*l2:1} cm/s.", "v₂ = f·λ₂ = {f} · {l2} = {=f*l2:1} cm/s.", "v₂ = f·λ₂ = {f} · {l2} = {=f*l2:1} cm/s."),
          ]),
        },
        { // k3 v1, v2, λ1 → λ2
          vars: { v1: { values: [10, 12, 16, 20] }, v2: { values: [5, 6, 8, 10] }, l1: { values: [2, 3, 4, 5, 6] }, l2: "l1 * v2 / v1" },
          where: ["v2 < v1", "abs(l2 * 10 - round(l2 * 10)) < 0.000001"],
          answer: "l1 * v2 / v1", decimals: 1, unit: "cm",
          distractors: ["l1 * v1 / v2", "l1", "l1 * (v1 - v2)", "l1 / (v1 * v2)"],
          figure: (v, f) => legen(f, v.v2 / v.v1, { tr: "havuz", en: "pool", de: "Becken" }, { tr: "sığ kenar", en: "shallow edge", de: "Flachrand" }, "v₁ = " + f.n(v.v1) + " cm/s, v₂ = " + f.n(v.v2) + " cm/s, λ₁ = " + f.n(v.l1) + " cm"),
          text: X((w) => w("Bir model havuzda oluşturulan düzlem dalgalar derin bölgede {v1} cm/s süratle ve {l1} cm dalga boyuyla ilerliyor. Dalgalar dik olarak sığ kenara geçince süratleri {v2} cm/s'ye düşüyor. Sığ kenardaki dalgaların dalga boyu kaç cm olur?",
            "Plane waves in a model pool travel in the deep part at {v1} cm/s with a wavelength of {l1} cm. When the waves pass perpendicularly into the shallow edge, their speed drops to {v2} cm/s. What is the wavelength of the waves at the shallow edge, in cm?",
            "Ebene Wellen in einem Modellbecken laufen im tiefen Teil mit {v1} cm/s und einer Wellenlänge von {l1} cm. Wenn die Wellen senkrecht in den flachen Rand übergehen, sinkt ihre Geschwindigkeit auf {v2} cm/s. Wie groß ist die Wellenlänge der Wellen am flachen Rand, in cm?")),
          steps: X((w) => [
            w("Frekans değişmez: f = v₁/λ₁ = {v1} / {l1} = {=v1/l1:2} Hz.", "The frequency does not change: f = v₁/λ₁ = {v1} / {l1} = {=v1/l1:2} Hz.", "Die Frequenz ändert sich nicht: f = v₁/λ₁ = {v1} / {l1} = {=v1/l1:2} Hz."),
            w("λ₂ = v₂ / f = {v2} / {=v1/l1:2} = {=l1*v2/v1:1} cm.", "λ₂ = v₂ / f = {v2} / {=v1/l1:2} = {=l1*v2/v1:1} cm.", "λ₂ = v₂ / f = {v2} / {=v1/l1:2} = {=l1*v2/v1:1} cm."),
          ]),
        },
        { // k4 sığ bölge değerlerinden frekans
          vars: { v2: { values: [6, 8, 10, 12, 15] }, l2: { values: [1, 1.5, 2, 2.5, 3] }, l1: { values: [2, 3, 4, 5, 6] }, f: "v2 / l2" },
          where: ["l2 < l1", "abs(f - round(f)) < 0.000001", "f >= 3"],
          answer: "v2 / l2", decimals: 0, unit: "Hz",
          distractors: ["v2 * l2", "v2 / l1", "v2 / (l1 - l2)", "l2 / v2"],
          figure: (v, f) => legen(f, v.l2 / v.l1, { tr: "açık deniz", en: "open sea", de: "offene See" }, { tr: "sığlık", en: "shoal", de: "Untiefe" }, "v₂ = " + f.n(v.v2) + " cm/s, λ₂ = " + f.n(v.l2) + " cm, λ₁ = " + f.n(v.l1) + " cm"),
          text: X((w) => w("Bir deniz modeli leğeninde dalgaları bir kaynak üretiyor. Sığlığı temsil eden bölgede dalgaların sürati {v2} cm/s ve dalga boyu {l2} cm; açık deniz bölgesinde dalga boyu {l1} cm'dir. Kaynağın frekansı kaç Hz'dir?",
            "In a sea model tank a source produces the waves. In the region representing the shoal the speed of the waves is {v2} cm/s and the wavelength is {l2} cm; in the open-sea region the wavelength is {l1} cm. What is the frequency of the source, in Hz?",
            "In einem Meeresmodell-Becken erzeugt eine Quelle die Wellen. Im Bereich, der die Untiefe darstellt, beträgt die Geschwindigkeit der Wellen {v2} cm/s und die Wellenlänge {l2} cm; im Bereich der offenen See beträgt die Wellenlänge {l1} cm. Wie groß ist die Frequenz der Quelle, in Hz?")),
          steps: X((w) => [
            w("Frekans her iki bölgede aynıdır; sığ bölgenin değerleriyle hesaplanır (λ₁ gerekmez).", "The frequency is the same in both regions; it is calculated from the values of the shallow region (λ₁ is not needed).", "Die Frequenz ist in beiden Bereichen gleich; sie wird aus den Werten des flachen Bereichs berechnet (λ₁ wird nicht gebraucht)."),
            w("f = v₂ / λ₂ = {v2} / {l2} = {=v2/l2:0} Hz.", "f = v₂ / λ₂ = {v2} / {l2} = {=v2/l2:0} Hz.", "f = v₂ / λ₂ = {v2} / {l2} = {=v2/l2:0} Hz."),
          ]),
        },
        { // k5 periyot
          vars: { v1: { values: [8, 10, 12, 15, 20] }, l1: { values: [2, 3, 4, 5, 6] }, l2: { values: [1, 1.5, 2, 2.5, 3] }, T: "l1 / v1" },
          where: ["l2 < l1", "abs(T * 100 - round(T * 100)) < 0.000001", "T >= 0.1"],
          answer: "l1 / v1", decimals: 2, unit: "s",
          distractors: ["l2 / v1", "v1 / l1", "l1 * v1", "l1 / (2 * v1)"],
          figure: (v, f) => legen(f, v.l2 / v.l1, { tr: "basamak öncesi", en: "before step", de: "vor der Stufe" }, { tr: "basamak üstü", en: "over step", de: "über Stufe" }, "v₁ = " + f.n(v.v1) + " cm/s, λ₁ = " + f.n(v.l1) + " cm, λ₂ = " + f.n(v.l2) + " cm"),
          text: X((w) => w("Bir leğende suyun tabanında bir basamak vardır. Basamağın solundaki bölgede düzlem dalgalar {v1} cm/s süratle ilerler ve dalga boyu {l1} cm'dir; basamağın üstüne gelince dalga boyu {l2} cm olur. Basamağın üstündeki dalgaların periyodu kaç s'dir?",
            "In a tank there is a step on the bottom under the water. To the left of the step plane waves travel at {v1} cm/s with a wavelength of {l1} cm; over the step the wavelength becomes {l2} cm. What is the period of the waves over the step, in s?",
            "In einer Wanne gibt es unter Wasser eine Stufe am Boden. Links der Stufe laufen ebene Wellen mit {v1} cm/s und einer Wellenlänge von {l1} cm; über der Stufe beträgt die Wellenlänge {l2} cm. Wie groß ist die Periode der Wellen über der Stufe, in s?")),
          steps: X((w) => [
            w("Periyot da frekans gibi kaynağa bağlıdır ve bölge değişince değişmez; ilk bölgeden hesaplanır.", "The period, like the frequency, depends on the source and does not change from region to region; it is calculated from the first region.", "Die Periode hängt wie die Frequenz von der Quelle ab und ändert sich von Bereich zu Bereich nicht; sie wird aus dem ersten Bereich berechnet."),
            w("T = λ₁ / v₁ = {l1} / {v1} = {=l1/v1:2} s.", "T = λ₁ / v₁ = {l1} / {v1} = {=l1/v1:2} s.", "T = λ₁ / v₁ = {l1} / {v1} = {=l1/v1:2} s."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "dalga-legen" (12 | dalga, zor): eğik gelen su dalgasının kırılması — iki adım (sin θ₁ / sin θ₂ = v₁ / v₂ = λ₁ / λ₂) ----------
  {
    // eğik gelen dalga leğeni; s1, s2 = sin θ₁, sin θ₂ (ölçekli çizim), ad: bölge adları, ek: bilinenler/bilinmeyenler
    const kirilma = (f, th1, th2, s1, s2, ad1, ad2, ek, a1, a2) => {
      const s = f.svg(340, 170), l1 = 38;
      s.add(f.suDalgaLegeni({ x: 20, y: 18, w: 300, h: 110, xb: 170, lam1: l1, lam2: Math.round(l1 * s2 / s1 * 10) / 10, aci1: th1, aci2: th2, et1: f.t(ad1), et2: f.t(ad2), normal: true, ok: true, okKalin: true, adAci1: a1, adAci2: a2 }));
      s.add(f.text(170, 156, ek, { cls: "mut", halo: true }));
      return s;
    };
    const AC = { th1: { values: [37, 53] }, th2: { values: [30, 37] }, s1: "if(th1 == 53, 0.8, 0.6)", s2: "if(th2 == 37, 0.6, 0.5)" };
    const AW = "th2 < th1";
    QB.add({
      id: "fiz12-dalga-legen-kirilma-hiz", subject: "fizik", topic: "dalga", grade: 12, level: 3,
      aile: "dalga-legen",
      unit: "cm/s", decimals: 1,
      scenarios: [
        { // k1 f, λ₁ → v₁; sonra v₂
          vars: Object.assign({ f: { values: [4, 5, 8, 10] }, l1: { values: [2, 3, 4, 5] } }, AC), where: [AW, "abs(f * l1 * s2 / s1 * 10 - round(f * l1 * s2 / s1 * 10)) < 0.000001"],
          answer: "f * l1 * s2 / s1", decimals: 1, unit: "cm/s",
          distractors: ["f * l1 * s1 / s2", "f * l1", "f * l1 * (th2 / th1)", "f * l1 * s2"],
          figure: (v, f) => kirilma(f, v.th1, v.th2, v.s1, v.s2, { tr: "derin", en: "deep", de: "tief" }, { tr: "sığ", en: "shallow", de: "flach" }, "f = " + f.n(v.f) + " Hz, λ₁ = " + f.n(v.l1) + " cm, θ₁ = " + f.n(v.th1) + "°, θ₂ = " + f.n(v.th2) + "°", "θ₁", "θ₂"),
          text: X((w) => w("Bir dalga leğeninde {f} Hz frekanslı düzlem su dalgaları, derin bölgede {l1} cm dalga boyuyla ilerliyor ve derin–sığ bölge sınırına normalle {th1}° açı yaparak geliyor. Dalgalar sığ bölgede normalle {th2}° açı yapacak biçimde kırılıyor. Sığ bölgedeki dalgaların sürati kaç cm/s'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
            "In a ripple tank plane water waves of frequency {f} Hz travel in the deep part with a wavelength of {l1} cm and strike the deep–shallow boundary at an angle of {th1}° to the normal. In the shallow part the waves are refracted so that they make an angle of {th2}° with the normal. What is the speed of the waves in the shallow part, in cm/s? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
            "In einer Wellenwanne laufen ebene Wasserwellen der Frequenz {f} Hz im tiefen Teil mit einer Wellenlänge von {l1} cm und treffen unter einem Winkel von {th1}° zur Normalen auf die Grenze zwischen tiefem und flachem Teil. Im flachen Teil werden die Wellen so gebrochen, dass sie einen Winkel von {th2}° mit der Normalen bilden. Wie groß ist die Geschwindigkeit der Wellen im flachen Teil, in cm/s? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("1. adım: Derin bölgede sürat v₁ = f·λ₁ = {f} · {l1} = {=f*l1:0} cm/s.", "Step 1: speed in the deep part v₁ = f·λ₁ = {f} · {l1} = {=f*l1:0} cm/s.", "Schritt 1: Geschwindigkeit im tiefen Teil v₁ = f·λ₁ = {f} · {l1} = {=f*l1:0} cm/s."),
            w("2. adım: Kırılma: sin θ₁ / sin θ₂ = v₁ / v₂ → v₂ = v₁·sin θ₂ / sin θ₁ = {=f*l1:0} · {s2} / {s1} = {=f*l1*s2/s1:1} cm/s.", "Step 2: refraction: sin θ₁ / sin θ₂ = v₁ / v₂ → v₂ = v₁·sin θ₂ / sin θ₁ = {=f*l1:0} · {s2} / {s1} = {=f*l1*s2/s1:1} cm/s.", "Schritt 2: Brechung: sin θ₁ / sin θ₂ = v₁ / v₂ → v₂ = v₁·sin θ₂ / sin θ₁ = {=f*l1:0} · {s2} / {s1} = {=f*l1*s2/s1:1} cm/s."),
          ]),
        },
        { // k2 v₁ ve f → λ₂
          vars: Object.assign({ v1: { values: [12, 16, 20, 24, 30] }, f: { values: [4, 5, 6, 8, 10] } }, AC), where: [AW, "abs(v1 * s2 / s1 / f * 10 - round(v1 * s2 / s1 / f * 10)) < 0.000001", "abs(v1 / f * 10 - round(v1 / f * 10)) < 0.000001"],
          answer: "v1 * s2 / s1 / f", decimals: 1, unit: "cm",
          distractors: ["v1 * s1 / s2 / f", "v1 / f", "v1 * s2 / s1", "v1 * s2 * f / s1"],
          figure: (v, f) => kirilma(f, v.th1, v.th2, v.s1, v.s2, { tr: "derin kısım", en: "deep part", de: "tiefer Teil" }, { tr: "kum bankı", en: "sand bar", de: "Sandbank" }, "v₁ = " + f.n(v.v1) + " cm/s, f = " + f.n(v.f) + " Hz, θ₁ = " + f.n(v.th1) + "°, θ₂ = " + f.n(v.th2) + "°", "θ₁", "θ₂"),
          text: X((w) => w("Bir kıyı modelinde, derin bölgede {v1} cm/s süratle ilerleyen düzlem dalgalar kum bankı bölgesine normalle {th1}° açı yaparak giriyor ve normalle {th2}° açı yapacak biçimde kırılıyor. Dalgaları üreten kaynağın frekansı {f} Hz olduğuna göre kum bankı bölgesindeki dalga boyu kaç cm'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
            "In a coast model, plane waves travelling at {v1} cm/s in the deep part enter the sand-bar region at an angle of {th1}° to the normal and are refracted so that they make an angle of {th2}° with the normal. If the frequency of the source is {f} Hz, what is the wavelength in the sand-bar region, in cm? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
            "In einem Küstenmodell laufen ebene Wellen im tiefen Teil mit {v1} cm/s und treten unter einem Winkel von {th1}° zur Normalen in den Sandbankbereich ein; sie werden so gebrochen, dass sie einen Winkel von {th2}° mit der Normalen bilden. Wenn die Frequenz der Quelle {f} Hz beträgt, wie groß ist die Wellenlänge im Sandbankbereich, in cm? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("1. adım: Kırılma yasası: v₂ = v₁·sin θ₂ / sin θ₁ = {v1} · {s2} / {s1} = {=v1*s2/s1:1} cm/s.", "Step 1: law of refraction: v₂ = v₁·sin θ₂ / sin θ₁ = {v1} · {s2} / {s1} = {=v1*s2/s1:1} cm/s.", "Schritt 1: Brechungsgesetz: v₂ = v₁·sin θ₂ / sin θ₁ = {v1} · {s2} / {s1} = {=v1*s2/s1:1} cm/s."),
            w("2. adım: Frekans değişmediğinden λ₂ = v₂ / f = {=v1*s2/s1:1} / {f} = {=v1*s2/s1/f:1} cm.", "Step 2: since the frequency does not change, λ₂ = v₂ / f = {=v1*s2/s1:1} / {f} = {=v1*s2/s1/f:1} cm.", "Schritt 2: Da sich die Frequenz nicht ändert, ist λ₂ = v₂ / f = {=v1*s2/s1:1} / {f} = {=v1*s2/s1/f:1} cm."),
          ]),
        },
        { // k3 ters: v₂/v₁ oranından sin θ₂ (θ₁ bilinen)
          vars: { th1: { values: [37, 53] }, s1: "if(th1 == 53, 0.8, 0.6)", f: { values: [4, 5, 8, 10] }, l1: { values: [3, 4, 5, 6] }, l2: { values: [1.5, 2, 2.5, 3, 4] }, r: "l2 / l1", s2: "s1 * l2 / l1" },
          where: ["l2 < l1", "abs(s2 * 100 - round(s2 * 100)) < 0.000001", "s2 <= 0.8"],
          answer: "s1 * l2 / l1", decimals: 2, unit: "",
          distractors: ["s1 * l1 / l2", "s1", "l2 / l1", "s1 * (l1 - l2)"],
          figure: (v, f) => kirilma(f, v.th1, Math.round(Math.asin(Math.min(0.99, v.s2)) * 180 / Math.PI), v.s1, v.s2, { tr: "derin", en: "deep", de: "tief" }, { tr: "sığ", en: "shallow", de: "flach" }, "λ₁ = " + f.n(v.l1) + " cm, λ₂ = " + f.n(v.l2) + " cm, θ₁ = " + f.n(v.th1) + "°, θ₂ = ?", "θ₁", "θ₂"),
          text: X((w) => w("Bir leğende düzlem dalgalar derin bölgede {l1} cm dalga boyuyla ilerleyip sınıra normalle {th1}° açı yaparak geliyor. Sığ bölgede dalga boyu {l2} cm ölçülüyor. Dalgaların sığ bölgedeki kırılma açısı θ₂ için sin θ₂ kaçtır? (sin 37° = 0,6; sin 53° = 0,8)",
            "In a tank plane waves travel in the deep part with a wavelength of {l1} cm and strike the boundary at an angle of {th1}° to the normal. In the shallow part the wavelength is measured as {l2} cm. What is sin θ₂ for the angle of refraction θ₂ of the waves in the shallow part? (sin 37° = 0.6; sin 53° = 0.8)",
            "In einer Wanne laufen ebene Wellen im tiefen Teil mit einer Wellenlänge von {l1} cm und treffen unter einem Winkel von {th1}° zur Normalen auf die Grenze. Im flachen Teil wird eine Wellenlänge von {l2} cm gemessen. Wie groß ist sin θ₂ für den Brechungswinkel θ₂ der Wellen im flachen Teil? (sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("1. adım: Frekans sabit olduğundan v₂ / v₁ = λ₂ / λ₁ = {l2} / {l1} = {=l2/l1:3}.", "Step 1: since the frequency is constant, v₂ / v₁ = λ₂ / λ₁ = {l2} / {l1} = {=l2/l1:3}.", "Schritt 1: Da die Frequenz konstant ist, gilt v₂ / v₁ = λ₂ / λ₁ = {l2} / {l1} = {=l2/l1:3}."),
            w("2. adım: sin θ₂ = sin θ₁ · v₂ / v₁ = {s1} · {=l2/l1:3} = {=s1*l2/l1:2}.", "Step 2: sin θ₂ = sin θ₁ · v₂ / v₁ = {s1} · {=l2/l1:3} = {=s1*l2/l1:2}.", "Schritt 2: sin θ₂ = sin θ₁ · v₂ / v₁ = {s1} · {=l2/l1:3} = {=s1*l2/l1:2}."),
          ]),
        },
        { // k4 ters: sığ bölge verilerinden frekans
          vars: Object.assign({ v2: { values: [6, 8, 10, 12, 15] }, l1: { values: [2, 3, 4, 5] } }, AC, { f: "v2 * s1 / s2 / l1" }), where: [AW, "abs(f - round(f)) < 0.000001", "f >= 2", "f <= 12"],
          answer: "v2 * s1 / s2 / l1", decimals: 0, unit: "Hz",
          distractors: ["v2 * s2 / s1 / l1", "v2 / l1", "v2 * s1 / s2", "v2 * l1 * s1 / s2"],
          figure: (v, f) => kirilma(f, v.th1, v.th2, v.s1, v.s2, { tr: "açık havuz", en: "open pool", de: "offenes Becken" }, { tr: "sığ levha", en: "shallow plate", de: "flache Platte" }, "v₂ = " + f.n(v.v2) + " cm/s, λ₁ = " + f.n(v.l1) + " cm, θ₁ = " + f.n(v.th1) + "°, θ₂ = " + f.n(v.th2) + "°", "θ₁", "θ₂"),
          text: X((w) => w("Bir leğende dalgalar sığ levha bölgesinde {v2} cm/s süratle ilerliyor. Açık havuz bölgesinde dalga boyu {l1} cm'dir ve dalgalar sınıra normalle {th1}° açıyla gelip levha bölgesinde normalle {th2}° açı yapacak biçimde kırılıyor. Dalgaları üreten kaynağın frekansı kaç Hz'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
            "In a tank the waves travel in the shallow plate region at {v2} cm/s. In the open-pool region the wavelength is {l1} cm, and the waves strike the boundary at {th1}° to the normal and are refracted so that they make an angle of {th2}° with the normal in the plate region. What is the frequency of the source, in Hz? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
            "In einer Wanne laufen die Wellen im Bereich der flachen Platte mit {v2} cm/s. Im Bereich des offenen Beckens beträgt die Wellenlänge {l1} cm, die Wellen treffen unter {th1}° zur Normalen auf die Grenze und werden so gebrochen, dass sie im Plattenbereich einen Winkel von {th2}° mit der Normalen bilden. Wie groß ist die Frequenz der Quelle, in Hz? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("1. adım: Açık havuzdaki sürat: v₁ = v₂·sin θ₁ / sin θ₂ = {v2} · {s1} / {s2} = {=v2*s1/s2:1} cm/s.", "Step 1: speed in the open pool: v₁ = v₂·sin θ₁ / sin θ₂ = {v2} · {s1} / {s2} = {=v2*s1/s2:1} cm/s.", "Schritt 1: Geschwindigkeit im offenen Becken: v₁ = v₂·sin θ₁ / sin θ₂ = {v2} · {s1} / {s2} = {=v2*s1/s2:1} cm/s."),
            w("2. adım: f = v₁ / λ₁ = {=v2*s1/s2:1} / {l1} = {=v2*s1/s2/l1:0} Hz.", "Step 2: f = v₁ / λ₁ = {=v2*s1/s2:1} / {l1} = {=v2*s1/s2/l1:0} Hz.", "Schritt 2: f = v₁ / λ₁ = {=v2*s1/s2:1} / {l1} = {=v2*s1/s2/l1:0} Hz."),
          ]),
        },
        { // k5 sığ su: v = √(g h) → h₂
          vars: Object.assign({ h1: { values: [16, 32, 36, 64, 72] } }, AC), where: [AW, "abs(h1 * (s2 / s1) * (s2 / s1) * 10 - round(h1 * (s2 / s1) * (s2 / s1) * 10)) < 0.000001"],
          answer: "h1 * (s2 / s1) * (s2 / s1)", decimals: 1, unit: "mm",
          distractors: ["h1 * s2 / s1", "h1 * (s1 / s2) * (s1 / s2)", "h1 * s1 * s1 / (s2 * s2) / 2", "h1 * (s2 / s1) / 2"],
          figure: (v, f) => kirilma(f, v.th1, v.th2, v.s1, v.s2, { tr: "h₁ derinlik", en: "depth h₁", de: "Tiefe h₁" }, { tr: "h₂ derinlik", en: "depth h₂", de: "Tiefe h₂" }, "h₁ = " + f.n(v.h1) + " mm, θ₁ = " + f.n(v.th1) + "°, θ₂ = " + f.n(v.th2) + "°", "θ₁", "θ₂"),
          text: X((w) => w("Bir leğende su derinliği, soldaki bölgede h₁ = {h1} mm iken sağdaki bölgede h₂'dir. Sığ suda dalga sürati v = √(g·h) ile verildiğine göre, dalgalar bölgeler arasındaki sınıra normalle {th1}° açı yaparak geliyor ve normalle {th2}° açı yapacak biçimde kırılıyorsa sağdaki bölgede su derinliği h₂ kaç mm'dir? ({if:th2 == 30|sin 30° = 0,5; |}{if:th1 + th2 != 83|sin 37° = 0,6{if:th1 == 53|; |}|}{if:th1 == 53|sin 53° = 0,8|})",
            "In a tank the water depth is h₁ = {h1} mm in the left region and h₂ in the right region. In shallow water the wave speed is v = √(g·h). If the waves strike the boundary between the regions at {th1}° to the normal and are refracted so that they make an angle of {th2}° with the normal, what is the water depth h₂ in the right region, in mm? ({if:th2 == 30|sin 30° = 0.5; |}{if:th1 + th2 != 83|sin 37° = 0.6{if:th1 == 53|; |}|}{if:th1 == 53|sin 53° = 0.8|})",
            "In einer Wanne beträgt die Wassertiefe im linken Bereich h₁ = {h1} mm und im rechten Bereich h₂. In flachem Wasser ist die Wellengeschwindigkeit v = √(g·h). Treffen die Wellen unter {th1}° zur Normalen auf die Grenze zwischen den Bereichen und werden so gebrochen, dass sie einen Winkel von {th2}° mit der Normalen bilden, wie groß ist die Wassertiefe h₂ im rechten Bereich, in mm? ({if:th2 == 30|sin 30° = 0,5; |}{if:th1 + th2 != 83|sin 37° = 0,6{if:th1 == 53|; |}|}{if:th1 == 53|sin 53° = 0,8|})")),
          steps: X((w) => [
            w("1. adım: Kırılma yasası: v₂ / v₁ = sin θ₂ / sin θ₁ = {s2} / {s1} = {=s2/s1:3}.", "Step 1: law of refraction: v₂ / v₁ = sin θ₂ / sin θ₁ = {s2} / {s1} = {=s2/s1:3}.", "Schritt 1: Brechungsgesetz: v₂ / v₁ = sin θ₂ / sin θ₁ = {s2} / {s1} = {=s2/s1:3}."),
            w("2. adım: v = √(g·h) olduğundan v₂ / v₁ = √(h₂ / h₁) → h₂ = h₁·(v₂/v₁)² = {h1} · {=(s2/s1)*(s2/s1):4} = {=h1*(s2/s1)*(s2/s1):1} mm.", "Step 2: since v = √(g·h), v₂ / v₁ = √(h₂ / h₁) → h₂ = h₁·(v₂/v₁)² = {h1} · {=(s2/s1)*(s2/s1):4} = {=h1*(s2/s1)*(s2/s1):1} mm.", "Schritt 2: Da v = √(g·h) ist, gilt v₂ / v₁ = √(h₂ / h₁) → h₂ = h₁·(v₂/v₁)² = {h1} · {=(s2/s1)*(s2/s1):4} = {=h1*(s2/s1)*(s2/s1):1} mm."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "dalga-legen" (12 | dalga, açık uçlu): dalga leğeninde kırılma — sürat, dalga boyu ve açıklama, çok maddeli yazılı ----------
  {
    const kir = (f, v, ad1, ad2) => {
      const s = f.svg(340, 170), l1 = 38;
      s.add(f.suDalgaLegeni({ x: 20, y: 18, w: 300, h: 110, xb: 170, lam1: l1, lam2: Math.round(l1 * v.s2 / v.s1 * 10) / 10, aci1: v.th1, aci2: v.th2, et1: f.t(ad1), et2: f.t(ad2), normal: true, ok: true, okKalin: true, adAci1: "θ₁", adAci2: "θ₂" }));
      s.add(f.text(170, 156, "f = " + f.n(v.f) + " Hz, λ₁ = " + f.n(v.l1) + " cm, θ₁ = " + f.n(v.th1) + "°, θ₂ = " + f.n(v.th2) + "°", { cls: "mut", halo: true }));
      return s;
    };
    const V = (F, L) => ({ f: { values: F }, l1: { values: L }, th1: { values: [37, 53] }, th2: { values: [30, 37] }, s1: "if(th1 == 53, 0.8, 0.6)", s2: "if(th2 == 37, 0.6, 0.5)" });
    const WH = ["th2 < th1", "abs(f * l1 * s2 / s1 * 10 - round(f * l1 * s2 / s1 * 10)) < 0.000001", "abs(l1 * s2 / s1 * 10 - round(l1 * s2 / s1 * 10)) < 0.000001"];
    QB.add({
      id: "fiz12-dalga-legen-yazili", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-legen",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "cm/s", answer: "f * l1", decimals: 0,
          text: L3("Derin bölgedeki dalgaların sürati kaç cm/s'dir?", "What is the speed of the waves in the deep region, in cm/s?", "Wie groß ist die Geschwindigkeit der Wellen im tiefen Bereich, in cm/s?"),
          solution: L3("v₁ = f·λ₁ = {f} · {l1} = {=f*l1:0} cm/s.", "v₁ = f·λ₁ = {f} · {l1} = {=f*l1:0} cm/s.", "v₁ = f·λ₁ = {f} · {l1} = {=f*l1:0} cm/s.") },
        { kind: "number", points: 3, unit: "cm/s", answer: "f * l1 * s2 / s1", decimals: 1,
          partial: [{ points: 1, text: L3("Kırılma yasasını yazar: sin θ₁ / sin θ₂ = v₁ / v₂.", "Writes the law of refraction: sin θ₁ / sin θ₂ = v₁ / v₂.", "Schreibt das Brechungsgesetz: sin θ₁ / sin θ₂ = v₁ / v₂.") }],
          text: L3("Sığ bölgedeki dalgaların sürati kaç cm/s'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)", "What is the speed of the waves in the shallow region, in cm/s? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)", "Wie groß ist die Geschwindigkeit der Wellen im flachen Bereich, in cm/s? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)"),
          solution: L3("v₂ = v₁·sin θ₂ / sin θ₁ = {=f*l1:0} · {s2} / {s1} = {=f*l1*s2/s1:1} cm/s.", "v₂ = v₁·sin θ₂ / sin θ₁ = {=f*l1:0} · {s2} / {s1} = {=f*l1*s2/s1:1} cm/s.", "v₂ = v₁·sin θ₂ / sin θ₁ = {=f*l1:0} · {s2} / {s1} = {=f*l1*s2/s1:1} cm/s.") },
        { kind: "number", points: 2, unit: "cm", answer: "l1 * s2 / s1", decimals: 1,
          text: L3("Sığ bölgedeki dalga boyu kaç cm'dir?", "What is the wavelength in the shallow region, in cm?", "Wie groß ist die Wellenlänge im flachen Bereich, in cm?"),
          solution: L3("Frekans değişmez: λ₂ = v₂ / f = {=f*l1*s2/s1:1} / {f} = {=l1*s2/s1:1} cm.", "The frequency does not change: λ₂ = v₂ / f = {=f*l1*s2/s1:1} / {f} = {=l1*s2/s1:1} cm.", "Die Frequenz ändert sich nicht: λ₂ = v₂ / f = {=f*l1*s2/s1:1} / {f} = {=l1*s2/s1:1} cm.") },
        { kind: "text", points: 3,
          text: L3("Dalgalar derin bölgeden sığ bölgeye geçerken frekansın neden değişmediğini, sürat ve dalga boyunun neden azaldığını ve dalga yönünün normale göre nasıl değiştiğini açıklayınız.", "Explain why the frequency does not change when the waves pass from the deep to the shallow region, why the speed and wavelength decrease, and how the direction of the waves changes relative to the normal.", "Erkläre, warum sich die Frequenz beim Übergang der Wellen vom tiefen in den flachen Bereich nicht ändert, warum Geschwindigkeit und Wellenlänge abnehmen und wie sich die Richtung der Wellen bezüglich der Normalen ändert."),
          model: L3("Frekansı dalgaları üreten kaynak belirler ({f} Hz); sınırdaki her nokta gelen dalgayla aynı sıklıkta titreşir, bu yüzden ortam değişince frekans değişmez. Sığ suda dalga sürati azalır (v₁ = {=f*l1:0} cm/s → v₂ = {=f*l1*s2/s1:1} cm/s); λ = v / f olduğundan frekans sabitken dalga boyu da aynı oranda küçülür ({l1} cm → {=l1*s2/s1:1} cm). Dalga cepheleri sınırda yavaşlayan kısımda geride kaldığından yayılma doğrultusu normale yaklaşır (θ₂ = {th2}° < θ₁ = {th1}°).", "The source producing the waves sets the frequency ({f} Hz); every point on the boundary vibrates at the same rate as the incoming wave, so the frequency does not change with the medium. In shallow water the wave speed decreases (v₁ = {=f*l1:0} cm/s → v₂ = {=f*l1*s2/s1:1} cm/s); since λ = v / f, with constant frequency the wavelength shrinks in the same ratio ({l1} cm → {=l1*s2/s1:1} cm). The parts of the wave fronts that enter the slower region first lag behind, so the direction of propagation bends towards the normal (θ₂ = {th2}° < θ₁ = {th1}°).", "Die Frequenz wird von der Quelle bestimmt ({f} Hz); jeder Punkt der Grenzfläche schwingt im Takt der ankommenden Welle, daher ändert sich die Frequenz beim Mediumwechsel nicht. In flachem Wasser nimmt die Wellengeschwindigkeit ab (v₁ = {=f*l1:0} cm/s → v₂ = {=f*l1*s2/s1:1} cm/s); wegen λ = v / f schrumpft die Wellenlänge bei konstanter Frequenz im selben Verhältnis ({l1} cm → {=l1*s2/s1:1} cm). Die Teile der Wellenfronten, die zuerst in den langsameren Bereich eintreten, bleiben zurück, sodass die Ausbreitungsrichtung zur Normalen hin gebrochen wird (θ₂ = {th2}° < θ₁ = {th1}°)."),
          rubric: [
            { points: 1, text: L3("Frekansın kaynağa bağlı olduğunu ve değişmediğini belirtir.", "States that the frequency depends on the source and does not change.", "Gibt an, dass die Frequenz von der Quelle abhängt und sich nicht ändert.") },
            { points: 1, text: L3("Sığ suda sürat azaldığından λ = v / f ile dalga boyunun da azaldığını söyler.", "Says that the speed decreases in shallow water and, by λ = v / f, the wavelength decreases too.", "Sagt, dass die Geschwindigkeit in flachem Wasser abnimmt und nach λ = v / f auch die Wellenlänge abnimmt.") },
            { points: 1, text: L3("Dalganın normale yaklaşacak biçimde kırıldığını belirtir (θ₂ < θ₁).", "States that the wave is refracted towards the normal (θ₂ < θ₁).", "Gibt an, dass die Welle zur Normalen hin gebrochen wird (θ₂ < θ₁).") },
          ] },
      ],
      scenarios: [
        { // k1 laboratuvar leğeni
          vars: V([4, 5, 8, 10], [2, 3, 4, 5, 6]), where: WH,
          figure: (v, f) => kir(f, v, { tr: "derin", en: "deep", de: "tief" }, { tr: "sığ", en: "shallow", de: "flach" }),
          text: X((w) => w("Bir dalga leğeninde frekansı {f} Hz olan bir kaynak, derin bölgede dalga boyu {l1} cm olan düzlem su dalgaları üretiyor. Dalgalar derin–sığ bölge sınırına normalle {th1}° açı yaparak geliyor ve sığ bölgede normalle {th2}° açı yapacak biçimde kırılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a ripple tank a source of frequency {f} Hz produces plane water waves with a wavelength of {l1} cm in the deep region. The waves strike the deep–shallow boundary at an angle of {th1}° to the normal and are refracted in the shallow region so that they make an angle of {th2}° with the normal. Answer the following questions.",
            "In einer Wellenwanne erzeugt eine Quelle der Frequenz {f} Hz im tiefen Bereich ebene Wasserwellen mit einer Wellenlänge von {l1} cm. Die Wellen treffen unter einem Winkel von {th1}° zur Normalen auf die Grenze zwischen tiefem und flachem Bereich und werden im flachen Bereich so gebrochen, dass sie einen Winkel von {th2}° mit der Normalen bilden. Beantworte die folgenden Fragen.")),
        },
        { // k2 limanın dalgakıranı / sığlık
          vars: V([2, 4, 5, 8], [3, 4, 5, 6]), where: WH,
          figure: (v, f) => kir(f, v, { tr: "açık deniz", en: "open sea", de: "offene See" }, { tr: "sığlık", en: "shoal", de: "Untiefe" }),
          text: X((w) => w("Bir liman modelinde, açık deniz bölgesinde dalga boyu {l1} cm olan ve {f} Hz frekansla üretilen düzlem dalgalar sığlık bölgesine normalle {th1}° açıyla giriyor ve sığlıkta normalle {th2}° açı yapacak biçimde kırılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a harbour model, plane waves produced at a frequency of {f} Hz with a wavelength of {l1} cm in the open-sea region enter the shoal region at an angle of {th1}° to the normal and are refracted in the shoal so that they make an angle of {th2}° with the normal. Answer the following questions.",
            "In einem Hafenmodell treten ebene Wellen, die mit einer Frequenz von {f} Hz erzeugt werden und im Bereich der offenen See eine Wellenlänge von {l1} cm haben, unter einem Winkel von {th1}° zur Normalen in den Untiefenbereich ein und werden dort so gebrochen, dass sie einen Winkel von {th2}° mit der Normalen bilden. Beantworte die folgenden Fragen.")),
        },
        { // k3 cam levha
          vars: V([5, 6, 8, 10], [2, 3, 4, 5]), where: WH,
          figure: (v, f) => kir(f, v, { tr: "açık su", en: "open water", de: "offenes Wasser" }, { tr: "levha üstü", en: "over plate", de: "über Platte" }),
          text: X((w) => w("Bir dalga leğeninde suyun içine konulan cam bir levha, levhanın üstündeki bölgeyi sığ yapıyor. Frekansı {f} Hz olan düzlem dalgaların açık sudaki dalga boyu {l1} cm'dir; dalgalar levhaya normalle {th1}° açıyla geliyor ve levhanın üstünde normalle {th2}° açı yapıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A glass plate placed in the water of a ripple tank makes the region above the plate shallow. Plane waves of frequency {f} Hz have a wavelength of {l1} cm in the open water; the waves approach the plate at an angle of {th1}° to the normal and make an angle of {th2}° with the normal above the plate. Answer the following questions.",
            "Eine in das Wasser einer Wellenwanne gelegte Glasplatte macht den Bereich über der Platte flach. Ebene Wellen der Frequenz {f} Hz haben im offenen Wasser eine Wellenlänge von {l1} cm; die Wellen treffen unter einem Winkel von {th1}° zur Normalen auf die Platte und bilden über der Platte einen Winkel von {th2}° mit der Normalen. Beantworte die folgenden Fragen.")),
        },
        { // k4 nehir ağzı / kum şeridi
          vars: V([2, 4, 5, 10], [2, 4, 5, 6]), where: WH,
          figure: (v, f) => kir(f, v, { tr: "derin nehir", en: "deep river", de: "tiefer Fluss" }, { tr: "kum şeridi", en: "sand strip", de: "Sandstreifen" }),
          text: X((w) => w("Bir nehir modelinde, derin kısımda dalga boyu {l1} cm olan ve {f} Hz frekansla üretilen düzlem su dalgaları, kum şeridine normalle {th1}° açıyla çarpıyor ve şeritte normalle {th2}° açı yapacak biçimde kırılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a river model, plane water waves produced at a frequency of {f} Hz with a wavelength of {l1} cm in the deep part strike the sand strip at an angle of {th1}° to the normal and are refracted on the strip so that they make an angle of {th2}° with the normal. Answer the following questions.",
            "In einem Flussmodell treffen ebene Wasserwellen, die mit einer Frequenz von {f} Hz erzeugt werden und im tiefen Teil eine Wellenlänge von {l1} cm haben, unter einem Winkel von {th1}° zur Normalen auf den Sandstreifen und werden dort so gebrochen, dass sie einen Winkel von {th2}° mit der Normalen bilden. Beantworte die folgenden Fragen.")),
        },
        { // k5 havuz basamağı
          vars: V([4, 5, 6, 8, 10], [2, 3, 4, 6]), where: WH,
          figure: (v, f) => kir(f, v, { tr: "derin havuz", en: "deep pool", de: "tiefes Becken" }, { tr: "basamak", en: "step", de: "Stufe" }),
          text: X((w) => w("Bir deney havuzunun tabanında bir basamak vardır; basamağın üstünde su sığdır. Havuzun derin kısmında frekansı {f} Hz olan düzlem dalgaların dalga boyu {l1} cm'dir. Dalgalar basamağa normalle {th1}° açıyla geliyor ve basamağın üstünde normalle {th2}° açı yapacak biçimde kırılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "There is a step on the bottom of a test pool; the water above the step is shallow. In the deep part of the pool plane waves of frequency {f} Hz have a wavelength of {l1} cm. The waves approach the step at an angle of {th1}° to the normal and are refracted above the step so that they make an angle of {th2}° with the normal. Answer the following questions.",
            "Am Boden eines Versuchsbeckens gibt es eine Stufe; über der Stufe ist das Wasser flach. Im tiefen Teil des Beckens haben ebene Wellen der Frequenz {f} Hz eine Wellenlänge von {l1} cm. Die Wellen treffen unter einem Winkel von {th1}° zur Normalen auf die Stufe und werden über der Stufe so gebrochen, dass sie einen Winkel von {th2}° mit der Normalen bilden. Beantworte die folgenden Fragen.")),
        },
      ],
    });
  }

  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
