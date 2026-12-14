// FİZİK · cembersel (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile cembersel-ucak-donus · açık uçlu: yatay düzlemde yatarak dönen uçan cisimler (yatış açısı, sürat, yarıçap, kaldırma) ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, text, solution) => ({ unit, answer, decimals, text: L3(...text), solution: L3(...solution) });
    const GORUNUS = { arka: { tr: "arkadan görünüş", en: "rear view", de: "Ansicht von hinten" }, ust: { tr: "üstten görünüş", en: "top view", de: "Ansicht von oben" } };
    // Arkadan görünüş: dönüş merkezi O solda; cisim sola yatmış, kaldırma/itme kuvveti gövde düzlemine dik.
    //   o: {tur: "ucak" | "cift" (çift kanatlı) | "dron", aci (çizim açısı °), kuvvet ("L" | "F"), rEt, bilgi: [satırlar], direk (true: O'da direk)}
    const arkaFig = (f, o) => {
      const s = f.svg(320, 196), cx = 212, cy = 108, fi = (o.aci * Math.PI) / 180, sn = Math.sin(fi), cs = Math.cos(fi);
      // gövde yatay çizilir, sonra (cx, cy) çevresinde döndürülür (sol uç aşağı): (x, y) → yatış açısı kadar
      const q = (x, y) => { const dx = x - cx, dy = y - cy; return [cx + dx * cs + dy * sn, cy - dx * sn + dy * cs]; };
      const L = (x1, y1, x2, y2, c) => f.line(...q(x1, y1), ...q(x2, y2), c);
      let g;
      if (o.tur === "dron") {
        g = f.poly([q(cx - 12, cy - 4), q(cx + 12, cy - 4), q(cx + 12, cy + 5), q(cx - 12, cy + 5)]) + L(cx - 12, cy, cx - 36, cy) + L(cx + 12, cy, cx + 36, cy) +
          L(cx - 36, cy, cx - 36, cy - 7) + L(cx + 36, cy, cx + 36, cy - 7) + L(cx - 50, cy - 8, cx - 22, cy - 8, "ln thick") + L(cx + 22, cy - 8, cx + 50, cy - 8, "ln thick");
      } else {
        g = L(cx - 52, cy, cx + 52, cy, "ln thick") + L(cx - 16, cy - 5, cx + 16, cy - 5) +
          (o.tur === "cift" ? L(cx - 46, cy - 18, cx + 46, cy - 18, "ln thick") + L(cx - 30, cy, cx - 30, cy - 18, "thin") + L(cx + 30, cy, cx + 30, cy - 18, "thin") : "") +
          f.circle(cx, cy, 8) + f.poly([q(cx - 3, cy - 7), q(cx + 3, cy - 7), q(cx + 1, cy - 22), q(cx - 1, cy - 22)]);
      }
      s.add(g);
      const p = (d) => [cx - d * sn, cy - d * cs];
      const [ax, ay] = p(28), [bx, by] = p(92), [lx, ly] = p(103), [a1x, a1y] = p(50), [tx, ty] = [cx - 62 * Math.sin(fi / 2), cy - 62 * Math.cos(fi / 2)];
      s.add(f.dashed(cx, cy - 28, cx, cy - 94), f.arrow(ax, ay, bx, by, "ln", 9), f.text(lx, ly, o.kuvvet, { cls: "b", halo: true }),
        f.path(`M ${cx} ${cy - 50} A 50 50 0 0 0 ${a1x.toFixed(1)} ${a1y.toFixed(1)}`, "thin"), f.text(tx, ty, "θ", { halo: true }),
        f.arrow(cx, cy + 10, cx, cy + 52, "ln", 8), f.text(cx + 8, cy + 44, "mg", { a: "start", halo: true }));
      if (o.direk) s.add(f.rect(36, 40, 8, 142, "obj"), f.text(52, 34, f.t({ tr: "direk", en: "pole", de: "Mast" }), { a: "start", cls: "mut", halo: true }));
      if (!o.direk) s.add(f.dot(40, cy, 3), f.text(40, cy - 14, "O", { cls: "b", halo: true }), f.dashed(40, cy + 6, 40, 166));
      s.add( f.dashed(cx, cy + 56, cx, 166),
        f.dimH(40, cx, 172, o.rEt, true, true), f.text(8, 14, f.t(GORUNUS.arka), { a: "start", cls: "mut", halo: true }));
      o.bilgi.forEach((b, i) => s.add(f.text(314, 16 + i * 18, b, { a: "end", halo: true })));
      return s;
    };
    // Üstten görünüş: yatay çember yol, merkez O, cisim çemberin tepesinde sola gidiyor (sola dönüş).
    //   o: {tur: "ucak" | "kus", rEt, bilgi: [satırlar], termal (true: merkezde yükselen sıcak hava okları)}
    const ustFig = (f, o) => {
      const s = f.svg(320, 196), cx = 130, cy = 108, R = 72, x = cx, y = cy - R;
      s.add(f.yorunge(cx, cy, R), f.dot(cx, cy, 3), f.text(cx - 12, cy + 4, "O", { cls: "b", halo: true }), f.line(cx, cy, x, y + 14, "thin"),
        f.text(cx + 8, cy - R / 2 + 6, o.rEt, { a: "start", halo: true }));
      if (o.tur === "kus") s.add(f.line(x - 12, y, x + 12, y), f.circle(x - 14, y, 2.5), f.polyline([[x + 7, y - 17], [x - 2, y], [x + 7, y + 17]], "ln thick"), f.line(x + 12, y, x + 17, y - 3, "thin"), f.line(x + 12, y, x + 17, y + 3, "thin"));
      else s.add(f.line(x - 17, y, x + 17, y, "ln thick"), f.line(x - 3, y - 18, x - 3, y + 18, "ln thick"), f.line(x + 14, y - 7, x + 14, y + 7), f.circle(x - 17, y, 2));
      s.add(f.arrow(x - 24, y, x - 66, y, "acc", 8), f.text(x - 46, y - 12, "v", { cls: "b", halo: true }));
      if (o.termal) s.add(f.arrow(cx - 22, cy + 46, cx - 22, cy + 22, "thin", 6), f.arrow(cx + 22, cy + 46, cx + 22, cy + 22, "thin", 6),
        f.text(cx, cy + 58, f.t({ tr: "sıcak hava", en: "warm air", de: "Warmluft" }), { cls: "mut", halo: true }));
      s.add(f.text(8, 14, f.t(GORUNUS.ust), { a: "start", cls: "mut", halo: true }));
      o.bilgi.forEach((b, i) => s.add(f.text(314, 70 + i * 20, b, { a: "end", halo: true })));
      return s;
    };
    const SC37 = "(g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8, π = 3)", SC37en = "(g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8, π = 3)";
    const K1 = [
      P("m", "r", 1,
        ["Uçağın dönüş yarıçapı (çembersel yolunun yarıçapı) kaç m'dir?", "What is the radius of the plane's turn (of its circular path), in m?", "Wie groß ist der Kurvenradius des Flugzeugs (der Radius seiner Kreisbahn) in m?"],
        ["Kaldırma kuvvetinin düşey bileşeni ağırlığı dengeler: L·cos θ = m·g. Yatay bileşeni merkezcil kuvveti sağlar: L·sin θ = m·v²/r. Taraf tarafa bölünürse tan θ = v²/(r·g) → r = v²/(g·tan θ) = {v}² / (10 · 0,75) = {r:1} m.",
          "The vertical component of the lift balances the weight: L·cos θ = m·g. The horizontal component provides the centripetal force: L·sin θ = m·v²/r. Dividing gives tan θ = v²/(r·g) → r = v²/(g·tan θ) = {v}² / (10 · 0.75) = {r:1} m.",
          "Die senkrechte Komponente des Auftriebs gleicht das Gewicht aus: L·cos θ = m·g. Die waagerechte Komponente liefert die Zentripetalkraft: L·sin θ = m·v²/r. Division ergibt tan θ = v²/(r·g) → r = v²/(g·tan θ) = {v}² / (10 · 0,75) = {r:1} m."]),
      P("N", "L", 0,
        ["Kanatlara etki eden kaldırma kuvvetinin büyüklüğü kaç N'dir?", "What is the magnitude of the lift force on the wings, in N?", "Wie groß ist der Betrag der Auftriebskraft an den Tragflächen in N?"],
        ["Düşey denge: L·cos θ = m·g → L = m·g / cos θ = {m} · 10 / 0,8 = {L:0} N (ağırlıktan büyüktür, çünkü yatay bileşen de gerekir).",
          "Vertical balance: L·cos θ = m·g → L = m·g / cos θ = {m} · 10 / 0.8 = {L:0} N (larger than the weight, because a horizontal component is also needed).",
          "Senkrechtes Gleichgewicht: L·cos θ = m·g → L = m·g / cos θ = {m} · 10 / 0,8 = {L:0} N (größer als das Gewicht, weil auch eine waagerechte Komponente nötig ist)."]),
      P("s", "Tt", 1,
        ["Uçak bu dönüşü sürdürürse bir tam turu kaç saniyede tamamlar?", "If the plane keeps up this turn, how many seconds does one full circle take?", "Wie viele Sekunden braucht das Flugzeug für einen vollen Kreis, wenn es diese Kurve beibehält?"],
        ["Bir turda alınan yol çevreye eşittir: T = 2πr / v = 2 · 3 · {r:1} / {v} = {Tt:1} s.",
          "The distance covered in one circle equals the circumference: T = 2πr / v = 2 · 3 · {r:1} / {v} = {Tt:1} s.",
          "Der Weg in einer Runde ist der Kreisumfang: T = 2πr / v = 2 · 3 · {r:1} / {v} = {Tt:1} s."]),
    ];
    QB.add({
      id: "fiz12-cembersel-ucak-donus-acik", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-ucak-donus",
      type: "yazili", celdiriciIsaret: true,
      parts: K1.map((p, i) => ({ kind: "number", points: [3, 3, 3][i], ...p })),
      scenarios: [
        { // k1 eğitim uçağı dik dönüşte: yatış açısı verili → yarıçap, kaldırma kuvveti, tur süresi
          vars: { m: { values: [900, 1000, 1100, 1200] }, v: { values: [45, 48, 54, 60] }, r: "v * v / 7.5", L: "m * 12.5", Tt: "6 * r / v" },
          figure: (v, f) => arkaFig(f, { tur: "ucak", aci: 37, kuvvet: "L", rEt: "r = ?", bilgi: ["m = " + f.$("m") + " kg", "v = " + f.$("v") + " m/s", "θ = 37°"] }),
          text: X((w) => w("Kütlesi {m} kg olan bir eğitim uçağı, pilot eğitimindeki “dik dönüş” manevrasında yatay düzlemde sabit {v} m/s süratle dönüyor. Kanatlar yatayla θ = 37° açı yapacak biçimde yatırılmıştır ve uçağın yüksekliği değişmiyor. Kaldırma kuvveti kanat düzlemine diktir; motorun itişi hava direncini dengeler. " + SC37 + " Aşağıdaki soruları cevaplayınız.",
            "A training aircraft of mass {m} kg flies a “steep turn” manoeuvre of pilot training in a horizontal plane at a constant speed of {v} m/s. The wings are banked at θ = 37° to the horizontal and the plane's altitude does not change. The lift is perpendicular to the wing plane; the engine thrust balances the air resistance. " + SC37en + " Answer the questions below.",
            "Ein Schulflugzeug der Masse {m} kg fliegt bei der Pilotenausbildung eine „Steilkurve“ in einer waagerechten Ebene mit der konstanten Geschwindigkeit {v} m/s. Die Tragflächen sind um θ = 37° gegen die Waagerechte geneigt, und die Flughöhe ändert sich nicht. Der Auftrieb steht senkrecht auf der Tragflächenebene; der Schub des Motors gleicht den Luftwiderstand aus. " + SC37 + " Beantworte die folgenden Fragen.")),
        },
        { // k2 çift kanatlı akrobasi uçağı: yarıçap ve sürat verili → merkezcil ivme, yatış açısı, pilota koltuk kuvveti
          vars: { v: { values: [60, 72, 90] }, k: { values: [1, 2, 3] }, tn: "pick(k, 0.75, 4 / 3, 2.4)", r: "v * v / (10 * tn)", mp: { values: [60, 70, 80] },
            a: "v * v / r", N: "mp * sqrt(100 + a * a)" },
          where: "abs(r - round(r)) < 0.000001",
          figure: (v, f) => arkaFig(f, { tur: "cift", aci: (Math.atan(v.tn) * 180) / Math.PI, kuvvet: "L", rEt: "r = " + f.$("r") + " m", bilgi: ["v = " + f.$("v") + " m/s", "m_p = " + f.$("mp") + " kg"] }),
          text: X((w) => w("Çift kanatlı bir akrobasi uçağı, gösteri sırasında yatay düzlemde yarıçapı {r} m olan çembersel bir yolda sabit {v} m/s süratle ve yüksekliğini değiştirmeden dönüyor. Kanatlar yatayla θ açısı yapacak biçimde yatırılmıştır; kaldırma kuvveti kanat düzlemine diktir. Kokpitteki pilotun kütlesi m<sub>p</sub> = {mp} kg ve pilot koltuğa göre hareketsizdir. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "During an air show a biplane aerobatic aircraft turns in a horizontal plane on a circular path of radius {r} m at a constant speed of {v} m/s without changing its altitude. The wings are banked at an angle θ to the horizontal; the lift is perpendicular to the wing plane. The pilot in the cockpit has a mass of m<sub>p</sub> = {mp} kg and is at rest relative to the seat. (g = 10 m/s²) Answer the questions below.",
            "Ein Doppeldecker-Kunstflugzeug fliegt bei einer Flugschau in einer waagerechten Ebene auf einer Kreisbahn mit dem Radius {r} m mit der konstanten Geschwindigkeit {v} m/s, ohne seine Höhe zu ändern. Die Tragflächen sind um den Winkel θ gegen die Waagerechte geneigt; der Auftrieb steht senkrecht auf der Tragflächenebene. Der Pilot im Cockpit hat die Masse m<sub>p</sub> = {mp} kg und ruht relativ zum Sitz. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "a", 1,
              ["Uçağın merkezcil ivmesi kaç m/s²'dir?", "What is the centripetal acceleration of the plane, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung des Flugzeugs in m/s²?"],
              ["a<sub>m</sub> = v² / r = {v}² / {r} = {a:2} m/s².", "a<sub>c</sub> = v² / r = {v}² / {r} = {a:2} m/s².", "a<sub>Z</sub> = v² / r = {v}² / {r} = {a:2} m/s²."]),
            P("", "tn", 2,
              ["Kanatların yatırılma açısı θ için tan θ kaçtır?", "What is tan θ for the bank angle θ of the wings?", "Wie groß ist tan θ für den Neigungswinkel θ der Tragflächen?"],
              ["L·sin θ = m·a<sub>m</sub> ve L·cos θ = m·g taraf tarafa bölünür: tan θ = a<sub>m</sub> / g = {a:2} / 10 = {tn:2}.",
                "Divide L·sin θ = m·a<sub>c</sub> by L·cos θ = m·g: tan θ = a<sub>c</sub> / g = {a:2} / 10 = {tn:2}.",
                "L·sin θ = m·a<sub>Z</sub> wird durch L·cos θ = m·g geteilt: tan θ = a<sub>Z</sub> / g = {a:2} / 10 = {tn:2}."]),
            P("N", "N", 0,
              ["Koltuğun pilota uyguladığı toplam kuvvetin büyüklüğü kaç N'dir?", "What is the magnitude of the total force exerted by the seat on the pilot, in N?", "Wie groß ist der Betrag der gesamten Kraft, die der Sitz auf den Piloten ausübt, in N?"],
              ["Pilot uçakla aynı ivmeyle döner. Koltuk kuvvetinin düşey bileşeni m<sub>p</sub>·g = {=mp*10:0} N, yatay bileşeni m<sub>p</sub>·a<sub>m</sub> = {=mp*a:1} N olmalıdır: F = m<sub>p</sub>·√(g² + a<sub>m</sub>²) = {mp} · √(10² + {a:2}²) = {N:0} N (ağırlığının {=N/(mp*10):2} katı).",
                "The pilot moves with the plane's acceleration. The vertical component of the seat force must be m<sub>p</sub>·g = {=mp*10:0} N and the horizontal component m<sub>p</sub>·a<sub>c</sub> = {=mp*a:1} N: F = m<sub>p</sub>·√(g² + a<sub>c</sub>²) = {mp} · √(10² + {a:2}²) = {N:0} N ({=N/(mp*10):2} times the pilot's weight).",
                "Der Pilot hat dieselbe Beschleunigung wie das Flugzeug. Die senkrechte Komponente der Sitzkraft muss m<sub>p</sub>·g = {=mp*10:0} N, die waagerechte m<sub>p</sub>·a<sub>Z</sub> = {=mp*a:1} N betragen: F = m<sub>p</sub>·√(g² + a<sub>Z</sub>²) = {mp} · √(10² + {a:2}²) = {N:0} N ({=N/(mp*10):2}-faches Gewicht)."]),
          ],
        },
        { // k3 termalde süzülen leylek: yarıçap ve tur süresi verili → sürat, merkezcil ivme, taşıma kuvveti
          vars: { m: { values: [3, 3.5, 4] }, r: { values: [24, 30, 36] }, Tc: { values: [15, 18, 20] }, v: "6 * r / Tc", a: "v * v / r", L: "m * sqrt(100 + a * a)" },
          where: "v >= 7 and v <= 13",
          figure: (v, f) => ustFig(f, { tur: "kus", termal: true, rEt: "r = " + f.$("r") + " m", bilgi: ["m = " + f.$("m") + " kg", f.t({ tr: "1 tur: ", en: "1 circle: ", de: "1 Runde: " }) + f.$("Tc") + " s"] }),
          text: X((w) => w("Kütlesi {m} kg olan bir leylek, kanatlarını çırpmadan sıcak hava akımının (termalin) içinde süzülüyor. Leylek yüksekliğini koruyarak yatay düzlemde yarıçapı {r} m olan bir çember boyunca sabit süratle dönüyor ve her tam turu {Tc} s sürüyor. Havanın leyleğe uyguladığı toplam kuvvet (taşıma kuvveti) hem ağırlığı dengeliyor hem de merkezcil kuvveti sağlıyor. (g = 10 m/s², π = 3) Aşağıdaki soruları cevaplayınız.",
            "A stork of mass {m} kg glides without flapping its wings inside a rising column of warm air (a thermal). Keeping its altitude, the stork circles at constant speed in a horizontal plane along a circle of radius {r} m, and each full circle takes {Tc} s. The total force of the air on the stork (the lift) both balances its weight and provides the centripetal force. (g = 10 m/s², π = 3) Answer the questions below.",
            "Ein Storch der Masse {m} kg gleitet ohne Flügelschlag in einer aufsteigenden Warmluftsäule (Thermik). Er hält seine Höhe und kreist mit konstanter Geschwindigkeit in einer waagerechten Ebene auf einem Kreis mit dem Radius {r} m; jede volle Runde dauert {Tc} s. Die gesamte Kraft der Luft auf den Storch (Auftrieb) gleicht das Gewicht aus und liefert zugleich die Zentripetalkraft. (g = 10 m/s², π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v", 1,
              ["Leyleğin sürati kaç m/s'dir?", "What is the speed of the stork, in m/s?", "Wie groß ist die Geschwindigkeit des Storchs in m/s?"],
              ["Bir turda çevre kadar yol alınır: v = 2πr / T = 2 · 3 · {r} / {Tc} = {v:2} m/s.", "One circle covers the circumference: v = 2πr / T = 2 · 3 · {r} / {Tc} = {v:2} m/s.", "In einer Runde wird der Umfang zurückgelegt: v = 2πr / T = 2 · 3 · {r} / {Tc} = {v:2} m/s."]),
            P("m/s²", "a", 2,
              ["Leyleğin merkezcil ivmesi kaç m/s²'dir?", "What is the centripetal acceleration of the stork, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung des Storchs in m/s²?"],
              ["a<sub>m</sub> = v² / r = {v:2}² / {r} = {a:2} m/s².", "a<sub>c</sub> = v² / r = {v:2}² / {r} = {a:2} m/s².", "a<sub>Z</sub> = v² / r = {v:2}² / {r} = {a:2} m/s²."]),
            P("N", "L", 1,
              ["Havanın leyleğe uyguladığı taşıma kuvvetinin büyüklüğü kaç N'dir?", "What is the magnitude of the lift force of the air on the stork, in N?", "Wie groß ist der Betrag der Auftriebskraft der Luft auf den Storch in N?"],
              ["Düşey bileşen m·g = {=m*10:1} N, yatay bileşen m·a<sub>m</sub> = {=m*a:2} N: L = √((m·g)² + (m·a<sub>m</sub>)²) = {L:1} N.",
                "Vertical component m·g = {=m*10:1} N, horizontal component m·a<sub>c</sub> = {=m*a:2} N: L = √((m·g)² + (m·a<sub>c</sub>)²) = {L:1} N.",
                "Senkrechte Komponente m·g = {=m*10:1} N, waagerechte Komponente m·a<sub>Z</sub> = {=m*a:2} N: L = √((m·g)² + (m·a<sub>Z</sub>)²) = {L:1} N."]),
          ],
        },
        { // k4 yarış dronu direk çevresinde: eğim açısı ve yarıçap verili → sürat, itme kuvveti, tur süresi
          vars: { k: { values: [1, 2] }, ang: "pick(k, 37, 53)", tn: "pick(k, 0.75, 4 / 3)", cs: "pick(k, 0.8, 0.6)", m: { values: [0.5, 0.6, 0.8] }, r: { values: [12, 15, 20, 27] },
            v: "sqrt(10 * tn * r)", F: "m * 10 / cs", Tl: "6 * r / v" },
          figure: (v, f) => arkaFig(f, { tur: "dron", aci: v.ang, kuvvet: "F", direk: true, rEt: "r = " + f.$("r") + " m", bilgi: ["m = " + f.$("m") + " kg", "θ = " + f.$("ang") + "°"] }),
          text: X((w) => w("Kütlesi {m} kg olan bir yarış dronu, düşey bir direğin çevresinde, direkten {r} m uzaklıktaki yatay bir çember üzerinde sabit süratle ve sabit yükseklikte uçuyor. Pervanelerin oluşturduğu itme kuvveti dronun gövde düzlemine diktir ve gövde yatayla θ = {ang}° açı yapacak biçimde eğiktir. Hava direnci önemsizdir. (g = 10 m/s², {if:k==1|sin 37° = 0,6, cos 37° = 0,8|sin 53° = 0,8, cos 53° = 0,6}, π = 3) Aşağıdaki soruları cevaplayınız.",
            "A racing drone of mass {m} kg flies around a vertical pole at constant speed and constant height on a horizontal circle {r} m from the pole. The thrust of the propellers is perpendicular to the drone's body plane, and the body is tilted at θ = {ang}° to the horizontal. Air resistance is negligible. (g = 10 m/s², {if:k==1|sin 37° = 0.6, cos 37° = 0.8|sin 53° = 0.8, cos 53° = 0.6}, π = 3) Answer the questions below.",
            "Eine Renndrohne der Masse {m} kg fliegt mit konstanter Geschwindigkeit und in konstanter Höhe auf einem waagerechten Kreis im Abstand {r} m um einen senkrechten Mast. Der Schub der Propeller steht senkrecht auf der Rumpfebene der Drohne, und der Rumpf ist um θ = {ang}° gegen die Waagerechte geneigt. Der Luftwiderstand ist vernachlässigbar. (g = 10 m/s², {if:k==1|sin 37° = 0,6, cos 37° = 0,8|sin 53° = 0,8, cos 53° = 0,6}, π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v", 1,
              ["Dronun sürati kaç m/s'dir?", "What is the speed of the drone, in m/s?", "Wie groß ist die Geschwindigkeit der Drohne in m/s?"],
              ["F·cos θ = m·g ve F·sin θ = m·v²/r bölünürse tan θ = v²/(r·g) → v = √(r·g·tan θ) = √({r} · 10 · {tn:2}) = {v:2} m/s.",
                "Dividing F·sin θ = m·v²/r by F·cos θ = m·g gives tan θ = v²/(r·g) → v = √(r·g·tan θ) = √({r} · 10 · {tn:2}) = {v:2} m/s.",
                "Division von F·sin θ = m·v²/r durch F·cos θ = m·g ergibt tan θ = v²/(r·g) → v = √(r·g·tan θ) = √({r} · 10 · {tn:2}) = {v:2} m/s."]),
            P("N", "F", 2,
              ["Pervanelerin itme kuvvetinin büyüklüğü kaç N'dir?", "What is the magnitude of the propellers' thrust, in N?", "Wie groß ist der Betrag des Propellerschubs in N?"],
              ["Düşey denge: F·cos θ = m·g → F = {m} · 10 / {cs} = {F:2} N.", "Vertical balance: F·cos θ = m·g → F = {m} · 10 / {cs} = {F:2} N.", "Senkrechtes Gleichgewicht: F·cos θ = m·g → F = {m} · 10 / {cs} = {F:2} N."]),
            P("s", "Tl", 1,
              ["Dron direğin çevresindeki bir turu kaç saniyede tamamlar?", "How many seconds does the drone need for one lap around the pole?", "Wie viele Sekunden braucht die Drohne für eine Runde um den Mast?"],
              ["T = 2πr / v = 2 · 3 · {r} / {v:2} = {Tl:2} s.", "T = 2πr / v = 2 · 3 · {r} / {v:2} = {Tl:2} s.", "T = 2πr / v = 2 · 3 · {r} / {v:2} = {Tl:2} s."]),
          ],
        },
        { // k5 yolcu uçağı bekleme dönüşü: tur süresi ve sürat verili → yarıçap, merkezcil ivme, yatış açısının tanjantı
          vars: { v: { values: [90, 105, 120] }, Tt: { values: [120, 180, 240] }, r: "v * Tt / 6", a: "v * v / r", tn: "a / 10" },
          figure: (v, f) => ustFig(f, { tur: "ucak", rEt: "r = ?", bilgi: ["v = " + f.$("v") + " m/s", "360°: " + f.$("Tt") + " s"] }),
          text: X((w) => w("Bir yolcu uçağı, havaalanı üzerinde iniş sırası beklerken yatay düzlemde sabit {v} m/s süratle bir “bekleme dönüşü” yapıyor ve 360° tam dönüşü {Tt} s sürede tamamlıyor. Dönüş boyunca uçağın yüksekliği değişmiyor; kaldırma kuvveti kanat düzlemine diktir. (g = 10 m/s², π = 3) Aşağıdaki soruları cevaplayınız.",
            "While waiting for its turn to land, an airliner flies a “holding turn” over the airport in a horizontal plane at a constant speed of {v} m/s and completes a full 360° turn in {Tt} s. The altitude does not change during the turn; the lift is perpendicular to the wing plane. (g = 10 m/s², π = 3) Answer the questions below.",
            "Während es auf die Landefreigabe wartet, fliegt ein Verkehrsflugzeug über dem Flughafen eine „Warteschleife“ in einer waagerechten Ebene mit der konstanten Geschwindigkeit {v} m/s und vollendet eine volle 360°-Kurve in {Tt} s. Die Flughöhe ändert sich dabei nicht; der Auftrieb steht senkrecht auf der Tragflächenebene. (g = 10 m/s², π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("m", "r", 0,
              ["Uçağın izlediği çembersel yolun yarıçapı kaç m'dir?", "What is the radius of the plane's circular path, in m?", "Wie groß ist der Radius der Kreisbahn des Flugzeugs in m?"],
              ["Bir tam turda çevre kadar yol alınır: 2πr = v·T → r = v·T / (2π) = {v} · {Tt} / 6 = {r:0} m.", "One full turn covers the circumference: 2πr = v·T → r = v·T / (2π) = {v} · {Tt} / 6 = {r:0} m.", "Eine volle Kurve legt den Umfang zurück: 2πr = v·T → r = v·T / (2π) = {v} · {Tt} / 6 = {r:0} m."]),
            P("m/s²", "a", 2,
              ["Uçağın merkezcil ivmesi kaç m/s²'dir?", "What is the centripetal acceleration of the plane, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung des Flugzeugs in m/s²?"],
              ["a<sub>m</sub> = v² / r = {v}² / {r:0} = {a:2} m/s².", "a<sub>c</sub> = v² / r = {v}² / {r:0} = {a:2} m/s².", "a<sub>Z</sub> = v² / r = {v}² / {r:0} = {a:2} m/s²."]),
            P("", "tn", 3,
              ["Kanatların yatayla yaptığı yatış açısı θ için tan θ kaçtır?", "What is tan θ for the bank angle θ of the wings to the horizontal?", "Wie groß ist tan θ für den Querneigungswinkel θ der Tragflächen gegen die Waagerechte?"],
              ["L·sin θ = m·a<sub>m</sub>, L·cos θ = m·g → tan θ = a<sub>m</sub> / g = {a:2} / 10 = {tn:3}.", "L·sin θ = m·a<sub>c</sub>, L·cos θ = m·g → tan θ = a<sub>c</sub> / g = {a:2} / 10 = {tn:3}.", "L·sin θ = m·a<sub>Z</sub>, L·cos θ = m·g → tan θ = a<sub>Z</sub> / g = {a:2} / 10 = {tn:3}."]),
          ],
        },
      ],
    });
  }

  // ---------- Aile cembersel-bisiklet-tekerlek · açık uçlu: dönen tekerlek/disk kinematiği (devir → ω, çizgisel hız, merkezcil ivme, yol) ----------
  {
    const { X, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, text, solution) => ({ unit, answer, decimals, text: L3(...text), solution: L3(...solution) });
    const RPM = { tr: "devir/dk", en: "rpm", de: "U/min" };
    // bisiklet (yandan): arka tekerlekte sibop, hız oku, ön tekerleğin çap ölçüsü
    const bisikletFig = (v, f) => {
      const s = f.svg(320, 200), yz = 160, R = 40, xa = 80, xo = 235, yc = yz - R;
      s.add(f.ground(8, 312, yz), f.circle(xa, yc, R), f.circle(xo, yc, R), f.dot(xa, yc, 2.5), f.dot(xo, yc, 2.5),
        f.polyline([[xa, yc], [150, yc + 4], [138, 74], [xa, yc]]), f.line(142, 80, 214, 76), f.line(214, 76, 150, yc + 4), f.line(214, 76, xo, yc),
        f.line(128, 70, 148, 70, "ln thick"), f.polyline([[214, 76], [208, 60], [224, 58]]), f.circle(150, yc + 4, 6, "thin"),
        f.dot(xa, yc - R + 3, 3.5), f.text(xa, yc - R - 12, f.t({ tr: "sibop", en: "valve", de: "Ventil" }), { halo: true }),
        f.arrow(250, 30, 306, 30, "acc", 8), f.text(278, 16, "v = " + f.$("v") + " m/s", { halo: true }),
        f.dimH(xo - R, xo + R, 176, "D = " + f.$("D") + " m", true, true));
      return s;
    };
    // taşlama diski (önden): çap px ∝ D, gövde arkada, kenarda P noktası
    const diskFig = (v, f) => {
      const s = f.svg(320, 214), cx = 100, cy = 100, R = v.D * 0.33;
      s.add(f.rect(cx, cy - 13, 196, 26, "obj", 9), f.rect(236, cy - 40, 14, 27, "obj", 3), f.circle(cx, cy, R), f.circle(cx, cy, 13, "thin"), f.circle(cx, cy, 5),
        f.path(`M ${cx + (R + 9) * Math.cos(-1.2)} ${cy + (R + 9) * Math.sin(-1.2)} A ${R + 9} ${R + 9} 0 0 1 ${cx + (R + 9) * Math.cos(-0.45)} ${cy + (R + 9) * Math.sin(-0.45)}`, "thin"),
        f.arrow(cx + (R + 9) * Math.cos(-0.55), cy + (R + 9) * Math.sin(-0.55), cx + (R + 9) * Math.cos(-0.4), cy + (R + 9) * Math.sin(-0.4), "ln", 7),
        f.dot(cx - R * 0.707, cy + R * 0.707, 3), f.text(cx - R * 0.707 - 10, cy + R * 0.707 + 4, "P", { cls: "b", a: "end", halo: true }),
        f.dimH(cx - R, cx + R, cy + R + 14, "D = " + f.$("D") + " mm", true, true),
        f.text(312, 24, "n = " + f.$("n") + " " + f.t(RPM), { a: "end", halo: true }));
      return s;
    };
    // otomobil + büyütülmüş lastik
    const lastikFig = (v, f) => {
      const s = f.svg(320, 206), yz = 168, R = v.r * 150, cx = 228, cy = yz - R;
      s.add(f.ground(8, 312, yz), f.car(22, yz, 80), f.arrow(30, 116, 94, 116, "acc", 8), f.text(62, 102, "v = " + f.$("kmh") + " km/h", { halo: true }),
        f.circle(cx, cy, R), f.circle(cx, cy, R * 0.62, "thin"), f.dot(cx, cy, 3), f.line(cx, cy, cx + R * 0.77, cy - R * 0.64, "thin"),
        f.text(cx + R * 0.77 + 6, cy - R * 0.64 - 8, "r = " + f.$("r") + " m", { a: "start", halo: true }),
        f.text(cx, cy - R - 14, f.t({ tr: "lastik (büyütülmüş)", en: "tyre (enlarged)", de: "Reifen (vergrößert)" }), { cls: "mut", halo: true }),
        f.dimH(22, 312, 184, "d = " + f.$("dk") + " km", true, true));
      return s;
    };
    // zincir aktarması: aynakol (r1), pinyon (r2), arka tekerlek (R); 1 px = 4,5 mm
    const zincirFig = (v, f) => {
      const s = f.svg(320, 214), k = 2.2, cy = 118, x1 = 86, x2 = 232, r1 = v.r1 * k, r2 = v.r2 * k, RW = v.R * k, yz = cy + RW;
      s.add(f.ground(150, 314, yz), f.circle(x2, cy, RW), f.circle(x2, cy, RW - 5, "thin"),
        f.line(x1, cy - r1, x2, cy - r2), f.line(x1, cy + r1, x2, cy + r2), f.circle(x1, cy, r1), f.circle(x2, cy, r2), f.dot(x1, cy, 2.5), f.dot(x2, cy, 2),
        f.line(x1, cy, x1 - 22, cy + 30, "ln thick"), f.rect(x1 - 31, cy + 28, 18, 5, "obj", 1),
        f.text(x1, cy - r1 - 14, "r_1 = " + f.$("r1") + " cm", { halo: true }),
        f.line(x2, cy, x2 - r2 * 0.7, cy - r2 * 0.7, "thin"), f.text(x2, cy + r2 + 16, "r_2 = " + f.$("r2") + " cm", { halo: true }),
        f.line(x2 + r2, cy, x2 + RW, cy, "thin"), f.text(x2 + RW / 2 - 3, cy - 12, "R = " + f.$("R") + " cm", { halo: true }),
        f.text(x1 - 8, cy + 52, f.t({ tr: "pedal: ", en: "pedal: ", de: "Pedal: " }) + f.$("np") + " " + f.t(RPM), { halo: true }));
      return s;
    };
    // kuyu çıkrığı (uçtan görünüş): tambur, kol, ip, kova
    const cikrikFig = (v, f) => {
      const s = f.svg(320, 214), cx = 120, cy = 52, rd = v.r * 200, Lk = v.Lk * 100, yb = 92, xr = cx + rd;
      const ka = (-150 * Math.PI) / 180, kx = cx + Lk * Math.cos(ka), ky = cy + Lk * Math.sin(ka);
      s.add(f.line(8, yb, 78, yb), f.line(182, yb, 312, yb), f.line(78, yb, 78, 206), f.line(182, yb, 182, 206), f.rect(79, 196, 102, 10, "liq"),
        f.line(cx, cy, cx - 30, yb), f.line(cx, cy, cx + 30, yb), f.circle(cx, cy, rd), f.dot(cx, cy, 2.5),
        f.line(cx, cy, kx, ky, "ln thick"), f.circle(kx, ky, 4), f.text(kx - 4, ky - 14, "L = " + f.$("Lk") + " m", { a: "start", halo: true }),
        f.line(cx, cy, cx - rd * 0.6, cy + rd * 0.8, "thin"), f.text(cx - 32, cy + 22, "r = " + f.$("r") + " m", { a: "end", halo: true }),
        f.line(xr, cy, xr, 156), f.nesne("bucket", xr - 13, 156, 26, 28), f.arrow(xr + 24, 186, xr + 24, 156, "acc", 7), f.text(xr + 30, 172, "v", { cls: "b", a: "start", halo: true }),
        f.dimV(212, yb, 156, "h = " + f.$("h") + " m", false, true), f.dashed(xr + 14, 156, 216, 156),
        f.text(312, 196, "v = " + f.$("v") + " m/s", { a: "end", halo: true }));
      return s;
    };
    const K1 = [
      P("rad/s", "w", 1,
        ["Tekerleğin açısal hızı kaç rad/s'dir?", "What is the angular velocity of the wheel, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit des Rades in rad/s?"],
        ["Kaymadan yuvarlanmada tekerleğin dış çemberindeki noktaların eksene göre çizgisel hızı bisikletin süratine eşittir. R = D/2 = {=D/2:2} m; v = ω·R → ω = v / R = {v} / {=D/2:2} = {w:2} rad/s.",
          "When rolling without slipping, the points on the rim move relative to the axle with the bicycle's speed. R = D/2 = {=D/2:2} m; v = ω·R → ω = v / R = {v} / {=D/2:2} = {w:2} rad/s.",
          "Beim Rollen ohne Schlupf bewegen sich die Punkte am Radumfang relativ zur Achse mit der Geschwindigkeit des Fahrrads. R = D/2 = {=D/2:2} m; v = ω·R → ω = v / R = {v} / {=D/2:2} = {w:2} rad/s."]),
      P(RPM, "nr", 1,
        ["Tekerlek dakikada kaç devir yapar?", "How many revolutions per minute does the wheel make?", "Wie viele Umdrehungen pro Minute macht das Rad?"],
        ["f = ω / (2π) = {w:2} / 6 = {=w/6:3} devir/s; dakikada: n = 60·f = {nr:1} devir/dk.", "f = ω / (2π) = {w:2} / 6 = {=w/6:3} rev/s; per minute: n = 60·f = {nr:1} rpm.", "f = ω / (2π) = {w:2} / 6 = {=w/6:3} U/s; pro Minute: n = 60·f = {nr:1} U/min."]),
      P("m/s²", "a", 1,
        ["Sibobun tekerlek eksenine göre merkezcil ivmesi kaç m/s²'dir?", "What is the centripetal acceleration of the valve relative to the wheel axle, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung des Ventils relativ zur Radachse in m/s²?"],
        ["a<sub>m</sub> = ω²·R = {w:2}² · {=D/2:2} = {a:1} m/s² (ya da v²/R).", "a<sub>c</sub> = ω²·R = {w:2}² · {=D/2:2} = {a:1} m/s² (or v²/R).", "a<sub>Z</sub> = ω²·R = {w:2}² · {=D/2:2} = {a:1} m/s² (oder v²/R)."]),
    ];
    QB.add({
      id: "fiz12-cembersel-bisiklet-tekerlek-acik", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-bisiklet-tekerlek",
      type: "yazili", celdiriciIsaret: true,
      parts: K1.map((p, i) => ({ kind: "number", points: [3, 3, 3][i], ...p })),
      scenarios: [
        { // k1 kaymadan yuvarlanan bisiklet tekerleği: sürat → ω, devir/dk, sibobun merkezcil ivmesi
          vars: { D: { values: [0.6, 0.66, 0.7] }, v: { values: [5, 6, 7, 8] }, w: "v / (D / 2)", nr: "w * 60 / 6", a: "v * v / (D / 2)" },
          figure: bisikletFig,
          text: X((w) => w("Tekerleklerinin dış çapı D = {D} m olan bir bisiklet, düz bir yolda tekerlekleri kaymadan {v} m/s sabit süratle ilerliyor. Arka tekerleğin jantındaki şişirme sibobu tekerlekle birlikte dönüyor ve tekerleğin dış çemberi üzerinde kabul ediliyor. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "A bicycle whose wheels have an outer diameter of D = {D} m rides on a level road at a constant speed of {v} m/s without the wheels slipping. The tyre valve on the rim of the rear wheel turns with the wheel and is taken to lie on the wheel's outer circle. (π = 3) Answer the questions below.",
            "Ein Fahrrad, dessen Räder den Außendurchmesser D = {D} m haben, fährt auf einer ebenen Straße mit der konstanten Geschwindigkeit {v} m/s, ohne dass die Räder rutschen. Das Ventil an der Felge des Hinterrads dreht sich mit dem Rad und wird als Punkt auf dem äußeren Radkreis angenommen. (π = 3) Beantworte die folgenden Fragen.")),
        },
        { // k2 taşlama makinesinin kesme diski: devir/dk → ω, kenar sürati, kenardaki tanenin merkezcil ivmesi
          vars: { k: { values: [1, 2, 3, 4] }, D: "pick(k, 115, 125, 180, 230)", n: { values: [6000, 8000, 10000, 11000, 12000] },
            w: "2 * 3 * n / 60", vk: "w * D / 2000", a: "w * w * D / 2000" },
          where: "vk >= 50 and vk <= 80",
          figure: diskFig,
          text: X((w) => w("Bir avuç taşlama makinesinin kesme diski, çapı D = {D} mm olan ince bir disktir; motor diski dakikada n = {n} devirle sabit hızla döndürüyor. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "The cutting disc of an angle grinder is a thin disc of diameter D = {D} mm; the motor turns it at a constant n = {n} revolutions per minute. (π = 3) Answer the questions below.",
            "Die Trennscheibe eines Winkelschleifers ist eine dünne Scheibe mit dem Durchmesser D = {D} mm; der Motor dreht sie gleichmäßig mit n = {n} Umdrehungen pro Minute. (π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("rad/s", "w", 0,
              ["Diskin açısal hızı kaç rad/s'dir?", "What is the angular velocity of the disc, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit der Scheibe in rad/s?"],
              ["f = n / 60 = {=n/60:2} devir/s; ω = 2π·f = 2 · 3 · {=n/60:2} = {w:0} rad/s.", "f = n / 60 = {=n/60:2} rev/s; ω = 2π·f = 2 · 3 · {=n/60:2} = {w:0} rad/s.", "f = n / 60 = {=n/60:2} U/s; ω = 2π·f = 2 · 3 · {=n/60:2} = {w:0} rad/s."]),
            P("m/s", "vk", 2,
              ["Diskin dış kenarındaki bir noktanın (P) çizgisel sürati kaç m/s'dir?", "What is the linear speed of a point (P) on the outer edge of the disc, in m/s?", "Wie groß ist die Bahngeschwindigkeit eines Punktes (P) am äußeren Rand der Scheibe in m/s?"],
              ["Yarıçap R = D/2 = {=D/2:1} mm = {=D/2000:4} m; v = ω·R = {w:0} · {=D/2000:4} = {vk:2} m/s.", "Radius R = D/2 = {=D/2:1} mm = {=D/2000:4} m; v = ω·R = {w:0} · {=D/2000:4} = {vk:2} m/s.", "Radius R = D/2 = {=D/2:1} mm = {=D/2000:4} m; v = ω·R = {w:0} · {=D/2000:4} = {vk:2} m/s."]),
            P("m/s²", "a", 0,
              ["P noktasındaki bir aşındırıcı tanenin merkezcil ivmesi kaç m/s²'dir?", "What is the centripetal acceleration of an abrasive grain at point P, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung eines Schleifkorns im Punkt P in m/s²?"],
              ["a<sub>m</sub> = ω²·R = {w:0}² · {=D/2000:4} = {a:0} m/s² (yer çekimi ivmesinin yaklaşık {=a/10:0} katı).", "a<sub>c</sub> = ω²·R = {w:0}² · {=D/2000:4} = {a:0} m/s² (about {=a/10:0} times the gravitational acceleration).", "a<sub>Z</sub> = ω²·R = {w:0}² · {=D/2000:4} = {a:0} m/s² (etwa das {=a/10:0}-fache der Fallbeschleunigung)."]),
          ],
        },
        { // k3 otoyolda otomobil lastiği: km/h → ω, bir turun süresi, belli yolda tur sayısı
          vars: { kmh: { values: [72, 90, 108] }, r: { values: [0.3, 0.32, 0.4] }, dk: { values: [1.8, 3.6, 5.4] },
            vm: "kmh / 3.6", w: "vm / r", Tp: "1000 * 6 * r / vm", Nt: "dk * 1000 / (6 * r)" },
          figure: lastikFig,
          text: X((w) => w("Bir otomobil otoyolda tekerlekleri kaymadan {kmh} km/h sabit süratle ilerliyor; lastiklerinin dış yarıçapı r = {r} m'dir. Otomobil bu süratle d = {dk} km yol alıyor. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "A car travels on a motorway at a constant {kmh} km/h without its wheels slipping; the outer radius of its tyres is r = {r} m. At this speed the car covers a distance of d = {dk} km. (π = 3) Answer the questions below.",
            "Ein Auto fährt auf der Autobahn mit der konstanten Geschwindigkeit {kmh} km/h, ohne dass die Räder rutschen; der Außenradius der Reifen beträgt r = {r} m. Mit dieser Geschwindigkeit legt das Auto die Strecke d = {dk} km zurück. (π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("rad/s", "w", 1,
              ["Lastiğin açısal hızı kaç rad/s'dir?", "What is the angular velocity of the tyre, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit des Reifens in rad/s?"],
              ["v = {kmh} km/h = {kmh} / 3,6 = {vm:1} m/s. Kaymadan yuvarlanmada v = ω·r → ω = {vm:1} / {r} = {w:1} rad/s.", "v = {kmh} km/h = {kmh} / 3.6 = {vm:1} m/s. Rolling without slipping: v = ω·r → ω = {vm:1} / {r} = {w:1} rad/s.", "v = {kmh} km/h = {kmh} / 3,6 = {vm:1} m/s. Rollen ohne Schlupf: v = ω·r → ω = {vm:1} / {r} = {w:1} rad/s."]),
            P("ms", "Tp", 1,
              ["Lastiğin bir tam tur dönmesi kaç milisaniye (ms) sürer?", "How many milliseconds (ms) does one full turn of the tyre take?", "Wie viele Millisekunden (ms) dauert eine volle Umdrehung des Reifens?"],
              ["T = 2π / ω = 6 / {w:2} = {=Tp/1000:4} s = {Tp:1} ms.", "T = 2π / ω = 6 / {w:2} = {=Tp/1000:4} s = {Tp:1} ms.", "T = 2π / ω = 6 / {w:2} = {=Tp/1000:4} s = {Tp:1} ms."]),
            P(L3("tur", "turns", "Umdrehungen"), "Nt", 1,
              ["Otomobil d yolunu alırken bir lastik kaç tur döner?", "How many turns does one tyre make while the car covers the distance d?", "Wie viele Umdrehungen macht ein Reifen, während das Auto die Strecke d zurücklegt?"],
              ["Kaymadan yuvarlanan lastik her turda çevresi kadar (2πr = {=6*r:2} m) ilerler: N = {=dk*1000:0} / {=6*r:2} = {Nt:1} tur.", "A tyre rolling without slipping advances one circumference (2πr = {=6*r:2} m) per turn: N = {=dk*1000:0} / {=6*r:2} = {Nt:1} turns.", "Ein Reifen, der ohne Schlupf rollt, kommt pro Umdrehung um seinen Umfang (2πr = {=6*r:2} m) voran: N = {=dk*1000:0} / {=6*r:2} = {Nt:1} Umdrehungen."]),
          ],
        },
        { // k4 zincir aktarması: pedal devri → zincir hızı → arka tekerlek ω → bisiklet sürati
          vars: { np: { values: [60, 70, 80, 90] }, r1: { values: [9, 10, 12] }, r2: { values: [3, 4, 5] }, R: { values: [33, 35] },
            w1: "2 * 3 * np / 60", vz: "w1 * r1 / 100", w2: "vz / (r2 / 100)", vb: "w2 * R / 100" },
          where: "vb >= 4 and vb <= 12",
          figure: zincirFig,
          text: X((w) => w("Bir bisikletçi pedalları dakikada {np} devirle sabit hızla çeviriyor. Pedallarla birlikte dönen ön dişlinin (aynakol) yarıçapı r<sub>1</sub> = {r1} cm, zincirle buna bağlı arka dişlinin (pinyon) yarıçapı r<sub>2</sub> = {r2} cm'dir. Arka dişli, dış yarıçapı R = {R} cm olan arka tekerlekle aynı mile bağlıdır. Zincir dişlilerde, tekerlek de yolda kaymıyor. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "A cyclist turns the pedals at a constant {np} revolutions per minute. The front sprocket (chainring), which turns with the pedals, has a radius of r<sub>1</sub> = {r1} cm; the rear sprocket connected to it by the chain has a radius of r<sub>2</sub> = {r2} cm. The rear sprocket is fixed to the same axle as the rear wheel, whose outer radius is R = {R} cm. The chain does not slip on the sprockets and the wheel does not slip on the road. (π = 3) Answer the questions below.",
            "Ein Radfahrer tritt die Pedale gleichmäßig mit {np} Umdrehungen pro Minute. Das vordere Kettenblatt, das sich mit den Pedalen dreht, hat den Radius r<sub>1</sub> = {r1} cm, das über die Kette verbundene hintere Ritzel den Radius r<sub>2</sub> = {r2} cm. Das Ritzel sitzt auf derselben Achse wie das Hinterrad mit dem Außenradius R = {R} cm. Die Kette rutscht nicht auf den Zahnrädern, das Rad nicht auf der Straße. (π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "vz", 2,
              ["Zincirin sürati kaç m/s'dir?", "What is the speed of the chain, in m/s?", "Wie groß ist die Geschwindigkeit der Kette in m/s?"],
              ["Aynakolun açısal hızı ω<sub>1</sub> = 2π·n / 60 = 2 · 3 · {np} / 60 = {w1:1} rad/s. Zincir, aynakolun çevresindeki noktaların hızıyla gider: v<sub>z</sub> = ω<sub>1</sub>·r<sub>1</sub> = {w1:1} · {=r1/100:2} = {vz:2} m/s.",
                "Angular velocity of the chainring: ω<sub>1</sub> = 2π·n / 60 = 2 · 3 · {np} / 60 = {w1:1} rad/s. The chain moves with the rim speed of the chainring: v<sub>c</sub> = ω<sub>1</sub>·r<sub>1</sub> = {w1:1} · {=r1/100:2} = {vz:2} m/s.",
                "Winkelgeschwindigkeit des Kettenblatts: ω<sub>1</sub> = 2π·n / 60 = 2 · 3 · {np} / 60 = {w1:1} rad/s. Die Kette bewegt sich mit der Umfangsgeschwindigkeit des Kettenblatts: v<sub>K</sub> = ω<sub>1</sub>·r<sub>1</sub> = {w1:1} · {=r1/100:2} = {vz:2} m/s."]),
            P("rad/s", "w2", 1,
              ["Arka tekerleğin açısal hızı kaç rad/s'dir?", "What is the angular velocity of the rear wheel, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit des Hinterrads in rad/s?"],
              ["Pinyonun çevresi de zincir hızıyla döner: ω<sub>2</sub> = v<sub>z</sub> / r<sub>2</sub> = {vz:2} / {=r2/100:2} = {w2:1} rad/s; tekerlek aynı milde olduğundan açısal hızı da budur.",
                "The rim of the rear sprocket also moves with the chain speed: ω<sub>2</sub> = v<sub>c</sub> / r<sub>2</sub> = {vz:2} / {=r2/100:2} = {w2:1} rad/s; the wheel is on the same axle, so this is its angular velocity too.",
                "Auch der Umfang des Ritzels bewegt sich mit der Kettengeschwindigkeit: ω<sub>2</sub> = v<sub>K</sub> / r<sub>2</sub> = {vz:2} / {=r2/100:2} = {w2:1} rad/s; das Rad sitzt auf derselben Achse und hat dieselbe Winkelgeschwindigkeit."]),
            P("m/s", "vb", 2,
              ["Bisikletin sürati kaç m/s'dir?", "What is the speed of the bicycle, in m/s?", "Wie groß ist die Geschwindigkeit des Fahrrads in m/s?"],
              ["Kaymadan yuvarlanma: v = ω<sub>2</sub>·R = {w2:1} · {=R/100:2} = {vb:2} m/s (= {=vb*3.6:1} km/h).", "Rolling without slipping: v = ω<sub>2</sub>·R = {w2:1} · {=R/100:2} = {vb:2} m/s (= {=vb*3.6:1} km/h).", "Rollen ohne Schlupf: v = ω<sub>2</sub>·R = {w2:1} · {=R/100:2} = {vb:2} m/s (= {=vb*3.6:1} km/h)."]),
          ],
        },
        { // k5 kuyu çıkrığı: ipin sürati → tamburun ω, tur sayısı, kol ucundaki tutamağın sürati
          vars: { r: { values: [0.08, 0.1, 0.12] }, v: { values: [0.3, 0.4, 0.48, 0.6] }, h: { values: [9, 12, 18] }, Lk: { values: [0.3, 0.36, 0.4] },
            w: "v / r", Nt: "h / (6 * r)", vk: "w * Lk" },
          where: "w >= 3 and w <= 6",
          figure: cikrikFig,
          text: X((w) => w("Bir köy kuyusunun çıkrığında, yarıçapı r = {r} m olan silindirik bir tambura ip sarılıyor ve ipin ucundaki su kovası h = {h} m derinlikten sabit {v} m/s süratle yukarı çekiliyor. Tambur, tamburla aynı mile bağlı L = {Lk} m uzunluğundaki kolun ucundaki tutamaktan çevriliyor. İpin kalınlığı önemsizdir ve ip tambur üzerinde kaymıyor. (π = 3) Aşağıdaki soruları cevaplayınız.",
            "At the windlass of a village well, a rope is wound onto a cylindrical drum of radius r = {r} m, and the water bucket at the end of the rope is pulled up from a depth of h = {h} m at a constant {v} m/s. The drum is turned by the handle at the end of a crank of length L = {Lk} m fixed to the same axle. The thickness of the rope is negligible and the rope does not slip on the drum. (π = 3) Answer the questions below.",
            "An der Haspel eines Dorfbrunnens wird ein Seil auf eine zylindrische Trommel mit dem Radius r = {r} m gewickelt; der Wassereimer am Seilende wird aus der Tiefe h = {h} m mit der konstanten Geschwindigkeit {v} m/s hochgezogen. Die Trommel wird über den Griff am Ende einer Kurbel der Länge L = {Lk} m gedreht, die auf derselben Achse sitzt. Die Seildicke ist vernachlässigbar, und das Seil rutscht nicht auf der Trommel. (π = 3) Beantworte die folgenden Fragen.")),
          parts: [
            P("rad/s", "w", 2,
              ["Tamburun açısal hızı kaç rad/s'dir?", "What is the angular velocity of the drum, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit der Trommel in rad/s?"],
              ["İp, tamburun çevresindeki noktaların hızıyla sarılır: v = ω·r → ω = {v} / {r} = {w:2} rad/s.", "The rope is wound on with the rim speed of the drum: v = ω·r → ω = {v} / {r} = {w:2} rad/s.", "Das Seil wird mit der Umfangsgeschwindigkeit der Trommel aufgewickelt: v = ω·r → ω = {v} / {r} = {w:2} rad/s."]),
            P(L3("tur", "turns", "Umdrehungen"), "Nt", 2,
              ["Kova yüzeye çıkana kadar tambur kaç tur döner?", "How many turns does the drum make until the bucket reaches the surface?", "Wie viele Umdrehungen macht die Trommel, bis der Eimer oben ankommt?"],
              ["Her turda ipin 2πr = {=6*r:2} m kadarı sarılır: N = h / (2πr) = {h} / {=6*r:2} = {Nt:2} tur.", "Each turn winds up 2πr = {=6*r:2} m of rope: N = h / (2πr) = {h} / {=6*r:2} = {Nt:2} turns.", "Bei jeder Umdrehung werden 2πr = {=6*r:2} m Seil aufgewickelt: N = h / (2πr) = {h} / {=6*r:2} = {Nt:2} Umdrehungen."]),
            P("m/s", "vk", 2,
              ["Kolun ucundaki tutamağın çizgisel sürati kaç m/s'dir?", "What is the linear speed of the handle at the end of the crank, in m/s?", "Wie groß ist die Bahngeschwindigkeit des Griffs am Kurbelende in m/s?"],
              ["Kol tamburla aynı milde olduğundan açısal hızı aynıdır: v<sub>k</sub> = ω·L = {w:2} · {Lk} = {vk:2} m/s.", "The crank is on the same axle as the drum, so it has the same angular velocity: v<sub>h</sub> = ω·L = {w:2} · {Lk} = {vk:2} m/s.", "Die Kurbel sitzt auf derselben Achse und hat dieselbe Winkelgeschwindigkeit: v<sub>G</sub> = ω·L = {w:2} · {Lk} = {vk:2} m/s."]),
          ],
        },
      ],
    });
  }
})();
