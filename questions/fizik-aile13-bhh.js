// FİZİK · bhh (12. sınıf) — yeni açık uçlu kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile13-bhh.js) yeniden hesaplar. Hesaplarda π = 3, g = 10 m/s² (metinde belirtilir).
(function () {
  "use strict";

  // ---------- fiz12-bhh-sarkac-acik: basit sarkaç (T = 2π√(L/g′)), beş farklı düzenek ----------
  { // aile bhh-sarkac
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    // ortak sarkaç çizimi: (px, py) askı; Lp = ölçekli boy (px); bobin sağa 10° çekilmiş, hayalet solda; boy ölçüsü sağda
    const sark = (f, v, px, py, Lp, r, ad, W) => {
      const a = Math.PI / 18, bx0 = px + Lp * Math.sin(a), by0 = py + Lp * Math.cos(a), mx = (px + bx0) / 2 + 16 * Math.cos(a), my = (py + by0) / 2 - 16 * Math.sin(a);
      return f.sarkac({ px, py, L: Lp, aci: 10, r, iki: true, tavanW: W || 34 }) + f.uzaklik(px, py, bx0, by0, "", -16) + f.text(mx + 8, my, ad, { a: "start", cls: "mut", halo: true });
    };
    const bob = (px, py, Lp, r) => [px + Lp * Math.sin(Math.PI / 18), py + Lp * Math.cos(Math.PI / 18) + r + 13];
    const figs = {
      1: (v, f) => { // sarkaçlı duvar saati (42 px/m)
        const s = f.svg(340, Math.round(v.L * 90 + 108)), Lp = v.L * 90, [bx, by] = bob(170, 38, Lp, 9);
        s.add(f.rect(70, 10, 200, Lp + 72, "obj", 6), f.rect(90, 14, 160, 16, "thin", 3), sark(f, v, 170, 38, Lp, 9, "L = " + f.n(v.L) + " m"), f.text(bx, by + 4, "A = " + f.n(v.A) + " cm", { halo: true }));
        s.add(f.text(170, Math.round(v.L * 90 + 100), FC(f, "(genlik ölçekli değil)", "(amplitude not to scale)", "(Amplitude nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // gök cismi yüzeyinde sarkaç (32 px/m), sehpa
        const s = f.svg(340, 210), Lp = v.L * 28, yz = 176, [bx, by] = bob(190, 30, Lp, 9);
        s.add(f.ground(10, 330, yz), f.line(80, yz, 80, 30), f.line(80, 30, 224, 30), sark(f, v, 190, 30, Lp, 9, "L = " + f.n(v.L) + " m"),
          f.text(bx, by + 4, "A = " + f.n(v.A) + " cm", { halo: true }), f.text(14, 14, FC(f, v.sw === 0 ? "Ay" : "Mars", v.sw === 0 ? "Moon" : "Mars", v.sw === 0 ? "Mond" : "Mars") + ": g = " + f.n(v.gE) + " m/s²", { halo: true, a: "start" }));
        s.add(f.text(170, 202, FC(f, "(genlik ölçekli değil)", "(amplitude not to scale)", "(Amplitude nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // ivmeli asansör kabini (40 px/m)
        const s = f.svg(340, 230), Lp = v.L * 40, [bx, by] = bob(100, 34, Lp, 9), top = 10, bot = Math.max(by + 22, 150), up = v.sg > 0;
        s.add(f.rect(20, top, 180, bot - top, "obj", 4), sark(f, v, 100, 34, Lp, 9, "L = " + f.n(v.L) + " m"), f.text(bx, by + 4, "A = " + f.n(v.A) + " cm", { halo: true }),
          f.arrow(270, up ? 130 : 70, 270, up ? 70 : 130, "acc", 9), f.text(270, 148, "a = " + f.n(v.a) + " m/s²", { halo: true }), f.text(270, 54, FC(f, up ? "yukarı ivmeli" : "aşağı ivmeli", up ? "accelerating up" : "accelerating down", up ? "beschleunigt nach oben" : "beschleunigt nach unten"), { halo: true, cls: "mut" }));
        s.add(f.text(170, 222, FC(f, "(genlik ölçekli değil)", "(amplitude not to scale)", "(Amplitude nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // Foucault sarkacı (2 px/m), tavan–zemin
        const s = f.svg(340, 190), Lp = v.L * 2, [bx, by] = bob(170, 12, Lp, 12);
        s.add(sark(f, v, 170, 12, Lp, 12, "L = " + f.n(v.L) + " m", 60), f.ground(40, 300, by + 20), f.text(bx, by + 4, "A = " + f.n(v.A) + " cm", { halo: true }));
        s.add(f.text(170, 176, FC(f, "(genlik ölçekli değil)", "(amplitude not to scale)", "(Amplitude nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // salıncak (30 px/m)
        const s = f.svg(340, 216), Lp = v.L * 30;
        s.add(f.salincak({ cx: 170, yT: 12, L: Lp, w: 34, aci: 12, tavanW: 56 }), f.ground(30, 310, 12 + Lp + 36), f.dimV(244, 12, 12 + Lp, "L = " + f.n(v.L) + " m", false, true), f.text(250, 12 + Lp + 20, "A = " + f.n(v.A) + " cm", { halo: true, a: "start" }));
        s.add(f.text(170, 208, FC(f, "(genlik ölçekli değil)", "(amplitude not to scale)", "(Amplitude nicht maßstäblich)"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
    };
    const base = { T: "6 * sqrt(L / gE)", N: "t / T", vm: "sqrt(gE / L) * A" };
    QB.add({
      id: "fiz12-bhh-sarkac-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-sarkac",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "s", answer: "T", decimals: 2,
          text: L3("Sarkacın periyodu kaç saniyedir? (π = 3 alınız.)", "What is the period of the pendulum, in seconds? (Take π = 3.)", "Wie groß ist die Periodendauer des Pendels in Sekunden? (π = 3.)"),
          partial: [{ points: 1, text: L3("T = 2π√(L/g) bağıntısını doğru yazar.", "Writes T = 2π√(L/g) correctly.", "Schreibt T = 2π√(L/g) richtig auf.") }],
          solution: L3("T = 2π√(L/g) = 2 · 3 · √({L} / {gE}) = {T:2} s.", "T = 2π√(L/g) = 2 · 3 · √({L} / {gE}) = {T:2} s.", "T = 2π√(L/g) = 2 · 3 · √({L} / {gE}) = {T:2} s.") },
        { kind: "number", points: 2, unit: "", answer: "N", decimals: 0,
          text: L3("Sarkaç {t} s'de kaç tam salınım yapar?", "How many complete oscillations does the pendulum make in {t} s?", "Wie viele vollständige Schwingungen macht das Pendel in {t} s?"),
          solution: L3("N = t / T = {t} / {T:2} = {N:0} salınım.", "N = t / T = {t} / {T:2} = {N:0} oscillations.", "N = t / T = {t} / {T:2} = {N:0} Schwingungen.") },
        { kind: "number", points: 2, unit: "cm/s", answer: "vm", decimals: 1,
          text: L3("Genliği A = {A} cm ise sarkacın en büyük sürati kaç cm/s'dir? (Küçük açılar için salınım basit harmoniktir.)", "If the amplitude is A = {A} cm, what is the maximum speed of the pendulum, in cm/s? (For small angles the motion is simple harmonic.)", "Wie groß ist die maximale Geschwindigkeit des Pendels in cm/s, wenn die Amplitude A = {A} cm beträgt? (Für kleine Winkel ist die Schwingung harmonisch.)"),
          partial: [{ points: 1, text: L3("v<sub>maks</sub> = ω·A ve ω = 2π/T bağıntısını yazar.", "Writes v<sub>max</sub> = ω·A and ω = 2π/T.", "Schreibt v<sub>max</sub> = ω·A und ω = 2π/T.") }],
          solution: L3("ω = 2π / T = 6 / {T:2} = {=6/T:2} rad/s. v<sub>maks</sub> = ω·A = {=6/T:2} · {A} = {vm:1} cm/s (denge konumundan geçerken).", "ω = 2π / T = 6 / {T:2} = {=6/T:2} rad/s. v<sub>max</sub> = ω·A = {=6/T:2} · {A} = {vm:1} cm/s (at the equilibrium position).", "ω = 2π / T = 6 / {T:2} = {=6/T:2} rad/s. v<sub>max</sub> = ω·A = {=6/T:2} · {A} = {vm:1} cm/s (in der Gleichgewichtslage).") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Sarkacın bobinini daha ağır bir bobinle değiştirirsek periyot uzar, çünkü ağır cisim daha yavaş salınır.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “If we replace the bob by a heavier one the period gets longer, because a heavy body swings more slowly.” Evaluate this claim using your results.", "Ein Schüler sagt: „Ersetzen wir das Gewicht durch ein schwereres, wird die Periodendauer länger, weil ein schwerer Körper langsamer schwingt.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Katılmam. T = 2π√(L/g) bağıntısında kütle yoktur: ağır bobinde geri çağırıcı kuvvet (mg·sinθ) de, eylemsizlik de (m) aynı oranda büyür; bu yüzden ivme ve periyot değişmez (burada T = {T:2} s kalır, en büyük sürat de aynıdır). Periyodu yalnızca boy (L) ve etkin yerçekimi ivmesi değiştirir.", "I disagree. The mass does not appear in T = 2π√(L/g): for a heavier bob both the restoring force (mg·sinθ) and the inertia (m) grow in the same proportion, so the acceleration and the period stay the same (here T stays {T:2} s, and so does the maximum speed). Only the length L and the effective gravitational acceleration change the period.", "Ich stimme nicht zu. In T = 2π√(L/g) kommt die Masse nicht vor: Bei einem schwereren Gewicht wachsen Rückstellkraft (mg·sinθ) und Trägheit (m) im gleichen Verhältnis, daher bleiben Beschleunigung und Periodendauer gleich (hier bleibt T = {T:2} s, ebenso die maximale Geschwindigkeit). Nur die Länge L und die effektive Fallbeschleunigung ändern die Periodendauer."),
          rubric: [{ points: 1, text: L3("Periyodun kütleden bağımsız olduğunu belirtir (T = 2π√(L/g)).", "States that the period is independent of mass (T = 2π√(L/g)).", "Gibt an, dass die Periodendauer von der Masse unabhängig ist (T = 2π√(L/g)).") }, { points: 1, text: L3("Neden bağımsız olduğunu (kuvvet ve eylemsizlik aynı oranda artar) ya da neye bağlı olduğunu (L, g) açıklar.", "Explains why (force and inertia scale together) or what it does depend on (L, g).", "Erklärt warum (Kraft und Trägheit wachsen gleich) oder wovon sie abhängt (L, g).") }] },
      ],
      scenarios: [
        { // k1: sarkaçlı duvar saati, g = 10
          vars: { L: { values: [0.4, 0.9] }, gE: "10", t: { values: [30, 36, 48, 54, 60, 72, 90, 120] }, A: { values: [2, 3, 4, 5, 6] }, ...base },
          where: [ex("T", 2), ex("N", 0), ex("vm", 1)], figure: figs[1],
          text: X((w) => w("Bir duvar saatinin sarkacı, {L} m boyunda hafif bir çubuğun ucundaki küçük bir bobinden oluşmaktadır. Sarkaç denge konumundan A = {A} cm yana çekilip bırakılıyor ve küçük açılarla salınıyor. Yerçekimi ivmesi g = 10 m/s² alınacaktır. Aşağıdaki soruları cevaplayınız.",
            "The pendulum of a wall clock is a small bob at the end of a light rod {L} m long. It is pulled A = {A} cm aside from its equilibrium position and released, swinging through small angles. Take g = 10 m/s². Answer the questions below.",
            "Das Pendel einer Wanduhr besteht aus einem kleinen Gewicht am Ende einer leichten Stange von {L} m Länge. Es wird um A = {A} cm aus der Gleichgewichtslage ausgelenkt und losgelassen und schwingt mit kleinen Winkeln. Nimm g = 10 m/s². Beantworte die folgenden Fragen.")),
        },
        { // k2: Ay ya da Mars yüzeyinde sarkaç
          vars: { sw: { values: [0, 1] }, L: { values: [0.4, 0.9, 1.6, 2.5, 3.6] }, gE: "if(sw == 0, 1.6, 3.6)", t: { values: [30, 36, 45, 60, 90, 120] }, A: { values: [2, 3, 4, 5, 6] }, ...base },
          where: [ex("T", 2), ex("N", 0), ex("vm", 1)], figure: figs[2],
          text: X((w) => w("Bir astronot, sehpaya asılı {L} m boyunda bir sarkacı {if:sw == 0|Ay'ın|Mars'ın} yüzeyinde A = {A} cm yana çekip bırakıyor; sarkaç küçük açılarla salınıyor. {if:sw == 0|Ay|Mars} yüzeyindeki yerçekimi ivmesi {gE} m/s² alınacaktır (Mars için yaklaşık değerdir). Aşağıdaki soruları cevaplayınız.",
            "An astronaut pulls a pendulum {L} m long, hung from a stand on the surface of {if:sw == 0|the Moon|Mars}, A = {A} cm aside and releases it; it swings through small angles. Take the gravitational acceleration at the surface of {if:sw == 0|the Moon|Mars} as {gE} m/s² (an approximate value for Mars). Answer the questions below.",
            "Ein Astronaut lenkt ein an einem Ständer aufgehängtes Pendel der Länge {L} m auf der Oberfläche von {if:sw == 0|dem Mond|dem Mars} um A = {A} cm aus und lässt es los; es schwingt mit kleinen Winkeln. Die Fallbeschleunigung an der Oberfläche von {if:sw == 0|dem Mond|dem Mars} beträgt {gE} m/s² (für den Mars ein Näherungswert). Beantworte die folgenden Fragen.")),
        },
        { // k3: ivmeli asansör (g_etkin = g ± a)
          vars: { sg: { values: [1, -1] }, a: { values: [2.5, 5, 6] }, L: { values: [0.5, 0.6, 0.8, 1, 1.2, 1.8, 2, 2.4, 2.7, 3.2] }, gE: "10 + sg * a", t: { values: [24, 30, 36, 45, 48, 54, 60, 72, 90, 120] }, A: { values: [2, 3, 4, 5, 6] }, ...base },
          where: [ex("T", 2), ex("N", 0), ex("vm", 1)], figure: figs[3],
          text: X((w) => w("Bir asansör kabininin tavanına {L} m boyunda bir sarkaç asılmıştır. Kabin {if:sg == 1|yukarı|aşağı} doğru a = {a} m/s² sabit ivmeyle hızlanırken sarkaç kabine göre A = {A} cm genlikle küçük açılarla salınıyor. Kabin içindeki gözlemci için etkin yerçekimi ivmesi g′ = {gE} m/s²'dir (g = 10 m/s²; π = 3). Aşağıdaki soruları cevaplayınız.",
            "A pendulum {L} m long hangs from the ceiling of an elevator cabin. While the cabin accelerates {if:sg == 1|upwards|downwards} at a constant a = {a} m/s², the pendulum swings with small angles with amplitude A = {A} cm relative to the cabin. For an observer in the cabin the effective gravitational acceleration is g′ = {gE} m/s² (g = 10 m/s²; π = 3). Answer the questions below.",
            "An der Decke einer Aufzugskabine hängt ein Pendel der Länge {L} m. Während die Kabine mit konstantem a = {a} m/s² {if:sg == 1|nach oben|nach unten} beschleunigt, schwingt das Pendel relativ zur Kabine mit kleinen Winkeln und der Amplitude A = {A} cm. Für einen Beobachter in der Kabine beträgt die effektive Fallbeschleunigung g′ = {gE} m/s² (g = 10 m/s²; π = 3). Beantworte die folgenden Fragen.")),
          parts: [{ solution: L3("T = 2π√(L/g′) = 2 · 3 · √({L} / {gE}) = {T:2} s.", "T = 2π√(L/g′) = 2 · 3 · √({L} / {gE}) = {T:2} s.", "T = 2π√(L/g′) = 2 · 3 · √({L} / {gE}) = {T:2} s.") }, {}, {}, {}],
        },
        { // k4: Foucault sarkacı (müze, uzun tel)
          vars: { L: { values: [22.5, 40, 62.5] }, gE: "10", t: { values: [90, 108, 120, 180, 240, 300, 360, 600] }, A: { values: [100, 150, 200] }, ...base },
          where: [ex("T", 2), ex("N", 0), ex("vm", 1)], figure: figs[4],
          text: X((w) => w("Bir müzenin kubbesinden, {L} m uzunluğunda ince bir telle ağır bir küre (Foucault sarkacı) asılmıştır. Küre sağa A = {A} cm çekilip bırakılıyor; açılar küçük olduğundan salınım basit harmoniktir. Yerçekimi ivmesi g = 10 m/s² alınacaktır. Aşağıdaki soruları cevaplayınız.",
            "A heavy sphere (a Foucault pendulum) hangs from the dome of a museum on a thin wire {L} m long. It is pulled A = {A} cm to the right and released; since the angles are small the motion is simple harmonic. Take g = 10 m/s². Answer the questions below.",
            "Von der Kuppel eines Museums hängt an einem dünnen Draht der Länge {L} m eine schwere Kugel (Foucault-Pendel). Sie wird A = {A} cm nach rechts ausgelenkt und losgelassen; wegen der kleinen Winkel ist die Schwingung harmonisch. Nimm g = 10 m/s². Beantworte die folgenden Fragen.")),
        },
        { // k5: oyun parkı salıncağı
          vars: { L: { values: [2.5, 3.6, 4.9] }, gE: "10", t: { values: [30, 36, 42, 60, 90, 120] }, A: { values: [20, 30, 40, 50] }, ...base },
          where: [ex("T", 2), ex("N", 0), ex("vm", 1)], figure: figs[5],
          text: X((w) => w("Bir oyun parkındaki salıncağın zincirleri çocuğun ağırlık merkezine kadar {L} m uzunluğunda olup salıncak küçük genlikli (A = {A} cm) sarkaç gibi salınmaktadır; çocuk ve oturağı bir noktasal kütle sayılacaktır. Yerçekimi ivmesi g = 10 m/s² alınacaktır. Aşağıdaki soruları cevaplayınız.",
            "The chains of a playground swing reach the child's centre of mass over a length of {L} m, and the swing moves like a pendulum of small amplitude (A = {A} cm); treat child and seat as one point mass. Take g = 10 m/s². Answer the questions below.",
            "Die Ketten einer Spielplatzschaukel reichen bis zum Schwerpunkt des Kindes über eine Länge von {L} m, und die Schaukel schwingt wie ein Pendel kleiner Amplitude (A = {A} cm); Kind und Sitz gelten als ein Massenpunkt. Nimm g = 10 m/s². Beantworte die folgenden Fragen.")),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-yatay-yay-enerji-acik: yay–kütle sisteminde enerji (beş düzenek) ----------
  { // aile bhh-yay-enerji
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const kg = (f, m) => f.n(m) + " kg";
    const figs = {
      1: (v, f) => { // hava rayında araba, yay gerilmiş (4 px/cm)
        const s = f.svg(340, 130), xO = 170, Ap = v.A * 4;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO + Ap, bw: 46, bh: 28, tur: "cart", ad: kg(f, v.m), zemin: "plain", xEnd: 330, xO, adO: "x = 0", A: Ap, adA: "A = " + f.n(v.A) + " cm" }));
        return s;
      },
      2: (v, f) => { // buz üstünde blok, x0 konumunda v1 ile geçiyor
        const s = f.svg(340, 130), xO = 160, xp = v.x * 4, xc = xO + xp;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc, bw: 46, bh: 28, tur: "puck", ad: kg(f, v.m), zemin: "buz", xEnd: 330, xO, adO: "x = 0" }), f.dimH(xO, xc, 52, "x₀ = " + f.n(v.x) + " cm", false, true),
          f.arrow(xc - 10, 30, xc + 40, 30, "acc", 8), f.text(xc + 15, 14, "v₁ = " + f.n(v.v1) + " m/s", { halo: true }));
        return s;
      },
      3: (v, f) => { // sıkıştırılmış yaylı kızak (kar), A px: 4 px/cm
        const s = f.svg(340, 130), xO = 180, Ap = v.A * 4;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO - Ap, bw: 50, bh: 26, tur: "sled", ad: kg(f, v.m), zemin: "kar", xEnd: 330, xO, adO: "x = 0" }), f.dimH(xO - Ap, xO, 62, "A = " + f.n(v.A) + " cm", false, true));
        return s;
      },
      4: (v, f) => { // vagon tamponu (ölçekli değil: yay uzunluğu simgesel)
        const s = f.svg(340, 130), xO = 120;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO + 34, bw: 60, bh: 30, tur: "wagon", ad: kg(f, v.m), zemin: "ray", xEnd: 330, xO, adO: "x = 0" }), f.arrow(xO + 64, 50, xO + 14, 50, "acc", 8), f.text(xO + 40, 36, "v₀ = " + f.n(v.v1) + " m/s", { halo: true }));
        return s;
      },
      5: (v, f) => { // iki yay arasında blok
        const s = f.svg(340, 130), xO = 170, Ap = v.A * 4, xc = xO + Ap, ym = 78, bw = 44;
        s.add(f.ground(10, 330, 94), f.line(24, 40, 24, 94), f.line(316, 40, 316, 94), f.yayCiz(24, ym, xc - bw / 2, ym, 8, 7), f.yayCiz(xc + bw / 2, ym, 316, ym, 8, 7),
          f.nesne("wood", xc - bw / 2, 64, bw, 30, ""), f.text(xc, 52, kg(f, v.m), { halo: true }), f.line(xO, 40, xO, 100, "dash"), f.text(xO, 114, "x = 0", { cls: "b", halo: true }),
          f.dimH(xO, xc, 30, "A = " + f.n(v.A) + " cm", false, true), f.text(85, 114, "k₁ = " + f.n(v.ka) + " N/m", { halo: true }), f.text(260, 114, "k₂ = " + f.n(v.kb) + " N/m", { halo: true }));
        return s;
      },
    };
    const base = { k: "m * w * w", Am: "A / 100", x: "fr * A", E: "0.5 * k * Am * Am", vm: "w * Am", vx: "w * sqrt(Am * Am - (x / 100) * (x / 100))", v1: "w * Am * sqrt(1 - fr * fr)" };
    const common = { m: { values: [0.2, 0.5, 1, 2] }, w: { values: [4, 5, 10] }, A: { values: [5, 10, 15, 20] }, fr: { values: [0.6, 0.8] } };
    QB.add({
      id: "fiz12-bhh-yatay-yay-enerji-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-yay-enerji",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "J", answer: "E", decimals: 3,
          text: L3("Sistemin toplam mekanik enerjisi kaç J'dür?", "What is the total mechanical energy of the system, in J?", "Wie groß ist die mechanische Gesamtenergie des Systems, in J?"),
          partial: [{ points: 1, text: L3("Uç noktada enerjinin tamamının yay enerjisi olduğunu yazar: E = ½·k·A².", "States that at the end point all the energy is spring energy: E = ½·k·A².", "Gibt an, dass am Umkehrpunkt die gesamte Energie Federenergie ist: E = ½·k·A².") }],
          solution: L3("Genlikte hız sıfırdır: E = ½·k·A² = ½ · {k:1} · {Am:3}² = {E:3} J.", "At maximum displacement the speed is zero: E = ½·k·A² = ½ · {k:1} · {Am:3}² = {E:3} J.", "Bei maximaler Auslenkung ist die Geschwindigkeit null: E = ½·k·A² = ½ · {k:1} · {Am:3}² = {E:3} J.") },
        { kind: "number", points: 2, unit: "m/s", answer: "vm", decimals: 2,
          text: L3("Cismin denge konumundan geçerkenki sürati (en büyük sürat) kaç m/s'dir?", "What is the speed of the body as it passes the equilibrium position (its maximum speed), in m/s?", "Wie groß ist die Geschwindigkeit des Körpers beim Durchgang durch die Gleichgewichtslage (Höchstgeschwindigkeit), in m/s?"),
          partial: [{ points: 1, text: L3("Denge konumunda enerjinin tamamının kinetik olduğunu yazar.", "States that at equilibrium all the energy is kinetic.", "Gibt an, dass in der Gleichgewichtslage alle Energie kinetisch ist.") }],
          solution: L3("½·m·v² = E → v = √(2E/m) = √(2 · {E:3} / {m}) = {vm:2} m/s.", "½·m·v² = E → v = √(2E/m) = √(2 · {E:3} / {m}) = {vm:2} m/s.", "½·m·v² = E → v = √(2E/m) = √(2 · {E:3} / {m}) = {vm:2} m/s.") },
        { kind: "number", points: 2, unit: "m/s", answer: "vx", decimals: 2,
          text: L3("Cisim denge konumundan x = {x} cm uzaktayken sürati kaç m/s'dir?", "What is the speed of the body when it is x = {x} cm from the equilibrium position, in m/s?", "Wie groß ist die Geschwindigkeit des Körpers, wenn er x = {x} cm von der Gleichgewichtslage entfernt ist, in m/s?"),
          partial: [{ points: 1, text: L3("Enerji korunumunu yazar: E = ½·m·v² + ½·k·x².", "Writes energy conservation: E = ½·m·v² + ½·k·x².", "Schreibt den Energieerhalt: E = ½·m·v² + ½·k·x².") }],
          solution: L3("E = ½·m·v² + ½·k·x² → v = √(2·(E − ½·k·x²) / m) = √(2 · ({E:3} − {=0.5*k*(x/100)*(x/100):3}) / {m}) = {vx:2} m/s.", "E = ½·m·v² + ½·k·x² → v = √(2·(E − ½·k·x²) / m) = √(2 · ({E:3} − {=0.5*k*(x/100)*(x/100):3}) / {m}) = {vx:2} m/s.", "E = ½·m·v² + ½·k·x² → v = √(2·(E − ½·k·x²) / m) = √(2 · ({E:3} − {=0.5*k*(x/100)*(x/100):3}) / {m}) = {vx:2} m/s.") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Genliği iki katına çıkarırsak cisim iki kat uzağa gideceği için periyot da iki katına çıkar.” diyor. Bu düzenek için genlik iki katına çıkarılınca toplam enerjinin, en büyük süratin ve periyodun nasıl değiştiğini açıklayarak bu görüşü değerlendiriniz. (Periyot için T = 2π√(m/k), π = 3.)", "A student says: “If we double the amplitude the body travels twice as far, so the period doubles too.” Evaluate this claim by explaining how the total energy, the maximum speed and the period change when the amplitude is doubled. (For the period use T = 2π√(m/k), π = 3.)", "Ein Schüler sagt: „Verdoppeln wir die Amplitude, legt der Körper den doppelten Weg zurück, also verdoppelt sich auch die Periodendauer.“ Beurteile diese Aussage, indem du erklärst, wie sich Gesamtenergie, Höchstgeschwindigkeit und Periodendauer bei verdoppelter Amplitude ändern. (Für die Periodendauer T = 2π√(m/k), π = 3.)"),
          model: L3("Katılmam. Toplam enerji E = ½·k·A² olduğundan 4 katına ({=4*E:3} J) çıkar; en büyük sürat v = ω·A olduğundan 2 katına ({=2*vm:2} m/s) çıkar. Periyot T = 2π√(m/k) = {=6*sqrt(m/k):2} s ise yalnız kütleye ve yay sabitine bağlıdır, genliğe bağlı değildir: cisim iki kat uzağa gider ama yay kuvveti de iki kat büyük olduğundan daha hızlı yol alır ve tam tur süresi aynı kalır.", "I disagree. The total energy E = ½·k·A² becomes 4 times as large ({=4*E:3} J); the maximum speed v = ω·A doubles ({=2*vm:2} m/s). The period T = 2π√(m/k) = {=6*sqrt(m/k):2} s depends only on the mass and the spring constant, not on the amplitude: the body travels twice as far but the spring force is twice as large too, so it moves faster and the time for a full cycle stays the same.", "Ich stimme nicht zu. Die Gesamtenergie E = ½·k·A² wird 4-mal so groß ({=4*E:3} J); die Höchstgeschwindigkeit v = ω·A verdoppelt sich ({=2*vm:2} m/s). Die Periodendauer T = 2π√(m/k) = {=6*sqrt(m/k):2} s hängt nur von Masse und Federkonstante ab, nicht von der Amplitude: Der Körper legt den doppelten Weg zurück, aber die Federkraft ist auch doppelt so groß, er wird schneller, und die Zeit für einen vollen Zyklus bleibt gleich."),
          rubric: [{ points: 1, text: L3("Enerjinin genliğin karesiyle (4 kat), en büyük sürati genlikle (2 kat) ilişkilendirir.", "Relates the energy to the square of the amplitude (×4) and the maximum speed to the amplitude (×2).", "Setzt die Energie mit dem Quadrat der Amplitude (×4) und die Höchstgeschwindigkeit mit der Amplitude (×2) in Beziehung.") }, { points: 1, text: L3("Periyodun genlikten bağımsız olduğunu (T = 2π√(m/k)) açıklar.", "Explains that the period does not depend on the amplitude (T = 2π√(m/k)).", "Erklärt, dass die Periodendauer von der Amplitude unabhängig ist (T = 2π√(m/k)).") }] },
      ],
      scenarios: [
        { // k1: hava rayında araba, yay A kadar gerilmiş
          vars: { ...common, ...base }, where: [ex("E", 3), ex("vm", 2), ex("vx", 2), "k <= 250"], figure: figs[1],
          text: X((w) => w("Sürtünmesiz bir hava rayında, {m} kg kütleli bir araba bir ucu duvara bağlı hafif bir yayın ucuna takılmıştır; yayın yay sabiti k = {k} N/m'dir. Araba denge konumundan A = {A} cm gerilip durgun hâlden bırakılıyor ve yatay doğrultuda salınıyor. Aşağıdaki soruları cevaplayınız.",
            "On a frictionless air track a {m} kg cart is fixed to the end of a light spring whose other end is attached to a wall; the spring constant is k = {k} N/m. The cart is pulled A = {A} cm from its equilibrium position, released from rest and oscillates horizontally. Answer the questions below.",
            "Auf einer reibungsfreien Luftkissenbahn ist ein Wagen von {m} kg am Ende einer leichten Feder befestigt, deren anderes Ende an einer Wand hängt; die Federkonstante beträgt k = {k} N/m. Der Wagen wird um A = {A} cm aus der Gleichgewichtslage gezogen, aus der Ruhe losgelassen und schwingt waagerecht. Beantworte die folgenden Fragen.")),
        },
        { // k2: x0 konumunda v1 ile geçerken veriler (genlik bilinmiyor)
          vars: { ...common, ...base }, where: [ex("E", 3), ex("vm", 2), ex("v1", 3), ex("x", 1), "k <= 250"], figure: figs[2],
          text: X((w) => w("Sürtünmesiz buz yüzeyinde, yay sabiti k = {k} N/m olan hafif bir yaya bağlı {m} kg kütleli bir blok yatay doğrultuda salınmaktadır. Blok, denge konumundan x₀ = {x} cm uzaktan v₁ = {v1} m/s süratle geçiyor. Genliğini ve enerjisini bilmediğimizi varsayarak aşağıdaki soruları cevaplayınız.",
            "On a frictionless ice surface a {m} kg block attached to a light spring of constant k = {k} N/m oscillates horizontally. The block passes a point x₀ = {x} cm from the equilibrium position at a speed of v₁ = {v1} m/s. Assuming we do not know the amplitude or the energy, answer the questions below.",
            "Auf einer reibungsfreien Eisfläche schwingt ein Block von {m} kg an einer leichten Feder der Konstanten k = {k} N/m waagerecht. Der Block passiert einen Punkt x₀ = {x} cm von der Gleichgewichtslage entfernt mit der Geschwindigkeit v₁ = {v1} m/s. Nimm an, Amplitude und Energie seien unbekannt, und beantworte die folgenden Fragen.")),
          parts: [{ solution: L3("Verilen konumda hem kinetik hem potansiyel enerji vardır: E = ½·m·v₁² + ½·k·x₀² = ½ · {m} · {v1:3}² + ½ · {k:1} · {=x/100:3}² = {E:3} J.", "At the given point there are kinetic and potential energy: E = ½·m·v₁² + ½·k·x₀² = ½ · {m} · {v1:3}² + ½ · {k:1} · {=x/100:3}² = {E:3} J.", "Am gegebenen Punkt gibt es kinetische und potentielle Energie: E = ½·m·v₁² + ½·k·x₀² = ½ · {m} · {v1:3}² + ½ · {k:1} · {=x/100:3}² = {E:3} J.") },
            { kind: "number", points: 2, unit: "cm", answer: "A", decimals: 1, text: L3("Salınımın genliği kaç cm'dir?", "What is the amplitude of the oscillation, in cm?", "Wie groß ist die Amplitude der Schwingung, in cm?"),
              partial: [{ points: 1, text: L3("Uç noktada enerjinin tamamı yay enerjisidir: E = ½·k·A².", "At the end point all the energy is spring energy: E = ½·k·A².", "Am Umkehrpunkt ist die gesamte Energie Federenergie: E = ½·k·A².") }],
              solution: L3("E = ½·k·A² → A = √(2E/k) = √(2 · {E:3} / {k:1}) = {Am:3} m = {A:1} cm.", "E = ½·k·A² → A = √(2E/k) = √(2 · {E:3} / {k:1}) = {Am:3} m = {A:1} cm.", "E = ½·k·A² → A = √(2E/k) = √(2 · {E:3} / {k:1}) = {Am:3} m = {A:1} cm.") },
            { text: L3("Bloğun denge konumundan geçerkenki sürati (en büyük sürat) kaç m/s'dir?", "What is the speed of the block as it passes the equilibrium position (maximum speed), in m/s?", "Wie groß ist die Geschwindigkeit des Blocks beim Durchgang durch die Gleichgewichtslage (Höchstgeschwindigkeit), in m/s?"), answer: "vm", decimals: 2, unit: "m/s", partial: undefined,
              solution: L3("½·m·v² = E → v = √(2E/m) = √(2 · {E:3} / {m}) = {vm:2} m/s.", "½·m·v² = E → v = √(2E/m) = √(2 · {E:3} / {m}) = {vm:2} m/s.", "½·m·v² = E → v = √(2E/m) = √(2 · {E:3} / {m}) = {vm:2} m/s.") }, {}],
        },
        { // k3: sıkıştırılmış yaylı kızak; depolanan E verilir, k sorulur
          vars: { ...common, ...base }, where: [ex("E", 3), ex("vm", 2), ex("vx", 2), ex("k", 1), "k <= 250"], figure: figs[3],
          text: X((w) => w("Karlı düz bir yolda duran {m} kg kütleli bir kızak, bir ucu duvara bağlı hafif bir yayı A = {A} cm sıkıştırmıştır; sıkıştırılmış yayda E = {E} J enerji depolanmıştır. Kızak bırakılıyor ve sürtünmesiz biçimde salınıyor. Yay sabitini bilmediğinizi varsayarak aşağıdaki soruları cevaplayınız.",
            "A {m} kg sled standing on a level snowy track compresses a light spring, attached to a wall at one end, by A = {A} cm; the compressed spring stores E = {E} J. The sled is released and oscillates without friction. Assuming you do not know the spring constant, answer the questions below.",
            "Ein Schlitten von {m} kg auf einer ebenen Schneebahn presst eine leichte, an einer Wand befestigte Feder um A = {A} cm zusammen; die gespannte Feder speichert E = {E} J. Der Schlitten wird losgelassen und schwingt reibungsfrei. Nimm an, die Federkonstante sei unbekannt, und beantworte die folgenden Fragen.")),
          parts: [{ unit: "N/m", answer: "k", decimals: 1, text: L3("Yayın yay sabiti kaç N/m'dir?", "What is the spring constant, in N/m?", "Wie groß ist die Federkonstante, in N/m?"),
              partial: [{ points: 1, text: L3("E = ½·k·A² bağıntısını yazar.", "Writes E = ½·k·A².", "Schreibt E = ½·k·A².") }],
              solution: L3("E = ½·k·A² → k = 2E / A² = 2 · {E:3} / {Am:3}² = {k:1} N/m.", "E = ½·k·A² → k = 2E / A² = 2 · {E:3} / {Am:3}² = {k:1} N/m.", "E = ½·k·A² → k = 2E / A² = 2 · {E:3} / {Am:3}² = {k:1} N/m.") }, {}, {}, {}],
        },
        { // k4: vagon tamponu; v0 ve k verilir (denge noktasından geçiş)
          vars: { m: { values: [1000, 1500, 2000, 2500] }, w: { values: [2, 4, 5] }, A: { values: [10, 20, 25] }, fr: { values: [0.6, 0.8] }, ...base },
          where: [ex("E", 3), ex("v1", 3), ex("vm", 2), ex("vx", 2), ex("x", 1)], figure: figs[4],
          text: X((w) => w("Rayda {m} kg kütleli bir vagon, sürtünmesiz biçimde ilerleyip yay sabiti k = {k} N/m olan bir tampon yayının serbest ucuna v₀ = {vm} m/s süratle çarpıyor ve yayı sıkıştırarak durup geri dönüyor (yay ve vagon birlikte basit harmonik hareket yapar; yayın kütlesi önemsizdir). Aşağıdaki soruları cevaplayınız.",
            "A {m} kg railway wagon moves without friction and hits the free end of a buffer spring of constant k = {k} N/m at v₀ = {vm} m/s, compresses it, stops and returns (spring and wagon together perform simple harmonic motion; the spring's mass is negligible). Answer the questions below.",
            "Ein Eisenbahnwagen von {m} kg rollt reibungsfrei und trifft mit v₀ = {vm} m/s auf das freie Ende einer Pufferfeder der Konstanten k = {k} N/m, drückt sie zusammen, kommt zum Stillstand und kehrt zurück (Feder und Wagen führen gemeinsam eine harmonische Schwingung aus; die Federmasse ist vernachlässigbar). Beantworte die folgenden Fragen.")),
          parts: [{ text: L3("Çarpma anında (yay doğal boyundayken) toplam mekanik enerji kaç J'dür?", "What is the total mechanical energy at the moment of impact (spring at natural length), in J?", "Wie groß ist die mechanische Gesamtenergie im Moment des Auftreffens (Feder entspannt), in J?"),
              solution: L3("Yay doğal boyundayken enerji tamamen kinetiktir: E = ½·m·v₀² = ½ · {m} · {vm:2}² = {E:3} J.", "With the spring at natural length the energy is purely kinetic: E = ½·m·v₀² = ½ · {m} · {vm:2}² = {E:3} J.", "Bei entspannter Feder ist die Energie rein kinetisch: E = ½·m·v₀² = ½ · {m} · {vm:2}² = {E:3} J.") },
            { kind: "number", points: 2, unit: "cm", answer: "A", decimals: 1, text: L3("Yay en çok kaç cm sıkışır?", "By how many cm is the spring compressed at most?", "Um wie viele cm wird die Feder höchstens zusammengedrückt?"),
              partial: [{ points: 1, text: L3("En büyük sıkışmada tüm enerji yaydadır: E = ½·k·A².", "At maximum compression all the energy is in the spring: E = ½·k·A².", "Bei maximaler Stauchung steckt alle Energie in der Feder: E = ½·k·A².") }],
              solution: L3("E = ½·k·A² → A = √(2E/k) = √(2 · {E:3} / {k:1}) = {Am:3} m = {A:1} cm.", "E = ½·k·A² → A = √(2E/k) = √(2 · {E:3} / {k:1}) = {Am:3} m = {A:1} cm.", "E = ½·k·A² → A = √(2E/k) = √(2 · {E:3} / {k:1}) = {Am:3} m = {A:1} cm.") },
            { text: L3("Yay x = {x} cm sıkışmışken vagonun sürati kaç m/s'dir?", "What is the speed of the wagon when the spring is compressed by x = {x} cm, in m/s?", "Wie groß ist die Geschwindigkeit des Wagens, wenn die Feder um x = {x} cm zusammengedrückt ist, in m/s?"), answer: "vx", decimals: 2, partial: undefined, unit: "m/s",
              solution: L3("E = ½·m·v² + ½·k·x² → v = √(2·(E − ½·k·x²) / m) = {vx:2} m/s.", "E = ½·m·v² + ½·k·x² → v = √(2·(E − ½·k·x²) / m) = {vx:2} m/s.", "E = ½·m·v² + ½·k·x² → v = √(2·(E − ½·k·x²) / m) = {vx:2} m/s.") }, {}],
        },
        { // k5: iki yay arasında blok (k_etkin = ka + kb)
          vars: { m: { values: [0.5, 1, 2] }, w: { values: [4, 5, 10] }, A: { values: [5, 10, 15, 20] }, fr: { values: [0.6, 0.8] }, fa: { values: [0.25, 0.4, 0.5, 0.6] }, ...base, ka: "fa * k", kb: "k - ka" },
          where: [ex("E", 3), ex("vm", 2), ex("vx", 2), ex("ka", 1), "k <= 250"], figure: figs[5],
          text: X((w) => w("Sürtünmesiz yatay bir masada {m} kg kütleli bir blok, uçları sabit iki duvara bağlı iki hafif yayın arasındadır; yayların sabitleri k₁ = {ka} N/m ve k₂ = {kb} N/m'dir ve blok denge konumundayken ikisi de doğal boyundadır. Blok A = {A} cm sağa çekilip bırakılıyor (iki yay birlikte geri çağırıcı kuvvet uygular). Aşağıdaki soruları cevaplayınız.",
            "On a frictionless horizontal table a {m} kg block lies between two light springs fixed to two walls; the spring constants are k₁ = {ka} N/m and k₂ = {kb} N/m, and both are at natural length when the block is at equilibrium. The block is pulled A = {A} cm to the right and released (both springs exert a restoring force). Answer the questions below.",
            "Auf einem reibungsfreien waagerechten Tisch liegt ein Block von {m} kg zwischen zwei leichten Federn, die an zwei Wänden befestigt sind; die Federkonstanten sind k₁ = {ka} N/m und k₂ = {kb} N/m, und beide sind entspannt, wenn der Block in der Gleichgewichtslage ist. Der Block wird um A = {A} cm nach rechts gezogen und losgelassen (beide Federn üben eine Rückstellkraft aus). Beantworte die folgenden Fragen.")),
          parts: [{ solution: L3("İki yay aynı yönde geri çağırır: k = k₁ + k₂ = {ka:1} + {kb:1} = {k:1} N/m. E = ½·k·A² = ½ · {k:1} · {Am:3}² = {E:3} J.", "The two springs push back in the same direction: k = k₁ + k₂ = {ka:1} + {kb:1} = {k:1} N/m. E = ½·k·A² = ½ · {k:1} · {Am:3}² = {E:3} J.", "Die beiden Federn wirken in gleicher Richtung zurück: k = k₁ + k₂ = {ka:1} + {kb:1} = {k:1} N/m. E = ½·k·A² = ½ · {k:1} · {Am:3}² = {E:3} J.") }, {}, {}, {}],
        },
      ],
    });
  }

  // ---------- fiz12-bhh-xt-denklem-acik: x(t) denkleminden büyüklükleri okuma (beş düzenek) ----------
  { // aile bhh-xt-denklem
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const figs = {
      1: (v, f) => { // yay-blok (buz) A = ölçeksiz kutu; x ekseni
        const s = f.svg(340, 130), xO = 170, Ap = Math.min(80, 60 + v.A * 200);
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO, bw: 46, bh: 28, tur: "crate", ad: "m", zemin: "buz", xEnd: 330, xO, adO: "x = 0", A: Ap, adA: "A", iki: true }), f.arrow(250, 40, 300, 40, "ln", 8), f.text(305, 40, "x", { a: "start", cls: "b", halo: true }));
        return s;
      },
      2: (v, f) => { // hoparlör zarı
        const s = f.svg(340, 140), cx = 130, cy = 70;
        s.add(f.rect(cx - 70, cy - 40, 50, 80, "obj", 4), f.poly([[cx - 20, cy - 14], [cx + 40, cy - 40], [cx + 40, cy + 40], [cx - 20, cy + 14]]), f.line(cx + 40, cy - 40, cx + 40, cy + 40, "ln thick"),
          f.line(cx + 40, cy - 40, cx + 40, cy + 40, "dash"), f.arrow(cx + 70, cy, cx + 150, cy, "ln", 8), f.text(cx + 158, cy, "x", { a: "start", cls: "b", halo: true }), f.text(cx + 40, cy + 54, FC(f, "zar (x = 0)", "cone (x = 0)", "Membran (x = 0)"), { halo: true }),
          f.wave(cx + 80, cy - 24, 24, 8, 80));
        return s;
      },
      3: (v, f) => { // yüksek bina, rüzgârda sallanıyor (ölçeksiz)
        const s = f.svg(340, 182), cx = 130;
        s.add(f.ground(30, 250, 150), f.poly([[cx - 22, 150], [cx - 16, 24], [cx + 16, 24], [cx + 22, 150]]), f.poly([[cx - 22 + 38, 150], [cx - 16 + 38, 24], [cx + 16 + 38, 24], [cx + 22 + 38, 150]], "ghost"), f.line(cx, 24, cx, 150, "dash"),
          f.arrow(cx + 70, 24, cx + 130, 24, "ln", 8), f.text(cx + 136, 24, "x", { a: "start", cls: "b", halo: true }), f.text(cx, 168, FC(f, "denge konumu", "equilibrium", "Gleichgewicht"), { halo: true, cls: "mut" }));
        return s;
      },
      4: (v, f) => { // motor pistonu
        const s = f.svg(340, 150), yc = 76;
        s.add(f.rect(40, yc - 34, 150, 68, "obj", 3), f.rect(100, yc - 28, 24, 56, "obj", 2), f.line(124, yc, 210, yc, "ln thick"), f.circle(250, yc, 26), f.dot(250, yc, 3), f.line(250, yc, 266, yc - 14), f.line(210, yc, 266, yc - 14),
          f.line(112, yc - 40, 112, yc + 40, "dash"), f.text(112, yc + 52, "x = 0", { cls: "b", halo: true }), f.arrow(60, 22, 130, 22, "ln", 8), f.text(138, 22, "x", { a: "start", cls: "b", halo: true }));
        return s;
      },
      5: (v, f) => { // dalgada şamandıra (düşey x ekseni)
        const s = f.svg(340, 170), y0 = 90, Ap = 46;
        s.add(f.su(20, 300, y0 + 8), f.circle(160, y0 - 6, 10), f.line(160, y0 - 16, 160, y0 - 34), f.line(150, y0 + 5, 170, y0 + 5, "thin"), f.line(60, y0, 290, y0, "dash"), f.text(296, y0, "x = 0", { a: "start", halo: true, cls: "b" }),
          f.arrow(60, y0 + 50, 60, y0 - 50, "ln", 8), f.text(60, y0 - 62, "x", { cls: "b", halo: true }), f.dimV(220, y0, y0 - Ap, "A", false, true));
        return s;
      },
    };
    const base = { T: "6 / w", vm: "w * A", am: "w * w * A", bas: "if(faz == 1, 1, 2)" };
    QB.add({
      id: "fiz12-bhh-xt-denklem-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-xt-denklem",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "s", answer: "T", decimals: 2,
          text: L3("Hareketin periyodu kaç saniyedir? (π = 3 alınız.)", "What is the period of the motion, in seconds? (Take π = 3.)", "Wie groß ist die Periodendauer der Bewegung in Sekunden? (π = 3.)"),
          partial: [{ points: 1, text: L3("Denklemden açısal frekansı (ω) okur.", "Reads the angular frequency (ω) from the equation.", "Liest die Kreisfrequenz (ω) aus der Gleichung ab.") }],
          solution: L3("Denklemde ω = {w} rad/s. T = 2π / ω = 2 · 3 / {w} = {T:2} s.", "In the equation ω = {w} rad/s. T = 2π / ω = 2 · 3 / {w} = {T:2} s.", "In der Gleichung ist ω = {w} rad/s. T = 2π / ω = 2 · 3 / {w} = {T:2} s.") },
        { kind: "number", points: 2, unit: "m/s", answer: "vm", decimals: 2,
          text: L3("Cismin en büyük sürati kaç m/s'dir?", "What is the maximum speed of the body, in m/s?", "Wie groß ist die maximale Geschwindigkeit des Körpers, in m/s?"),
          partial: [{ points: 1, text: L3("Genliği (A) denklemden okur.", "Reads the amplitude (A) from the equation.", "Liest die Amplitude (A) aus der Gleichung ab.") }],
          solution: L3("Genlik A = {A} m. v<sub>maks</sub> = ω·A = {w} · {A} = {vm:2} m/s (denge konumundan geçerken).", "Amplitude A = {A} m. v<sub>max</sub> = ω·A = {w} · {A} = {vm:2} m/s (at the equilibrium position).", "Amplitude A = {A} m. v<sub>max</sub> = ω·A = {w} · {A} = {vm:2} m/s (in der Gleichgewichtslage).") },
        { kind: "number", points: 2, unit: "m/s²", answer: "am", decimals: 2,
          text: L3("Cismin ivmesinin büyüklüğü en çok kaç m/s² olur?", "What is the greatest magnitude of the acceleration of the body, in m/s²?", "Wie groß ist der größte Betrag der Beschleunigung des Körpers, in m/s²?"),
          partial: [{ points: 1, text: L3("a<sub>maks</sub> = ω²·A bağıntısını yazar.", "Writes a<sub>max</sub> = ω²·A.", "Schreibt a<sub>max</sub> = ω²·A.") }],
          solution: L3("a<sub>maks</sub> = ω²·A = {w}² · {A} = {am:2} m/s² (uç noktalarda).", "a<sub>max</sub> = ω²·A = {w}² · {A} = {am:2} m/s² (at the end points).", "a<sub>max</sub> = ω²·A = {w}² · {A} = {am:2} m/s² (an den Umkehrpunkten).") },
        { kind: "select", points: 1,
          text: L3("t = 0 anında cisim nerededir?", "Where is the body at t = 0?", "Wo befindet sich der Körper bei t = 0?"),
          options: [L3("Denge konumunda; sürati en büyük", "At the equilibrium position, with maximum speed", "In der Gleichgewichtslage, mit maximaler Geschwindigkeit"), L3("Uç noktada (x = A); anlık durgun", "At the end point (x = A), momentarily at rest", "Am Umkehrpunkt (x = A), momentan in Ruhe")],
          answer: "bas",
          solution: L3("{if:faz == 1|x(0) = A·sin 0 = 0: cisim denge konumundadır ve sürati en büyüktür.|x(0) = A·cos 0 = A: cisim uç noktadadır ve anlık durgundur.}", "{if:faz == 1|x(0) = A·sin 0 = 0: the body is at the equilibrium position and its speed is greatest.|x(0) = A·cos 0 = A: the body is at the end point and momentarily at rest.}", "{if:faz == 1|x(0) = A·sin 0 = 0: Der Körper ist in der Gleichgewichtslage und seine Geschwindigkeit ist am größten.|x(0) = A·cos 0 = A: Der Körper ist am Umkehrpunkt und momentan in Ruhe.}") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “İvmenin büyük olduğu anda hız da büyüktür.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “When the acceleration is large, the speed is large too.” Evaluate this claim using your results.", "Ein Schüler sagt: „Wenn die Beschleunigung groß ist, ist auch die Geschwindigkeit groß.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Katılmam. İvme a = −ω²·x olduğundan en büyük değerine (ω²·A = {am:2} m/s²) uç noktalarda ulaşır; orada cisim anlık durur (v = 0). Denge konumunda ise ivme sıfırdır ve sürat en büyüktür ({vm:2} m/s). Yani en büyük ivme ile en büyük hız hiçbir zaman aynı anda görülmez; hız ile ivme arasında çeyrek periyot ({=T/4:3} s) fark vardır.", "I disagree. Since a = −ω²·x the acceleration reaches its greatest value (ω²·A = {am:2} m/s²) at the end points, where the body is momentarily at rest (v = 0). At the equilibrium position the acceleration is zero and the speed is greatest ({vm:2} m/s). So the greatest acceleration and the greatest speed never occur together; they are a quarter period ({=T/4:3} s) apart.", "Ich stimme nicht zu. Wegen a = −ω²·x erreicht die Beschleunigung ihren größten Wert (ω²·A = {am:2} m/s²) an den Umkehrpunkten, wo der Körper momentan ruht (v = 0). In der Gleichgewichtslage ist die Beschleunigung null und die Geschwindigkeit am größten ({vm:2} m/s). Größte Beschleunigung und größte Geschwindigkeit treten also nie gleichzeitig auf; sie liegen eine Viertelperiode ({=T/4:3} s) auseinander."),
          rubric: [{ points: 1, text: L3("Büyük ivmenin uç noktada, büyük hızın denge konumunda olduğunu belirtir.", "States that the large acceleration is at the end points and the large speed at equilibrium.", "Gibt an, dass die große Beschleunigung an den Umkehrpunkten und die große Geschwindigkeit in der Gleichgewichtslage auftritt.") }, { points: 1, text: L3("a = −ω²·x ilişkisiyle (ya da çeyrek periyot fazıyla) gerekçelendirir.", "Justifies it with a = −ω²·x (or the quarter-period phase difference).", "Begründet es mit a = −ω²·x (oder der Phasendifferenz von einer Viertelperiode).") }] },
      ],
      scenarios: [
        { // k1: buz üstünde yay–blok, x = A sin(ωt)
          vars: { A: { values: [0.04, 0.05, 0.08, 0.1] }, w: { values: [5, 10, 15, 20] }, faz: "1", ...base },
          where: [ex("T", 2), ex("vm", 2), ex("am", 2)], figure: figs[1],
          text: X((w) => w("Sürtünmesiz buz üzerinde yaya bağlı bir blok yatay doğrultuda salınıyor; denge konumuna göre konumu x = {A}·sin({w}·t) denklemiyle verilmektedir (x metre, t saniye cinsindendir; x ekseni sağa doğrudur). Aşağıdaki soruları cevaplayınız.",
            "A block attached to a spring oscillates horizontally on frictionless ice; its position relative to equilibrium is x = {A}·sin({w}·t) (x in metres, t in seconds; the x axis points right). Answer the questions below.",
            "Ein an eine Feder gebundener Block schwingt auf reibungsfreiem Eis waagerecht; seine Lage bezüglich der Gleichgewichtslage ist x = {A}·sin({w}·t) (x in Metern, t in Sekunden; die x-Achse zeigt nach rechts). Beantworte die folgenden Fragen.")),
        },
        { // k2: hoparlör zarı, x = A cos(ωt)
          vars: { A: { values: [0.0005, 0.001, 0.002] }, w: { values: [200, 300, 400, 600] }, faz: "0", ...base },
          where: [ex("T", 2), ex("vm", 2), ex("am", 2)], figure: figs[2],
          text: X((w) => w("Bir hoparlörün zarı ses çıkarırken denge konumu etrafında salınıyor; konumu x = {A}·cos({w}·t) denklemiyle verilmektedir (x metre, t saniye cinsindendir; zar basit harmonik hareket yapar). Aşağıdaki soruları cevaplayınız.",
            "The cone of a loudspeaker oscillates about its equilibrium position while producing sound; its position is x = {A}·cos({w}·t) (x in metres, t in seconds; the cone performs simple harmonic motion). Answer the questions below.",
            "Die Membran eines Lautsprechers schwingt beim Erzeugen von Schall um ihre Gleichgewichtslage; ihre Lage ist x = {A}·cos({w}·t) (x in Metern, t in Sekunden; die Membran führt eine harmonische Schwingung aus). Beantworte die folgenden Fragen.")),
        },
        { // k3: rüzgârda sallanan gökdelen
          vars: { A: { values: [0.1, 0.2, 0.25, 0.4] }, w: { values: [1, 1.5, 2, 3] }, faz: "1", ...base },
          where: [ex("T", 2), ex("vm", 2), ex("am", 2)], figure: figs[3],
          text: X((w) => w("Rüzgârda yüksek bir binanın tepesi denge konumu etrafında yatay doğrultuda yaklaşık basit harmonik biçimde sallanıyor; tepe noktasının konumu x = {A}·sin({w}·t) denklemiyle modellenmiştir (x metre, t saniye cinsindendir). Aşağıdaki soruları cevaplayınız.",
            "In the wind the top of a tall building sways horizontally about its equilibrium position in roughly simple harmonic motion; the position of the top is modelled by x = {A}·sin({w}·t) (x in metres, t in seconds). Answer the questions below.",
            "Im Wind schwankt die Spitze eines hohen Gebäudes waagerecht ungefähr harmonisch um ihre Gleichgewichtslage; die Lage der Spitze wird durch x = {A}·sin({w}·t) modelliert (x in Metern, t in Sekunden). Beantworte die folgenden Fragen.")),
        },
        { // k4: motor pistonu
          vars: { A: { values: [0.03, 0.04, 0.05] }, w: { values: [100, 150, 200, 300] }, faz: "0", ...base },
          where: [ex("T", 2), ex("vm", 2), ex("am", 2)], figure: figs[4],
          text: X((w) => w("Bir motorun pistonu silindirde, orta konumuna göre x = {A}·cos({w}·t) denklemiyle yaklaşık basit harmonik hareket yapmaktadır (x metre, t saniye cinsindendir). Aşağıdaki soruları cevaplayınız.",
            "A motor's piston moves in its cylinder in approximately simple harmonic motion relative to its middle position, x = {A}·cos({w}·t) (x in metres, t in seconds). Answer the questions below.",
            "Der Kolben eines Motors bewegt sich im Zylinder bezüglich seiner Mittellage ungefähr harmonisch gemäß x = {A}·cos({w}·t) (x in Metern, t in Sekunden). Beantworte die folgenden Fragen.")),
        },
        { // k5: dalgada şamandıra (düşey)
          vars: { A: { values: [0.5, 0.75, 1] }, w: { values: [1, 1.5, 2, 3] }, faz: "0", ...base },
          where: [ex("T", 2), ex("vm", 2), ex("am", 2)], figure: figs[5],
          text: X((w) => w("Denizde bir şamandıra, dalgaların etkisiyle düşey doğrultuda, deniz seviyesine göre x = {A}·cos({w}·t) denklemiyle yukarı–aşağı salınıyor (x metre, t saniye cinsindendir; yukarı yön pozitiftir). Aşağıdaki soruları cevaplayınız.",
            "A buoy at sea bobs up and down vertically relative to the mean sea level according to x = {A}·cos({w}·t) (x in metres, t in seconds; upward is positive). Answer the questions below.",
            "Eine Boje im Meer bewegt sich unter dem Einfluss der Wellen senkrecht relativ zum mittleren Meeresspiegel gemäß x = {A}·cos({w}·t) auf und ab (x in Metern, t in Sekunden; nach oben ist positiv). Beantworte die folgenden Fragen.")),
        },
      ],
    });
  }
})();
