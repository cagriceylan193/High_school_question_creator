// FİZİK · vektör (9. sınıf) — aile 30: açık uçlu iki kalıp (birbirine dik iki hızın bileşkesi; kuvvetin bileşenlere ayrılması).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile30.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC, L3 } = QB.ORTAK;
  const pk = (...a) => "pick(p, " + a.join(", ") + ")";

  // ---------- Aile "vektor-dik-hizlar" (9 | vektör, açık uçlu): birbirine dik iki hızın bileşkesi, geçiş süresi, sürüklenme ----------
  {
    // sağda hız vektörleri (ölçekli): v dikey (yukarı ya da aşağı), u yatay; kesikli bileşke ve dikdörtgen tamamlama
    const vekFig = (v, f, s, o) => {
      const sc = 86 / Math.max(v.v, v.u), ox = 222, oy = o.asagi ? 40 : 138, hy = (o.asagi ? 1 : -1) * v.v * sc, hx = v.u * sc;
      s.add(f.dashed(ox, oy + hy, ox + hx, oy + hy), f.dashed(ox + hx, oy, ox + hx, oy + hy), f.dashed(ox, oy, ox + hx, oy + hy));
      s.add(f.arrow(ox, oy, ox, oy + hy, "acc"), f.arrow(ox, oy, ox + hx, oy, "acc"));
      s.add(f.text(ox - 8, oy + hy / 2, "v = " + f.$("v") + " " + o.b, { cls: "mut", halo: true, a: "end" }), f.text(ox + hx / 2, oy + (o.asagi ? -12 : 14), "u = " + f.$("u") + " " + o.b, { cls: "mut", halo: true }));
    };
    const ek = { r: "sqrt(v * v + u * u)", t: "w / v", d: "u * t" };
    QB.add({
      id: "yazili-vektor-dik-hizlar-bileske-gecis", subject: "fizik", topic: "vektor", grade: 9, level: 3,
      aile: "vektor-dik-hizlar",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: "r", decimals: 1,
          text: L3("Hareketlinin yere (kıyıya) göre bileşke hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the resultant velocity of the object relative to the ground (bank), in m/s?", "Wie groß ist der Betrag der resultierenden Geschwindigkeit des Körpers relativ zum Boden (Ufer) in m/s?"),
          partial: [{ points: 1, text: L3("İki hızın birbirine dik olduğunu görür ve Pisagor bağıntısını seçer.", "Sees that the two velocities are perpendicular and chooses the Pythagorean relation.", "Erkennt, dass die beiden Geschwindigkeiten senkrecht zueinander stehen, und wählt den Satz des Pythagoras.") }],
          solution: L3("Hızlar birbirine dik olduğundan bileşke Pisagor ile bulunur: R = √(v² + u²) = √({v}² + {u}²) = {r} m/s.", "The velocities are perpendicular, so the resultant follows from Pythagoras: R = √(v² + u²) = √({v}² + {u}²) = {r} m/s.", "Die Geschwindigkeiten stehen senkrecht zueinander, die Resultierende folgt also nach Pythagoras: R = √(v² + u²) = √({v}² + {u}²) = {r} m/s.") },
        { kind: "number", points: 2, unit: "s", answer: "t", decimals: 0,
          text: L3("Hareketli, v hızının doğrultusundaki {w} m'lik mesafeyi kaç s'de alır? (Yalnız v bu doğrultuda ilerletir.)", "How many seconds does the object need to cover the {w} m in the direction of v? (Only v moves it in this direction.)", "Wie viele Sekunden braucht der Körper für die {w} m in Richtung von v? (Nur v bewegt ihn in dieser Richtung.)"),
          solution: L3("Bu doğrultudaki hareketi yalnız v belirler: t = {w} / v = {w} / {v} = {t} s.", "The motion in this direction is determined by v alone: t = {w} / v = {w} / {v} = {t} s.", "Die Bewegung in dieser Richtung bestimmt allein v: t = {w} / v = {w} / {v} = {t} s.") },
        { kind: "number", points: 3, unit: "m", answer: "d", decimals: 1,
          text: L3("Bu süre içinde hareketli, u hızının doğrultusunda başlangıç noktasına göre kaç m kayar?", "During this time, how many metres does the object drift in the direction of u relative to the starting point?", "Wie viele Meter driftet der Körper in dieser Zeit in Richtung von u relativ zum Startpunkt?"),
          solution: L3("Dik doğrultudaki hareketler birbirinden bağımsızdır: x = u · t = {u} · {t} = {d} m.", "Motions in perpendicular directions are independent of each other: x = u · t = {u} · {t} = {d} m.", "Bewegungen in senkrechten Richtungen sind voneinander unabhängig: x = u · t = {u} · {t} = {d} m.") },
      ],
      scenarios: [
        { // k1 nehirde karşıya geçen tekne
          vars: { p: { values: [1, 2, 3] }, v: pk(4, 8, 12), u: pk(3, 6, 5), w: { values: [120, 240, 360] }, ...ek },
          where: ["abs(t - round(t)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.tavan(20, 180, 34), f.ground(20, 180, 134), f.su(20, 180, 76), f.tekne(60, 126, "", 36), f.dimV(34, 34, 134, "", false, true), f.text(130, 108, "w = " + f.$("w") + " m", { cls: "mut", halo: true }));
            s.add(f.arrow(110, 58, 160, 58, "ln"), f.text(135, 46, FC(f, "akıntı", "current", "Strömung"), { cls: "mut", halo: true }));
            vekFig(v, f, s, { b: "m/s" });
            return s;
          },
          text: X((w) => w("Akıntı hızı u = {u} m/s olan, genişliği {w} m'lik düz bir nehirde bir tekne, suya göre kıyıya dik yönde v = {v} m/s'lik sabit hızla gidecek şekilde hareket ediyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "On a straight river {w} m wide with a current speed of u = {u} m/s, a boat heads perpendicular to the bank at a constant v = {v} m/s relative to the water (figure). Answer the questions.",
            "Auf einem geraden, {w} m breiten Fluss mit der Strömungsgeschwindigkeit u = {u} m/s fährt ein Boot relativ zum Wasser mit konstanten v = {v} m/s senkrecht zum Ufer (Abbildung). Beantworte die Fragen.")),
        },
        { // k2 yan rüzgârlı dron
          vars: { p: { values: [1, 2, 3] }, v: pk(12, 15, 8), u: pk(5, 8, 6), w: { values: [120, 180, 240, 360] }, ...ek },
          where: ["abs(t - round(t)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.dron(60, 124, ""), f.bayrak(60, 52, ""), f.dashed(60, 56, 60, 108), f.dimV(34, 52, 124, "w = " + f.$("w") + " m", true, true));
            [76, 96, 116].forEach((y) => s.add(f.arrow(98, y, 150, y, "ln")));
            s.add(f.text(124, 40, FC(f, "rüzgâr", "wind", "Wind"), { cls: "mut", halo: true }));
            vekFig(v, f, s, { b: "m/s" });
            return s;
          },
          text: X((w) => w("Bir dron, hedefe doğru (bayrak) havada sabit v = {v} m/s'lik hızla hedef doğrultusunda uçmaya çalışıyor; hedefe uzaklığı {w} m'dir. Hedefe dik yönde esen u = {u} m/s'lik düzgün rüzgâr onu yandan sürüklüyor (şekil, yukarıdan görünüş). Aşağıdaki soruları cevaplayınız.",
            "A drone tries to fly towards a target (flag) at a constant v = {v} m/s, pointing at the target, which is {w} m away. A steady wind of u = {u} m/s blowing perpendicular to that direction drifts it sideways (figure, view from above). Answer the questions.",
            "Eine Drohne versucht, mit konstanten v = {v} m/s auf ein Ziel (Fahne) zuzufliegen, das {w} m entfernt ist. Ein gleichmäßiger Wind von u = {u} m/s senkrecht zu dieser Richtung treibt sie seitlich ab (Abbildung, Ansicht von oben). Beantworte die Fragen.")),
        },
        { // k3 yürüyen yolda enine yürüyen yaya
          vars: { p: { values: [1, 2, 3] }, v: pk(0.6, 0.9, 1.2), u: pk(0.8, 1.2, 0.5), w: { values: [1.8, 2.7, 3.6, 4.5] }, ...ek },
          where: ["abs(t - round(t)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.rect(30, 34, 100, 100, "ghost"), f.simge("person", 56, 118), f.dimV(18, 34, 134, "", true, true), f.text(86, 96, "w = " + f.$("w") + " m", { cls: "mut", halo: true }));
            s.add(f.arrow(44, 52, 116, 52, "ln"), f.arrow(44, 76, 116, 76, "ln"), f.text(80, 64, FC(f, "bant", "belt", "Band"), { cls: "mut", halo: true }));
            vekFig(v, f, s, { b: "m/s" });
            return s;
          },
          text: X((w) => w("Bir havalimanında genişliği {w} m olan düz bir yürüyen yol (bant) u = {u} m/s'lik sabit hızla ilerliyor. Bir yolcu, banda göre bant kenarına dik yönde v = {v} m/s'lik sabit hızla yürüyerek bandı enine geçiyor (şekil, yukarıdan görünüş). Aşağıdaki soruları cevaplayınız.",
            "At an airport a straight moving walkway {w} m wide moves at a constant u = {u} m/s. A passenger crosses it by walking perpendicular to its edge at a constant v = {v} m/s relative to the belt (figure, view from above). Answer the questions.",
            "An einem Flughafen läuft ein gerades, {w} m breites Laufband mit konstanten u = {u} m/s. Ein Fahrgast quert es, indem er relativ zum Band senkrecht zur Kante mit konstanten v = {v} m/s geht (Abbildung, Ansicht von oben). Beantworte die Fragen.")),
        },
        { // k4 rüzgârda inen paraşütçü (v aşağı)
          vars: { p: { values: [1, 2, 3] }, v: pk(5, 6, 4), u: pk(12, 8, 3), w: { values: [300, 600, 900] }, ...ek },
          where: ["abs(t - round(t)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.zemin("plain", 20, 180, 150), f.path("M 70 34 A 32 22 0 0 1 134 34 Z", "obj"), f.line(70, 34, 102, 84), f.line(134, 34, 102, 84), f.simge("person", 102, 92), f.dimV(36, 34, 150, "h = " + f.$("w") + " m", true, true));
            s.add(f.arrow(140, 64, 176, 64, "ln"), f.text(158, 50, FC(f, "rüzgâr", "wind", "Wind"), { cls: "mut", halo: true }));
            vekFig(v, f, s, { asagi: true, b: "m/s" });
            return s;
          },
          text: X((w) => w("Bir paraşütçü, {w} m yükseklikten sabit v = {v} m/s'lik düşey hızla (aşağı) iniyor; aynı anda yatay yönde esen u = {u} m/s'lik düzgün rüzgâr onu yana sürüklüyor (şekil). Aşağıdaki soruları cevaplayınız (süre: yere ulaşana kadar).",
            "A parachutist descends from a height of {w} m at a constant vertical speed of v = {v} m/s while a steady horizontal wind of u = {u} m/s drifts the parachutist sideways (figure). Answer the questions (time: until reaching the ground).",
            "Ein Fallschirmspringer sinkt aus {w} m Höhe mit konstanten v = {v} m/s senkrecht nach unten, während ein gleichmäßiger waagerechter Wind von u = {u} m/s ihn seitlich abtreibt (Abbildung). Beantworte die Fragen (Zeit: bis zum Boden).")),
        },
        { // k5 yükselen sıcak hava balonu
          vars: { p: { values: [1, 2, 3] }, v: pk(3, 6, 5), u: pk(4, 8, 12), w: { values: [300, 600, 900] }, ...ek },
          where: ["abs(t - round(t)) < 0.000001"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.ground(20, 180, 150), f.balonSekli(100, 70, 26, 30, { ip: 10, sepet: true }), f.dashed(100, 130, 100, 150), f.dimV(36, 34, 150, "h = " + f.$("w") + " m", true, true));
            [50, 70].forEach((y) => s.add(f.arrow(140, y, 180, y, "ln")));
            s.add(f.text(160, 36, FC(f, "rüzgâr", "wind", "Wind"), { cls: "mut", halo: true }));
            vekFig(v, f, s, { b: "m/s" });
            return s;
          },
          text: X((w) => w("Bir sıcak hava balonu, yerden başlayarak düşey doğrultuda sabit v = {v} m/s'lik hızla yükseliyor; yatay yönde esen u = {u} m/s'lik düzgün rüzgâr balonu yana sürüklüyor (şekil). Aşağıdaki soruları cevaplayınız (süre: {w} m yüksekliğe ulaşana kadar).",
            "A hot-air balloon rises vertically from the ground at a constant v = {v} m/s while a steady horizontal wind of u = {u} m/s drifts it sideways (figure). Answer the questions (time: until the balloon reaches a height of {w} m).",
            "Ein Heißluftballon steigt vom Boden aus senkrecht mit konstanten v = {v} m/s, während ein gleichmäßiger waagerechter Wind von u = {u} m/s ihn seitlich abtreibt (Abbildung). Beantworte die Fragen (Zeit: bis der Ballon {w} m Höhe erreicht).")),
        },
      ],
    });
  }

  // ---------- Aile "vektor-kuvvet-bilesenleri" (9 | vektör, açık uçlu): eğik kuvveti x ve y bileşenlerine ayırma, dik tepki ----------
  {
    // eğik kuvvet oku + açı yayı. (x0, y0) başlangıç, a (°; 0 = sağ), len px; ad etiketi okun ucunda
    const kOk = (f, x0, y0, a, len, ad) => {
      const r = (a * Math.PI) / 180, x1 = x0 + len * Math.cos(r), y1 = y0 - len * Math.sin(r);
      return f.arrow(x0, y0, x1, y1, "acc") + f.text(x1 + (Math.cos(r) >= 0 ? 6 : -6), y1 - 6, ad, { cls: "b", halo: true, a: Math.cos(r) >= 0 ? "start" : "end" });
    };
    const yay = (f, x0, y0, a, yon) => { const R = 26, r = (a * Math.PI) / 180; return f.path(`M ${x0 + yon * R} ${y0} A ${R} ${R} 0 0 ${yon > 0 ? 0 : 1} ${x0 + yon * R * Math.cos(r)} ${y0 - R * Math.sin(r)}`, "thin") + f.text(x0 + yon * (R + 12), y0 - 8, "α", { cls: "mut", halo: true }); };
    const bil = { cs: "if(al == 37, 0.8, 0.6)", sn: "if(al == 37, 0.6, 0.8)" };
    QB.add({
      id: "yazili-vektor-egik-kuvvet-bilesen-tepki", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "vektor-kuvvet-bilesenleri",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "Fx", decimals: 1,
          text: L3("{if:kurgu == 4|Yatay F kuvvetinin eğik düzlem yüzeyine paralel bileşeni kaç N'dur?|F kuvvetinin yatay (x) bileşeni kaç N'dur?} (sin37° = 0,6; cos37° = 0,8; sin53° = 0,8; cos53° = 0,6)", "{if:kurgu == 4|What is the component of the horizontal force F parallel to the surface of the incline, in N?|What is the horizontal (x) component of the force F, in N?} (sin37° = 0.6; cos37° = 0.8; sin53° = 0.8; cos53° = 0.6)", "{if:kurgu == 4|Wie groß ist die Komponente der waagerechten Kraft F parallel zur Fläche der schiefen Ebene in N?|Wie groß ist die waagerechte (x-)Komponente der Kraft F in N?} (sin37° = 0,6; cos37° = 0,8; sin53° = 0,8; cos53° = 0,6)"),
          solution: L3("F<sub>x</sub> = F·cosα = {F} · {cs} = {Fx} N.", "F<sub>x</sub> = F·cosα = {F} · {cs} = {Fx} N.", "F<sub>x</sub> = F·cosα = {F} · {cs} = {Fx} N.") },
        { kind: "number", points: 2, unit: "N", answer: "Fy", decimals: 1,
          text: L3("{if:kurgu == 4|Aynı F kuvvetinin eğik düzlem yüzeyine dik bileşeni kaç N'dur?|F kuvvetinin düşey (y) bileşeni kaç N'dur?}", "{if:kurgu == 4|What is the component of the same force F perpendicular to the surface of the incline, in N?|What is the vertical (y) component of the force F, in N?}", "{if:kurgu == 4|Wie groß ist die Komponente derselben Kraft F senkrecht zur Fläche der schiefen Ebene in N?|Wie groß ist die senkrechte (y-)Komponente der Kraft F in N?}"),
          solution: L3("F<sub>y</sub> = F·sinα = {F} · {sn} = {Fy} N.", "F<sub>y</sub> = F·sinα = {F} · {sn} = {Fy} N.", "F<sub>y</sub> = F·sinα = {F} · {sn} = {Fy} N.") },
        { kind: "number", points: 3, unit: "N", answer: "P3", decimals: 1,
          text: L3("{if:kurgu == 1|Zeminin kızağa uyguladığı dik tepki kuvveti N kaç N'dur? (Kızak düşey doğrultuda dengededir; g = 10 m/s²)|{if:kurgu == 2|Zeminin makineye uyguladığı dik tepki kuvveti N kaç N'dur? (Makine düşey doğrultuda dengededir; g = 10 m/s²)|{if:kurgu == 3|Havanın uçurtmaya uyguladığı düşey (yukarı) kuvvet kaç N'dur? (Uçurtma düşey doğrultuda dengededir; g = 10 m/s²)|{if:kurgu == 4|Eğik düzlemin cisme uyguladığı dik tepki kuvveti N kaç N'dur? (Cisim yüzeye dik doğrultuda dengededir; g = 10 m/s²)|Dronun düşey doğrultudaki net kuvveti kaç N'dur ve yukarı yönlüdür? (Net kuvvet = yukarı bileşen − ağırlık; g = 10 m/s²)}}}}",
            "{if:kurgu == 1|What is the normal force N exerted by the ground on the sled, in N? (The sled is in equilibrium vertically; g = 10 m/s²)|{if:kurgu == 2|What is the normal force N exerted by the ground on the machine, in N? (The machine is in equilibrium vertically; g = 10 m/s²)|{if:kurgu == 3|What is the vertical (upward) force exerted by the air on the kite, in N? (The kite is in equilibrium vertically; g = 10 m/s²)|{if:kurgu == 4|What is the normal force N exerted by the incline on the object, in N? (The object is in equilibrium perpendicular to the surface; g = 10 m/s²)|What is the net vertical force on the drone, in N, directed upwards? (net force = upward component − weight; g = 10 m/s²)}}}}",
            "{if:kurgu == 1|Wie groß ist die Normalkraft N des Bodens auf den Schlitten in N? (Der Schlitten ist senkrecht im Gleichgewicht; g = 10 m/s²)|{if:kurgu == 2|Wie groß ist die Normalkraft N des Bodens auf die Maschine in N? (Die Maschine ist senkrecht im Gleichgewicht; g = 10 m/s²)|{if:kurgu == 3|Wie groß ist die senkrechte (nach oben gerichtete) Kraft der Luft auf den Drachen in N? (Der Drachen ist senkrecht im Gleichgewicht; g = 10 m/s²)|{if:kurgu == 4|Wie groß ist die Normalkraft N der schiefen Ebene auf den Körper in N? (Der Körper ist senkrecht zur Fläche im Gleichgewicht; g = 10 m/s²)|Wie groß ist die senkrechte Nettokraft auf die Drohne in N, nach oben gerichtet? (Nettokraft = Komponente nach oben − Gewichtskraft; g = 10 m/s²)}}}}"),
          solution: L3("{if:kurgu == 1|Düşeyde: N + F<sub>y</sub> = m·g ⇒ N = {m} · 10 − {Fy} = {P3} N.|{if:kurgu == 2|Düşeyde: N = m·g + F<sub>y</sub> = {m} · 10 + {Fy} = {P3} N (kuvvetin düşey bileşeni makineyi zemine bastırır).|{if:kurgu == 3|Düşeyde: yukarı kuvvet = m·g + F<sub>y</sub> = {m} · 10 + {Fy} = {P3} N (ipin düşey bileşeni uçurtmayı aşağı çeker).|{if:kurgu == 4|Yüzeye dik doğrultuda: N = m·g·cosα + F<sub>y</sub> = {m} · 10 · {cs} + {Fy} = {P3} N.|Net kuvvet = F<sub>y</sub> − m·g = {Fy} − {m} · 10 = {P3} N.}}}}",
            "{if:kurgu == 1|Vertically: N + F<sub>y</sub> = m·g ⇒ N = {m} · 10 − {Fy} = {P3} N.|{if:kurgu == 2|Vertically: N = m·g + F<sub>y</sub> = {m} · 10 + {Fy} = {P3} N (the vertical component of the force presses the machine onto the ground).|{if:kurgu == 3|Vertically: upward force = m·g + F<sub>y</sub> = {m} · 10 + {Fy} = {P3} N (the vertical component of the string pulls the kite down).|{if:kurgu == 4|Perpendicular to the surface: N = m·g·cosα + F<sub>y</sub> = {m} · 10 · {cs} + {Fy} = {P3} N.|Net force = F<sub>y</sub> − m·g = {Fy} − {m} · 10 = {P3} N.}}}}",
            "{if:kurgu == 1|Senkrecht: N + F<sub>y</sub> = m·g ⇒ N = {m} · 10 − {Fy} = {P3} N.|{if:kurgu == 2|Senkrecht: N = m·g + F<sub>y</sub> = {m} · 10 + {Fy} = {P3} N (die senkrechte Komponente drückt die Maschine auf den Boden).|{if:kurgu == 3|Senkrecht: Kraft nach oben = m·g + F<sub>y</sub> = {m} · 10 + {Fy} = {P3} N (die senkrechte Komponente der Schnur zieht den Drachen nach unten).|{if:kurgu == 4|Senkrecht zur Fläche: N = m·g·cosα + F<sub>y</sub> = {m} · 10 · {cs} + {Fy} = {P3} N.|Nettokraft = F<sub>y</sub> − m·g = {Fy} − {m} · 10 = {P3} N.}}}}") },
      ],
      scenarios: [
        { // k1 kızağı iple yukarı-ileri çeken çocuk
          vars: { al: { values: [37, 53] }, F: { values: [20, 30, 40, 50] }, m: { values: [8, 10, 15, 20] }, ...bil, Fx: "F * cs", Fy: "F * sn", P3: "m * 10 - Fy" },
          where: ["P3 > 0"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yz = 118, bx = 190, hand = [bx + 60, yz - 62];
            s.add(f.zemin("kar", 20, 330, yz), f.nesne("sled", 150, yz - 26, 56, 26, "m"), f.kisi(300, yz, 62, -1));
            const a = v.al, len = 66, rad = (a * Math.PI) / 180;
            s.add(f.arrow(206, yz - 20, 206 + len * Math.cos(rad), yz - 20 - len * Math.sin(rad), "acc"), f.text(206 + (len * Math.cos(rad)) / 2 - 8, yz - 20 - (len * Math.sin(rad)) / 2 - 14, "F = " + f.$("F") + " N", { cls: "b", halo: true, a: "end" }));
            s.add(f.dashed(206, yz - 20, 206 + len, yz - 20), yay(f, 206, yz - 20, a, 1), f.text(60, 40, "m = " + f.$("m") + " kg", { cls: "mut", halo: true, a: "start" }), f.text(60, 58, "α = " + v.al + "°", { cls: "mut", halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Düz, buzlu bir yolda kütlesi {m} kg olan bir kızak, yatayla α = {al}° açı yapan ve yukarı doğru bir ip ile F = {F} N'luk kuvvetle çekiliyor (şekil). Kızak yerde kalmaktadır. Aşağıdaki soruları cevaplayınız (x: yatay, y: düşey).",
            "A sled of mass {m} kg on a flat icy road is pulled by a rope inclined upwards at α = {al}° to the horizontal with a force of F = {F} N (figure). The sled stays on the ground. Answer the questions (x: horizontal, y: vertical).",
            "Ein Schlitten der Masse {m} kg auf einer ebenen, vereisten Straße wird mit einem schräg nach oben gerichteten Seil unter α = {al}° zur Waagerechten mit F = {F} N gezogen (Abbildung). Der Schlitten bleibt am Boden. Beantworte die Fragen (x: waagerecht, y: senkrecht).")),
        },
        { // k2 çim biçme makinesi: sapı aşağı iten kuvvet
          vars: { al: { values: [37, 53] }, F: { values: [30, 40, 50, 60] }, m: { values: [10, 15, 20, 25] }, ...bil, Fx: "F * cs", Fy: "F * sn", P3: "m * 10 + Fy" },
          figure: (v, f) => {
            const s = f.svg(340, 150), yz = 118, mx = 190;
            s.add(f.zemin("cimen", 20, 330, yz), f.nesne("cart", mx, yz - 32, 60, 32, "m"), f.kisi(138, yz, 74, 1));
            const rad = (v.al * Math.PI) / 180, ex = mx + 6, ey = yz - 30;
            s.add(f.line(ex, ey, ex - 40 * Math.cos(rad), ey - 40 * Math.sin(rad), "ln thick"));
            s.add(f.arrow(ex - 34 * Math.cos(rad), ey - 34 * Math.sin(rad), ex, ey, "acc"), f.text(ex - 14, ey - 56, "F = " + f.$("F") + " N", { cls: "b", halo: true, a: "start" }));
            s.add(f.dashed(ex, ey, ex - 52, ey), yay(f, ex, ey, v.al, -1), f.text(260, 30, "m = " + f.$("m") + " kg", { cls: "mut", halo: true, a: "start" }), f.text(260, 48, "α = " + v.al + "°", { cls: "mut", halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir çim biçme makinesi, sapından yatayla α = {al}° açı yapacak biçimde aşağı ve ileri doğru F = {F} N'luk kuvvetle itiliyor (şekil). Makine zeminde duruyor ya da sabit hızla gidiyor. Aşağıdaki soruları cevaplayınız (x: yatay, y: düşey).",
            "A lawn mower of mass {m} kg is pushed through its handle downwards and forwards at α = {al}° to the horizontal with a force of F = {F} N (figure). The mower stays on the ground, at rest or at constant velocity. Answer the questions (x: horizontal, y: vertical).",
            "Ein Rasenmäher der Masse {m} kg wird über seinen Griff schräg nach unten und vorn unter α = {al}° zur Waagerechten mit F = {F} N geschoben (Abbildung). Der Mäher bleibt am Boden, in Ruhe oder mit konstanter Geschwindigkeit. Beantworte die Fragen (x: waagerecht, y: senkrecht).")),
        },
        { // k3 uçurtma ipi
          vars: { al: { values: [37, 53] }, F: { values: [10, 20, 30, 50] }, m: { values: [0.5, 1, 1.5, 2] }, ...bil, Fx: "F * cs", Fy: "F * sn", P3: "m * 10 + Fy" },
          figure: (v, f) => {
            const s = f.svg(340, 160), yz = 140, px = 70, rad = (v.al * Math.PI) / 180, L = 120, kx = px + L * Math.cos(rad), ky = yz - 36 - L * Math.sin(rad);
            s.add(f.ground(20, 330, yz), f.kisi(px, yz, 46, 1));
            s.add(f.line(px + 16, yz - 31, kx, ky, "thin"), f.poly([[kx, ky - 18], [kx + 14, ky], [kx, ky + 22], [kx - 14, ky]], "obj"));
            const ux = Math.cos(rad), uy = -Math.sin(rad);
            s.add(f.arrow(kx, ky, kx - 54 * ux, ky - 54 * uy, "acc"), f.text(kx - 54 * ux - 14, ky - 54 * uy + 14, "F = " + f.$("F") + " N", { cls: "b", halo: true, a: "end" }));
            s.add(f.dashed(px + 16, yz - 31, px + 16 + 90, yz - 31), yay(f, px + 16, yz - 31, v.al, 1), f.text(260, 40, "m = " + f.$("m") + " kg", { cls: "mut", halo: true, a: "start" }), f.text(260, 58, "α = " + v.al + "°", { cls: "mut", halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Bir uçurtma, yatayla α = {al}° açı yapan düz bir iple tutuluyor; ipteki gerilme kuvveti uçurtmayı yere doğru F = {F} N'luk kuvvetle çekiyor (şekil). Uçurtmanın kütlesi {m} kg'dır ve uçurtma düşey doğrultuda dengededir (x: yatay, y: düşey). Aşağıdaki soruları cevaplayınız.",
            "A kite is held by a straight string making α = {al}° with the horizontal; the tension in the string pulls the kite towards the ground with a force of F = {F} N (figure). The kite has a mass of {m} kg and is in vertical equilibrium (x: horizontal, y: vertical). Answer the questions.",
            "Ein Drachen wird an einer geraden Schnur gehalten, die mit der Waagerechten α = {al}° bildet; die Zugkraft der Schnur zieht den Drachen mit F = {F} N zum Boden (Abbildung). Der Drachen hat eine Masse von {m} kg und ist senkrecht im Gleichgewicht (x: waagerecht, y: senkrecht). Beantworte die Fragen.")),
        },
        { // k4 eğik düzlemde yatay itme: bileşenler yüzeye göre
          vars: { al: { values: [37, 53] }, F: { values: [20, 30, 40, 50] }, m: { values: [2, 4, 5, 10] }, ...bil, Fx: "F * cs", Fy: "F * sn", P3: "m * 10 * cs + Fy" },
          figure: (v, f) => {
            const o = { x: 30, yb: 146, L: Math.round(120 / Math.tan((v.al * Math.PI) / 180)), aci: v.al, aciEt: "α", blok: { s: 0.55, w: 40, h: 26, et: "m" }, zemin: false };
            const s = f.svg(340, 160), a = (v.al * Math.PI) / 180, [px, py] = f.egikNokta(o, 0.55);
            const nx = -Math.sin(a), ny = -Math.cos(a), cx = px + nx * 13, cy = py + ny * 13;
            s.add(f.egikDuzlem(o), f.arrow(cx - 96, cy, cx - 26, cy, "acc"), f.text(cx - 60, cy - 12, "F = " + f.$("F") + " N", { cls: "b", halo: true }), f.text(320, 40, "m = " + f.$("m") + " kg", { cls: "mut", halo: true, a: "end" }), f.text(320, 58, "α = " + v.al + "°", { cls: "mut", halo: true, a: "end" }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz, yatayla α = {al}° açı yapan bir eğik düzlemde kütlesi {m} kg olan bir cisim, yatay doğrultuda uygulanan F = {F} N'luk kuvvetle dengede tutuluyor (şekil). Kuvvetin bileşenlerini eğik düzlemin yüzeyine paralel (x) ve dik (y) alınız. Aşağıdaki soruları cevaplayınız.",
            "On a frictionless incline at α = {al}° to the horizontal an object of mass {m} kg is held in equilibrium by a horizontal force of F = {F} N (figure). Take the components of the force parallel (x) and perpendicular (y) to the surface of the incline. Answer the questions.",
            "Auf einer reibungsfreien schiefen Ebene mit α = {al}° zur Waagerechten wird ein Körper der Masse {m} kg durch eine waagerechte Kraft von F = {F} N im Gleichgewicht gehalten (Abbildung). Zerlege die Kraft in Komponenten parallel (x) und senkrecht (y) zur Fläche der schiefen Ebene. Beantworte die Fragen.")),
        },
        { // k5 eğik itişli dron
          vars: { al: { values: [37, 53] }, F: { values: [20, 30, 40, 50] }, m: { values: [1, 1.5, 2] }, ...bil, Fx: "F * cs", Fy: "F * sn", P3: "Fy - m * 10" },
          where: ["P3 > 0"],
          figure: (v, f) => {
            const s = f.svg(340, 150), cx = 130, cy = 108, rad = (v.al * Math.PI) / 180;
            s.add(f.dron(cx, cy, ""), f.arrow(cx + 12, cy - 12, cx + 12 + 80 * Math.cos(rad), cy - 12 - 80 * Math.sin(rad), "acc"), f.text(cx + 16 + 80 * Math.cos(rad), cy - 22 - 80 * Math.sin(rad), "F = " + f.$("F") + " N", { cls: "b", halo: true, a: "start" }));
            s.add(f.dashed(cx + 12, cy - 12, cx + 112, cy - 12), yay(f, cx + 12, cy - 12, v.al, 1), f.text(60, 24, "m = " + f.$("m") + " kg", { cls: "mut", halo: true, a: "start" }), f.text(60, 42, "α = " + v.al + "°", { cls: "mut", halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir dron havada hızlanarak yükseliyor; pervanelerin toplam itme kuvveti yatayla α = {al}° açı yapan F = {F} N'dur (şekil; hava direnci ihmal edilir). Aşağıdaki soruları cevaplayınız (x: yatay, y: düşey).",
            "A drone of mass {m} kg climbs while accelerating; the total thrust of its propellers is F = {F} N at α = {al}° to the horizontal (figure; neglect air resistance). Answer the questions (x: horizontal, y: vertical).",
            "Eine Drohne der Masse {m} kg steigt beschleunigt auf; der gesamte Schub ihrer Propeller beträgt F = {F} N unter α = {al}° zur Waagerechten (Abbildung; Luftwiderstand vernachlässigen). Beantworte die Fragen (x: waagerecht, y: senkrecht).")),
        },
      ],
    });
  }
})();
