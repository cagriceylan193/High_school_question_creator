// FİZİK · momentum (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-momentum-top-yer-sekme-acik: yere bırakılan top — çarpma/sekme sürati (enerjiden), itme, ortalama kuvvet ----------
  { // aile momentum-top-yer-sekme (v = √(2gh), Δp = m·(v₁ + v₂), F = Δp / Δt; g = 10 m/s²; yukarı yön +)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const Mo46_K = 44, Mo46_yz = 196; // 1 m = 44 px; zemin y
    const Mo46_g = ["(g = 10 m/s² alınız; hava direncini ihmal ediniz.)", "(Take g = 10 m/s² and neglect air resistance.)", "(g = 10 m/s² verwenden, Luftwiderstand vernachlässigen.)"];
    // Mo46_top: top çizimi (tur: "basket" | "tenis" | "kil" | "voley" | "kaucuk"); hayal: true → kesikli (sonraki konum)
    const Mo46_top = (f, x, y, r, tur, hayal) => {
      if (hayal) return f.circle(x, y, r, "ghost") + f.circle(x, y, r, "dash");
      let g = f.circle(x, y, r, tur === "kil" ? "liq2" : "obj");
      if (tur === "basket") g += f.line(x - r, y, x + r, y, "thin") + f.line(x, y - r, x, y + r, "thin") + f.path(`M ${x - r * 0.7} ${y - r * 0.7} Q ${x} ${y} ${x - r * 0.7} ${y + r * 0.7}`, "thin") + f.path(`M ${x + r * 0.7} ${y - r * 0.7} Q ${x} ${y} ${x + r * 0.7} ${y + r * 0.7}`, "thin");
      if (tur === "tenis") g += f.path(`M ${x - r} ${y - 2} Q ${x} ${y - r * 0.9} ${x + r} ${y - 2}`, "thin") + f.path(`M ${x - r} ${y + 2} Q ${x} ${y + r * 0.9} ${x + r} ${y + 2}`, "thin");
      if (tur === "voley") g += f.path(`M ${x - r} ${y} Q ${x} ${y - r * 0.4} ${x + r} ${y}`, "thin") + f.path(`M ${x} ${y - r} Q ${x - r * 0.4} ${y} ${x} ${y + r}`, "thin") + f.path(`M ${x + r * 0.2} ${y + r * 0.05} Q ${x + r * 0.5} ${y + r * 0.7} ${x + r * 0.9} ${y + r * 0.45}`, "thin");
      if (tur === "kaucuk") g += f.circle(x, y, r * 0.45, "thin");
      return g;
    };
    // Mo46_sekme: bırakılan top (x1), zemine çarpma, sekip çıkan top (x2, kesikli); ölçekli h₁ ve h₂ (h2 = null → sekmez)
    const Mo46_sekme = (f, o) => {
      const r = o.r, y1 = Mo46_yz - Mo46_K * o.h1 - r, xc = (o.x1 + o.x2) / 2;
      let g = Mo46_top(f, o.x1, y1, r, o.tur) + f.arrow(o.x1 + 2, y1 + r + 4, xc - 3, Mo46_yz - 6, "ln", 7) +
        f.dashed(o.x1 - r - 6, y1 + r, o.x1 - 34, y1 + r) + f.dimV(o.x1 - 30, y1 + r, Mo46_yz, o.e1, true, true);
      if (o.v1) g += f.text((o.x1 + xc) / 2 - 8, (y1 + Mo46_yz) / 2 + 6, o.v1, { a: "end", size: 12, halo: true });
      if (o.h2 !== null && o.h2 !== undefined) {
        const y2 = Mo46_yz - Mo46_K * o.h2 - r;
        g += Mo46_top(f, o.x2, y2, r, o.tur, true) + f.arrow(xc + 3, Mo46_yz - 6, o.x2 - 2, y2 + r + 4, "ln", 7) +
          f.dashed(o.x2 + r + 6, y2 + r, o.x2 + 34, y2 + r) + f.dimV(o.x2 + 30, y2 + r, Mo46_yz, o.e2, false, true);
        if (o.v2) g += f.text((o.x2 + xc) / 2 + 9, (y2 + Mo46_yz) / 2 + 8, o.v2, { a: "start", size: 12, halo: true });
      } else g += Mo46_top(f, xc, Mo46_yz - r * 0.55, r * 0.75, o.tur);
      return g;
    };
    const Mo46_bilgi = (f, x, satir) => satir.map((t, i) => f.text(x, 26 + 22 * i, t, { a: "start", size: 12, halo: true })).join("");
    const figs = {
      1: (v, f) => { // basketbol topu, spor salonu parkesi
        const s = f.svg(340, 226);
        s.add(f.zemin("parke", 14, 326, Mo46_yz), Mo46_sekme(f, { x1: 128, x2: 192, h1: v.h1, h2: v.h2, r: 11, tur: "basket", e1: "h_1 = " + f.n(v.h1) + " m", e2: "h_2 = " + f.n(v.h2) + " m", v1: "v_1", v2: "v_2" }),
          Mo46_bilgi(f, 230, ["m = " + f.n(v.m) + " kg", "Δt = " + f.n(v.dt) + " s"]));
        return s;
      },
      2: (v, f) => { // kil topu, beton zemin — yapışır, sekmez
        const s = f.svg(340, 226);
        s.add(f.zemin("beton", 14, 326, Mo46_yz), Mo46_sekme(f, { x1: 132, x2: 192, h1: v.h1, h2: null, r: 9, tur: "kil", e1: "h_1 = " + f.n(v.h1) + " m", v1: "v_1" }),
          f.text(176, Mo46_yz - 22, FC(f, "yapışır", "sticks", "klebt"), { a: "start", size: 11, cls: "mut", halo: true }),
          Mo46_bilgi(f, 220, ["m = " + f.n(v.m) + " kg", "Δt = " + f.n(v.dt) + " s"]));
        return s;
      },
      3: (v, f) => { // tenis topu, kuvvet plakası + gösterge (kablo sağdan)
        const s = f.svg(340, 240);
        s.add(f.zemin("beton", 14, 326, Mo46_yz + 6), f.rect(112, Mo46_yz, 96, 6, "obj", 1), f.path(`M 208 ${Mo46_yz + 3} L 310 ${Mo46_yz + 3} L 310 90`, "thin"),
          f.rect(234, 68, 88, 22, "obj", 3), f.text(278, 79, "F = " + f.n(v.F) + " N", { size: 12 }),
          Mo46_sekme(f, { x1: 128, x2: 190, h1: v.h1, h2: v.h2, r: 6, tur: "tenis", e1: "h_1 = " + f.n(v.h1) + " m", e2: "h_2 = " + f.n(v.h2) + " m" }),
          f.text(160, Mo46_yz + 32, FC(f, "kuvvet plakası", "force plate", "Kraftmessplatte"), { size: 11, cls: "mut" }),
          Mo46_bilgi(f, 236, ["m = " + f.n(v.mg) + " g"]));
        return s;
      },
      4: (v, f) => { // voleybol topu, sensörlü spor zemini; sekme yüksekliği bilinmiyor
        const s = f.svg(340, 226);
        s.add(f.zemin("hali", 14, 326, Mo46_yz), Mo46_sekme(f, { x1: 128, x2: 192, h1: v.h1, h2: v.h2, r: 10, tur: "voley", e1: "h_1 = " + f.n(v.h1) + " m", e2: "h_2 = ?", v1: "v_1", v2: "v_2 = ?" }),
          Mo46_bilgi(f, 228, ["m = " + f.n(v.m) + " kg", "F = " + f.n(v.F) + " N", "Δt = " + f.n(v.dt) + " s"]));
        return s;
      },
      5: (v, f) => { // kauçuk top: iki ardışık sekme (h₁ → h₂ → h₃); bu kurguda 1 m = 30 px (h₁ en çok 5 m)
        const s = f.svg(340, 226), K = 30, r = 7, x1 = 122, xa = 152, x2 = 196, xb = 236, x3 = 272;
        const y1 = Mo46_yz - K * v.h1 - r, y2 = Mo46_yz - K * v.h2 - r, y3 = Mo46_yz - K * v.h3 - r;
        s.add(f.zemin("ground", 14, 326, Mo46_yz), Mo46_top(f, x1, y1, r, "kaucuk"),
          f.path(`M ${x1} ${y1 + r} Q ${xa - 6} ${y1 + r} ${xa} ${Mo46_yz} Q ${x2 - 10} ${y2 - r - 8} ${x2} ${y2 + r} Q ${x2 + 10} ${y2 - r - 8} ${xb} ${Mo46_yz} Q ${x3 - 8} ${y3 - r - 6} ${x3} ${y3 + r}`, "dash"),
          Mo46_top(f, x2, y2, r, "kaucuk", true), Mo46_top(f, x3, y3, r, "kaucuk", true), f.text(x3, y3 - r - 10, "?", { cls: "b", halo: true }),
          f.dashed(x1 - r - 4, y1 + r, x1 - 26, y1 + r), f.dimV(x1 - 22, y1 + r, Mo46_yz, "h_1 = " + f.n(v.h1) + " m", true, true),
          f.dimV(x2, y2 + r + 3, Mo46_yz, "", false, true), f.text(x2, y2 - r - 12, "h_2 = " + f.n(v.h2) + " m", { size: 12, halo: true }),
          f.text(xa, Mo46_yz + 14, "1", { size: 11, cls: "mut" }), f.text(xb, Mo46_yz + 14, "2", { size: 11, cls: "mut" }),
          Mo46_bilgi(f, 20, ["m = " + f.n(v.m) + " kg"]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-top-yer-sekme-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-top-yer-sekme", outcome: "FİZ.12.1.3",
      type: "yazili",
      parts: [
        P("N·s", "dp", 1, ["Çarpışma sırasında topun momentumundaki değişmenin (yerin topa uyguladığı itmenin) büyüklüğü kaç N·s'dir?", "What is the magnitude of the change in the ball's momentum during the impact (the impulse exerted by the floor), in N·s?", "Wie groß ist der Betrag der Impulsänderung des Balls beim Aufprall (der Kraftstoß des Bodens) in N·s?"],
          ["Çarpma sürati (enerjinin korunumu): ½·m·v<sub>1</sub>² = m·g·h<sub>1</sub> ⇒ v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (aşağı). Sekme sürati: v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (yukarı). Yukarı yön (+) alınırsa: Δp = m·v<sub>2</sub> − m·(−v<sub>1</sub>) = {m} · ({v2} + {v1}) = {dp:2} N·s.",
            "Impact speed (energy conservation): ½·m·v<sub>1</sub>² = m·g·h<sub>1</sub> ⇒ v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (downward). Rebound speed: v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (upward). Taking upward as (+): Δp = m·v<sub>2</sub> − m·(−v<sub>1</sub>) = {m} · ({v2} + {v1}) = {dp:2} N·s.",
            "Aufprallgeschwindigkeit (Energieerhaltung): ½·m·v<sub>1</sub>² = m·g·h<sub>1</sub> ⇒ v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (nach unten). Abprallgeschwindigkeit: v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (nach oben). Mit „nach oben“ als (+): Δp = m·v<sub>2</sub> − m·(−v<sub>1</sub>) = {m} · ({v2} + {v1}) = {dp:2} N·s."]),
        P("N", "F", 0, ["Çarpışma süresince topa etkiyen ortalama net kuvvet kaç N'dur?", "What is the average net force on the ball during the impact, in N?", "Wie groß ist die mittlere resultierende Kraft auf den Ball während des Aufpralls in N?"],
          ["İtme–momentum: F<sub>ort</sub>·Δt = Δp ⇒ F<sub>ort</sub> = {dp:2} / {dt} = {F:1} N (yukarı yönde).",
            "Impulse–momentum: F<sub>avg</sub>·Δt = Δp ⇒ F<sub>avg</sub> = {dp:2} / {dt} = {F:1} N (upward).",
            "Kraftstoß–Impuls: F<sub>m</sub>·Δt = Δp ⇒ F<sub>m</sub> = {dp:2} / {dt} = {F:1} N (nach oben)."]),
      ],
      scenarios: [
        { // k1: basketbol topu spor salonunda bırakılıyor, sekiyor — itme ve ortalama net kuvvet
          vars: { m: { values: [0.6] }, h1: { values: [1.8, 2.45, 3.2] }, h2: { values: [0.8, 1.25, 1.8] }, dt: { values: [0.01, 0.015, 0.02] },
            v1: "sqrt(20 * h1)", v2: "sqrt(20 * h2)", dp: "m * (v1 + v2)", F: "dp / dt" },
          where: ["h2 < h1", "h2 >= 0.4 * h1"],
          figure: figs[1],
          text: X((w) => w("Kütlesi m = {m} kg olan bir basketbol topu, spor salonunda parkeden h<sub>1</sub> = {h1} m yükseklikten serbest bırakılıyor. Top parkeye çarpıp h<sub>2</sub> = {h2} m yüksekliğe kadar sekiyor. Top ile parkenin temas süresi Δt = {dt} s'dir. " + Mo46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "A basketball of mass m = {m} kg is released from rest at a height h<sub>1</sub> = {h1} m above the wooden floor of a sports hall. It hits the floor and bounces back up to a height h<sub>2</sub> = {h2} m. The ball is in contact with the floor for Δt = {dt} s. " + Mo46_g[1] + " Answer the questions below.",
            "Ein Basketball der Masse m = {m} kg wird in einer Sporthalle aus der Höhe h<sub>1</sub> = {h1} m über dem Parkett losgelassen. Er prallt auf das Parkett und springt bis zur Höhe h<sub>2</sub> = {h2} m zurück. Die Kontaktzeit mit dem Boden beträgt Δt = {dt} s. " + Mo46_g[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: kil topu yere yapışıyor (sekmez) — itme ve yerin uyguladığı ortalama kuvvet (ağırlık dahil)
          vars: { m: { values: [0.2, 0.3, 0.5] }, h1: { values: [0.8, 1.25, 1.8] }, dt: { values: [0.02, 0.04, 0.05] },
            v1: "sqrt(20 * h1)", dp: "m * v1", Fn: "dp / dt", N: "Fn + 10 * m" },
          figure: figs[2],
          text: X((w) => w("Bir heykel atölyesinde kütlesi m = {m} kg olan yumuşak bir kil topu, beton zeminden h<sub>1</sub> = {h1} m yükseklikten serbest bırakılıyor. Kil topu zemine çarpınca yassılaşıp yere yapışıyor, hiç sekmiyor. Topun durması Δt = {dt} s sürüyor. " + Mo46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a sculpture workshop a soft ball of clay of mass m = {m} kg is released from rest at a height h<sub>1</sub> = {h1} m above the concrete floor. On hitting the floor the clay flattens and sticks; it does not bounce at all. The ball comes to rest in Δt = {dt} s. " + Mo46_g[1] + " Answer the questions below.",
            "In einer Bildhauerwerkstatt wird eine weiche Tonkugel der Masse m = {m} kg aus der Höhe h<sub>1</sub> = {h1} m über dem Betonboden losgelassen. Beim Aufprall plattet der Ton ab und bleibt kleben; er springt überhaupt nicht zurück. Die Kugel kommt in Δt = {dt} s zur Ruhe. " + Mo46_g[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N·s", "dp", 2, ["Çarpışma sırasında kil topunun momentumundaki değişmenin büyüklüğü kaç N·s'dir?", "What is the magnitude of the change in momentum of the clay ball during the impact, in N·s?", "Wie groß ist der Betrag der Impulsänderung der Tonkugel beim Aufprall in N·s?"],
              ["Çarpma sürati: v<sub>1</sub> = √(2·g·h<sub>1</sub>) = √(2·10·{h1}) = {v1} m/s (aşağı). Top yapıştığı için son sürati sıfırdır. Δp = 0 − m·(−v<sub>1</sub>) = {m} · {v1} = {dp:2} N·s (yukarı yönde).",
                "Impact speed: v<sub>1</sub> = √(2·g·h<sub>1</sub>) = √(2·10·{h1}) = {v1} m/s (downward). Because the ball sticks, its final speed is zero. Δp = 0 − m·(−v<sub>1</sub>) = {m} · {v1} = {dp:2} N·s (upward).",
                "Aufprallgeschwindigkeit: v<sub>1</sub> = √(2·g·h<sub>1</sub>) = √(2·10·{h1}) = {v1} m/s (nach unten). Da die Kugel kleben bleibt, ist ihre Endgeschwindigkeit null. Δp = 0 − m·(−v<sub>1</sub>) = {m} · {v1} = {dp:2} N·s (nach oben)."]),
            P("N", "N", 1, ["Durma süresince zeminin kil topuna uyguladığı ortalama kuvvet kaç N'dur? (Topun ağırlığını ihmal etmeyiniz.)", "What is the average force exerted by the floor on the clay ball while it stops, in N? (Do not neglect the ball's weight.)", "Wie groß ist die mittlere Kraft des Bodens auf die Tonkugel während des Abbremsens in N? (Das Gewicht der Kugel nicht vernachlässigen.)"],
              ["Net kuvvet: F<sub>net</sub> = Δp / Δt = {dp:2} / {dt} = {Fn:1} N (yukarı). Topa zemin yukarı (N), ağırlık aşağı (m·g = {=10*m} N) etki eder: N − m·g = F<sub>net</sub> ⇒ N = {Fn:1} + {=10*m} = {N:1} N.",
                "Net force: F<sub>net</sub> = Δp / Δt = {dp:2} / {dt} = {Fn:1} N (upward). The floor pushes up (N) and the weight acts down (m·g = {=10*m} N): N − m·g = F<sub>net</sub> ⇒ N = {Fn:1} + {=10*m} = {N:1} N.",
                "Resultierende Kraft: F<sub>res</sub> = Δp / Δt = {dp:2} / {dt} = {Fn:1} N (nach oben). Der Boden drückt nach oben (N), das Gewicht wirkt nach unten (m·g = {=10*m} N): N − m·g = F<sub>res</sub> ⇒ N = {Fn:1} + {=10*m} = {N:1} N."]),
          ],
        },
        { // k3: tenis topu kuvvet plakasına bırakılıyor — itme, plakanın ölçtüğü kuvvetten temas süresi (ms)
          vars: { mg: { values: [57, 58] }, h1: { values: [2.45, 3.2] }, h2: { values: [1.25, 1.8] }, F: { values: [120, 150, 180] },
            m: "mg / 1000", v1: "sqrt(20 * h1)", v2: "sqrt(20 * h2)", dp: "m * (v1 + v2)", t: "dp / F * 1000" },
          figure: figs[3],
          text: X((w) => w("Tenis toplarının sekme testinde kütlesi m = {mg} g olan bir top, bir kuvvet plakasının h<sub>1</sub> = {h1} m üzerinden serbest bırakılıyor ve h<sub>2</sub> = {h2} m yüksekliğe sekiyor. Plaka, temas süresince topun plakaya uyguladığı ortalama kuvveti F = {F} N olarak ölçüyor (topun ağırlığını bu kuvvet yanında ihmal ediniz). " + Mo46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a bounce test for tennis balls, a ball of mass m = {mg} g is released from rest h<sub>1</sub> = {h1} m above a force plate and bounces back to a height h<sub>2</sub> = {h2} m. The plate measures the average force exerted by the ball during the contact as F = {F} N (neglect the ball's weight compared with this force). " + Mo46_g[1] + " Answer the questions below.",
            "Bei einem Sprungtest für Tennisbälle wird ein Ball der Masse m = {mg} g aus h<sub>1</sub> = {h1} m Höhe über einer Kraftmessplatte losgelassen und springt bis h<sub>2</sub> = {h2} m zurück. Die Platte misst während des Kontakts die mittlere Kraft des Balls F = {F} N (das Gewicht des Balls dagegen vernachlässigen). " + Mo46_g[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N·s", "dp", 3, ["Çarpışma sırasında topun momentumundaki değişmenin büyüklüğü kaç N·s'dir?", "What is the magnitude of the change in the ball's momentum during the impact, in N·s?", "Wie groß ist der Betrag der Impulsänderung des Balls beim Aufprall in N·s?"],
              ["m = {mg} g = {m} kg. v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (aşağı), v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (yukarı). Yön değiştiği için hızların büyüklükleri toplanır: Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2} = {dp:3} N·s.",
                "m = {mg} g = {m} kg. v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (downward), v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (upward). Because the direction reverses, the speeds add: Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2} = {dp:3} N·s.",
                "m = {mg} g = {m} kg. v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (nach unten), v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (nach oben). Da sich die Richtung umkehrt, addieren sich die Beträge: Δp = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2} = {dp:3} N·s."]),
            P("ms", "t", 2, ["Top plakaya kaç milisaniye temas etmiştir?", "For how many milliseconds was the ball in contact with the plate?", "Wie viele Millisekunden war der Ball in Kontakt mit der Platte?"],
              ["Newton'un 3. yasasına göre plaka da topa F = {F} N uygular. F·Δt = Δp ⇒ Δt = {dp:3} / {F} = {=t/1000:5} s = {t:2} ms.",
                "By Newton's third law the plate exerts F = {F} N on the ball. F·Δt = Δp ⇒ Δt = {dp:3} / {F} = {=t/1000:5} s = {t:2} ms.",
                "Nach dem dritten newtonschen Gesetz übt die Platte F = {F} N auf den Ball aus. F·Δt = Δp ⇒ Δt = {dp:3} / {F} = {=t/1000:5} s = {t:2} ms."]),
          ],
        },
        { // k4: ters — voleybol topu: zeminin ölçtüğü kuvvet ve süreden sekme sürati ve sekme yüksekliği
          vars: { m: { values: [0.27] }, h1: { values: [2.45, 3.2] }, s2: { values: [4, 5, 6] }, dt: { values: [0.02, 0.025, 0.03] },
            v1: "sqrt(20 * h1)", F: "round(m * (v1 + s2) / dt, 1)", dp: "F * dt", v2: "dp / m - v1", h2: "v2 * v2 / 20" },
          figure: figs[4],
          text: X((w) => w("Sensörlü bir spor zemininde kütlesi m = {m} kg olan bir voleybol topu h<sub>1</sub> = {h1} m yükseklikten serbest bırakılıyor. Zemin, Δt = {dt} s süren temas boyunca zeminin topa uyguladığı ortalama kuvveti F = {F} N olarak ölçüyor (topun ağırlığını bu kuvvet yanında ihmal ediniz). " + Mo46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "On a sports floor fitted with sensors, a volleyball of mass m = {m} kg is released from rest at a height h<sub>1</sub> = {h1} m. During the contact, which lasts Δt = {dt} s, the floor measures the average force it exerts on the ball as F = {F} N (neglect the ball's weight compared with this force). " + Mo46_g[1] + " Answer the questions below.",
            "Auf einem Sportboden mit Sensoren wird ein Volleyball der Masse m = {m} kg aus der Höhe h<sub>1</sub> = {h1} m losgelassen. Während des Kontakts, der Δt = {dt} s dauert, misst der Boden die mittlere Kraft auf den Ball F = {F} N (das Gewicht des Balls dagegen vernachlässigen). " + Mo46_g[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v2", 1, ["Top zeminden kaç m/s süratle sekmiştir?", "With what speed, in m/s, does the ball leave the floor?", "Mit welcher Geschwindigkeit in m/s verlässt der Ball den Boden?"],
              ["Çarpma sürati: v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s. İtme: F·Δt = {F} · {dt} = {dp:3} N·s. Yukarı yön (+): F·Δt = m·v<sub>2</sub> + m·v<sub>1</sub> ⇒ v<sub>2</sub> = F·Δt / m − v<sub>1</sub> = {dp:3} / {m} − {v1} = {v2:2} m/s.",
                "Impact speed: v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s. Impulse: F·Δt = {F} · {dt} = {dp:3} N·s. Upward (+): F·Δt = m·v<sub>2</sub> + m·v<sub>1</sub> ⇒ v<sub>2</sub> = F·Δt / m − v<sub>1</sub> = {dp:3} / {m} − {v1} = {v2:2} m/s.",
                "Aufprallgeschwindigkeit: v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s. Kraftstoß: F·Δt = {F} · {dt} = {dp:3} N·s. Nach oben (+): F·Δt = m·v<sub>2</sub> + m·v<sub>1</sub> ⇒ v<sub>2</sub> = F·Δt / m − v<sub>1</sub> = {dp:3} / {m} − {v1} = {v2:2} m/s."]),
            P("m", "h2", 2, ["Top kaç m yüksekliğe kadar sekmiştir?", "To what height, in m, does the ball bounce?", "Bis zu welcher Höhe in m springt der Ball zurück?"],
              ["Enerjinin korunumu: ½·m·v<sub>2</sub>² = m·g·h<sub>2</sub> ⇒ h<sub>2</sub> = v<sub>2</sub>² / (2·g) = {v2:2}² / 20 = {h2:2} m.",
                "Energy conservation: ½·m·v<sub>2</sub>² = m·g·h<sub>2</sub> ⇒ h<sub>2</sub> = v<sub>2</sub>² / (2·g) = {v2:2}² / 20 = {h2:2} m.",
                "Energieerhaltung: ½·m·v<sub>2</sub>² = m·g·h<sub>2</sub> ⇒ h<sub>2</sub> = v<sub>2</sub>² / (2·g) = {v2:2}² / 20 = {h2:2} m."]),
          ],
        },
        { // k5: kauçuk top iki kez sekiyor; her çarpmada sürat aynı oranda azalıyor — 1. ve 2. çarpmadaki itme
          vars: { m: { values: [0.1, 0.15, 0.2] }, q: { values: [1, 2, 3] }, h1: "pick(q, 5, 3.2, 1.8)", h2: "pick(q, 3.2, 1.8, 1.25)",
            v1: "sqrt(20 * h1)", v2: "sqrt(20 * h2)", v3: "v2 * v2 / v1", h3: "v3 * v3 / 20", dp1: "m * (v1 + v2)", dp2: "m * (v2 + v3)" },
          figure: figs[5],
          text: X((w) => w("Kütlesi m = {m} kg olan bir kauçuk top, h<sub>1</sub> = {h1} m yükseklikten serbest bırakılıyor. Top yere ilk çarpışından sonra h<sub>2</sub> = {h2} m yüksekliğe sekiyor, sonra yeniden düşüp ikinci kez çarpıyor. Top her çarpmada, çarpma süratinin aynı kesrini koruyarak sekmektedir. " + Mo46_g[0] + " Aşağıdaki soruları cevaplayınız.",
            "A rubber ball of mass m = {m} kg is released from rest at a height h<sub>1</sub> = {h1} m. After its first impact with the floor it bounces up to h<sub>2</sub> = {h2} m, then falls again and hits the floor a second time. At every impact the ball rebounds with the same fraction of its impact speed. " + Mo46_g[1] + " Answer the questions below.",
            "Ein Gummiball der Masse m = {m} kg wird aus der Höhe h<sub>1</sub> = {h1} m losgelassen. Nach dem ersten Aufprall springt er bis h<sub>2</sub> = {h2} m hoch, fällt dann wieder und prallt ein zweites Mal auf. Bei jedem Aufprall springt der Ball mit demselben Bruchteil seiner Aufprallgeschwindigkeit zurück. " + Mo46_g[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N·s", "dp1", 2, ["Birinci çarpmada yerin topa uyguladığı itmenin büyüklüğü kaç N·s'dir?", "What is the magnitude of the impulse exerted by the floor on the ball in the first impact, in N·s?", "Wie groß ist der Betrag des Kraftstoßes des Bodens auf den Ball beim ersten Aufprall in N·s?"],
              ["v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (aşağı), birinci sekme sürati v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (yukarı). I<sub>1</sub> = Δp<sub>1</sub> = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2} = {dp1:2} N·s.",
                "v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (downward), first rebound speed v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (upward). I<sub>1</sub> = Δp<sub>1</sub> = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2} = {dp1:2} N·s.",
                "v<sub>1</sub> = √(2·10·{h1}) = {v1} m/s (nach unten), erste Abprallgeschwindigkeit v<sub>2</sub> = √(2·10·{h2}) = {v2} m/s (nach oben). I<sub>1</sub> = Δp<sub>1</sub> = m·(v<sub>1</sub> + v<sub>2</sub>) = {m} · {=v1+v2} = {dp1:2} N·s."]),
            P("N·s", "dp2", 2, ["İkinci çarpmada yerin topa uyguladığı itmenin büyüklüğü kaç N·s'dir?", "What is the magnitude of the impulse exerted by the floor on the ball in the second impact, in N·s?", "Wie groß ist der Betrag des Kraftstoßes des Bodens auf den Ball beim zweiten Aufprall in N·s?"],
              ["Top h<sub>2</sub> yüksekliğinden düştüğü için ikinci çarpma sürati v<sub>2</sub> = {v2} m/s'dir. Korunan kesir: v<sub>2</sub> / v<sub>1</sub> = {v2} / {v1}. İkinci sekme sürati: v<sub>3</sub> = v<sub>2</sub> · (v<sub>2</sub> / v<sub>1</sub>) = {v2} · {v2} / {v1} = {v3:3} m/s. I<sub>2</sub> = m·(v<sub>2</sub> + v<sub>3</sub>) = {m} · {=v2+v3:3} = {dp2:2} N·s.",
                "Since the ball falls from h<sub>2</sub>, the second impact speed is v<sub>2</sub> = {v2} m/s. Retained fraction: v<sub>2</sub> / v<sub>1</sub> = {v2} / {v1}. Second rebound speed: v<sub>3</sub> = v<sub>2</sub> · (v<sub>2</sub> / v<sub>1</sub>) = {v2} · {v2} / {v1} = {v3:3} m/s. I<sub>2</sub> = m·(v<sub>2</sub> + v<sub>3</sub>) = {m} · {=v2+v3:3} = {dp2:2} N·s.",
                "Da der Ball aus h<sub>2</sub> fällt, ist die zweite Aufprallgeschwindigkeit v<sub>2</sub> = {v2} m/s. Erhaltener Bruchteil: v<sub>2</sub> / v<sub>1</sub> = {v2} / {v1}. Zweite Abprallgeschwindigkeit: v<sub>3</sub> = v<sub>2</sub> · (v<sub>2</sub> / v<sub>1</sub>) = {v2} · {v2} / {v1} = {v3:3} m/s. I<sub>2</sub> = m·(v<sub>2</sub> + v<sub>3</sub>) = {m} · {=v2+v3:3} = {dp2:2} N·s."]),
          ],
        },
      ],
    });
  }
})();
