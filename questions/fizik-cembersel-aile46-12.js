// FİZİK · cembersel (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-cembersel-santrifuj-acik: santrifüjler — devir sayısından merkezcil ivme (kaç g), yarıçap, devir, kuvvet ----------
  { // aile cembersel-santrifuj (a = 4π²·f²·r; π² ≈ 10, g = 10 m/s² ⇒ a = 40·f²·r)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const C46_not = ["(g = 10 m/s², π² ≈ 10 alınız.)", "(Take g = 10 m/s² and π² ≈ 10.)", "(g = 10 m/s² und π² ≈ 10 verwenden.)"];
    const C46_dk = (f) => FC(f, "devir/dk", "rpm", "U/min");
    // C46_donme: (x, y) merkezli, R yarıçaplı, saat yönünün tersine dönmeyi gösteren yay + ok ucu
    const C46_donme = (f, x, y, R) => f.path(`M ${(x + R).toFixed(1)} ${y} A ${R} ${R} 0 0 0 ${x} ${(y - R).toFixed(1)}`, "thin") + f.arrow(x + 4, y - R, x - 2, y - R, "ln", 6);
    const figs = {
      1: (v, f) => { // laboratuvar santrifüjü (üstten): dört tüp, r ölçekli
        const s = f.svg(340, 220), cx = 120, cy = 112, R = 4.6 * v.r + 12, rt = 4.6 * v.r;
        s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, 6, "thead"), f.circle(cx, cy, 6, "ln"));
        for (const a of [0, 90, 180, 270]) {
          const c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180);
          s.add(f.line(cx + 0.45 * rt * c, cy + 0.45 * rt * sn, cx + rt * c, cy + rt * sn, "ln thick"), f.circle(cx + rt * c, cy + rt * sn, 3, "dot"));
        }
        s.add(f.line(cx, cy, cx - rt * 0.707, cy + rt * 0.707, "thin"), f.text(cx - rt * 0.36 - 10, cy + rt * 0.36 + 8, "r", { size: 12, halo: true }),
          C46_donme(f, cx, cy, R + 10),
          f.text(236, 50, f.n(v.rpm) + " " + C46_dk(f), { a: "start", size: 12, halo: true }), f.text(236, 74, "r = " + f.n(v.r) + " cm", { a: "start", size: 12, halo: true }),
          f.text(236, 98, "m = " + f.n(v.m) + " g", { a: "start", size: 12, halo: true }),
          f.text(120, 210, FC(f, "rotor (üstten)", "rotor (top view)", "Rotor (Draufsicht)"), { size: 11, cls: "mut" }));
        return s;
      },
      2: (v, f) => { // çamaşır makinesi (önden): kazan çapı ölçekli, çamaşırlar kazan duvarında
        const s = f.svg(340, 220), cx = 116, cy = 112, R = 1.3 * v.D;
        s.add(f.rect(cx - 96, 12, 192, 196, "obj", 8), f.line(cx - 96, 34, cx + 96, 34, "thin"), f.circle(cx + 70, 23, 5, "ln"),
          f.circle(cx, cy, R + 6, "ln"), f.circle(cx, cy, R, "thead"), f.circle(cx, cy, R, "ln"));
        for (const a of [20, 150, 250]) s.add(f.circle(cx + (R - 9) * Math.cos(a * Math.PI / 180), cy + (R - 9) * Math.sin(a * Math.PI / 180), 8, "obj"));
        s.add(f.dimH(cx - R, cx + R, cy, "D = " + f.n(v.D) + " cm", false, true), C46_donme(f, cx, cy, R + 14),
          f.text(230, 70, "a = " + f.n(v.n) + " g", { a: "start", size: 12, halo: true }), f.text(230, 96, "f = ?", { a: "start", cls: "b", halo: true }),
          f.text(230, 120, FC(f, "devir/dk = ?", "rpm = ?", "U/min = ?"), { a: "start", cls: "b", halo: true }));
        return s;
      },
      3: (v, f) => { // astronot eğitim santrifüjü (üstten): kol r, kapsülde eksene doğru yatan astronot
        const s = f.svg(340, 220), hx = 40, hy = 110, L = 21 * v.r, kx = hx + L;
        s.add(f.circle(hx, hy, 14, "obj"), f.dot(hx, hy, 3), f.line(hx + 14, hy - 4, kx - 22, hy - 4, "ln"), f.line(hx + 14, hy + 4, kx - 22, hy + 4, "ln"),
          f.rect(kx - 22, hy - 18, 44, 36, "obj", 10), f.circle(kx - 13, hy, 5, "ln"), f.line(kx - 8, hy, kx + 14, hy, "ln thick"),
          f.dimH(hx, kx + 14, hy + 46, "r = " + f.n(v.r) + " m", true), C46_donme(f, hx, hy, 30),
          f.text(hx + 40, hy - 40, "T = " + f.n(v.T) + " s", { a: "start", size: 12, halo: true }),
          f.text(kx - 9, hy - 30, FC(f, "baş", "head", "Kopf"), { a: "end", size: 11, cls: "mut" }), f.text(kx + 10, hy - 30, FC(f, "ayak", "feet", "Füße"), { a: "start", size: 11, cls: "mut" }),
          f.text(kx - 24, hy + 28, "h = " + f.n(v.h) + " m", { a: "end", size: 11, halo: true }));
        return s;
      },
      4: (v, f) => { // ultrasantrifüj (yandan kesit): vakum odası, sabit açılı rotor, eğik tüp
        const s = f.svg(340, 220), cx = 140, yb = 150;
        s.add(f.rect(20, 30, 240, 170, "obj", 6), f.text(30, 46, FC(f, "vakum odası", "vacuum chamber", "Vakuumkammer"), { a: "start", size: 11, cls: "mut" }),
          f.line(cx, yb, cx, 196, "ln thick"), f.poly([[cx - 90, yb], [cx + 90, yb], [cx + 60, 80], [cx - 60, 80]], "obj"),
          f.line(cx + 40, 92, cx + 70, 138, "ln thick"), f.line(cx - 40, 92, cx - 70, 138, "ln thick"),
          f.dashed(cx, 60, cx, yb), f.line(cx, 138, cx + 70, 138, "thin"), f.text(cx + 34, 128, "r = ?", { cls: "b", halo: true, size: 12 }),
          C46_donme(f, cx, 60, 16), f.text(272, 70, f.n(v.rpm) + " " + C46_dk(f), { a: "start", size: 12, halo: true }),
          f.text(272, 96, "a = " + f.n(v.n) + " g", { a: "start", size: 12, halo: true }), f.text(272, 122, "m = " + f.n(v.m) + " g", { a: "start", size: 12, halo: true }));
        return s;
      },
      5: (v, f) => { // salata kurutucu (yandan): kol → dişli (1 : k) → sepet
        const s = f.svg(340, 220), cx = 130, R = 5 * v.r;
        s.add(f.path(`M ${cx - R - 16} 70 L ${cx - R - 10} 196 L ${cx + R + 10} 196 L ${cx + R + 16} 70`, "ln"), f.rect(cx - R, 78, 2 * R, 108, "thead", 4), f.rect(cx - R, 78, 2 * R, 108, "ln", 4));
        for (let y = 92; y < 182; y += 14) s.add(f.dot(cx - R + 5, y, 1.6), f.dot(cx + R - 5, y, 1.6));
        s.add(f.rect(cx - R - 20, 62, 2 * R + 40, 10, "obj", 3), f.line(cx, 72, cx, 186, "thin"),
          f.circle(cx, 48, 12, "obj"), f.circle(cx + 26, 48, 6, "obj"), f.text(cx + 26, 30, "1 : " + f.n(v.k), { size: 12, halo: true }),
          f.line(cx - 12, 48, cx - 46, 48, "ln thick"), f.line(cx - 46, 48, cx - 46, 30, "ln thick"), f.text(cx - 50, 16, FC(f, "kol: ", "handle: ", "Kurbel: ") + f.n(v.hz) + " " + FC(f, "devir/s", "rev/s", "U/s"), { size: 12, halo: true }),
          f.dimH(cx, cx + R, 203, "r = " + f.n(v.r) + " cm", true, true), f.text(cx + R + 26, 130, FC(f, "sepet", "basket", "Korb"), { a: "start", size: 11, cls: "mut" }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-santrifuj-acik", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-santrifuj", outcome: "FİZ.11.1.10",
      type: "yazili",
      parts: [
        P("g", "ng", 0, ["Tüpün dibindeki numunenin merkezcil ivmesi, yer çekimi ivmesinin (g) kaç katıdır?", "The centripetal acceleration of the sample at the tube bottom is how many times the gravitational acceleration (g)?", "Die Zentripetalbeschleunigung der Probe am Röhrchenboden ist das Wievielfache der Erdbeschleunigung (g)?"],
          ["Frekans: f = {rpm} / 60 = {f} devir/s. a = ω²·r = 4π²·f²·r = 40 · {f}² · {=r/100} = {a} m/s². a / g = {a} / 10 = {ng} ⇒ a = {ng} g.",
            "Frequency: f = {rpm} / 60 = {f} rev/s. a = ω²·r = 4π²·f²·r = 40 · {f}² · {=r/100} = {a} m/s². a / g = {a} / 10 = {ng} ⇒ a = {ng} g.",
            "Frequenz: f = {rpm} / 60 = {f} U/s. a = ω²·r = 4π²·f²·r = 40 · {f}² · {=r/100} = {a} m/s². a / g = {a} / 10 = {ng} ⇒ a = {ng} g."]),
        P("N", "F", 0, ["Dönme sırasında tüpün dibi tüpe (içindekilerle birlikte) kaç N'luk merkezcil kuvvet uygular?", "During rotation, what centripetal force does the tube holder exert on the tube (with its contents), in N?", "Welche Zentripetalkraft in N übt die Halterung beim Drehen auf das Röhrchen (mit Inhalt) aus?"],
          ["F = m·a = {=m/1000} kg · {a} m/s² = {F} N.",
            "F = m·a = {=m/1000} kg · {a} m/s² = {F} N.",
            "F = m·a = {=m/1000} kg · {a} m/s² = {F} N."]),
      ],
      scenarios: [
        { // k1: tıp laboratuvarı kan santrifüjü — devir/dk'dan kaç g, tüpe etkiyen kuvvet
          vars: { rpm: { values: [1800, 2400, 3000, 3600] }, r: { values: [8, 10, 12, 15] }, m: { values: [10, 15, 20] }, f: "rpm / 60", a: "40 * f * f * r / 100", ng: "a / 10", F: "m / 1000 * a" },
          figure: figs[1],
          text: X((w) => w("Bir tıp laboratuvarında kan örnekleri, plazmayı kan hücrelerinden ayırmak için santrifüjde döndürülüyor. Rotor dakikada {rpm} devir yapıyor ve tüplerin dipleri dönme ekseninden r = {r} cm uzaktadır. İçindekilerle birlikte bir tüpün kütlesi m = {m} g'dır. " + C46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a medical laboratory, blood samples are spun in a centrifuge to separate the plasma from the blood cells. The rotor turns at {rpm} revolutions per minute and the bottoms of the tubes are r = {r} cm from the axis. A tube with its contents has mass m = {m} g. " + C46_not[1] + " Answer the questions below.",
            "In einem medizinischen Labor werden Blutproben in einer Zentrifuge geschleudert, um das Plasma von den Blutzellen zu trennen. Der Rotor dreht sich mit {rpm} Umdrehungen pro Minute, und die Röhrchenböden sind r = {r} cm von der Achse entfernt. Ein Röhrchen mit Inhalt hat die Masse m = {m} g. " + C46_not[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: ters — çamaşır makinesi sıkma: istenen "kaç g"den kazanın devir sayısı
          vars: { D: { values: [40, 50, 60] }, n: { values: [100, 225, 400, 625] }, f: "round(sqrt(n * 10 / (40 * D / 200)), 2)", rpm: "60 * f" },
          figure: figs[2],
          text: X((w) => w("Bir çamaşır makinesinin kazanının iç çapı D = {D} cm'dir. Sıkma programında kazan duvarına yapışan çamaşırların merkezcil ivmesinin a = {n} g olması isteniyor (g yer çekimi ivmesidir). " + C46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "The inner diameter of a washing-machine drum is D = {D} cm. In the spin cycle the clothes pressed against the drum wall should have a centripetal acceleration of a = {n} g (g is the gravitational acceleration). " + C46_not[1] + " Answer the questions below.",
            "Die Trommel einer Waschmaschine hat den Innendurchmesser D = {D} cm. Beim Schleudern soll die an der Trommelwand liegende Wäsche die Zentripetalbeschleunigung a = {n} g haben (g ist die Erdbeschleunigung). " + C46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P(L3("devir/s", "rev/s", "U/s"), "f", 2, ["Kazan saniyede kaç devir yapmalıdır?", "How many revolutions per second must the drum make?", "Wie viele Umdrehungen pro Sekunde muss die Trommel machen?"],
              ["a = {n} · 10 = {=10*n} m/s², r = D / 2 = {=D/200} m. a = 4π²·f²·r = 40·f²·r ⇒ f = √(a / (40·r)) = √({=10*n} / {=0.2*D}) ≈ {f:2} devir/s.",
                "a = {n} · 10 = {=10*n} m/s², r = D / 2 = {=D/200} m. a = 4π²·f²·r = 40·f²·r ⇒ f = √(a / (40·r)) = √({=10*n} / {=0.2*D}) ≈ {f:2} rev/s.",
                "a = {n} · 10 = {=10*n} m/s², r = D / 2 = {=D/200} m. a = 4π²·f²·r = 40·f²·r ⇒ f = √(a / (40·r)) = √({=10*n} / {=0.2*D}) ≈ {f:2} U/s."]),
            P(L3("devir/dk", "rpm", "U/min"), "rpm", 0, ["Makinenin sıkma devri dakikada kaç devirdir?", "What is the spin speed of the machine in revolutions per minute?", "Wie hoch ist die Schleuderdrehzahl in Umdrehungen pro Minute?"],
              ["Bir dakikada 60 s vardır: {f:2} · 60 ≈ {rpm:0} devir/dk.", "There are 60 s in a minute: {f:2} · 60 ≈ {rpm:0} rpm.", "Eine Minute hat 60 s: {f:2} · 60 ≈ {rpm:0} U/min."]),
          ],
        },
        { // k3: astronot eğitim santrifüjü — periyottan kapsüldeki ivme; eksene daha yakın baştaki ivme
          vars: { r: { values: [8, 10, 12] }, T: { values: [2, 2.5, 3, 4] }, h: { values: [1.5, 1.8] }, nf: "40 * r / (T * T) / 10", nh: "40 * (r - h) / (T * T) / 10" },
          figure: figs[3],
          text: X((w) => w("Bir astronot eğitim santrifüjünde kapsül, r = {r} m uzunluğundaki kolun ucunda yatay çemberde dönüyor ve bir tam turu T = {T} s'de tamamlıyor. Kapsüldeki astronot sırtüstü, başı dönme eksenine doğru yatıyor; ayakları eksenden r = {r} m, başı ise h = {h} m daha yakındadır. " + C46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "In an astronaut-training centrifuge the capsule at the end of an arm of length r = {r} m moves in a horizontal circle and completes one turn in T = {T} s. The astronaut in the capsule lies on their back with the head toward the axis; the feet are r = {r} m from the axis and the head is h = {h} m closer. " + C46_not[1] + " Answer the questions below.",
            "In einer Astronauten-Trainingszentrifuge läuft die Kapsel am Ende eines r = {r} m langen Arms auf einem waagerechten Kreis und braucht für eine Umdrehung T = {T} s. Der Astronaut liegt in der Kapsel auf dem Rücken, den Kopf zur Achse; die Füße sind r = {r} m von der Achse entfernt, der Kopf ist h = {h} m näher. " + C46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("g", "nf", 1, ["Astronotun ayaklarının merkezcil ivmesi kaç g'dir?", "What is the centripetal acceleration of the astronaut's feet, in units of g?", "Wie groß ist die Zentripetalbeschleunigung der Füße des Astronauten in Vielfachen von g?"],
              ["ω = 2π / T ⇒ a = ω²·r = 4π²·r / T² = 40 · {r} / {=T*T:2} = {=40*r/(T*T):2} m/s². a / g = {=40*r/(T*T):2} / 10 = {nf:1} ⇒ a ≈ {nf:1} g.",
                "ω = 2π / T ⇒ a = ω²·r = 4π²·r / T² = 40 · {r} / {=T*T:2} = {=40*r/(T*T):2} m/s². a / g = {=40*r/(T*T):2} / 10 = {nf:1} ⇒ a ≈ {nf:1} g.",
                "ω = 2π / T ⇒ a = ω²·r = 4π²·r / T² = 40 · {r} / {=T*T:2} = {=40*r/(T*T):2} m/s². a / g = {=40*r/(T*T):2} / 10 = {nf:1} ⇒ a ≈ {nf:1} g."]),
            P("g", "nh", 1, ["Astronotun başının merkezcil ivmesi kaç g'dir?", "What is the centripetal acceleration of the astronaut's head, in units of g?", "Wie groß ist die Zentripetalbeschleunigung des Kopfes in Vielfachen von g?"],
              ["Baş aynı açısal hızla, daha küçük yarıçapta döner: r<sub>baş</sub> = {r} − {h} = {=r-h:1} m. a = 40 · {=r-h:1} / {=T*T:2} = {=40*(r-h)/(T*T):2} m/s² ⇒ {nh:1} g. (Ayaklardaki ivme baştakinden büyüktür; kan ayaklara doğru itilir.)",
                "The head turns with the same angular speed on a smaller radius: r<sub>head</sub> = {r} − {h} = {=r-h:1} m. a = 40 · {=r-h:1} / {=T*T:2} = {=40*(r-h)/(T*T):2} m/s² ⇒ {nh:1} g. (The feet feel a larger acceleration than the head; blood is pushed toward the feet.)",
                "Der Kopf dreht sich mit derselben Winkelgeschwindigkeit auf kleinerem Radius: r<sub>Kopf</sub> = {r} − {h} = {=r-h:1} m. a = 40 · {=r-h:1} / {=T*T:2} = {=40*(r-h)/(T*T):2} m/s² ⇒ {nh:1} g. (An den Füßen ist die Beschleunigung größer; das Blut wird zu den Füßen gedrückt.)"]),
          ],
        },
        { // k4: ters — ultrasantrifüj: istenen ivme için tüpün eksene uzaklığı; küçük numuneye etkiyen kuvvet
          vars: { rpm: { values: [48000, 60000] }, n: { values: [200000, 250000, 300000] }, m: { values: [0.5, 1, 2] }, f: "rpm / 60", rc: "n * 10 / (40 * f * f) * 100", F: "m / 1000 * n * 10" },
          figure: figs[4],
          text: X((w) => w("Bir biyokimya laboratuvarındaki ultrasantrifüjün rotoru vakum odasında dakikada {rpm} devirle dönüyor. Bir protein örneğinin çökelmesi için tüpteki numunenin merkezcil ivmesinin a = {n} g olması gerekiyor. Numunenin kütlesi m = {m} g'dır. " + C46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "The rotor of an ultracentrifuge in a biochemistry laboratory spins in a vacuum chamber at {rpm} revolutions per minute. For a protein sample to sediment, the sample in the tube needs a centripetal acceleration of a = {n} g. The sample has mass m = {m} g. " + C46_not[1] + " Answer the questions below.",
            "Der Rotor einer Ultrazentrifuge in einem Biochemielabor dreht sich in einer Vakuumkammer mit {rpm} Umdrehungen pro Minute. Damit eine Proteinprobe sedimentiert, braucht die Probe im Röhrchen die Zentripetalbeschleunigung a = {n} g. Die Probe hat die Masse m = {m} g. " + C46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("cm", "rc", 1, ["Numune dönme ekseninden kaç cm uzakta bulunmalıdır?", "How far from the axis of rotation must the sample be, in cm?", "Wie weit in cm muss die Probe von der Drehachse entfernt sein?"],
              ["f = {rpm} / 60 = {f} devir/s; a = {n} · 10 = {=10*n} m/s². a = 4π²·f²·r = 40·f²·r ⇒ r = a / (40·f²) = {=10*n} / (40 · {f}²) = {=rc/100:4} m ≈ {rc:1} cm.",
                "f = {rpm} / 60 = {f} rev/s; a = {n} · 10 = {=10*n} m/s². a = 4π²·f²·r = 40·f²·r ⇒ r = a / (40·f²) = {=10*n} / (40 · {f}²) = {=rc/100:4} m ≈ {rc:1} cm.",
                "f = {rpm} / 60 = {f} U/s; a = {n} · 10 = {=10*n} m/s². a = 4π²·f²·r = 40·f²·r ⇒ r = a / (40·f²) = {=10*n} / (40 · {f}²) = {=rc/100:4} m ≈ {rc:1} cm."]),
            P("N", "F", 0, ["Numuneye etkiyen merkezcil kuvvet kaç N'dur?", "What is the centripetal force on the sample, in N?", "Wie groß ist die Zentripetalkraft auf die Probe in N?"],
              ["F = m·a = {=m/1000} kg · {=10*n} m/s² = {F} N. (Yalnız {m} g'lık numuneye etkiyen kuvvet, yaklaşık {=F/10:0} kg'lık bir cismin ağırlığı kadardır.)",
                "F = m·a = {=m/1000} kg · {=10*n} m/s² = {F} N. (The force on a sample of only {m} g equals the weight of a body of about {=F/10:0} kg.)",
                "F = m·a = {=m/1000} kg · {=10*n} m/s² = {F} N. (Die Kraft auf eine Probe von nur {m} g entspricht dem Gewicht eines Körpers von etwa {=F/10:0} kg.)"]),
          ],
        },
        { // k5: dişlili salata kurutucu — kolun devrinden sepetin ivmesi; istenen ivme için kolun devri (ters)
          vars: { hz: { values: [1, 1.5, 2] }, k: { values: [3, 4, 5] }, r: { values: [10, 12] }, n2: { values: [50, 80, 100] },
            f: "k * hz", ng: "40 * f * f * r / 100 / 10", h2: "sqrt(n2 * 10 / (40 * r / 100)) / k" },
          where: ["n2 > ng"],
          figure: figs[5],
          text: X((w) => w("Bir salata kurutucusunda kapaktaki kol çevrildikçe dişli düzeneği sepeti döndürüyor; kol bir tur attığında sepet {k} tur atıyor. Sepetin iç yarıçapı r = {r} cm'dir ve bir çocuk kolu saniyede {hz} devirle çeviriyor. Marul yaprakları sepetin iç duvarına yapışıyor. " + C46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a salad spinner, turning the handle on the lid drives the basket through gears; one turn of the handle makes the basket turn {k} times. The inner radius of the basket is r = {r} cm, and a child turns the handle at {hz} revolutions per second. The lettuce leaves are pressed against the inner wall of the basket. " + C46_not[1] + " Answer the questions below.",
            "Bei einer Salatschleuder treibt die Kurbel im Deckel den Korb über ein Getriebe an; eine Kurbelumdrehung dreht den Korb {k}-mal. Der Innenradius des Korbs ist r = {r} cm, und ein Kind dreht die Kurbel mit {hz} Umdrehungen pro Sekunde. Die Salatblätter liegen an der Innenwand des Korbs. " + C46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("g", "ng", 1, ["Sepet duvarındaki yaprakların merkezcil ivmesi kaç g'dir?", "What is the centripetal acceleration of the leaves at the basket wall, in units of g?", "Wie groß ist die Zentripetalbeschleunigung der Blätter an der Korbwand in Vielfachen von g?"],
              ["Sepetin frekansı: f = {k} · {hz} = {f} devir/s. a = 4π²·f²·r = 40 · {f}² · {=r/100} = {=40*f*f*r/100:1} m/s². a / g = {ng:1} ⇒ a ≈ {ng:1} g.",
                "Frequency of the basket: f = {k} · {hz} = {f} rev/s. a = 4π²·f²·r = 40 · {f}² · {=r/100} = {=40*f*f*r/100:1} m/s². a / g = {ng:1} ⇒ a ≈ {ng:1} g.",
                "Frequenz des Korbs: f = {k} · {hz} = {f} U/s. a = 4π²·f²·r = 40 · {f}² · {=r/100} = {=40*f*f*r/100:1} m/s². a / g = {ng:1} ⇒ a ≈ {ng:1} g."]),
            P(L3("devir/s", "rev/s", "U/s"), "h2", 2, ["Yaprakların ivmesinin {n2} g olması için kol saniyede kaç devirle çevrilmelidir?", "At how many revolutions per second must the handle be turned for the leaves to have an acceleration of {n2} g?", "Mit wie vielen Umdrehungen pro Sekunde muss die Kurbel gedreht werden, damit die Blätter die Beschleunigung {n2} g haben?"],
              ["Gereken ivme {=10*n2} m/s². Sepetin frekansı f = √(a / (40·r)) = √({=10*n2} / {=0.4*r}) = {=k*h2:3} devir/s. Kol, sepetten {k} kat yavaş döner: {=k*h2:3} / {k} ≈ {h2:2} devir/s.",
                "Required acceleration {=10*n2} m/s². Basket frequency f = √(a / (40·r)) = √({=10*n2} / {=0.4*r}) = {=k*h2:3} rev/s. The handle turns {k} times slower: {=k*h2:3} / {k} ≈ {h2:2} rev/s.",
                "Benötigte Beschleunigung {=10*n2} m/s². Korbfrequenz f = √(a / (40·r)) = √({=10*n2} / {=0.4*r}) = {=k*h2:3} U/s. Die Kurbel dreht sich {k}-mal langsamer: {=k*h2:3} / {k} ≈ {h2:2} U/s."]),
          ],
        },
      ],
    });
  }
})();
