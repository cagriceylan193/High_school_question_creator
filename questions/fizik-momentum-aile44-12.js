// FİZİK · momentum (12. sınıf) — çoktan seçmeli kalıplar (#111, aile44-12).
//   İtme = Δp ve ortalama kuvvet F = Δp/Δt (yapışan, seken, duran ve ters sorular); esnek olmayan çarpışmada kinetik enerji kaybı;
//   sürtünmesiz hareketli rampa/kama/çanak: yatay momentum korunumu + mekanik enerji korunumu (iki adım).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile44-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // Mo44_ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const Mo44_ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // Mo44_yd: cevap yuvarlama sınırında (…5) olmasın
  const Mo44_yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;
  // Mo44_yumurta: (cx, cy) merkezli rx × ry elips (yumurta, kapsül gövdesi)
  const Mo44_elips = (f, cx, cy, rx, ry, cls = "obj") => f.path(`M ${cx} ${cy - ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy + ry} A ${rx} ${ry} 0 1 1 ${cx} ${cy - ry} Z`, cls);

  // ---------- fiz12-momentum-ortalama-kuvvet-kolay: itme = Δp, F_ort = Δp/Δt ----------
  { // aile momentum-ortalama-kuvvet
    const figs = {
      1: (v, f) => { // kar topu duvara çarpıp yapışıyor
        const s = f.svg(340, 160), yz = 140, xw = 300, y = 80, r0 = 7 + v.m / 50, x0 = 74, L = 5 * v.v;
        s.add(f.ground(14, xw, yz), f.duvar(xw, 22, yz, 1), f.text(xw + 4, 12, FC(f, "duvar", "wall", "Wand"), { cls: "mut", size: 11, halo: true }));
        s.add(f.circle(x0, y, r0, "obj"), f.circle(x0 - 3, y - 3, r0 * 0.35, "thin"), f.text(x0, y + r0 + 14, "m = " + f.n(v.m) + " g", { halo: true, size: 12 }));
        s.add(f.arrow(x0 + r0 + 6, y, x0 + r0 + 6 + L, y, "acc", 8), f.text(x0 + r0 + 6 + L / 2, y - 14, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }));
        s.add(f.path(`M ${xw} ${y - r0 - 2} Q ${xw - r0} ${y - r0} ${xw - r0 - 1} ${y} Q ${xw - r0} ${y + r0} ${xw} ${y + r0 + 2} Z`, "ghost"),
          f.text(xw - 10, y + r0 + 22, "Δt = " + f.n(v.dt) + " ms", { a: "end", halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // beyzbol topu sopadan ters yönde fırlıyor
        const s = f.svg(340, 170), xb = 262, y1 = 52, y2 = 116, k = 2;
        s.add(f.poly([[xb - 9, 16], [xb + 9, 16], [xb + 6, 96], [xb + 3, 146], [xb - 3, 146], [xb - 6, 96]], "obj"), f.rect(xb - 6, 146, 12, 5, "obj", 2),
          f.text(xb + 16, 158, FC(f, "sopa", "bat", "Schläger"), { a: "start", cls: "mut", size: 11, halo: true }));
        s.add(f.circle(64, y1, 7, "obj"), f.arrow(76, y1, 76 + k * v.v1, y1, "acc", 8), f.text(76 + k * v.v1 / 2, y1 - 14, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 12 }),
          f.text(64, y1 + 18, "m = 145 g", { halo: true, size: 11 }));
        s.add(f.circle(xb - 24, y2, 7, "ghost"), f.arrow(xb - 36, y2, xb - 36 - k * v.v2, y2, "acc", 8), f.text(xb - 36 - k * v.v2 / 2, y2 + 15, "v_2 = " + f.n(v.v2) + " m/s", { halo: true, size: 12 }),
          f.text(14, 152, "Δt = " + f.n(v.dt) + " ms", { a: "start", halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // yumurta sünger yastığa düşüyor
        const s = f.svg(340, 180), yz = 160, cx = 170, cy = 60;
        s.add(f.ground(70, 270, yz), f.rect(100, 126, 140, 34, "liq2"), f.rect(100, 126, 140, 34, "ghost"));
        [[118, 136], [150, 146], [182, 134], [214, 148], [134, 152], [200, 140]].forEach(([x, y]) => s.add(f.circle(x, y, 2.5, "thin")));
        s.add(f.text(170, 172, FC(f, "sünger", "sponge", "Schaumstoff"), { cls: "mut", size: 11, halo: true }));
        s.add(Mo44_elips(f, cx, cy, 12, 16), f.text(cx - 22, cy, "m = " + f.n(v.m) + " g", { a: "end", halo: true, size: 12 }));
        s.add(f.arrow(cx + 26, cy - 14, cx + 26, cy - 14 + 9 * v.v, "acc", 8), f.text(cx + 34, cy + 4, "v = " + f.n(v.v) + " m/s", { a: "start", halo: true, size: 12 }));
        s.add(f.arrow(122, 122, 122, 122 - 7 * v.F, "ln", 8), f.text(114, 122 - 3.5 * v.F, "F = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // kil topağı durgun arabaya çarpıp yapışıyor
        const s = f.svg(340, 160), yz = 130, w = 44 + 18 * v.M, h = 34, xc = 230, yc = yz - 22, rc = 5 + 10 * v.m;
        s.add(f.zemin("plain", 14, 326, yz), f.nesne("cart", xc - w / 2, yz - h, w, h, ""), f.text(xc, yz - h - 12, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }),
          f.text(xc, yz - h - 30, FC(f, "durgun", "at rest", "ruhend"), { cls: "mut", size: 11, halo: true }));
        s.add(f.circle(54, yc, rc, "obj"), f.text(54, yc - rc - 12, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.arrow(54 + rc + 5, yc, 54 + rc + 5 + 9 * v.v, yc, "acc", 8), f.text(54 + rc + 5 + 4.5 * v.v, yc + 14, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }),
          f.text(326, 16, "Δt = " + f.n(v.dt) + " s", { a: "end", halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // voleybol topu blokta geri dönüyor
        const s = f.svg(340, 190), yz = 176, xn = 214;
        s.add(f.ground(14, 326, yz), f.line(xn, 70, xn, yz, "ln thick"), f.rect(xn - 4, 70, 8, 44, "ghost"));
        for (let y = 78; y < 114; y += 8) s.add(f.line(xn - 4, y, xn + 4, y, "thin"));
        s.add(f.rect(xn - 2, 30, 12, 30, "obj", 6), f.rect(xn + 12, 34, 12, 28, "obj", 6), f.text(xn + 32, 26, FC(f, "blok", "block", "Block"), { a: "start", cls: "mut", size: 11, halo: true }));
        s.add(f.circle(64, 46, 11, "obj"), f.path("M 55 40 Q 64 50 73 40", "thin"), f.text(64, 72, "m = " + f.n(v.m) + " g", { halo: true, size: 12 }),
          f.arrow(80, 46, 80 + 4 * v.v1, 46, "acc", 8), f.text(80 + 2 * v.v1, 32, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 12 }));
        s.add(f.circle(xn - 26, 104, 11, "ghost"), f.arrow(xn - 42, 104, xn - 42 - 36, 104, "acc", 8), f.text(xn - 60, 120, "v_2 = ?", { halo: true, size: 12 }));
        s.add(f.text(326, 140, "F_{ort} = " + f.n(v.F) + " N", { a: "end", halo: true, size: 12 }), f.text(326, 158, "Δt = " + f.n(v.dt) + " ms", { a: "end", halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-ortalama-kuvvet-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-ortalama-kuvvet", outcome: "FİZ.12.1.3",
      celdiriciIsaret: true,
      unit: "N", decimals: 1,
      scenarios: [
        { // k1: kar topu duvara yapışıyor — durma (yapışma) itmesi, g ve ms birimleri
          vars: { m: { values: [150, 200, 250] }, v: { values: [8, 10, 12, 15] }, dt: { values: [20, 25, 40, 50] }, ans: "m * v / dt",
            d1: "2 * ans", d2: "m * v / 1000", d3: "ans / 2", d4: "1000 * ans" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir çocuk, kütlesi {m} g olan sıkı bir kar topunu duvara fırlatıyor. Kar topu duvara yatay doğrultuda {v} m/s süratle dik çarpıyor, duvara yapışıp kalıyor ve {dt} ms içinde duruyor. Bu sürede duvarın kar topuna uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur?",
            "A child throws a packed snowball of mass {m} g at a wall. The snowball hits the wall perpendicularly while moving horizontally at {v} m/s, sticks to it and comes to rest within {dt} ms. What is the magnitude of the average force exerted by the wall on the snowball during this time, in N?",
            "Ein Kind wirft einen festen Schneeball der Masse {m} g gegen eine Wand. Der Schneeball trifft waagerecht mit {v} m/s senkrecht auf die Wand, bleibt kleben und kommt innerhalb von {dt} ms zur Ruhe. Wie groß ist der Betrag der mittleren Kraft der Wand auf den Schneeball in dieser Zeit in N?")),
          steps: X((w) => [
            w("Birimleri çevir: m = {=m/1000:3} kg, Δt = {=dt/1000:3} s. Kar topu durduğundan itme |Δp| = m·v − 0 = {=m/1000:3} · {v} = {=m*v/1000:3} kg·m/s.",
              "Convert units: m = {=m/1000:3} kg, Δt = {=dt/1000:3} s. The snowball stops, so the impulse is |Δp| = m·v − 0 = {=m/1000:3} · {v} = {=m*v/1000:3} kg·m/s.",
              "Einheiten umrechnen: m = {=m/1000:3} kg, Δt = {=dt/1000:3} s. Der Schneeball kommt zur Ruhe, also ist der Kraftstoß |Δp| = m·v − 0 = {=m/1000:3} · {v} = {=m*v/1000:3} kg·m/s."),
            w("F<sub>ort</sub> = |Δp| / Δt = {=m*v/1000:3} / {=dt/1000:3} = {ans:1} N.",
              "F<sub>avg</sub> = |Δp| / Δt = {=m*v/1000:3} / {=dt/1000:3} = {ans:1} N.",
              "F<sub>m</sub> = |Δp| / Δt = {=m*v/1000:3} / {=dt/1000:3} = {ans:1} N."),
          ]),
        },
        { // k2: beyzbol topu sopaya çarpıp ters yönde fırlıyor — yön değişimi, kN
          vars: { v1: { values: [30, 35, 40] }, v2: { values: [40, 45, 50] }, dt: { values: [1, 1.5, 2] }, ans: "145 * (v1 + v2) / (1000 * dt)",
            d1: "145 * (v2 - v1) / (1000 * dt)", d2: "145 * v2 / (1000 * dt)", d3: "145 * v1 / (1000 * dt)", d4: "2 * ans" },
          where: ["v2 >= v1 + 5", ...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), Mo44_yd("ans", 2)],
          answer: "ans", unit: "kN", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Kütlesi 145 g olan bir beyzbol topu, atıcıdan yatay doğrultuda {v1} m/s süratle geliyor. Vurucu topa sopayla vuruyor; top sopayla {dt} ms temas ettikten sonra aynı doğrultuda ters yöne {v2} m/s süratle gidiyor. Sopanın topa uyguladığı ortalama kuvvetin büyüklüğü kaç kN'dur?",
            "A baseball of mass 145 g arrives horizontally from the pitcher at {v1} m/s. The batter hits it; after {dt} ms of contact with the bat the ball moves along the same line in the opposite direction at {v2} m/s. What is the magnitude of the average force exerted by the bat on the ball, in kN?",
            "Ein Baseball der Masse 145 g kommt vom Werfer waagerecht mit {v1} m/s angeflogen. Der Schlagmann trifft ihn; nach {dt} ms Kontakt mit dem Schläger fliegt der Ball auf derselben Linie in Gegenrichtung mit {v2} m/s davon. Wie groß ist der Betrag der mittleren Kraft des Schlägers auf den Ball in kN?")),
          steps: X((w) => [
            w("Geliş yönünü + al: v<sub>ilk</sub> = +{v1} m/s, v<sub>son</sub> = −{v2} m/s. Δp = m·(v<sub>son</sub> − v<sub>ilk</sub>) = 0,145 · (−{v2} − {v1}) = −{=0.145*(v1+v2):3} kg·m/s; yön değiştiği için hızlar toplanır.",
              "Take the incoming direction as +: v<sub>i</sub> = +{v1} m/s, v<sub>f</sub> = −{v2} m/s. Δp = m·(v<sub>f</sub> − v<sub>i</sub>) = 0.145 · (−{v2} − {v1}) = −{=0.145*(v1+v2):3} kg·m/s; the direction reverses, so the speeds add.",
              "Ankunftsrichtung als + wählen: v<sub>a</sub> = +{v1} m/s, v<sub>e</sub> = −{v2} m/s. Δp = m·(v<sub>e</sub> − v<sub>a</sub>) = 0,145 · (−{v2} − {v1}) = −{=0.145*(v1+v2):3} kg·m/s; die Richtung kehrt sich um, also addieren sich die Beträge."),
            w("F<sub>ort</sub> = |Δp| / Δt = {=0.145*(v1+v2):3} / ({dt}·10⁻³) ≈ {=1000*ans:0} N ≈ {ans:2} kN.",
              "F<sub>avg</sub> = |Δp| / Δt = {=0.145*(v1+v2):3} / ({dt}·10⁻³) ≈ {=1000*ans:0} N ≈ {ans:2} kN.",
              "F<sub>m</sub> = |Δp| / Δt = {=0.145*(v1+v2):3} / ({dt}·10⁻³) ≈ {=1000*ans:0} N ≈ {ans:2} kN."),
          ]),
        },
        { // k3: ters — yumurta sünger yastığa düşüyor; süngerin kuvvetinden durma süresi (ağırlık hesaba katılır)
          vars: { m: { values: [55, 60, 65] }, v: { values: [3, 4, 5] }, F: { values: [3, 4, 5] }, ans: "m * v / (F - m / 100)",
            d1: "m * v / F", d2: "m * v / (F + m / 100)", d3: "2 * ans", d4: "ans / 2" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "ms", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir yumurta düşürme deneyinde kütlesi {m} g olan çiğ yumurta, yerdeki kalın bir sünger yastığa düşey doğrultuda {v} m/s süratle çarpıyor ve sekmeden duruyor. Durma süresince süngerin yumurtaya uyguladığı ortalama kuvvet yukarı yönde F = {F} N'dur. Yumurta kaç ms içinde durur? (g = 10 m/s²)",
            "In an egg-drop experiment a raw egg of mass {m} g hits a thick foam cushion on the floor vertically at {v} m/s and stops without bouncing. While it stops, the cushion exerts an average upward force F = {F} N on the egg. Within how many ms does the egg stop? (g = 10 m/s²)",
            "Bei einem Eierfall-Versuch trifft ein rohes Ei der Masse {m} g senkrecht mit {v} m/s auf ein dickes Schaumstoffkissen am Boden und kommt ohne Rückprall zur Ruhe. Während des Abbremsens übt das Kissen eine mittlere Kraft F = {F} N nach oben auf das Ei aus. Innerhalb von wie vielen ms kommt das Ei zur Ruhe? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yumurtaya etki eden net kuvvet yukarı yönde: F<sub>net</sub> = F − m·g = {F} − {=m/1000:3}·10 = {=F-m/100:2} N.",
              "Net force on the egg (upward): F<sub>net</sub> = F − m·g = {F} − {=m/1000:3}·10 = {=F-m/100:2} N.",
              "Nettokraft auf das Ei (nach oben): F<sub>net</sub> = F − m·g = {F} − {=m/1000:3}·10 = {=F-m/100:2} N."),
            w("İtme–momentum: F<sub>net</sub>·Δt = m·v ⇒ Δt = {=m/1000:3}·{v} / {=F-m/100:2} ≈ {=ans/1000:4} s = {ans:1} ms.",
              "Impulse–momentum: F<sub>net</sub>·Δt = m·v ⇒ Δt = {=m/1000:3}·{v} / {=F-m/100:2} ≈ {=ans/1000:4} s = {ans:1} ms.",
              "Kraftstoß und Impuls: F<sub>net</sub>·Δt = m·v ⇒ Δt = {=m/1000:3}·{v} / {=F-m/100:2} ≈ {=ans/1000:4} s = {ans:1} ms."),
          ]),
        },
        { // k4: kil topağı durgun arabaya yapışıyor — önce ortak hız, sonra arabaya etki eden ortalama kuvvet
          vars: { m: { values: [0.2, 0.3, 0.4] }, v: { values: [5, 6, 8] }, M: { values: [0.8, 1.2, 1.6] }, dt: { values: [0.05, 0.1] },
            u: "m * v / (m + M)", ans: "M * u / dt", d1: "m * v / dt", d2: "M * v / dt", d3: "m * u / dt", d4: "2 * ans" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Sürtünmesiz yatay bir rayda kütlesi M = {M} kg olan oyuncak araba durmaktadır. Kütlesi m = {m} kg olan bir kil topağı yatay doğrultuda {v} m/s süratle arabanın arka yüzüne çarpıp yapışıyor; çarpışma (yapışma) {dt} s sürüyor. Bu sürede kil topağının arabaya uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur?",
            "A toy car of mass M = {M} kg rests on a frictionless horizontal track. A lump of clay of mass m = {m} kg moving horizontally at {v} m/s hits the back of the car and sticks; the collision (sticking) lasts {dt} s. What is the magnitude of the average force exerted by the clay on the car during this time, in N?",
            "Auf einer reibungsfreien waagerechten Schiene steht ein Spielzeugwagen der Masse M = {M} kg. Ein Knetklumpen der Masse m = {m} kg trifft waagerecht mit {v} m/s auf die Rückseite des Wagens und bleibt kleben; der Stoß (das Anhaften) dauert {dt} s. Wie groß ist der Betrag der mittleren Kraft des Knetklumpens auf den Wagen in dieser Zeit in N?")),
          steps: X((w) => [
            w("Momentum korunur: m·v = (m + M)·u ⇒ u = {m}·{v} / {=m+M} = {u:3} m/s (ortak hız).",
              "Momentum is conserved: m·v = (m + M)·u ⇒ u = {m}·{v} / {=m+M} = {u:3} m/s (common velocity).",
              "Impulserhaltung: m·v = (m + M)·u ⇒ u = {m}·{v} / {=m+M} = {u:3} m/s (gemeinsame Geschwindigkeit)."),
            w("Arabanın momentum değişimi Δp = M·u − 0 = {=M*u:3} kg·m/s ⇒ F<sub>ort</sub> = Δp / Δt = {=M*u:3} / {dt} = {ans:1} N.",
              "Change in the car's momentum Δp = M·u − 0 = {=M*u:3} kg·m/s ⇒ F<sub>avg</sub> = Δp / Δt = {=M*u:3} / {dt} = {ans:1} N.",
              "Impulsänderung des Wagens Δp = M·u − 0 = {=M*u:3} kg·m/s ⇒ F<sub>m</sub> = Δp / Δt = {=M*u:3} / {dt} = {ans:1} N."),
          ]),
        },
        { // k5: ters — voleybol bloğunda ortalama kuvvet ve süreden topun geri dönüş sürati
          vars: { m: { values: [260, 270, 280] }, v1: { values: [8, 10, 12] }, F: { values: [250, 300, 350, 400] }, dt: { values: [10, 15, 20] },
            ans: "F * dt / m - v1", d1: "F * dt / m", d2: "F * dt / m + v1", d3: "v1", d4: "F * dt / (2 * m)" },
          where: ["ans >= 2", "ans <= 15", ...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "m/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir voleybol maçında kütlesi {m} g olan top, fileye doğru yatay sayılabilecek bir doğrultuda {v1} m/s süratle geliyor. Filedeki oyuncunun blok yapan elleri topa {dt} ms boyunca, topun geliş yönüne zıt yönde ortalama F<sub>ort</sub> = {F} N büyüklüğünde kuvvet uyguluyor ve top aynı doğrultuda geri dönüyor. Topun geri dönüş sürati kaç m/s'dir?",
            "In a volleyball match a ball of mass {m} g approaches the net at {v1} m/s along an approximately horizontal line. The blocking hands of the player at the net push on the ball for {dt} ms with an average force F<sub>avg</sub> = {F} N opposite to its direction of travel, and the ball returns along the same line. What is the ball's return speed, in m/s?",
            "Bei einem Volleyballspiel kommt ein Ball der Masse {m} g mit {v1} m/s näherungsweise waagerecht auf das Netz zu. Die blockenden Hände des Spielers am Netz üben {dt} ms lang eine mittlere Kraft F<sub>m</sub> = {F} N entgegen der Flugrichtung auf den Ball aus, und der Ball fliegt auf derselben Linie zurück. Mit welcher Geschwindigkeit in m/s fliegt der Ball zurück?")),
          steps: X((w) => [
            w("İtme: F<sub>ort</sub>·Δt = {F} · {=dt/1000:3} = {=F*dt/1000:2} N·s (geliş yönüne zıt). Gelen momentum m·v<sub>1</sub> = {=m/1000:3} · {v1} = {=m*v1/1000:3} kg·m/s.",
              "Impulse: F<sub>avg</sub>·Δt = {F} · {=dt/1000:3} = {=F*dt/1000:2} N·s (opposite to the incoming direction). Incoming momentum m·v<sub>1</sub> = {=m/1000:3} · {v1} = {=m*v1/1000:3} kg·m/s.",
              "Kraftstoß: F<sub>m</sub>·Δt = {F} · {=dt/1000:3} = {=F*dt/1000:2} N·s (entgegen der Flugrichtung). Ankommender Impuls m·v<sub>1</sub> = {=m/1000:3} · {v1} = {=m*v1/1000:3} kg·m/s."),
            w("Geliş yönü +: m·v<sub>2</sub> = m·v<sub>1</sub> − F<sub>ort</sub>·Δt = {=m*v1/1000:3} − {=F*dt/1000:2} ⇒ v<sub>2</sub> = −{ans:1} m/s; top {ans:1} m/s süratle geri döner.",
              "Incoming direction +: m·v<sub>2</sub> = m·v<sub>1</sub> − F<sub>avg</sub>·Δt = {=m*v1/1000:3} − {=F*dt/1000:2} ⇒ v<sub>2</sub> = −{ans:1} m/s; the ball returns at {ans:1} m/s.",
              "Ankunftsrichtung +: m·v<sub>2</sub> = m·v<sub>1</sub> − F<sub>m</sub>·Δt = {=m*v1/1000:3} − {=F*dt/1000:2} ⇒ v<sub>2</sub> = −{ans:1} m/s; der Ball fliegt mit {ans:1} m/s zurück."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-kinetik-kayip-orta: esnek olmayan çarpışmada kinetik enerji kaybı ----------
  { // aile momentum-kinetik-kayip
    const figs = {
      1: (v, f) => { // cırt bantlı top asılı hedef tahtasına yapışıyor
        const s = f.svg(340, 170), bw = 18 + 10 * v.M, bh = 60, xc = 250, yb = 128, ym = yb - bh / 2, rb = 6 + 12 * v.m;
        s.add(f.tavan(xc - 40, xc + 40, 14), f.line(xc - 4, 14, xc - 4, yb - bh), f.line(xc + 4, 14, xc + 4, yb - bh), f.rect(xc - bw / 2, yb - bh, bw, bh, "obj", 2));
        for (let y = yb - bh + 8; y < yb - 4; y += 8) s.add(f.line(xc - bw / 2 + 3, y, xc - bw / 2 + 9, y - 4, "thin"));
        s.add(f.text(xc, yb + 14, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }), f.text(xc + bw / 2 + 6, yb - bh - 10, FC(f, "hedef", "target", "Zielscheibe"), { a: "start", cls: "mut", size: 11, halo: true }));
        s.add(f.circle(54, ym, rb, "obj"), f.path(`M ${54 - rb} ${ym} Q 54 ${ym + rb * 0.6} ${54 + rb} ${ym}`, "thin"), f.text(54, ym + rb + 14, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.arrow(54 + rb + 6, ym, 54 + rb + 6 + 9 * v.v, ym, "acc", 8), f.text(54 + rb + 6 + 4.5 * v.v, ym - 14, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // demiryolu vagonları kenetleniyor; kayıp ölçülmüş, ilk hız soruluyor
        const s = f.svg(340, 150), yz = 118, w1 = 50 + v.m1, w2 = 50 + v.m2 / 2, h = 40;
        s.add(f.zemin("ray", 10, 330, yz), f.nesne("wagon", 24, yz - h, w1, h, ""), f.nesne("wagon", 316 - w2, yz - h, w2, h, ""),
          f.rect(24 + w1, yz - 18, 6, 4, "obj"), f.rect(310 - w2, yz - 18, 6, 4, "obj"));
        s.add(f.text(24 + w1 / 2, yz - h - 12, f.n(v.m1) + " t", { halo: true, size: 12 }), f.text(316 - w2 / 2, yz - h - 12, f.n(v.m2) + " t", { halo: true, size: 12 }),
          f.arrow(24 + w1 / 2 - 22, yz - h - 32, 24 + w1 / 2 + 22, yz - h - 32, "acc", 8), f.text(24 + w1 / 2 + 30, yz - h - 32, "v = ?", { a: "start", halo: true, size: 12 }),
          f.text(316 - w2 / 2, yz - h - 32, "v = 0", { halo: true, size: 12 }), f.text(170, 140, "ΔK = " + f.n(v.dK, 2) + " kJ", { halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // uzayda kenetlenme: kapsül durgun modüle yaklaşıyor
        const s = f.svg(340, 150), y = 70, wm = 60 + 2 * v.M, wc = 26 + 3 * v.m;
        s.add(f.rect(330 - wm, y - 18, wm, 36, "obj", 6), f.rect(330 - wm + 10, y - 58, 14, 30, "liq3"), f.line(330 - wm + 17, y - 28, 330 - wm + 17, y - 18),
          f.rect(330 - wm + 10, y + 28, 14, 30, "liq3"), f.line(330 - wm + 17, y + 28, 330 - wm + 17, y + 18), f.rect(330 - wm - 8, y - 7, 8, 14, "obj", 1),
          f.text(330 - wm / 2, y, "M = " + f.n(v.M) + " t", { halo: true, size: 12 }));
        s.add(f.poly([[20, y - 12], [20 + wc, y - 12], [20 + wc + 14, y - 5], [20 + wc + 14, y + 5], [20 + wc, y + 12], [20, y + 12]], "obj"),
          f.text(20 + wc / 2, y + 26, "m = " + f.n(v.m) + " t", { halo: true, size: 12 }),
          f.arrow(20 + wc / 2 - 18, y - 28, 20 + wc / 2 + 30, y - 28, "acc", 8), f.text(20 + wc / 2 + 6, y - 42, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }),
          f.text(14, 138, FC(f, "modül, kapsüle göre durgun", "module at rest relative to the capsule", "Modul relativ zur Kapsel in Ruhe"), { a: "start", cls: "mut", size: 11, halo: true }));
        return s;
      },
      4: (v, f) => { // arkadan çarpma: kamyonet önündeki otomobile çarpıp kenetleniyor
        const s = f.svg(340, 150), yz = 104, w1 = 34 + v.m1 / 80, w2 = 34 + v.m2 / 80, x1 = 22, x2 = 190;
        s.add(f.zemin("beton", 10, 330, yz), f.car(x1, yz, w1, ""), f.car(x2, yz, w2, ""));
        s.add(f.text(x1 + w1 / 2, yz + 32, "m_1 = " + f.n(v.m1) + " kg", { halo: true, size: 11 }), f.text(x2 + w2 / 2, yz + 32, "m_2 = " + f.n(v.m2) + " kg", { halo: true, size: 11 }));
        s.add(f.arrow(x1 + 4, yz - 40, x1 + 4 + 3 * v.v1, yz - 40, "acc", 8), f.text(x1 + 4 + 1.5 * v.v1, yz - 54, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 12 }),
          f.arrow(x2 + 4, yz - 40, x2 + 4 + 3 * v.v2, yz - 40, "acc", 8), f.text(x2 + 4 + 1.5 * v.v2, yz - 54, "v_2 = " + f.n(v.v2) + " m/s", { halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // curling taşları: önce / sonra panelleri
        const s = f.svg(340, 196), R = 20;
        const panel = (y0, et, va, vb) => {
          const yz = y0 + 72;
          s.add(f.zemin("buz", 14, 326, yz), f.text(14, y0 + 10, et, { a: "start", cls: "mut", size: 11, halo: true }));
          s.add(f.nesne("stone", 70 - R, yz - 22, 2 * R, 22, "A"), f.nesne("stone", 220 - R, yz - 22, 2 * R, 22, "B"));
          if (va) s.add(f.arrow(94, yz - 30, 94 + 30, yz - 30, "acc", 7), f.text(130, yz - 30, va, { a: "start", halo: true, size: 12 }));
          if (vb) s.add(f.arrow(244, yz - 30, 244 + 30, yz - 30, "acc", 7), f.text(280, yz - 30, vb, { a: "start", halo: true, size: 12 }));
          else s.add(f.text(220, yz - 36, "v = 0", { halo: true, size: 12 }));
        };
        panel(4, FC(f, "çarpışmadan önce", "before the collision", "vor dem Stoß"), f.n(v.v1) + " m/s", "");
        panel(100, FC(f, "çarpışmadan sonra", "after the collision", "nach dem Stoß"), f.n(v.a) + " m/s", "?");
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-kinetik-kayip-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-kinetik-kayip", outcome: "FİZ.12.1.4",
      celdiriciIsaret: true,
      unit: "J", decimals: 0,
      scenarios: [
        { // k1: cırt bantlı top asılı hedef tahtasına yapışıyor — kaybolan kinetik enerji
          vars: { m: { values: [0.2, 0.3, 0.4] }, v: { values: [6, 8, 10] }, M: { values: [0.6, 0.8, 1.2] }, K0: "0.5 * m * v ^ 2", u: "m * v / (m + M)",
            ans: "K0 - 0.5 * (m + M) * u ^ 2", d1: "K0", d2: "K0 - ans", d3: "0.5 * m * (v ^ 2 - u ^ 2)", d4: "K0 / 2" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), Mo44_yd("ans", 2)],
          answer: "ans", unit: "J", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir oyun standında, iki iple tavana asılı ve yüzü cırt bantla kaplı M = {M} kg kütleli bir hedef tahtası durmaktadır. Kütlesi m = {m} kg olan cırt bantlı bir top yatay doğrultuda {v} m/s süratle tahtaya çarpıyor, ona yapışıyor ve ikisi birlikte salınmaya başlıyor. Çarpışmada kaybolan kinetik enerji kaç J'dür?",
            "At a game stall a target board of mass M = {M} kg, covered with hook-and-loop fabric, hangs at rest from the ceiling on two strings. A hook-and-loop ball of mass m = {m} kg moving horizontally at {v} m/s hits the board, sticks to it, and the two start to swing together. How much kinetic energy, in J, is lost in the collision?",
            "An einem Spielstand hängt eine mit Klettstoff bezogene Zielscheibe der Masse M = {M} kg an zwei Schnüren ruhend von der Decke. Ein Klettball der Masse m = {m} kg trifft waagerecht mit {v} m/s auf die Scheibe, bleibt haften, und beide beginnen gemeinsam zu schwingen. Wie viel kinetische Energie in J geht beim Stoß verloren?")),
          steps: X((w) => [
            w("Çarpışmada yatay momentum korunur: m·v = (m + M)·u ⇒ u = {m}·{v} / {=m+M} = {u:3} m/s.",
              "Horizontal momentum is conserved in the collision: m·v = (m + M)·u ⇒ u = {m}·{v} / {=m+M} = {u:3} m/s.",
              "Beim Stoß bleibt der waagerechte Impuls erhalten: m·v = (m + M)·u ⇒ u = {m}·{v} / {=m+M} = {u:3} m/s."),
            w("K<sub>ilk</sub> = ½·m·v² = {K0:2} J, K<sub>son</sub> = ½·(m + M)·u² = {d2:3} J ⇒ kayıp ΔK = {K0:2} − {d2:3} ≈ {ans:2} J.",
              "K<sub>i</sub> = ½·m·v² = {K0:2} J, K<sub>f</sub> = ½·(m + M)·u² = {d2:3} J ⇒ loss ΔK = {K0:2} − {d2:3} ≈ {ans:2} J.",
              "K<sub>vor</sub> = ½·m·v² = {K0:2} J, K<sub>nach</sub> = ½·(m + M)·u² = {d2:3} J ⇒ Verlust ΔK = {K0:2} − {d2:3} ≈ {ans:2} J."),
          ]),
        },
        { // k2: ters — kenetlenen vagonlarda ölçülen kayıptan çarpan vagonun ilk sürati
          vars: { v: { values: [1.5, 2, 2.5, 3] }, m1: { values: [20] }, m2: { values: [20, 30, 60] }, mu: "m1 * m2 / (m1 + m2)", dK: "0.5 * mu * v ^ 2",
            d1: "sqrt(2 * dK / m1)", d2: "sqrt(2 * dK / (m1 + m2))", d3: "m1 * v / (m1 + m2)", d4: "v ^ 2" },
          where: [...Mo44_ayri(["v", "d1", "d2", "d3", "d4"], 2)],
          answer: "v", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir manevra istasyonunda kütlesi {m1} t olan bir yük vagonu, düz rayda duran {m2} t kütleli başka bir vagona çarpıyor ve iki vagon kenetlenerek birlikte hareket ediyor. Çarpışmada kaybolan kinetik enerji ölçümlerle ΔK = {dK:2} kJ bulunuyor. Çarpan vagonun çarpışmadan hemen önceki sürati kaç m/s'dir? (Sürtünmeler önemsizdir.)",
            "In a shunting yard a freight wagon of mass {m1} t runs into another wagon of mass {m2} t standing on a straight track, and the two couple and move on together. Measurements show that ΔK = {dK:2} kJ of kinetic energy is lost in the collision. What was the speed of the moving wagon just before the collision, in m/s? (Friction is negligible.)",
            "Auf einem Rangierbahnhof stößt ein Güterwagen der Masse {m1} t auf einen auf gerader Strecke stehenden Wagen der Masse {m2} t; beide kuppeln und fahren gemeinsam weiter. Messungen ergeben, dass beim Stoß ΔK = {dK:2} kJ kinetische Energie verloren gehen. Wie groß war die Geschwindigkeit des stoßenden Wagens unmittelbar vor dem Stoß in m/s? (Reibung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Momentum: m<sub>1</sub>·v = (m<sub>1</sub> + m<sub>2</sub>)·u ⇒ u = v·{m1}/{=m1+m2}. Kayıp: ΔK = ½·m<sub>1</sub>·v² − ½·(m<sub>1</sub> + m<sub>2</sub>)·u² = ½·[m<sub>1</sub>·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>)]·v² = ½·{mu:2}·10³·v² J.",
              "Momentum: m<sub>1</sub>·v = (m<sub>1</sub> + m<sub>2</sub>)·u ⇒ u = v·{m1}/{=m1+m2}. Loss: ΔK = ½·m<sub>1</sub>·v² − ½·(m<sub>1</sub> + m<sub>2</sub>)·u² = ½·[m<sub>1</sub>·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>)]·v² = ½·{mu:2}·10³·v² J.",
              "Impuls: m<sub>1</sub>·v = (m<sub>1</sub> + m<sub>2</sub>)·u ⇒ u = v·{m1}/{=m1+m2}. Verlust: ΔK = ½·m<sub>1</sub>·v² − ½·(m<sub>1</sub> + m<sub>2</sub>)·u² = ½·[m<sub>1</sub>·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>)]·v² = ½·{mu:2}·10³·v² J."),
            w("{dK:2}·10³ = ½·{mu:2}·10³·v² ⇒ v² = {=v^2:4} ⇒ v = {v:2} m/s.",
              "{dK:2}·10³ = ½·{mu:2}·10³·v² ⇒ v² = {=v^2:4} ⇒ v = {v:2} m/s.",
              "{dK:2}·10³ = ½·{mu:2}·10³·v² ⇒ v² = {=v^2:4} ⇒ v = {v:2} m/s."),
          ]),
        },
        { // k3: uzayda kenetlenme — kaybolan enerjinin ilk kinetik enerjiye oranı (%)
          vars: { m: { values: [6, 8, 10] }, M: { values: [12, 15, 20, 24] }, v: { values: [0.1, 0.15, 0.2] }, x: "m / (m + M)", ans: "100 * (1 - x)",
            d1: "100 * x", d2: "100 * x ^ 2", d3: "100 * (1 - x ^ 2)", d4: "50" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "%", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Kütlesi m = {m} t olan bir kargo kapsülü, uzay istasyonunun kendisine göre durgun olan M = {M} t kütleli bir modülüne {v} m/s süratle yaklaşıyor ve kenetlenme mekanizması kilitlenerek ikisi tek parça hâlinde hareket ediyor. Kenetlenmede kapsülün ilk kinetik enerjisinin yüzde kaçı kaybolur?",
            "A cargo capsule of mass m = {m} t approaches a module of a space station of mass M = {M} t, which is at rest relative to the capsule, at {v} m/s; the docking latches lock and the two move on as a single body. What percentage of the capsule's initial kinetic energy is lost in the docking?",
            "Eine Frachtkapsel der Masse m = {m} t nähert sich mit {v} m/s einem relativ zu ihr ruhenden Modul einer Raumstation der Masse M = {M} t; die Kopplungsverriegelung rastet ein und beide bewegen sich als ein Körper weiter. Wie viel Prozent der anfänglichen kinetischen Energie der Kapsel gehen beim Andocken verloren?")),
          steps: X((w) => [
            w("Momentum: m·v = (m + M)·u ⇒ u = v·m/(m + M) = v·{m}/{=m+M}.",
              "Momentum: m·v = (m + M)·u ⇒ u = v·m/(m + M) = v·{m}/{=m+M}.",
              "Impuls: m·v = (m + M)·u ⇒ u = v·m/(m + M) = v·{m}/{=m+M}."),
            w("K<sub>son</sub>/K<sub>ilk</sub> = (m + M)·u² / (m·v²) = m/(m + M) = {x:4} ⇒ kaybolan oran 1 − {x:4} = {=1-x:4}, yani %{ans:1}.",
              "K<sub>f</sub>/K<sub>i</sub> = (m + M)·u² / (m·v²) = m/(m + M) = {x:4} ⇒ fraction lost 1 − {x:4} = {=1-x:4}, i.e. {ans:1} %.",
              "K<sub>nach</sub>/K<sub>vor</sub> = (m + M)·u² / (m·v²) = m/(m + M) = {x:4} ⇒ verlorener Anteil 1 − {x:4} = {=1-x:4}, also {ans:1} %."),
          ]),
        },
        { // k4: arkadan çarpma — aynı yönde giden iki araç kenetleniyor
          vars: { m1: { values: [1800, 2000, 2400] }, v1: { values: [20, 22, 25] }, m2: { values: [1000, 1200] }, v2: { values: [12, 15, 16] },
            mu: "m1 * m2 / (m1 + m2)", u: "(m1 * v1 + m2 * v2) / (m1 + m2)", ans: "0.5 * mu * (v1 - v2) ^ 2 / 1000",
            d1: "0.5 * mu * (v1 + v2) ^ 2 / 1000", d2: "0.5 * (m1 + m2) * u ^ 2 / 1000", d3: "0.5 * m1 * (v1 - v2) ^ 2 / 1000", d4: "0.5 * (m1 + m2) * (v1 - v2) ^ 2 / 1000" },
          where: ["v1 - v2 >= 5", ...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "kJ", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Düz bir yolda kütlesi m<sub>1</sub> = {m1} kg olan bir kamyonet {v1} m/s süratle, önünde aynı yönde {v2} m/s süratle giden m<sub>2</sub> = {m2} kg kütleli bir otomobile arkadan çarpıyor. Araçlar birbirine kenetlenip birlikte hareket ediyor. Çarpışmada kaybolan kinetik enerji kaç kJ'dür? (Çarpışma süresince yol sürtünmesi önemsizdir.)",
            "On a straight road a van of mass m<sub>1</sub> = {m1} kg moving at {v1} m/s runs into the back of a car of mass m<sub>2</sub> = {m2} kg travelling ahead of it in the same direction at {v2} m/s. The vehicles lock together and move on as one. How much kinetic energy, in kJ, is lost in the collision? (Road friction during the collision is negligible.)",
            "Auf einer geraden Straße fährt ein Transporter der Masse m<sub>1</sub> = {m1} kg mit {v1} m/s auf ein vor ihm in gleicher Richtung mit {v2} m/s fahrendes Auto der Masse m<sub>2</sub> = {m2} kg auf. Die Fahrzeuge verkeilen sich und bewegen sich gemeinsam weiter. Wie viel kinetische Energie in kJ geht beim Stoß verloren? (Die Straßenreibung während des Stoßes ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Momentum: m<sub>1</sub>·v<sub>1</sub> + m<sub>2</sub>·v<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>)·u ⇒ u = ({m1}·{v1} + {m2}·{v2}) / {=m1+m2} = {u:3} m/s.",
              "Momentum: m<sub>1</sub>·v<sub>1</sub> + m<sub>2</sub>·v<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>)·u ⇒ u = ({m1}·{v1} + {m2}·{v2}) / {=m1+m2} = {u:3} m/s.",
              "Impuls: m<sub>1</sub>·v<sub>1</sub> + m<sub>2</sub>·v<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>)·u ⇒ u = ({m1}·{v1} + {m2}·{v2}) / {=m1+m2} = {u:3} m/s."),
            w("K<sub>ilk</sub> = ½·{m1}·{v1}² + ½·{m2}·{v2}² = {=(0.5*m1*v1^2+0.5*m2*v2^2)/1000:2} kJ, K<sub>son</sub> = ½·{=m1+m2}·u² = {d2:2} kJ ⇒ ΔK ≈ {ans:1} kJ.",
              "K<sub>i</sub> = ½·{m1}·{v1}² + ½·{m2}·{v2}² = {=(0.5*m1*v1^2+0.5*m2*v2^2)/1000:2} kJ, K<sub>f</sub> = ½·{=m1+m2}·u² = {d2:2} kJ ⇒ ΔK ≈ {ans:1} kJ.",
              "K<sub>vor</sub> = ½·{m1}·{v1}² + ½·{m2}·{v2}² = {=(0.5*m1*v1^2+0.5*m2*v2^2)/1000:2} kJ, K<sub>nach</sub> = ½·{=m1+m2}·u² = {d2:2} kJ ⇒ ΔK ≈ {ans:1} kJ."),
          ]),
        },
        { // k5: curling taşları yapışmıyor (kısmen esnek olmayan) — önce B'nin hızı, sonra kayıp
          vars: { v1: { values: [1.5, 2, 2.5, 3] }, a: { values: [0.2, 0.3, 0.4, 0.5] }, b: "v1 - a", ans: "0.5 * 20 * (v1 ^ 2 - a ^ 2 - b ^ 2)",
            d1: "0.5 * 20 * b ^ 2", d2: "0.5 * 20 * (v1 ^ 2 - b ^ 2)", d3: "0.5 * 20 * (v1 ^ 2 - a ^ 2)", d4: "0.5 * 20 * v1 ^ 2" },
          where: ["a <= 0.3 * v1", ...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "J", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir curling maçında her birinin kütlesi 20 kg olan iki taştan A taşı, buz üzerinde {v1} m/s süratle giderek durmakta olan B taşına merkezî olarak çarpıyor. Çarpışmadan hemen sonra A taşı aynı yönde {a} m/s süratle ilerliyor; B taşı da aynı doğrultuda hareket ediyor. Çarpışmada kaybolan kinetik enerji kaç J'dür? (Çarpışma süresince buzun sürtünmesi önemsizdir.)",
            "In a curling match two stones of 20 kg each are used. Stone A, moving on the ice at {v1} m/s, hits stationary stone B head-on. Just after the collision A continues in the same direction at {a} m/s, and B moves along the same line. How much kinetic energy, in J, is lost in the collision? (Ice friction during the collision is negligible.)",
            "Bei einem Curlingspiel werden zwei Steine von je 20 kg verwendet. Stein A gleitet mit {v1} m/s über das Eis und stößt zentral auf den ruhenden Stein B. Unmittelbar nach dem Stoß gleitet A in derselben Richtung mit {a} m/s weiter; B bewegt sich auf derselben Linie. Wie viel kinetische Energie in J geht beim Stoß verloren? (Die Eisreibung während des Stoßes ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Momentum (kütleler eşit): 20·{v1} = 20·{a} + 20·v<sub>B</sub> ⇒ v<sub>B</sub> = {v1} − {a} = {b:2} m/s.",
              "Momentum (equal masses): 20·{v1} = 20·{a} + 20·v<sub>B</sub> ⇒ v<sub>B</sub> = {v1} − {a} = {b:2} m/s.",
              "Impuls (gleiche Massen): 20·{v1} = 20·{a} + 20·v<sub>B</sub> ⇒ v<sub>B</sub> = {v1} − {a} = {b:2} m/s."),
            w("K<sub>ilk</sub> = ½·20·{v1}² = {d4:2} J; K<sub>son</sub> = ½·20·({a}² + {b:2}²) = {=10*(a^2+b^2):2} J ⇒ ΔK = {ans:1} J.",
              "K<sub>i</sub> = ½·20·{v1}² = {d4:2} J; K<sub>f</sub> = ½·20·({a}² + {b:2}²) = {=10*(a^2+b^2):2} J ⇒ ΔK = {ans:1} J.",
              "K<sub>vor</sub> = ½·20·{v1}² = {d4:2} J; K<sub>nach</sub> = ½·20·({a}² + {b:2}²) = {=10*(a^2+b^2):2} J ⇒ ΔK = {ans:1} J."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-hareketli-rampa-zor: sürtünmesiz hareketli rampa — yatay momentum + enerji korunumu ----------
  { // aile momentum-hareketli-rampa
    // Mo44_kavis: zemindeki (yz) kavisli rampa gövdesi; çeyrek çember yüzey (yarıçap R px). yon = 1: iç bükey yüz sağa bakar
    //   (yüzeyin dibi x0 + R'de), yon = −1: sola bakar (dibi x0 − R'de). arka: gövdenin düz arka kalınlığı (px). tekerlek: alt tekerlekler.
    const Mo44_kavis = (f, x0, yz, R, yon, arka, tekerlek) => {
      const yt = tekerlek ? yz - 8 : yz, xd = x0 + yon * R, xa = x0 - yon * arka;
      let g = f.path(`M ${xa} ${yt} L ${xa} ${yt - R} L ${x0} ${yt - R} A ${R} ${R} 0 0 ${yon > 0 ? 0 : 1} ${xd} ${yt} Z`, "obj");
      if (tekerlek) g += f.circle(xa + yon * 10, yz - 4, 4) + f.circle(xd - yon * 10, yz - 4, 4);
      return g;
    };
    const figs = {
      1: (v, f) => { // kavisli tahta rampa buz üzerinde serbest; kutu tepeden ilk hızsız kayıyor
        const s = f.svg(340, 190), yz = 162, R = 70 + 50 * v.h, x0 = 120 - (R - 80) / 2, bw = 14 + 4 * v.m;
        s.add(f.zemin("buz", 10, 330, yz), Mo44_kavis(f, x0, yz, R, 1, 26 + 3 * v.M, false));
        s.add(f.rect(x0 - bw - 2, yz - R - bw, bw, bw, "obj", 1), f.text(x0 - bw / 2 - 2, yz - R - bw - 12, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.dimV(x0 + R + 16, yz - R, yz, "h = " + f.n(v.h) + " m"), f.dashed(x0, yz - R, x0 + R + 22, yz - R),
          f.text(x0 - 26 - 1.5 * v.M + 4, yz - R / 2 + 8, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // hava masasında disk, serbest kavisli rampaya çıkıyor
        const s = f.svg(340, 170), yz = 140, R = 96, x0 = 312, H = 0;
        s.add(f.rect(10, yz, 320, 8, "liq3"), f.line(10, yz, 330, yz), Mo44_kavis(f, x0, yz, R, -1, 14, false));
        for (let x = 24; x < 320; x += 32) s.add(f.circle(x, yz + 4, 1.2, "dot"));
        s.add(f.nesne("puck", 40, yz - 14, 34, 14, ""), f.text(57, yz - 50, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.arrow(80, yz - 7, 80 + 16 * v.v0, yz - 7, "acc", 8), f.text(82, yz - 24, "v_0 = " + f.n(v.v0) + " m/s", { a: "start", halo: true, size: 12 }),
          f.text(x0 - R / 2 + 26, yz - R - 10 + H, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }),
          f.text(170, 162, FC(f, "hava masası (sürtünmesiz)", "air table (frictionless)", "Lufttisch (reibungsfrei)"), { cls: "mut", size: 11, halo: true }));
        return s;
      },
      3: (v, f) => { // kaykaycı tekerlekli taşınabilir rampaya çıkıyor; ulaştığı yükseklik ölçülmüş
        const s = f.svg(340, 190), yz = 168, R = 110, x0 = 318, hp = 70 * v.h;
        s.add(f.ground(10, 330, yz), Mo44_kavis(f, x0, yz, R, -1, 12, true));
        s.add(f.kisi(70, yz - 8, 48, 1), f.rect(52, yz - 8, 36, 4, "obj", 2), f.circle(58, yz - 3, 3), f.circle(82, yz - 3, 3),
          f.text(70, yz - 70, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.arrow(96, yz - 30, 140, yz - 30, "acc", 8), f.text(118, yz - 44, "v_0 = ?", { halo: true, size: 12 }));
        s.add(f.dashed(150, yz - 8 - hp, x0 - R + Math.sqrt(R * R - (R - hp) * (R - hp)), yz - 8 - hp), f.dimV(200, yz - 8, yz - 8 - hp, "h = " + f.n(v.h) + " m"),
          f.text(x0 - 30, yz - R - 20, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // oyuncak araba raydaki tümsekli vagona çıkıp geri iniyor
        const s = f.svg(340, 180), yz = 150, xa = 140, xb = 310, Hp = 64, xm = (xa + xb) / 2;
        s.add(f.zemin("ray", 10, 330, yz), f.path(`M ${xa} ${yz - 10} Q ${xm} ${yz - 10 - 2 * Hp} ${xb} ${yz - 10} Z`, "obj"), f.rect(xa, yz - 10, xb - xa, 4, "obj"),
          f.circle(xa + 16, yz - 4, 4), f.circle(xb - 16, yz - 4, 4));
        s.add(f.dimV(xm, yz - 10, yz - 10 - Hp, "H = 40 cm"),
          f.text(xm, yz - 10 - Hp - 14, "M = " + f.n(v.M) + " kg", { halo: true, size: 12 }));
        s.add(f.car(40, yz - 2, 40, ""), f.text(60, yz - 52, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.arrow(88, yz - 16, 88 + 22 * v.v0, yz - 16, "acc", 8), f.text(88 + 11 * v.v0, yz - 30, "v_0 = " + f.n(v.v0) + " m/s", { halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // yarım küre çanak buz üzerinde serbest; bilye ağız kenarından bırakılıyor
        const s = f.svg(340, 190), yz = 168, R = 60 + 100 * v.R, cx = 170, t = 8, cy = yz - R - t - 4, rb = 6 + 20 * v.m;
        s.add(f.zemin("buz", 10, 330, yz), f.path(`M ${cx - R - t} ${cy} A ${R + t} ${R + t} 0 0 0 ${cx + R + t} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 0 1 ${cx - R} ${cy} Z`, "obj"),
          f.rect(cx - 20, yz - 4, 40, 4, "obj"));
        s.add(f.circle(cx - R + rb, cy, rb, "obj"), f.text(cx - R - 14, cy - 2 * rb - 12, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.line(cx, cy, cx + R * 0.7071, cy + R * 0.7071, "thin"), f.text(cx + R * 0.35 + 14, cy + R * 0.35 - 6, "R = " + f.n(100 * v.R) + " cm", { a: "start", halo: true, size: 12 }),
          f.dot(cx, cy, 2), f.text(cx + R + 12, cy - 16, "M = " + f.n(v.M) + " kg", { a: "end", halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-hareketli-rampa-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
      aile: "momentum-hareketli-rampa", outcome: "FİZ.12.1.4",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1: kutu kavisli serbest rampadan iniyor — rampanın kazandığı sürat
          vars: { m: { values: [1, 2, 3] }, M: { values: [6, 8, 12] }, h: { values: [0.45, 0.8, 1.25] }, vb: "sqrt(2 * 10 * h * M / (m + M))", ans: "m * vb / M",
            d1: "sqrt(2 * 10 * h)", d2: "m * sqrt(2 * 10 * h) / M", d3: "vb", d4: "m * sqrt(2 * 10 * h) / (m + M)" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), Mo44_yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz bir buz pistinde, üst yüzeyi çeyrek çember biçiminde kavisli olan M = {M} kg kütleli tahta bir rampa serbestçe durmaktadır. Rampanın en üst noktasından, yerden h = {h} m yükseklikten m = {m} kg kütleli küçük bir kutu ilk hızsız bırakılıyor; kutu sürtünmesiz kavisli yüzeyden kayıp rampanın dibinden yatay olarak ayrılıyor. Kutu rampadan ayrıldığı anda rampanın sürati kaç m/s'dir? (g = 10 m/s²)",
            "On a frictionless ice rink a wooden ramp of mass M = {M} kg, whose upper surface is curved like a quarter circle, stands free. A small box of mass m = {m} kg is released from rest at the top of the ramp, h = {h} m above the floor; it slides down the frictionless curved surface and leaves the bottom of the ramp horizontally. What is the speed of the ramp at the moment the box leaves it, in m/s? (g = 10 m/s²)",
            "Auf einer reibungsfreien Eisfläche steht frei eine Holzrampe der Masse M = {M} kg, deren Oberseite viertelkreisförmig gekrümmt ist. Vom höchsten Punkt der Rampe, h = {h} m über dem Boden, wird eine kleine Kiste der Masse m = {m} kg aus der Ruhe losgelassen; sie gleitet über die reibungsfreie gekrümmte Fläche und verlässt die Rampe unten waagerecht. Wie groß ist die Geschwindigkeit der Rampe in dem Moment, in dem die Kiste sie verlässt, in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — yatay momentum: Başta sistem durgun ve yatayda dış kuvvet yok ⇒ m·v<sub>k</sub> = M·V (zıt yönlerde) ⇒ v<sub>k</sub> = {=M/m:2}·V.",
              "Step 1 — horizontal momentum: the system starts at rest and there is no horizontal external force ⇒ m·v<sub>b</sub> = M·V (opposite directions) ⇒ v<sub>b</sub> = {=M/m:2}·V.",
              "Schritt 1 — waagerechter Impuls: Das System ruht anfangs, waagerecht wirkt keine äußere Kraft ⇒ m·v<sub>K</sub> = M·V (entgegengesetzt) ⇒ v<sub>K</sub> = {=M/m:2}·V."),
            w("2. adım — enerji: m·g·h = ½·m·v<sub>k</sub>² + ½·M·V² ⇒ {=m*10*h:2} = ½·{m}·v<sub>k</sub>² + ½·{M}·V² ⇒ kutunun sürati v<sub>k</sub> = √(2gh·M/(m + M)) = {vb:3} m/s.",
              "Step 2 — energy: m·g·h = ½·m·v<sub>b</sub>² + ½·M·V² ⇒ {=m*10*h:2} = ½·{m}·v<sub>b</sub>² + ½·{M}·V² ⇒ box speed v<sub>b</sub> = √(2gh·M/(m + M)) = {vb:3} m/s.",
              "Schritt 2 — Energie: m·g·h = ½·m·v<sub>K</sub>² + ½·M·V² ⇒ {=m*10*h:2} = ½·{m}·v<sub>K</sub>² + ½·{M}·V² ⇒ Kistengeschwindigkeit v<sub>K</sub> = √(2gh·M/(m + M)) = {vb:3} m/s."),
            w("Rampanın sürati V = m·v<sub>k</sub>/M = {m}·{vb:3}/{M} ≈ {ans:2} m/s.",
              "Ramp speed V = m·v<sub>b</sub>/M = {m}·{vb:3}/{M} ≈ {ans:2} m/s.",
              "Rampengeschwindigkeit V = m·v<sub>K</sub>/M = {m}·{vb:3}/{M} ≈ {ans:2} m/s."),
          ]),
        },
        { // k2: hava masasında disk serbest rampaya çıkıyor — çıkabileceği en büyük yükseklik
          vars: { m: { values: [0.2, 0.3, 0.4] }, M: { values: [0.6, 0.8, 1.2] }, v0: { values: [2, 2.5, 3] }, u: "m * v0 / (m + M)",
            ans: "100 * v0 ^ 2 * M / (2 * 10 * (m + M))", d1: "100 * v0 ^ 2 / (2 * 10)", d2: "100 * v0 ^ 2 * m / (2 * 10 * (m + M))", d3: "2 * ans", d4: "100 * u ^ 2 / (2 * 10)" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 1), Mo44_yd("ans", 1)],
          answer: "ans", unit: "cm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Sürtünmesiz bir hava masasında, kavisli yüzü diske dönük M = {M} kg kütleli bir rampa serbestçe durmaktadır. Kütlesi m = {m} kg olan bir disk v<sub>0</sub> = {v0} m/s süratle rampaya doğru geliyor ve kavisli yüzeyde yukarı çıkıyor (disk rampanın üstünden aşmıyor). Disk, masa düzeyinden en fazla kaç cm yükseğe çıkar? (g = 10 m/s²)",
            "On a frictionless air table a ramp of mass M = {M} kg stands free with its curved face towards a puck. A puck of mass m = {m} kg approaches the ramp at v<sub>0</sub> = {v0} m/s and moves up the curved surface (it does not go over the top). What is the greatest height, in cm, above the table level that the puck reaches? (g = 10 m/s²)",
            "Auf einem reibungsfreien Lufttisch steht frei eine Rampe der Masse M = {M} kg, deren gekrümmte Seite zu einem Puck zeigt. Ein Puck der Masse m = {m} kg gleitet mit v<sub>0</sub> = {v0} m/s auf die Rampe zu und bewegt sich auf der gekrümmten Fläche nach oben (er gelangt nicht über die Kante). Welche größte Höhe in cm über der Tischebene erreicht der Puck? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — yatay momentum: En yüksek noktada disk rampaya göre durur, ikisi aynı u hızıyla gider: m·v<sub>0</sub> = (m + M)·u ⇒ u = {m}·{v0}/{=m+M} = {u:3} m/s.",
              "Step 1 — horizontal momentum: at the highest point the puck is at rest relative to the ramp, so both move with the same velocity u: m·v<sub>0</sub> = (m + M)·u ⇒ u = {m}·{v0}/{=m+M} = {u:3} m/s.",
              "Schritt 1 — waagerechter Impuls: Im höchsten Punkt ruht der Puck relativ zur Rampe, beide bewegen sich mit derselben Geschwindigkeit u: m·v<sub>0</sub> = (m + M)·u ⇒ u = {m}·{v0}/{=m+M} = {u:3} m/s."),
            w("2. adım — enerji: ½·m·v<sub>0</sub>² = ½·(m + M)·u² + m·g·h ⇒ {=0.5*m*v0^2:3} = {=0.5*(m+M)*u^2:3} + {m}·10·h ⇒ h = {=ans/100:4} m ≈ {ans:1} cm.",
              "Step 2 — energy: ½·m·v<sub>0</sub>² = ½·(m + M)·u² + m·g·h ⇒ {=0.5*m*v0^2:3} = {=0.5*(m+M)*u^2:3} + {m}·10·h ⇒ h = {=ans/100:4} m ≈ {ans:1} cm.",
              "Schritt 2 — Energie: ½·m·v<sub>0</sub>² = ½·(m + M)·u² + m·g·h ⇒ {=0.5*m*v0^2:3} = {=0.5*(m+M)*u^2:3} + {m}·10·h ⇒ h = {=ans/100:4} m ≈ {ans:1} cm."),
          ]),
        },
        { // k3: ters — kaykaycının tekerlekli rampada ulaştığı yükseklikten ilk sürati
          vars: { m: { values: [40, 50, 60] }, M: { values: [120, 150, 200] }, h: { values: [0.8, 1, 1.25] }, ans: "sqrt(2 * 10 * h * (m + M) / M)",
            d1: "sqrt(2 * 10 * h)", d2: "sqrt(2 * 10 * h * M / (m + M))", d3: "sqrt(2 * 10 * h * (m + M) / m)", d4: "sqrt(10 * h * (m + M) / M)" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), Mo44_yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Düz ve sürtünmesiz kabul edilen bir zeminde, tekerlekleri serbestçe dönen M = {M} kg kütleli taşınabilir bir kaykay rampası durmaktadır. Kaykayıyla birlikte kütlesi m = {m} kg olan bir kaykaycı rampaya doğru v<sub>0</sub> süratiyle geliyor, itme yapmadan rampanın kavisli yüzeyine çıkıyor ve zeminden en fazla h = {h} m yükselebiliyor. Kaykaycının rampaya gelirken sahip olduğu v<sub>0</sub> sürati kaç m/s'dir? (Sürtünmeler önemsiz, g = 10 m/s²)",
            "On a level floor taken as frictionless stands a portable skate ramp of mass M = {M} kg whose wheels turn freely. A skateboarder whose mass together with the board is m = {m} kg approaches the ramp at speed v<sub>0</sub>, rides up its curved surface without pushing, and rises at most h = {h} m above the floor. What was the skateboarder's speed v<sub>0</sub> when approaching the ramp, in m/s? (Friction negligible, g = 10 m/s²)",
            "Auf einem ebenen, als reibungsfrei angenommenen Boden steht eine fahrbare Skaterampe der Masse M = {M} kg mit frei drehenden Rädern. Ein Skater, der zusammen mit dem Brett die Masse m = {m} kg hat, fährt mit der Geschwindigkeit v<sub>0</sub> auf die Rampe zu, fährt ohne Anschieben die gekrümmte Fläche hinauf und steigt höchstens h = {h} m über den Boden. Wie groß war die Geschwindigkeit v<sub>0</sub> des Skaters vor der Rampe in m/s? (Reibung vernachlässigbar, g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — yatay momentum: En yüksek noktada kaykaycı ve rampa aynı u hızıyla gider: m·v<sub>0</sub> = (m + M)·u ⇒ u = v<sub>0</sub>·{m}/{=m+M}.",
              "Step 1 — horizontal momentum: at the highest point skater and ramp move with the same velocity u: m·v<sub>0</sub> = (m + M)·u ⇒ u = v<sub>0</sub>·{m}/{=m+M}.",
              "Schritt 1 — waagerechter Impuls: Im höchsten Punkt bewegen sich Skater und Rampe mit derselben Geschwindigkeit u: m·v<sub>0</sub> = (m + M)·u ⇒ u = v<sub>0</sub>·{m}/{=m+M}."),
            w("2. adım — enerji: ½·m·v<sub>0</sub>² = ½·(m + M)·u² + m·g·h ⇒ ½·m·v<sub>0</sub>²·M/(m + M) = m·g·h ⇒ v<sub>0</sub>² = 2·10·{h}·{=m+M}/{M} = {=ans^2:3}.",
              "Step 2 — energy: ½·m·v<sub>0</sub>² = ½·(m + M)·u² + m·g·h ⇒ ½·m·v<sub>0</sub>²·M/(m + M) = m·g·h ⇒ v<sub>0</sub>² = 2·10·{h}·{=m+M}/{M} = {=ans^2:3}.",
              "Schritt 2 — Energie: ½·m·v<sub>0</sub>² = ½·(m + M)·u² + m·g·h ⇒ ½·m·v<sub>0</sub>²·M/(m + M) = m·g·h ⇒ v<sub>0</sub>² = 2·10·{h}·{=m+M}/{M} = {=ans^2:3}."),
            w("v<sub>0</sub> = √{=ans^2:3} ≈ {ans:2} m/s.",
              "v<sub>0</sub> = √{=ans^2:3} ≈ {ans:2} m/s.",
              "v<sub>0</sub> = √{=ans^2:3} ≈ {ans:2} m/s."),
          ]),
        },
        { // k4: oyuncak araba tümsekli vagona çıkıp geri iniyor — vagonun son sürati (esnek çarpışma gibi)
          vars: { m: { values: [0.4, 0.5, 0.6] }, M: { values: [1.2, 1.5, 2] }, v0: { values: [1.5, 2, 2.5] }, hmax: "v0 ^ 2 * M / (2 * 10 * (m + M))",
            ans: "2 * m * v0 / (m + M)", d1: "m * v0 / (m + M)", d2: "m * v0 / M", d3: "v0", d4: "2 * m * v0 / M" },
          where: ["hmax < 0.36", ...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), Mo44_yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Sürtünmesiz yatay bir rayda, üzerinde H = 40 cm yüksekliğinde sürtünmesiz bir tümsek bulunan M = {M} kg kütleli bir vagon durmaktadır. Kütlesi m = {m} kg olan oyuncak bir araba v<sub>0</sub> = {v0} m/s süratle vagona doğru geliyor, tümseğe tırmanıyor, tepeye ulaşamadan geri kayıp vagondan ayrılıyor. Oyuncak araba vagondan ayrıldıktan sonra vagonun sürati kaç m/s'dir? (g = 10 m/s²)",
            "On a frictionless horizontal track stands a wagon of mass M = {M} kg carrying a frictionless hump of height H = 40 cm. A toy car of mass m = {m} kg approaches the wagon at v<sub>0</sub> = {v0} m/s, climbs the hump, slides back down before reaching the top and leaves the wagon. What is the speed of the wagon after the toy car has left it, in m/s? (g = 10 m/s²)",
            "Auf einer reibungsfreien waagerechten Schiene steht ein Wagen der Masse M = {M} kg mit einem reibungsfreien Buckel der Höhe H = 40 cm. Ein Spielzeugauto der Masse m = {m} kg fährt mit v<sub>0</sub> = {v0} m/s auf den Wagen zu, fährt den Buckel hinauf, rollt vor Erreichen der Spitze zurück und verlässt den Wagen. Wie groß ist die Geschwindigkeit des Wagens, nachdem das Spielzeugauto ihn verlassen hat, in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — yatay momentum (başta vagon durgun): m·v<sub>0</sub> = m·v<sub>1</sub> + M·V ⇒ {m}·{v0} = {m}·v<sub>1</sub> + {M}·V.",
              "Step 1 — horizontal momentum (wagon initially at rest): m·v<sub>0</sub> = m·v<sub>1</sub> + M·V ⇒ {m}·{v0} = {m}·v<sub>1</sub> + {M}·V.",
              "Schritt 1 — waagerechter Impuls (Wagen anfangs in Ruhe): m·v<sub>0</sub> = m·v<sub>1</sub> + M·V ⇒ {m}·{v0} = {m}·v<sub>1</sub> + {M}·V."),
            w("2. adım — enerji: araba aynı yükseklikte ayrıldığından ve sürtünme olmadığından ½·m·v<sub>0</sub>² = ½·m·v<sub>1</sub>² + ½·M·V² (esnek çarpışma gibi).",
              "Step 2 — energy: the car leaves at the same height and there is no friction, so ½·m·v<sub>0</sub>² = ½·m·v<sub>1</sub>² + ½·M·V² (like an elastic collision).",
              "Schritt 2 — Energie: Das Auto verlässt den Wagen auf gleicher Höhe, ohne Reibung gilt ½·m·v<sub>0</sub>² = ½·m·v<sub>1</sub>² + ½·M·V² (wie ein elastischer Stoß)."),
            w("İki denklemden V = 2·m·v<sub>0</sub>/(m + M) = 2·{m}·{v0}/{=m+M} ≈ {ans:2} m/s. (Araba en fazla {=100*hmax:1} cm yükselir; 40 cm'lik tepeyi aşamaz.)",
              "From the two equations V = 2·m·v<sub>0</sub>/(m + M) = 2·{m}·{v0}/{=m+M} ≈ {ans:2} m/s. (The car rises at most {=100*hmax:1} cm and cannot pass the 40 cm top.)",
              "Aus beiden Gleichungen V = 2·m·v<sub>0</sub>/(m + M) = 2·{m}·{v0}/{=m+M} ≈ {ans:2} m/s. (Das Auto steigt höchstens {=100*hmax:1} cm und überwindet die 40-cm-Spitze nicht.)"),
          ]),
        },
        { // k5: serbest çanakta bilye ağızdan bırakılıyor — bilyenin en alt noktadaki sürati
          vars: { m: { values: [0.1, 0.2, 0.3] }, M: { values: [0.6, 0.9, 1.2] }, R: { values: [0.2, 0.3, 0.45] }, ans: "sqrt(2 * 10 * R * M / (m + M))", V: "m * ans / M",
            d1: "sqrt(2 * 10 * R)", d2: "sqrt(10 * R)", d3: "V", d4: "sqrt(2 * 10 * R * m / (m + M))" },
          where: [...Mo44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), Mo44_yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Sürtünmesiz buz üzerinde, iç yüzeyi R = {R} m yarıçaplı yarım küre biçiminde olan M = {M} kg kütleli bir çanak serbestçe durmaktadır. Kütlesi m = {m} kg olan küçük bir bilye, çanağın ağız kenarından ilk hızsız bırakılıyor ve sürtünmesiz iç yüzeyde kayıyor. Bilye çanağın en alt noktasından geçerken yere göre sürati kaç m/s'dir? (g = 10 m/s²)",
            "On frictionless ice stands a bowl of mass M = {M} kg whose inner surface is a hemisphere of radius R = {R} m; the bowl is free to move. A small marble of mass m = {m} kg is released from rest at the rim of the bowl and slides on the frictionless inner surface. What is the marble's speed relative to the ground as it passes the lowest point of the bowl, in m/s? (g = 10 m/s²)",
            "Auf reibungsfreiem Eis steht frei beweglich eine Schale der Masse M = {M} kg, deren Innenfläche eine Halbkugel mit dem Radius R = {R} m ist. Eine kleine Murmel der Masse m = {m} kg wird am Rand der Schale aus der Ruhe losgelassen und gleitet auf der reibungsfreien Innenfläche. Wie groß ist die Geschwindigkeit der Murmel relativ zum Boden, wenn sie den tiefsten Punkt der Schale durchläuft, in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — yatay momentum: Başta her şey durgun ⇒ en alt noktada m·v = M·V (zıt yönlerde) ⇒ V = {m}·v/{M}.",
              "Step 1 — horizontal momentum: everything starts at rest ⇒ at the lowest point m·v = M·V (opposite directions) ⇒ V = {m}·v/{M}.",
              "Schritt 1 — waagerechter Impuls: Anfangs ruht alles ⇒ im tiefsten Punkt m·v = M·V (entgegengesetzt) ⇒ V = {m}·v/{M}."),
            w("2. adım — enerji: Bilye R kadar alçalır: m·g·R = ½·m·v² + ½·M·V² = ½·m·v²·(1 + m/M) ⇒ v² = 2·10·{R}·{M}/{=m+M} = {=ans^2:4}.",
              "Step 2 — energy: the marble descends by R: m·g·R = ½·m·v² + ½·M·V² = ½·m·v²·(1 + m/M) ⇒ v² = 2·10·{R}·{M}/{=m+M} = {=ans^2:4}.",
              "Schritt 2 — Energie: Die Murmel sinkt um R: m·g·R = ½·m·v² + ½·M·V² = ½·m·v²·(1 + m/M) ⇒ v² = 2·10·{R}·{M}/{=m+M} = {=ans^2:4}."),
            w("v = √{=ans^2:4} ≈ {ans:2} m/s (bu anda çanak ters yönde {V:2} m/s ile gider).",
              "v = √{=ans^2:4} ≈ {ans:2} m/s (at this moment the bowl moves the opposite way at {V:2} m/s).",
              "v = √{=ans^2:4} ≈ {ans:2} m/s (die Schale bewegt sich in diesem Moment mit {V:2} m/s in Gegenrichtung)."),
          ]),
        },
      ],
    });
  }
})();
