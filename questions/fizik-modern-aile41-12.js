// FİZİK · modern (12. sınıf) — açık uçlu kalıplar (#83, aile41-12).
//   Işık basıncı / güneş yelkeni (yazılı; Maarif'te yok): yansıtan yelkenli CubeSat (F = 2IA/c), lazerle itilen minik sonda (F = 2P/c),
//     soğuran siyah levha (F = IA/c), eğik yelken (F = 2IA·cos²θ/c), Mars yakınında yelken (I ∝ 1/d²);
//   Foto-çoğaltıcı / gece görüş (yazılı): gece görüş dürbünü (MCP kazancı), astronomi fotometresi (dinot kazancı δⁿ), PET sintilatörü
//     (gama enerjisinden foton sayısı), nötrino dedektörü (parlama yükü ve atma akımı), güvenlik kamerası (çıkış akımından geriye).
// Işınım şiddetleri ve dedektör verileri gerçekçi değerlerdir. Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const OLC = (f) => f.t({ tr: "(ölçeksiz)", en: "(not to scale)", de: "(nicht maßstäblich)" });
  const PCT = (f, x) => f.t({ tr: "%" + f.n(x), en: f.n(x) + "%", de: f.n(x) + " %" });

  // ---------- fiz12-modern-gunes-yelkeni-acik: ışık basıncı kuvveti (yansıtan 2IA/c, soğuran IA/c); ivme ya da kazanılan hız ----------
  { // aile modern-gunes-yelkeni
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const veri = (f, x, y, satirlar) => satirlar.map((t, i) => f.text(x, y + i * 18, t, { a: "start", halo: true, size: 12 })).join("");
    const C = ["(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)"];
    const I0 = (f) => "I = 1360 W/m²";
    const ok = (f, ys, x1, x2) => ys.map((y) => f.arrow(x1, y, x2, y, "acc", 7)).join("");
    const figs = {
      1: (v, f) => { // Güneş ışığı → yansıtan yelken (kenardan görünüş) + uydu gövdesi; yansıyan ışık geri döner
        const s = f.svg(340, 200), ys = [62, 92, 122, 152];
        s.add(ok(f, ys, 20, 150), ys.map((y) => f.arrow(150, y + 8, 108, y + 8, "thin", 6)).join(""),
          f.line(158, 40, 158, 176, "ln thick"), f.rect(162, 99, 24, 18, "obj", 2), f.line(158, 108, 162, 108),
          f.text(158, 190, FC(f, "yansıtan yelken", "reflecting sail", "reflektierendes Segel"), { cls: "mut", size: 11 }),
          f.text(20, 40, FC(f, "Güneş ışığı", "sunlight", "Sonnenlicht"), { a: "start", cls: "mut", size: 11 }),
          veri(f, 204, 70, [I0(f), "A = " + f.n(v.A) + " m²", "m = " + f.n(v.m) + " kg"]));
        return s;
      },
      2: (v, f) => { // yerdeki lazer dizisi → uzaktaki minik yelkenli sonda (ölçeksiz)
        const s = f.svg(340, 200), sx = 276, sy = 52;
        s.add(f.ground(10, 140, 176));
        for (const x of [24, 50, 76, 102]) s.add(f.rect(x - 9, 156, 18, 20, "obj", 2), f.line(x, 156, sx - 10 + (x - 63) * 0.05, sy + 10, "acc"));
        s.add(f.circle(sx, sy, 16, "obj"), f.dot(sx, sy, 3), f.text(sx, sy - 28, "m = " + f.n(v.m) + " g", { halo: true, size: 12 }),
          f.text(64, 192, FC(f, "lazer dizisi", "laser array", "Laserfeld"), { cls: "mut", size: 11 }),
          veri(f, 16, 22, ["P = " + f.n(v.P) + " GW", "t = " + f.n(v.tl) + " s"]), f.text(210, 186, OLC(f), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // Güneş ışığı → siyah (soğuran) levha; yansıma yok
        const s = f.svg(340, 200), ys = [66, 96, 126, 156];
        s.add(ok(f, ys, 20, 150), f.rect(152, 46, 12, 128, "dot"),
          f.text(158, 190, FC(f, "siyah levha (soğurur)", "black plate (absorbs)", "schwarze Platte (absorbiert)"), { cls: "mut", size: 11 }),
          f.text(20, 40, FC(f, "Güneş ışığı", "sunlight", "Sonnenlicht"), { a: "start", cls: "mut", size: 11 }),
          veri(f, 204, 76, [I0(f), "A = " + f.n(v.A) + " m²", "m = " + f.n(v.m) + " kg"]));
        return s;
      },
      4: (v, f) => { // eğik yelken: normali ışıkla θ açısı yapar; normal kesikli
        const s = f.svg(340, 210), cx = 170, cy = 104, t = (v.th * Math.PI) / 180, ux = Math.sin(t), uy = Math.cos(t), L = 66;
        const ys = [62, 86, 110, 134].filter((y) => Math.abs((y - cy) / uy) < L - 4);
        s.add(f.line(cx - ux * L, cy - uy * L, cx + ux * L, cy + uy * L, "ln thick"));
        for (const y of ys) { const sp = (y - cy) / uy; s.add(f.arrow(20, y, cx + sp * ux - 3, y, "acc", 7)); }
        const nx = Math.cos(t), ny = -Math.sin(t);
        s.add(f.dashed(cx, cy, cx + 70 * nx, cy + 70 * ny), f.dashed(cx, cy, cx + 70, cy),
          f.text(cx + 52 * Math.cos(t / 2), cy - 52 * Math.sin(t / 2), "θ", { halo: true, size: 12 }),
          f.text(20, 40, FC(f, "Güneş ışığı", "sunlight", "Sonnenlicht"), { a: "start", cls: "mut", size: 11 }),
          veri(f, 236, 146, ["θ = " + f.n(v.th) + "°", "A = " + f.n(v.A) + " m²", "m = " + f.n(v.m) + " kg"]), f.text(20, 196, I0(f), { a: "start", halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // Güneş, Dünya ve Mars yörüngeleri (uzaklıklar ölçekli), Mars yakınındaki yelken
        const s = f.svg(340, 210), sx = 30, sy = 96, k = 100;
        const yay = (R) => { const p = []; for (let a = -38; a <= 38; a += 2) { const t = (a * Math.PI) / 180; p.push([sx + R * Math.cos(t), sy + R * Math.sin(t)]); } return f.polyline(p, "dash"); };
        s.add(f.gezegen(sx, sy, 14, "", { yildiz: true }), yay(k), yay(1.52 * k), f.circle(sx + k, sy, 5, "obj"), f.circle(sx + 1.52 * k, sy, 5, "obj"),
          f.text(sx + k, sy + 18, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", size: 11 }), f.text(sx + 1.52 * k + 4, sy + 18, "Mars", { cls: "mut", size: 11 }),
          f.line(sx + 1.52 * k + 12, sy - 34, sx + 1.52 * k + 12, sy - 14, "ln thick"), f.rect(sx + 1.52 * k + 14, sy - 28, 8, 8, "obj", 1),
          f.dimH(sx, sx + k, 160, "d", true, true), f.dimH(sx, sx + 1.52 * k, 182, FC(f, "1,52·d", "1.52·d", "1,52·d"), true, true),
          veri(f, 214, 40, ["I_{" + FC(f, "Dünya", "Earth", "Erde") + "} = 1360 W/m²", "A = " + f.n(v.A) + " m²", "m = " + f.n(v.m) + " kg"]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-gunes-yelkeni-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-gunes-yelkeni",
      type: "yazili",
      parts: [P("μN", "F", 0, ["Işık kuvveti kaç μN olur?", "What is the light force, in μN?", "Wie groß ist die Lichtkraft in μN?"], ["F = 2IA/c", "F = 2IA/c", "F = 2IA/c"]),
        P("m/s", "v", 1, ["Kazanılan hız kaç m/s olur?", "What speed is gained, in m/s?", "Welche Geschwindigkeit wird erreicht, in m/s?"], ["v = (F/m)·t", "v = (F/m)·t", "v = (F/m)·t"])],
      scenarios: [
        { // k1: yansıtan yelkenli CubeSat — F = 2IA/c; d günde kazanılan hız
          vars: { A: { values: [20, 32, 50, 80] }, m: { values: [4, 5, 6, 8] }, d: { values: [10, 20, 30] }, F: "2 * 1360 * A / (3 * pow(10, 8)) * pow(10, 6)", a: "F / pow(10, 6) / m", v: "a * d * 86400" },
          figure: figs[1],
          text: X((w) => w("Küçük bir uydu (CubeSat), Güneş ışığını tamamen yansıtan ince bir yelken açarak yakıtsız itiliyor. Yelkenin alanı A = {A} m², uydunun yelkenle birlikte toplam kütlesi m = {m} kg'dır. Dünya yakınında Güneş ışığının şiddeti I = 1360 W/m²'dir ve ışık yelkene dik geliyor. Yansıtan yüzeye çarpan her foton momentumunun iki katını aktardığından ışık kuvveti F = 2·I·A/c olur. Güneş'in ve Dünya'nın çekimini, ışık şiddetinin değişmesini önemsemeyiniz. " + C[0] + " " + SON[0],
            "A small satellite (CubeSat) is pushed without fuel by opening a thin sail that reflects sunlight completely. The sail area is A = {A} m², and the total mass of the satellite with its sail is m = {m} kg. Near the Earth the intensity of sunlight is I = 1360 W/m², and the light falls perpendicularly on the sail. Since each photon hitting a reflecting surface transfers twice its momentum, the light force is F = 2·I·A/c. Ignore the gravity of the Sun and the Earth and any change in the light intensity. " + C[1] + " " + SON[1],
            "Ein kleiner Satellit (CubeSat) wird ohne Treibstoff angetrieben, indem er ein dünnes Segel ausbreitet, das Sonnenlicht vollständig reflektiert. Die Segelfläche ist A = {A} m², die Gesamtmasse des Satelliten mit Segel m = {m} kg. In Erdnähe beträgt die Intensität des Sonnenlichts I = 1360 W/m², und das Licht fällt senkrecht auf das Segel. Da jedes Photon, das auf eine reflektierende Fläche trifft, das Doppelte seines Impulses überträgt, ist die Lichtkraft F = 2·I·A/c. Vernachlässige die Anziehung von Sonne und Erde sowie jede Änderung der Lichtintensität. " + C[2] + " " + SON[2])),
          parts: [
            P("μN", "F", 0, ["Yelkene etki eden ışık kuvveti kaç μN olur?", "What is the light force on the sail, in μN?", "Wie groß ist die Lichtkraft auf das Segel in μN?"],
              ["Yelkene düşen güç I·A; saniyede gelen momentum I·A/c, yansımada momentum değişimi iki katı: F = 2·I·A/c = 2·1360·{A} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN.",
                "The power falling on the sail is I·A; the momentum arriving per second is I·A/c, and on reflection the change of momentum is twice that: F = 2·I·A/c = 2·1360·{A} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN.",
                "Auf das Segel fällt die Leistung I·A; pro Sekunde kommt der Impuls I·A/c an, bei der Reflexion ist die Impulsänderung doppelt so groß: F = 2·I·A/c = 2·1360·{A} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN."]),
            P("m/s", "v", 1, ["Uydu durgun hâlden başlayarak {d} gün boyunca yalnız bu kuvvetle hızlanırsa kaç m/s hız kazanır?", "If the satellite starts from rest and is accelerated by this force alone for {d} days, what speed does it gain, in m/s?", "Wenn der Satellit aus der Ruhe startet und {d} Tage lang nur durch diese Kraft beschleunigt wird, welche Geschwindigkeit in m/s erreicht er?"],
              ["a = F/m = {F:0}·10⁻⁶ / {m} ≈ {=a*1000000:1}·10⁻⁶ m/s². Süre t = {d}·86400 s. v = a·t ≈ {v:1} m/s.",
                "a = F/m = {F:0}·10⁻⁶ / {m} ≈ {=a*1000000:1}·10⁻⁶ m/s². Time t = {d}·86400 s. v = a·t ≈ {v:1} m/s.",
                "a = F/m = {F:0}·10⁻⁶ / {m} ≈ {=a*1000000:1}·10⁻⁶ m/s². Zeit t = {d}·86400 s. v = a·t ≈ {v:1} m/s."])],
        },
        { // k2: lazerle itilen minik sonda — tüm ışın gücü yelkene: F = 2P/c; t saniyede ulaşılan hız (km/s)
          vars: { P: { values: [20, 50, 100] }, m: { values: [1, 2, 4] }, tl: { values: [2, 5, 10] }, F: "2 * P * pow(10, 9) / (3 * pow(10, 8))", v: "F / (m / 1000) * tl / 1000" },
          figure: figs[2],
          text: X((w) => w("Işık yelkenli minik bir uzay sondası, yerdeki büyük bir lazer dizisinin gönderdiği toplam P = {P} GW güçlü ışınla itiliyor. Işının tamamı, yük dahil kütlesi m = {m} g olan ve ışığı tamamen yansıtan yelkene dik düşüyor. Lazer t = {tl} s süreyle çalışıyor; bu süre boyunca sondanın uzaklaşmasının ışın gücünü değiştirmediğini kabul ediniz. Çekimi ve göreli (relativistik) etkileri önemsemeyiniz. " + C[0] + " " + SON[0],
            "A tiny space probe with a light sail is pushed by a beam of total power P = {P} GW sent by a large laser array on the ground. The whole beam falls perpendicularly on the sail, which reflects light completely and has a mass, payload included, of m = {m} g. The laser works for t = {tl} s; assume that the probe moving away does not change the beam power during this time. Ignore gravity and relativistic effects. " + C[1] + " " + SON[1],
            "Eine winzige Raumsonde mit Lichtsegel wird von einem Strahl der Gesamtleistung P = {P} GW angetrieben, den ein großes Laserfeld am Boden aussendet. Der ganze Strahl fällt senkrecht auf das vollständig reflektierende Segel, dessen Masse einschließlich Nutzlast m = {m} g beträgt. Der Laser arbeitet t = {tl} s lang; nimm an, dass das Wegfliegen der Sonde die Strahlleistung in dieser Zeit nicht ändert. Vernachlässige die Gravitation und relativistische Effekte. " + C[2] + " " + SON[2])),
          parts: [
            P("N", "F", 1, ["Yelkene etki eden ışık kuvveti kaç N olur?", "What is the light force on the sail, in N?", "Wie groß ist die Lichtkraft auf das Segel in N?"],
              ["Saniyede gelen ışığın momentumu P/c; tam yansımada momentum değişimi 2P/c olur: F = 2·P/c = 2·{P}·10⁹ / (3·10⁸) ≈ {F:1} N.",
                "The momentum of the light arriving per second is P/c; on complete reflection the change of momentum is 2P/c: F = 2·P/c = 2·{P}·10⁹ / (3·10⁸) ≈ {F:1} N.",
                "Der pro Sekunde ankommende Impuls des Lichts ist P/c; bei vollständiger Reflexion ist die Impulsänderung 2P/c: F = 2·P/c = 2·{P}·10⁹ / (3·10⁸) ≈ {F:1} N."]),
            P("km/s", "v", 0, ["Durgun hâlden başlayan sonda, lazer kapandığında kaç km/s hıza ulaşmış olur?", "Starting from rest, what speed has the probe reached, in km/s, when the laser is switched off?", "Welche Geschwindigkeit in km/s hat die aus der Ruhe startende Sonde erreicht, wenn der Laser abgeschaltet wird?"],
              ["a = F/m = {F:1} / {=m/1000} ≈ {=F/(m/1000):0} m/s². v = a·t = {=F/(m/1000):0}·{tl} ≈ {=v*1000:0} m/s ≈ {v:0} km/s.",
                "a = F/m = {F:1} / {=m/1000} ≈ {=F/(m/1000):0} m/s². v = a·t = {=F/(m/1000):0}·{tl} ≈ {=v*1000:0} m/s ≈ {v:0} km/s.",
                "a = F/m = {F:1} / {=m/1000} ≈ {=F/(m/1000):0} m/s². v = a·t = {=F/(m/1000):0}·{tl} ≈ {=v*1000:0} m/s ≈ {v:0} km/s."])],
        },
        { // k3: soğuran siyah levha — F = IA/c (yarısı); h saatte kazanılan hız (cm/s)
          vars: { A: { values: [0.5, 1, 2, 4] }, m: { values: [1, 2, 5] }, h: { values: [12, 24, 48] }, F: "1360 * A / (3 * pow(10, 8)) * pow(10, 6)", v: "F / pow(10, 6) / m * h * 3600 * 100" },
          figure: figs[3],
          text: X((w) => w("Uzayda, Güneş'e Dünya kadar uzak bir noktada serbest duran ve ışığı tamamen soğuran siyah bir levha, yüzü Güneş ışınlarına dik olacak biçimde tutulup bırakılıyor. Levhanın alanı A = {A} m², kütlesi m = {m} kg'dır; orada Güneş ışığının şiddeti I = 1360 W/m²'dir. Soğuran yüzeye çarpan her foton yalnızca kendi momentumunu aktarır. Çekim kuvvetlerini önemsemeyiniz. " + C[0] + " " + SON[0],
            "In space, at a point as far from the Sun as the Earth, a black plate that absorbs light completely is held with its face perpendicular to the sunlight and then released. The plate has area A = {A} m² and mass m = {m} kg; the intensity of sunlight there is I = 1360 W/m². Each photon hitting an absorbing surface transfers only its own momentum. Ignore gravitational forces. " + C[1] + " " + SON[1],
            "Im Weltraum, an einem Punkt, der so weit von der Sonne entfernt ist wie die Erde, wird eine schwarze Platte, die Licht vollständig absorbiert, mit ihrer Fläche senkrecht zum Sonnenlicht gehalten und dann losgelassen. Die Platte hat die Fläche A = {A} m² und die Masse m = {m} kg; die Intensität des Sonnenlichts beträgt dort I = 1360 W/m². Jedes Photon, das auf eine absorbierende Fläche trifft, überträgt nur seinen eigenen Impuls. Vernachlässige die Gravitationskräfte. " + C[2] + " " + SON[2])),
          parts: [
            P("μN", "F", 2, ["Levhaya etki eden ışık kuvveti kaç μN olur?", "What is the light force on the plate, in μN?", "Wie groß ist die Lichtkraft auf die Platte in μN?"],
              ["Fotonlar soğurulduğu için momentum değişimi gelen momentuma eşittir: F = I·A/c = 1360·{A} / (3·10⁸) ≈ {F:2}·10⁻⁶ N = {F:2} μN (aynı alanlı ayna yelkenin yarısı).",
                "Since the photons are absorbed, the change of momentum equals the incoming momentum: F = I·A/c = 1360·{A} / (3·10⁸) ≈ {F:2}·10⁻⁶ N = {F:2} μN (half that on a mirror sail of the same area).",
                "Da die Photonen absorbiert werden, ist die Impulsänderung gleich dem ankommenden Impuls: F = I·A/c = 1360·{A} / (3·10⁸) ≈ {F:2}·10⁻⁶ N = {F:2} μN (halb so viel wie bei einem gleich großen Spiegelsegel)."]),
            P("cm/s", "v", 1, ["Levha durgun hâlden başlayarak {h} saatte kaç cm/s hız kazanır?", "Starting from rest, what speed does the plate gain in {h} hours, in cm/s?", "Welche Geschwindigkeit in cm/s erreicht die Platte aus der Ruhe in {h} Stunden?"],
              ["a = F/m = {F:2}·10⁻⁶ / {m} m/s²; t = {h}·3600 s. v = a·t ≈ {=v/100:4} m/s ≈ {v:1} cm/s.",
                "a = F/m = {F:2}·10⁻⁶ / {m} m/s²; t = {h}·3600 s. v = a·t ≈ {=v/100:4} m/s ≈ {v:1} cm/s.",
                "a = F/m = {F:2}·10⁻⁶ / {m} m/s²; t = {h}·3600 s. v = a·t ≈ {=v/100:4} m/s ≈ {v:1} cm/s."])],
        },
        { // k4: eğik yelken — F = 2IA·cos²θ/c; aracın ivmesi (μm/s²)
          vars: { A: { values: [100, 200, 400] }, th: { values: [30, 45, 60] }, m: { values: [50, 100, 200] }, c2: "cos(th) * cos(th)", F: "2 * 1360 * A * c2 / (3 * pow(10, 8)) * pow(10, 6)", a: "F / m" },
          figure: figs[4],
          text: X((w) => w("Dünya yörüngesinde, Güneş'e Dünya kadar uzaktaki güneş yelkenli bir araç yön değiştirmek için yelkenini eğiyor: yelkenin normali ile Güneş ışınları arasındaki açı θ = {th}° oluyor. Yelken ışığı tamamen yansıtır, alanı A = {A} m², aracın toplam kütlesi m = {m} kg'dır; Güneş ışığının şiddeti I = 1360 W/m²'dir. Eğik gelişte yelkene düşen güç cos θ ile, her fotonun yelkene dik momentum değişimi de cos θ ile çarpılır; kuvvet yelkene diktir ve F = 2·I·A·cos²θ/c olur. Çekim kuvvetlerini önemsemeyiniz. " + C[0] + " " + SON[0],
            "In Earth orbit, at the Earth's distance from the Sun, a solar-sail craft tilts its sail to change direction: the angle between the sail's normal and the sunlight becomes θ = {th}°. The sail reflects light completely, its area is A = {A} m², and the total mass of the craft is m = {m} kg; the intensity of sunlight is I = 1360 W/m². For oblique incidence, the power falling on the sail is multiplied by cos θ, and so is each photon's change of momentum perpendicular to the sail; the force is perpendicular to the sail and F = 2·I·A·cos²θ/c. Ignore gravitational forces. " + C[1] + " " + SON[1],
            "Auf einer Erdumlaufbahn, im Abstand der Erde von der Sonne, neigt ein Sonnensegler sein Segel, um die Richtung zu ändern: Der Winkel zwischen der Segelnormalen und dem Sonnenlicht wird θ = {th}°. Das Segel reflektiert Licht vollständig, seine Fläche ist A = {A} m², die Gesamtmasse des Fahrzeugs m = {m} kg; die Intensität des Sonnenlichts beträgt I = 1360 W/m². Bei schrägem Einfall wird die auf das Segel fallende Leistung mit cos θ multipliziert, ebenso die Impulsänderung jedes Photons senkrecht zum Segel; die Kraft steht senkrecht auf dem Segel, und es gilt F = 2·I·A·cos²θ/c. Vernachlässige die Gravitationskräfte. " + C[2] + " " + SON[2])),
          parts: [
            P("μN", "F", 0, ["Yelkene etki eden ışık kuvveti kaç μN olur?", "What is the light force on the sail, in μN?", "Wie groß ist die Lichtkraft auf das Segel in μN?"],
              ["cos²{th}° = {c2:2}. F = 2·I·A·cos²θ/c = 2·1360·{A}·{c2:2} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN.",
                "cos²{th}° = {c2:2}. F = 2·I·A·cos²θ/c = 2·1360·{A}·{c2:2} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN.",
                "cos²{th}° = {c2:2}. F = 2·I·A·cos²θ/c = 2·1360·{A}·{c2:2} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN."]),
            P("μm/s²", "a", 2, ["Aracın bu kuvvetle kazandığı ivme kaç μm/s² olur?", "What acceleration does the craft get from this force, in μm/s²?", "Welche Beschleunigung in μm/s² erhält das Fahrzeug durch diese Kraft?"],
              ["a = F/m = {F:0}·10⁻⁶ N / {m} kg ≈ {a:2}·10⁻⁶ m/s² = {a:2} μm/s².", "a = F/m = {F:0}·10⁻⁶ N / {m} kg ≈ {a:2}·10⁻⁶ m/s² = {a:2} μm/s².", "a = F/m = {F:0}·10⁻⁶ N / {m} kg ≈ {a:2}·10⁻⁶ m/s² = {a:2} μm/s²."])],
        },
        { // k5: Mars yakınında — önce I = 1360/1,52²; F = 2IA/c; d günde kazanılan hız
          vars: { A: { values: [32, 50, 80, 100] }, m: { values: [5, 8, 10, 20] }, d: { values: [10, 30, 60] }, IM: "1360 / (1.52 * 1.52)", F: "2 * IM * A / (3 * pow(10, 8)) * pow(10, 6)", v: "F / pow(10, 6) / m * d * 86400" },
          figure: figs[5],
          text: X((w) => w("Güneş yelkenli bir araştırma sondası Mars'ın yakınına ulaşmıştır. Mars'ın Güneş'e uzaklığı Dünya'nınkinin 1,52 katıdır; Dünya yakınında Güneş ışığının şiddeti 1360 W/m²'dir ve şiddet, Güneş'e uzaklığın karesiyle ters orantılı azalır. Sondanın ışığı tamamen yansıtan yelkeninin alanı A = {A} m², sondanın toplam kütlesi m = {m} kg'dır; ışık yelkene dik geliyor. Mars yakınında kaldığı sürece ışık şiddetinin değişmediğini kabul ediniz; çekim kuvvetlerini önemsemeyiniz. " + C[0] + " " + SON[0],
            "A solar-sail research probe has reached the vicinity of Mars. Mars is 1.52 times as far from the Sun as the Earth; near the Earth the intensity of sunlight is 1360 W/m², and the intensity decreases in inverse proportion to the square of the distance from the Sun. The probe's completely reflecting sail has area A = {A} m², and the probe's total mass is m = {m} kg; the light falls perpendicularly on the sail. Assume that the light intensity does not change while the probe stays near Mars; ignore gravitational forces. " + C[1] + " " + SON[1],
            "Eine Forschungssonde mit Sonnensegel hat die Umgebung des Mars erreicht. Der Mars ist 1,52-mal so weit von der Sonne entfernt wie die Erde; in Erdnähe beträgt die Intensität des Sonnenlichts 1360 W/m², und die Intensität nimmt umgekehrt proportional zum Quadrat des Sonnenabstands ab. Das vollständig reflektierende Segel der Sonde hat die Fläche A = {A} m², die Gesamtmasse der Sonde ist m = {m} kg; das Licht fällt senkrecht auf das Segel. Nimm an, dass sich die Lichtintensität in Marsnähe nicht ändert; vernachlässige die Gravitationskräfte. " + C[2] + " " + SON[2])),
          parts: [
            P("μN", "F", 0, ["Mars yakınında yelkene etki eden ışık kuvveti kaç μN olur?", "What is the light force on the sail near Mars, in μN?", "Wie groß ist die Lichtkraft auf das Segel in Marsnähe in μN?"],
              ["I<sub>Mars</sub> = 1360 / 1,52² ≈ {IM:0} W/m². F = 2·I·A/c = 2·{IM:0}·{A} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN.",
                "I<sub>Mars</sub> = 1360 / 1.52² ≈ {IM:0} W/m². F = 2·I·A/c = 2·{IM:0}·{A} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN.",
                "I<sub>Mars</sub> = 1360 / 1,52² ≈ {IM:0} W/m². F = 2·I·A/c = 2·{IM:0}·{A} / (3·10⁸) ≈ {F:0}·10⁻⁶ N = {F:0} μN."]),
            P("m/s", "v", 1, ["Sonda bu kuvvetle {d} gün boyunca hızlanırsa hızı kaç m/s artar?", "If the probe is accelerated by this force for {d} days, by how many m/s does its speed increase?", "Um wie viele m/s nimmt die Geschwindigkeit der Sonde zu, wenn sie {d} Tage lang durch diese Kraft beschleunigt wird?"],
              ["a = F/m = {F:0}·10⁻⁶ / {m} m/s²; t = {d}·86400 s. Δv = a·t ≈ {v:1} m/s.", "a = F/m = {F:0}·10⁻⁶ / {m} m/s²; t = {d}·86400 s. Δv = a·t ≈ {v:1} m/s.", "a = F/m = {F:0}·10⁻⁶ / {m} m/s²; t = {d}·86400 s. Δv = a·t ≈ {v:1} m/s."])],
        },
      ],
    });
  }

  // ---------- fiz12-modern-gece-gorus-acik: foton sayısı (P·λ/hc), kuantum verimi → fotoelektron; kazanç → çıkış akımı ----------
  { // aile modern-gece-gorus
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const veri = (f, x, y, satirlar) => satirlar.map((t, i) => f.text(x, y + i * 18, t, { a: "start", halo: true, size: 12 })).join("");
    const K = ["(h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J; elektron yükü e = 1,6·10⁻¹⁹ C)", "(h·c = 1240 eV·nm; 1 eV = 1.6·10⁻¹⁹ J; electron charge e = 1.6·10⁻¹⁹ C)", "(h·c = 1240 eV·nm; 1 eV = 1,6·10⁻¹⁹ J; Elektronenladung e = 1,6·10⁻¹⁹ C)"];
    const QV = ["Kuantum verimi, sökülen fotoelektron sayısının fotokatoda düşen foton sayısına oranıdır. ", "The quantum efficiency is the ratio of the number of photoelectrons emitted to the number of photons falling on the photocathode. ", "Die Quantenausbeute ist das Verhältnis der Zahl der ausgelösten Photoelektronen zur Zahl der auf die Photokathode fallenden Photonen. "];
    const E6 = L3("× 10⁶ elektron/s", "× 10⁶ electrons/s", "× 10⁶ Elektronen/s");
    const isik = (f, x1, y1, x2, y2) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = [[x1, y1]];
      for (let t = 5; t < L - 12; t += 5) { const s = (t / 5) % 2 ? 3 : -3; p.push([x1 + ux * t - uy * s, y1 + uy * t + ux * s]); }
      return f.polyline(p, "acc") + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, "acc", 7);
    };
    const mercek = (f, x, y, h) => { const p = []; for (let i = 0; i <= 40; i++) { const t = (i / 40) * 2 * Math.PI; p.push([x + 7 * Math.cos(t), y + h * Math.sin(t)]); } return f.poly(p, "obj"); };
    const figs = {
      1: (v, f) => { // gece görüş tüpü: objektif → fotokatot → MCP → fosfor ekran → göz
        const s = f.svg(340, 200), y = 110;
        s.add(mercek(f, 34, y, 36), f.dashed(34, y - 30, 104, y), f.dashed(34, y + 30, 104, y), isik(f, 2, y - 46, 26, y - 30),
          f.rect(96, 66, 180, 88, "ghost", 10), f.line(106, 78, 106, 142, "ln thick"), f.rect(150, 80, 34, 60, "obj", 2));
        for (let k = 0; k < 6; k++) s.add(f.line(152, 84 + k * 10, 182, 90 + k * 10, "thin"));
        s.add(f.arrow(110, y, 146, y, "ln", 6), f.arrow(188, y, 230, y, "ln", 6), f.line(238, 78, 238, 142, "screen"), f.arrow(280, y, 298, y, "ln", 6), f.text(302, y, FC(f, "göz", "eye", "Auge"), { a: "start", cls: "mut", size: 11 }),
          f.text(106, 168, FC(f, "fotokatot", "photocathode", "Photokathode"), { cls: "mut", size: 11 }), f.text(167, 186, "MCP", { cls: "mut", size: 11 }),
          f.text(238, 168, FC(f, "ekran", "screen", "Schirm"), { cls: "mut", size: 11 }),
          veri(f, 16, 18, ["λ = " + f.n(v.lam) + " nm,  P = " + f.n(v.P) + " pW", "η = " + PCT(f, v.eta) + ",  G = " + f.n(v.G) + "·10⁴"]));
        return s;
      },
      2: (v, f) => { // foto-çoğaltıcı tüp: fotokatot, 10 dinot (zikzak elektron yolu), anot
        const s = f.svg(340, 200), y = 116;
        s.add(f.rect(40, 72, 290, 88, "ghost", 14), f.line(54, 84, 54, 148, "ln thick"), isik(f, 4, y, 50, y));
        const P = [[56, y]];
        for (let i = 0; i < 10; i++) { const x = 84 + i * 22, top = i % 2 === 0, yy = top ? 90 : 142; s.add(f.rect(x - 8, top ? yy - 6 : yy, 16, 6, "obj", 1)); P.push([x, top ? yy : yy]); }
        P.push([310, y]);
        s.add(f.polyline(P, "acc"), f.line(312, 92, 312, 140, "ln thick"),
          f.text(54, 172, FC(f, "fotokatot", "photocathode", "Photokathode"), { cls: "mut", size: 11 }), f.text(186, 176, FC(f, "10 dinot, δ = ", "10 dynodes, δ = ", "10 Dynoden, δ = ") + f.n(v.dl), { halo: true, size: 12 }),
          f.text(312, 172, FC(f, "anot", "anode", "Anode"), { cls: "mut", size: 11 }),
          veri(f, 16, 20, ["λ = 500 nm,  P = " + f.n(v.P) + " fW", "η = " + PCT(f, v.eta)]));
        return s;
      },
      3: (v, f) => { // PET halkası: hasta, karşılıklı iki gama fotonu; yanda kristal + foto-çoğaltıcı büyütülmüş
        const s = f.svg(340, 210), cx = 84, cy = 112, R = 64;
        for (let i = 0; i < 18; i++) { const t = (i / 18) * 2 * Math.PI; s.add(`<g transform="rotate(${((t * 180) / Math.PI).toFixed(1)} ${(cx + R * Math.cos(t)).toFixed(1)} ${(cy + R * Math.sin(t)).toFixed(1)})">` + f.rect(cx + R * Math.cos(t) - 6, cy + R * Math.sin(t) - 5, 12, 10, i === 0 ? "dot" : "obj", 1) + "</g>"); }
        s.add(f.circle(cx, cy, 22, "liq"), f.dot(cx, cy, 2.5), f.arrow(cx + 3, cy, cx + R - 9, cy, "acc", 7), f.arrow(cx - 3, cy, cx - R + 9, cy, "acc", 7),
          f.text(cx + 24, cy - 16, "511 keV", { a: "start", halo: true, size: 11 }), f.dashed(cx + R + 8, cy, 192, cy),
          f.rect(196, 98, 30, 30, "liq3"), f.rect(196, 98, 30, 30, "ghost"), f.rect(226, 100, 76, 26, "obj", 8),
          f.text(211, 142, FC(f, "kristal", "crystal", "Kristall"), { cls: "mut", size: 11 }), f.text(264, 142, "PMT", { cls: "mut", size: 11 }),
          veri(f, 180, 24, [FC(f, "ışık: ", "light: ", "Licht: ") + PCT(f, v.y) + ", λ = 420 nm", "η = " + PCT(f, v.eta) + ",  G = 10⁶", "R = " + f.n(v.R) + "·10³ /s"]));
        return s;
      },
      4: (v, f) => { // su dolu nötrino dedektörü: parçacık izi, Çerenkov ışık konisi, duvardaki tüp
        const s = f.svg(360, 210), px = 120, py = 112;
        s.add(f.rect(20, 40, 222, 150, "liq"), f.rect(20, 40, 222, 150, "ghost"));
        for (const [x, y] of [[50, 40], [90, 40], [130, 40], [170, 40], [210, 40], [242, 70], [242, 150]]) s.add(f.circle(x, y, 8, "obj"));
        s.add(f.circle(242, 110, 11, "obj"), f.arrow(46, 176, px, py, "ln thick", 8), f.dashed(px, py, 234, 96), f.dashed(px, py, 234, 124), isik(f, 170, 110, 228, 110),
          f.text(60, 150, FC(f, "parçacık", "particle", "Teilchen"), { a: "start", halo: true, size: 11 }), f.text(258, 134, "PMT", { a: "start", cls: "mut", size: 11 }),
          veri(f, 262, 40, ["λ = 390 nm", "E = " + f.n(v.Ef) + "·10⁻¹⁷ J", "η = " + PCT(f, v.eta), "G = 10⁷", "Δt = " + f.n(v.dt) + " ns"]));
        return s;
      },
      5: (v, f) => { // güvenlik kamerası: kızılötesi LED aydınlatma → kişi → yansıyan ışık → kamera (yoğunlaştırıcı tüp)
        const s = f.svg(340, 200);
        s.add(f.ground(16, 120, 170), f.kisi(64, 170, 70, -1), f.rect(220, 92, 76, 42, "obj", 4), f.rect(204, 100, 16, 26, "obj", 2), f.rect(236, 62, 44, 16, "obj", 3));
        for (const x of [244, 254, 264, 274]) s.add(f.circle(x, 70, 3, "lamp"));
        s.add(isik(f, 232, 66, 98, 104), isik(f, 98, 130, 200, 114),
          f.text(258, 150, FC(f, "kamera", "camera", "Kamera"), { cls: "mut", size: 11 }), f.text(258, 48, FC(f, "IR aydınlatma", "IR illuminator", "IR-Strahler"), { cls: "mut", size: 11 }),
          veri(f, 186, 164, ["I = " + f.n(v.I) + " nA,  G = " + f.n(v.G) + "·10⁴"]), veri(f, 16, 20, ["λ = 850 nm,  η = " + PCT(f, v.eta)]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-gece-gorus-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-gece-gorus", outcome: "FİZ.12.4.3",
      type: "yazili",
      parts: [P(E6, "ne", 2, ["Saniyedeki fotoelektron sayısı kaç ·10⁶'dır?", "How many photoelectrons per second, in units of 10⁶?", "Wie viele Photoelektronen pro Sekunde, in Einheiten von 10⁶?"], ["n = η·P/E", "n = η·P/E", "n = η·P/E"]),
        P("nA", "I", 2, ["Çıkış akımı kaç nA olur?", "What is the output current, in nA?", "Wie groß ist der Ausgangsstrom in nA?"], ["I = G·n·e", "I = G·n·e", "I = G·n·e"])],
      scenarios: [
        { // k1: gece görüş dürbünü — P (pW), λ, η → fotoelektron/s; MCP kazancı G → çıkış akımı (nA)
          vars: { lam: { values: [800, 850, 900] }, P: { values: [0.5, 1, 2, 4] }, eta: { values: [15, 20, 25, 30] }, G: { values: [1, 2, 5] },
            Ef: "1240 / lam", EJ: "Ef * 1.6", Nf: "P * pow(10, -12) / (EJ * pow(10, -19)) / pow(10, 6)", ne: "Nf * eta / 100", I: "ne * pow(10, 6) * G * pow(10, 4) * 1.6 * pow(10, -19) * pow(10, 9)" },
          figure: figs[1],
          text: X((w) => w("Bir gece görüş dürbününün görüntü yoğunlaştırıcı tüpünde, objektifin topladığı zayıf ışık bir fotokatoda düşer; fotokatottan sökülen fotoelektronlar bir mikrokanal plakada (MCP) çoğaltılır ve fosfor ekrana çarparak parlak bir görüntü oluşturur. Fotokatoda λ = {lam} nm dalga boylu, toplam P = {P} pW gücünde yakın kızılötesi ışık düşüyor (1 pW = 10⁻¹² W). " + QV[0] + "Fotokatodun kuantum verimi %{eta}, MCP'nin kazancı (her fotoelektrondan çıkan elektron sayısı) G = {G}·10⁴'tür. " + K[0] + " " + SON[0],
            "In the image-intensifier tube of night-vision binoculars, the faint light collected by the objective falls on a photocathode; the photoelectrons emitted from the photocathode are multiplied in a microchannel plate (MCP) and strike a phosphor screen, forming a bright image. Near-infrared light of wavelength λ = {lam} nm and total power P = {P} pW falls on the photocathode (1 pW = 10⁻¹² W). " + QV[1] + "The quantum efficiency of the photocathode is {eta}%, and the gain of the MCP (the number of electrons produced from each photoelectron) is G = {G}·10⁴. " + K[1] + " " + SON[1],
            "In der Bildverstärkerröhre eines Nachtsichtfernglases fällt das schwache, vom Objektiv gesammelte Licht auf eine Photokathode; die dort ausgelösten Photoelektronen werden in einer Mikrokanalplatte (MCP) vervielfacht und treffen auf einen Leuchtschirm, wo sie ein helles Bild erzeugen. Auf die Photokathode fällt nahes Infrarotlicht der Wellenlänge λ = {lam} nm mit der Gesamtleistung P = {P} pW (1 pW = 10⁻¹² W). " + QV[2] + "Die Quantenausbeute der Photokathode beträgt {eta} %, die Verstärkung der MCP (Zahl der Elektronen aus jedem Photoelektron) G = {G}·10⁴. " + K[2] + " " + SON[2])),
          parts: [
            P(E6, "ne", 2, ["Fotokatottan saniyede kaç fotoelektron sökülür? (Cevabı 10⁶ biriminde yazınız.)", "How many photoelectrons are emitted from the photocathode per second? (Give the answer in units of 10⁶.)", "Wie viele Photoelektronen werden pro Sekunde aus der Photokathode ausgelöst? (Gib die Antwort in Einheiten von 10⁶ an.)"],
              ["Bir fotonun enerjisi E = 1240/{lam} ≈ {Ef:3} eV ≈ {EJ:3}·10⁻¹⁹ J. Saniyede gelen foton sayısı N = P/E = {P}·10⁻¹² / ({EJ:3}·10⁻¹⁹) ≈ {Nf:2}·10⁶. Fotoelektron sayısı n = η·N = {=eta/100}·{Nf:2}·10⁶ ≈ {ne:2}·10⁶ /s.",
                "One photon has energy E = 1240/{lam} ≈ {Ef:3} eV ≈ {EJ:3}·10⁻¹⁹ J. The number of photons arriving per second is N = P/E = {P}·10⁻¹² / ({EJ:3}·10⁻¹⁹) ≈ {Nf:2}·10⁶. The number of photoelectrons is n = η·N = {=eta/100}·{Nf:2}·10⁶ ≈ {ne:2}·10⁶ per second.",
                "Ein Photon hat die Energie E = 1240/{lam} ≈ {Ef:3} eV ≈ {EJ:3}·10⁻¹⁹ J. Pro Sekunde kommen N = P/E = {P}·10⁻¹² / ({EJ:3}·10⁻¹⁹) ≈ {Nf:2}·10⁶ Photonen an. Die Zahl der Photoelektronen ist n = η·N = {=eta/100}·{Nf:2}·10⁶ ≈ {ne:2}·10⁶ pro Sekunde."]),
            P("nA", "I", 2, ["MCP'den çıkıp ekrana giden elektron akımı kaç nA olur?", "What is the electron current leaving the MCP towards the screen, in nA?", "Wie groß ist der Elektronenstrom, der die MCP in Richtung Schirm verlässt, in nA?"],
              ["Saniyede ekrana giden elektron sayısı G·n = {G}·10⁴·{ne:2}·10⁶. I = G·n·e = {G}·10⁴·{ne:2}·10⁶·1,6·10⁻¹⁹ ≈ {I:2}·10⁻⁹ A = {I:2} nA.",
                "The number of electrons reaching the screen per second is G·n = {G}·10⁴·{ne:2}·10⁶. I = G·n·e = {G}·10⁴·{ne:2}·10⁶·1.6·10⁻¹⁹ ≈ {I:2}·10⁻⁹ A = {I:2} nA.",
                "Pro Sekunde erreichen G·n = {G}·10⁴·{ne:2}·10⁶ Elektronen den Schirm. I = G·n·e = {G}·10⁴·{ne:2}·10⁶·1,6·10⁻¹⁹ ≈ {I:2}·10⁻⁹ A = {I:2} nA."])],
        },
        { // k2: astronomi fotometresi (PMT) — P (fW) → fotoelektron/s; 10 dinot, δ¹⁰ kazanç → anot akımı (nA)
          vars: { P: { values: [20, 50, 100] }, eta: { values: [20, 25, 30] }, dl: { values: [3, 4] }, EJ: "1240 / 500 * 1.6", ne: "P * pow(10, -15) / (EJ * pow(10, -19)) * eta / 100",
            G: "pow(dl, 10)", I: "ne * G * 1.6 * pow(10, -19) * pow(10, 9)" },
          figure: figs[2],
          text: X((w) => w("Bir teleskobun arkasındaki fotoelektrik fotometrede, bir yıldızın ışığı yalnız λ = 500 nm dalga boylu ışığı geçiren bir süzgeçten sonra bir foto-çoğaltıcı tüpün (PMT) fotokatoduna düşüyor; fotokatoda düşen ışık gücü P = {P} fW'tır (1 fW = 10⁻¹⁵ W). " + QV[0] + "Fotokatodun kuantum verimi %{eta} olarak ölçülmüştür. Tüpte 10 dinot vardır; her dinot, kendisine çarpan her elektron için δ = {dl} ikincil elektron salar ve bunlar bir sonraki dinota hızlandırılır. " + K[0] + " " + SON[0],
            "In a photoelectric photometer behind a telescope, the light of a star passes a filter that transmits only light of wavelength λ = 500 nm and then falls on the photocathode of a photomultiplier tube (PMT); the light power falling on the photocathode is P = {P} fW (1 fW = 10⁻¹⁵ W). " + QV[1] + "The quantum efficiency of the photocathode is {eta}%. The tube has 10 dynodes; each dynode releases δ = {dl} secondary electrons for every electron that strikes it, and these are accelerated to the next dynode. " + K[1] + " " + SON[1],
            "In einem lichtelektrischen Photometer hinter einem Teleskop fällt das Licht eines Sterns nach einem Filter, der nur Licht der Wellenlänge λ = 500 nm durchlässt, auf die Photokathode einer Photomultiplier-Röhre (PMT); die auf die Photokathode fallende Lichtleistung beträgt P = {P} fW (1 fW = 10⁻¹⁵ W). " + QV[2] + "Die Quantenausbeute der Photokathode beträgt {eta} %. Die Röhre hat 10 Dynoden; jede Dynode setzt für jedes auftreffende Elektron δ = {dl} Sekundärelektronen frei, die zur nächsten Dynode beschleunigt werden. " + K[2] + " " + SON[2])),
          parts: [
            P(L3("elektron/s", "electrons/s", "Elektronen/s"), "ne", 0, ["Fotokatottan saniyede kaç fotoelektron sökülür?", "How many photoelectrons are emitted from the photocathode per second?", "Wie viele Photoelektronen werden pro Sekunde aus der Photokathode ausgelöst?"],
              ["Foton enerjisi E = 1240/500 = 2,48 eV = {EJ:3}·10⁻¹⁹ J. N = P/E = {P}·10⁻¹⁵ / ({EJ:3}·10⁻¹⁹) ≈ {=ne*100/eta:0} foton/s. n = η·N = {=eta/100}·{=ne*100/eta:0} ≈ {ne:0} fotoelektron/s.",
                "Photon energy E = 1240/500 = 2.48 eV = {EJ:3}·10⁻¹⁹ J. N = P/E = {P}·10⁻¹⁵ / ({EJ:3}·10⁻¹⁹) ≈ {=ne*100/eta:0} photons/s. n = η·N = {=eta/100}·{=ne*100/eta:0} ≈ {ne:0} photoelectrons/s.",
                "Photonenenergie E = 1240/500 = 2,48 eV = {EJ:3}·10⁻¹⁹ J. N = P/E = {P}·10⁻¹⁵ / ({EJ:3}·10⁻¹⁹) ≈ {=ne*100/eta:0} Photonen/s. n = η·N = {=eta/100}·{=ne*100/eta:0} ≈ {ne:0} Photoelektronen/s."]),
            P("nA", "I", 3, ["Tüpün anot akımı kaç nA olur?", "What is the anode current of the tube, in nA?", "Wie groß ist der Anodenstrom der Röhre in nA?"],
              ["Her dinotta elektron sayısı δ katına çıkar; 10 dinottan sonra kazanç G = δ¹⁰ = {dl}¹⁰ = {G:0}. I = G·n·e = {G:0}·{ne:0}·1,6·10⁻¹⁹ ≈ {I:3}·10⁻⁹ A = {I:3} nA.",
                "At each dynode the number of electrons is multiplied by δ; after 10 dynodes the gain is G = δ¹⁰ = {dl}¹⁰ = {G:0}. I = G·n·e = {G:0}·{ne:0}·1.6·10⁻¹⁹ ≈ {I:3}·10⁻⁹ A = {I:3} nA.",
                "An jeder Dynode wird die Elektronenzahl mit δ multipliziert; nach 10 Dynoden ist die Verstärkung G = δ¹⁰ = {dl}¹⁰ = {G:0}. I = G·n·e = {G:0}·{ne:0}·1,6·10⁻¹⁹ ≈ {I:3}·10⁻⁹ A = {I:3} nA."])],
        },
        { // k3: PET sintilatörü — 511 keV'nin y%'si 420 nm ışığa: gama başına fotoelektron; R gama/s ve G = 10⁶ ile ortalama anot akımı (μA)
          vars: { y: { values: [8, 9, 10] }, eta: { values: [20, 25, 30] }, R: { values: [2, 5, 10] }, Ef: "1240 / 420", Nf: "511000 * y / 100 / Ef", ne: "Nf * eta / 100",
            I: "R * 1000 * ne * pow(10, 6) * 1.6 * pow(10, -19) * pow(10, 6)" },
          figure: figs[3],
          text: X((w) => w("Bir PET tarayıcısında, hastaya verilen ilaçtaki pozitronların elektronlarla yok olmasından 511 keV'lik gama fotonları çıkar. Bir gama fotonu, dedektör halkasındaki bir sintilatör kristalinde tamamen soğuruluyor; kristal bu enerjinin %{y} kadarını λ = 420 nm dalga boylu görünür ışığa çeviriyor. Bu ışığın tamamı bir foto-çoğaltıcı tüpün fotokatoduna ulaşıyor. " + QV[0] + "Fotokatodun kuantum verimi %{eta}, tüpün kazancı G = 10⁶'dır. Bu dedektör saniyede ortalama R = {R}·10³ gama fotonu algılıyor. " + K[0] + " " + SON[0],
            "In a PET scanner, 511 keV gamma photons come from the annihilation of positrons from the tracer given to the patient with electrons. A gamma photon is completely absorbed in a scintillator crystal of the detector ring; the crystal turns {y}% of this energy into visible light of wavelength λ = 420 nm. All of this light reaches the photocathode of a photomultiplier tube. " + QV[1] + "The quantum efficiency of the photocathode is {eta}%, and the gain of the tube is G = 10⁶. This detector registers on average R = {R}·10³ gamma photons per second. " + K[1] + " " + SON[1],
            "In einem PET-Scanner entstehen 511-keV-Gammaphotonen, wenn Positronen aus dem dem Patienten verabreichten Tracer mit Elektronen zerstrahlen. Ein Gammaphoton wird in einem Szintillatorkristall des Detektorrings vollständig absorbiert; der Kristall wandelt {y} % dieser Energie in sichtbares Licht der Wellenlänge λ = 420 nm um. Dieses Licht erreicht vollständig die Photokathode einer Photomultiplier-Röhre. " + QV[2] + "Die Quantenausbeute der Photokathode beträgt {eta} %, die Verstärkung der Röhre G = 10⁶. Dieser Detektor registriert im Mittel R = {R}·10³ Gammaphotonen pro Sekunde. " + K[2] + " " + SON[2])),
          parts: [
            P("", "ne", 0, ["Bir gama fotonu başına fotokatottan ortalama kaç fotoelektron sökülür?", "On average, how many photoelectrons are emitted from the photocathode per gamma photon?", "Wie viele Photoelektronen werden im Mittel pro Gammaphoton aus der Photokathode ausgelöst?"],
              ["Işığa dönen enerji 511000·{=y/100} = {=511000*y/100:0} eV. Bir ışık fotonunun enerjisi 1240/420 ≈ {Ef:3} eV, foton sayısı N ≈ {=511000*y/100:0}/{Ef:3} ≈ {Nf:0}. Fotoelektron sayısı n = η·N = {=eta/100}·{Nf:0} ≈ {ne:0}.",
                "The energy turned into light is 511000·{=y/100} = {=511000*y/100:0} eV. One light photon has energy 1240/420 ≈ {Ef:3} eV, so the number of photons is N ≈ {=511000*y/100:0}/{Ef:3} ≈ {Nf:0}. The number of photoelectrons is n = η·N = {=eta/100}·{Nf:0} ≈ {ne:0}.",
                "Die in Licht umgewandelte Energie ist 511000·{=y/100} = {=511000*y/100:0} eV. Ein Lichtphoton hat die Energie 1240/420 ≈ {Ef:3} eV, also ist die Photonenzahl N ≈ {=511000*y/100:0}/{Ef:3} ≈ {Nf:0}. Die Zahl der Photoelektronen ist n = η·N = {=eta/100}·{Nf:0} ≈ {ne:0}."]),
            P("μA", "I", 2, ["Dedektörün ortalama anot akımı kaç μA olur?", "What is the mean anode current of the detector, in μA?", "Wie groß ist der mittlere Anodenstrom des Detektors in μA?"],
              ["Her gama için anoda G·n·e = 10⁶·{ne:0}·1,6·10⁻¹⁹ C yük gelir. Saniyede {R}·10³ gama: I = R·G·n·e = {R}·10³·10⁶·{ne:0}·1,6·10⁻¹⁹ ≈ {I:2}·10⁻⁶ A = {I:2} μA.",
                "For each gamma, a charge G·n·e = 10⁶·{ne:0}·1.6·10⁻¹⁹ C reaches the anode. With {R}·10³ gammas per second: I = R·G·n·e = {R}·10³·10⁶·{ne:0}·1.6·10⁻¹⁹ ≈ {I:2}·10⁻⁶ A = {I:2} μA.",
                "Pro Gamma gelangt die Ladung G·n·e = 10⁶·{ne:0}·1,6·10⁻¹⁹ C zur Anode. Bei {R}·10³ Gammas pro Sekunde: I = R·G·n·e = {R}·10³·10⁶·{ne:0}·1,6·10⁻¹⁹ ≈ {I:2}·10⁻⁶ A = {I:2} μA."])],
        },
        { // k4: nötrino dedektörü — parlama enerjisinden foton ve fotoelektron sayısı; atma süresince anot akımı (mA)
          vars: { Ef: { values: [2, 3, 5, 8] }, eta: { values: [20, 22, 25] }, dt: { values: [10, 15, 20] }, EJ: "1240 / 390 * 1.6", Nf: "Ef * pow(10, -17) / (EJ * pow(10, -19))", ne: "Nf * eta / 100",
            I: "pow(10, 7) * ne * 1.6 * pow(10, -19) / (dt * pow(10, -9)) * 1000" },
          figure: figs[4],
          text: X((w) => w("Su dolu dev bir nötrino dedektörünün duvarlarındaki foto-çoğaltıcı tüplerden biri, suda ışıktan hızlı giden yüklü bir parçacığın oluşturduğu Çerenkov ışığından kısa bir parlama algılıyor. Bu parlamada tüpün fotokatoduna λ = 390 nm dalga boylu ışıkla toplam E = {Ef}·10⁻¹⁷ J enerji ulaşıyor. " + QV[0] + "Fotokatodun kuantum verimi %{eta}, tüpün kazancı G = 10⁷'dir. Anotta oluşan elektron atması Δt = {dt} ns sürüyor. " + K[0] + " " + SON[0],
            "One of the photomultiplier tubes on the walls of a huge water-filled neutrino detector registers a short flash of Cherenkov light produced by a charged particle moving through the water faster than light does in water. In this flash, light of wavelength λ = 390 nm delivers a total energy of E = {Ef}·10⁻¹⁷ J to the tube's photocathode. " + QV[1] + "The quantum efficiency of the photocathode is {eta}%, and the gain of the tube is G = 10⁷. The electron pulse at the anode lasts Δt = {dt} ns. " + K[1] + " " + SON[1],
            "Eine der Photomultiplier-Röhren an den Wänden eines riesigen, mit Wasser gefüllten Neutrinodetektors registriert einen kurzen Blitz Tscherenkow-Licht, das ein geladenes Teilchen erzeugt, das sich im Wasser schneller bewegt als Licht im Wasser. Bei diesem Blitz gelangt mit Licht der Wellenlänge λ = 390 nm insgesamt die Energie E = {Ef}·10⁻¹⁷ J zur Photokathode der Röhre. " + QV[2] + "Die Quantenausbeute der Photokathode beträgt {eta} %, die Verstärkung der Röhre G = 10⁷. Der Elektronenpuls an der Anode dauert Δt = {dt} ns. " + K[2] + " " + SON[2])),
          parts: [
            P("", "ne", 1, ["Bu parlamada fotokatottan ortalama kaç fotoelektron sökülür?", "On average, how many photoelectrons are emitted from the photocathode in this flash?", "Wie viele Photoelektronen werden bei diesem Blitz im Mittel aus der Photokathode ausgelöst?"],
              ["Foton enerjisi 1240/390 ≈ {=1240/390:3} eV ≈ {EJ:3}·10⁻¹⁹ J. Foton sayısı N = {Ef}·10⁻¹⁷ / ({EJ:3}·10⁻¹⁹) ≈ {Nf:1}. Fotoelektron sayısı n = η·N = {=eta/100}·{Nf:1} ≈ {ne:1}.",
                "Photon energy 1240/390 ≈ {=1240/390:3} eV ≈ {EJ:3}·10⁻¹⁹ J. Number of photons N = {Ef}·10⁻¹⁷ / ({EJ:3}·10⁻¹⁹) ≈ {Nf:1}. Number of photoelectrons n = η·N = {=eta/100}·{Nf:1} ≈ {ne:1}.",
                "Photonenenergie 1240/390 ≈ {=1240/390:3} eV ≈ {EJ:3}·10⁻¹⁹ J. Photonenzahl N = {Ef}·10⁻¹⁷ / ({EJ:3}·10⁻¹⁹) ≈ {Nf:1}. Zahl der Photoelektronen n = η·N = {=eta/100}·{Nf:1} ≈ {ne:1}."]),
            P("mA", "I", 2, ["Atma süresince anottaki ortalama akım kaç mA olur?", "What is the mean anode current during the pulse, in mA?", "Wie groß ist der mittlere Anodenstrom während des Pulses in mA?"],
              ["Anoda gelen yük Q = G·n·e = 10⁷·{ne:1}·1,6·10⁻¹⁹ ≈ {=ne*1.6:2}·10⁻¹² C. Ortalama akım I = Q/Δt = {=ne*1.6:2}·10⁻¹² / ({dt}·10⁻⁹) ≈ {I:2}·10⁻³ A = {I:2} mA.",
                "Charge reaching the anode Q = G·n·e = 10⁷·{ne:1}·1.6·10⁻¹⁹ ≈ {=ne*1.6:2}·10⁻¹² C. Mean current I = Q/Δt = {=ne*1.6:2}·10⁻¹² / ({dt}·10⁻⁹) ≈ {I:2}·10⁻³ A = {I:2} mA.",
                "Ladung an der Anode Q = G·n·e = 10⁷·{ne:1}·1,6·10⁻¹⁹ ≈ {=ne*1.6:2}·10⁻¹² C. Mittlerer Strom I = Q/Δt = {=ne*1.6:2}·10⁻¹² / ({dt}·10⁻⁹) ≈ {I:2}·10⁻³ A = {I:2} mA."])],
        },
        { // k5: güvenlik kamerası (ters) — çıkış akımı ve kazançtan fotoelektron/s; kuantum veriminden fotokatoda düşen ışık gücü (pW)
          vars: { I: { values: [5, 10, 20, 40] }, G: { values: [1, 2, 5] }, eta: { values: [10, 15, 20] }, EJ: "1240 / 850 * 1.6",
            ne: "I * pow(10, -9) / (G * pow(10, 4) * 1.6 * pow(10, -19)) / pow(10, 6)", P: "ne * pow(10, 6) / (eta / 100) * EJ * pow(10, -19) * pow(10, 12)" },
          figure: figs[5],
          text: X((w) => w("Bir güvenlik kamerası karanlıkta görüntü alabilmek için λ = 850 nm dalga boylu kızılötesi ışıkla sahneyi aydınlatıyor ve yansıyan ışığı bir görüntü yoğunlaştırıcı tüple güçlendiriyor. Tüpün çıkışında I = {I} nA elektron akımı ölçülüyor; tüpün kazancı (her fotoelektrondan çıkan elektron sayısı) G = {G}·10⁴, fotokatodun kuantum verimi de %{eta} olarak veriliyor. " + QV[0] + K[0] + " " + SON[0],
            "To take images in the dark, a security camera lights the scene with infrared light of wavelength λ = 850 nm and amplifies the reflected light with an image-intensifier tube. An electron current of I = {I} nA is measured at the output of the tube; the gain of the tube (number of electrons produced from each photoelectron) is G = {G}·10⁴, and the quantum efficiency of the photocathode is {eta}%. " + QV[1] + K[1] + " " + SON[1],
            "Um im Dunkeln Bilder aufzunehmen, beleuchtet eine Überwachungskamera die Szene mit Infrarotlicht der Wellenlänge λ = 850 nm und verstärkt das reflektierte Licht mit einer Bildverstärkerröhre. Am Ausgang der Röhre misst man den Elektronenstrom I = {I} nA; die Verstärkung der Röhre (Zahl der Elektronen aus jedem Photoelektron) ist G = {G}·10⁴, die Quantenausbeute der Photokathode {eta} %. " + QV[2] + K[2] + " " + SON[2])),
          parts: [
            P(E6, "ne", 2, ["Fotokatottan saniyede kaç fotoelektron sökülmektedir? (Cevabı 10⁶ biriminde yazınız.)", "How many photoelectrons are being emitted from the photocathode per second? (Give the answer in units of 10⁶.)", "Wie viele Photoelektronen werden pro Sekunde aus der Photokathode ausgelöst? (Gib die Antwort in Einheiten von 10⁶ an.)"],
              ["Çıkışta saniyede geçen elektron sayısı I/e = {I}·10⁻⁹ / 1,6·10⁻¹⁹. Her fotoelektron G elektron verdiğinden n = I/(G·e) = {I}·10⁻⁹ / ({G}·10⁴·1,6·10⁻¹⁹) ≈ {ne:2}·10⁶ /s.",
                "The number of electrons passing the output per second is I/e = {I}·10⁻⁹ / 1.6·10⁻¹⁹. Since each photoelectron gives G electrons, n = I/(G·e) = {I}·10⁻⁹ / ({G}·10⁴·1.6·10⁻¹⁹) ≈ {ne:2}·10⁶ per second.",
                "Pro Sekunde passieren I/e = {I}·10⁻⁹ / 1,6·10⁻¹⁹ Elektronen den Ausgang. Da jedes Photoelektron G Elektronen liefert, ist n = I/(G·e) = {I}·10⁻⁹ / ({G}·10⁴·1,6·10⁻¹⁹) ≈ {ne:2}·10⁶ pro Sekunde."]),
            P("pW", "P", 2, ["Fotokatoda düşen kızılötesi ışığın gücü kaç pW olur? (1 pW = 10⁻¹² W)", "What is the power of the infrared light falling on the photocathode, in pW? (1 pW = 10⁻¹² W)", "Wie groß ist die Leistung des auf die Photokathode fallenden Infrarotlichts in pW? (1 pW = 10⁻¹² W)"],
              ["Gelen foton sayısı N = n/η = {ne:2}·10⁶ / {=eta/100} ≈ {=ne*100/eta:2}·10⁶ /s. Bir fotonun enerjisi 1240/850 ≈ {=1240/850:3} eV ≈ {EJ:3}·10⁻¹⁹ J. P = N·E ≈ {=ne*100/eta:2}·10⁶·{EJ:3}·10⁻¹⁹ ≈ {P:2}·10⁻¹² W = {P:2} pW.",
                "The number of incoming photons is N = n/η = {ne:2}·10⁶ / {=eta/100} ≈ {=ne*100/eta:2}·10⁶ per second. One photon has energy 1240/850 ≈ {=1240/850:3} eV ≈ {EJ:3}·10⁻¹⁹ J. P = N·E ≈ {=ne*100/eta:2}·10⁶·{EJ:3}·10⁻¹⁹ ≈ {P:2}·10⁻¹² W = {P:2} pW.",
                "Die Zahl der ankommenden Photonen ist N = n/η = {ne:2}·10⁶ / {=eta/100} ≈ {=ne*100/eta:2}·10⁶ pro Sekunde. Ein Photon hat die Energie 1240/850 ≈ {=1240/850:3} eV ≈ {EJ:3}·10⁻¹⁹ J. P = N·E ≈ {=ne*100/eta:2}·10⁶·{EJ:3}·10⁻¹⁹ ≈ {P:2}·10⁻¹² W = {P:2} pW."])],
        },
      ],
    });
  }
})();
