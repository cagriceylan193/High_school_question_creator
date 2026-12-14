// FİZİK · momentum (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-momentum-iki-boyut-carpisma-acik: iki boyutta çarpışma/patlama — dik bileşenlerde momentum korunumu ----------
  { // aile momentum-iki-boyut-carpisma (üstten görünüş; doğu +x, kuzey +y)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // Mo45_pusula: sağ üstte kuzey ve doğu okları
    const Mo45_pusula = (f, x, y) => f.arrow(x, y, x, y - 24, "ln", 7) + f.arrow(x, y, x + 24, y, "ln", 7) +
      f.text(x, y - 32, FC(f, "K", "N", "N"), { size: 11, cls: "b" }) + f.text(x + 32, y, FC(f, "D", "E", "O"), { size: 11, cls: "b" });
    const Mo45_aci = (f, x, y, R, a1, a2) => { // a1 → a2 derece (matematik yönü, y yukarı), küçük yay
      const P0 = (a) => [x + R * Math.cos(a * Math.PI / 180), y - R * Math.sin(a * Math.PI / 180)], [x1, y1] = P0(a1), [x2, y2] = P0(a2);
      return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 ${a2 > a1 ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}`, "thin");
    };
    const figs = {
      1: (v, f) => { // kavşak (üstten): A doğuya, B kuzeye; çarpışıp kenetleniyorlar
        const s = f.svg(340, 220), cx = 170, cy = 120, th = Math.atan2(v.m2 * v.v2, v.m1 * v.v1);
        s.add(f.rect(0, cy - 22, 340, 44, "thead"), f.rect(cx - 22, 0, 44, 220, "thead"), f.line(0, cy, cx - 22, cy, "dash"), f.line(cx + 22, cy, 340, cy, "dash"),
          f.line(cx, 0, cx, cy - 22, "dash"), f.line(cx, cy + 22, cx, 220, "dash"),
          f.rect(52, cy - 2, 40, 18, "obj", 4), f.text(72, cy + 7, "A", { cls: "b", size: 11 }), f.arrow(98, cy + 7, 132, cy + 7, "acc", 8),
          f.text(14, cy - 34, "m_A = " + f.n(v.m1) + " kg", { a: "start", size: 12, halo: true }), f.text(14, cy + 36, "v_A = " + f.n(v.v1) + " m/s", { a: "start", size: 12, halo: true }),
          f.rect(cx - 16, 170, 18, 40, "obj", 4), f.text(cx - 7, 190, "B", { cls: "b", size: 11 }), f.arrow(cx - 7, 166, cx - 7, 136, "acc", 8),
          f.text(cx + 30, 180, "m_B = " + f.n(v.m2) + " kg", { a: "start", size: 12, halo: true }), f.text(cx + 30, 200, "v_B = " + f.n(v.v2) + " m/s", { a: "start", size: 12, halo: true }),
          f.arrow(cx, cy, cx + 70 * Math.cos(th), cy - 70 * Math.sin(th), "ln", 8), f.line(cx, cy, cx + 60, cy, "thin"), Mo45_aci(f, cx, cy, 26, 0, (th * 180) / Math.PI),
          f.text(cx + 76 * Math.cos(th) + 6, cy - 76 * Math.sin(th) - 6, "V = ?", { a: "start", cls: "b", halo: true }), f.text(cx + 34, cy - 10, "θ", { size: 12, halo: true }),
          Mo45_pusula(f, 296, 46));
        return s;
      },
      2: (v, f) => { // bilardo masası (üstten): A, durgun B'ye çarpar; A α açısıyla sapar
        const s = f.svg(340, 220), cx = 170, cy = 110, ra = (v.al * Math.PI) / 180;
        s.add(f.rect(6, 10, 328, 200, "ln", 10), f.rect(16, 20, 308, 180, "thin", 6),
          f.circle(60, cy, 8, "obj"), f.text(60, cy - 18, "A", { cls: "b", halo: true }), f.line(70, cy, cx - 20, cy, "dash"), f.arrow(76, cy + 18, 124, cy + 18, "acc", 8),
          f.text(100, cy + 34, "v_0 = " + f.n(v.v0) + " m/s", { size: 12, halo: true }),
          f.circle(cx, cy, 8, "thead"), f.circle(cx, cy, 8, "ln"), f.text(cx - 14, cy + 22, "B", { cls: "b", halo: true }),
          f.line(cx, cy, cx + 110, cy, "thin"), f.arrow(cx, cy, cx + 80 * Math.cos(ra), cy - 80 * Math.sin(ra), "acc", 8), Mo45_aci(f, cx, cy, 28, 0, v.al),
          f.text(cx + 34, cy - 10, "α", { size: 12, halo: true }), f.text(cx + 86 * Math.cos(ra) + 4, cy - 86 * Math.sin(ra) - 8, "v_A' = " + f.n(v.vA) + " m/s", { a: "start", size: 12, halo: true }),
          f.arrow(cx, cy, cx + 70, cy + 44, "ln", 8), f.text(cx + 76, cy + 56, "v_B' = ?", { a: "start", cls: "b", halo: true }), f.text(220, 188, "α = " + f.n(v.al) + "°", { size: 12, halo: true }));
        return s;
      },
      3: (v, f) => { // havai fişek tepe noktasında üç parçaya ayrılıyor
        const s = f.svg(340, 220), cx = 150, cy = 110, p1 = v.m1 * v.v1, p2 = v.m2 * v.v2, k = 90 / Math.max(p1, p2);
        s.add(f.circle(cx, cy, 6, "obj"), [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4 + 0.39; return f.line(cx + 10 * Math.cos(a), cy + 10 * Math.sin(a), cx + 15 * Math.cos(a), cy + 15 * Math.sin(a), "thin"); }).join(""),
          f.arrow(cx + 8, cy, cx + 8 + p1 * k, cy, "acc", 8), f.text(cx + 12 + p1 * k, cy + 18, "m_1, v_1", { a: "end", size: 12, halo: true }),
          f.arrow(cx, cy - 8, cx, cy - 8 - p2 * k, "acc", 8), f.text(cx + 8, cy - 4 - p2 * k, "m_2, v_2", { a: "start", size: 12, halo: true }),
          f.arrow(cx - 6, cy + 6, cx - 6 - p1 * k * 0.6, cy + 6 + p2 * k * 0.6, "ln", 8), f.text(cx - 10 - p1 * k * 0.6, cy + 20 + p2 * k * 0.6, "m_3, v_3 = ?", { a: "end", cls: "b", halo: true }),
          f.text(250, 150, "m_1 = " + f.n(v.m1) + " kg", { a: "start", size: 12, halo: true }), f.text(250, 168, "v_1 = " + f.n(v.v1) + " m/s", { a: "start", size: 12, halo: true }),
          f.text(250, 190, "m_2 = " + f.n(v.m2) + " kg", { a: "start", size: 12, halo: true }), f.text(250, 208, "v_2 = " + f.n(v.v2) + " m/s", { a: "start", size: 12, halo: true }),
          f.text(14, 20, "m_3 = " + f.n(v.m3) + " kg", { a: "start", size: 12, halo: true }), Mo45_pusula(f, 290, 46));
        return s;
      },
      4: (v, f) => { // buz pisti: iki patenci sarılıp θ yönünde birlikte kayıyor; B'nin kütlesi bilinmiyor
        const s = f.svg(340, 220), cx = 180, cy = 118, ra = (v.th * Math.PI) / 180;
        s.add(f.rect(6, 6, 328, 208, "liq", 40), f.circle(70, cy, 9, "obj"), f.text(70, cy, "A", { size: 10, cls: "b" }), f.arrow(84, cy, 130, cy, "acc", 8),
          f.text(40, cy - 22, "m_A = " + f.n(v.m1) + " kg", { a: "start", size: 12, halo: true }), f.text(84, cy + 20, "v_A = " + f.n(v.v1) + " m/s", { a: "start", size: 12, halo: true }),
          f.circle(cx, 190, 9, "obj"), f.text(cx, 190, "B", { size: 10, cls: "b" }), f.arrow(cx, 176, cx, 140, "acc", 8),
          f.text(cx + 14, 168, "v_B = " + f.n(v.v2) + " m/s", { a: "start", size: 12, halo: true }), f.text(cx + 14, 188, "m_B = ?", { a: "start", cls: "b", size: 12, halo: true }),
          f.line(cx, cy, cx + 90, cy, "thin"), f.arrow(cx, cy, cx + 90 * Math.cos(ra), cy - 90 * Math.sin(ra), "ln", 8), Mo45_aci(f, cx, cy, 30, 0, v.th),
          f.text(cx + 40, cy - 12, f.n(v.th) + "°", { a: "start", size: 12, halo: true }), f.text(cx + 96 * Math.cos(ra) + 6, cy - 96 * Math.sin(ra), "V = ?", { a: "start", cls: "b", halo: true }),
          Mo45_pusula(f, 290, 46));
        return s;
      },
      5: (v, f) => { // gölde doğuya giden kayık; kişi kuzeye doğru atlıyor
        const s = f.svg(340, 220), x = 120, y = 130;
        s.add(f.path(`M ${x - 50} ${y} Q ${x - 46} ${y - 18} ${x} ${y - 18} L ${x + 36} ${y - 18} Q ${x + 62} ${y - 16} ${x + 70} ${y} Q ${x + 62} ${y + 16} ${x + 36} ${y + 18} L ${x} ${y + 18} Q ${x - 46} ${y + 18} ${x - 50} ${y} Z`, "obj"),
          f.line(x - 20, y - 16, x - 20, y + 16, "thin"), f.line(x + 30, y - 16, x + 30, y + 16, "thin"), f.circle(x + 6, y - 2, 7, "thead"), f.circle(x + 6, y - 2, 7, "ln"),
          f.arrow(x + 82, y, x + 130, y, "acc", 8), f.text(x + 106, y + 16, "v_0 = " + f.n(v.v0) + " m/s", { size: 12, halo: true }),
          f.dashed(x + 6, y - 12, x + 6, 50), f.circle(x + 6, 40, 7, "ln"), f.arrow(x + 16, 52, x + 16, 24, "acc", 8),
          f.text(x + 26, 34, FC(f, "kişi: kuzeye u = " + f.n(v.u) + " m/s", "person: north u = " + f.n(v.u) + " m/s", "Person: nach N u = " + f.n(v.u) + " m/s"), { a: "start", size: 12, halo: true }),
          f.text(x + 26, 52, FC(f, "doğuya yine " + f.n(v.v0) + " m/s", "still " + f.n(v.v0) + " m/s east", "nach O weiter " + f.n(v.v0) + " m/s"), { a: "start", size: 12, halo: true }),
          f.text(14, 190, "M = " + f.n(v.M) + " kg", { a: "start", size: 12, halo: true }), f.text(14, 208, "m = " + f.n(v.m) + " kg", { a: "start", size: 12, halo: true }),
          f.text(200, 190, FC(f, "kayığın yeni hızı = ?", "boat's new velocity = ?", "neue Geschw. des Boots = ?"), { a: "start", cls: "b", size: 12, halo: true }),
          Mo45_pusula(f, 296, 118));
        return s;
      },
    };
    const notAci = ["(sin 37° = 0,6; cos 37° = 0,8)", "(sin 37° = 0.6; cos 37° = 0.8)", "(sin 37° = 0,6; cos 37° = 0,8)"];
    QB.add({
      id: "fiz12-momentum-iki-boyut-carpisma-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-iki-boyut-carpisma",
      type: "yazili",
      parts: [
        P("m/s", "V", 2, ["Kenetlenen araçların çarpışmadan hemen sonraki ortak hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the common velocity of the locked vehicles just after the collision, in m/s?", "Wie groß ist der Betrag der gemeinsamen Geschwindigkeit der verkeilten Fahrzeuge direkt nach dem Stoß, in m/s?"],
          ["Doğu bileşeni: p<sub>x</sub> = m<sub>A</sub>·v<sub>A</sub> = {m1} · {v1} = {px} kg·m/s. Kuzey bileşeni: p<sub>y</sub> = m<sub>B</sub>·v<sub>B</sub> = {m2} · {v2} = {py} kg·m/s. Toplam momentum: p = √(p<sub>x</sub>² + p<sub>y</sub>²) = {p:1} kg·m/s. Korunum: (m<sub>A</sub> + m<sub>B</sub>)·V = p ⇒ V = {p:1} / {=m1+m2} = {V:2} m/s.",
            "East component: p<sub>x</sub> = m<sub>A</sub>·v<sub>A</sub> = {m1} · {v1} = {px} kg·m/s. North component: p<sub>y</sub> = m<sub>B</sub>·v<sub>B</sub> = {m2} · {v2} = {py} kg·m/s. Total momentum: p = √(p<sub>x</sub>² + p<sub>y</sub>²) = {p:1} kg·m/s. Conservation: (m<sub>A</sub> + m<sub>B</sub>)·V = p ⇒ V = {p:1} / {=m1+m2} = {V:2} m/s.",
            "Ostkomponente: p<sub>x</sub> = m<sub>A</sub>·v<sub>A</sub> = {m1} · {v1} = {px} kg·m/s. Nordkomponente: p<sub>y</sub> = m<sub>B</sub>·v<sub>B</sub> = {m2} · {v2} = {py} kg·m/s. Gesamtimpuls: p = √(p<sub>x</sub>² + p<sub>y</sub>²) = {p:1} kg·m/s. Erhaltung: (m<sub>A</sub> + m<sub>B</sub>)·V = p ⇒ V = {p:1} / {=m1+m2} = {V:2} m/s."]),
        P("°", "th", 1, ["Ortak hızın doğu doğrultusuyla yaptığı θ açısı kaç derecedir?", "What angle θ does the common velocity make with the east direction, in degrees?", "Welchen Winkel θ bildet die gemeinsame Geschwindigkeit mit der Ostrichtung, in Grad?"],
          ["Ortak hız toplam momentumla aynı yöndedir: tan θ = p<sub>y</sub> / p<sub>x</sub> = {py} / {px} = {=py/px:3} ⇒ θ ≈ {th:1}° (doğudan kuzeye doğru).",
            "The common velocity has the direction of the total momentum: tan θ = p<sub>y</sub> / p<sub>x</sub> = {py} / {px} = {=py/px:3} ⇒ θ ≈ {th:1}° (from east toward north).",
            "Die gemeinsame Geschwindigkeit hat die Richtung des Gesamtimpulses: tan θ = p<sub>y</sub> / p<sub>x</sub> = {py} / {px} = {=py/px:3} ⇒ θ ≈ {th:1}° (von Osten nach Norden)."]),
      ],
      scenarios: [
        { // k1: kavşakta dik çarpışma, araçlar kenetleniyor — ortak hız ve yönü
          vars: { m1: { values: [1000, 1200, 1500] }, v1: { values: [10, 12, 15] }, m2: { values: [1500, 2000, 2400] }, v2: { values: [8, 10, 12] },
            px: "m1 * v1", py: "m2 * v2", p: "sqrt(px * px + py * py)", V: "p / (m1 + m2)", th: "atan(py / px)" },
          figure: figs[1],
          text: X((w) => w("Buzlu bir kavşakta doğuya doğru {v1} m/s süratle giden m<sub>A</sub> = {m1} kg kütleli A otomobili ile kuzeye doğru {v2} m/s süratle giden m<sub>B</sub> = {m2} kg kütleli B kamyoneti çarpışıyor ve birbirine kenetlenerek birlikte kayıyor. (Çarpışma süresince yolun sürtünme kuvvetini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "At an icy intersection car A (m<sub>A</sub> = {m1} kg) travelling east at {v1} m/s collides with van B (m<sub>B</sub> = {m2} kg) travelling north at {v2} m/s; they lock together and slide on as one. (Neglect road friction during the collision.) Answer the questions below.",
            "Auf einer vereisten Kreuzung stößt Auto A (m<sub>A</sub> = {m1} kg), das mit {v1} m/s nach Osten fährt, mit dem Lieferwagen B (m<sub>B</sub> = {m2} kg) zusammen, der mit {v2} m/s nach Norden fährt; beide verkeilen sich und rutschen gemeinsam weiter. (Die Reibung der Straße während des Stoßes vernachlässigen.) Beantworte die folgenden Fragen.")),
        },
        { // k2: bilardo — eşit kütleli toplar; A sapar, durgun B'nin hızı ve yönü
          vars: { v0: { values: [2, 3, 4, 5] }, vA: { values: [1, 1.5, 2] }, q: { values: [1, 2] }, al: "pick(q, 37, 53)", sn: "pick(q, 0.6, 0.8)", cs: "pick(q, 0.8, 0.6)",
            bx: "v0 - vA * cs", by: "vA * sn", vB: "sqrt(bx * bx + by * by)", be: "atan(by / bx)" },
          where: ["vA * vA + vB * vB <= v0 * v0", "bx > 0"], figure: figs[2],
          text: X((w) => w("Yatay bir bilardo masasında doğuya doğru v<sub>0</sub> = {v0} m/s süratle giden A topu, durmakta olan eşit kütleli B topuna çarpıyor. Çarpışmadan sonra A topu v<sub>A</sub>' = {vA} m/s süratle, doğu doğrultusundan kuzeye doğru α = {al}° açıyla ilerliyor. (Sürtünmeyi ve topların dönmesini ihmal ediniz.) " + notAci[0] + " Aşağıdaki soruları cevaplayınız.",
            "On a horizontal billiard table ball A, moving east at v<sub>0</sub> = {v0} m/s, strikes ball B of equal mass at rest. After the collision ball A moves at v<sub>A</sub>' = {vA} m/s at an angle α = {al}° north of east. (Neglect friction and the spin of the balls.) " + notAci[1] + " Answer the questions below.",
            "Auf einem waagerechten Billardtisch trifft Kugel A, die mit v<sub>0</sub> = {v0} m/s nach Osten rollt, auf die ruhende, gleich schwere Kugel B. Nach dem Stoß bewegt sich A mit v<sub>A</sub>' = {vA} m/s unter dem Winkel α = {al}° von Osten nach Norden. (Reibung und Drehung der Kugeln vernachlässigen.) " + notAci[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "vB", 2, ["Çarpışmadan sonra B topunun sürati kaç m/s'dir?", "What is the speed of ball B after the collision, in m/s?", "Wie groß ist die Geschwindigkeit von Kugel B nach dem Stoß, in m/s?"],
              ["Kütleler eşit, m sadeleşir. Doğu: v<sub>0</sub> = v<sub>A</sub>'·cos α + v<sub>Bx</sub> ⇒ v<sub>Bx</sub> = {v0} − {vA} · {cs} = {bx:2} m/s. Kuzey: 0 = v<sub>A</sub>'·sin α + v<sub>By</sub> ⇒ v<sub>By</sub> = −{vA} · {sn} = −{by:2} m/s (güneye). v<sub>B</sub>' = √({bx:2}² + {by:2}²) = {vB:2} m/s.",
                "The masses are equal, so m cancels. East: v<sub>0</sub> = v<sub>A</sub>'·cos α + v<sub>Bx</sub> ⇒ v<sub>Bx</sub> = {v0} − {vA} · {cs} = {bx:2} m/s. North: 0 = v<sub>A</sub>'·sin α + v<sub>By</sub> ⇒ v<sub>By</sub> = −{vA} · {sn} = −{by:2} m/s (southward). v<sub>B</sub>' = √({bx:2}² + {by:2}²) = {vB:2} m/s.",
                "Die Massen sind gleich, m kürzt sich. Osten: v<sub>0</sub> = v<sub>A</sub>'·cos α + v<sub>Bx</sub> ⇒ v<sub>Bx</sub> = {v0} − {vA} · {cs} = {bx:2} m/s. Norden: 0 = v<sub>A</sub>'·sin α + v<sub>By</sub> ⇒ v<sub>By</sub> = −{vA} · {sn} = −{by:2} m/s (nach Süden). v<sub>B</sub>' = √({bx:2}² + {by:2}²) = {vB:2} m/s."]),
            P("°", "be", 1, ["B topunun hızı doğu doğrultusuyla güneye doğru kaç derecelik açı yapar?", "What angle does the velocity of ball B make with the east direction, measured toward the south, in degrees?", "Welchen Winkel bildet die Geschwindigkeit von Kugel B mit der Ostrichtung (nach Süden gemessen), in Grad?"],
              ["tan β = |v<sub>By</sub>| / v<sub>Bx</sub> = {by:2} / {bx:2} = {=by/bx:3} ⇒ β ≈ {be:1}° (doğudan güneye doğru).",
                "tan β = |v<sub>By</sub>| / v<sub>Bx</sub> = {by:2} / {bx:2} = {=by/bx:3} ⇒ β ≈ {be:1}° (from east toward south).",
                "tan β = |v<sub>By</sub>| / v<sub>Bx</sub> = {by:2} / {bx:2} = {=by/bx:3} ⇒ β ≈ {be:1}° (von Osten nach Süden)."]),
          ],
        },
        { // k3: patlama — durgun havai fişek üç parçaya ayrılıyor; üçüncü parçanın sürati ve yönü
          vars: { m1: { values: [0.2, 0.3] }, v1: { values: [20, 30, 40] }, m2: { values: [0.2, 0.4] }, v2: { values: [15, 20, 30] }, m3: { values: [0.3, 0.5, 0.6] },
            p1: "m1 * v1", p2: "m2 * v2", v3: "sqrt(p1 * p1 + p2 * p2) / m3", th: "atan(p2 / p1)" },
          figure: figs[3],
          text: X((w) => w("Düşey yukarı fırlatılan bir havai fişek, en yüksek noktasında anlık olarak dururken üç parçaya ayrılıyor. Kütlesi m<sub>1</sub> = {m1} kg olan parça doğuya {v1} m/s, kütlesi m<sub>2</sub> = {m2} kg olan parça kuzeye {v2} m/s süratle yatay olarak fırlıyor. Üçüncü parçanın kütlesi m<sub>3</sub> = {m3} kg'dır. (Patlama süresince yer çekiminin ve havanın etkisini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "A firework shell launched straight up splits into three pieces at its highest point, where it is momentarily at rest. A piece of mass m<sub>1</sub> = {m1} kg flies horizontally east at {v1} m/s and a piece of mass m<sub>2</sub> = {m2} kg flies horizontally north at {v2} m/s. The third piece has mass m<sub>3</sub> = {m3} kg. (Neglect gravity and the air during the explosion.) Answer the questions below.",
            "Ein senkrecht nach oben geschossener Feuerwerkskörper zerplatzt an seinem höchsten Punkt, wo er kurz in Ruhe ist, in drei Teile. Ein Teil der Masse m<sub>1</sub> = {m1} kg fliegt waagerecht mit {v1} m/s nach Osten, ein Teil der Masse m<sub>2</sub> = {m2} kg waagerecht mit {v2} m/s nach Norden. Das dritte Teil hat die Masse m<sub>3</sub> = {m3} kg. (Schwerkraft und Luft während der Explosion vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v3", 1, ["Üçüncü parçanın sürati kaç m/s'dir?", "What is the speed of the third piece, in m/s?", "Wie groß ist die Geschwindigkeit des dritten Teils in m/s?"],
              ["Başta momentum sıfır, sonra da sıfır olmalı. Doğu bileşeni: m<sub>3</sub>·v<sub>3x</sub> = −m<sub>1</sub>·v<sub>1</sub> = −{p1} kg·m/s; kuzey bileşeni: m<sub>3</sub>·v<sub>3y</sub> = −m<sub>2</sub>·v<sub>2</sub> = −{p2} kg·m/s. p<sub>3</sub> = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2):3} kg·m/s ⇒ v<sub>3</sub> = {=sqrt(p1*p1+p2*p2):3} / {m3} = {v3:1} m/s.",
                "The momentum is zero before and must be zero after. East component: m<sub>3</sub>·v<sub>3x</sub> = −m<sub>1</sub>·v<sub>1</sub> = −{p1} kg·m/s; north component: m<sub>3</sub>·v<sub>3y</sub> = −m<sub>2</sub>·v<sub>2</sub> = −{p2} kg·m/s. p<sub>3</sub> = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2):3} kg·m/s ⇒ v<sub>3</sub> = {=sqrt(p1*p1+p2*p2):3} / {m3} = {v3:1} m/s.",
                "Der Impuls ist vorher null und muss nachher null sein. Ostkomponente: m<sub>3</sub>·v<sub>3x</sub> = −m<sub>1</sub>·v<sub>1</sub> = −{p1} kg·m/s; Nordkomponente: m<sub>3</sub>·v<sub>3y</sub> = −m<sub>2</sub>·v<sub>2</sub> = −{p2} kg·m/s. p<sub>3</sub> = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2):3} kg·m/s ⇒ v<sub>3</sub> = {=sqrt(p1*p1+p2*p2):3} / {m3} = {v3:1} m/s."]),
            P("°", "th", 1, ["Üçüncü parçanın hızı batı doğrultusuyla güneye doğru kaç derecelik açı yapar?", "What angle does the velocity of the third piece make with the west direction, measured toward the south, in degrees?", "Welchen Winkel bildet die Geschwindigkeit des dritten Teils mit der Westrichtung (nach Süden gemessen), in Grad?"],
              ["Üçüncü parça batıya ve güneye doğru gider: tan θ = |p<sub>3y</sub>| / |p<sub>3x</sub>| = {p2} / {p1} = {=p2/p1:3} ⇒ θ ≈ {th:1}° (batıdan güneye doğru).",
                "The third piece moves west and south: tan θ = |p<sub>3y</sub>| / |p<sub>3x</sub>| = {p2} / {p1} = {=p2/p1:3} ⇒ θ ≈ {th:1}° (from west toward south).",
                "Das dritte Teil fliegt nach Westen und Süden: tan θ = |p<sub>3y</sub>| / |p<sub>3x</sub>| = {p2} / {p1} = {=p2/p1:3} ⇒ θ ≈ {th:1}° (von Westen nach Süden)."]),
          ],
        },
        { // k4: ters — sarılan patenciler θ yönünde gidiyor: B'nin kütlesi, sonra ortak sürat
          vars: { m1: { values: [50, 60, 70] }, v1: { values: [2, 3, 4] }, v2: { values: [2, 3, 4] }, q: { values: [1, 2, 3] }, th: "pick(q, 37, 45, 53)", tn: "pick(q, 0.75, 1, 4 / 3)",
            m2: "m1 * v1 * tn / v2", V: "sqrt((m1 * v1) * (m1 * v1) + (m2 * v2) * (m2 * v2)) / (m1 + m2)" },
          where: ["m2 >= 35", "m2 <= 90"], figure: figs[4],
          text: X((w) => w("Buz pistinde doğuya {v1} m/s süratle kayan m<sub>A</sub> = {m1} kg kütleli A patencisi ile kuzeye {v2} m/s süratle kayan B patencisi çarpışıyor ve birbirine sarılarak birlikte kaymaya devam ediyor. Sarıldıktan sonraki ortak hız doğu doğrultusundan kuzeye doğru {th}° açı yapıyor. (Buzun sürtünmesini ihmal ediniz; tan 37° = 0,75; tan 45° = 1; tan 53° = 4/3.) Aşağıdaki soruları cevaplayınız.",
            "On an ice rink skater A (m<sub>A</sub> = {m1} kg) gliding east at {v1} m/s collides with skater B gliding north at {v2} m/s; they hug and glide on together. Their common velocity after the hug makes an angle of {th}° north of east. (Neglect friction on the ice; tan 37° = 0.75; tan 45° = 1; tan 53° = 4/3.) Answer the questions below.",
            "Auf einer Eisbahn stößt Eisläuferin A (m<sub>A</sub> = {m1} kg), die mit {v1} m/s nach Osten gleitet, mit Eisläufer B zusammen, der mit {v2} m/s nach Norden gleitet; beide halten sich fest und gleiten gemeinsam weiter. Die gemeinsame Geschwindigkeit bildet einen Winkel von {th}° von Osten nach Norden. (Reibung auf dem Eis vernachlässigen; tan 37° = 0,75; tan 45° = 1; tan 53° = 4/3.) Beantworte die folgenden Fragen.")),
          parts: [
            P("kg", "m2", 1, ["B patencisinin kütlesi kaç kg'dır?", "What is the mass of skater B, in kg?", "Wie groß ist die Masse von Eisläufer B in kg?"],
              ["Ortak hızın yönü toplam momentumun yönüdür: tan θ = p<sub>y</sub> / p<sub>x</sub> = m<sub>B</sub>·v<sub>B</sub> / (m<sub>A</sub>·v<sub>A</sub>). p<sub>x</sub> = {m1} · {v1} = {=m1*v1} kg·m/s ⇒ m<sub>B</sub> = p<sub>x</sub>·tan θ / v<sub>B</sub> = {=m1*v1} · {tn:4} / {v2} = {m2:1} kg.",
                "The direction of the common velocity is that of the total momentum: tan θ = p<sub>y</sub> / p<sub>x</sub> = m<sub>B</sub>·v<sub>B</sub> / (m<sub>A</sub>·v<sub>A</sub>). p<sub>x</sub> = {m1} · {v1} = {=m1*v1} kg·m/s ⇒ m<sub>B</sub> = p<sub>x</sub>·tan θ / v<sub>B</sub> = {=m1*v1} · {tn:4} / {v2} = {m2:1} kg.",
                "Die Richtung der gemeinsamen Geschwindigkeit ist die des Gesamtimpulses: tan θ = p<sub>y</sub> / p<sub>x</sub> = m<sub>B</sub>·v<sub>B</sub> / (m<sub>A</sub>·v<sub>A</sub>). p<sub>x</sub> = {m1} · {v1} = {=m1*v1} kg·m/s ⇒ m<sub>B</sub> = p<sub>x</sub>·tan θ / v<sub>B</sub> = {=m1*v1} · {tn:4} / {v2} = {m2:1} kg."]),
            P("m/s", "V", 2, ["Patencilerin sarıldıktan sonraki ortak sürati kaç m/s'dir?", "What is the common speed of the skaters after the hug, in m/s?", "Wie groß ist die gemeinsame Geschwindigkeit der beiden nach dem Festhalten, in m/s?"],
              ["p<sub>y</sub> = m<sub>B</sub>·v<sub>B</sub> = {m2:1} · {v2} = {=m2*v2:1} kg·m/s; p = √(p<sub>x</sub>² + p<sub>y</sub>²) = √({=m1*v1}² + {=m2*v2:1}²) = {=V*(m1+m2):1} kg·m/s ⇒ V = p / (m<sub>A</sub> + m<sub>B</sub>) = {=V*(m1+m2):1} / {=m1+m2:1} = {V:2} m/s.",
                "p<sub>y</sub> = m<sub>B</sub>·v<sub>B</sub> = {m2:1} · {v2} = {=m2*v2:1} kg·m/s; p = √(p<sub>x</sub>² + p<sub>y</sub>²) = √({=m1*v1}² + {=m2*v2:1}²) = {=V*(m1+m2):1} kg·m/s ⇒ V = p / (m<sub>A</sub> + m<sub>B</sub>) = {=V*(m1+m2):1} / {=m1+m2:1} = {V:2} m/s.",
                "p<sub>y</sub> = m<sub>B</sub>·v<sub>B</sub> = {m2:1} · {v2} = {=m2*v2:1} kg·m/s; p = √(p<sub>x</sub>² + p<sub>y</sub>²) = √({=m1*v1}² + {=m2*v2:1}²) = {=V*(m1+m2):1} kg·m/s ⇒ V = p / (m<sub>A</sub> + m<sub>B</sub>) = {=V*(m1+m2):1} / {=m1+m2:1} = {V:2} m/s."]),
          ],
        },
        { // k5: hareketli sistemden ayrılma — doğuya giden kayıktan kişi kuzeye atlıyor; kayığın yeni hızı ve sapma açısı
          vars: { M: { values: [120, 150, 200] }, m: { values: [50, 60, 75] }, v0: { values: [2, 3, 4] }, u: { values: [2, 3, 4] },
            vy: "m * u / M", vB: "sqrt(v0 * v0 + vy * vy)", th: "atan(vy / v0)" },
          figure: figs[5],
          text: X((w) => w("Durgun bir gölde, kütlesi M = {M} kg olan bir kayık içindeki m = {m} kg kütleli kişiyle birlikte doğuya doğru v<sub>0</sub> = {v0} m/s süratle ilerliyor. Kişi kayıktan yatay olarak atlıyor; kıyıdaki gözlemciye göre kişinin atladıktan sonraki hızının doğu bileşeni yine {v0} m/s, kuzey bileşeni u = {u} m/s'dir. (Suyun direncini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "On a still lake a boat of mass M = {M} kg moves east at v<sub>0</sub> = {v0} m/s with a person of mass m = {m} kg on board. The person jumps off horizontally; for an observer on the shore, the person's velocity after the jump has an east component of still {v0} m/s and a north component u = {u} m/s. (Neglect the resistance of the water.) Answer the questions below.",
            "Auf einem ruhigen See fährt ein Boot der Masse M = {M} kg mit einer Person der Masse m = {m} kg an Bord mit v<sub>0</sub> = {v0} m/s nach Osten. Die Person springt waagerecht ab; für einen Beobachter am Ufer hat ihre Geschwindigkeit danach weiterhin die Ostkomponente {v0} m/s und die Nordkomponente u = {u} m/s. (Den Wasserwiderstand vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "vB", 2, ["Kişi atladıktan sonra kayığın sürati kaç m/s'dir?", "What is the speed of the boat after the person has jumped, in m/s?", "Wie groß ist die Geschwindigkeit des Boots nach dem Absprung, in m/s?"],
              ["Doğu: (M + m)·v<sub>0</sub> = m·v<sub>0</sub> + M·v<sub>x</sub> ⇒ v<sub>x</sub> = v<sub>0</sub> = {v0} m/s (değişmez). Kuzey: 0 = m·u + M·v<sub>y</sub> ⇒ v<sub>y</sub> = −m·u / M = −{m} · {u} / {M} = −{vy:3} m/s (güneye). v = √({v0}² + {vy:3}²) = {vB:2} m/s.",
                "East: (M + m)·v<sub>0</sub> = m·v<sub>0</sub> + M·v<sub>x</sub> ⇒ v<sub>x</sub> = v<sub>0</sub> = {v0} m/s (unchanged). North: 0 = m·u + M·v<sub>y</sub> ⇒ v<sub>y</sub> = −m·u / M = −{m} · {u} / {M} = −{vy:3} m/s (southward). v = √({v0}² + {vy:3}²) = {vB:2} m/s.",
                "Osten: (M + m)·v<sub>0</sub> = m·v<sub>0</sub> + M·v<sub>x</sub> ⇒ v<sub>x</sub> = v<sub>0</sub> = {v0} m/s (unverändert). Norden: 0 = m·u + M·v<sub>y</sub> ⇒ v<sub>y</sub> = −m·u / M = −{m} · {u} / {M} = −{vy:3} m/s (nach Süden). v = √({v0}² + {vy:3}²) = {vB:2} m/s."]),
            P("°", "th", 1, ["Kayığın yeni hızı doğu doğrultusuyla güneye doğru kaç derecelik açı yapar?", "What angle does the boat's new velocity make with the east direction, measured toward the south, in degrees?", "Welchen Winkel bildet die neue Geschwindigkeit des Boots mit der Ostrichtung (nach Süden gemessen), in Grad?"],
              ["tan θ = |v<sub>y</sub>| / v<sub>x</sub> = {vy:3} / {v0} = {=vy/v0:3} ⇒ θ ≈ {th:1}° (doğudan güneye doğru).",
                "tan θ = |v<sub>y</sub>| / v<sub>x</sub> = {vy:3} / {v0} = {=vy/v0:3} ⇒ θ ≈ {th:1}° (from east toward south).",
                "tan θ = |v<sub>y</sub>| / v<sub>x</sub> = {vy:3} / {v0} = {=vy/v0:3} ⇒ θ ≈ {th:1}° (von Osten nach Süden)."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-momentum-kum-arabasi-acik: harekete düşey kütle eklenmesi/çıkması — yatay momentum korunur ----------
  { // aile momentum-kum-arabasi (yatay sürtünmesiz; düşen kütlenin yatay hızı yok)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const Mo45_damla = (f, x1, x2, y1, y2, n, cls) => { let g = ""; for (let i = 0; i < n; i++) { const x = x1 + ((x2 - x1) * (i + 0.5)) / n, y = y1 + ((y2 - y1) * ((i * 7) % n)) / n; g += f.line(x, y, x, y + 7, cls || "thin"); } return g; };
    const Mo45_noktalar = (f, x1, x2, y1, y2, n) => { let g = ""; for (let i = 0; i < n; i++) { const x = x1 + ((x2 - x1) * ((i * 5) % n + 0.5)) / n, y = y1 + ((y2 - y1) * (i + 0.5)) / n; g += f.circle(x, y, 1.4, "dot"); } return g; };
    const figs = {
      1: (v, f) => { // silodan vagona düşey kum dökülüyor
        const s = f.svg(340, 200), yz = 168, xv = 170;
        s.add(f.zemin("ray", 10, 330, yz), f.line(130, 4, 130, 50, "ln thick"), f.line(210, 4, 210, 50, "ln thick"), f.path("M 130 50 L 160 74 L 180 74 L 210 50", "ln thick"),
          f.text(170, 26, FC(f, "silo", "hopper", "Silo"), { cls: "b", halo: true }), Mo45_noktalar(f, 162, 178, 80, 118, 14),
          f.nesne("wagon", xv - 50, yz - 46, 100, 46, ""), f.arrow(xv + 60, yz - 30, xv + 100, yz - 30, "acc", 8),
          f.text(xv + 80, yz - 44, "v_0 = " + f.n(v.v0) + " m/s", { size: 12, halo: true }),
          f.text(14, 20, "M = " + f.n(v.M) + " kg", { a: "start", size: 12, halo: true }), f.text(14, 40, FC(f, "kum: m = " + f.n(v.m) + " kg", "sand: m = " + f.n(v.m) + " kg", "Sand: m = " + f.n(v.m) + " kg"), { a: "start", size: 12, halo: true }));
        return s;
      },
      2: (v, f) => { // açık yük vagonuna yağmur yağıyor
        const s = f.svg(340, 200), yz = 168, xv = 150;
        s.add(f.zemin("ray", 10, 330, yz), Mo45_damla(f, 20, 320, 14, 96, 26), f.nesne("wagon", xv - 70, yz - 52, 140, 52, ""),
          f.path(`M ${xv - 62} ${yz - 40} L ${xv + 62} ${yz - 40}`, "liq-edge"), f.arrow(xv + 80, yz - 30, xv + 120, yz - 30, "acc", 8),
          f.text(xv + 100, yz - 44, "v_0 = " + f.n(v.v0) + " m/s", { size: 12, halo: true }),
          f.text(14, 118, "M = " + f.n(v.M) + " kg", { a: "start", size: 12, halo: true }),
          f.text(326, 118, FC(f, f.n(v.t) + " dk: " + f.n(v.m) + " kg su", f.n(v.t) + " min: " + f.n(v.m) + " kg water", f.n(v.t) + " min: " + f.n(v.m) + " kg Wasser"), { a: "end", size: 12, halo: true }));
        return s;
      },
      3: (v, f) => { // kum yüklü vagonun tabanındaki delikten kum akıyor
        const s = f.svg(340, 200), yz = 168, xv = 140;
        s.add(f.zemin("ray", 10, 330, yz), f.nesne("wagon", xv - 60, yz - 56, 120, 56, ""), f.path(`M ${xv - 56} ${yz - 48} Q ${xv} ${yz - 70} ${xv + 56} ${yz - 48}`, "obj"),
          Mo45_noktalar(f, xv - 4, xv + 4, yz - 7, yz - 1, 4), f.circle(xv - 14, yz + 4, 1.4, "dot"), f.circle(xv - 30, yz + 3, 1.4, "dot"), f.circle(xv - 46, yz + 4, 1.4, "dot"),
          f.arrow(xv + 70, yz - 34, xv + 110, yz - 34, "acc", 8), f.text(xv + 90, yz - 48, "v_0 = " + f.n(v.v0) + " m/s", { size: 12, halo: true }),
          f.text(14, 20, FC(f, "vagon + kum: M = " + f.n(v.M) + " kg", "wagon + sand: M = " + f.n(v.M) + " kg", "Wagen + Sand: M = " + f.n(v.M) + " kg"), { a: "start", size: 12, halo: true }),
          f.text(14, 40, FC(f, "akan kum: m = " + f.n(v.m) + " kg", "leaked sand: m = " + f.n(v.m) + " kg", "ausgelaufen: m = " + f.n(v.m) + " kg"), { a: "start", size: 12, halo: true }));
        return s;
      },
      4: (v, f) => { // buzda kayan kızaktan torba geriye atılıyor (yere göre yatay hızı sıfır)
        const s = f.svg(340, 200), yz = 160, xk = 190;
        s.add(f.zemin("buz", 10, 330, yz), f.nesne("sled", xk - 40, yz - 24, 80, 24, ""), f.kisi(xk + 4, yz - 24, 54, -1),
          f.nesne("bag", 70, yz - 70, 26, 24, ""), f.dashed(98, yz - 58, 158, yz - 60), f.text(83, yz - 84, "m = " + f.n(v.m) + " kg", { size: 12, halo: true }),
          f.arrow(xk + 50, yz - 40, xk + 90, yz - 40, "acc", 8), f.text(xk + 70, yz - 54, "v_0 = " + f.n(v.v0) + " m/s", { size: 12, halo: true }),
          f.text(14, 20, FC(f, "kızak + kişi: M = " + f.n(v.M) + " kg", "sled + person: M = " + f.n(v.M) + " kg", "Schlitten + Person: M = " + f.n(v.M) + " kg"), { a: "start", size: 12, halo: true }),
          f.text(14, 40, FC(f, "torbanın yatay hızı: 0", "sack's horizontal velocity: 0", "Waagerechte Geschw. des Sacks: 0"), { a: "start", size: 12, halo: true }));
        return s;
      },
      5: (v, f) => { // köprüden akıntısız sudaki sala düşey atlayan kişi
        const s = f.svg(340, 200), yw = 160, xs = 200;
        s.add(f.su(10, 330, yw), f.rect(10, 30, 120, 12, "obj"), f.line(30, 42, 30, yw, "ln thick"), f.line(110, 42, 110, yw, "ln thick"),
          f.text(70, 18, FC(f, "köprü", "bridge", "Brücke"), { cls: "b", halo: true }),
          f.circle(xs - 70, 60, 6, "obj"), f.line(xs - 70, 66, xs - 70, 84), f.line(xs - 70, 84, xs - 76, 98), f.line(xs - 70, 84, xs - 64, 98), f.line(xs - 70, 72, xs - 78, 64), f.line(xs - 70, 72, xs - 62, 64),
          f.arrow(xs - 56, 70, xs - 56, 110, "acc", 8), f.text(xs - 48, 50, FC(f, "düşey düşüyor", "falls vertically", "fällt senkrecht"), { a: "start", size: 12, halo: true }),
          f.rect(xs - 46, yw - 12, 120, 12, "obj", 2), f.line(xs - 26, yw - 12, xs - 26, yw, "thin"), f.line(xs - 6, yw - 12, xs - 6, yw, "thin"), f.line(xs + 14, yw - 12, xs + 14, yw, "thin"), f.line(xs + 34, yw - 12, xs + 34, yw, "thin"),
          f.arrow(xs + 82, yw - 6, xs + 122, yw - 6, "acc", 8),
          f.text(14, 182, "M = " + f.n(v.M) + " kg", { a: "start", size: 12, halo: true }),
          f.text(326, 182, FC(f, "önce " + f.n(v.v0) + " m/s, sonra " + f.n(v.v) + " m/s", "before " + f.n(v.v0) + " m/s, after " + f.n(v.v) + " m/s", "vorher " + f.n(v.v0) + " m/s, nachher " + f.n(v.v) + " m/s"), { a: "end", size: 12, halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-kum-arabasi-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-kum-arabasi",
      type: "yazili",
      parts: [
        P("m/s", "v", 2, ["Kum döküldükten sonra vagonun sürati kaç m/s olur?", "What is the speed of the wagon after the sand has been loaded, in m/s?", "Wie groß ist die Geschwindigkeit des Wagens, nachdem der Sand eingefüllt ist, in m/s?"],
          ["Kum düşey düştüğü için yatay momentum getirmez; yatayda dış kuvvet yok ⇒ yatay momentum korunur: M·v<sub>0</sub> = (M + m)·v ⇒ v = {M} · {v0} / ({M} + {m}) = {=M*v0} / {=M+m} = {v:2} m/s.",
            "The sand falls vertically, so it brings no horizontal momentum; there is no horizontal external force ⇒ horizontal momentum is conserved: M·v<sub>0</sub> = (M + m)·v ⇒ v = {M} · {v0} / ({M} + {m}) = {=M*v0} / {=M+m} = {v:2} m/s.",
            "Der Sand fällt senkrecht und bringt keinen waagerechten Impuls mit; waagerecht wirkt keine äußere Kraft ⇒ der waagerechte Impuls bleibt erhalten: M·v<sub>0</sub> = (M + m)·v ⇒ v = {M} · {v0} / ({M} + {m}) = {=M*v0} / {=M+m} = {v:2} m/s."]),
        P("kJ", "dK", 2, ["Bu sırada sistemin kinetik enerjisi kaç kJ azalır?", "By how many kJ does the kinetic energy of the system decrease meanwhile, in kJ?", "Um wie viele kJ nimmt dabei die kinetische Energie des Systems ab?"],
          ["Önce: E<sub>1</sub> = ½·M·v<sub>0</sub>² = ½ · {M} · {v0}² = {=M*v0*v0/2000:2} kJ. Sonra: E<sub>2</sub> = ½·(M + m)·v² = ½ · {=M+m} · {v:4}² = {=(M+m)*v*v/2000:2} kJ. Azalma: {dK:2} kJ (kum ile vagon arasındaki sürtünmeyle ısıya dönüşür).",
            "Before: E<sub>1</sub> = ½·M·v<sub>0</sub>² = ½ · {M} · {v0}² = {=M*v0*v0/2000:2} kJ. After: E<sub>2</sub> = ½·(M + m)·v² = ½ · {=M+m} · {v:4}² = {=(M+m)*v*v/2000:2} kJ. Decrease: {dK:2} kJ (turned into heat by friction between sand and wagon).",
            "Vorher: E<sub>1</sub> = ½·M·v<sub>0</sub>² = ½ · {M} · {v0}² = {=M*v0*v0/2000:2} kJ. Nachher: E<sub>2</sub> = ½·(M + m)·v² = ½ · {=M+m} · {v:4}² = {=(M+m)*v*v/2000:2} kJ. Abnahme: {dK:2} kJ (durch Reibung zwischen Sand und Wagen in Wärme umgewandelt)."]),
      ],
      scenarios: [
        { // k1: silodan maden vagonuna düşey kum — son sürat ve kinetik enerji kaybı
          vars: { M: { values: [2000, 3000, 4000] }, v0: { values: [2, 3, 4] }, m: { values: [500, 1000, 1500] }, v: "M * v0 / (M + m)", dK: "(M * v0 * v0 - (M + m) * v * v) / 2000" },
          figure: figs[1],
          text: X((w) => w("Kütlesi M = {M} kg olan boş bir maden vagonu, yatay raylarda v<sub>0</sub> = {v0} m/s süratle serbestçe ilerlerken bir silonun altından geçiyor ve bu sırada siloda düşey olarak m = {m} kg kum dökülüyor. (Rayların sürtünmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "An empty mine wagon of mass M = {M} kg rolls freely on level rails at v<sub>0</sub> = {v0} m/s and passes under a hopper, which drops m = {m} kg of sand vertically into it. (Neglect friction on the rails.) Answer the questions below.",
            "Ein leerer Grubenwagen der Masse M = {M} kg rollt frei mit v<sub>0</sub> = {v0} m/s auf waagerechten Schienen und fährt unter einem Silo hindurch, aus dem dabei m = {m} kg Sand senkrecht hineinfallen. (Reibung auf den Schienen vernachlässigen.) Beantworte die folgenden Fragen.")),
        },
        { // k2: açık yük vagonuna yağmur — son sürat ve vagona etkiyen ortalama yatay kuvvet
          vars: { M: { values: [8000, 10000, 12000] }, v0: { values: [2, 3, 4] }, m: { values: [400, 500, 800] }, t: { values: [5, 10] }, v: "M * v0 / (M + m)", F: "M * (v0 - v) / (60 * t)" },
          figure: figs[2],
          text: X((w) => w("Kütlesi M = {M} kg olan üstü açık bir yük vagonu, yatay raylarda v<sub>0</sub> = {v0} m/s süratle serbestçe ilerlerken rüzgârsız bir sağanak başlıyor. Düşey yağan yağmurdan t = {t} dakikada vagonun içinde m = {m} kg su birikiyor; su vagonla birlikte hareket ediyor. (Rayların sürtünmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "An open freight wagon of mass M = {M} kg rolls freely on level rails at v<sub>0</sub> = {v0} m/s when a windless downpour begins. In t = {t} minutes the vertically falling rain collects m = {m} kg of water in the wagon; the water moves along with the wagon. (Neglect friction on the rails.) Answer the questions below.",
            "Ein offener Güterwagen der Masse M = {M} kg rollt frei mit v<sub>0</sub> = {v0} m/s auf waagerechten Schienen, als ein windstiller Platzregen einsetzt. In t = {t} Minuten sammeln sich durch den senkrecht fallenden Regen m = {m} kg Wasser im Wagen; das Wasser bewegt sich mit dem Wagen. (Reibung auf den Schienen vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v", 3, ["Bu sürenin sonunda vagonun sürati kaç m/s olur?", "What is the speed of the wagon at the end of this time, in m/s?", "Wie groß ist die Geschwindigkeit des Wagens am Ende dieser Zeit, in m/s?"],
              ["Yağmurun yatay momentumu yok; yatayda dış kuvvet yok: M·v<sub>0</sub> = (M + m)·v ⇒ v = {M} · {v0} / {=M+m} = {v:3} m/s.",
                "The rain has no horizontal momentum, and there is no horizontal external force: M·v<sub>0</sub> = (M + m)·v ⇒ v = {M} · {v0} / {=M+m} = {v:3} m/s.",
                "Der Regen hat keinen waagerechten Impuls, und waagerecht wirkt keine äußere Kraft: M·v<sub>0</sub> = (M + m)·v ⇒ v = {M} · {v0} / {=M+m} = {v:3} m/s."]),
            P("N", "F", 2, ["Bu süre boyunca biriken suyun vagona uyguladığı ortalama yatay kuvvet kaç N'dur?", "What is the average horizontal force that the collected water exerts on the wagon during this time, in N?", "Wie groß ist die mittlere waagerechte Kraft, die das gesammelte Wasser in dieser Zeit auf den Wagen ausübt, in N?"],
              ["Vagonun (suyu saymadan) momentum değişimi: Δp = M·(v − v<sub>0</sub>) = {M} · ({v:3} − {v0}) = −{=M*(v0-v):1} kg·m/s. Bu değişimi su yaptı: F<sub>ort</sub> = |Δp| / Δt = {=M*(v0-v):1} / ({t} · 60) = {F:2} N (harekete ters yönde).",
                "Change of momentum of the wagon (not counting the water): Δp = M·(v − v<sub>0</sub>) = {M} · ({v:3} − {v0}) = −{=M*(v0-v):1} kg·m/s. The water caused this change: F<sub>avg</sub> = |Δp| / Δt = {=M*(v0-v):1} / ({t} · 60) = {F:2} N (opposite to the motion).",
                "Impulsänderung des Wagens (ohne Wasser): Δp = M·(v − v<sub>0</sub>) = {M} · ({v:3} − {v0}) = −{=M*(v0-v):1} kg·m/s. Diese Änderung bewirkte das Wasser: F<sub>m</sub> = |Δp| / Δt = {=M*(v0-v):1} / ({t} · 60) = {F:2} N (entgegen der Bewegung)."]),
          ],
        },
        { // k3: kütle çıkışı — tabandan düşey akan kum: sürat değişmez, vagonun momentumu azalır
          vars: { M: { values: [800, 1000, 1200] }, v0: { values: [2, 3, 4] }, m: { values: [100, 200, 300] }, v: "v0", p: "(M - m) * v0" },
          figure: figs[3],
          text: X((w) => w("Toplam kütlesi M = {M} kg olan kum yüklü bir vagon yatay raylarda v<sub>0</sub> = {v0} m/s süratle serbestçe ilerliyor. Vagonun tabanındaki bir delikten kum akmaya başlıyor; kum vagona göre düşey olarak aşağı düşüyor. Bir süre sonra toplam m = {m} kg kum akmış oluyor. (Rayların sürtünmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "A wagon loaded with sand, of total mass M = {M} kg, rolls freely on level rails at v<sub>0</sub> = {v0} m/s. Sand starts to leak through a hole in the floor of the wagon; relative to the wagon it falls straight down. After a while a total of m = {m} kg of sand has leaked out. (Neglect friction on the rails.) Answer the questions below.",
            "Ein mit Sand beladener Wagen der Gesamtmasse M = {M} kg rollt frei mit v<sub>0</sub> = {v0} m/s auf waagerechten Schienen. Durch ein Loch im Wagenboden beginnt Sand auszulaufen; relativ zum Wagen fällt er senkrecht nach unten. Nach einiger Zeit sind insgesamt m = {m} kg Sand ausgelaufen. (Reibung auf den Schienen vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v", 1, ["Kum aktıktan sonra vagonun sürati kaç m/s'dir?", "What is the speed of the wagon after the sand has leaked out, in m/s?", "Wie groß ist die Geschwindigkeit des Wagens, nachdem der Sand ausgelaufen ist, in m/s?"],
              ["Akan kum vagondan ayrılırken vagonla aynı yatay hıza sahiptir; ayrılması vagona yatay kuvvet uygulamaz. Kum ve vagon için: M·v<sub>0</sub> = m·v<sub>0</sub> + (M − m)·v ⇒ v = v<sub>0</sub> = {v:1} m/s. Sürat değişmez.",
                "As the sand leaves, it has the same horizontal velocity as the wagon; leaving exerts no horizontal force on the wagon. For sand and wagon: M·v<sub>0</sub> = m·v<sub>0</sub> + (M − m)·v ⇒ v = v<sub>0</sub> = {v:1} m/s. The speed does not change.",
                "Beim Austreten hat der Sand dieselbe waagerechte Geschwindigkeit wie der Wagen; sein Austreten übt keine waagerechte Kraft auf den Wagen aus. Für Sand und Wagen: M·v<sub>0</sub> = m·v<sub>0</sub> + (M − m)·v ⇒ v = v<sub>0</sub> = {v:1} m/s. Die Geschwindigkeit ändert sich nicht."]),
            P("kg·m/s", "p", 0, ["Kum aktıktan sonra vagonun (içinde kalan kumla birlikte) momentumu kaç kg·m/s'dir?", "What is the momentum of the wagon (with the sand still in it) after the leak, in kg·m/s?", "Wie groß ist der Impuls des Wagens (mit dem restlichen Sand) nach dem Auslaufen, in kg·m/s?"],
              ["p = (M − m)·v = ({M} − {m}) · {v0} = {p:0} kg·m/s. Momentum {=m*v0:0} kg·m/s azalır; bu momentumu akan kum taşır.",
                "p = (M − m)·v = ({M} − {m}) · {v0} = {p:0} kg·m/s. The momentum drops by {=m*v0:0} kg·m/s; this momentum is carried away by the leaked sand.",
                "p = (M − m)·v = ({M} − {m}) · {v0} = {p:0} kg·m/s. Der Impuls nimmt um {=m*v0:0} kg·m/s ab; diesen Impuls trägt der ausgelaufene Sand fort."]),
          ],
        },
        { // k4: yük atma — torba yere göre yatay hızı sıfır olacak biçimde geriye atılıyor: kızak hızlanır
          vars: { M: { values: [60, 80, 100] }, m: { values: [5, 10, 15, 20] }, v0: { values: [2, 3, 4] }, v: "(M + m) * v0 / M", J: "m * v0" },
          figure: figs[4],
          text: X((w) => w("Donmuş bir gölde kızağıyla v<sub>0</sub> = {v0} m/s süratle kayan bir kişi, kızakta taşıdığı m = {m} kg kütleli bir torbayı geriye doğru fırlatıyor; torbanın yere göre yatay hızı sıfır oluyor ve torba düşey olarak buza düşüyor. Kızak ile kişinin toplam kütlesi M = {M} kg'dır. (Buzun sürtünmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "A person sliding across a frozen lake on a sled at v<sub>0</sub> = {v0} m/s throws a sack of mass m = {m} kg backward off the sled, so that the sack's horizontal velocity relative to the ground becomes zero and it drops straight down onto the ice. The sled and person together have mass M = {M} kg. (Neglect friction on the ice.) Answer the questions below.",
            "Eine Person, die auf einem Schlitten mit v<sub>0</sub> = {v0} m/s über einen zugefrorenen See gleitet, wirft einen Sack der Masse m = {m} kg nach hinten, sodass seine waagerechte Geschwindigkeit gegenüber dem Boden null wird und er senkrecht aufs Eis fällt. Schlitten und Person haben zusammen die Masse M = {M} kg. (Reibung auf dem Eis vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v", 2, ["Torba atıldıktan sonra kızağın sürati kaç m/s olur?", "What is the speed of the sled after the sack has been thrown, in m/s?", "Wie groß ist die Geschwindigkeit des Schlittens, nachdem der Sack geworfen wurde, in m/s?"],
              ["Yatay momentum korunur: (M + m)·v<sub>0</sub> = M·v + m·0 ⇒ v = ({M} + {m}) · {v0} / {M} = {v:2} m/s. Kızak hızlanır.",
                "Horizontal momentum is conserved: (M + m)·v<sub>0</sub> = M·v + m·0 ⇒ v = ({M} + {m}) · {v0} / {M} = {v:2} m/s. The sled speeds up.",
                "Der waagerechte Impuls bleibt erhalten: (M + m)·v<sub>0</sub> = M·v + m·0 ⇒ v = ({M} + {m}) · {v0} / {M} = {v:2} m/s. Der Schlitten wird schneller."]),
            P("N·s", "J", 1, ["Kişinin torbaya uyguladığı yatay itmenin (impulsun) büyüklüğü kaç N·s'dir?", "What is the magnitude of the horizontal impulse the person gives to the sack, in N·s?", "Wie groß ist der Betrag des waagerechten Kraftstoßes, den die Person dem Sack erteilt, in N·s?"],
              ["İtme torbanın momentum değişimine eşittir: J = m·(0 − v<sub>0</sub>) ⇒ |J| = {m} · {v0} = {J:1} N·s (geriye doğru). Kızağın momentum değişimi de M·(v − v<sub>0</sub>) = {=M*(v-v0):1} N·s'dir (ileri).",
                "The impulse equals the sack's change of momentum: J = m·(0 − v<sub>0</sub>) ⇒ |J| = {m} · {v0} = {J:1} N·s (backward). The sled's change of momentum is M·(v − v<sub>0</sub>) = {=M*(v-v0):1} N·s (forward).",
                "Der Kraftstoß ist gleich der Impulsänderung des Sacks: J = m·(0 − v<sub>0</sub>) ⇒ |J| = {m} · {v0} = {J:1} N·s (nach hinten). Die Impulsänderung des Schlittens ist M·(v − v<sub>0</sub>) = {=M*(v-v0):1} N·s (nach vorn)."]),
          ],
        },
        { // k5: ters — köprüden sala düşey atlayan kişi: sal yavaşlıyor; kişinin kütlesi ve kişiye verilen yatay itme
          vars: { p: { values: [1, 2, 3, 4, 5] }, M: "pick(p, 180, 200, 240, 210, 160)", m: "pick(p, 60, 50, 60, 70, 40)", v0: { values: [2, 2.4, 3] }, v: "M * v0 / (M + m)", J: "m * v" },
          figure: figs[5],
          text: X((w) => w("Akıntısız bir kanalda kütlesi M = {M} kg olan bir sal, v<sub>0</sub> = {v0} m/s süratle bir köprünün altından geçiyor. Köprüden bir kişi düşey olarak sala atlıyor ve salın üzerinde kalıyor; salın sürati v = {v} m/s'ye iniyor. (Suyun direncini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "On a canal without current a raft of mass M = {M} kg passes under a bridge at v<sub>0</sub> = {v0} m/s. A person drops vertically from the bridge onto the raft and stays on it; the raft's speed falls to v = {v} m/s. (Neglect the resistance of the water.) Answer the questions below.",
            "Auf einem Kanal ohne Strömung fährt ein Floß der Masse M = {M} kg mit v<sub>0</sub> = {v0} m/s unter einer Brücke hindurch. Eine Person springt senkrecht von der Brücke auf das Floß und bleibt darauf; die Geschwindigkeit des Floßes sinkt auf v = {v} m/s. (Den Wasserwiderstand vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("kg", "m", 1, ["Kişinin kütlesi kaç kg'dır?", "What is the mass of the person, in kg?", "Wie groß ist die Masse der Person in kg?"],
              ["Kişinin yatay momentumu sıfırdır: M·v<sub>0</sub> = (M + m)·v ⇒ m = M·(v<sub>0</sub> − v) / v = {M} · ({v0} − {v}) / {v} = {m:1} kg.",
                "The person has no horizontal momentum: M·v<sub>0</sub> = (M + m)·v ⇒ m = M·(v<sub>0</sub> − v) / v = {M} · ({v0} − {v}) / {v} = {m:1} kg.",
                "Die Person hat keinen waagerechten Impuls: M·v<sub>0</sub> = (M + m)·v ⇒ m = M·(v<sub>0</sub> − v) / v = {M} · ({v0} − {v}) / {v} = {m:1} kg."]),
            P("N·s", "J", 1, ["Salın kişiye uyguladığı yatay itmenin (impulsun) büyüklüğü kaç N·s'dir?", "What is the magnitude of the horizontal impulse the raft gives to the person, in N·s?", "Wie groß ist der Betrag des waagerechten Kraftstoßes, den das Floß der Person erteilt, in N·s?"],
              ["Kişinin yatay hızı 0'dan {v} m/s'ye çıkar: J = m·v = {m:1} · {v} = {J:1} N·s. Sala da aynı büyüklükte ters yönlü itme etkir: M·(v<sub>0</sub> − v) = {=M*(v0-v):1} N·s.",
                "The person's horizontal velocity rises from 0 to {v} m/s: J = m·v = {m:1} · {v} = {J:1} N·s. The raft receives an impulse of the same size in the opposite direction: M·(v<sub>0</sub> − v) = {=M*(v0-v):1} N·s.",
                "Die waagerechte Geschwindigkeit der Person steigt von 0 auf {v} m/s: J = m·v = {m:1} · {v} = {J:1} N·s. Das Floß erhält einen gleich großen, entgegengesetzten Kraftstoß: M·(v<sub>0</sub> − v) = {=M*(v0-v):1} N·s."]),
          ],
        },
      ],
    });
  }
})();
