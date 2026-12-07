// FİZİK · çembersel hareket (12. sınıf eski program; Maarif 11) — kolay kalıplar (K14 parti 12, aile-15, 2026-12-07).
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile15-cembersel.js) yeniden hesaplar. π = 3 (metinde belirtilir).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  // dönme yönünü gösteren yay + ok başı (saat yönü; merkez (cx, cy), yarıçap r, a0 → a1 derece)
  const donOk = (f, cx, cy, r, a0 = -160, a1 = -30) => {
    const R = Math.PI / 180, p = (a) => [cx + r * Math.cos(a * R), cy + r * Math.sin(a * R)], [x0, y0] = p(a0), [x1, y1] = p(a1);
    const tx = -Math.sin(a1 * R), ty = Math.cos(a1 * R), nx = -ty, ny = tx;
    return f.path(`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, "ln") +
      f.poly([[x1 + tx * 7, y1 + ty * 7], [x1 + nx * 4, y1 + ny * 4], [x1 - nx * 4, y1 - ny * 4]], "fill");
  };

  // ---------- fiz12-cembersel-acisal-hiz-kolay: ω = 2π·f, f = devir/dakika ÷ 60 (π = 3) ----------
  { // aile cembersel-acisal-hiz
    const nEt = (f, v) => "n = " + f.n(v.rpm) + FC(f, " dev/dk", " rpm", " U/min");
    const figs = {
      1: (v, f) => { // çamaşır makinesi tamburu (önden)
        const s = f.svg(340, 216);
        s.add(f.rect(80, 8, 180, 184, "obj", 8), f.rect(96, 18, 50, 12, "thin", 3), f.circle(170, 108, 62), f.circle(170, 108, 50, "thin"), f.circle(150, 120, 6, "ghost"), f.circle(190, 130, 6, "ghost"), f.circle(176, 90, 6, "ghost"), donOk(f, 170, 108, 40, -170, -20), f.text(170, 207, nEt(f, v), { halo: true }));
        return s;
      },
      2: (v, f) => { // CD / disk sürücü
        const s = f.svg(340, 200);
        s.add(f.circle(170, 96, 74), f.circle(170, 96, 16, "thin"), f.circle(170, 96, 3, "dot"), f.circle(170, 96, 58, "thin"), donOk(f, 170, 96, 40, -170, -20), f.text(170, 188, nEt(f, v), { halo: true }));
        return s;
      },
      3: (v, f) => { // rüzgâr türbini
        const s = f.svg(340, 220), cx = 170, cy = 80, R = Math.PI / 180;
        s.add(f.poly([[cx - 6, 210], [cx + 6, 210], [cx + 3, cy], [cx - 3, cy]], "obj"), f.ground(110, 230, 210));
        [90, 210, 330].forEach((a) => { const x = cx + 62 * Math.cos(a * R - 0), y = cy - 62 * Math.sin(a * R); const nx = -Math.sin(a * R) * 6, ny = -Math.cos(a * R) * 6; s.add(f.poly([[cx, cy], [x + nx, y + ny], [x - nx, y - ny]], "obj")); });
        s.add(f.circle(cx, cy, 7), donOk(f, cx, cy, 72, 100, 160), f.text(280, 40, nEt(f, v), { halo: true }));
        return s;
      },
      4: (v, f) => { // dönme dolap
        const s = f.svg(340, 220), cx = 170, cy = 100, R = Math.PI / 180;
        s.add(f.circle(cx, cy, 78), f.circle(cx, cy, 5, "dot"), f.line(cx, cy, cx - 50, 206, "thin"), f.line(cx, cy, cx + 50, 206, "thin"), f.ground(110, 230, 206));
        for (let i = 0; i < 8; i++) { const a = i * 45 * R; s.add(f.line(cx, cy, cx + 78 * Math.cos(a), cy + 78 * Math.sin(a), "thin"), f.circle(cx + 78 * Math.cos(a), cy + 78 * Math.sin(a), 6, "ghost")); }
        s.add(donOk(f, cx, cy, 30, -170, -20), f.text(284, 30, nEt(f, v), { halo: true }));
        return s;
      },
      5: (v, f) => { // masa fanı: pervane + koruma
        const s = f.svg(340, 200), cx = 170, cy = 96, R = Math.PI / 180;
        s.add(f.circle(cx, cy, 76, "thin"));
        [0, 90, 180, 270].forEach((a) => { const x = cx + 62 * Math.cos(a * R), y = cy + 62 * Math.sin(a * R), nx = -Math.sin(a * R) * 14, ny = Math.cos(a * R) * 14; s.add(f.poly([[cx, cy], [x + nx, y + ny], [x + nx / 3, y + ny / 3 - 0], [cx, cy]], "obj")); });
        s.add(f.circle(cx, cy, 8), donOk(f, cx, cy, 36, -170, -20), f.text(170, 188, nEt(f, v), { halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-acisal-hiz-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-acisal-hiz",
      answer: "rpm / 10", unit: "rad/s",
      where: [ex("rpm / 10", 1)],
      distractors: ["rpm / 60", "6 * rpm", "rpm / 20", "rpm"],
      steps: X((w) => [
        w("Dakikadaki devir sayısını saniyeye çevir: f = {rpm}/60 = {=rpm/60:2} Hz.", "Convert the revolutions per minute to per second: f = {rpm}/60 = {=rpm/60:2} Hz.", "Rechne die Umdrehungen pro Minute auf pro Sekunde um: f = {rpm}/60 = {=rpm/60:2} Hz."),
        w("ω = 2π·f = 2 · 3 · {=rpm/60:2} = {=rpm/10:1} rad/s.", "ω = 2π·f = 2 · 3 · {=rpm/60:2} = {=rpm/10:1} rad/s.", "ω = 2π·f = 2 · 3 · {=rpm/60:2} = {=rpm/10:1} rad/s.")]),
      scenarios: [
        { // k1: çamaşır makinesi
          vars: { rpm: { values: [600, 800, 1000, 1200] } }, figure: figs[1],
          text: X((w) => w("Bir çamaşır makinesinin tamburu sıkma sırasında dakikada {rpm} devir yapıyor. Tamburun açısal hızı kaç rad/s'dir? (π = 3)",
            "The drum of a washing machine makes {rpm} revolutions per minute during spinning. What is the angular velocity of the drum, in rad/s? (π = 3)",
            "Die Trommel einer Waschmaschine macht beim Schleudern {rpm} Umdrehungen pro Minute. Wie groß ist die Winkelgeschwindigkeit der Trommel, in rad/s? (π = 3)")),
        },
        { // k2: CD
          vars: { rpm: { values: [300, 400, 500, 600] } }, figure: figs[2],
          text: X((w) => w("Bir CD çalar, diski dakikada {rpm} devirle döndürüyor. Diskin açısal hızı kaç rad/s'dir? (π = 3)",
            "A CD player spins a disc at {rpm} revolutions per minute. What is the angular velocity of the disc, in rad/s? (π = 3)",
            "Ein CD-Spieler dreht eine Disc mit {rpm} Umdrehungen pro Minute. Wie groß ist die Winkelgeschwindigkeit der Disc, in rad/s? (π = 3)")),
        },
        { // k3: rüzgâr türbini
          vars: { rpm: { values: [10, 15, 20, 30] } }, figure: figs[3],
          text: X((w) => w("Bir rüzgâr türbininin kanatları dakikada {rpm} devir yapıyor. Kanatların açısal hızı kaç rad/s'dir? (π = 3)",
            "The blades of a wind turbine make {rpm} revolutions per minute. What is the angular velocity of the blades, in rad/s? (π = 3)",
            "Die Rotorblätter einer Windkraftanlage machen {rpm} Umdrehungen pro Minute. Wie groß ist die Winkelgeschwindigkeit der Blätter, in rad/s? (π = 3)")),
        },
        { // k4: dönme dolap
          vars: { rpm: { values: [1, 2, 3, 5] } }, figure: figs[4],
          text: X((w) => w("Bir lunaparktaki dönme dolap dakikada {rpm} tam tur atıyor. Dolabın açısal hızı kaç rad/s'dir? (π = 3)",
            "A Ferris wheel at an amusement park completes {rpm} full turns per minute. What is the angular velocity of the wheel, in rad/s? (π = 3)",
            "Ein Riesenrad auf einem Rummelplatz macht {rpm} volle Umdrehungen pro Minute. Wie groß ist die Winkelgeschwindigkeit des Rades, in rad/s? (π = 3)")),
        },
        { // k5: masa fanı
          vars: { rpm: { values: [900, 1200, 1500, 1800] } }, figure: figs[5],
          text: X((w) => w("Bir masa fanının pervanesi dakikada {rpm} devir yapıyor. Pervanenin açısal hızı kaç rad/s'dir? (π = 3)",
            "The propeller of a desk fan makes {rpm} revolutions per minute. What is the angular velocity of the propeller, in rad/s? (π = 3)",
            "Der Propeller eines Tischventilators macht {rpm} Umdrehungen pro Minute. Wie groß ist die Winkelgeschwindigkeit des Propellers, in rad/s? (π = 3)")),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-merkezcil-ivme-kolay: a = ω²·r ----------
  { // aile cembersel-merkezcil-ivme
    const wEt = (f, v) => "ω = " + f.n(v.omega) + " rad/s";
    const rEt = (f, v) => "r = " + f.n(v.r) + " m";
    const figs = {
      1: (v, f) => { // sapan: ip ucundaki taş yatay çember çiziyor (üstten)
        const s = f.svg(340, 214), cx = 170, cy = 100, Rp = 70;
        s.add(f.circle(cx, cy, Rp, "dash"), f.circle(cx, cy, 3, "dot"), f.line(cx, cy, cx + Rp, cy), f.circle(cx + Rp, cy, 8), f.text(cx + Rp / 2, cy - 12, rEt(f, v), { halo: true }), donOk(f, cx, cy, Rp + 14, -110, -40), f.text(170, 190, wEt(f, v), { halo: true }));
        s.add(f.text(170, 207, FC(f, "üstten görünüş (yarıçap ölçekli değil)", "top view (radius not to scale)", "Draufsicht (Radius nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // atlıkarınca: üstten, çocuk kenarda
        const s = f.svg(340, 214), cx = 170, cy = 100, Rp = 76;
        s.add(f.circle(cx, cy, Rp), f.circle(cx, cy, 4, "dot"), f.line(cx, cy, cx + Rp * 0.7, cy - Rp * 0.7, "thin"), f.circle(cx + Rp * 0.7, cy - Rp * 0.7, 8), f.text(cx + 46, cy - 6, rEt(f, v), { halo: true, a: "start" }), donOk(f, cx, cy, Rp + 14, 100, 170), f.text(250, 40, wEt(f, v), { halo: true, a: "start" }));
        s.add(f.text(170, 207, FC(f, "üstten görünüş (yarıçap ölçekli değil)", "top view (radius not to scale)", "Draufsicht (Radius nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // santrifüj: rotor + iki tüp
        const s = f.svg(340, 214), cx = 170, cy = 100;
        s.add(f.circle(cx, cy, 70, "thin"), f.rect(cx - 66, cy - 6, 132, 12, "obj", 3), f.circle(cx, cy, 5, "dot"), f.dimH(cx, cx + 66, cy + 30, rEt(f, v), false, true), donOk(f, cx, cy, 84, -120, -50), f.text(170, 190, wEt(f, v), { halo: true }));
        s.add(f.text(170, 207, FC(f, "santrifüj rotoru (üstten, ölçekli değil)", "centrifuge rotor (top view, not to scale)", "Zentrifugenrotor (Draufsicht, nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // çamaşır tamburu kesiti: çamaşır kenara yapışmış
        const s = f.svg(340, 214), cx = 170, cy = 100, Rp = 72;
        s.add(f.circle(cx, cy, Rp), f.circle(cx, cy, 4, "dot"), f.line(cx, cy, cx - Rp * 0.7, cy + Rp * 0.7), f.circle(cx - Rp * 0.7 + 4, cy + Rp * 0.7 - 4, 8, "ghost"), f.text(cx + 6, cy + 30, rEt(f, v), { halo: true, a: "start" }), donOk(f, cx, cy, 40, -170, -20), f.text(170, 190, wEt(f, v), { halo: true }));
        s.add(f.text(170, 207, FC(f, "tambur kesiti (yarıçap ölçekli değil)", "drum cross-section (radius not to scale)", "Trommelquerschnitt (Radius nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // zincirli salıncak atraksiyonu: yandan
        const s = f.svg(340, 220), cx = 150, yT = 24;
        s.add(f.line(cx, yT, cx, 190, "ln thick"), f.ground(60, 250, 190), f.line(cx - 30, yT, cx + 30, yT, "ln thick"), f.line(cx + 30, yT, cx + 118, 128), f.rect(cx + 108, 128, 20, 8, "obj", 2), f.line(cx, 150, cx + 118, 150, "dash"), f.dimH(cx, cx + 118, 168, rEt(f, v), false, true), f.text(cx + 118, 112, FC(f, "koltuk", "seat", "Sitz"), { halo: true }), f.text(260, 60, wEt(f, v), { halo: true }));
        s.add(f.text(170, 212, FC(f, "(ölçekli değil)", "(not to scale)", "(nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-merkezcil-ivme-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-merkezcil-ivme",
      answer: "omega * omega * r", unit: "m/s²",
      distractors: ["omega * r", "omega * omega", "omega * r * r", "omega * omega * r / 2"],
      steps: X((w) => [
        w("Açısal hız ve yarıçap bilinirken merkezcil ivme a = ω²·r bağıntısıyla bulunur.", "With the angular velocity and radius known, the centripetal acceleration is a = ω²·r.", "Sind Winkelgeschwindigkeit und Radius bekannt, ergibt sich die Zentripetalbeschleunigung aus a = ω²·r."),
        w("a = ({omega})² · {r} = {=omega*omega*r:2} m/s².", "a = ({omega})² · {r} = {=omega*omega*r:2} m/s².", "a = ({omega})² · {r} = {=omega*omega*r:2} m/s².")]),
      scenarios: [
        { // k1: sapan
          vars: { omega: { values: [6, 8, 10, 12] }, r: { values: [0.5, 0.8, 1.2] } }, where: [ex("omega * omega * r", 2), "omega != r", "omega != 1"], figure: figs[1],
          text: X((w) => w("Bir çoban, ucuna taş bağlı ipi başının üstünde yatay düzlemde sabit açısal hızla döndürüyor; taş yarıçapı {r} m olan çemberde ω = {omega} rad/s ile dönüyor. Taşın merkezcil ivmesi kaç m/s²'dir?",
            "A shepherd whirls a stone tied to a rope in a horizontal plane above his head at constant angular velocity; the stone moves on a circle of radius {r} m with ω = {omega} rad/s. What is the centripetal acceleration of the stone, in m/s²?",
            "Ein Hirte schleudert einen an einem Seil befestigten Stein über seinem Kopf in einer waagerechten Ebene mit konstanter Winkelgeschwindigkeit; der Stein bewegt sich auf einem Kreis mit dem Radius {r} m mit ω = {omega} rad/s. Wie groß ist die Zentripetalbeschleunigung des Steins, in m/s²?")),
        },
        { // k2: atlıkarınca
          vars: { omega: { values: [0.5, 1.5, 2, 3] }, r: { values: [2, 3, 4] } }, where: [ex("omega * omega * r", 2), "omega != r"], figure: figs[2],
          text: X((w) => w("Bir atlıkarıncanın kenarında, dönme eksenine {r} m uzaklıkta duran bir çocuk platformla birlikte ω = {omega} rad/s sabit açısal hızla dönüyor. Çocuğun merkezcil ivmesi kaç m/s²'dir?",
            "A child standing at the edge of a merry-go-round, {r} m from the axis of rotation, rotates with the platform at a constant angular velocity ω = {omega} rad/s. What is the centripetal acceleration of the child, in m/s²?",
            "Ein Kind steht am Rand eines Karussells, {r} m von der Drehachse entfernt, und dreht sich mit der Plattform mit konstanter Winkelgeschwindigkeit ω = {omega} rad/s. Wie groß ist die Zentripetalbeschleunigung des Kindes, in m/s²?")),
        },
        { // k3: santrifüj
          vars: { omega: { values: [50, 100, 200] }, r: { values: [0.05, 0.1, 0.15] } }, where: [ex("omega * omega * r", 2), "omega != r"], figure: figs[3],
          text: X((w) => w("Bir laboratuvar santrifüjünde numune tüplerinin dipleri dönme ekseninden {r} m uzaktadır ve rotor ω = {omega} rad/s açısal hızla dönmektedir. Tüp dibindeki numunenin merkezcil ivmesi kaç m/s²'dir?",
            "In a laboratory centrifuge the bottoms of the sample tubes are {r} m from the axis of rotation and the rotor turns at ω = {omega} rad/s. What is the centripetal acceleration of the sample at the bottom of a tube, in m/s²?",
            "In einer Laborzentrifuge liegen die Böden der Probenröhrchen {r} m von der Drehachse entfernt, und der Rotor dreht sich mit ω = {omega} rad/s. Wie groß ist die Zentripetalbeschleunigung der Probe am Röhrchenboden, in m/s²?")),
        },
        { // k4: çamaşır tamburu
          vars: { omega: { values: [60, 80, 100] }, r: { values: [0.2, 0.25, 0.3] } }, where: [ex("omega * omega * r", 2), "omega != r"], figure: figs[4],
          text: X((w) => w("Bir çamaşır makinesinin sıkma devrinde tambur ω = {omega} rad/s ile dönmekte ve tambur çeperine yapışan çamaşır, dönme ekseninden {r} m uzakta bulunmaktadır. Çamaşırın merkezcil ivmesi kaç m/s²'dir?",
            "During the spin cycle of a washing machine the drum turns at ω = {omega} rad/s, and the laundry pressed against the drum wall is {r} m from the axis of rotation. What is the centripetal acceleration of the laundry, in m/s²?",
            "Beim Schleudern einer Waschmaschine dreht sich die Trommel mit ω = {omega} rad/s, und die an die Trommelwand gepresste Wäsche ist {r} m von der Drehachse entfernt. Wie groß ist die Zentripetalbeschleunigung der Wäsche, in m/s²?")),
        },
        { // k5: zincirli salıncak atraksiyonu
          vars: { omega: { values: [1, 1.5, 2] }, r: { values: [4, 5, 6, 8] } }, where: [ex("omega * omega * r", 2), "omega != r", "omega != 1"], figure: figs[5],
          text: X((w) => w("Bir lunapark atraksiyonunda zincirli koltuklar, dönme ekseninden yatay uzaklığı {r} m olan çemberler üzerinde ω = {omega} rad/s açısal hızla dönüyor. Koltuktaki yolcunun merkezcil ivmesi kaç m/s²'dir?",
            "In an amusement-park ride, chair swings turn on circles whose horizontal distance from the axis is {r} m, with an angular velocity ω = {omega} rad/s. What is the centripetal acceleration of a passenger in a seat, in m/s²?",
            "Bei einem Fahrgeschäft drehen sich Kettenkarussell-Sitze auf Kreisen mit dem waagerechten Abstand {r} m von der Achse mit der Winkelgeschwindigkeit ω = {omega} rad/s. Wie groß ist die Zentripetalbeschleunigung eines Fahrgastes im Sitz, in m/s²?")),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-eksen-orani-kolay: aynı eksen etrafında v ∝ r (ω ortak) ----------
  { // aile cembersel-eksen-orani
    const vEt1 = (f, v, br) => "v₁ = " + f.n(v.v1) + " " + br;
    const dik = (f, y) => f.text(170, y, FC(f, "(üstten görünüş, yarıçaplar ölçekli)", "(top view, radii to scale)", "(Draufsicht, Radien maßstäblich)"), { halo: true, cls: "mut", size: 11 });
    const figs = {
      1: (v, f) => { // atlıkarınca: iki at, ölçekli (11 px/m)
        const s = f.svg(340, 220), cx = 170, cy = 100, k = 11, r1 = v.r1 * k, r2 = v.r2 * k, Rm = Math.max(r1, r2) + 16, c = 0.707;
        s.add(f.circle(cx, cy, Rm), f.circle(cx, cy, 3, "dot"), f.line(cx, cy, cx + r1, cy, "dash"), f.circle(cx + r1, cy, 6), f.text(cx + r1 / 2, cy + 16, "r₁ = " + f.n(v.r1) + " m", { halo: true, size: 11 }), f.arrow(cx + r1, cy - 8, cx + r1, cy - 40, "acc", 7), f.text(cx + r1 - 6, cy - 44, vEt1(f, v, "m/s"), { halo: true, a: "end", size: 11 }),
          f.line(cx, cy, cx - r2 * c, cy + r2 * c, "dash"), f.circle(cx - r2 * c, cy + r2 * c, 6), f.text(cx - r2 * c - 10, cy + r2 * c + 14, "r₂ = " + f.n(v.r2) + " m", { halo: true, size: 11, a: "end" }), dik(f, 210));
        return s;
      },
      2: (v, f) => { // CD: iki nokta aynı çap üzerinde (1300 px/m)
        const s = f.svg(340, 220), cx = 170, cy = 100, k = 1300, r1 = v.r1 * k, r2 = v.r2 * k;
        s.add(f.circle(cx, cy, 0.06 * k + 3), f.circle(cx, cy, 0.0075 * k, "thin"), f.circle(cx, cy, 3, "dot"), f.line(cx - r2, cy, cx + r1, cy, "dash"), f.circle(cx + r1, cy, 4, "dot"), f.circle(cx - r2, cy, 4, "dot"),
          f.dimH(cx, cx + r1, cy - 24, "r₁ = " + f.n(v.r1 * 100) + " cm", false, true), f.dimH(cx - r2, cx, cy + 28, "r₂ = " + f.n(v.r2 * 100) + " cm", false, true), f.arrow(cx + r1, cy + 6, cx + r1, cy + 44, "acc", 7), f.text(cx + r1 + 2, cy + 58, vEt1(f, v, "m/s"), { halo: true, a: "end", size: 11 }), dik(f, 208));
        return s;
      },
      3: (v, f) => { // helikopter pervanesi: kanat boyunca iki nokta (24 px/m)
        const s = f.svg(340, 200), cx = 170, cy = 100, k = 24, r1 = v.r1 * k, r2 = v.r2 * k, L = 4.2 * k;
        s.add(f.line(cx - L, cy, cx + L, cy, "ln thick"), f.circle(cx, cy, 6), f.circle(cx + r1, cy, 4, "dot"), f.dimH(cx, cx + r1, cy - 30, "r₁ = " + f.n(v.r1) + " m", false, true), f.arrow(cx + r1, cy + 4, cx + r1, cy + 40, "acc", 7), f.text(cx + r1, cy + 56, vEt1(f, v, "m/s"), { halo: true, size: 11 }),
          f.circle(cx - r2, cy, 4, "dot"), f.dimH(cx - r2, cx, cy - 30, "r₂ = " + f.n(v.r2) + " m", false, true), dik(f, 190));
        return s;
      },
      4: (v, f) => { // çömlekçi çarkı: r₁ sağda, r₂ solda (6 px/cm)
        const s = f.svg(340, 220), cx = 170, cy = 100, k = 6, r1 = v.r1 * k, r2 = v.r2 * k;
        s.add(f.circle(cx, cy, 84), f.circle(cx, cy, Math.max(r1, r2) + 6, "ghost"), f.circle(cx, cy, 3, "dot"), f.line(cx - r2, cy, cx + r1, cy, "dash"), f.circle(cx + r1, cy, 4, "dot"), f.circle(cx - r2, cy, 4, "dot"), f.dimH(cx, cx + r1, cy - 22, "r₁ = " + f.n(v.r1) + " cm", false, true), f.dimH(cx - r2, cx, cy + 24, "r₂ = " + f.n(v.r2) + " cm", false, true),
          f.arrow(cx + r1, cy + 6, cx + r1, cy + 34, "acc", 7), f.text(cx + r1 - 4, cy + 50, vEt1(f, v, "cm/s"), { halo: true, a: "end", size: 11 }), dik(f, 208));
        return s;
      },
      5: (v, f) => { // düşey eksen etrafında dönen hafif çubuk, iki bilye (yandan; 40 px/m)
        const s = f.svg(340, 200), cx = 170, k = 40, r1 = v.r1 * k, r2 = v.r2 * k;
        s.add(f.line(cx, 20, cx, 160, "ln thick"), f.ground(120, 220, 160), f.line(cx - 130, 90, cx + 130, 90, "ln thick"), f.circle(cx + r1, 82, 8), f.circle(cx - r2, 82, 8), f.dimH(cx, cx + r1, 112, "", false, true), f.text(cx + r1 + 8, 112, "r₁ = " + f.n(v.r1) + " m", { halo: true, a: "start", size: 11 }), f.dimH(cx - r2, cx, 134, "", false, true), f.text(cx - r2 - 8, 134, "r₂ = " + f.n(v.r2) + " m", { halo: true, a: "end", size: 11 }),
          f.arrow(cx + r1, 70, cx + r1, 40, "acc", 7), f.text(cx + r1 + 8, 44, vEt1(f, v, "m/s"), { halo: true, a: "start", size: 11 }), f.text(170, 190, FC(f, "(yandan görünüş, boylar ölçekli)", "(side view, lengths to scale)", "(Seitenansicht, Längen maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-eksen-orani-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-eksen-orani",
      answer: "v1 * r2 / r1", unit: "",
      distractors: ["v1 * r1 / r2", "v1", "v1 + r2 - r1", "v1 * r2 * r2 / (r1 * r1)"],
      steps: X((w) => [
        w("Aynı eksen etrafında dönen noktaların açısal hızı ortaktır: ω = v₁/r₁ = v₂/r₂, yani çizgisel hız yarıçapla doğru orantılıdır.", "Points rotating about the same axis share the same angular velocity: ω = v₁/r₁ = v₂/r₂, so the linear speed is proportional to the radius.", "Punkte, die sich um dieselbe Achse drehen, haben dieselbe Winkelgeschwindigkeit: ω = v₁/r₁ = v₂/r₂, die Bahngeschwindigkeit ist also proportional zum Radius."),
        w("v₂ = v₁ · r₂ / r₁ = {v1} · {r2} / {r1} = {=v1*r2/r1:2}.", "v₂ = v₁ · r₂ / r₁ = {v1} · {r2} / {r1} = {=v1*r2/r1:2}.", "v₂ = v₁ · r₂ / r₁ = {v1} · {r2} / {r1} = {=v1*r2/r1:2}.")]),
      scenarios: [
        { // k1: atlıkarınca
          vars: { v1: { values: [1, 1.5, 2, 3] }, r1: { values: [2, 3, 4] }, r2: { values: [2, 3, 4, 5, 6] } }, where: ["r1 != r2", ex("v1 * r2 / r1", 2), "v1 != r1"], figure: figs[1], unit: "m/s",
          text: X((w) => w("Bir atlıkarıncada iki at aynı eksen etrafında dönüyor: eksenden r₁ = {r1} m uzaktaki atın çizgisel hızı v₁ = {v1} m/s'dir. Eksenden r₂ = {r2} m uzaktaki atın çizgisel hızı kaç m/s'dir?",
            "On a merry-go-round two horses rotate about the same axis: the horse r₁ = {r1} m from the axis has a linear speed v₁ = {v1} m/s. What is the linear speed of the horse r₂ = {r2} m from the axis, in m/s?",
            "Auf einem Karussell drehen sich zwei Pferde um dieselbe Achse: Das Pferd im Abstand r₁ = {r1} m von der Achse hat die Bahngeschwindigkeit v₁ = {v1} m/s. Wie groß ist die Bahngeschwindigkeit des Pferdes im Abstand r₂ = {r2} m von der Achse, in m/s?")),
        },
        { // k2: CD
          vars: { v1: { values: [3, 4.5, 6, 7.5] }, r1: { values: [0.03, 0.06] }, r2: { values: [0.02, 0.04, 0.05] } }, where: ["r1 != r2", ex("v1 * r2 / r1", 2)], figure: figs[2], unit: "m/s",
          text: X((w) => w("Dönen bir CD'nin ekseninden r₁ = {=r1*100:0} cm uzaktaki bir noktanın çizgisel hızı v₁ = {v1} m/s'dir. Ekseninden r₂ = {=r2*100:0} cm uzaktaki bir noktanın çizgisel hızı kaç m/s'dir?",
            "A point on a rotating CD at r₁ = {=r1*100:0} cm from its axis has a linear speed v₁ = {v1} m/s. What is the linear speed of a point at r₂ = {=r2*100:0} cm from its axis, in m/s?",
            "Ein Punkt auf einer rotierenden CD im Abstand r₁ = {=r1*100:0} cm von ihrer Achse hat die Bahngeschwindigkeit v₁ = {v1} m/s. Wie groß ist die Bahngeschwindigkeit eines Punktes im Abstand r₂ = {=r2*100:0} cm von der Achse, in m/s?")),
        },
        { // k3: helikopter pervanesi
          vars: { v1: { values: [40, 60, 80, 90] }, r1: { values: [3, 4] }, r2: { values: [1, 1.5, 2, 2.5] } }, where: ["r1 != r2", ex("v1 * r2 / r1", 2)], figure: figs[3], unit: "m/s",
          text: X((w) => w("Bir helikopterin pervane kanadının dönme ekseninden r₁ = {r1} m uzaktaki noktasının çizgisel hızı v₁ = {v1} m/s'dir. Kanat üzerinde eksene r₂ = {r2} m uzaklıktaki noktanın çizgisel hızı kaç m/s'dir?",
            "A point of a helicopter rotor blade at r₁ = {r1} m from the axis of rotation has a linear speed v₁ = {v1} m/s. What is the linear speed of the point on the blade at r₂ = {r2} m from the axis, in m/s?",
            "Ein Punkt eines Hubschrauber-Rotorblatts im Abstand r₁ = {r1} m von der Drehachse hat die Bahngeschwindigkeit v₁ = {v1} m/s. Wie groß ist die Bahngeschwindigkeit des Punktes auf dem Blatt im Abstand r₂ = {r2} m von der Achse, in m/s?")),
        },
        { // k4: çömlekçi çarkı
          vars: { v1: { values: [30, 45, 60] }, r1: { values: [8, 10, 12] }, r2: { values: [4, 5, 6, 15] } }, where: ["r1 != r2", ex("v1 * r2 / r1", 2)], figure: figs[4], unit: "cm/s",
          text: X((w) => w("Bir çömlekçi çarkında kil topunun üzerinde, dönme ekseninden r₁ = {r1} cm uzaktaki bir noktanın çizgisel hızı v₁ = {v1} cm/s'dir. Eksenden r₂ = {r2} cm uzaktaki bir noktanın çizgisel hızı kaç cm/s'dir?",
            "On the lump of clay on a potter's wheel, a point at r₁ = {r1} cm from the axis of rotation has a linear speed v₁ = {v1} cm/s. What is the linear speed of a point at r₂ = {r2} cm from the axis, in cm/s?",
            "Auf dem Tonklumpen einer Töpferscheibe hat ein Punkt im Abstand r₁ = {r1} cm von der Drehachse die Bahngeschwindigkeit v₁ = {v1} cm/s. Wie groß ist die Bahngeschwindigkeit eines Punktes im Abstand r₂ = {r2} cm von der Achse, in cm/s?")),
        },
        { // k5: düşey eksen etrafında dönen çubuk + iki bilye
          vars: { v1: { values: [1, 1.5, 2, 3] }, r1: { values: [0.5, 1, 1.5] }, r2: { values: [0.5, 1, 1.5, 2] } }, where: ["r1 != r2", ex("v1 * r2 / r1", 2), "v1 != r1"], figure: figs[5], unit: "m/s",
          text: X((w) => w("Düşey bir eksen etrafında yatay düzlemde dönen hafif bir çubuğun üzerinde, eksenin iki yanında iki bilye bulunuyor. Eksenden r₁ = {r1} m uzaktaki bilyenin çizgisel hızı v₁ = {v1} m/s'dir. Eksenden r₂ = {r2} m uzaktaki öbür bilyenin çizgisel hızı kaç m/s'dir?",
            "Two beads sit on opposite sides of the axis on a light rod rotating in a horizontal plane about a vertical axis. The bead r₁ = {r1} m from the axis has a linear speed v₁ = {v1} m/s. What is the linear speed of the other bead, r₂ = {r2} m from the axis, in m/s?",
            "Auf einem leichten Stab, der sich in einer waagerechten Ebene um eine senkrechte Achse dreht, sitzen auf beiden Seiten der Achse zwei Kugeln. Die Kugel im Abstand r₁ = {r1} m von der Achse hat die Bahngeschwindigkeit v₁ = {v1} m/s. Wie groß ist die Bahngeschwindigkeit der anderen Kugel im Abstand r₂ = {r2} m von der Achse, in m/s?")),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
