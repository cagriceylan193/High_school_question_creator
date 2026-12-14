// FİZİK · cembersel (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-cembersel-donme-dolap-acik: düşey çemberde sabit süratle dönen yolcu — tepede/dipte tepki kuvveti, ağırlıksızlık hızı ----------
  { // aile cembersel-donme-dolap (g = 10 m/s², π ≈ 3; metinde belirtilir)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // C45_cember: düşey çember (kol çizgileri isteğe bağlı) + dönüş yönü oku (sağ üstte, saat yönünün tersi)
    const C45_cember = (f, cx, cy, R, kol, cls) => {
      let g = f.circle(cx, cy, R, cls || "ln");
      if (kol) for (let i = 0; i < kol; i++) { const a = (i * 2 * Math.PI) / kol; g += f.line(cx, cy, cx + R * Math.cos(a), cy + R * Math.sin(a), "thin"); }
      return g + f.circle(cx, cy, 4, "obj");
    };
    const C45_donus = (f, cx, cy, R, b1 = -0.25, b2 = -0.6) => { // saat yönünün tersine dönüş oku: b1·π'den b2·π'ye yay, uçta ok
      const P = (a) => [cx + R * Math.cos(a * Math.PI), cy + R * Math.sin(a * Math.PI)], [x1, y1] = P(b1), [x2, y2] = P(b2), [xq, yq] = P(b2 + 0.06);
      return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`, "ln") + f.arrow(xq, yq, x2, y2, "ln", 8);
    };
    const C45_kabin = (f, x, y, cls) => f.line(x, y, x, y + 3) + f.rect(x - 7, y + 3, 14, 10, cls || "obj", 2);
    const C45_dolap = (f, cx, cy, R, yz) => { // dönme dolap: tekerlek, 8 kabin, A ayak, zemin
      let g = f.line(cx, cy, cx - 0.45 * (yz - cy), yz, "ln thick") + f.line(cx, cy, cx + 0.45 * (yz - cy), yz, "ln thick") + C45_cember(f, cx, cy, R, 8);
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g += C45_kabin(f, cx + R * Math.cos(a), cy + R * Math.sin(a), i === 2 || i === 6 ? "thead" : "obj"); }
      return g + f.ground(cx - R - 10, cx + R + 10, yz);
    };
    const figs = {
      1: (v, f) => { // dönme dolap: r, T; tepe ve dip kabinleri
        const s = f.svg(340, 220), cx = 110, cy = 100, R = 78;
        s.add(C45_dolap(f, cx, cy, R, 206), C45_donus(f, cx, cy, R + 14),
          f.text(cx + 16, cy - R + 8, FC(f, "en üst nokta", "top point", "höchster Punkt"), { a: "start", size: 12, halo: true }),
          f.text(cx + 16, cy + R + 8, FC(f, "en alt nokta", "lowest point", "tiefster Punkt"), { a: "start", size: 12, halo: true }),
          f.text(cx + R / 2, cy - 9, "r = " + f.n(v.r) + " m", { size: 12, halo: true }),
          f.text(214, 70, "T = " + f.n(v.T) + " s", { a: "start", halo: true }), f.text(214, 92, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
          f.text(214, 128, "N_1 = ?", { a: "start", cls: "b", halo: true }), f.text(214, 150, "N_2 = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
      2: (v, f) => { // akrobasi uçağı düşey çember (looping); tepede pilot ağırlıksız
        const s = f.svg(340, 220), cx = 130, cy = 120, R = 78, yt = cy - R;
        // uçak tepede, sırt üstü (kokpit merkeze doğru), sola uçuyor
        const ucak = f.path(`M ${cx - 20} ${yt} L ${cx + 18} ${yt}`, "ln thick") + f.path(`M ${cx - 20} ${yt} Q ${cx - 24} ${yt + 2} ${cx - 20} ${yt + 4}`, "ln") +
          f.path(`M ${cx - 8} ${yt + 1} Q ${cx - 2} ${yt + 9} ${cx + 4} ${yt + 1}`, "obj") + f.line(cx - 4, yt - 5, cx + 4, yt + 5, "ln thick") +
          f.path(`M ${cx + 14} ${yt} L ${cx + 20} ${yt - 9} L ${cx + 20} ${yt}`, "obj");
        s.add(f.circle(cx, cy, R, "dash"), f.circle(cx, cy, 3, "dot"), f.line(cx, cy, cx, cy + R, "thin"), f.text(cx + 8, cy + R / 2, "r = " + f.n(v.r) + " m", { a: "start", size: 12, halo: true }),
          C45_donus(f, cx, cy, R + 10, 0.45, 0.1), ucak, f.arrow(cx - 26, yt - 12, cx - 66, yt - 12, "acc", 8), f.text(cx - 46, yt - 26, "v = ?", { cls: "b", halo: true }),
          f.ground(20, 320, 210),
          f.text(236, 44, FC(f, "tepede:", "at the top:", "oben:"), { a: "start", size: 12, halo: true }), f.text(236, 62, FC(f, "pilot ağırlıksız", "pilot weightless", "Pilot schwerelos"), { a: "start", size: 12, halo: true }),
          f.text(236, 140, "T = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
      3: (v, f) => { // dönme dolapta baskül: tepede okunan değer verilmiş
        const s = f.svg(340, 220), cx = 86, cy = 104, R = 66, ix = 196, iy = 30, iw = 132, ih = 150;
        s.add(C45_dolap(f, cx, cy, R, 200), f.text(cx + R / 2, cy - 9, "r = " + f.n(v.r) + " m", { size: 12, halo: true }),
          f.line(cx + 7, cy - R + 3, ix, iy, "dash"), f.line(cx + 7, cy - R + 13, ix, iy + ih, "dash"),
          f.rect(ix, iy, iw, ih, "ln", 6), f.text(ix + iw / 2, iy - 12, FC(f, "en üst noktada", "at the top point", "am höchsten Punkt"), { size: 12, halo: true }),
          f.rect(ix + 36, iy + ih - 22, 58, 12, "obj", 2), f.kisi(ix + 65, iy + ih - 22, 70, 1), f.ground(ix + 4, ix + iw - 4, iy + ih - 10),
          f.rect(ix + 98, iy + ih - 48, 30, 18, "thead", 3), f.line(ix + 94, iy + ih - 16, ix + 104, iy + ih - 30, "thin"),
          f.text(ix + 113, iy + ih - 39, f.n(v.Nt) + " N", { size: 11, cls: "b" }), f.text(ix + 10, iy + 18, "m = " + f.n(v.m) + " kg", { a: "start", size: 12, halo: true }));
        return s;
      },
      4: (v, f) => { // ölüm küresi: kürenin içinde tepede baş aşağı motosiklet
        const s = f.svg(340, 220), cx = 120, cy = 104, R = 84, yt = cy - R;
        const bisiklet = f.circle(cx - 14, yt + 8, 7, "obj") + f.circle(cx + 14, yt + 8, 7, "obj") + f.path(`M ${cx - 14} ${yt + 8} L ${cx - 4} ${yt + 17} L ${cx + 10} ${yt + 17} L ${cx + 14} ${yt + 8}`, "ln thick") +
          f.circle(cx + 2, yt + 26, 4, "obj") + f.line(cx + 2, yt + 22, cx + 6, yt + 17);
        s.add(f.circle(cx, cy, R, "ln"), f.path(`M ${cx} ${yt} A 44 ${R} 0 0 0 ${cx} ${cy + R}`, "thin"), f.path(`M ${cx} ${yt} A 44 ${R} 0 0 1 ${cx} ${cy + R}`, "thin"),
          f.path(`M ${cx - R} ${cy} A ${R} 22 0 0 0 ${cx + R} ${cy}`, "thin"), f.circle(cx, cy, 3, "dot"), f.line(cx, cy, cx + R, cy, "thin"), f.text(cx + R / 2 + 4, cy - 10, "r = " + f.n(v.r) + " m", { size: 12, halo: true }),
          bisiklet, f.arrow(cx + 30, yt - 8, cx + 70, yt - 8, "acc", 8),
          f.line(cx - 40, cy + R - 8, cx - 58, 206, "ln thick"), f.line(cx + 40, cy + R - 8, cx + 58, 206, "ln thick"), f.ground(30, 210, 206),
          f.text(226, 30, "v = " + f.n(v.v) + " m/s", { a: "start", halo: true }), f.text(226, 52, "M = " + f.n(v.M) + " kg", { a: "start", halo: true }),
          f.text(226, 120, "N = ?", { a: "start", cls: "b", halo: true }), f.text(226, 142, "v_{min} = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
      5: (v, f) => { // dönen kollu oyuncak (ranger): kabin tepede, yolcu baş aşağı
        const s = f.svg(340, 220), cx = 120, cy = 106, L = 80;
        s.add(f.line(cx, cy, cx - 46, 206, "ln thick"), f.line(cx, cy, cx + 46, 206, "ln thick"), f.ground(40, 200, 206),
          f.line(cx, cy - L, cx, cy + 50, "ln thick"), f.rect(cx - 12, cy + 50, 24, 20, "obj", 2), f.rect(cx - 15, cy - L - 12, 30, 22, "thead", 4),
          f.circle(cx - 5, cy - L + 3, 3, "obj"), f.line(cx - 5, cy - L - 1, cx - 5, cy - L - 9), f.circle(cx + 6, cy - L + 3, 3, "obj"), f.line(cx + 6, cy - L - 1, cx + 6, cy - L - 9),
          f.circle(cx, cy, 5, "obj"), f.circle(cx, cy, 2, "dot"), C45_donus(f, cx, cy, 62, 0.1, -0.2),
          f.dimV(cx - 30, cy - L, cy, "r = " + f.n(v.r) + " m", true, true),
          f.text(214, 36, FC(f, "kol: " + f.n(v.n) + " tur/dk", "arm: " + f.n(v.n) + " rev/min", "Arm: " + f.n(v.n) + " U/min"), { a: "start", halo: true }),
          f.text(214, 58, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
          f.text(214, 120, "F_1 = ?", { a: "start", cls: "b", halo: true }), f.text(214, 142, "N_2 = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
    };
    const notTr = "(g = 10 m/s²; π ≈ 3 alınız.)", notEn = "(Take g = 10 m/s² and π ≈ 3.)", notDe = "(Setze g = 10 m/s² und π ≈ 3.)";
    QB.add({
      id: "fiz12-cembersel-donme-dolap-acik", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-donme-dolap",
      type: "yazili",
      parts: [
        P("N", "Nt", 1, ["Yolcu en üst noktadayken koltuğun yolcuya uyguladığı tepki kuvveti (N<sub>1</sub>) kaç N'dur?", "What is the normal force (N<sub>1</sub>) exerted by the seat on the passenger at the top point, in N?", "Wie groß ist die Normalkraft (N<sub>1</sub>) des Sitzes auf den Fahrgast am höchsten Punkt, in N?"],
          ["Sürat: v = 2πr/T = 2 · 3 · {r} / {T} = {v:3} m/s. Merkezcil ivme: a<sub>m</sub> = v²/r = {v:3}² / {r} = {a:4} m/s². En üst noktada ağırlık merkeze doğru (aşağı), tepki kuvveti yukarı: m·g − N<sub>1</sub> = m·a<sub>m</sub> ⇒ N<sub>1</sub> = m·(g − a<sub>m</sub>) = {m} · (10 − {a:4}) = {Nt:1} N.",
            "Speed: v = 2πr/T = 2 · 3 · {r} / {T} = {v:3} m/s. Centripetal acceleration: a<sub>c</sub> = v²/r = {v:3}² / {r} = {a:4} m/s². At the top the weight points toward the centre (down) and the normal force up: m·g − N<sub>1</sub> = m·a<sub>c</sub> ⇒ N<sub>1</sub> = m·(g − a<sub>c</sub>) = {m} · (10 − {a:4}) = {Nt:1} N.",
            "Geschwindigkeit: v = 2πr/T = 2 · 3 · {r} / {T} = {v:3} m/s. Zentripetalbeschleunigung: a<sub>Z</sub> = v²/r = {v:3}² / {r} = {a:4} m/s². Oben zeigt die Gewichtskraft zum Mittelpunkt (nach unten), die Normalkraft nach oben: m·g − N<sub>1</sub> = m·a<sub>Z</sub> ⇒ N<sub>1</sub> = m·(g − a<sub>Z</sub>) = {m} · (10 − {a:4}) = {Nt:1} N."]),
        P("N", "Nb", 1, ["Yolcu en alt noktadayken koltuğun yolcuya uyguladığı tepki kuvveti (N<sub>2</sub>) kaç N'dur?", "What is the normal force (N<sub>2</sub>) exerted by the seat on the passenger at the lowest point, in N?", "Wie groß ist die Normalkraft (N<sub>2</sub>) des Sitzes auf den Fahrgast am tiefsten Punkt, in N?"],
          ["En alt noktada tepki kuvveti merkeze doğru (yukarı), ağırlık aşağı: N<sub>2</sub> − m·g = m·a<sub>m</sub> ⇒ N<sub>2</sub> = m·(g + a<sub>m</sub>) = {m} · (10 + {a:4}) = {Nb:1} N. Yolcu dipte kendini {=Nb-Nt:1} N daha ağır hisseder.",
            "At the lowest point the normal force points toward the centre (up), the weight down: N<sub>2</sub> − m·g = m·a<sub>c</sub> ⇒ N<sub>2</sub> = m·(g + a<sub>c</sub>) = {m} · (10 + {a:4}) = {Nb:1} N. At the bottom the passenger feels {=Nb-Nt:1} N heavier than at the top.",
            "Am tiefsten Punkt zeigt die Normalkraft zum Mittelpunkt (nach oben), die Gewichtskraft nach unten: N<sub>2</sub> − m·g = m·a<sub>Z</sub> ⇒ N<sub>2</sub> = m·(g + a<sub>Z</sub>) = {m} · (10 + {a:4}) = {Nb:1} N. Unten fühlt sich der Fahrgast um {=Nb-Nt:1} N schwerer als oben."]),
      ],
      scenarios: [
        { // k1: dönme dolap — r ve T verilmiş; tepede ve dipte koltuğun tepki kuvveti
          vars: { r: { values: [15, 20, 25, 30] }, T: { values: [30, 40, 60] }, m: { values: [40, 50, 60, 70] }, v: "6 * r / T", a: "v * v / r", Nt: "m * (10 - a)", Nb: "m * (10 + a)" },
          where: ["a <= 1.2"], figure: figs[1],
          text: X((w) => w("Bir lunaparktaki dönme dolabın yarıçapı r = {r} m'dir. Dolap düşey düzlemde sabit süratle döner ve bir tam turu T = {T} s'de tamamlar. Kabinlerden birinde kütlesi m = {m} kg olan bir yolcu oturmaktadır. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "A Ferris wheel at an amusement park has radius r = {r} m. It turns at constant speed in a vertical plane and completes one revolution in T = {T} s. A passenger of mass m = {m} kg sits in one of the cabins. " + notEn + " Answer the questions below.",
            "Ein Riesenrad auf einem Rummelplatz hat den Radius r = {r} m. Es dreht sich mit konstanter Bahngeschwindigkeit in einer senkrechten Ebene und braucht für eine volle Umdrehung T = {T} s. In einer der Kabinen sitzt ein Fahrgast der Masse m = {m} kg. " + notDe + " Beantworte die folgenden Fragen.")),
        },
        { // k2: akrobasi uçağı loop — tepede pilot ağırlıksız: sürat √(g·r), sonra turun periyodu
          vars: { r: { values: [160, 250, 360, 490, 640] }, v: "sqrt(10 * r)", T: "6 * r / v" },
          figure: figs[2],
          text: X((w) => w("Bir akrobasi uçağı, yarıçapı r = {r} m olan düşey bir çember (looping) üzerinde sabit süratle uçuyor. Uçak çemberin en üst noktasından baş aşağı geçerken pilot kendini tam ağırlıksız hissediyor; yani koltuk pilota hiç kuvvet uygulamıyor. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "An aerobatic plane flies at constant speed around a vertical circle (a loop) of radius r = {r} m. As the plane passes upside down through the top of the circle, the pilot feels completely weightless; that is, the seat exerts no force on the pilot. " + notEn + " Answer the questions below.",
            "Ein Kunstflugzeug fliegt mit konstanter Bahngeschwindigkeit einen senkrechten Kreis (Looping) mit dem Radius r = {r} m. Während das Flugzeug kopfüber den höchsten Punkt durchfliegt, fühlt sich der Pilot völlig schwerelos; der Sitz übt also keine Kraft auf ihn aus. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v", 1, ["Uçağın sürati kaç m/s'dir?", "What is the speed of the plane, in m/s?", "Wie groß ist die Geschwindigkeit des Flugzeugs in m/s?"],
              ["En üst noktada koltuğun tepkisi sıfır olduğundan merkezcil kuvveti yalnız ağırlık sağlar: m·g = m·v²/r ⇒ v = √(g·r) = √(10 · {r}) = {v:1} m/s (≈ {=v*3.6:0} km/h).",
                "At the top the seat's normal force is zero, so the weight alone supplies the centripetal force: m·g = m·v²/r ⇒ v = √(g·r) = √(10 · {r}) = {v:1} m/s (≈ {=v*3.6:0} km/h).",
                "Oben ist die Normalkraft des Sitzes null, also liefert allein die Gewichtskraft die Zentripetalkraft: m·g = m·v²/r ⇒ v = √(g·r) = √(10 · {r}) = {v:1} m/s (≈ {=v*3.6:0} km/h)."]),
            P("s", "T", 1, ["Uçak looping'i bir tam tur kaç saniyede tamamlar?", "How many seconds does the plane need for one full loop?", "Wie viele Sekunden braucht das Flugzeug für einen vollen Looping?"],
              ["Sürat sabit olduğundan bir turda çevre kadar yol alınır: T = 2πr / v = 2 · 3 · {r} / {v:1} = {T:1} s.",
                "Since the speed is constant, one circumference is covered per loop: T = 2πr / v = 2 · 3 · {r} / {v:1} = {T:1} s.",
                "Da die Geschwindigkeit konstant ist, wird pro Looping ein Kreisumfang zurückgelegt: T = 2πr / v = 2 · 3 · {r} / {v:1} = {T:1} s."]),
          ],
        },
        { // k3: ters — dönme dolapta baskül tepede Nt gösteriyor; önce sürat, sonra dipte gösterilecek değer
          vars: { r: { values: [20, 40, 45, 50] }, a: { values: [0.4, 0.5, 0.8, 0.9] }, m: { values: [50, 60, 75] }, Nt: "m * (10 - a)", v: "sqrt(a * r)", Nb: "m * (10 + a)" },
          figure: figs[3],
          text: X((w) => w("Yarıçapı r = {r} m olan bir dönme dolap düşey düzlemde sabit süratle dönüyor. Kütlesi m = {m} kg olan bir yolcu, kabinin tabanına konmuş bir baskülün üzerinde duruyor. Kabin dolabın en üst noktasından geçerken baskül {Nt} N gösteriyor. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "A Ferris wheel of radius r = {r} m turns at constant speed in a vertical plane. A passenger of mass m = {m} kg stands on a bathroom scale placed on the floor of the cabin. As the cabin passes the top of the wheel, the scale reads {Nt} N. " + notEn + " Answer the questions below.",
            "Ein Riesenrad mit dem Radius r = {r} m dreht sich mit konstanter Bahngeschwindigkeit in einer senkrechten Ebene. Ein Fahrgast der Masse m = {m} kg steht auf einer Personenwaage am Kabinenboden. Als die Kabine den höchsten Punkt passiert, zeigt die Waage {Nt} N an. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "v", 2, ["Kabinin sürati kaç m/s'dir?", "What is the speed of the cabin, in m/s?", "Wie groß ist die Geschwindigkeit der Kabine in m/s?"],
              ["Baskülün gösterdiği değer tepki kuvvetidir. En üst noktada: m·g − N = m·a<sub>m</sub> ⇒ a<sub>m</sub> = g − N/m = 10 − {Nt} / {m} = {a} m/s². a<sub>m</sub> = v²/r ⇒ v = √(a<sub>m</sub>·r) = √({a} · {r}) = {v:2} m/s.",
                "The scale reading is the normal force. At the top: m·g − N = m·a<sub>c</sub> ⇒ a<sub>c</sub> = g − N/m = 10 − {Nt} / {m} = {a} m/s². a<sub>c</sub> = v²/r ⇒ v = √(a<sub>c</sub>·r) = √({a} · {r}) = {v:2} m/s.",
                "Die Anzeige der Waage ist die Normalkraft. Oben: m·g − N = m·a<sub>Z</sub> ⇒ a<sub>Z</sub> = g − N/m = 10 − {Nt} / {m} = {a} m/s². a<sub>Z</sub> = v²/r ⇒ v = √(a<sub>Z</sub>·r) = √({a} · {r}) = {v:2} m/s."]),
            P("N", "Nb", 0, ["Kabin en alt noktadan geçerken baskül kaç N gösterir?", "What does the scale read as the cabin passes the lowest point, in N?", "Was zeigt die Waage an, wenn die Kabine den tiefsten Punkt passiert, in N?"],
              ["Sürat sabit olduğundan merkezcil ivme dipte de {a} m/s²'dir. En alt noktada: N − m·g = m·a<sub>m</sub> ⇒ N = m·(g + a<sub>m</sub>) = {m} · (10 + {a}) = {Nb:0} N.",
                "The speed is constant, so the centripetal acceleration at the bottom is also {a} m/s². At the lowest point: N − m·g = m·a<sub>c</sub> ⇒ N = m·(g + a<sub>c</sub>) = {m} · (10 + {a}) = {Nb:0} N.",
                "Die Geschwindigkeit ist konstant, also beträgt die Zentripetalbeschleunigung auch unten {a} m/s². Am tiefsten Punkt: N − m·g = m·a<sub>Z</sub> ⇒ N = m·(g + a<sub>Z</sub>) = {m} · (10 + {a}) = {Nb:0} N."]),
          ],
        },
        { // k4: ölüm küresi — kürenin içinde tepede baş aşağı motosiklet; tepki kuvveti aşağı; en küçük sürat
          vars: { r: { values: [2.5, 3, 3.5, 4] }, v: { values: [8, 9, 10, 12] }, M: { values: [180, 200, 220, 250] }, a: "v * v / r", N: "M * (a - 10)", vmin: "sqrt(10 * r)" },
          where: ["a >= 15", "a <= 35"], figure: figs[4],
          text: X((w) => w("Bir sirk gösterisinde motosikletli bir sürücü, yarıçapı r = {r} m olan tel kafes bir kürenin (ölüm küresi) içinde düşey bir çember üzerinde sabit v = {v} m/s süratle dönüyor. Motosiklet ile sürücünün toplam kütlesi M = {M} kg'dır. Çemberin en üst noktasında motosiklet baş aşağıdır. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "In a circus act a motorcyclist rides around a vertical circle inside a wire-mesh sphere (globe of death) of radius r = {r} m at a constant speed v = {v} m/s. The motorcycle and rider have a total mass M = {M} kg. At the top of the circle the motorcycle is upside down. " + notEn + " Answer the questions below.",
            "Bei einer Zirkusnummer fährt ein Motorradfahrer in einer Gitterkugel (Todeskugel) mit dem Radius r = {r} m auf einem senkrechten Kreis mit der konstanten Geschwindigkeit v = {v} m/s. Motorrad und Fahrer haben zusammen die Masse M = {M} kg. Am höchsten Punkt des Kreises fährt das Motorrad kopfüber. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "N", 0, ["En üst noktada kürenin motosiklete uyguladığı tepki kuvveti kaç N'dur?", "What normal force does the sphere exert on the motorcycle at the top point, in N?", "Welche Normalkraft übt die Kugel am höchsten Punkt auf das Motorrad aus, in N?"],
              ["Merkezcil ivme: a<sub>m</sub> = v²/r = {v}² / {r} = {a:3} m/s². Tepede hem ağırlık hem tepki kuvveti merkeze doğru (aşağı): N + M·g = M·a<sub>m</sub> ⇒ N = M·(a<sub>m</sub> − g) = {M} · ({a:3} − 10) = {N:0} N.",
                "Centripetal acceleration: a<sub>c</sub> = v²/r = {v}² / {r} = {a:3} m/s². At the top both the weight and the normal force point toward the centre (down): N + M·g = M·a<sub>c</sub> ⇒ N = M·(a<sub>c</sub> − g) = {M} · ({a:3} − 10) = {N:0} N.",
                "Zentripetalbeschleunigung: a<sub>Z</sub> = v²/r = {v}² / {r} = {a:3} m/s². Oben zeigen Gewichtskraft und Normalkraft zum Mittelpunkt (nach unten): N + M·g = M·a<sub>Z</sub> ⇒ N = M·(a<sub>Z</sub> − g) = {M} · ({a:3} − 10) = {N:0} N."]),
            P("m/s", "vmin", 2, ["Motosikletin en üst noktada küreden ayrılmadan geçebilmesi için en küçük sürati kaç m/s olmalıdır?", "What is the minimum speed the motorcycle must have at the top so that it stays in contact with the sphere, in m/s?", "Welche Mindestgeschwindigkeit muss das Motorrad oben haben, damit es den Kontakt zur Kugel nicht verliert, in m/s?"],
              ["En küçük süratte tepki kuvveti sıfıra iner ve merkezcil kuvveti yalnız ağırlık sağlar: M·g = M·v<sub>min</sub>²/r ⇒ v<sub>min</sub> = √(g·r) = √(10 · {r}) = {vmin:2} m/s.",
                "At the minimum speed the normal force drops to zero and the weight alone supplies the centripetal force: M·g = M·v<sub>min</sub>²/r ⇒ v<sub>min</sub> = √(g·r) = √(10 · {r}) = {vmin:2} m/s.",
                "Bei der Mindestgeschwindigkeit wird die Normalkraft null und allein die Gewichtskraft liefert die Zentripetalkraft: M·g = M·v<sub>min</sub>²/r ⇒ v<sub>min</sub> = √(g·r) = √(10 · {r}) = {vmin:2} m/s."]),
          ],
        },
        { // k5: dönen kollu oyuncak — kol n tur/dk; tepede yolcu baş aşağı, omuz barı aşağı iter; dipte koltuk
          vars: { r: { values: [9, 10, 12] }, n: { values: [10, 12] }, m: { values: [50, 60, 70] }, w: "n / 10", a: "w * w * r", F: "m * (a - 10)", Nb: "m * (10 + a)" },
          where: ["a >= 12", "a <= 20"], figure: figs[5],
          text: X((w) => w("Bir lunaparktaki oyuncakta, yolcu kabini düşey düzlemde dönen uzun bir kolun ucuna bağlıdır. Kabinin dönme eksenine uzaklığı r = {r} m'dir ve kol sabit hızla dakikada {n} tur atar. Kütlesi m = {m} kg olan bir yolcu, kabin en üst noktadayken baş aşağı durur ve onu yalnız omuz barı ile koltuk tutar. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "In an amusement-park ride, the passenger cabin is attached to the end of a long arm turning in a vertical plane. The cabin is r = {r} m from the rotation axis and the arm makes {n} revolutions per minute at constant rate. A passenger of mass m = {m} kg is upside down when the cabin is at the top and is held there only by the shoulder bar and the seat. " + notEn + " Answer the questions below.",
            "Bei einem Fahrgeschäft auf dem Rummelplatz hängt die Fahrgastkabine am Ende eines langen Arms, der sich in einer senkrechten Ebene dreht. Die Kabine ist r = {r} m von der Drehachse entfernt, und der Arm macht gleichmäßig {n} Umdrehungen pro Minute. Ein Fahrgast der Masse m = {m} kg hängt oben kopfüber und wird nur vom Schulterbügel und vom Sitz gehalten. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "F", 0, ["Kabin en üst noktadayken omuz barı ile koltuğun yolcuya uyguladığı toplam kuvvet (F<sub>1</sub>) kaç N'dur?", "When the cabin is at the top, what total force (F<sub>1</sub>) do the shoulder bar and the seat exert on the passenger, in N?", "Welche Gesamtkraft (F<sub>1</sub>) üben Schulterbügel und Sitz auf den Fahrgast aus, wenn die Kabine oben ist, in N?"],
              ["Açısal hız: ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s. Merkezcil ivme: a<sub>m</sub> = ω²·r = {w}² · {r} = {a:2} m/s² (g'den büyük). Tepede merkez aşağıdadır; ağırlık ve F<sub>1</sub> aşağı yönlüdür: F<sub>1</sub> + m·g = m·a<sub>m</sub> ⇒ F<sub>1</sub> = m·(a<sub>m</sub> − g) = {m} · ({a:2} − 10) = {F:0} N.",
                "Angular speed: ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s. Centripetal acceleration: a<sub>c</sub> = ω²·r = {w}² · {r} = {a:2} m/s² (larger than g). At the top the centre is below; the weight and F<sub>1</sub> both point down: F<sub>1</sub> + m·g = m·a<sub>c</sub> ⇒ F<sub>1</sub> = m·(a<sub>c</sub> − g) = {m} · ({a:2} − 10) = {F:0} N.",
                "Winkelgeschwindigkeit: ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s. Zentripetalbeschleunigung: a<sub>Z</sub> = ω²·r = {w}² · {r} = {a:2} m/s² (größer als g). Oben liegt der Mittelpunkt unten; Gewichtskraft und F<sub>1</sub> zeigen nach unten: F<sub>1</sub> + m·g = m·a<sub>Z</sub> ⇒ F<sub>1</sub> = m·(a<sub>Z</sub> − g) = {m} · ({a:2} − 10) = {F:0} N."]),
            P("N", "Nb", 0, ["Kabin en alt noktadayken koltuğun yolcuya uyguladığı tepki kuvveti (N<sub>2</sub>) kaç N'dur?", "When the cabin is at the lowest point, what normal force (N<sub>2</sub>) does the seat exert on the passenger, in N?", "Welche Normalkraft (N<sub>2</sub>) übt der Sitz auf den Fahrgast aus, wenn die Kabine unten ist, in N?"],
              ["Dipte merkez yukarıdadır; tepki kuvveti yukarı, ağırlık aşağı: N<sub>2</sub> − m·g = m·a<sub>m</sub> ⇒ N<sub>2</sub> = m·(g + a<sub>m</sub>) = {m} · (10 + {a:2}) = {Nb:0} N.",
                "At the bottom the centre is above; the normal force points up, the weight down: N<sub>2</sub> − m·g = m·a<sub>c</sub> ⇒ N<sub>2</sub> = m·(g + a<sub>c</sub>) = {m} · (10 + {a:2}) = {Nb:0} N.",
                "Unten liegt der Mittelpunkt oben; die Normalkraft zeigt nach oben, die Gewichtskraft nach unten: N<sub>2</sub> − m·g = m·a<sub>Z</sub> ⇒ N<sub>2</sub> = m·(g + a<sub>Z</sub>) = {m} · (10 + {a:2}) = {Nb:0} N."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-donen-platform-acik: dönen tabla/platformda kaymadan duran cisim — statik sürtünme merkezcil kuvveti sağlar ----------
  { // aile cembersel-donen-platform (g = 10 m/s², π ≈ 3; metinde belirtilir)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const C45_disk = (f, cx, cy, R, cls) => f.circle(cx, cy, R, cls || "obj") + f.circle(cx, cy, 4, "obj") + f.circle(cx, cy, 1.5, "dot");
    const C45_ok = (f, cx, cy, R) => { // üstten görünüşte saat yönünün tersine dönüş oku
      const P = (a) => [cx + R * Math.cos(a * Math.PI), cy + R * Math.sin(a * Math.PI)], [x1, y1] = P(-0.15), [x2, y2] = P(-0.45), [xq, yq] = P(-0.39);
      return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`, "ln") + f.arrow(xq, yq, x2, y2, "ln", 8);
    };
    const C45_platform = (f, cx, y, rx) => f.path(`M ${cx - rx} ${y} A ${rx} ${rx / 5} 0 0 0 ${cx + rx} ${y}`, "ln") + f.path(`M ${cx - rx} ${y} A ${rx} ${rx / 5} 0 0 1 ${cx + rx} ${y}`, "ln") +
      f.path(`M ${cx - rx} ${y} L ${cx - rx} ${y + 8} A ${rx} ${rx / 5} 0 0 0 ${cx + rx} ${y + 8} L ${cx + rx} ${y}`, "ln");
    const figs = {
      1: (v, f) => { // pikap üstten: plak ve madeni para
        const s = f.svg(340, 200), cx = 120, cy = 100, R = 76, px = cx + (v.r / 15) * R * 0.9;
        s.add(f.rect(20, 14, 260, 176, "ln", 8), C45_disk(f, cx, cy, R), f.circle(cx, cy, R * 0.32, "thin"), C45_ok(f, cx, cy, R + 8),
          f.line(250, 30, 246, 120, "ln thick"), f.circle(250, 30, 8, "obj"), f.rect(240, 118, 12, 10, "obj", 2),
          f.circle(px, cy, 7, "thead"), f.circle(px, cy, 7, "ln"), f.text(px, cy - 16, FC(f, "para", "coin", "Münze"), { size: 12, halo: true }),
          f.dimH(cx, px, cy + 18, "r = " + f.n(v.r) + " cm", true, true),
          f.text(292, 60, "μ_s = " + f.n(v.mu), { a: "start", size: 12, halo: true }), f.text(292, 150, "ω = ?", { a: "start", cls: "b", size: 12, halo: true }));
        return s;
      },
      2: (v, f) => { // dönen disk oyunu (yandan): kişi oturuyor, uzaklık sorulan
        const s = f.svg(340, 210), cx = 160, y = 120, rx = 140, xk = cx + 0.62 * rx;
        s.add(C45_platform(f, cx, y, rx), f.rect(cx - 10, y + 8 + rx / 5, 20, 40 - rx / 5, "obj"), f.ground(10, 330, y + 48),
          f.circle(xk, y - 32, 6, "obj"), f.line(xk, y - 26, xk, y - 8), f.line(xk, y - 8, xk + 18, y - 6), f.line(xk + 18, y - 6, xk + 22, y + 2), f.line(xk, y - 20, xk + 10, y - 12),
          f.line(cx, y, cx, y - 60, "dash"), f.path(`M ${cx - 30} ${y - 54} A 30 8 0 0 0 ${cx + 30} ${y - 54}`, "ln"), f.arrow(cx + 24, y - 49, cx + 30, y - 54, "ln", 7),
          f.dimH(cx, xk, y + 6, "r = ?", true, true),
          f.text(20, 20, "T = " + f.n(v.T) + " s", { a: "start", halo: true }), f.text(20, 42, "μ_s = " + f.n(v.mu), { a: "start", halo: true }),
          f.text(20, 64, "R = 5 m", { a: "start", halo: true }));
        return s;
      },
      3: (v, f) => { // çömlekçi çarkı üstten: kil parçası r1'de kayıyor, r2 konumu kesikli
        const s = f.svg(340, 200), cx = 120, cy = 100, R = 80, k = R / 16, x1 = cx + v.r1 * k, x2 = cx - v.r2 * k;
        s.add(C45_disk(f, cx, cy, R), f.circle(cx, cy, R - 8, "thin"), C45_ok(f, cx, cy, R + 8),
          f.rect(x1 - 6, cy - 5, 12, 10, "thead", 4), f.rect(x1 - 6, cy - 5, 12, 10, "ln", 4), f.rect(x2 - 6, cy - 5, 12, 10, "dash", 4),
          f.dimH(cx, x1, cy + 16, "r_1 = " + f.n(v.r1) + " cm", true, true), f.dimH(x2, cx, cy - 16, "r_2 = " + f.n(v.r2) + " cm", false, true),
          f.text(222, 40, FC(f, "r_1'de kayma:", "slips at r_1:", "rutscht bei r_1:"), { a: "start", size: 12, halo: true }),
          f.text(222, 58, FC(f, f.n(v.n) + " tur/dk", f.n(v.n) + " rev/min", f.n(v.n) + " U/min"), { a: "start", size: 12, halo: true }),
          f.text(222, 150, "μ_s = ?", { a: "start", cls: "b", size: 12, halo: true }), f.text(222, 170, "n_2 = ?", { a: "start", cls: "b", size: 12, halo: true }));
        return s;
      },
      4: (v, f) => { // döner servis tablası üstten: fincan ve tuzluk farklı yarıçap ve yönde
        const s = f.svg(340, 210), cx = 120, cy = 104, R = 86, k = R / 34, fx = cx + v.r1 * k, ty = cy - v.r2 * k * 0.6, tx = cx - v.r2 * k * 0.8;
        s.add(C45_disk(f, cx, cy, R), C45_ok(f, cx, cy, R + 8),
          f.circle(fx, cy, 9, "thead"), f.circle(fx, cy, 9, "ln"), f.circle(fx, cy, 5, "thin"), f.text(fx, cy - 18, "F", { cls: "b", halo: true }),
          f.rect(tx - 5, ty - 5, 10, 10, "thead", 3), f.rect(tx - 5, ty - 5, 10, 10, "ln", 3), f.text(tx, ty - 15, "T", { cls: "b", halo: true }),
          f.line(cx, cy, fx, cy, "thin"), f.line(cx, cy, tx, ty, "thin"),
          f.text(222, 32, FC(f, "F: fincan", "F: cup", "F: Tasse"), { a: "start", size: 12, halo: true }), f.text(222, 50, "r = " + f.n(v.r1) + " cm, μ = " + f.n(v.mu1), { a: "start", size: 12, halo: true }),
          f.text(222, 68, "m = " + f.n(v.m1) + " kg", { a: "start", size: 12, halo: true }),
          f.text(222, 100, FC(f, "T: tuzluk", "T: salt shaker", "T: Salzstreuer"), { a: "start", size: 12, halo: true }), f.text(222, 118, "r = " + f.n(v.r2) + " cm, μ = " + f.n(v.mu2), { a: "start", size: 12, halo: true }),
          f.text(222, 136, "m = " + f.n(v.m2) + " kg", { a: "start", size: 12, halo: true }));
        return s;
      },
      5: (v, f) => { // dönen sergi tablası (yandan): oyuncak robot merkezden kenara yürüyor
        const s = f.svg(340, 200), cx = 150, y = 110, rx = 130, k = rx / 50, xr = cx + v.r1 * k;
        s.add(C45_platform(f, cx, y, rx), f.rect(cx - 14, y + 8 + rx / 5, 28, 36 - rx / 5, "obj"), f.ground(10, 330, y + 44),
          f.nesne("robot", xr - 13, y - 26, 26, 26, ""), f.arrow(xr + 16, y - 34, xr + 46, y - 34, "acc", 8),
          f.line(cx, y, cx, y - 56, "dash"), f.path(`M ${cx - 28} ${y - 50} A 28 7 0 0 0 ${cx + 28} ${y - 50}`, "ln"), f.arrow(cx + 22, y - 45.5, cx + 28, y - 50, "ln", 7),
          f.dimH(cx, xr, y + 6, "r_1 = " + f.n(v.r1) + " cm", true, true),
          f.text(14, 20, FC(f, f.n(v.n) + " tur/dk", f.n(v.n) + " rev/min", f.n(v.n) + " U/min"), { a: "start", halo: true }),
          f.text(14, 42, "μ_s = " + f.n(v.mu), { a: "start", halo: true }), f.text(14, 64, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
        return s;
      },
    };
    const notTr = "(g = 10 m/s²; π ≈ 3 alınız.)", notEn = "(Take g = 10 m/s² and π ≈ 3.)", notDe = "(Setze g = 10 m/s² und π ≈ 3.)";
    QB.add({
      id: "fiz12-cembersel-donen-platform-acik", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-donen-platform",
      type: "yazili",
      parts: [
        P("rad/s", "w", 2, ["Paranın kaymadan kalabilmesi için tablanın açısal hızı en çok kaç rad/s olabilir?", "What is the largest angular speed of the platter at which the coin does not slide, in rad/s?", "Wie groß darf die Winkelgeschwindigkeit des Plattentellers höchstens sein, damit die Münze nicht rutscht, in rad/s?"],
          ["Merkezcil kuvveti statik sürtünme sağlar: m·ω²·r ≤ μ<sub>s</sub>·m·g. Kütle sadeleşir: ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {=r/100}) = {w:2} rad/s.",
            "Static friction supplies the centripetal force: m·ω²·r ≤ μ<sub>s</sub>·m·g. The mass cancels: ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {=r/100}) = {w:2} rad/s.",
            "Die Haftreibung liefert die Zentripetalkraft: m·ω²·r ≤ μ<sub>s</sub>·m·g. Die Masse kürzt sich: ω<sub>max</sub> = √(μ<sub>s</sub>·g / r) = √({mu} · 10 / {=r/100}) = {w:2} rad/s."]),
        P("tur/dk", "n", 1, ["Bu açısal hız dakikada kaç tura karşılık gelir?", "How many revolutions per minute does this angular speed correspond to?", "Wie vielen Umdrehungen pro Minute entspricht diese Winkelgeschwindigkeit?"],
          ["ω = 2πn / 60 ⇒ n = 60·ω / (2π) = 60 · {w:2} / 6 ≈ {n:1} tur/dk. Tabla bundan hızlı dönerse para kayar.",
            "ω = 2πn / 60 ⇒ n = 60·ω / (2π) = 60 · {w:2} / 6 ≈ {n:1} rev/min. If the platter turns faster, the coin slides.",
            "ω = 2πn / 60 ⇒ n = 60·ω / (2π) = 60 · {w:2} / 6 ≈ {n:1} U/min. Dreht sich der Teller schneller, rutscht die Münze."]),
      ],
      scenarios: [
        { // k1: pikap — para r cm'de; en büyük açısal hız ve devir sayısı
          vars: { r: { values: [8, 10, 12, 15] }, mu: { values: [0.3, 0.4, 0.5, 0.6] }, w: "sqrt(mu * 10 / (r / 100))", n: "10 * w" },
          figure: figs[1],
          text: X((w) => w("Bir pikabın plak tablası yatay düzlemde dönüyor. Tablanın merkezinden r = {r} cm uzağa bir madeni para konmuştur. Para ile tabla arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olarak verilmiştir. Tablanın dönme hızı yavaş yavaş artırılıyor. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "The platter of a record player turns in a horizontal plane. A coin is placed r = {r} cm from the centre of the platter. The coefficient of static friction between coin and platter is μ<sub>s</sub> = {mu}. The rotation rate of the platter is slowly increased. " + notEn + " Answer the questions below.",
            "Der Plattenteller eines Plattenspielers dreht sich in einer waagerechten Ebene. Im Abstand r = {r} cm vom Mittelpunkt liegt eine Münze. Die Haftreibungszahl zwischen Münze und Teller ist μ<sub>s</sub> = {mu}. Die Drehzahl des Tellers wird langsam erhöht. " + notDe + " Beantworte die folgenden Fragen.")),
        },
        { // k2: dönen disk oyunu — T verilmiş; kayma olmadan oturulabilecek en uzak yarıçap ve oradaki sürat
          vars: { T: { values: [3, 4, 5] }, mu: { values: [0.3, 0.4, 0.5] }, w: "6 / T", r: "mu * 10 / (w * w)", v: "w * r" },
          where: ["r <= 4.5"], figure: figs[2],
          text: X((w) => w("Bir lunaparkta yarıçapı R = 5 m olan yatay, düz bir disk platform kendi ekseni etrafında dönüyor; üzerine oturan kişiler hız arttıkça dışarı kayıyor. Platform bir tam turu T = {T} s'de atarken bir genç platformun üzerinde oturuyor. Genç ile platform arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olarak verilmiştir. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "At an amusement park a flat horizontal disc platform of radius R = 5 m turns about its axis; people sitting on it slide outward as it speeds up. While the platform makes one revolution in T = {T} s, a teenager sits on it. The coefficient of static friction between the teenager and the platform is μ<sub>s</sub> = {mu}. " + notEn + " Answer the questions below.",
            "Auf einem Rummelplatz dreht sich eine flache, waagerechte Scheibe mit dem Radius R = 5 m um ihre Achse; Personen, die darauf sitzen, rutschen bei zunehmender Drehzahl nach außen. Während die Scheibe für eine Umdrehung T = {T} s braucht, sitzt ein Jugendlicher darauf. Die Haftreibungszahl zwischen dem Jugendlichen und der Scheibe ist μ<sub>s</sub> = {mu}. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m", "r", 2, ["Gencin kaymadan oturabileceği en uzak nokta merkezden kaç m uzaktadır?", "What is the largest distance from the centre at which the teenager can sit without sliding, in m?", "In welchem größten Abstand vom Mittelpunkt kann der Jugendliche sitzen, ohne zu rutschen, in m?"],
              ["Açısal hız: ω = 2π/T = 2 · 3 / {T} = {w:3} rad/s. Kaymama koşulu: m·ω²·r ≤ μ<sub>s</sub>·m·g ⇒ r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {w:3}² = {r:2} m.",
                "Angular speed: ω = 2π/T = 2 · 3 / {T} = {w:3} rad/s. No-slip condition: m·ω²·r ≤ μ<sub>s</sub>·m·g ⇒ r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {w:3}² = {r:2} m.",
                "Winkelgeschwindigkeit: ω = 2π/T = 2 · 3 / {T} = {w:3} rad/s. Bedingung für Haften: m·ω²·r ≤ μ<sub>s</sub>·m·g ⇒ r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {w:3}² = {r:2} m."]),
            P("m/s", "v", 2, ["Genç bu en uzak noktada otururken çizgisel sürati kaç m/s olur?", "What is the teenager's linear speed when sitting at this farthest point, in m/s?", "Welche Bahngeschwindigkeit hat der Jugendliche an diesem äußersten Punkt, in m/s?"],
              ["v = ω·r<sub>max</sub> = {w:3} · {r:2} = {v:2} m/s. (Denetim: v²/r = {=v*v/r:2} m/s² = μ<sub>s</sub>·g.)",
                "v = ω·r<sub>max</sub> = {w:3} · {r:2} = {v:2} m/s. (Check: v²/r = {=v*v/r:2} m/s² = μ<sub>s</sub>·g.)",
                "v = ω·r<sub>max</sub> = {w:3} · {r:2} = {v:2} m/s. (Probe: v²/r = {=v*v/r:2} m/s² = μ<sub>s</sub>·g.)"]),
          ],
        },
        { // k3: ters — çömlekçi çarkı; kil r1'de n tur/dk'da kaymaya başlıyor: önce μ, sonra r2'de kayma devri
          vars: { n: { values: [30, 40, 45, 60] }, r1: { values: [8, 10, 12, 15] }, r2: { values: [4, 5, 6] }, w: "n / 10", mu: "w * w * (r1 / 100) / 10", w2: "sqrt(mu * 10 / (r2 / 100))", n2: "10 * w2" },
          where: ["mu >= 0.2", "mu <= 0.8"], figure: figs[3],
          text: X((w) => w("Bir çömlekçi çarkının yatay tablası üzerine, merkezden r<sub>1</sub> = {r1} cm uzağa küçük bir kil parçası konmuştur. Çarkın dönme hızı yavaş yavaş artırılıyor; kil parçası, çark dakikada {n} tur atarken kaymaya başlıyor. Ardından çark durduruluyor ve kil parçası merkezden r<sub>2</sub> = {r2} cm uzağa konuyor. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "A small lump of clay is placed on the horizontal wheel head of a potter's wheel, r<sub>1</sub> = {r1} cm from the centre. The rotation rate is slowly increased; the clay starts to slide when the wheel makes {n} revolutions per minute. The wheel is then stopped and the clay is placed r<sub>2</sub> = {r2} cm from the centre. " + notEn + " Answer the questions below.",
            "Auf den waagerechten Drehteller einer Töpferscheibe wird im Abstand r<sub>1</sub> = {r1} cm vom Mittelpunkt ein kleiner Tonklumpen gelegt. Die Drehzahl wird langsam erhöht; bei {n} Umdrehungen pro Minute beginnt der Ton zu rutschen. Danach wird die Scheibe angehalten und der Ton im Abstand r<sub>2</sub> = {r2} cm vom Mittelpunkt hingelegt. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("", "mu", 3, ["Kil ile tabla arasındaki statik sürtünme katsayısı kaçtır?", "What is the coefficient of static friction between the clay and the wheel head?", "Wie groß ist die Haftreibungszahl zwischen Ton und Drehteller?"],
              ["Kaymanın başladığı anda sürtünme en büyük değerindedir: μ<sub>s</sub>·m·g = m·ω²·r<sub>1</sub>. ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s ⇒ μ<sub>s</sub> = ω²·r<sub>1</sub> / g = {w}² · {=r1/100} / 10 = {mu:3}.",
                "When sliding begins, friction is at its maximum: μ<sub>s</sub>·m·g = m·ω²·r<sub>1</sub>. ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s ⇒ μ<sub>s</sub> = ω²·r<sub>1</sub> / g = {w}² · {=r1/100} / 10 = {mu:3}.",
                "Wenn das Rutschen beginnt, ist die Reibung maximal: μ<sub>s</sub>·m·g = m·ω²·r<sub>1</sub>. ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s ⇒ μ<sub>s</sub> = ω²·r<sub>1</sub> / g = {w}² · {=r1/100} / 10 = {mu:3}."]),
            P("tur/dk", "n2", 1, ["Kil parçası r<sub>2</sub> uzaklığındayken çark dakikada kaç tur atınca kaymaya başlar?", "At how many revolutions per minute does the clay start to slide when it is at distance r<sub>2</sub>?", "Bei wie vielen Umdrehungen pro Minute beginnt der Ton im Abstand r<sub>2</sub> zu rutschen?"],
              ["Aynı yüzey, aynı μ<sub>s</sub>: ω<sub>2</sub> = √(μ<sub>s</sub>·g / r<sub>2</sub>) = √({mu:3} · 10 / {=r2/100}) = {w2:3} rad/s ⇒ n<sub>2</sub> = 60·ω<sub>2</sub> / (2π) = 10 · {w2:3} ≈ {n2:1} tur/dk. Merkeze yaklaşan cisim daha yüksek devirde kayar.",
                "Same surface, same μ<sub>s</sub>: ω<sub>2</sub> = √(μ<sub>s</sub>·g / r<sub>2</sub>) = √({mu:3} · 10 / {=r2/100}) = {w2:3} rad/s ⇒ n<sub>2</sub> = 60·ω<sub>2</sub> / (2π) = 10 · {w2:3} ≈ {n2:1} rev/min. Closer to the centre, the object slides only at a higher rate.",
                "Gleiche Oberfläche, gleiches μ<sub>s</sub>: ω<sub>2</sub> = √(μ<sub>s</sub>·g / r<sub>2</sub>) = √({mu:3} · 10 / {=r2/100}) = {w2:3} rad/s ⇒ n<sub>2</sub> = 60·ω<sub>2</sub> / (2π) = 10 · {w2:3} ≈ {n2:1} U/min. Näher am Mittelpunkt rutscht der Körper erst bei höherer Drehzahl."]),
          ],
        },
        { // k4: döner servis tablası — farklı μ ve r'deki iki cisim; önce kayanın ω'sı, o anda diğerine etkiyen sürtünme
          vars: { r1: { values: [10, 15, 20] }, r2: { values: [20, 25, 30] }, mu1: { values: [0.5, 0.6] }, mu2: { values: [0.3, 0.4] }, m1: { values: [0.2, 0.25] }, m2: { values: [0.08, 0.1] },
            w1: "sqrt(mu1 * 10 / (r1 / 100))", w2: "sqrt(mu2 * 10 / (r2 / 100))", w: "min(w1, w2)", fs: "if(w1 < w2, m2 * w * w * r2 / 100, m1 * w * w * r1 / 100)" },
          where: ["abs(w1 - w2) >= 0.5"], figure: figs[4],
          text: X((w) => w("Bir yemek masasındaki döner servis tablası yatay düzlemde dönüyor. Tablanın merkezinden r<sub>F</sub> = {r1} cm uzakta kütlesi {m1} kg olan bir fincan (statik sürtünme katsayısı {mu1}), r<sub>T</sub> = {r2} cm uzakta kütlesi {m2} kg olan bir tuzluk (statik sürtünme katsayısı {mu2}) duruyor. Tabla yavaş yavaş hızlandırılıyor. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "A lazy Susan on a dining table turns in a horizontal plane. A cup of mass {m1} kg (coefficient of static friction {mu1}) stands r<sub>F</sub> = {r1} cm from the centre, and a salt shaker of mass {m2} kg (coefficient of static friction {mu2}) stands r<sub>T</sub> = {r2} cm from the centre. The turntable is slowly speeded up. " + notEn + " Answer the questions below.",
            "Ein drehbarer Serviertisch (Lazy Susan) auf einem Esstisch dreht sich in einer waagerechten Ebene. Im Abstand r<sub>F</sub> = {r1} cm vom Mittelpunkt steht eine Tasse der Masse {m1} kg (Haftreibungszahl {mu1}), im Abstand r<sub>T</sub> = {r2} cm ein Salzstreuer der Masse {m2} kg (Haftreibungszahl {mu2}). Der Teller wird langsam schneller gedreht. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("rad/s", "w", 2, ["Cisimlerden biri kaymaya başladığında tablanın açısal hızı kaç rad/s'dir?", "What is the angular speed of the turntable when one of the objects starts to slide, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit des Tellers, wenn einer der beiden Körper zu rutschen beginnt, in rad/s?"],
              ["Her cisim için kayma sınırı ω = √(μ<sub>s</sub>·g / r) (kütleden bağımsız). Fincan: √({mu1} · 10 / {=r1/100}) = {w1:2} rad/s; tuzluk: √({mu2} · 10 / {=r2/100}) = {w2:2} rad/s. Küçük sınıra önce ulaşılır: {if:w1<w2|fincan|tuzluk} ω = {w:2} rad/s'de kaymaya başlar.",
                "Each object slides at ω = √(μ<sub>s</sub>·g / r) (independent of mass). Cup: √({mu1} · 10 / {=r1/100}) = {w1:2} rad/s; salt shaker: √({mu2} · 10 / {=r2/100}) = {w2:2} rad/s. The smaller limit is reached first: the {if:w1<w2|cup|salt shaker} starts to slide at ω = {w:2} rad/s.",
                "Jeder Körper rutscht bei ω = √(μ<sub>s</sub>·g / r) (unabhängig von der Masse). Tasse: √({mu1} · 10 / {=r1/100}) = {w1:2} rad/s; Salzstreuer: √({mu2} · 10 / {=r2/100}) = {w2:2} rad/s. Die kleinere Grenze wird zuerst erreicht: {if:w1<w2|die Tasse|der Salzstreuer} beginnt bei ω = {w:2} rad/s zu rutschen."]),
            P("N", "fs", 3, ["O anda kaymayan cisme etki eden sürtünme kuvveti kaç N'dur?", "At that moment, what is the friction force on the object that does not slide, in N?", "Wie groß ist in diesem Augenblick die Reibungskraft auf den Körper, der nicht rutscht, in N?"],
              ["Kaymayan cisim ({if:w1<w2|tuzluk|fincan}) çemberde kalır; sürtünme yalnız gereken merkezcil kuvveti sağlar (en büyük değerinde değildir): f = m·ω²·r = {if:w1<w2|{m2} · {w:2}² · {=r2/100}|{m1} · {w:2}² · {=r1/100}} = {fs:3} N.",
                "The object that does not slide ({if:w1<w2|salt shaker|cup}) stays on its circle; friction supplies just the required centripetal force (not its maximum value): f = m·ω²·r = {if:w1<w2|{m2} · {w:2}² · {=r2/100}|{m1} · {w:2}² · {=r1/100}} = {fs:3} N.",
                "Der nicht rutschende Körper ({if:w1<w2|Salzstreuer|Tasse}) bleibt auf seiner Kreisbahn; die Reibung liefert genau die nötige Zentripetalkraft (nicht ihren Höchstwert): f = m·ω²·r = {if:w1<w2|{m2} · {w:2}² · {=r2/100}|{m1} · {w:2}² · {=r1/100}} = {fs:3} N."]),
          ],
        },
        { // k5: durum değişimi — sergi tablasında oyuncak robot dışa yürüyor: r1'deki sürtünme, kaymadan gidebileceği en uzak yer
          vars: { n: { values: [30, 40, 45] }, mu: { values: [0.4, 0.5, 0.6] }, m: { values: [0.4, 0.5, 0.8] }, r1: { values: [5, 10, 15] }, w: "n / 10", f1: "m * w * w * r1 / 100", rm: "mu * 10 / (w * w) * 100" },
          where: ["rm <= 45", "rm >= r1 + 5"], figure: figs[5],
          text: X((w) => w("Bir mağazada yarıçapı 50 cm olan yatay bir sergi tablası dakikada {n} tur atarak sabit hızla dönüyor. Kütlesi m = {m} kg olan oyuncak bir robot, merkezden r<sub>1</sub> = {r1} cm uzaktan başlayarak tablanın kenarına doğru yavaşça yürüyor. Robotun ayakları ile tabla arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olarak verilmiştir. " + notTr + " Aşağıdaki soruları cevaplayınız.",
            "In a shop, a horizontal display turntable of radius 50 cm turns at a constant rate of {n} revolutions per minute. A toy robot of mass m = {m} kg starts r<sub>1</sub> = {r1} cm from the centre and walks slowly toward the edge of the turntable. The coefficient of static friction between the robot's feet and the turntable is μ<sub>s</sub> = {mu}. " + notEn + " Answer the questions below.",
            "In einem Geschäft dreht sich ein waagerechter Präsentierteller mit dem Radius 50 cm gleichmäßig mit {n} Umdrehungen pro Minute. Ein Spielzeugroboter der Masse m = {m} kg startet im Abstand r<sub>1</sub> = {r1} cm vom Mittelpunkt und läuft langsam zum Rand. Die Haftreibungszahl zwischen den Füßen des Roboters und dem Teller ist μ<sub>s</sub> = {mu}. " + notDe + " Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "f1", 3, ["Robot r<sub>1</sub> uzaklığındayken ona etki eden sürtünme kuvveti kaç N'dur?", "What is the friction force on the robot when it is at distance r<sub>1</sub>, in N?", "Wie groß ist die Reibungskraft auf den Roboter im Abstand r<sub>1</sub>, in N?"],
              ["ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s. Robot r<sub>1</sub>'de kaymıyor; sürtünme gereken merkezcil kuvvete eşittir: f = m·ω²·r<sub>1</sub> = {m} · {w}² · {=r1/100} = {f1:3} N (en büyük değer μ<sub>s</sub>·m·g = {=mu*m*10:2} N'dan küçük).",
                "ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s. The robot does not slide at r<sub>1</sub>; friction equals the required centripetal force: f = m·ω²·r<sub>1</sub> = {m} · {w}² · {=r1/100} = {f1:3} N (less than the maximum μ<sub>s</sub>·m·g = {=mu*m*10:2} N).",
                "ω = 2πn/60 = 2 · 3 · {n} / 60 = {w} rad/s. Bei r<sub>1</sub> rutscht der Roboter nicht; die Reibung ist gleich der nötigen Zentripetalkraft: f = m·ω²·r<sub>1</sub> = {m} · {w}² · {=r1/100} = {f1:3} N (kleiner als der Höchstwert μ<sub>s</sub>·m·g = {=mu*m*10:2} N)."]),
            P("cm", "rm", 1, ["Robot merkezden en çok kaç cm uzağa kadar kaymadan yürüyebilir?", "Up to what distance from the centre can the robot walk without sliding, in cm?", "Bis zu welchem Abstand vom Mittelpunkt kann der Roboter laufen, ohne zu rutschen, in cm?"],
              ["Gereken merkezcil kuvvet r ile artar; sürtünme en büyük değerine ulaşınca kayma başlar: m·ω²·r<sub>max</sub> = μ<sub>s</sub>·m·g ⇒ r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {w}² = {=rm/100:4} m = {rm:1} cm.",
                "The required centripetal force grows with r; sliding starts when friction reaches its maximum: m·ω²·r<sub>max</sub> = μ<sub>s</sub>·m·g ⇒ r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {w}² = {=rm/100:4} m = {rm:1} cm.",
                "Die nötige Zentripetalkraft wächst mit r; das Rutschen beginnt, wenn die Reibung ihren Höchstwert erreicht: m·ω²·r<sub>max</sub> = μ<sub>s</sub>·m·g ⇒ r<sub>max</sub> = μ<sub>s</sub>·g / ω² = {mu} · 10 / {w}² = {=rm/100:4} m = {rm:1} cm."]),
          ],
        },
      ],
    });
  }
})();
