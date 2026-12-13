// FİZİK · kutlecekim (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile kc-ikili-yildiz · açık uçlu: ortak kütle merkezi çevresinde dolanan iki cisim ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, text, solution) => ({ unit, answer, decimals, text: L3(...text), solution: L3(...solution) });
    const KM = { tr: "KM", en: "CM", de: "SP" };
    const OLCEK = { tr: "uzaklık ölçekli değil", en: "distance not to scale", de: "Abstand nicht maßstäblich" };
    const yildiz = (f, x, y, R) => f.gezegen(x, y, R, "", { yildiz: true });
    const isaret = (f, x, y) => f.line(x - 5, y - 5, x + 5, y + 5, "ln thick") + f.line(x - 5, y + 5, x + 5, y - 5, "ln thick");
    // k1: iki yıldız, KM çevresinde iki yörünge (eğik bakış: elips), d ölçüsü; 160 px = d (ölçekli)
    const ciftFig = (v, f) => {
      const s = f.svg(320, 198), y = 96, x1 = 70, x2 = 230, xc = x1 + (160 * v.m2) / (v.m1 + v.m2), a1 = xc - x1, a2 = x2 - xc;
      s.add(f.yorunge(xc, y, a1, a1 * 0.3), f.yorunge(xc, y, a2, a2 * 0.3), f.line(x1, y, x2, y, "thin"),
        yildiz(f, x1, y, 4 + 3 * v.m1), yildiz(f, x2, y, 4 + 3 * v.m2), isaret(f, xc, y),
        f.dashed(xc, y + 8, xc, 140), f.text(xc, 150, f.t(KM), { cls: "b", halo: true }),
        f.text(x1, 30, "m_1 = " + f.$("m1") + " M☉", { halo: true }), f.text(x2, 30, "m_2 = " + f.$("m2") + " M☉", { halo: true }),
        f.dimH(x1, x2, 170, "d = " + f.$("d") + f.t({ tr: " AB", en: " AU", de: " AE" }), true, true));
      return s;
    };
    // k2: Dünya–Ay; yarıçaplar ölçekli, uzaklık değil; KM Dünya'nın içinde
    const dunyaAyFig = (v, f) => {
      const s = f.svg(320, 198), y = 92, R = 55, xe = 82, xm = 286, xc = xe + (R * v.rE) / 6400;
      s.add(f.line(xe, y, xm, y, "thin"), f.circle(xe, y, R), f.circle(xm, y, 15), f.line(xe, y, xc, y, "ln"), isaret(f, xc, y), f.dot(xe, y, 2.5),
        f.text(xc, y - 18, f.t(KM), { cls: "b", halo: true }), f.text(xe - 24, y - 26, f.t({ tr: "Dünya", en: "Earth", de: "Erde" }), { halo: true }),
        f.text(xm, y - 28, f.t({ tr: "Ay", en: "Moon", de: "Mond" }), { halo: true }),
        f.line(xe, y, xe, y + R, "thin"), f.text(xe + 6, y + R + 12, "R = 6400 km", { a: "start", halo: true }),
        f.dimH(xe, xm, 176, "d = " + f.$("dE") + " km", true, true), f.text(314, 14, f.t(OLCEK), { a: "end", cls: "mut", halo: true }));
      return s;
    };
    // k3: Plüton–Charon (ölçekli: 220 px = d); KM Plüton'un dışında
    const plutonFig = (v, f) => {
      const s = f.svg(320, 198), y = 96, k = 220 / v.dC, xp = 60, xh = 280, xc = xp + v.dC * k / 9, ar = xh - xc, u = 0.42;
      s.add(f.circle(xc, y, xc - xp, "dash"), f.path(`M ${(xc + ar * Math.cos(u)).toFixed(1)} ${(y - ar * Math.sin(u)).toFixed(1)} A ${ar.toFixed(1)} ${ar.toFixed(1)} 0 0 1 ${(xc + ar * Math.cos(u)).toFixed(1)} ${(y + ar * Math.sin(u)).toFixed(1)}`, "dash"),
        f.line(xp, y, xh, y, "thin"), f.circle(xp, y, 1188 * k), f.circle(xh, y, 606 * k), isaret(f, xc, y),
        f.text(xc, y + 40, f.t(KM), { cls: "b", halo: true }), f.text(xp, y - 40, f.t({ tr: "Plüton", en: "Pluto", de: "Pluto" }), { halo: true }),
        f.text(xh - 26, y - 18, "Charon", { a: "end", halo: true }),
        f.dimH(xp, xh, 170, "d = " + f.$("dC") + " km", true, true));
      return s;
    };
    // k4: yıldız + gezegen; yıldızın KM çevresindeki küçük salınımı (abartılı)
    const salinimFig = (v, f) => {
      const s = f.svg(320, 198), y = 96, xs = 70, xp = 282, w = 9, ar = xp - xs - w;
      s.add(f.line(xs, y, xp, y, "thin"), yildiz(f, xs, y, 26), f.circle(xs + w, y, w, "dash"), isaret(f, xs + w, y),
        f.path(`M ${(xs + w + ar * Math.cos(0.4)).toFixed(1)} ${(y - ar * Math.sin(0.4)).toFixed(1)} A ${ar} ${ar} 0 0 1 ${(xs + w + ar * Math.cos(0.4)).toFixed(1)} ${(y + ar * Math.sin(0.4)).toFixed(1)}`, "dash"),
        f.circle(xp, y, 6), f.text(xp - 22, y - 18, f.t({ tr: "gezegen", en: "planet", de: "Planet" }), { a: "end", halo: true }),
        f.text(xs, 30, "M = " + f.$("Ms") + " M☉", { halo: true }), f.text(200, 150, "m = " + f.$("mj") + " M_J", { halo: true }),
        f.text(xs, 152, f.t({ tr: "salınım (abartılı)", en: "wobble (exaggerated)", de: "Taumeln (übertrieben)" }), { cls: "mut", halo: true }),
        f.dimH(xs, xp, 172, "d = " + f.$("dA") + f.t({ tr: " AB", en: " AU", de: " AE" }), true, true));
      return s;
    };
    // k5: tayfsal çift yıldız; görüş doğrultusundaki hızlar (aşağı: Dünya'ya doğru)
    const tayfFig = (v, f) => {
      const s = f.svg(320, 204), y = 90, xc = 160, a1 = (150 * v.v1) / (v.v1 + v.v2), a2 = 150 - a1, x1 = xc - a1, x2 = xc + a2;
      s.add(f.yorunge(xc, y, a1, a1 * 0.32), f.yorunge(xc, y, a2, a2 * 0.32), f.line(x1, y, x2, y, "thin"), isaret(f, xc, y),
        yildiz(f, x1, y, 11), yildiz(f, x2, y, 8),
        f.arrow(x1 - 30, y + 2, x1 - 30, y + 40, "acc", 8), f.text(x1 - 30, y + 54, "v_1 = " + f.$("v1") + " km/s", { halo: true }),
        f.arrow(x2 + 26, y - 2, x2 + 26, y - 40, "acc", 8), f.text(x2 - 6, y - 52, "v_2 = " + f.$("v2") + " km/s", { halo: true }),
        f.text(xc, y + 18, f.t(KM), { cls: "b", halo: true }), f.text(8, 14, "T = " + f.$("Ty") + " " + f.t({ tr: "yıl", en: "yr", de: "Jahre" }), { a: "start", halo: true }),
        f.arrow(xc, 160, xc, 190, "thin", 7), f.text(xc + 10, 178, f.t({ tr: "Dünya'ya doğru", en: "towards Earth", de: "zur Erde" }), { a: "start", cls: "mut", halo: true }));
      return s;
    };
    const SAB = "1 AB = 1,5·10⁸ km, 1 yıl = 3·10⁷ s, π = 3", SABen = "1 AU = 1.5·10⁸ km, 1 yr = 3·10⁷ s, π = 3", SABde = "1 AE = 1,5·10⁸ km, 1 Jahr = 3·10⁷ s, π = 3";
    const KEP = ["Kepler'in 3. yasasının Newton biçimi T² = 4π²·d³ / (G·(m<sub>1</sub> + m<sub>2</sub>)) ile verilir; Dünya–Güneş sisteminde d = 1 AB iken T = 1 yıldır (Dünya'nın kütlesi Güneş'inkinin yanında önemsizdir).",
      "Kepler's third law in Newton's form is T² = 4π²·d³ / (G·(m<sub>1</sub> + m<sub>2</sub>)); for the Earth–Sun system d = 1 AU and T = 1 yr (the Earth's mass is negligible compared with the Sun's).",
      "Das dritte Keplersche Gesetz in Newtons Form lautet T² = 4π²·d³ / (G·(m<sub>1</sub> + m<sub>2</sub>)); für das System Erde–Sonne ist d = 1 AE und T = 1 Jahr (die Erdmasse ist gegenüber der Sonnenmasse vernachlässigbar)."];
    const K1 = [
      P(L3("AB", "AU", "AE"), "r1", 2,
        ["1. yıldızın ortak kütle merkezine uzaklığı kaç AB'dir?", "How far is star 1 from the common centre of mass, in AU?", "Wie weit ist Stern 1 vom gemeinsamen Schwerpunkt entfernt, in AE?"],
        ["Kütle merkezi için m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub> ve r<sub>1</sub> + r<sub>2</sub> = d: r<sub>1</sub> = d·m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>) = {d} · {m2} / {Mt} = {r1:2} AB.",
          "For the centre of mass m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub> and r<sub>1</sub> + r<sub>2</sub> = d: r<sub>1</sub> = d·m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>) = {d} · {m2} / {Mt} = {r1:2} AU.",
          "Für den Schwerpunkt gilt m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub> und r<sub>1</sub> + r<sub>2</sub> = d: r<sub>1</sub> = d·m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>) = {d} · {m2} / {Mt} = {r1:2} AE."]),
      P(L3("yıl", "yr", "Jahre"), "Ty", 1,
        ["Sistemin dolanım süresi kaç yıldır?", "What is the orbital period of the system, in years?", "Wie groß ist die Umlaufzeit des Systems in Jahren?"],
        ["Aynı yasa Dünya–Güneş için de geçerli; oranlanınca G ve 4π² sadeleşir: T² = d³ / (m<sub>1</sub> + m<sub>2</sub>) (T yıl, d AB, kütle M☉ cinsinden) → T = √({d}³ / {Mt}) = {Ty:1} yıl.",
          "The same law holds for the Earth–Sun system; taking the ratio cancels G and 4π²: T² = d³ / (m<sub>1</sub> + m<sub>2</sub>) (T in years, d in AU, masses in M☉) → T = √({d}³ / {Mt}) = {Ty:1} yr.",
          "Dasselbe Gesetz gilt für Erde–Sonne; im Verhältnis kürzen sich G und 4π²: T² = d³ / (m<sub>1</sub> + m<sub>2</sub>) (T in Jahren, d in AE, Massen in M☉) → T = √({d}³ / {Mt}) = {Ty:1} Jahre."]),
      P("km/s", "v1", 2,
        ["1. yıldızın yörünge sürati kaç km/s'dir?", "What is the orbital speed of star 1, in km/s?", "Wie groß ist die Bahngeschwindigkeit von Stern 1 in km/s?"],
        ["v<sub>1</sub> = 2π·r<sub>1</sub> / T = 2 · 3 · {r1:2} · 1,5·10⁸ km / ({Ty:1} · 3·10⁷ s) = {v1:2} km/s.",
          "v<sub>1</sub> = 2π·r<sub>1</sub> / T = 2 · 3 · {r1:2} · 1.5·10⁸ km / ({Ty:1} · 3·10⁷ s) = {v1:2} km/s.",
          "v<sub>1</sub> = 2π·r<sub>1</sub> / T = 2 · 3 · {r1:2} · 1,5·10⁸ km / ({Ty:1} · 3·10⁷ s) = {v1:2} km/s."]),
    ];
    QB.add({
      id: "fiz12-kc-ikili-yildiz-acik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kc-ikili-yildiz",
      type: "yazili", celdiriciIsaret: true,
      parts: K1.map((p, i) => ({ kind: "number", points: [3, 3, 3][i], ...p })),
      scenarios: [
        { // k1 görsel çift yıldız: kütleler ve uzaklık → KM uzaklığı, dolanım süresi, yörünge sürati
          vars: { k: { values: [1, 2, 3, 4, 5, 6] }, m1: "pick(k, 2, 3, 3, 1.5, 4, 5)", m2: "pick(k, 1, 2, 1, 0.5, 2, 3)", d: "pick(k, 12, 20, 16, 8, 6, 8)",
            Mt: "m1 + m2", r1: "d * m2 / Mt", Ty: "sqrt(d ^ 3 / Mt)", v1: "30 * r1 / Ty" },
          figure: ciftFig,
          text: X((w) => w("Teleskopla ayrı ayrı görülebilen bir çift yıldız sisteminde kütlesi m<sub>1</sub> = {m1} M☉ olan 1. yıldız ile kütlesi m<sub>2</sub> = {m2} M☉ olan 2. yıldız, aralarındaki d = {d} AB uzaklığı koruyarak ortak kütle merkezleri (KM) çevresinde dairesel yörüngelerde dolanıyor (M☉: Güneş'in kütlesi). " + KEP[0] + " (" + SAB + ") Aşağıdaki soruları cevaplayınız.",
            "In a binary star system that can be resolved with a telescope, star 1 of mass m<sub>1</sub> = {m1} M☉ and star 2 of mass m<sub>2</sub> = {m2} M☉ move on circular orbits around their common centre of mass (CM), keeping a constant separation of d = {d} AU (M☉: mass of the Sun). " + KEP[1] + " (" + SABen + ") Answer the questions below.",
            "In einem Doppelsternsystem, das im Teleskop getrennt zu sehen ist, umkreisen Stern 1 der Masse m<sub>1</sub> = {m1} M☉ und Stern 2 der Masse m<sub>2</sub> = {m2} M☉ ihren gemeinsamen Schwerpunkt (SP) auf Kreisbahnen und behalten dabei den Abstand d = {d} AE bei (M☉: Sonnenmasse). " + KEP[2] + " (" + SABde + ") Beantworte die folgenden Fragen.")),
        },
        { // k2 Dünya–Ay sisteminin ağırlık merkezi: Dünya'nın içinde; derinlik ve Dünya merkezinin sürati
          vars: { dE: { values: [369000, 377200, 385400, 393600, 401800] }, rE: "dE / 82", dep: "6400 - rE", vE: "6 * rE * 1000 / (27 * 86400)" },
          figure: dunyaAyFig,
          text: X((w) => w("Dünya'nın kütlesi Ay'ın kütlesinin 81 katıdır. Dünya ve Ay, merkezleri arasındaki d = {dE} km uzaklığı koruyarak ortak kütle merkezleri (KM) çevresinde dolanır ve bir dolanım 27 gün sürer. Dünya'nın yarıçapı R = 6400 km'dir. (π = 3, 1 gün = 86400 s) Aşağıdaki soruları cevaplayınız.",
            "The mass of the Earth is 81 times the mass of the Moon. The Earth and the Moon revolve around their common centre of mass (CM), keeping the distance between their centres at d = {dE} km, and one revolution takes 27 days. The Earth's radius is R = 6400 km. (π = 3, 1 day = 86400 s) Answer the questions below.",
            "Die Masse der Erde ist 81-mal so groß wie die Masse des Mondes. Erde und Mond umlaufen ihren gemeinsamen Schwerpunkt (SP), wobei der Abstand ihrer Mittelpunkte d = {dE} km bleibt; ein Umlauf dauert 27 Tage. Der Erdradius beträgt R = 6400 km. (π = 3, 1 Tag = 86400 s) Beantworte die folgenden Fragen.")),
          parts: [
            P("km", "rE", 0,
              ["Ortak kütle merkezinin Dünya'nın merkezine uzaklığı kaç km'dir?", "How far is the common centre of mass from the Earth's centre, in km?", "Wie weit ist der gemeinsame Schwerpunkt vom Erdmittelpunkt entfernt, in km?"],
              ["m<sub>D</sub>·r<sub>D</sub> = m<sub>A</sub>·r<sub>A</sub> ve r<sub>D</sub> + r<sub>A</sub> = d: r<sub>D</sub> = d·m<sub>A</sub> / (m<sub>D</sub> + m<sub>A</sub>) = d / (81 + 1) = {dE} / 82 = {rE:0} km.",
                "m<sub>E</sub>·r<sub>E</sub> = m<sub>M</sub>·r<sub>M</sub> and r<sub>E</sub> + r<sub>M</sub> = d: r<sub>E</sub> = d·m<sub>M</sub> / (m<sub>E</sub> + m<sub>M</sub>) = d / (81 + 1) = {dE} / 82 = {rE:0} km.",
                "m<sub>E</sub>·r<sub>E</sub> = m<sub>M</sub>·r<sub>M</sub> und r<sub>E</sub> + r<sub>M</sub> = d: r<sub>E</sub> = d·m<sub>M</sub> / (m<sub>E</sub> + m<sub>M</sub>) = d / (81 + 1) = {dE} / 82 = {rE:0} km."]),
            P("km", "dep", 0,
              ["Bu nokta Dünya yüzeyinin kaç km altındadır?", "How many km below the Earth's surface is this point?", "Wie viele km unter der Erdoberfläche liegt dieser Punkt?"],
              ["r<sub>D</sub> = {rE:0} km < R olduğundan KM Dünya'nın içindedir; yüzeyden derinliği R − r<sub>D</sub> = 6400 − {rE:0} = {dep:0} km.",
                "Since r<sub>E</sub> = {rE:0} km < R, the CM lies inside the Earth; its depth below the surface is R − r<sub>E</sub> = 6400 − {rE:0} = {dep:0} km.",
                "Da r<sub>E</sub> = {rE:0} km < R ist, liegt der SP im Erdinneren; seine Tiefe unter der Oberfläche ist R − r<sub>E</sub> = 6400 − {rE:0} = {dep:0} km."]),
            P("m/s", "vE", 1,
              ["Dünya'nın merkezi, kütle merkezi çevresinde kaç m/s süratle dolanır?", "At what speed, in m/s, does the Earth's centre move around the centre of mass?", "Mit welcher Geschwindigkeit in m/s bewegt sich der Erdmittelpunkt um den Schwerpunkt?"],
              ["Dünya'nın merkezi yarıçapı r<sub>D</sub> olan bir çember çizer: v = 2π·r<sub>D</sub> / T = 2 · 3 · {=rE*1000:0} m / (27 · 86400 s) = {vE:1} m/s.",
                "The Earth's centre moves on a circle of radius r<sub>E</sub>: v = 2π·r<sub>E</sub> / T = 2 · 3 · {=rE*1000:0} m / (27 · 86400 s) = {vE:1} m/s.",
                "Der Erdmittelpunkt beschreibt einen Kreis mit dem Radius r<sub>E</sub>: v = 2π·r<sub>E</sub> / T = 2 · 3 · {=rE*1000:0} m / (27 · 86400 s) = {vE:1} m/s."]),
          ],
        },
        { // k3 Plüton–Charon: KM Plüton'un dışında; dolanım süresinden toplam kütle (G ile), Charon'un sürati
          vars: { dC: { values: [19440, 19530, 19620, 19710] }, Th: { values: [152, 153, 154] }, rC: "dC * 8 / 9",
            Mt: "36 * (dC * 1000) ^ 3 / (6.67e-11 * (Th * 3600) ^ 2) / 1e22", vC: "6 * rC * 1000 / (Th * 3600)" },
          figure: plutonFig,
          text: X((w) => w("Cüce gezegen Plüton ile en büyük uydusu Charon, merkezleri arasındaki d = {dC} km uzaklığı koruyarak ortak kütle merkezleri (KM) çevresinde {Th} saatte bir dolanır. Plüton'un kütlesi Charon'un kütlesinin 8 katıdır. Kepler'in 3. yasasının Newton biçimi T² = 4π²·d³ / (G·(m<sub>1</sub> + m<sub>2</sub>)) ile verilir. (G = 6,67·10⁻¹¹ N·m²/kg², π = 3) Aşağıdaki soruları cevaplayınız.",
            "The dwarf planet Pluto and its largest moon Charon revolve around their common centre of mass (CM) once every {Th} hours, keeping the distance between their centres at d = {dC} km. Pluto's mass is 8 times Charon's mass. Kepler's third law in Newton's form is T² = 4π²·d³ / (G·(m<sub>1</sub> + m<sub>2</sub>)). (G = 6.67·10⁻¹¹ N·m²/kg², π = 3) Answer the questions below.",
            "Der Zwergplanet Pluto und sein größter Mond Charon umlaufen ihren gemeinsamen Schwerpunkt (SP) alle {Th} Stunden, wobei der Abstand ihrer Mittelpunkte d = {dC} km bleibt. Plutos Masse ist 8-mal so groß wie die Masse von Charon. Das dritte Keplersche Gesetz in Newtons Form lautet T² = 4π²·d³ / (G·(m<sub>1</sub> + m<sub>2</sub>)). (G = 6,67·10⁻¹¹ N·m²/kg², π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("km", "rC", 0,
              ["Charon'un ortak kütle merkezine uzaklığı kaç km'dir?", "How far is Charon from the common centre of mass, in km?", "Wie weit ist Charon vom gemeinsamen Schwerpunkt entfernt, in km?"],
              ["m<sub>P</sub>·r<sub>P</sub> = m<sub>C</sub>·r<sub>C</sub> ve m<sub>P</sub> = 8·m<sub>C</sub> → r<sub>P</sub> = r<sub>C</sub> / 8; r<sub>P</sub> + r<sub>C</sub> = d → r<sub>C</sub> = 8d / 9 = 8 · {dC} / 9 = {rC:0} km.",
                "m<sub>P</sub>·r<sub>P</sub> = m<sub>C</sub>·r<sub>C</sub> with m<sub>P</sub> = 8·m<sub>C</sub> → r<sub>P</sub> = r<sub>C</sub> / 8; r<sub>P</sub> + r<sub>C</sub> = d → r<sub>C</sub> = 8d / 9 = 8 · {dC} / 9 = {rC:0} km.",
                "m<sub>P</sub>·r<sub>P</sub> = m<sub>C</sub>·r<sub>C</sub> mit m<sub>P</sub> = 8·m<sub>C</sub> → r<sub>P</sub> = r<sub>C</sub> / 8; r<sub>P</sub> + r<sub>C</sub> = d → r<sub>C</sub> = 8d / 9 = 8 · {dC} / 9 = {rC:0} km."]),
            P("× 10²² kg", "Mt", 2,
              ["Plüton–Charon sisteminin toplam kütlesi kaç × 10²² kg'dır?", "What is the total mass of the Pluto–Charon system, in units of 10²² kg?", "Wie groß ist die Gesamtmasse des Systems Pluto–Charon in Einheiten von 10²² kg?"],
              ["d = {dC}·10³ m, T = {Th} · 3600 = {=Th*3600:0} s. m<sub>P</sub> + m<sub>C</sub> = 4π²·d³ / (G·T²) = 36 · ({dC}·10³)³ / (6,67·10⁻¹¹ · {=Th*3600:0}²) = {Mt:2} × 10²² kg.",
                "d = {dC}·10³ m, T = {Th} · 3600 = {=Th*3600:0} s. m<sub>P</sub> + m<sub>C</sub> = 4π²·d³ / (G·T²) = 36 · ({dC}·10³)³ / (6.67·10⁻¹¹ · {=Th*3600:0}²) = {Mt:2} × 10²² kg.",
                "d = {dC}·10³ m, T = {Th} · 3600 = {=Th*3600:0} s. m<sub>P</sub> + m<sub>C</sub> = 4π²·d³ / (G·T²) = 36 · ({dC}·10³)³ / (6,67·10⁻¹¹ · {=Th*3600:0}²) = {Mt:2} × 10²² kg."]),
            P("m/s", "vC", 0,
              ["Charon'un kütle merkezi çevresindeki yörünge sürati kaç m/s'dir?", "What is Charon's orbital speed around the centre of mass, in m/s?", "Wie groß ist Charons Bahngeschwindigkeit um den Schwerpunkt in m/s?"],
              ["v<sub>C</sub> = 2π·r<sub>C</sub> / T = 2 · 3 · {=rC*1000:0} m / {=Th*3600:0} s = {vC:0} m/s.", "v<sub>C</sub> = 2π·r<sub>C</sub> / T = 2 · 3 · {=rC*1000:0} m / {=Th*3600:0} s = {vC:0} m/s.", "v<sub>C</sub> = 2π·r<sub>C</sub> / T = 2 · 3 · {=rC*1000:0} m / {=Th*3600:0} s = {vC:0} m/s."]),
          ],
        },
        { // k4 ötegezegen keşfi: yıldızın KM çevresindeki salınımı (dikine hız yöntemi)
          vars: { k: { values: [1, 2, 3, 4, 5] }, Ms: "pick(k, 1, 1, 4, 2, 1)", dA: "pick(k, 1, 4, 4, 2, 9)", mj: { values: [1, 2, 3] },
            Ty: "sqrt(dA ^ 3 / Ms)", rs: "dA * mj * 0.001 / Ms * 1.5e8", vs: "6 * rs * 1000 / (Ty * 3e7)" },
          figure: salinimFig,
          text: X((w) => w("Kütlesi M = {Ms} M☉ olan bir yıldızın çevresinde, kütlesi Jüpiter'inkinin {mj} katı (m = {mj} M<sub>J</sub>, 1 M<sub>J</sub> = 0,001 M☉) olan bir gezegen, yıldızdan d = {dA} AB uzaklıktaki dairesel yörüngede dolanıyor. Aslında yıldız da gezegenle ortak kütle merkezi çevresinde küçük bir çember çizer; gökbilimciler yıldızın bu salınımını ölçerek gezegeni keşfeder. Dolanım süresi hesabında gezegenin kütlesi yıldızınkinin yanında önemsizdir. " + KEP[0] + " (" + SAB + ") Aşağıdaki soruları cevaplayınız.",
            "A planet whose mass is {mj} times Jupiter's (m = {mj} M<sub>J</sub>, 1 M<sub>J</sub> = 0.001 M☉) moves on a circular orbit at d = {dA} AU around a star of mass M = {Ms} M☉. In fact the star also moves on a small circle around the common centre of mass; astronomers discover the planet by measuring this wobble of the star. In the period calculation the planet's mass is negligible compared with the star's. " + KEP[1] + " (" + SABen + ") Answer the questions below.",
            "Ein Planet mit der {mj}-fachen Jupitermasse (m = {mj} M<sub>J</sub>, 1 M<sub>J</sub> = 0,001 M☉) umkreist einen Stern der Masse M = {Ms} M☉ auf einer Kreisbahn im Abstand d = {dA} AE. Tatsächlich beschreibt auch der Stern einen kleinen Kreis um den gemeinsamen Schwerpunkt; Astronomen entdecken den Planeten, indem sie dieses Taumeln des Sterns messen. Bei der Berechnung der Umlaufzeit ist die Planetenmasse gegenüber der Sternmasse vernachlässigbar. " + KEP[2] + " (" + SABde + ") Beantworte die folgenden Fragen.")),
          parts: [
            P(L3("yıl", "yr", "Jahre"), "Ty", 1,
              ["Gezegenin dolanım süresi kaç yıldır?", "What is the orbital period of the planet, in years?", "Wie groß ist die Umlaufzeit des Planeten in Jahren?"],
              ["Dünya–Güneş sistemiyle oranlanırsa T² = d³ / M (T yıl, d AB, M M☉ cinsinden): T = √({dA}³ / {Ms}) = {Ty:1} yıl.", "Comparing with the Earth–Sun system: T² = d³ / M (T in years, d in AU, M in M☉): T = √({dA}³ / {Ms}) = {Ty:1} yr.", "Im Vergleich mit dem System Erde–Sonne: T² = d³ / M (T in Jahren, d in AE, M in M☉): T = √({dA}³ / {Ms}) = {Ty:1} Jahre."]),
            P("km", "rs", 0,
              ["Yıldızın merkezinin ortak kütle merkezine uzaklığı kaç km'dir?", "How far is the centre of the star from the common centre of mass, in km?", "Wie weit ist der Sternmittelpunkt vom gemeinsamen Schwerpunkt entfernt, in km?"],
              ["M·r<sub>y</sub> = m·r<sub>g</sub>, m ≪ M olduğundan r<sub>g</sub> ≈ d: r<sub>y</sub> = d·m / M = {dA} · {=mj*0.001:3} / {Ms} AB = {=dA*mj*0.001/Ms:4} AB = {rs:0} km.",
                "M·r<sub>s</sub> = m·r<sub>p</sub>; since m ≪ M, r<sub>p</sub> ≈ d: r<sub>s</sub> = d·m / M = {dA} · {=mj*0.001:3} / {Ms} AU = {=dA*mj*0.001/Ms:4} AU = {rs:0} km.",
                "M·r<sub>S</sub> = m·r<sub>P</sub>; wegen m ≪ M ist r<sub>P</sub> ≈ d: r<sub>S</sub> = d·m / M = {dA} · {=mj*0.001:3} / {Ms} AE = {=dA*mj*0.001/Ms:4} AE = {rs:0} km."]),
            P("m/s", "vs", 1,
              ["Yıldızın bu salınımdaki yörünge sürati kaç m/s'dir?", "What is the orbital speed of the star in this wobble, in m/s?", "Wie groß ist die Bahngeschwindigkeit des Sterns bei diesem Taumeln in m/s?"],
              ["Yıldız aynı T sürede yarıçapı r<sub>y</sub> olan çemberi dolanır: v = 2π·r<sub>y</sub> / T = 2 · 3 · {=rs*1000:0} m / ({Ty:1} · 3·10⁷ s) = {vs:1} m/s.",
                "The star goes round its circle of radius r<sub>s</sub> in the same time T: v = 2π·r<sub>s</sub> / T = 2 · 3 · {=rs*1000:0} m / ({Ty:1} · 3·10⁷ s) = {vs:1} m/s.",
                "Der Stern durchläuft seinen Kreis mit dem Radius r<sub>S</sub> in derselben Zeit T: v = 2π·r<sub>S</sub> / T = 2 · 3 · {=rs*1000:0} m / ({Ty:1} · 3·10⁷ s) = {vs:1} m/s."]),
          ],
        },
        { // k5 tayfsal çift yıldız (ters problem): ölçülen hızlar ve dolanım süresi → kütle oranı, uzaklık, kütle
          vars: { k: { values: [1, 2, 3, 4] }, Ty: "pick(k, 8, 4, 1, 2)", dA: "pick(k, 8, 4, 1, 4)", j: { values: [1, 2, 3] },
            vt: "30 * dA / Ty", v1: "vt * pick(j, 1 / 3, 2 / 5, 1 / 5)", v2: "vt - v1", q: "v2 / v1", Mt: "dA ^ 3 / Ty ^ 2", m1: "Mt * v2 / vt" },
          figure: tayfFig,
          text: X((w) => w("Bir çift yıldız sistemindeki iki yıldız, ortak kütle merkezleri (KM) çevresinde dairesel yörüngelerde {Ty} yılda bir dolanıyor. Yörünge düzlemi görüş doğrultumuzu içerdiğinden, tayf çizgilerindeki kaymalardan yıldızların yörünge süratleri ölçülebiliyor: 1. yıldız için v<sub>1</sub> = {v1} km/s, 2. yıldız için v<sub>2</sub> = {v2} km/s. " + KEP[0] + " (" + SAB + ") Aşağıdaki soruları cevaplayınız.",
            "The two stars of a binary system move on circular orbits around their common centre of mass (CM), completing one revolution every {Ty} years. Because the orbital plane contains our line of sight, the orbital speeds can be measured from the shifts of the spectral lines: v<sub>1</sub> = {v1} km/s for star 1 and v<sub>2</sub> = {v2} km/s for star 2. " + KEP[1] + " (" + SABen + ") Answer the questions below.",
            "Die beiden Sterne eines Doppelsternsystems umlaufen ihren gemeinsamen Schwerpunkt (SP) auf Kreisbahnen, ein Umlauf dauert {Ty} Jahre. Da die Bahnebene unsere Sichtlinie enthält, lassen sich die Bahngeschwindigkeiten aus der Verschiebung der Spektrallinien messen: v<sub>1</sub> = {v1} km/s für Stern 1 und v<sub>2</sub> = {v2} km/s für Stern 2. " + KEP[2] + " (" + SABde + ") Beantworte die folgenden Fragen.")),
          parts: [
            P("", "q", 2,
              ["Kütleler oranı m<sub>1</sub> / m<sub>2</sub> kaçtır?", "What is the mass ratio m<sub>1</sub> / m<sub>2</sub>?", "Wie groß ist das Massenverhältnis m<sub>1</sub> / m<sub>2</sub>?"],
              ["Aynı T sürede dolandıklarından v ∝ r; KM için m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub> → m<sub>1</sub> / m<sub>2</sub> = r<sub>2</sub> / r<sub>1</sub> = v<sub>2</sub> / v<sub>1</sub> = {v2} / {v1} = {q:2}.",
                "Both have the same period, so v ∝ r; for the CM m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub> → m<sub>1</sub> / m<sub>2</sub> = r<sub>2</sub> / r<sub>1</sub> = v<sub>2</sub> / v<sub>1</sub> = {v2} / {v1} = {q:2}.",
                "Beide haben dieselbe Umlaufzeit, also v ∝ r; für den SP gilt m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub> → m<sub>1</sub> / m<sub>2</sub> = r<sub>2</sub> / r<sub>1</sub> = v<sub>2</sub> / v<sub>1</sub> = {v2} / {v1} = {q:2}."]),
            P(L3("AB", "AU", "AE"), "dA", 1,
              ["İki yıldız arasındaki uzaklık d kaç AB'dir?", "What is the distance d between the two stars, in AU?", "Wie groß ist der Abstand d der beiden Sterne in AE?"],
              ["r = v·T / (2π): d = r<sub>1</sub> + r<sub>2</sub> = (v<sub>1</sub> + v<sub>2</sub>)·T / (2π) = {vt} km/s · {Ty} · 3·10⁷ s / 6 = {=vt*Ty*5e6:0} km = {dA:1} AB.",
                "r = v·T / (2π): d = r<sub>1</sub> + r<sub>2</sub> = (v<sub>1</sub> + v<sub>2</sub>)·T / (2π) = {vt} km/s · {Ty} · 3·10⁷ s / 6 = {=vt*Ty*5e6:0} km = {dA:1} AU.",
                "r = v·T / (2π): d = r<sub>1</sub> + r<sub>2</sub> = (v<sub>1</sub> + v<sub>2</sub>)·T / (2π) = {vt} km/s · {Ty} · 3·10⁷ s / 6 = {=vt*Ty*5e6:0} km = {dA:1} AE."]),
            P("M☉", "m1", 2,
              ["1. yıldızın kütlesi kaç M☉'dir?", "What is the mass of star 1, in M☉?", "Wie groß ist die Masse von Stern 1 in M☉?"],
              ["Dünya–Güneş ile oranlanırsa m<sub>1</sub> + m<sub>2</sub> = d³ / T² = {dA}³ / {Ty}² = {Mt:2} M☉. m<sub>1</sub> = (m<sub>1</sub> + m<sub>2</sub>) · v<sub>2</sub> / (v<sub>1</sub> + v<sub>2</sub>) = {Mt:2} · {v2} / {vt} = {m1:2} M☉.",
                "Comparing with Earth–Sun: m<sub>1</sub> + m<sub>2</sub> = d³ / T² = {dA}³ / {Ty}² = {Mt:2} M☉. m<sub>1</sub> = (m<sub>1</sub> + m<sub>2</sub>) · v<sub>2</sub> / (v<sub>1</sub> + v<sub>2</sub>) = {Mt:2} · {v2} / {vt} = {m1:2} M☉.",
                "Im Vergleich mit Erde–Sonne: m<sub>1</sub> + m<sub>2</sub> = d³ / T² = {dA}³ / {Ty}² = {Mt:2} M☉. m<sub>1</sub> = (m<sub>1</sub> + m<sub>2</sub>) · v<sub>2</sub> / (v<sub>1</sub> + v<sub>2</sub>) = {Mt:2} · {v2} / {vt} = {m1:2} M☉."]),
          ],
        },
      ],
    });
  }

  // ---------- Aile kc-uydu-gezegen-kutle · açık uçlu: uydunun yörünge yarıçapı ve periyodundan merkezdeki cismin kütlesi, sonra g, özkütle ya da kuvvet ----------
  {
    const { X, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, text, solution) => ({ unit, answer, decimals, text: L3(...text), solution: L3(...solution) });
    const GC = "G = 6,67·10⁻¹¹ N·m²/kg², π = 3", GCen = "G = 6.67·10⁻¹¹ N·m²/kg², π = 3";
    // Ortak yörünge şekli: merkez (98, 118), dış yörünge ≤ 84 px; sağ üstte bilgi satırları (yörüngeden uzak).
    //   o: {R (merkez cisim px), ad (cisim adı), yildiz, halka, yor: [{ro, aci (°), ad, yapay}], h: {px, et} (yüzeyden yükseklik ölçüsü), bilgi: [satırlar], olceksiz}
    const yorFig = (f, o) => {
      const s = f.svg(320, 214), cx = 98, cy = 118;
      for (const y of o.yor) {
        const a = (y.aci * Math.PI) / 180, x = cx + y.ro * Math.cos(a), yy = cy - y.ro * Math.sin(a);
        s.add(f.yorunge(cx, cy, y.ro), f.line(cx, cy, x, yy, "thin"), y.yapay ? f.uydu(x, yy, "") : f.circle(x, yy, 4.5), f.text(x + (y.dx || 0), yy + (y.dy || -15), y.ad, { halo: true }));
      }
      if (o.halka) s.add(f.path(`M ${cx - o.R * 1.9} ${cy} A ${o.R * 1.9} ${o.R * 0.5} 0 1 0 ${cx + o.R * 1.9} ${cy} A ${o.R * 1.9} ${o.R * 0.5} 0 1 0 ${cx - o.R * 1.9} ${cy}`, "ln"));
      s.add(f.gezegen(cx, cy, o.R, "", { yildiz: o.yildiz }));
      if (o.ad) s.add(f.text(cx, o.R >= 28 ? cy : cy + o.R + (o.yildiz ? 20 : 14), o.ad, { halo: true, cls: "b" }));
      if (o.h) s.add(f.yuzeyYukseklik(cx, cy, o.R, o.h.px, 200, o.h.et).svg);
      o.bilgi.forEach((b, i) => s.add(f.text(314, 16 + i * 18, b, { a: "end", halo: true })));
      if (o.olceksiz) s.add(f.text(314, 204, f.t({ tr: "ölçekli değil", en: "not to scale", de: "nicht maßstäblich" }), { a: "end", cls: "mut", halo: true }));
      return s;
    };
    const HR = { tr: " sa", en: " h", de: " h" }, GUN = { tr: " gün", en: " days", de: " Tage" };
    const JUP = ["{if:k==1|Io|{if:k==2|Europa|Ganimed}}", "{if:k==1|Io|{if:k==2|Europa|Ganymede}}", "{if:k==1|Io|{if:k==2|Europa|Ganymed}}"];
    const K1 = [
      P("km/s", "vm", 1,
        ["Uydunun yörünge sürati kaç km/s'dir?", "What is the orbital speed of the moon, in km/s?", "Wie groß ist die Bahngeschwindigkeit des Mondes in km/s?"],
        ["v = 2π·r / T = 2 · 3 · {rk} km / ({Th} · 3600 s) = {vm:2} km/s.", "v = 2π·r / T = 2 · 3 · {rk} km / ({Th} · 3600 s) = {vm:2} km/s.", "v = 2π·r / T = 2 · 3 · {rk} km / ({Th} · 3600 s) = {vm:2} km/s."]),
      P("× 10²⁷ kg", "M27", 2,
        ["Jüpiter'in kütlesi kaç × 10²⁷ kg'dır?", "What is Jupiter's mass, in units of 10²⁷ kg?", "Wie groß ist die Masse des Jupiters in Einheiten von 10²⁷ kg?"],
        ["Kütle çekim kuvveti merkezcil kuvveti sağlar: G·M·m / r² = m·4π²·r / T² → M = 4π²·r³ / (G·T²) = 36 · ({rk}·10³)³ / (6,67·10⁻¹¹ · {=Th*3600:0}²) = {M27:2} × 10²⁷ kg.",
          "Gravity provides the centripetal force: G·M·m / r² = m·4π²·r / T² → M = 4π²·r³ / (G·T²) = 36 · ({rk}·10³)³ / (6.67·10⁻¹¹ · {=Th*3600:0}²) = {M27:2} × 10²⁷ kg.",
          "Die Gravitation liefert die Zentripetalkraft: G·M·m / r² = m·4π²·r / T² → M = 4π²·r³ / (G·T²) = 36 · ({rk}·10³)³ / (6,67·10⁻¹¹ · {=Th*3600:0}²) = {M27:2} × 10²⁷ kg."]),
      P("m/s²", "gJ", 1,
        ["Jüpiter'in bulut tepelerinde (yarıçapı R olan yüzeyde) çekim ivmesi kaç m/s²'dir?", "What is the gravitational acceleration at Jupiter's cloud tops (on the surface of radius R), in m/s²?", "Wie groß ist die Fallbeschleunigung an Jupiters Wolkenobergrenze (auf der Oberfläche mit dem Radius R) in m/s²?"],
        ["g = G·M / R² = 6,67·10⁻¹¹ · {M27:2}·10²⁷ / (7,15·10⁷)² = {gJ:1} m/s².", "g = G·M / R² = 6.67·10⁻¹¹ · {M27:2}·10²⁷ / (7.15·10⁷)² = {gJ:1} m/s².", "g = G·M / R² = 6,67·10⁻¹¹ · {M27:2}·10²⁷ / (7,15·10⁷)² = {gJ:1} m/s²."]),
    ];
    QB.add({
      id: "fiz12-kc-uydu-gezegen-kutle-acik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kc-uydu-gezegen-kutle",
      type: "yazili", celdiriciIsaret: true,
      parts: K1.map((p, i) => ({ kind: "number", points: [3, 3, 3][i], ...p })),
      scenarios: [
        { // k1 Jüpiter ve Galileo uyduları: kütle, bulut tepesindeki g
          vars: { k: { values: [1, 2, 3] }, rk: "pick(k, 421700, 671000, 1070400)", Th: "pick(k, 42.5, 85.2, 171.7)",
            vm: "6 * rk / (Th * 3600)", M27: "36 * (rk * 1000) ^ 3 / (6.67e-11 * (Th * 3600) ^ 2) / 1e27", gJ: "6.67e-11 * M27 * 1e27 / (7.15e7) ^ 2" },
          figure: (v, f) => yorFig(f, { R: (84 * 71500) / v.rk, ad: f.t({ tr: "Jüpiter", en: "Jupiter", de: "Jupiter" }), yor: [{ ro: 84, aci: 125, ad: [0, "Io", "Europa", f.t({ tr: "Ganimed", en: "Ganymede", de: "Ganymed" })][v.k] }],
            bilgi: ["r = " + f.$("rk") + " km", "T = " + f.$("Th") + f.t(HR), "R = 71500 km"] }),
          text: X((w, l) => w("Jüpiter'in uydusu " + JUP[0] + ", Jüpiter'in merkezinden r = {rk} km uzaklıktaki dairesel yörüngesinde T = {Th} saatte bir dolanıyor. Jüpiter'in bulut tepelerine kadar yarıçapı R = 71500 km'dir. Uyduya yalnız Jüpiter'in çekim kuvveti etki ediyor. (" + GC + ") Aşağıdaki soruları cevaplayınız.",
            "Jupiter's moon " + JUP[1] + " moves on a circular orbit of radius r = {rk} km about Jupiter's centre and completes one revolution in T = {Th} hours. Jupiter's radius up to its cloud tops is R = 71500 km. Only Jupiter's gravity acts on the moon. (" + GCen + ") Answer the questions below.",
            "Der Jupitermond " + JUP[2] + " umläuft den Jupitermittelpunkt auf einer Kreisbahn mit dem Radius r = {rk} km in T = {Th} Stunden. Jupiters Radius bis zur Wolkenobergrenze beträgt R = 71500 km. Auf den Mond wirkt nur die Gravitation des Jupiters. (" + GC + ") Beantworte die folgenden Fragen.")),
        },
        { // k2 Mars ve uyduları: kütle, ortalama özkütle
          vars: { k: { values: [1, 2] }, rk: "pick(k, 9380, 23460)", Th: "pick(k, 7.65, 30.3)",
            vm: "6 * rk / (Th * 3600)", M23: "36 * (rk * 1000) ^ 3 / (6.67e-11 * (Th * 3600) ^ 2) / 1e23", rho: "M23 * 1e23 / (4 * (3.39e6) ^ 3)" },
          figure: (v, f) => yorFig(f, { R: v.k === 1 ? 30 : 12, ad: "Mars", yor: [{ ro: 83, aci: 125, ad: v.k === 1 ? f.t({ tr: "Fobos", en: "Phobos", de: "Phobos" }) : "Deimos" }],
            bilgi: ["r = " + f.$("rk") + " km", "T = " + f.$("Th") + f.t(HR), "R = 3390 km"] }),
          text: X((w) => w("Mars'ın uydusu {if:k==1|Fobos|Deimos}, Mars'ın merkezinden r = {rk} km uzaklıktaki dairesel yörüngesinde T = {Th} saatte bir dolanıyor. Mars'ı yarıçapı R = 3390 km olan bir küre kabul ediniz. (" + GC + ") Aşağıdaki soruları cevaplayınız.",
            "Mars's moon {if:k==1|Phobos|Deimos} moves on a circular orbit of radius r = {rk} km about the centre of Mars and completes one revolution in T = {Th} hours. Treat Mars as a sphere of radius R = 3390 km. (" + GCen + ") Answer the questions below.",
            "Der Marsmond {if:k==1|Phobos|Deimos} umläuft den Marsmittelpunkt auf einer Kreisbahn mit dem Radius r = {rk} km in T = {Th} Stunden. Betrachte den Mars als Kugel mit dem Radius R = 3390 km. (" + GC + ") Beantworte die folgenden Fragen.")),
          parts: [
            P("km/s", "vm", 2,
              ["Uydunun yörünge sürati kaç km/s'dir?", "What is the orbital speed of the moon, in km/s?", "Wie groß ist die Bahngeschwindigkeit des Mondes in km/s?"],
              ["v = 2π·r / T = 2 · 3 · {rk} km / ({Th} · 3600 s) = {vm:2} km/s.", "v = 2π·r / T = 2 · 3 · {rk} km / ({Th} · 3600 s) = {vm:2} km/s.", "v = 2π·r / T = 2 · 3 · {rk} km / ({Th} · 3600 s) = {vm:2} km/s."]),
            P("× 10²³ kg", "M23", 2,
              ["Mars'ın kütlesi kaç × 10²³ kg'dır?", "What is the mass of Mars, in units of 10²³ kg?", "Wie groß ist die Masse des Mars in Einheiten von 10²³ kg?"],
              ["G·M·m / r² = m·v² / r → M = v²·r / G = ({vm:3}·10³)² · {rk}·10³ / 6,67·10⁻¹¹ = {M23:2} × 10²³ kg.", "G·M·m / r² = m·v² / r → M = v²·r / G = ({vm:3}·10³)² · {rk}·10³ / 6.67·10⁻¹¹ = {M23:2} × 10²³ kg.", "G·M·m / r² = m·v² / r → M = v²·r / G = ({vm:3}·10³)² · {rk}·10³ / 6,67·10⁻¹¹ = {M23:2} × 10²³ kg."]),
            P("kg/m³", "rho", 0,
              ["Mars'ın ortalama özkütlesi kaç kg/m³'tür?", "What is the mean density of Mars, in kg/m³?", "Wie groß ist die mittlere Dichte des Mars in kg/m³?"],
              ["Hacim V = (4/3)·π·R³ = 4 · (3,39·10⁶)³ = {=4*3.39^3:1}·10¹⁸ m³; d = M / V = {M23:2}·10²³ / {=4*3.39^3:1}·10¹⁸ = {rho:0} kg/m³.", "Volume V = (4/3)·π·R³ = 4 · (3.39·10⁶)³ = {=4*3.39^3:1}·10¹⁸ m³; ρ = M / V = {M23:2}·10²³ / {=4*3.39^3:1}·10¹⁸ = {rho:0} kg/m³.", "Volumen V = (4/3)·π·R³ = 4 · (3,39·10⁶)³ = {=4*3.39^3:1}·10¹⁸ m³; ρ = M / V = {M23:2}·10²³ / {=4*3.39^3:1}·10¹⁸ = {rho:0} kg/m³."]),
          ],
        },
        { // k3 Ceres çevresinde uzay aracı: yüzeyden yükseklik → yörünge yarıçapı, kütle, yüzeydeki g
          vars: { k: { values: [1, 2, 3] }, h: "pick(k, 385, 1470, 4400)", Th: "pick(k, 5.4, 18.9, 75)", rk: "470 + h",
            M20: "36 * (rk * 1000) ^ 3 / (6.67e-11 * (Th * 3600) ^ 2) / 1e20", gC: "6.67e-11 * M20 * 1e20 / (4.7e5) ^ 2" },
          figure: (v, f) => yorFig(f, { R: (84 * 470) / v.rk, ad: "Ceres", yor: [{ ro: 84, aci: 40, ad: f.t({ tr: "uzay aracı", en: "spacecraft", de: "Raumsonde" }), yapay: true, dx: -20, dy: -16 }],
            h: { px: 84 - (84 * 470) / v.rk, et: "h" }, bilgi: ["R = 470 km", "h = " + f.$("h") + " km", "T = " + f.$("Th") + f.t(HR)] }),
          text: X((w) => w("Bir uzay aracı, yarıçapı R = 470 km olan cüce gezegen Ceres'in çevresinde, yüzeyden h = {h} km yükseklikteki dairesel bir yörüngede T = {Th} saatte bir dolanıyor. Araca yalnız Ceres'in çekim kuvveti etki ediyor. (" + GC + ") Aşağıdaki soruları cevaplayınız.",
            "A spacecraft orbits the dwarf planet Ceres, radius R = 470 km, on a circular orbit at a height of h = {h} km above the surface, completing one revolution in T = {Th} hours. Only the gravity of Ceres acts on the spacecraft. (" + GCen + ") Answer the questions below.",
            "Eine Raumsonde umkreist den Zwergplaneten Ceres mit dem Radius R = 470 km auf einer Kreisbahn in der Höhe h = {h} km über der Oberfläche; ein Umlauf dauert T = {Th} Stunden. Auf die Sonde wirkt nur die Gravitation von Ceres. (" + GC + ") Beantworte die folgenden Fragen.")),
          parts: [
            P("km", "rk", 0,
              ["Aracın yörünge yarıçapı (Ceres'in merkezine uzaklığı) kaç km'dir?", "What is the radius of the spacecraft's orbit (its distance from the centre of Ceres), in km?", "Wie groß ist der Bahnradius der Sonde (ihr Abstand vom Mittelpunkt von Ceres) in km?"],
              ["Yörünge yarıçapı merkezden ölçülür: r = R + h = 470 + {h} = {rk} km.", "The orbital radius is measured from the centre: r = R + h = 470 + {h} = {rk} km.", "Der Bahnradius wird vom Mittelpunkt gemessen: r = R + h = 470 + {h} = {rk} km."]),
            P("× 10²⁰ kg", "M20", 2,
              ["Ceres'in kütlesi kaç × 10²⁰ kg'dır?", "What is the mass of Ceres, in units of 10²⁰ kg?", "Wie groß ist die Masse von Ceres in Einheiten von 10²⁰ kg?"],
              ["M = 4π²·r³ / (G·T²) = 36 · ({rk}·10³)³ / (6,67·10⁻¹¹ · {=Th*3600:0}²) = {M20:2} × 10²⁰ kg.", "M = 4π²·r³ / (G·T²) = 36 · ({rk}·10³)³ / (6.67·10⁻¹¹ · {=Th*3600:0}²) = {M20:2} × 10²⁰ kg.", "M = 4π²·r³ / (G·T²) = 36 · ({rk}·10³)³ / (6,67·10⁻¹¹ · {=Th*3600:0}²) = {M20:2} × 10²⁰ kg."]),
            P("m/s²", "gC", 2,
              ["Ceres'in yüzeyinde çekim ivmesi kaç m/s²'dir?", "What is the gravitational acceleration on the surface of Ceres, in m/s²?", "Wie groß ist die Fallbeschleunigung auf der Oberfläche von Ceres in m/s²?"],
              ["g = G·M / R² = 6,67·10⁻¹¹ · {M20:2}·10²⁰ / (4,7·10⁵)² = {gC:2} m/s².", "g = G·M / R² = 6.67·10⁻¹¹ · {M20:2}·10²⁰ / (4.7·10⁵)² = {gC:2} m/s².", "g = G·M / R² = 6,67·10⁻¹¹ · {M20:2}·10²⁰ / (4,7·10⁵)² = {gC:2} m/s²."]),
          ],
        },
        { // k4 Satürn: bir uydudan kütle, başka uydunun periyodunu ve süratini öngörme
          vars: { j: { values: [1, 2] }, k: { values: [1, 2, 3] }, r1: "pick(j, 1222000, 3561000)", T1: "pick(j, 15.95, 79.3)", r2: "pick(k, 527000, 377400, 294700)",
            M26: "36 * (r1 * 1000) ^ 3 / (6.67e-11 * (T1 * 86400) ^ 2) / 1e26", T2: "T1 * (r2 / r1) ^ 1.5", v2: "6 * r2 / (T2 * 86400)" },
          figure: (v, f) => {
            const ro2 = 30 + (30 * v.r2) / 527000, ad1 = v.j === 1 ? "Titan" : "Iapetus", ad2 = ["", "Rhea", "Dione", "Tethys"][v.k];
            return yorFig(f, { R: 7, halka: true, olceksiz: true, yor: [{ ro: 84, aci: 125, ad: ad1 }, { ro: ro2, aci: 235, ad: ad2, dx: 36, dy: -12 }],
              bilgi: ["r_1 = " + f.$("r1") + " km", "T_1 = " + f.$("T1") + f.t(GUN), "r_2 = " + f.$("r2") + " km"] });
          },
          text: X((w) => w("Satürn'ün uydusu {if:j==1|Titan|Iapetus} (1), Satürn'ün merkezinden r<sub>1</sub> = {r1} km uzaklıktaki dairesel yörüngesinde T<sub>1</sub> = {T1} günde bir dolanıyor. Satürn'ün bir başka uydusu olan {if:k==1|Rhea|{if:k==2|Dione|Tethys}} (2) ise r<sub>2</sub> = {r2} km yarıçaplı dairesel bir yörüngede dolanıyor. (" + GC + ", 1 gün = 86400 s) Aşağıdaki soruları cevaplayınız.",
            "Saturn's moon {if:j==1|Titan|Iapetus} (1) moves on a circular orbit of radius r<sub>1</sub> = {r1} km about Saturn's centre with a period of T<sub>1</sub> = {T1} days. Another moon of Saturn, {if:k==1|Rhea|{if:k==2|Dione|Tethys}} (2), moves on a circular orbit of radius r<sub>2</sub> = {r2} km. (" + GCen + ", 1 day = 86400 s) Answer the questions below.",
            "Der Saturnmond {if:j==1|Titan|Iapetus} (1) umläuft den Saturnmittelpunkt auf einer Kreisbahn mit dem Radius r<sub>1</sub> = {r1} km in T<sub>1</sub> = {T1} Tagen. Ein anderer Saturnmond, {if:k==1|Rhea|{if:k==2|Dione|Tethys}} (2), bewegt sich auf einer Kreisbahn mit dem Radius r<sub>2</sub> = {r2} km. (" + GC + ", 1 Tag = 86400 s) Beantworte die folgenden Fragen.")),
          parts: [
            P("× 10²⁶ kg", "M26", 2,
              ["Satürn'ün kütlesi kaç × 10²⁶ kg'dır?", "What is Saturn's mass, in units of 10²⁶ kg?", "Wie groß ist die Masse des Saturns in Einheiten von 10²⁶ kg?"],
              ["1. uydu için G·M / r<sub>1</sub>² = 4π²·r<sub>1</sub> / T<sub>1</sub>² → M = 36 · ({r1}·10³)³ / (6,67·10⁻¹¹ · ({T1} · 86400)²) = {M26:2} × 10²⁶ kg.",
                "For moon 1: G·M / r<sub>1</sub>² = 4π²·r<sub>1</sub> / T<sub>1</sub>² → M = 36 · ({r1}·10³)³ / (6.67·10⁻¹¹ · ({T1} · 86400)²) = {M26:2} × 10²⁶ kg.",
                "Für Mond 1: G·M / r<sub>1</sub>² = 4π²·r<sub>1</sub> / T<sub>1</sub>² → M = 36 · ({r1}·10³)³ / (6,67·10⁻¹¹ · ({T1} · 86400)²) = {M26:2} × 10²⁶ kg."]),
            P(L3("gün", "days", "Tage"), "T2", 2,
              ["2. uydunun dolanım süresi kaç gündür?", "What is the orbital period of moon 2, in days?", "Wie groß ist die Umlaufzeit von Mond 2 in Tagen?"],
              ["Aynı merkez cisim için T² / r³ sabittir (Kepler 3): T<sub>2</sub> = T<sub>1</sub> · (r<sub>2</sub> / r<sub>1</sub>)^(3/2) = {T1} · ({r2} / {r1})^1,5 = {T2:2} gün.",
                "For the same central body T² / r³ is constant (Kepler 3): T<sub>2</sub> = T<sub>1</sub> · (r<sub>2</sub> / r<sub>1</sub>)^(3/2) = {T1} · ({r2} / {r1})^1.5 = {T2:2} days.",
                "Für denselben Zentralkörper ist T² / r³ konstant (Kepler 3): T<sub>2</sub> = T<sub>1</sub> · (r<sub>2</sub> / r<sub>1</sub>)^(3/2) = {T1} · ({r2} / {r1})^1,5 = {T2:2} Tage."]),
            P("km/s", "v2", 2,
              ["2. uydunun yörünge sürati kaç km/s'dir?", "What is the orbital speed of moon 2, in km/s?", "Wie groß ist die Bahngeschwindigkeit von Mond 2 in km/s?"],
              ["v<sub>2</sub> = 2π·r<sub>2</sub> / T<sub>2</sub> = 2 · 3 · {r2} km / ({T2:3} · 86400 s) = {v2:2} km/s.", "v<sub>2</sub> = 2π·r<sub>2</sub> / T<sub>2</sub> = 2 · 3 · {r2} km / ({T2:3} · 86400 s) = {v2:2} km/s.", "v<sub>2</sub> = 2π·r<sub>2</sub> / T<sub>2</sub> = 2 · 3 · {r2} km / ({T2:3} · 86400 s) = {v2:2} km/s."]),
          ],
        },
        { // k5 Güneş: gezegen yörüngesinden Güneş'in kütlesi, Güneş'in gezegene uyguladığı çekim kuvveti
          vars: { k: { values: [1, 2, 3] }, r8: "pick(k, 1.08, 1.5, 2.28)", Td: "pick(k, 225, 365, 687)", mp: "pick(k, 4.87, 5.97, 0.642)",
            vm: "6 * r8 * 1e8 / (Td * 86400)", M30: "36 * (r8 * 1e11) ^ 3 / (6.67e-11 * (Td * 86400) ^ 2) / 1e30", F22: "mp * 1e24 * 36 * r8 * 1e11 / (Td * 86400) ^ 2 / 1e22" },
          figure: (v, f) => yorFig(f, { R: 16, yildiz: true, olceksiz: true, ad: f.t({ tr: "Güneş", en: "Sun", de: "Sonne" }), yor: [{ ro: 84, aci: 125, ad: [0, f.t({ tr: "Venüs", en: "Venus", de: "Venus" }), f.t({ tr: "Dünya", en: "Earth", de: "Erde" }), "Mars"][v.k] }],
            bilgi: ["r = " + f.$("r8") + "·10⁸ km", "T = " + f.$("Td") + f.t(GUN), "m = " + f.$("mp") + "·10²⁴ kg"] }),
          text: X((w) => w("{if:k==1|Venüs|{if:k==2|Dünya|Mars}} gezegeni, Güneş'in çevresinde yarıçapı r = {r8}·10⁸ km olan yaklaşık dairesel bir yörüngede T = {Td} günde bir dolanır; gezegenin kütlesi m = {mp}·10²⁴ kg'dır. Gezegene yalnız Güneş'in çekim kuvveti etki ediyor. (" + GC + ", 1 gün = 86400 s) Aşağıdaki soruları cevaplayınız.",
            "The planet {if:k==1|Venus|{if:k==2|Earth|Mars}} moves round the Sun on a nearly circular orbit of radius r = {r8}·10⁸ km with a period of T = {Td} days; the planet's mass is m = {mp}·10²⁴ kg. Only the Sun's gravity acts on the planet. (" + GCen + ", 1 day = 86400 s) Answer the questions below.",
            "Der Planet {if:k==1|Venus|{if:k==2|Erde|Mars}} umläuft die Sonne auf einer nahezu kreisförmigen Bahn mit dem Radius r = {r8}·10⁸ km in T = {Td} Tagen; seine Masse beträgt m = {mp}·10²⁴ kg. Auf den Planeten wirkt nur die Gravitation der Sonne. (" + GC + ", 1 Tag = 86400 s) Beantworte die folgenden Fragen.")),
          parts: [
            P("km/s", "vm", 1,
              ["Gezegenin yörünge sürati kaç km/s'dir?", "What is the orbital speed of the planet, in km/s?", "Wie groß ist die Bahngeschwindigkeit des Planeten in km/s?"],
              ["v = 2π·r / T = 2 · 3 · {r8}·10⁸ km / ({Td} · 86400 s) = {vm:1} km/s.", "v = 2π·r / T = 2 · 3 · {r8}·10⁸ km / ({Td} · 86400 s) = {vm:1} km/s.", "v = 2π·r / T = 2 · 3 · {r8}·10⁸ km / ({Td} · 86400 s) = {vm:1} km/s."]),
            P("× 10³⁰ kg", "M30", 2,
              ["Güneş'in kütlesi kaç × 10³⁰ kg'dır?", "What is the Sun's mass, in units of 10³⁰ kg?", "Wie groß ist die Masse der Sonne in Einheiten von 10³⁰ kg?"],
              ["G·M·m / r² = m·4π²·r / T² → M = 36 · ({r8}·10¹¹)³ / (6,67·10⁻¹¹ · ({Td} · 86400)²) = {M30:2} × 10³⁰ kg.", "G·M·m / r² = m·4π²·r / T² → M = 36 · ({r8}·10¹¹)³ / (6.67·10⁻¹¹ · ({Td} · 86400)²) = {M30:2} × 10³⁰ kg.", "G·M·m / r² = m·4π²·r / T² → M = 36 · ({r8}·10¹¹)³ / (6,67·10⁻¹¹ · ({Td} · 86400)²) = {M30:2} × 10³⁰ kg."]),
            P("× 10²² N", "F22", 2,
              ["Güneş'in gezegene uyguladığı çekim kuvveti kaç × 10²² N'dir?", "What is the gravitational force of the Sun on the planet, in units of 10²² N?", "Wie groß ist die Gravitationskraft der Sonne auf den Planeten in Einheiten von 10²² N?"],
              ["Çekim kuvveti merkezcil kuvvete eşittir: F = m·4π²·r / T² = {mp}·10²⁴ · 36 · {r8}·10¹¹ / ({Td} · 86400)² = {F22:2} × 10²² N (ya da F = G·M·m / r²).",
                "The gravitational force equals the centripetal force: F = m·4π²·r / T² = {mp}·10²⁴ · 36 · {r8}·10¹¹ / ({Td} · 86400)² = {F22:2} × 10²² N (or F = G·M·m / r²).",
                "Die Gravitationskraft ist gleich der Zentripetalkraft: F = m·4π²·r / T² = {mp}·10²⁴ · 36 · {r8}·10¹¹ / ({Td} · 86400)² = {F22:2} × 10²² N (oder F = G·M·m / r²)."]),
          ],
        },
      ],
    });
  }
})();
