// FİZİK · momentum (12. sınıf) — çoktan seçmeli orta kalıplar (#66, aile38-12).
//   Duvardan/yüzeyden sekmede momentum değişimi ve ortalama kuvvet (FİZ.12.1.3), F–t grafiğinin alanı = itme (FİZ.12.1.3),
//   birbirine dik giden iki cismin çarpışıp yapışması (FİZ.12.1.4).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile38-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  const tam = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const ONCE = (f) => FC(f, "çarpmadan önce", "before impact", "vor dem Aufprall");
  const SONRA = (f) => FC(f, "çarptıktan sonra", "after impact", "nach dem Aufprall");

  // ---------- fiz12-momentum-duvar-sekme-orta: Δp = m·(v₁ + v₂), F = Δp / Δt; ters soru ----------
  { // aile momentum-duvar-sekme
    const figs = {
      1: (v, f) => { // tenis topu duvara çarpıp geri döner (önce/sonra şeritleri)
        const s = f.svg(340, 196), xw = 292;
        s.add(f.duvar(xw, 14, 182, 1), f.text(14, 30, ONCE(f), { a: "start", cls: "mut", size: 11 }), f.text(14, 118, SONRA(f), { a: "start", cls: "mut", size: 11 }),
          f.dashed(10, 96, xw - 6, 96),
          f.circle(150, 60, 9, "obj"), f.arrow(162, 60, 162 + 1.6 * v.v1, 60, "acc", 8), f.text(162 + 0.8 * v.v1, 44, "v_1 = " + f.n(v.v1) + " m/s", { halo: true }),
          f.circle(150, 150, 9, "obj"), f.arrow(138, 150, 138 - 1.6 * v.v2, 150, "acc", 8), f.text(138 - 0.8 * v.v2, 134, "v_2 = " + f.n(v.v2) + " m/s", { halo: true }),
          f.text(xw - 8, 124, "Δt = " + f.n(v.Dt) + " ms", { a: "end", halo: true }), f.text(150, 176, "m = " + f.n(v.m) + " kg", { cls: "mut", size: 12, halo: true }));
        return s;
      },
      2: (v, f) => { // oyuncak araba duvardaki yaylı tampona çarpıp geri döner; sekme sürati soruluyor
        const s = f.svg(340, 200), xw = 310, yb1 = 82, yb2 = 176;
        s.add(f.duvar(xw, 10, 186, 1), f.ground(10, xw, yb1), f.ground(10, xw, yb2),
          f.yayCiz(xw - 44, yb1 - 12, xw, yb1 - 12, 7, 5), f.line(xw - 44, yb1 - 20, xw - 44, yb1 - 4, "ln thick"),
          f.nesne("cart", 150, yb1 - 26, 56, 26, ""),
          f.arrow(212, yb1 - 13, 212 + 24 * v.v1, yb1 - 13, "acc", 8), f.text(150, yb1 - 44, "v_1 = " + f.n(v.v1) + " m/s", { halo: true }),
          f.yayCiz(xw - 44, yb2 - 12, xw, yb2 - 12, 7, 5), f.line(xw - 44, yb2 - 20, xw - 44, yb2 - 4, "ln thick"),
          f.nesne("cart", 150, yb2 - 26, 56, 26, ""), f.arrow(144, yb2 - 13, 100, yb2 - 13, "acc", 8), f.text(96, yb2 - 34, "v_2 = ?", { halo: true }),
          f.text(14, 18, ONCE(f), { a: "start", cls: "mut", size: 11 }), f.text(14, 110, SONRA(f), { a: "start", cls: "mut", size: 11 }),
          f.text(178, 120, "F_{" + FC(f, "ort", "avg", "mittel") + "} = " + f.n(v.F) + " N", { halo: true, size: 12 }),
          f.text(178, 138, "Δt = " + f.n(v.Dt) + " s", { halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // çarpışma testi: otomobil beton bariyere çarpıp geri seker; temas süresi soruluyor
        const s = f.svg(340, 200), xw = 286, yb1 = 84, yb2 = 180;
        s.add(f.rect(xw, 20, 40, yb1 - 20, "obj"), f.rect(xw, 116, 40, yb2 - 116, "obj"), f.ground(10, 330, yb1), f.ground(10, 330, yb2),
          f.car(170, yb1, 80), f.arrow(258, yb1 - 12, 258 + 1.6 * v.v1, yb1 - 12, "acc", 8), f.text(232, yb1 - 46, "v_1 = " + f.n(v.v1) + " m/s", { halo: true }),
          f.car(196, yb2, 80), f.arrow(190, yb2 - 12, 190 - 16 * v.v2, yb2 - 12, "acc", 8), f.text(160, yb2 - 40, "v_2 = " + f.n(v.v2) + " m/s", { a: "end", halo: true }),
          f.text(14, 16, ONCE(f), { a: "start", cls: "mut", size: 11 }), f.text(14, 108, SONRA(f), { a: "start", cls: "mut", size: 11 }),
          f.text(306, 102, FC(f, "bariyer", "barrier", "Barriere"), { cls: "mut", size: 11, halo: true }),
          f.text(14, 40, "F_{" + FC(f, "ort", "avg", "mittel") + "} = " + f.n(v.F) + " kN", { a: "start", halo: true, size: 12 }), f.text(14, 58, "Δt = ?", { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // üstten görünüş: hokey diski banda açıyla çarpıp aynı açıyla seker
        const s = f.svg(340, 200), xc = 170, yb = 40, L = 120, a = (v.th * Math.PI) / 180, dx = L * Math.sin(a), dy = L * Math.cos(a);
        s.add(f.tavan(20, 320, yb), f.dashed(xc, yb, xc, yb + 130),
          f.circle(xc - dx, yb + dy, 8, "obj"), f.arrow(xc - dx * 0.88, yb + dy * 0.88, xc - 4 * Math.sin(a), yb + 4 * Math.cos(a), "acc", 8),
          f.arrow(xc + 4 * Math.sin(a), yb + 4 * Math.cos(a), xc + dx * 0.88, yb + dy * 0.88, "acc", 8), f.circle(xc + dx, yb + dy, 8, "ghost"),
          f.path(`M ${xc} ${yb + 36} A 36 36 0 0 1 ${(xc - 36 * Math.sin(a)).toFixed(1)} ${(yb + 36 * Math.cos(a)).toFixed(1)}`, "thin"),
          f.path(`M ${xc} ${yb + 36} A 36 36 0 0 0 ${(xc + 36 * Math.sin(a)).toFixed(1)} ${(yb + 36 * Math.cos(a)).toFixed(1)}`, "thin"),
          f.text(xc - 16, yb + 54, f.n(v.th) + "°", { halo: true, size: 12 }), f.text(xc + 16, yb + 54, f.n(v.th) + "°", { halo: true, size: 12 }),
          f.text(xc - dx, yb + dy + 22, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }), f.text(xc + dx, yb + dy + 22, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }),
          f.text(250, 20, FC(f, "kenar bandı", "board", "Bande"), { cls: "mut", size: 11, halo: true }), f.text(xc + 6, yb + 140, FC(f, "normal", "normal", "Lot"), { a: "start", cls: "mut", size: 11 }),
          f.text(20, 186, "Δt = " + f.n(v.Dt) + " ms", { a: "start", halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // bırakılan top yere çarpıp daha alçağa sıçrar (yükseklikler ölçekli, 36 px/m)
        const s = f.svg(360, 196), yb = 180, k = 36, xa = 130, xb = 230;
        s.add(f.ground(30, 310, yb), f.circle(xa, yb - k * v.h1 - 8, 8, "ghost"), f.dashed(xa, yb - k * v.h1, xa, yb - 16), f.arrow(xa + 14, yb - 50, xa + 14, yb - 18, "acc", 8),
          f.dimV(xa - 30, yb - k * v.h1, yb, "h_1 = " + f.n(v.h1) + " m", true),
          f.circle(xb, yb - k * v.h2 - 8, 8, "ghost"), f.dashed(xb, yb - 16, xb, yb - k * v.h2), f.arrow(xb - 14, yb - 18, xb - 14, yb - 50, "acc", 8),
          f.dimV(xb + 22, yb - k * v.h2, yb, "h_2 = " + f.n(v.h2) + " m"),
          f.circle((xa + xb) / 2, yb - 8, 8, "obj"), f.text((xa + xb) / 2, yb - 64, "Δt = " + f.n(v.Dt) + " s", { halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-duvar-sekme-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-duvar-sekme", outcome: "FİZ.12.1.3",
      celdiriciIsaret: true,
      unit: "N", decimals: 0,
      scenarios: [
        { // k1: tenis topu duvara çarpıp geri döner — ortalama kuvvet
          vars: { m: { values: [0.06] }, v1: { values: [20, 25, 30, 35, 40] }, v2: { values: [10, 15, 20, 25] }, Dt: { values: [4, 5, 6, 8] },
            dp: "m * (v1 + v2)", F: "dp / (Dt / 1000)", d1: "m * (v1 - v2) / (Dt / 1000)", d2: "m * v1 / (Dt / 1000)", d3: "2 * m * v1 / (Dt / 1000)", d4: "m * v2 / (Dt / 1000)" },
          where: ["v2 < v1", ...ayri(["F", "d1", "d2", "d3", "d4"], 0), yd("F", 0)],
          answer: "F", unit: "N", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Kütlesi {m} kg olan bir tenis topu, bir antrenman duvarına {v1} m/s süratle dik olarak çarpıyor ve aynı doğrultuda {v2} m/s süratle geri dönüyor. Top duvarla {Dt} ms temas ettiğine göre duvarın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur? (Yerçekimi ihmal ediliyor)",
            "A tennis ball of mass {m} kg hits a practice wall head-on at {v1} m/s and bounces straight back at {v2} m/s. The ball is in contact with the wall for {Dt} ms. What is the magnitude of the average force the wall exerts on the ball, in N? (Ignore gravity)",
            "Ein Tennisball der Masse {m} kg trifft senkrecht mit {v1} m/s auf eine Trainingswand und prallt auf derselben Linie mit {v2} m/s zurück. Die Kontaktzeit beträgt {Dt} ms. Wie groß ist der Betrag der mittleren Kraft der Wand auf den Ball in N? (Schwerkraft vernachlässigt)")),
          steps: X((w) => [
            w("Duvardan uzağa yönü + alalım: p<sub>ilk</sub> = −m·v<sub>1</sub>, p<sub>son</sub> = +m·v<sub>2</sub>. Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · ({v1} + {v2}) = {dp:2} kg·m/s.",
              "Take the direction away from the wall as +: p<sub>i</sub> = −m·v<sub>1</sub>, p<sub>f</sub> = +m·v<sub>2</sub>. Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · ({v1} + {v2}) = {dp:2} kg·m/s.",
              "Richtung von der Wand weg sei +: p<sub>vor</sub> = −m·v<sub>1</sub>, p<sub>nach</sub> = +m·v<sub>2</sub>. Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · ({v1} + {v2}) = {dp:2} kg·m/s."),
            w("F<sub>ort</sub> = Δp / Δt = {dp:2} / ({Dt}·10⁻³) = {F:0} N.", "F<sub>avg</sub> = Δp / Δt = {dp:2} / ({Dt}·10⁻³) = {F:0} N.", "F<sub>mittel</sub> = Δp / Δt = {dp:2} / ({Dt}·10⁻³) = {F:0} N."),
          ]),
        },
        { // k2: ters — yaylı tampondan dönen oyuncak arabanın sekme sürati
          vars: { m: { values: [0.2, 0.25, 0.4, 0.5] }, v1: { values: [1, 1.5, 2, 2.5] }, v2: { values: [0.5, 1, 1.5, 2] }, Dt: { values: [0.05, 0.1, 0.2] },
            F: "m * (v1 + v2) / Dt", d1: "F * Dt / m", d2: "F * Dt / m + v1", d3: "v1", d4: "F * Dt / (2 * m)" },
          where: ["v2 < v1", tam("F", 1), ...ayri(["v2", "d1", "d2", "d3", "d4"], 2)],
          answer: "v2", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Kütlesi {m} kg olan bir oyuncak araba, sürtünmesiz yatay rayda {v1} m/s süratle giderek duvara tutturulmuş yaylı bir tampona çarpıyor ve geri dönüyor. Tampon arabaya {Dt} s boyunca ortalama {F} N büyüklüğünde kuvvet uyguladığına göre araba tampondan kaç m/s süratle geri döner?",
            "A toy car of mass {m} kg moving at {v1} m/s along a frictionless horizontal track hits a spring bumper fixed to a wall and moves back. The bumper exerts an average force of magnitude {F} N on the car for {Dt} s. At what speed, in m/s, does the car move away from the bumper?",
            "Ein Spielzeugauto der Masse {m} kg fährt mit {v1} m/s auf einer reibungsfreien waagerechten Schiene gegen einen an der Wand befestigten Federpuffer und rollt zurück. Der Puffer übt {Dt} s lang eine mittlere Kraft vom Betrag {F} N auf das Auto aus. Mit welcher Geschwindigkeit in m/s rollt das Auto zurück?")),
          steps: X((w) => [
            w("İtme = momentum değişimi: F·Δt = {F} · {Dt} = {=F*Dt:3} N·s = Δp.", "Impulse = change in momentum: F·Δt = {F} · {Dt} = {=F*Dt:3} N·s = Δp.", "Kraftstoß = Impulsänderung: F·Δt = {F} · {Dt} = {=F*Dt:3} N·s = Δp."),
            w("Yön değiştiği için Δp = m·(v<sub>1</sub> + v<sub>2</sub>) → v<sub>2</sub> = Δp / m − v<sub>1</sub> = {=F*Dt:3} / {m} − {v1} = {v2:2} m/s.", "Because the direction reverses, Δp = m·(v<sub>1</sub> + v<sub>2</sub>) → v<sub>2</sub> = Δp / m − v<sub>1</sub> = {=F*Dt:3} / {m} − {v1} = {v2:2} m/s.", "Da sich die Richtung umkehrt, gilt Δp = m·(v<sub>1</sub> + v<sub>2</sub>) → v<sub>2</sub> = Δp / m − v<sub>1</sub> = {=F*Dt:3} / {m} − {v1} = {v2:2} m/s."),
          ]),
        },
        { // k3: ters — çarpışma testinde otomobilin bariyerle temas süresi
          vars: { m: { values: [1000, 1200, 1500] }, v1: { values: [10, 12, 14, 15] }, v2: { values: [1, 2, 3] }, Dt: { values: [0.08, 0.1, 0.12, 0.15, 0.2] },
            F: "m * (v1 + v2) / Dt / 1000", d1: "m * (v1 - v2) / (F * 1000)", d2: "m * v1 / (F * 1000)", d3: "F * 1000 / (m * (v1 + v2))", d4: "2 * Dt" },
          where: [tam("F", 1), ...ayri(["Dt", "d1", "d2", "d3", "d4"], 2), yd("d1", 2), yd("d2", 2)],
          answer: "Dt", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir çarpışma testinde {m} kg kütleli otomobil, {v1} m/s süratle beton bir bariyere dik olarak çarpıyor ve {v2} m/s süratle geri sekiyor. Çarpışma boyunca bariyerin otomobile uyguladığı ortalama kuvvetin büyüklüğü {F} kN olarak ölçüldüğüne göre çarpışma kaç saniye sürmüştür?",
            "In a crash test, a car of mass {m} kg hits a concrete barrier head-on at {v1} m/s and rebounds at {v2} m/s. The magnitude of the average force of the barrier on the car during the collision is measured as {F} kN. How many seconds did the collision last?",
            "Bei einem Crashtest prallt ein Auto der Masse {m} kg mit {v1} m/s senkrecht gegen eine Betonbarriere und federt mit {v2} m/s zurück. Der Betrag der mittleren Kraft der Barriere auf das Auto wird zu {F} kN gemessen. Wie viele Sekunden dauerte der Aufprall?")),
          steps: X((w) => [
            w("Yön tersine döndüğü için Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · ({v1} + {v2}) = {=m*(v1+v2)} kg·m/s.", "The direction reverses, so Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · ({v1} + {v2}) = {=m*(v1+v2)} kg·m/s.", "Die Richtung kehrt sich um: Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · ({v1} + {v2}) = {=m*(v1+v2)} kg·m/s."),
            w("F·Δt = Δp → Δt = Δp / F = {=m*(v1+v2)} / ({F}·10³) = {Dt:2} s.", "F·Δt = Δp → Δt = Δp / F = {=m*(v1+v2)} / ({F}·10³) = {Dt:2} s.", "F·Δt = Δp → Δt = Δp / F = {=m*(v1+v2)} / ({F}·10³) = {Dt:2} s."),
          ]),
        },
        { // k4: hokey diski banda açıyla çarpar — yalnız dik bileşen değişir
          vars: { m: { values: [0.16] }, v: { values: [10, 12, 15, 20] }, th: { values: [37, 53] }, c: "if(th == 37, 0.8, 0.6)", sn: "if(th == 37, 0.6, 0.8)", Dt: { values: [10, 15, 20, 25] },
            dp: "2 * m * v * c", F: "dp / (Dt / 1000)", d1: "2 * m * v / (Dt / 1000)", d2: "2 * m * v * sn / (Dt / 1000)", d3: "m * v * c / (Dt / 1000)" },
          where: [...ayri(["F", "d1", "d2", "d3", "0"], 0), yd("F", 0)],
          answer: "F", unit: "N", decimals: 0,
          distractors: ["d1", "d2", "d3", "0"],
          figure: figs[4],
          text: X((w) => w("Buz pistinde kütlesi {m} kg olan bir hokey diski, kenar bandına {v} m/s süratle, bandın normaliyle {th}° açı yaparak çarpıyor ve aynı süratle, normalle yine {th}° açı yaparak sekiyor. Disk bantla {Dt} ms temas ettiğine göre bandın diske uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur? (Sürtünme yok; sin 37° = 0,6, cos 37° = 0,8)",
            "On an ice rink, a hockey puck of mass {m} kg hits the board at {v} m/s at an angle of {th}° to the normal of the board and bounces off at the same speed, again at {th}° to the normal. The puck is in contact with the board for {Dt} ms. What is the magnitude of the average force the board exerts on the puck, in N? (No friction; sin 37° = 0.6, cos 37° = 0.8)",
            "Auf einer Eisfläche trifft ein Puck der Masse {m} kg mit {v} m/s unter dem Winkel {th}° zum Lot auf die Bande und prallt mit gleicher Geschwindigkeit wieder unter {th}° zum Lot ab. Die Kontaktzeit beträgt {Dt} ms. Wie groß ist der Betrag der mittleren Kraft der Bande auf den Puck in N? (Keine Reibung; sin 37° = 0,6, cos 37° = 0,8)")),
          steps: X((w) => [
            w("Banda paralel bileşen değişmez; dik bileşen v·cos {th}° = {=v*c} m/s iken yön değiştirir: Δp = 2·m·v·cos {th}° = 2 · {m} · {v} · {c} = {dp:3} kg·m/s.",
              "The component parallel to the board does not change; the normal component v·cos {th}° = {=v*c} m/s reverses: Δp = 2·m·v·cos {th}° = 2 · {m} · {v} · {c} = {dp:3} kg·m/s.",
              "Die Komponente parallel zur Bande bleibt gleich; die Lotkomponente v·cos {th}° = {=v*c} m/s kehrt sich um: Δp = 2·m·v·cos {th}° = 2 · {m} · {v} · {c} = {dp:3} kg·m/s."),
            w("F<sub>ort</sub> = Δp / Δt = {dp:3} / ({Dt}·10⁻³) = {F:0} N (bandına dik, dışa doğru).", "F<sub>avg</sub> = Δp / Δt = {dp:3} / ({Dt}·10⁻³) = {F:0} N (perpendicular to the board, outwards).", "F<sub>mittel</sub> = Δp / Δt = {dp:3} / ({Dt}·10⁻³) = {F:0} N (senkrecht zur Bande, nach außen)."),
          ]),
        },
        { // k5: bırakılan top yere çarpıp daha alçağa sıçrar — ortalama net kuvvet
          vars: { p: { min: 1, max: 3 }, m: "pick(p, 0.27, 0.45, 0.6)", h1: { values: [1.25, 1.8, 2.45, 3.2] }, h2: { values: [0.2, 0.45, 0.8, 1.25] }, Dt: { values: [0.01, 0.02, 0.025] },
            v1: "sqrt(20 * h1)", v2: "sqrt(20 * h2)", F: "m * (v1 + v2) / Dt", d1: "m * (v1 - v2) / Dt", d2: "m * v1 / Dt", d3: "2 * m * v1 / Dt", d4: "m * (h1 + h2) / Dt" },
          where: ["h2 < h1", ...ayri(["F", "d1", "d2", "d3", "d4"], 0), yd("F", 0)],
          answer: "F", unit: "N", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kütlesi {m} kg olan bir {if:p == 1|voleybol topu|{if:p == 2|futbol topu|basketbol topu}}, yerden {h1} m yükseklikten serbest bırakılıyor; zemine çarptıktan sonra en çok {h2} m yükseğe çıkıyor. Top zeminle {Dt} s temas ettiğine göre temas süresince topa etki eden ortalama net kuvvetin büyüklüğü kaç N'dur? (g = 10 m/s², hava direnci yok)",
            "A {if:p == 1|volleyball|{if:p == 2|football|basketball}} of mass {m} kg is released from rest {h1} m above the floor; after hitting the floor it rises at most {h2} m. The ball is in contact with the floor for {Dt} s. What is the magnitude of the average net force on the ball during the contact, in N? (g = 10 m/s², no air resistance)",
            "Ein {if:p == 1|Volleyball|{if:p == 2|Fußball|Basketball}} der Masse {m} kg wird aus {h1} m Höhe über dem Boden losgelassen; nach dem Aufprall steigt er höchstens {h2} m hoch. Die Kontaktzeit mit dem Boden beträgt {Dt} s. Wie groß ist der Betrag der mittleren resultierenden Kraft auf den Ball während des Kontakts in N? (g = 10 m/s², kein Luftwiderstand)")),
          steps: X((w) => [
            w("Çarpma ve sekme süratleri (enerji korunumu): v<sub>1</sub> = √(2·g·h<sub>1</sub>) = {v1:2} m/s (aşağı), v<sub>2</sub> = √(2·g·h<sub>2</sub>) = {v2:2} m/s (yukarı).",
              "Impact and rebound speeds (energy conservation): v<sub>1</sub> = √(2·g·h<sub>1</sub>) = {v1:2} m/s (down), v<sub>2</sub> = √(2·g·h<sub>2</sub>) = {v2:2} m/s (up).",
              "Aufprall- und Rückprallgeschwindigkeit (Energieerhaltung): v<sub>1</sub> = √(2·g·h<sub>1</sub>) = {v1:2} m/s (abwärts), v<sub>2</sub> = √(2·g·h<sub>2</sub>) = {v2:2} m/s (aufwärts)."),
            w("Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2:2} = {=m*(v1+v2):3} kg·m/s; F<sub>net</sub> = Δp / Δt = {F:0} N (yukarı).",
              "Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2:2} = {=m*(v1+v2):3} kg·m/s; F<sub>net</sub> = Δp / Δt = {F:0} N (upwards).",
              "Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2:2} = {=m*(v1+v2):3} kg·m/s; F<sub>res</sub> = Δp / Δt = {F:0} N (aufwärts)."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-ft-grafik-orta: F–t grafiğinin alanı = itme = Δp ----------
  { // aile momentum-ft-grafik
    const FE = (f, b) => "F (" + (b || "N") + ")";
    const TE = (b) => "t (" + b + ")";
    // grafik kutusu: x 56..256, y 34..164
    const G = { x: 56, y: 34, w: 196, h: 128 };
    const figs = {
      1: (v, f) => { // futbol topuna vuruş: üçgen kuvvet (tepe tp'de)
        const s = f.svg(340, 200);
        s.add(f.graph({ ...G, xmax: v.Dt, ymax: v.Fm, xticks: [v.tp, v.Dt], yticks: [v.Fm], pts: [[0, 0], [v.tp, v.Fm], [v.Dt, 0]], fx: f.n, fy: f.n, xLabel: TE("ms"), yLabel: FE(f) }),
          f.circle(306, 56, 12, "obj"), f.path("M 294 56 Q 306 46 318 56", "thin"), f.text(306, 84, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.text(306, 104, "v_0 = 0", { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // tenis servisi: simetrik üçgen, tepe değeri bilinmiyor
        const s = f.svg(340, 200), Y = (q) => G.y + G.h - q * G.h;
        s.add(f.graph({ ...G, xmax: v.Dt, ymax: 1, xticks: [v.Dt / 2, v.Dt], yticks: [], pts: [[0, 0], [v.Dt / 2, 1], [v.Dt, 0]], fx: f.n, xLabel: TE("ms"), yLabel: FE(f) }),
          f.dashed(G.x, Y(1), G.x + G.w / 2, Y(1)), f.text(G.x - 6, Y(1), "F_{max}", { a: "end", cls: "mut" }), f.text(G.x + G.w / 2 + 8, Y(1) - 6, "?", { a: "start", halo: true }),
          f.circle(306, 56, 7, "obj"), f.text(306, 80, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }), f.text(306, 100, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // kargo sondası itme motoru: yamuk
        const s = f.svg(340, 200), t3 = 2 * v.t1 + v.c;
        s.add(f.graph({ ...G, xmax: t3, ymax: v.F0, xticks: [v.t1, v.t1 + v.c, t3], yticks: [v.F0], pts: [[0, 0], [v.t1, v.F0], [v.t1 + v.c, v.F0], [t3, 0]], fx: f.n, fy: f.n, xLabel: TE("s"), yLabel: FE(f) }),
          f.uydu(306, 54, ""), f.arrow(292, 72, 322, 72, "acc", 7), f.text(306, 92, "v_0 = " + f.n(v.v0) + " m/s", { halo: true, size: 12 }), f.text(306, 112, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // hokey diski doğuya giderken batıya sopa darbesi: negatif dikdörtgen
        const s = f.svg(340, 210), ymin = -1.25 * v.F0, ymax = 0.35 * v.F0;
        s.add(f.graph({ ...G, y: 40, xmax: v.Dt * 1.3, ymin, ymax, xticks: [v.Dt], yticks: [-v.F0], pts: [[0, 0], [0, -v.F0], [v.Dt, -v.F0], [v.Dt, 0], [v.Dt * 1.3, 0]], fx: f.n, fy: f.n, xLabel: TE("ms"), yLabel: FE(f) }),
          f.rect(286, 110, 28, 8, "obj", 4), f.arrow(316, 114, 334, 114, "acc", 6), f.text(306, 136, "v_0 = " + f.n(v.v0) + " m/s", { halo: true, size: 12 }),
          f.text(306, 156, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }), f.text(306, 176, FC(f, "+ : doğu", "+ : east", "+ : Osten"), { cls: "mut", halo: true, size: 11 }));
        return s;
      },
      5: (v, f) => { // kızak itiliyor: rampa + sabit, bitiş anı bilinmiyor
        const s = f.svg(340, 200), t2 = v.t2, xm = t2 * 1.15, X = (t) => G.x + (t / xm) * G.w;
        s.add(f.graph({ ...G, xmax: xm, ymax: v.F0, xticks: [v.t1], yticks: [v.F0], pts: [[0, 0], [v.t1, v.F0], [t2, v.F0], [t2, 0], [xm, 0]], fx: f.n, fy: f.n, xLabel: TE("s"), yLabel: FE(f) }),
          f.dashed(X(t2), G.y, X(t2), G.y + G.h), f.text(X(t2), G.y + G.h + 12, "t_2 = ?", { halo: true }),
          f.nesne("sled", 284, 48, 44, 20, ""), f.text(306, 88, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }), f.text(306, 108, "v_0 = 0", { halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-ft-grafik-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-ft-grafik", outcome: "FİZ.12.1.3",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 1,
      scenarios: [
        { // k1: duran futbol topuna vuruş — üçgen F–t, son sürat
          vars: { m: { values: [0.4, 0.45] }, Fm: { values: [1200, 1500, 1800, 2000, 2400] }, tp: { values: [3, 4] }, Dt: { values: [8, 10, 12] },
            I: "Fm * Dt / 1000 / 2", v: "I / m", d1: "2 * I / m", d2: "I", d3: "Fm * tp / 1000 / (2 * m)", d4: "Fm * (Dt - tp) / 1000 / (2 * m)" },
          where: ["v <= 36", ...ayri(["v", "d1", "d2", "d3", "d4"], 1), yd("v", 1)],
          answer: "v", unit: "m/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Yerde duran {m} kg kütleli bir futbol topuna bir oyuncu vuruyor. Ayağın topa uyguladığı kuvvetin zamanla değişimi şekildeki grafikte verilmiştir. Top ayaktan kaç m/s süratle ayrılır? (Vuruş süresince diğer kuvvetler ihmal ediliyor)",
            "A player kicks a football of mass {m} kg that is at rest on the ground. The graph shows how the force of the foot on the ball changes with time. At what speed, in m/s, does the ball leave the foot? (Ignore other forces during the kick)",
            "Ein Spieler tritt gegen einen ruhenden Fußball der Masse {m} kg. Das Diagramm zeigt, wie sich die Kraft des Fußes auf den Ball mit der Zeit ändert. Mit welcher Geschwindigkeit in m/s verlässt der Ball den Fuß? (Andere Kräfte während des Schusses vernachlässigt)")),
          steps: X((w) => [
            w("İtme = grafiğin altındaki alan (üçgen): I = ½ · F<sub>max</sub> · Δt = ½ · {Fm} · {Dt}·10⁻³ = {I:2} N·s (tepe anı alanı değiştirmez).",
              "Impulse = area under the graph (triangle): I = ½ · F<sub>max</sub> · Δt = ½ · {Fm} · {Dt}·10⁻³ = {I:2} N·s (the time of the peak does not change the area).",
              "Kraftstoß = Fläche unter dem Graphen (Dreieck): I = ½ · F<sub>max</sub> · Δt = ½ · {Fm} · {Dt}·10⁻³ = {I:2} N·s (der Zeitpunkt des Maximums ändert die Fläche nicht)."),
            w("I = Δp = m·v − 0 → v = I / m = {I:2} / {m} = {v:1} m/s.", "I = Δp = m·v − 0 → v = I / m = {I:2} / {m} = {v:1} m/s.", "I = Δp = m·v − 0 → v = I / m = {I:2} / {m} = {v:1} m/s."),
          ]),
        },
        { // k2: ters — tenis servisinde raketin uyguladığı en büyük kuvvet
          vars: { m: { values: [0.06] }, v: { values: [40, 45, 50, 55] }, Dt: { values: [4, 5, 6] },
            Fm: "2 * m * v / (Dt / 1000)", d1: "m * v / (Dt / 1000)", d2: "4 * m * v / (Dt / 1000)", d4: "m * v / (2 * Dt / 1000)" },
          where: [...ayri(["Fm", "d1", "d2", "d4"], 0), yd("Fm", 0), yd("d1", 0)],
          answer: "Fm", unit: "N", decimals: 0,
          distractors: ["d1", "d2", "d4"],
          figure: figs[2],
          text: X((w) => w("Servis atan bir tenisçi, havada bir an duran {m} kg kütleli topa raketiyle vuruyor ve top {v} m/s süratle raketten ayrılıyor. Raketin topa uyguladığı kuvvetin zamanla değişimi şekildeki gibi bir üçgendir. Grafikteki en büyük kuvvet F<sub>max</sub> kaç N'dur? (Vuruş süresince diğer kuvvetler ihmal ediliyor)",
            "A tennis player serving hits the ball of mass {m} kg with the racket at the instant it is momentarily at rest in the air, and the ball leaves the racket at {v} m/s. The force of the racket on the ball varies with time as the triangle in the graph. What is the maximum force F<sub>max</sub> in the graph, in N? (Ignore other forces during the hit)",
            "Beim Aufschlag trifft eine Tennisspielerin den Ball der Masse {m} kg in dem Moment, in dem er kurz in der Luft ruht; der Ball verlässt den Schläger mit {v} m/s. Die Kraft des Schlägers auf den Ball ändert sich zeitlich wie das Dreieck im Diagramm. Wie groß ist die maximale Kraft F<sub>max</sub> im Diagramm in N? (Andere Kräfte während des Schlags vernachlässigt)")),
          steps: X((w) => [
            w("Topun momentum değişimi: Δp = m·v − 0 = {m} · {v} = {=m*v:2} kg·m/s; bu, grafiğin altındaki alana (itmeye) eşittir.",
              "Change in the ball's momentum: Δp = m·v − 0 = {m} · {v} = {=m*v:2} kg·m/s; this equals the area under the graph (the impulse).",
              "Impulsänderung des Balls: Δp = m·v − 0 = {m} · {v} = {=m*v:2} kg·m/s; das ist gleich der Fläche unter dem Graphen (Kraftstoß)."),
            w("Üçgen alanı: ½ · F<sub>max</sub> · Δt = Δp → F<sub>max</sub> = 2 · {=m*v:2} / ({Dt}·10⁻³) = {Fm:0} N.", "Triangle area: ½ · F<sub>max</sub> · Δt = Δp → F<sub>max</sub> = 2 · {=m*v:2} / ({Dt}·10⁻³) = {Fm:0} N.", "Dreiecksfläche: ½ · F<sub>max</sub> · Δt = Δp → F<sub>max</sub> = 2 · {=m*v:2} / ({Dt}·10⁻³) = {Fm:0} N."),
          ]),
        },
        { // k3: hareketli kargo sondası, itme motoru (yamuk) — son sürat
          vars: { m: { values: [200, 250, 400, 500] }, v0: { values: [2, 3, 4, 5] }, F0: { values: [50, 100, 150, 200] }, t1: { values: [1, 2] }, c: { values: [2, 4, 6] },
            I: "F0 * (c + t1)", v: "v0 + I / m", d1: "I / m", d2: "v0 + F0 * (c + 2 * t1) / m", d3: "v0 + F0 * c / m", d4: "v0 + I / (2 * m)" },
          where: ["v <= 10", ...ayri(["v", "d1", "d2", "d3", "d4"], 1), yd("v", 1)],
          answer: "v", unit: "m/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Uzay istasyonundan uzaklaşan {m} kg kütleli bir kargo sondası, istasyona göre {v0} m/s süratle giderken hareket yönünde itme motorunu çalıştırıyor. Motorun sondaya uyguladığı kuvvetin zamanla değişimi grafikteki gibidir. Motor durduğunda sondanın istasyona göre sürati kaç m/s olur? (Başka kuvvet yok; sondanın kütle kaybı önemsiz)",
            "A cargo probe of mass {m} kg moving away from a space station at {v0} m/s relative to the station fires its thruster in the direction of motion. The graph shows how the thruster force on the probe changes with time. What is the probe's speed relative to the station, in m/s, when the thruster stops? (No other forces; ignore the probe's loss of mass)",
            "Eine Frachtsonde der Masse {m} kg entfernt sich mit {v0} m/s relativ zur Raumstation und zündet in Bewegungsrichtung ihr Triebwerk. Das Diagramm zeigt die Triebwerkskraft auf die Sonde in Abhängigkeit von der Zeit. Welche Geschwindigkeit relativ zur Station in m/s hat die Sonde, wenn das Triebwerk abschaltet? (Keine weiteren Kräfte; Massenverlust vernachlässigbar)")),
          steps: X((w) => [
            w("İtme = yamuğun alanı: I = (iki taban toplamı / 2) · yükseklik = (({=2*t1+c} + {c}) / 2) · {F0} = {I} N·s.",
              "Impulse = area of the trapezium: I = (sum of the parallel sides / 2) · height = (({=2*t1+c} + {c}) / 2) · {F0} = {I} N·s.",
              "Kraftstoß = Trapezfläche: I = (Summe der parallelen Seiten / 2) · Höhe = (({=2*t1+c} + {c}) / 2) · {F0} = {I} N·s."),
            w("I = m·(v − v<sub>0</sub>) → v = v<sub>0</sub> + I / m = {v0} + {I} / {m} = {v:1} m/s.", "I = m·(v − v<sub>0</sub>) → v = v<sub>0</sub> + I / m = {v0} + {I} / {m} = {v:1} m/s.", "I = m·(v − v<sub>0</sub>) → v = v<sub>0</sub> + I / m = {v0} + {I} / {m} = {v:1} m/s."),
          ]),
        },
        { // k4: doğuya giden diske batıya darbe (negatif kuvvet) — yön değiştirip batıya sürat
          vars: { m: { values: [0.16] }, v0: { values: [5, 8, 10] }, F0: { values: [150, 200, 250, 300] }, Dt: { values: [10, 12, 16, 20] },
            I: "F0 * Dt / 1000", v: "I / m - v0", d1: "I / m + v0", d2: "I / m", d3: "v0", d4: "I / (2 * m)" },
          where: ["v >= 2", "v <= 40", ...ayri(["v", "d1", "d2", "d3", "d4"], 1), yd("v", 1)],
          answer: "v", unit: "m/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Buz üzerinde doğuya doğru {v0} m/s süratle kayan {m} kg kütleli bir hokey diskine bir oyuncu sopasıyla batıya doğru vuruyor. Doğu yönü + alınarak sopanın diske uyguladığı kuvvetin zamanla değişimi grafikte verilmiştir. Darbeden sonra disk batıya doğru kaç m/s süratle gider? (Sürtünme yok)",
            "A hockey puck of mass {m} kg slides east on ice at {v0} m/s when a player hits it westwards with a stick. Taking east as +, the graph shows how the force of the stick on the puck changes with time. At what speed, in m/s, does the puck move west after the hit? (No friction)",
            "Ein Puck der Masse {m} kg gleitet mit {v0} m/s nach Osten über das Eis, als ein Spieler ihn mit dem Schläger nach Westen schlägt. Mit Osten als + zeigt das Diagramm die Kraft des Schlägers auf den Puck in Abhängigkeit von der Zeit. Mit welcher Geschwindigkeit in m/s bewegt sich der Puck nach dem Schlag nach Westen? (Keine Reibung)")),
          steps: X((w) => [
            w("İtme = alan (eksenin altında, negatif): I = −{F0} · {Dt}·10⁻³ = −{I:2} N·s.", "Impulse = area (below the axis, negative): I = −{F0} · {Dt}·10⁻³ = −{I:2} N·s.", "Kraftstoß = Fläche (unter der Achse, negativ): I = −{F0} · {Dt}·10⁻³ = −{I:2} N·s."),
            w("I = m·v<sub>son</sub> − m·v<sub>0</sub> → v<sub>son</sub> = v<sub>0</sub> + I / m = {v0} − {I:2} / {m} = −{v:1} m/s; yani disk batıya {v:1} m/s ile gider.",
              "I = m·v<sub>f</sub> − m·v<sub>0</sub> → v<sub>f</sub> = v<sub>0</sub> + I / m = {v0} − {I:2} / {m} = −{v:1} m/s; so the puck moves west at {v:1} m/s.",
              "I = m·v<sub>nach</sub> − m·v<sub>0</sub> → v<sub>nach</sub> = v<sub>0</sub> + I / m = {v0} − {I:2} / {m} = −{v:1} m/s; der Puck bewegt sich also mit {v:1} m/s nach Westen."),
          ]),
        },
        { // k5: ters — kızağı iten kuvvetin bitiş anı
          vars: { m: { values: [30, 40, 50] }, F0: { values: [60, 80, 100, 120] }, t1: { values: [1, 2] }, v: { values: [2, 2.5, 3, 4] },
            t2: "m * v / F0 + t1 / 2", d1: "m * v / F0", d2: "m * v / F0 + t1", d3: "2 * m * v / F0", d4: "m * v / F0 + t1 / 4" },
          where: ["t2 >= t1 + 0.5", "t2 <= 8", ...ayri(["t2", "d1", "d2", "d3", "d4"], 2), yd("t2", 2)],
          answer: "t2", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Donmuş bir göl üzerinde duran kızak, içindeki çocukla birlikte {m} kg kütlelidir. Bir kişi kızağı yatay olarak iterek hızlandırıyor: itme kuvveti ilk {t1} s'de düzgün olarak 0'dan {F0} N'a çıkıyor, sonra t<sub>2</sub> anına kadar sabit kalıyor ve itme sona eriyor (grafik). İtme bittiğinde kızağın sürati {v} m/s olduğuna göre t<sub>2</sub> kaç s'dir? (Sürtünme önemsiz)",
            "A sled resting on a frozen lake has a mass of {m} kg together with the child on it. A person pushes it horizontally: the pushing force rises uniformly from 0 to {F0} N in the first {t1} s, then stays constant until time t<sub>2</sub>, when the push stops (graph). When the push ends the sled's speed is {v} m/s. What is t<sub>2</sub>, in s? (Friction negligible)",
            "Ein Schlitten steht auf einem zugefrorenen See und hat mit dem Kind darauf die Masse {m} kg. Eine Person schiebt ihn waagerecht an: Die Schubkraft steigt in den ersten {t1} s gleichmäßig von 0 auf {F0} N, bleibt dann bis zum Zeitpunkt t<sub>2</sub> konstant, und dann endet das Schieben (Diagramm). Am Ende hat der Schlitten {v} m/s. Wie groß ist t<sub>2</sub> in s? (Reibung vernachlässigbar)")),
          steps: X((w) => [
            w("Gereken itme: I = Δp = m·v − 0 = {m} · {v} = {=m*v} N·s.", "Impulse needed: I = Δp = m·v − 0 = {m} · {v} = {=m*v} N·s.", "Nötiger Kraftstoß: I = Δp = m·v − 0 = {m} · {v} = {=m*v} N·s."),
            w("Alan: ½ · {F0} · {t1} + {F0} · (t<sub>2</sub> − {t1}) = {=m*v} → t<sub>2</sub> = {t1} + ({=m*v} − {=F0*t1/2}) / {F0} = {t2:2} s.", "Area: ½ · {F0} · {t1} + {F0} · (t<sub>2</sub> − {t1}) = {=m*v} → t<sub>2</sub> = {t1} + ({=m*v} − {=F0*t1/2}) / {F0} = {t2:2} s.", "Fläche: ½ · {F0} · {t1} + {F0} · (t<sub>2</sub> − {t1}) = {=m*v} → t<sub>2</sub> = {t1} + ({=m*v} − {=F0*t1/2}) / {F0} = {t2:2} s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-dik-yapisma-orta: dik hareket eden iki cisim yapışır; V = √(p₁² + p₂²) / (m₁ + m₂) ----------
  { // aile momentum-dik-yapisma
    // üstten görünüş: çarpışma noktası C; 1. cisim batıdan (doğuya), 2. cisim güneyden (kuzeye) gelir; sonra ortak hız oku.
    const C = [176, 98];
    const pusula = (f, x, y) => f.arrow(x, y + 14, x, y - 12, "ln", 6) + f.text(x, y - 20, FC(f, "K", "N", "N"), { size: 11, cls: "b" }) +
      f.arrow(x - 12, y + 14, x + 14, y + 14, "ln", 6) + f.text(x + 22, y + 14, FC(f, "D", "E", "O"), { size: 11, cls: "b" });
    // a: ortak hızın doğuyla açısı (derece), etV: ortak hız etiketi
    const sonraOk = (f, a, etV, L = 64) => {
      const r = (a * Math.PI) / 180, ex = C[0] + L * Math.cos(r), ey = C[1] - L * Math.sin(r);
      return f.arrow(C[0], C[1], ex, ey, "acc", 8) + f.text(ex + 6, ey - 8, etV, { a: "start", halo: true, size: 12 });
    };
    const figs = {
      1: (v, f) => { // kavşak: otomobil doğuya, kamyonet kuzeye
        const s = f.svg(340, 220), [cx, cy] = C;
        s.add(f.line(10, cy - 18, cx - 18, cy - 18, "thin"), f.line(10, cy + 18, cx - 18, cy + 18, "thin"), f.line(cx + 18, cy - 18, 330, cy - 18, "thin"), f.line(cx + 18, cy + 18, 330, cy + 18, "thin"),
          f.line(cx - 18, 8, cx - 18, cy - 18, "thin"), f.line(cx + 18, 8, cx + 18, cy - 18, "thin"), f.line(cx - 18, cy + 18, cx - 18, 212, "thin"), f.line(cx + 18, cy + 18, cx + 18, 212, "thin"),
          f.rect(40, cy - 8, 34, 16, "obj", 3), f.arrow(78, cy, 118, cy, "ln", 8), f.text(57, cy + 26, "m_1 = " + f.n(v.m1) + " kg", { halo: true, size: 11 }), f.text(98, cy - 28, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 11 }),
          f.rect(cx - 9, 168, 18, 38, "obj", 3), f.arrow(cx, 164, cx, 128, "ln", 8), f.text(cx + 24, 186, "m_2 = " + f.n(v.m2) + " kg", { a: "start", halo: true, size: 11 }), f.text(cx + 24, 146, "v_2 = " + f.n(v.v2) + " m/s", { a: "start", halo: true, size: 11 }),
          sonraOk(f, v.a, "V = ?"), pusula(f, 300, 170));
        return s;
      },
      2: (v, f) => { // buz pistinde iki patenci: ortak hız ölçülmüş, 2. patencinin sürati soruluyor
        const s = f.svg(340, 220), [cx, cy] = C;
        s.add(f.rect(8, 8, 324, 204, "ghost"), f.circle(60, cy, 11, "obj"), f.arrow(74, cy, 128, cy, "ln", 8), f.text(60, cy + 24, "m_1 = " + f.n(v.m1) + " kg", { halo: true, size: 11 }), f.text(112, cy - 16, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 11 }),
          f.circle(cx, 180, 11, "obj"), f.arrow(cx, 166, cx, 120, "ln", 8), f.text(cx + 18, 186, "m_2 = " + f.n(v.m2) + " kg", { a: "start", halo: true, size: 11 }), f.text(cx - 10, 140, "v_2 = ?", { a: "end", halo: true, size: 11 }),
          f.dot(cx, cy, 3), sonraOk(f, v.a, "V = " + f.n(v.V) + " m/s"), pusula(f, 300, 170), f.text(300, 24, FC(f, "buz", "ice", "Eis"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // hava masası: diskler yapışır, ortak hızın doğrultusu soruluyor
        const s = f.svg(340, 220), [cx, cy] = C, r = (v.th * Math.PI) / 180;
        s.add(f.rect(14, 10, 312, 200, "obj", 6), f.rect(22, 18, 296, 184, "ghost", 4),
          f.circle(66, cy, 10, "obj"), f.arrow(78, cy, 128, cy, "ln", 8), f.text(66, cy + 22, "m_1 = " + f.n(v.m1) + " kg", { halo: true, size: 11 }), f.text(116, cy - 16, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 11 }),
          f.circle(cx, 172, 10, "obj"), f.arrow(cx, 160, cx, 116, "ln", 8), f.text(cx + 16, 186, "m_2 = " + f.n(v.m2) + " kg", { a: "start", halo: true, size: 11 }), f.text(cx + 12, 140, "v_2 = " + f.n(v.v2) + " m/s", { a: "start", halo: true, size: 11 }),
          f.dashed(cx, cy, cx + 90, cy), f.arrow(cx, cy, cx + 70 * Math.cos(r), cy - 70 * Math.sin(r), "acc", 8),
          f.path(`M ${cx + 34} ${cy} A 34 34 0 0 0 ${(cx + 34 * Math.cos(r)).toFixed(1)} ${(cy - 34 * Math.sin(r)).toFixed(1)}`, "thin"),
          f.text(cx + 44 * Math.cos(r / 2), cy - 44 * Math.sin(r / 2), "θ = ?", { a: "start", halo: true, size: 12 }), pusula(f, 292, 50));
        return s;
      },
      4: (v, f) => { // uzayda iki kargo paketi cırt bantla yapışır: ısıya dönüşen enerji
        const s = f.svg(340, 220), [cx, cy] = C;
        [[30, 30], [300, 40], [320, 200], [120, 20], [320, 120]].forEach(([x, y]) => s.add(f.dot(x, y, 1.2)));
        s.add(f.rect(40, cy - 13, 30, 26, "obj", 2), f.arrow(74, cy, 124, cy, "ln", 8), f.text(55, cy + 26, "m_1 = " + f.n(v.m1) + " kg", { halo: true, size: 11 }), f.text(100, cy - 22, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 11 }),
          f.rect(cx - 15, 160, 30, 30, "obj", 2), f.arrow(cx, 156, cx, 118, "ln", 8), f.text(cx + 22, 196, "m_2 = " + f.n(v.m2) + " kg", { a: "start", halo: true, size: 11 }), f.text(cx + 12, 136, "v_2 = " + f.n(v.v2) + " m/s", { a: "start", halo: true, size: 11 }),
          f.dot(cx, cy, 3), sonraOk(f, v.a, "V"), pusula(f, 296, 160), f.text(20, 200, FC(f, "ısı: Q = ?", "heat: Q = ?", "Wärme: Q = ?"), { a: "start", halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // sahada müdahale: koşucu doğuya, savunmacı kuzeye; ortak doğrultu açısı verilmiş, kütle soruluyor
        const s = f.svg(340, 220), [cx, cy] = C, r = (v.th * Math.PI) / 180;
        s.add(f.line(10, 210, 330, 210, "thin"), f.line(10, 50, 330, 50, "ghost"),
          f.kisi(56, cy + 16, 40, 1), f.arrow(76, cy, 126, cy, "ln", 8), f.text(52, cy + 30, "m_1 = " + f.n(v.m1) + " kg", { halo: true, size: 11 }), f.text(112, cy - 16, "v_1 = " + f.n(v.v1) + " m/s", { halo: true, size: 11 }),
          f.circle(cx, 184, 7, "obj"), f.arrow(cx, 174, cx, 124, "ln", 8), f.text(cx + 14, 194, "m_2 = ?", { a: "start", halo: true, size: 11 }), f.text(cx + 10, 146, "v_2 = " + f.n(v.v2) + " m/s", { a: "start", halo: true, size: 11 }),
          f.dashed(cx, cy, cx + 90, cy), f.arrow(cx, cy, cx + 70 * Math.cos(r), cy - 70 * Math.sin(r), "acc", 8),
          f.path(`M ${cx + 34} ${cy} A 34 34 0 0 0 ${(cx + 34 * Math.cos(r)).toFixed(1)} ${(cy - 34 * Math.sin(r)).toFixed(1)}`, "thin"),
          f.text(cx + 44 * Math.cos(r / 2), cy - 44 * Math.sin(r / 2), f.n(v.th) + "°", { a: "start", halo: true, size: 12 }), pusula(f, 300, 180));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-dik-yapisma-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-dik-yapisma", outcome: "FİZ.12.1.4",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1: kavşakta otomobil (doğu) ve kamyonet (kuzey) kenetlenir — ortak sürat
          vars: { m1: { values: [1000, 1200, 1500] }, v1: { values: [10, 12, 15] }, m2: { values: [2000, 2500] }, v2: { values: [8, 10, 12] },
            p1: "m1 * v1", p2: "m2 * v2", V: "sqrt(p1 * p1 + p2 * p2) / (m1 + m2)", a: "atan(p2 / p1)",
            d1: "(p1 + p2) / (m1 + m2)", d2: "sqrt(v1 * v1 + v2 * v2)", d3: "sqrt(v1 * v1 + v2 * v2) / 2", d4: "sqrt(p1 * p1 + p2 * p2) / m1" },
          where: [...ayri(["V", "d1", "d2", "d3", "d4"], 2), yd("V", 2)],
          answer: "V", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Buzlu bir kavşakta {m1} kg kütleli bir otomobil doğuya doğru {v1} m/s, {m2} kg kütleli bir kamyonet kuzeye doğru {v2} m/s süratle ilerlerken çarpışıyor ve kenetlenip birlikte kayıyorlar. Çarpışmadan hemen sonra araçların ortak sürati kaç m/s'dir? (Çarpışma süresince yolun kuvvetleri ihmal ediliyor)",
            "At an icy junction, a car of mass {m1} kg travelling east at {v1} m/s and a pick-up truck of mass {m2} kg travelling north at {v2} m/s collide, lock together and slide on together. What is their common speed, in m/s, just after the collision? (Ignore forces from the road during the collision)",
            "Auf einer vereisten Kreuzung stoßen ein Auto der Masse {m1} kg, das mit {v1} m/s nach Osten fährt, und ein Pick-up der Masse {m2} kg, der mit {v2} m/s nach Norden fährt, zusammen, verhaken sich und rutschen gemeinsam weiter. Wie groß ist ihre gemeinsame Geschwindigkeit in m/s direkt nach dem Stoß? (Kräfte der Straße während des Stoßes vernachlässigt)")),
          steps: X((w) => [
            w("Momentum her doğrultuda korunur: p<sub>doğu</sub> = m<sub>1</sub>·v<sub>1</sub> = {p1} kg·m/s, p<sub>kuzey</sub> = m<sub>2</sub>·v<sub>2</sub> = {p2} kg·m/s; toplam p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2):0} kg·m/s.",
              "Momentum is conserved in each direction: p<sub>east</sub> = m<sub>1</sub>·v<sub>1</sub> = {p1} kg·m/s, p<sub>north</sub> = m<sub>2</sub>·v<sub>2</sub> = {p2} kg·m/s; total p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2):0} kg·m/s.",
              "Der Impuls bleibt in jeder Richtung erhalten: p<sub>Ost</sub> = m<sub>1</sub>·v<sub>1</sub> = {p1} kg·m/s, p<sub>Nord</sub> = m<sub>2</sub>·v<sub>2</sub> = {p2} kg·m/s; gesamt p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2):0} kg·m/s."),
            w("V = p / (m<sub>1</sub> + m<sub>2</sub>) = {=sqrt(p1*p1+p2*p2):0} / {=m1+m2} = {V:2} m/s.", "V = p / (m<sub>1</sub> + m<sub>2</sub>) = {=sqrt(p1*p1+p2*p2):0} / {=m1+m2} = {V:2} m/s.", "V = p / (m<sub>1</sub> + m<sub>2</sub>) = {=sqrt(p1*p1+p2*p2):0} / {=m1+m2} = {V:2} m/s."),
          ]),
        },
        { // k2: ters — patenciler sarılıp kayar; ortak sürat ölçülmüş, ikinci patencinin sürati
          vars: { m1: { values: [40, 45, 50, 55, 60, 65, 70, 75, 80] }, v1: { values: [2, 2.5, 3, 3.5, 4] }, m2: { values: [40, 45, 50, 55, 60, 65, 70, 75, 80] }, v2: { values: [2, 2.5, 3, 3.5, 4, 4.5, 5] },
            V: "sqrt((m1 * v1) ^ 2 + (m2 * v2) ^ 2) / (m1 + m2)", a: "atan(m2 * v2 / (m1 * v1))",
            d1: "sqrt(((m1 + m2) * V) ^ 2 + (m1 * v1) ^ 2) / m2", d2: "((m1 + m2) * V - m1 * v1) / m2", d3: "(m1 + m2) * V / m2", d4: "sqrt(((m1 + m2) * V) ^ 2 - (m1 * v1) ^ 2) / (m1 + m2)" },
          where: [tam("V", 2), "m1 != m2", ...ayri(["v2", "d1", "d2", "d3", "d4"], 1), yd("d1", 1), yd("d3", 1), yd("d4", 1)],
          answer: "v2", unit: "m/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Buz pistinde {m1} kg kütleli bir patenci doğuya doğru {v1} m/s süratle, {m2} kg kütleli başka bir patenci kuzeye doğru kayıyor. Karşılaştıklarında birbirlerine sarılıyorlar ve birlikte {V} m/s süratle kaymaya devam ediyorlar. Kuzeye giden patencinin çarpışmadan önceki sürati kaç m/s'dir? (Sürtünme önemsiz)",
            "On an ice rink, a skater of mass {m1} kg glides east at {v1} m/s and another skater of mass {m2} kg glides north. When they meet they hug and continue gliding together at {V} m/s. What was the speed, in m/s, of the north-moving skater before the collision? (Friction negligible)",
            "Auf einer Eisbahn gleitet eine Eisläuferin der Masse {m1} kg mit {v1} m/s nach Osten und ein Eisläufer der Masse {m2} kg nach Norden. Als sie sich treffen, umarmen sie sich und gleiten gemeinsam mit {V} m/s weiter. Wie schnell in m/s war der nach Norden gleitende Läufer vor dem Zusammenstoß? (Reibung vernachlässigbar)")),
          steps: X((w) => [
            w("Toplam momentum: p = (m<sub>1</sub> + m<sub>2</sub>)·V = {=m1+m2} · {V} = {=(m1+m2)*V:1} kg·m/s; doğu bileşeni m<sub>1</sub>·v<sub>1</sub> = {=m1*v1} kg·m/s.",
              "Total momentum: p = (m<sub>1</sub> + m<sub>2</sub>)·V = {=m1+m2} · {V} = {=(m1+m2)*V:1} kg·m/s; east component m<sub>1</sub>·v<sub>1</sub> = {=m1*v1} kg·m/s.",
              "Gesamtimpuls: p = (m<sub>1</sub> + m<sub>2</sub>)·V = {=m1+m2} · {V} = {=(m1+m2)*V:1} kg·m/s; Ostkomponente m<sub>1</sub>·v<sub>1</sub> = {=m1*v1} kg·m/s."),
            w("Kuzey bileşeni: m<sub>2</sub>·v<sub>2</sub> = √(p² − (m<sub>1</sub>·v<sub>1</sub>)²) = {=m2*v2:1} kg·m/s → v<sub>2</sub> = {=m2*v2:1} / {m2} = {v2:1} m/s.",
              "North component: m<sub>2</sub>·v<sub>2</sub> = √(p² − (m<sub>1</sub>·v<sub>1</sub>)²) = {=m2*v2:1} kg·m/s → v<sub>2</sub> = {=m2*v2:1} / {m2} = {v2:1} m/s.",
              "Nordkomponente: m<sub>2</sub>·v<sub>2</sub> = √(p² − (m<sub>1</sub>·v<sub>1</sub>)²) = {=m2*v2:1} kg·m/s → v<sub>2</sub> = {=m2*v2:1} / {m2} = {v2:1} m/s."),
          ]),
        },
        { // k3: hava masasında macunlu diskler yapışır — ortak hızın doğrultusu (açı)
          vars: { m1: { values: [0.1, 0.15, 0.2, 0.25, 0.3, 0.4] }, v1: { values: [0.2, 0.3, 0.4, 0.5, 0.6, 0.8] }, m2: { values: [0.1, 0.15, 0.2, 0.25, 0.3, 0.4] }, v2: { values: [0.2, 0.3, 0.4, 0.5, 0.6, 0.8] },
            r: "m2 * v2 / (m1 * v1)", th: "atan(r)", d1: "90 - th", d2: "atan(v2 / v1)", d3: "45", d4: "atan(m2 / m1)" },
          where: ["min(abs(r - 0.75), abs(r - 4 / 3)) < 0.000001", "m1 != m2", ...ayri(["th", "d1", "d2", "d3", "d4"], 0)],
          answer: "th", unit: "°", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Sürtünmesiz bir hava masasında {m1} kg kütleli bir disk doğuya doğru {v1} m/s, kenarına macun sürülmüş {m2} kg kütleli başka bir disk kuzeye doğru {v2} m/s süratle kayıyor. Diskler çarpışıp yapışıyor. Yapışık disklerin hareket doğrultusunun doğu yönüyle yaptığı θ açısı kaç derecedir? (sin 37° = 0,6, cos 37° = 0,8)",
            "On a frictionless air table, a puck of mass {m1} kg slides east at {v1} m/s and another puck of mass {m2} kg, with putty on its edge, slides north at {v2} m/s. The pucks collide and stick together. What is the angle θ, in degrees, between the direction of motion of the joined pucks and east? (sin 37° = 0.6, cos 37° = 0.8)",
            "Auf einem reibungsfreien Lufttisch gleitet ein Puck der Masse {m1} kg mit {v1} m/s nach Osten und ein zweiter Puck der Masse {m2} kg mit Knetmasse am Rand mit {v2} m/s nach Norden. Die Pucks stoßen zusammen und haften aneinander. Welchen Winkel θ in Grad bildet die Bewegungsrichtung der verbundenen Pucks mit der Ostrichtung? (sin 37° = 0,6, cos 37° = 0,8)")),
          steps: X((w) => [
            w("Momentum bileşenleri korunur: p<sub>doğu</sub> = m<sub>1</sub>·v<sub>1</sub> = {=m1*v1:3} kg·m/s, p<sub>kuzey</sub> = m<sub>2</sub>·v<sub>2</sub> = {=m2*v2:3} kg·m/s.",
              "The momentum components are conserved: p<sub>east</sub> = m<sub>1</sub>·v<sub>1</sub> = {=m1*v1:3} kg·m/s, p<sub>north</sub> = m<sub>2</sub>·v<sub>2</sub> = {=m2*v2:3} kg·m/s.",
              "Die Impulskomponenten bleiben erhalten: p<sub>Ost</sub> = m<sub>1</sub>·v<sub>1</sub> = {=m1*v1:3} kg·m/s, p<sub>Nord</sub> = m<sub>2</sub>·v<sub>2</sub> = {=m2*v2:3} kg·m/s."),
            w("tan θ = p<sub>kuzey</sub> / p<sub>doğu</sub> = {r:2} → θ = {th:0}° (hız oranı değil, momentum oranı belirler).", "tan θ = p<sub>north</sub> / p<sub>east</sub> = {r:2} → θ = {th:0}° (the momentum ratio decides, not the speed ratio).", "tan θ = p<sub>Nord</sub> / p<sub>Ost</sub> = {r:2} → θ = {th:0}° (entscheidend ist das Impuls-, nicht das Geschwindigkeitsverhältnis)."),
          ]),
        },
        { // k4: uzayda kargo paketleri yapışır — ısıya dönüşen kinetik enerji
          vars: { m1: { values: [50, 80, 100, 120] }, v1: { values: [1, 1.5, 2, 3] }, m2: { values: [60, 90, 150, 200] }, v2: { values: [1, 2, 2.5] },
            K0: "0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2", V: "sqrt((m1 * v1) ^ 2 + (m2 * v2) ^ 2) / (m1 + m2)", K1: "0.5 * (m1 + m2) * V * V", Q: "K0 - K1", a: "atan(m2 * v2 / (m1 * v1))",
            d2: "K0 - 0.5 * (m1 * v1 + m2 * v2) ^ 2 / (m1 + m2)" },
          where: [...ayri(["Q", "K0", "K1", "d2", "0"], 1), yd("Q", 1), yd("K1", 1), yd("d2", 1)],
          answer: "Q", unit: "J", decimals: 1,
          distractors: ["K0", "K1", "d2", "0"],
          figure: figs[4],
          text: X((w) => w("Uzay istasyonunun yakınında, istasyona göre {m1} kg kütleli bir kargo paketi doğuya doğru {v1} m/s, {m2} kg kütleli başka bir paket kuzeye doğru {v2} m/s süratle ilerliyor. Paketler çarpışıp cırt bantlarıyla yapışıyor. Çarpışmada kaybolan (ısıya ve şekil değişikliğine dönüşen) kinetik enerji kaç J'dür?",
            "Near a space station, relative to the station, a cargo package of mass {m1} kg moves east at {v1} m/s and another package of mass {m2} kg moves north at {v2} m/s. The packages collide and stick together with their Velcro strips. How many joules of kinetic energy are lost in the collision (turned into heat and deformation)?",
            "In der Nähe einer Raumstation bewegt sich relativ zur Station ein Frachtpaket der Masse {m1} kg mit {v1} m/s nach Osten und ein zweites Paket der Masse {m2} kg mit {v2} m/s nach Norden. Die Pakete stoßen zusammen und haften mit ihren Klettbändern aneinander. Wie viel kinetische Energie in J geht beim Stoß verloren (in Wärme und Verformung)?")),
          steps: X((w) => [
            w("Ortak sürat (momentum korunumu, dik bileşenler): V = √(({=m1*v1})² + ({=m2*v2})²) / {=m1+m2} = {V:3} m/s.", "Common speed (momentum conservation, perpendicular components): V = √(({=m1*v1})² + ({=m2*v2})²) / {=m1+m2} = {V:3} m/s.", "Gemeinsame Geschwindigkeit (Impulserhaltung, senkrechte Komponenten): V = √(({=m1*v1})² + ({=m2*v2})²) / {=m1+m2} = {V:3} m/s."),
            w("Enerji: E<sub>önce</sub> = ½·m<sub>1</sub>·v<sub>1</sub>² + ½·m<sub>2</sub>·v<sub>2</sub>² = {K0:1} J, E<sub>sonra</sub> = ½·(m<sub>1</sub> + m<sub>2</sub>)·V² = {K1:1} J; kayıp = {Q:1} J.",
              "Energy: E<sub>before</sub> = ½·m<sub>1</sub>·v<sub>1</sub>² + ½·m<sub>2</sub>·v<sub>2</sub>² = {K0:1} J, E<sub>after</sub> = ½·(m<sub>1</sub> + m<sub>2</sub>)·V² = {K1:1} J; loss = {Q:1} J.",
              "Energie: E<sub>vor</sub> = ½·m<sub>1</sub>·v<sub>1</sub>² + ½·m<sub>2</sub>·v<sub>2</sub>² = {K0:1} J, E<sub>nach</sub> = ½·(m<sub>1</sub> + m<sub>2</sub>)·V² = {K1:1} J; Verlust = {Q:1} J."),
          ]),
        },
        { // k5: ters — sahada koşucu ile savunmacı kenetlenir; ortak doğrultu açısından savunmacının kütlesi
          vars: { m1: { values: [70, 80, 90, 100, 110] }, v1: { values: [6, 7, 8] }, v2: { values: [4, 5, 6] }, th: { values: [37, 53] }, tn: "if(th == 37, 0.75, 4 / 3)",
            m2: "tn * m1 * v1 / v2", d1: "m1 * v1 / (tn * v2)", d2: "tn * m1 * v2 / v1", d3: "m1 * v1 / v2", d4: "tn * m1" },
          where: [tam("m2", 0), "m2 >= 60", "m2 <= 130", ...ayri(["m2", "d1", "d2", "d3", "d4"], 0), yd("d1", 0), yd("d2", 0), yd("d4", 0)],
          answer: "m2", unit: "kg", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Islak çimde {m1} kg kütleli bir koşucu doğuya doğru {v1} m/s süratle koşarken, kuzeye doğru {v2} m/s süratle koşan bir savunmacı ona çarpıp sarılıyor. Kenetlenen oyuncular, doğu yönüyle {th}° açı yapan doğrultuda birlikte kayıyor. Savunmacının kütlesi kaç kg'dır? (Çarpışma süresince zeminin yatay kuvvetleri ihmal ediliyor; sin 37° = 0,6, cos 37° = 0,8)",
            "On wet grass, a runner of mass {m1} kg is running east at {v1} m/s when a defender running north at {v2} m/s crashes into him and holds on. The two players slide on together in a direction at {th}° to east. What is the defender's mass, in kg? (Ignore horizontal forces from the ground during the collision; sin 37° = 0.6, cos 37° = 0.8)",
            "Auf nassem Rasen läuft ein Läufer der Masse {m1} kg mit {v1} m/s nach Osten, als ein mit {v2} m/s nach Norden laufender Verteidiger in ihn hineinläuft und ihn festhält. Die beiden rutschen gemeinsam in eine Richtung unter {th}° zur Ostrichtung weiter. Welche Masse in kg hat der Verteidiger? (Waagerechte Kräfte des Bodens während des Stoßes vernachlässigt; sin 37° = 0,6, cos 37° = 0,8)")),
          steps: X((w) => [
            w("Ortak momentumun doğrultusu bileşenlerin oranıdır: tan {th}° = p<sub>kuzey</sub> / p<sub>doğu</sub> = (m<sub>2</sub>·v<sub>2</sub>) / (m<sub>1</sub>·v<sub>1</sub>), tan {th}° = {tn:2}.",
              "The direction of the common momentum is set by the ratio of the components: tan {th}° = p<sub>north</sub> / p<sub>east</sub> = (m<sub>2</sub>·v<sub>2</sub>) / (m<sub>1</sub>·v<sub>1</sub>), tan {th}° = {tn:2}.",
              "Die Richtung des gemeinsamen Impulses ergibt sich aus dem Verhältnis der Komponenten: tan {th}° = p<sub>Nord</sub> / p<sub>Ost</sub> = (m<sub>2</sub>·v<sub>2</sub>) / (m<sub>1</sub>·v<sub>1</sub>), tan {th}° = {tn:2}."),
            w("m<sub>2</sub> = tan {th}° · m<sub>1</sub>·v<sub>1</sub> / v<sub>2</sub> = {tn:2} · {=m1*v1} / {v2} = {m2:0} kg.", "m<sub>2</sub> = tan {th}° · m<sub>1</sub>·v<sub>1</sub> / v<sub>2</sub> = {tn:2} · {=m1*v1} / {v2} = {m2:0} kg.", "m<sub>2</sub> = tan {th}° · m<sub>1</sub>·v<sub>1</sub> / v<sub>2</sub> = {tn:2} · {=m1*v1} / {v2} = {m2:0} kg."),
          ]),
        },
      ],
    });
  }
})();
