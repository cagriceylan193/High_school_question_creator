// FİZİK · bhh (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-bhh-iki-yay-periyot-zor: seri/paralel/karma bağlı iki-üç yay — önce eşdeğer yay sabiti, sonra frekans, periyot ya da kütle ----------
  { // aile bhh-iki-yay-periyot (π² ≈ 10 → 4π² = 40; metinde belirtilir)
    const { X, FC } = QB.ORTAK;
    // B45_ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
    const B45_ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    // B45_yd: cevap yuvarlama sınırında (…5) olmasın
    const B45_yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;
    const B45_k = (f, ad, k) => ad + " = " + f.n(k) + " N/m";
    const figs = {
      1: (v, f) => { // yatay masada duvara seri iki yay + oyuncak araba
        const s = f.svg(340, 150), yz = 110, h = 30, w = Math.round(40 + 30 * v.m), xa = 206, yy = yz - h / 2 - 4;
        s.add(f.zemin("plain", 24, 326, yz), f.duvar(24, 40, yz, -1),
          f.yayCiz(24, yy, 112, yy, 8, 7), f.dot(114, yy, 3), f.yayCiz(116, yy, xa, yy, 8, 7), f.nesne("cart", xa, yz - h, w, h, ""),
          f.text(78, yy - 40, B45_k(f, "k_1", v.k1), { halo: true }), f.text(160, yy - 20, B45_k(f, "k_2", v.k2), { halo: true }),
          f.text(xa + w / 2, yz - h - 32, "m = " + f.n(v.m) + " kg", { halo: true }),
          f.text(175, 134, FC(f, "sürtünmesiz masa", "frictionless table", "reibungsfreier Tisch"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // yerdeki iki paralel yay üzerinde platform + paket
        const s = f.svg(340, 200), yg = 180, yp = 116;
        s.add(f.ground(70, 270, yg), f.yayCiz(120, yg, 120, yp + 10, 7, 8), f.yayCiz(220, yg, 220, yp + 10, 7, 8), f.rect(96, yp, 148, 10, "obj", 2),
          f.nesne("crate", 144, yp - 44, 52, 44, ""), f.text(170, yp - 56, "M = ?", { halo: true }),
          f.text(104, 150, B45_k(f, "k_1", v.k1), { a: "end", halo: true }), f.text(236, 150, B45_k(f, "k_2", v.k2), { a: "start", halo: true }),
          f.text(252, yp + 4, "m_p = " + f.n(v.mp) + " kg", { a: "start", halo: true }), f.text(20, 22, "T = " + f.n(v.T) + " s", { a: "start", halo: true }));
        return s;
      },
      3: (v, f) => { // aynı iki yay: önce paralel (T_p), sonra seri (T_s = ?)
        const s = f.svg(340, 206), xl = 92, xr = 252;
        s.add(f.tavan(xl - 50, xl + 50, 14), f.yayCiz(xl - 22, 14, xl - 22, 88, 8, 7), f.yayCiz(xl + 22, 14, xl + 22, 88, 8, 7), f.line(xl - 32, 90, xl + 32, 90, "ln thick"),
          f.line(xl, 90, xl, 100), f.nesne("weight", xl - 17, 100, 34, 32, ""),
          f.text(xl - 30, 50, "k_1", { a: "end", halo: true }), f.text(xl + 30, 50, "k_2", { a: "start", halo: true }), f.text(xl, 152, "T_p = " + f.n(v.Tp) + " s", { halo: true }),
          f.text(xl, 188, FC(f, "paralel", "parallel", "parallel"), { cls: "mut", size: 11 }), f.line(172, 20, 172, 190, "dash"),
          f.tavan(xr - 40, xr + 40, 14), f.yayCiz(xr, 14, xr, 66, 7, 7), f.dot(xr, 68, 3), f.yayCiz(xr, 70, xr, 122, 7, 7), f.nesne("weight", xr - 17, 122, 34, 32, ""),
          f.text(xr + 14, 40, "k_1", { a: "start", halo: true }), f.text(xr + 14, 96, "k_2", { a: "start", halo: true }), f.text(xr, 172, "T_s = ?", { halo: true }),
          f.text(xr, 194, FC(f, "seri", "series", "in Reihe"), { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // tavandan seri iki yay + boş kova, su eklenecek
        const s = f.svg(340, 210), x = 170;
        s.add(f.tavan(x - 50, x + 50, 14), f.yayCiz(x, 14, x, 74, 8, 7), f.dot(x, 76, 3), f.yayCiz(x, 78, x, 138, 8, 7), f.nesne("bucket", x - 24, 138, 48, 40, ""),
          f.text(x + 14, 44, B45_k(f, "k_1", v.k1), { a: "start", halo: true }), f.text(x + 14, 108, B45_k(f, "k_2", v.k2), { a: "start", halo: true }),
          f.text(x - 32, 164, "m_0 = " + f.n(v.m0) + " kg", { a: "end", halo: true }), f.arrow(x + 72, 150, x + 32, 160, "acc", 8),
          f.text(x + 78, 150, FC(f, "su: ?", "water: ?", "Wasser: ?"), { a: "start", halo: true }),
          f.text(20, 196, FC(f, "istenen: T = ", "required: T = ", "gewünscht: T = ") + f.n(v.T) + " s", { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // iki paralel yay + altta üçüncü yay (seri) + sepet
        const s = f.svg(340, 220), x = 170;
        s.add(f.tavan(x - 56, x + 56, 14), f.yayCiz(x - 30, 14, x - 30, 80, 8, 7), f.yayCiz(x + 30, 14, x + 30, 80, 8, 7), f.line(x - 42, 82, x + 42, 82, "ln thick"),
          f.yayCiz(x, 82, x, 150, 8, 7), f.nesne("basket", x - 22, 150, 44, 36, ""),
          f.text(x - 44, 46, B45_k(f, "k_1", v.ka), { a: "end", halo: true }), f.text(x + 44, 46, B45_k(f, "k_1", v.ka), { a: "start", halo: true }),
          f.text(x + 14, 118, B45_k(f, "k_2", v.kb), { a: "start", halo: true }), f.text(x - 30, 172, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-iki-yay-periyot-zor", subject: "fizik", topic: "bhh", grade: 12, level: 3,
      aile: "bhh-iki-yay-periyot",
      celdiriciIsaret: true,
      unit: "s", decimals: 2,
      scenarios: [
        { // k1: yatay masa, duvara seri iki yay + oyuncak araba → frekans
          vars: { k1: { values: [40, 60, 80, 120] }, k2: { values: [60, 120, 240] }, m: { values: [0.2, 0.25, 0.4, 0.5, 0.8] }, ks: "k1 * k2 / (k1 + k2)",
            ans: "sqrt(ks / (40 * m))", d1: "sqrt((k1 + k2) / (40 * m))", d2: "1 / ans", d3: "sqrt(ks / m)", d4: "sqrt(k1 / (40 * m))" },
          where: [...B45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), B45_yd("ans", 2)],
          answer: "ans", unit: "Hz", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz yatay bir masa üzerindeki m = {m} kg kütleli oyuncak araba, yay sabitleri k<sub>1</sub> = {k1} N/m ve k<sub>2</sub> = {k2} N/m olan iki hafif yayın uç uca eklenmesiyle duvara bağlanmıştır. Araba denge konumundan biraz çekilip bırakılıyor. Arabanın salınım frekansı kaç Hz'dir? (π² ≈ 10 alınız.)",
            "A toy cart of mass m = {m} kg on a frictionless horizontal table is attached to a wall by two light springs joined end to end, with spring constants k<sub>1</sub> = {k1} N/m and k<sub>2</sub> = {k2} N/m. The cart is pulled slightly from equilibrium and released. What is the oscillation frequency of the cart, in Hz? (Take π² ≈ 10.)",
            "Ein Spielzeugwagen der Masse m = {m} kg auf einem reibungsfreien waagerechten Tisch ist über zwei hintereinander gekoppelte leichte Federn mit den Federkonstanten k<sub>1</sub> = {k1} N/m und k<sub>2</sub> = {k2} N/m an einer Wand befestigt. Der Wagen wird etwas aus der Gleichgewichtslage gezogen und losgelassen. Welche Schwingungsfrequenz in Hz hat der Wagen? (Setze π² ≈ 10.)")),
          steps: X((w) => [
            w("1. adım — eşdeğer yay: yaylar uç uca (seri) bağlı; ikisinde de aynı kuvvet vardır, uzamalar toplanır. 1/k<sub>eş</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> ⇒ k<sub>eş</sub> = {k1} · {k2} / ({k1} + {k2}) ≈ {ks:2} N/m.",
              "Step 1 — equivalent spring: the springs are joined end to end (series); both carry the same force and the extensions add. 1/k<sub>eq</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> ⇒ k<sub>eq</sub> = {k1} · {k2} / ({k1} + {k2}) ≈ {ks:2} N/m.",
              "Schritt 1 — Ersatzfeder: Die Federn sind hintereinander (in Reihe) gekoppelt; beide tragen dieselbe Kraft, die Dehnungen addieren sich. 1/k<sub>ers</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> ⇒ k<sub>ers</sub> = {k1} · {k2} / ({k1} + {k2}) ≈ {ks:2} N/m."),
            w("2. adım — frekans: T = 2π√(m / k<sub>eş</sub>) ⇒ f = 1/T = √(k<sub>eş</sub> / (4π²·m)) = √({ks:2} / (40 · {m})) ≈ {ans:2} Hz.",
              "Step 2 — frequency: T = 2π√(m / k<sub>eq</sub>) ⇒ f = 1/T = √(k<sub>eq</sub> / (4π²·m)) = √({ks:2} / (40 · {m})) ≈ {ans:2} Hz.",
              "Schritt 2 — Frequenz: T = 2π√(m / k<sub>ers</sub>) ⇒ f = 1/T = √(k<sub>ers</sub> / (4π²·m)) = √({ks:2} / (40 · {m})) ≈ {ans:2} Hz."),
          ]),
        },
        { // k2: ters — yerdeki iki paralel yay üzerinde platform; ölçülen periyottan paketin kütlesi
          vars: { k1: { values: [300, 400, 500] }, k2: { values: [200, 300, 500, 700] }, mp: { values: [0.5, 1] }, T: { values: [0.4, 0.5, 0.6] },
            mt: "(k1 + k2) * T * T / 40", ans: "mt - mp", d1: "mt", d2: "mt + mp", d3: "(k1 + k2) * T / sqrt(40) - mp", d4: "k1 * k2 / (k1 + k2) * T * T / 40 - mp" },
          where: ["ans >= 1", "ans <= 12", "d4 >= 0.3", ...B45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), B45_yd("ans", 1)],
          answer: "ans", unit: "kg", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir paket tartma düzeneğinde m<sub>p</sub> = {mp} kg kütleli yatay bir platform, yere dik duran ve yay sabitleri k<sub>1</sub> = {k1} N/m ve k<sub>2</sub> = {k2} N/m olan iki hafif yayın üzerine oturtulmuştur (platform yatay kalır, iki yay eşit sıkışır). Platformun üzerine bir paket konup sistem düşey doğrultuda salındırıldığında periyot T = {T} s ölçülüyor. Paketin kütlesi kaç kg'dır? (π² ≈ 10 alınız.)",
            "In a parcel-weighing device a horizontal platform of mass m<sub>p</sub> = {mp} kg rests on two light vertical springs standing on the floor, with spring constants k<sub>1</sub> = {k1} N/m and k<sub>2</sub> = {k2} N/m (the platform stays horizontal; both springs are compressed equally). A parcel is placed on the platform and the system oscillates vertically with a measured period T = {T} s. What is the mass of the parcel, in kg? (Take π² ≈ 10.)",
            "In einer Paketwaage ruht eine waagerechte Plattform der Masse m<sub>p</sub> = {mp} kg auf zwei leichten, senkrecht auf dem Boden stehenden Federn mit k<sub>1</sub> = {k1} N/m und k<sub>2</sub> = {k2} N/m (die Plattform bleibt waagerecht, beide Federn werden gleich gestaucht). Ein Paket wird daraufgelegt; das System schwingt senkrecht mit der gemessenen Periodendauer T = {T} s. Welche Masse in kg hat das Paket? (Setze π² ≈ 10.)")),
          steps: X((w) => [
            w("1. adım — eşdeğer yay: iki yay aynı miktar sıkışır (paralel), kuvvetler toplanır: k<sub>eş</sub> = k<sub>1</sub> + k<sub>2</sub> = {k1} + {k2} = {=k1+k2} N/m.",
              "Step 1 — equivalent spring: both springs are compressed by the same amount (parallel), so the forces add: k<sub>eq</sub> = k<sub>1</sub> + k<sub>2</sub> = {k1} + {k2} = {=k1+k2} N/m.",
              "Schritt 1 — Ersatzfeder: Beide Federn werden gleich weit gestaucht (parallel), die Kräfte addieren sich: k<sub>ers</sub> = k<sub>1</sub> + k<sub>2</sub> = {k1} + {k2} = {=k1+k2} N/m."),
            w("2. adım — salınan toplam kütle: T = 2π√(m<sub>top</sub> / k<sub>eş</sub>) ⇒ m<sub>top</sub> = k<sub>eş</sub>·T² / (4π²) = {=k1+k2} · {T}² / 40 = {mt:2} kg.",
              "Step 2 — total oscillating mass: T = 2π√(m<sub>tot</sub> / k<sub>eq</sub>) ⇒ m<sub>tot</sub> = k<sub>eq</sub>·T² / (4π²) = {=k1+k2} · {T}² / 40 = {mt:2} kg.",
              "Schritt 2 — gesamte schwingende Masse: T = 2π√(m<sub>ges</sub> / k<sub>ers</sub>) ⇒ m<sub>ges</sub> = k<sub>ers</sub>·T² / (4π²) = {=k1+k2} · {T}² / 40 = {mt:2} kg."),
            w("3. adım — platform da salınır: M = m<sub>top</sub> − m<sub>p</sub> = {mt:2} − {mp} ≈ {ans:1} kg.",
              "Step 3 — the platform oscillates too: M = m<sub>tot</sub> − m<sub>p</sub> = {mt:2} − {mp} ≈ {ans:1} kg.",
              "Schritt 3 — die Plattform schwingt mit: M = m<sub>ges</sub> − m<sub>p</sub> = {mt:2} − {mp} ≈ {ans:1} kg."),
          ]),
        },
        { // k3: durum değişimi — aynı iki yay paralelden seriye; kütle bilinmeden yeni periyot
          vars: { k1: { values: [100, 200, 300] }, k2: { values: [400, 600, 900] }, Tp: { values: [0.2, 0.3, 0.4, 0.5] },
            kp: "k1 + k2", ks: "k1 * k2 / (k1 + k2)", ans: "Tp * sqrt(kp / ks)", d1: "Tp * sqrt(ks / kp)", d2: "Tp * kp / ks", d3: "Tp * sqrt(2)", d4: "Tp" },
          where: [...B45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), B45_yd("ans", 2)],
          answer: "ans", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Yay sabitleri k<sub>1</sub> = {k1} N/m ve k<sub>2</sub> = {k2} N/m olan iki hafif yay tavana yan yana asılıp alt uçları hafif bir çubukla birleştiriliyor; çubuğun ortasına asılan bir cisim düşey doğrultuda T<sub>p</sub> = {Tp} s periyotla salınıyor (iki yay eşit uzar). Sonra aynı iki yay uç uca eklenerek tavana asılıyor ve aynı cisim alttaki yayın ucuna bağlanıyor. Cismin yeni salınım periyodu T<sub>s</sub> kaç saniyedir?",
            "Two light springs with spring constants k<sub>1</sub> = {k1} N/m and k<sub>2</sub> = {k2} N/m hang side by side from the ceiling, their lower ends joined by a light bar; a body hanging from the middle of the bar oscillates vertically with period T<sub>p</sub> = {Tp} s (both springs stretch equally). Then the same two springs are joined end to end and hung from the ceiling, and the same body is attached to the lower spring. What is the new period T<sub>s</sub> of the body, in seconds?",
            "Zwei leichte Federn mit k<sub>1</sub> = {k1} N/m und k<sub>2</sub> = {k2} N/m hängen nebeneinander an der Decke, ihre unteren Enden sind durch eine leichte Stange verbunden; ein an der Stangenmitte hängender Körper schwingt senkrecht mit der Periodendauer T<sub>p</sub> = {Tp} s (beide Federn dehnen sich gleich). Danach werden dieselben Federn hintereinander an die Decke gehängt und derselbe Körper an die untere Feder gehängt. Wie groß ist die neue Periodendauer T<sub>s</sub> in Sekunden?")),
          steps: X((w) => [
            w("1. adım — iki bağlamanın eşdeğer yay sabitleri: paralel k<sub>p</sub> = k<sub>1</sub> + k<sub>2</sub> = {kp} N/m; seri k<sub>s</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {ks:1} N/m.",
              "Step 1 — equivalent constants of the two arrangements: parallel k<sub>p</sub> = k<sub>1</sub> + k<sub>2</sub> = {kp} N/m; series k<sub>s</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {ks:1} N/m.",
              "Schritt 1 — Ersatzfederkonstanten beider Anordnungen: parallel k<sub>p</sub> = k<sub>1</sub> + k<sub>2</sub> = {kp} N/m; in Reihe k<sub>s</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {ks:1} N/m."),
            w("2. adım — kütle aynı, T = 2π√(m/k) ∝ 1/√k: T<sub>s</sub> / T<sub>p</sub> = √(k<sub>p</sub> / k<sub>s</sub>) ⇒ T<sub>s</sub> = {Tp} · √({kp} / {ks:1}) ≈ {ans:2} s.",
              "Step 2 — same mass, T = 2π√(m/k) ∝ 1/√k: T<sub>s</sub> / T<sub>p</sub> = √(k<sub>p</sub> / k<sub>s</sub>) ⇒ T<sub>s</sub> = {Tp} · √({kp} / {ks:1}) ≈ {ans:2} s.",
              "Schritt 2 — gleiche Masse, T = 2π√(m/k) ∝ 1/√k: T<sub>s</sub> / T<sub>p</sub> = √(k<sub>p</sub> / k<sub>s</sub>) ⇒ T<sub>s</sub> = {Tp} · √({kp} / {ks:1}) ≈ {ans:2} s."),
          ]),
        },
        { // k4: ters — tavandan seri iki yayda asılı boş kova; istenen periyot için eklenecek su
          vars: { k1: { values: [300, 400, 600] }, k2: { values: [600, 1200] }, m0: { values: [0.5, 0.8, 1] }, T: { values: [0.8, 1, 1.2] },
            ks: "k1 * k2 / (k1 + k2)", mt: "ks * T * T / 40", ans: "mt - m0", d1: "mt", d2: "mt + m0", d3: "(k1 + k2) * T * T / 40 - m0", d4: "ks * T / sqrt(40) - m0" },
          where: ["ans >= 2", "ans <= 12", ...B45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), B45_yd("ans", 1)],
          answer: "ans", unit: "kg", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Boş kütlesi m<sub>0</sub> = {m0} kg olan bir kova, yay sabitleri k<sub>1</sub> = {k1} N/m ve k<sub>2</sub> = {k2} N/m olan iki hafif yayın uç uca eklenmesiyle tavana asılmıştır. Kovaya su konup kova düşey doğrultuda salındırıldığında periyodun T = {T} s olması isteniyor. Kovaya kaç kg su konmalıdır? (π² ≈ 10 alınız.)",
            "An empty bucket of mass m<sub>0</sub> = {m0} kg hangs from the ceiling on two light springs joined end to end, with spring constants k<sub>1</sub> = {k1} N/m and k<sub>2</sub> = {k2} N/m. Water is poured into the bucket so that its vertical oscillation has period T = {T} s. How many kg of water must be put in? (Take π² ≈ 10.)",
            "Ein leerer Eimer der Masse m<sub>0</sub> = {m0} kg hängt an zwei hintereinander gekoppelten leichten Federn mit k<sub>1</sub> = {k1} N/m und k<sub>2</sub> = {k2} N/m an der Decke. Es wird Wasser eingefüllt, sodass die senkrechte Schwingung die Periodendauer T = {T} s hat. Wie viele kg Wasser müssen eingefüllt werden? (Setze π² ≈ 10.)")),
          steps: X((w) => [
            w("1. adım — eşdeğer yay (seri): k<sub>eş</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {k1} · {k2} / {=k1+k2} = {ks} N/m.",
              "Step 1 — equivalent spring (series): k<sub>eq</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {k1} · {k2} / {=k1+k2} = {ks} N/m.",
              "Schritt 1 — Ersatzfeder (in Reihe): k<sub>ers</sub> = k<sub>1</sub>·k<sub>2</sub> / (k<sub>1</sub> + k<sub>2</sub>) = {k1} · {k2} / {=k1+k2} = {ks} N/m."),
            w("2. adım — istenen periyot için toplam kütle: m<sub>top</sub> = k<sub>eş</sub>·T² / (4π²) = {ks} · {T}² / 40 = {mt:2} kg.",
              "Step 2 — total mass for the required period: m<sub>tot</sub> = k<sub>eq</sub>·T² / (4π²) = {ks} · {T}² / 40 = {mt:2} kg.",
              "Schritt 2 — Gesamtmasse für die gewünschte Periodendauer: m<sub>ges</sub> = k<sub>ers</sub>·T² / (4π²) = {ks} · {T}² / 40 = {mt:2} kg."),
            w("3. adım — kovanın kendi kütlesi çıkarılır: m<sub>su</sub> = {mt:2} − {m0} ≈ {ans:1} kg.",
              "Step 3 — subtract the bucket's own mass: m<sub>water</sub> = {mt:2} − {m0} ≈ {ans:1} kg.",
              "Schritt 3 — Eigenmasse des Eimers abziehen: m<sub>Wasser</sub> = {mt:2} − {m0} ≈ {ans:1} kg."),
          ]),
        },
        { // k5: karma bağlama — iki paralel yay + altta seri üçüncü yay + sepet → periyot
          vars: { ka: { values: [100, 150, 200, 300] }, kb: { values: [200, 300, 400, 600] }, m: { values: [0.5, 1, 1.5, 2] },
            ku: "2 * ka", ke: "ku * kb / (ku + kb)", ans: "sqrt(40 * m / ke)", d1: "sqrt(40 * m * (2 / ka + 1 / kb))", d2: "sqrt(40 * m / (2 * ka + kb))", d3: "sqrt(40 * m * (ka + kb) / (ka * kb))", d4: "1 / ans" },
          where: [...B45_ayri(["ans", "d1", "d2", "d3", "d4"], 2), B45_yd("ans", 2)],
          answer: "ans", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Yay sabiti k<sub>1</sub> = {ka} N/m olan iki özdeş hafif yay tavana yan yana asılmış, alt uçları hafif yatay bir çubukla birleştirilmiştir. Çubuğun ortasına yay sabiti k<sub>2</sub> = {kb} N/m olan üçüncü bir hafif yay, onun ucuna da m = {m} kg kütleli bir sepet asılmıştır. Sepet düşey doğrultuda salındırılırsa periyodu kaç saniye olur? (π² ≈ 10 alınız.)",
            "Two identical light springs, each with spring constant k<sub>1</sub> = {ka} N/m, hang side by side from the ceiling, their lower ends joined by a light horizontal bar. A third light spring with k<sub>2</sub> = {kb} N/m hangs from the middle of the bar, and a basket of mass m = {m} kg hangs from its end. If the basket oscillates vertically, what is its period, in seconds? (Take π² ≈ 10.)",
            "Zwei gleiche leichte Federn mit je k<sub>1</sub> = {ka} N/m hängen nebeneinander an der Decke, ihre unteren Enden sind durch eine leichte waagerechte Stange verbunden. An der Stangenmitte hängt eine dritte leichte Feder mit k<sub>2</sub> = {kb} N/m, an deren Ende ein Korb der Masse m = {m} kg. Welche Periodendauer in Sekunden hat der Korb, wenn er senkrecht schwingt? (Setze π² ≈ 10.)")),
          steps: X((w) => [
            w("1. adım — üstteki paralel çift: k<sub>üst</sub> = k<sub>1</sub> + k<sub>1</sub> = 2 · {ka} = {ku} N/m.",
              "Step 1 — the upper parallel pair: k<sub>top</sub> = k<sub>1</sub> + k<sub>1</sub> = 2 · {ka} = {ku} N/m.",
              "Schritt 1 — das obere Parallelpaar: k<sub>oben</sub> = k<sub>1</sub> + k<sub>1</sub> = 2 · {ka} = {ku} N/m."),
            w("2. adım — çift ile k<sub>2</sub> seri: k<sub>eş</sub> = {ku} · {kb} / ({ku} + {kb}) ≈ {ke:1} N/m.",
              "Step 2 — the pair in series with k<sub>2</sub>: k<sub>eq</sub> = {ku} · {kb} / ({ku} + {kb}) ≈ {ke:1} N/m.",
              "Schritt 2 — das Paar in Reihe mit k<sub>2</sub>: k<sub>ers</sub> = {ku} · {kb} / ({ku} + {kb}) ≈ {ke:1} N/m."),
            w("3. adım — periyot: T = 2π√(m / k<sub>eş</sub>) = √(4π²·m / k<sub>eş</sub>) = √(40 · {m} / {ke:1}) ≈ {ans:2} s.",
              "Step 3 — period: T = 2π√(m / k<sub>eq</sub>) = √(4π²·m / k<sub>eq</sub>) = √(40 · {m} / {ke:1}) ≈ {ans:2} s.",
              "Schritt 3 — Periodendauer: T = 2π√(m / k<sub>ers</sub>) = √(4π²·m / k<sub>ers</sub>) = √(40 · {m} / {ke:1}) ≈ {ans:2} s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-sarkac-gezegen-acik: başka gök cisminde sarkaç — g oranı M/R²'den, sonra periyot, boy ya da kütle oranı ----------
  { // aile bhh-sarkac-gezegen (g_D = 10 m/s², π² ≈ 10; metinde belirtilir)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // B45_gez: solda Dünya (r = 18) ve yanında ölçekli gök cismi (rP px) + iki satır etiket
    const B45_gez = (f, rP, ad, e1, e2) => {
      const cy = 64, cxP = 40 + 18 + 16 + rP, yl = Math.max(cy + rP + 16, 120);
      return f.circle(40, cy, 18, "obj") + f.path(`M 26 ${cy - 6} Q 40 ${cy - 12} 54 ${cy - 6}`, "thin") + f.text(40, cy + 34, FC(f, "Dünya", "Earth", "Erde"), { size: 12, cls: "mut" }) +
        f.circle(cxP, cy, rP, "obj") + f.text(cxP, cy - rP - 10, ad, { size: 12, cls: "b", halo: true }) +
        f.text(cxP, yl, e1, { size: 12, halo: true }) + f.text(cxP, yl + 16, e2, { size: 12, halo: true });
    };
    const B45_yuzey = (f) => f.path("M 184 188 Q 258 174 334 188", "ln thick");
    const B45_direk = (f, x0, x1, yt, yb) => f.line(x0, yb, x0, yt, "ln thick") + f.line(x0, yt, x1, yt, "ln thick");
    const figs = {
      1: (v, f) => { // X gezegeni + iniş aracındaki sarkaç
        const s = f.svg(340, 200), Lp = 50 + 30 * v.L;
        s.add(B45_gez(f, 18 * v.b, "X", FC(f, "M_X = " + f.n(v.a) + " M_D", "M_X = " + f.n(v.a) + " M_E", "M_X = " + f.n(v.a) + " M_E"), FC(f, "R_X = " + f.n(v.b) + " R_D", "R_X = " + f.n(v.b) + " R_E", "R_X = " + f.n(v.b) + " R_E")),
          B45_yuzey(f), B45_direk(f, 204, 296, 30, 182), f.sarkac({ px: 280, py: 32, L: Lp, aci: 12, r: 8, tavanW: 10, adL: "L = " + f.n(v.L) + " m" }));
        return s;
      },
      2: (v, f) => { // Ay'da astronotun sarkacı: istenen periyot
        const s = f.svg(340, 200);
        s.add(B45_gez(f, 5, FC(f, "Ay", "Moon", "Mond"), FC(f, "M_{Ay} = M_D / 81", "M_{Moon} = M_E / 81", "M_{Mond} = M_E / 81"), FC(f, "R_{Ay} = 0,27 R_D", "R_{Moon} = 0.27 R_E", "R_{Mond} = 0,27 R_E")),
          B45_yuzey(f), f.path("M 214 182 Q 224 188 234 182", "thin"), f.path("M 292 181 Q 304 188 316 181", "thin"), B45_direk(f, 204, 296, 30, 182),
          f.sarkac({ px: 280, py: 32, L: 96, aci: 12, r: 8, tavanW: 10, adL: "L = ?" }),
          f.text(334, 14, FC(f, "istenen: T = ", "required: T = ", "gewünscht: T = ") + f.n(v.T) + " s", { a: "end", halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // keşif robotu ölçüyor; gezegenin kütlesi bilinmiyor
        const s = f.svg(340, 200), Lp = 40 + 30 * v.L;
        s.add(B45_gez(f, 18 * v.b, "P", "M_P = ?", FC(f, "R_P = " + f.n(v.b) + " R_D", "R_P = " + f.n(v.b) + " R_E", "R_P = " + f.n(v.b) + " R_E")),
          B45_yuzey(f), f.nesne("robot", 194, 152, 56, 30, ""), B45_direk(f, 222, 300, 30, 152),
          f.sarkac({ px: 290, py: 32, L: Lp, aci: 10, r: 7, tavanW: 9, adL: "L = " + f.n(v.L) + " m" }),
          f.text(334, 14, FC(f, "ölçülen: T = ", "measured: T = ", "gemessen: T = ") + f.n(v.T) + " s", { a: "end", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // aynı yoğunlukta süper Dünya + salıncak
        const s = f.svg(340, 210), Lp = 40 + 30 * v.L, yT = 28;
        s.add(B45_gez(f, 18 * v.n, "P", FC(f, "ρ_P = ρ_D", "ρ_P = ρ_E", "ρ_P = ρ_E"), FC(f, "R_P = " + f.n(v.n) + " R_D", "R_P = " + f.n(v.n) + " R_E", "R_P = " + f.n(v.n) + " R_E")),
          f.path("M 184 198 Q 258 184 334 198", "ln thick"),
          f.salincak({ cx: 260, yT, L: Lp, w: 34, aci: 14, tavanW: 46 }), f.dimV(220, yT, yT + Lp, "L = " + f.n(v.L) + " m", true, true));
        return s;
      },
      5: (v, f) => { // ağır gezegene götürülen sarkaçlı saat
        const s = f.svg(340, 200), x = 262;
        s.add(B45_gez(f, 18 * v.b, "P", FC(f, "M_P = " + f.n(v.a) + " M_D", "M_P = " + f.n(v.a) + " M_E", "M_P = " + f.n(v.a) + " M_E"), FC(f, "R_P = " + f.n(v.b) + " R_D", "R_P = " + f.n(v.b) + " R_E", "R_P = " + f.n(v.b) + " R_E")),
          B45_yuzey(f), f.rect(x - 34, 26, 68, 156, "obj", 6), f.circle(x, 48, 15), f.line(x, 48, x, 38), f.line(x, 48, x + 8, 52),
          f.sarkac({ px: x, py: 72, L: 86, aci: 9, r: 8, tavanW: 22 }), f.text(x, 14, FC(f, "Dünya'da T = ", "on Earth T = ", "auf der Erde T = ") + f.n(v.TE) + " s", { halo: true, size: 12 }));
        return s;
      },
    };
    const gTr = (ad, kat) => `g = G·M/R² ⇒ g<sub>${ad}</sub> / g<sub>D</sub> = (M<sub>${ad}</sub>/M<sub>D</sub>) / (R<sub>${ad}</sub>/R<sub>D</sub>)² ⇒ g<sub>${ad}</sub> = ${kat}`;
    const gEn = (ad, kat) => `g = G·M/R² ⇒ g<sub>${ad}</sub> / g<sub>E</sub> = (M<sub>${ad}</sub>/M<sub>E</sub>) / (R<sub>${ad}</sub>/R<sub>E</sub>)² ⇒ g<sub>${ad}</sub> = ${kat}`;
    const gSor = (ad) => [`${ad} yüzeyinde yer çekimi ivmesi kaç m/s²'dir?`, `What is the gravitational acceleration at the surface of ${ad}, in m/s²?`, `Wie groß ist die Fallbeschleunigung an der Oberfläche von ${ad} in m/s²?`];
    QB.add({
      id: "fiz12-bhh-sarkac-gezegen-acik", subject: "fizik", topic: "bhh", grade: 12, level: 2,
      aile: "bhh-sarkac-gezegen",
      type: "yazili",
      parts: [
        P("m/s²", "g", 2, ["X gezegeninin yüzeyinde yer çekimi ivmesi kaç m/s²'dir?", "What is the gravitational acceleration at the surface of planet X, in m/s²?", "Wie groß ist die Fallbeschleunigung an der Oberfläche des Planeten X in m/s²?"],
          [gTr("X", "10 · {a} / {b}² = {g:2} m/s²."), gEn("X", "10 · {a} / {b}² = {g:2} m/s²."), gEn("X", "10 · {a} / {b}² = {g:2} m/s².")]),
        P("s", "T", 2, ["Sarkacın X gezegenindeki periyodu kaç saniyedir?", "What is the period of the pendulum on planet X, in seconds?", "Welche Periodendauer in Sekunden hat das Pendel auf dem Planeten X?"],
          ["T = 2π√(L / g<sub>X</sub>) = √(4π²·L / g<sub>X</sub>) = √(40 · {L} / {g:2}) ≈ {T:2} s.", "T = 2π√(L / g<sub>X</sub>) = √(4π²·L / g<sub>X</sub>) = √(40 · {L} / {g:2}) ≈ {T:2} s.", "T = 2π√(L / g<sub>X</sub>) = √(4π²·L / g<sub>X</sub>) = √(40 · {L} / {g:2}) ≈ {T:2} s."]),
      ],
      scenarios: [
        { // k1: X gezegenine giden iniş aracında sarkaç → g, T
          vars: { a: { values: [0.5, 2, 3, 4, 6] }, b: { values: [0.8, 1.2, 1.5, 2] }, L: { values: [0.4, 0.9, 1.6, 2.5] }, g: "10 * a / (b * b)", T: "sqrt(40 * L / g)" },
          where: ["g >= 2", "g <= 30"], figure: figs[1],
          text: X((w) => w("Kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katı olan X gezegenine bir iniş aracı gönderiliyor. Aracın içindeki L = {L} m boyunda basit sarkaç küçük açılarla salınıyor. (Dünya yüzeyinde g<sub>D</sub> = 10 m/s²; π² ≈ 10 alınız; gezegenlerin dönmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "A lander is sent to planet X, whose mass is {a} times Earth's mass and whose radius is {b} times Earth's radius. A simple pendulum of length L = {L} m inside the lander swings through small angles. (At Earth's surface g<sub>E</sub> = 10 m/s²; take π² ≈ 10; neglect the planets' rotation.) Answer the questions below.",
            "Eine Landesonde wird zum Planeten X geschickt, dessen Masse das {a}-Fache und dessen Radius das {b}-Fache der Erde beträgt. Ein einfaches Pendel der Länge L = {L} m in der Sonde schwingt mit kleinen Ausschlägen. (An der Erdoberfläche g<sub>E</sub> = 10 m/s²; setze π² ≈ 10; die Rotation der Planeten vernachlässigen.) Beantworte die folgenden Fragen.")),
        },
        { // k2: Ay'da astronot — istenen periyot için ip boyu
          vars: { T: { values: [1, 1.5, 2, 2.5, 3] }, g: "10 / 81 / (0.27 * 0.27)", L: "g * T * T / 40 * 100" },
          figure: figs[2],
          text: X((w) => w("Bir astronot, Ay yüzeyinde zaman ölçmek için ip boyu ayarlanabilen basit bir sarkaç kuruyor. Ay'ın kütlesi Dünya'nınkinin 1/81'i, yarıçapı Dünya'nınkinin 0,27 katı alınacaktır. Astronot, küçük açılarla salınan sarkacın periyodunun T = {T} s olmasını istiyor. (Dünya yüzeyinde g<sub>D</sub> = 10 m/s²; π² ≈ 10 alınız.) Aşağıdaki soruları cevaplayınız.",
            "An astronaut sets up a simple pendulum with an adjustable string on the surface of the Moon to measure time. Take the Moon's mass as 1/81 of Earth's mass and its radius as 0.27 times Earth's radius. The astronaut wants the pendulum, swinging through small angles, to have a period T = {T} s. (At Earth's surface g<sub>E</sub> = 10 m/s²; take π² ≈ 10.) Answer the questions below.",
            "Eine Astronautin baut auf der Mondoberfläche ein einfaches Pendel mit verstellbarer Fadenlänge zur Zeitmessung auf. Die Mondmasse ist als 1/81 der Erdmasse, der Mondradius als das 0,27-Fache des Erdradius anzunehmen. Das mit kleinen Ausschlägen schwingende Pendel soll die Periodendauer T = {T} s haben. (An der Erdoberfläche g<sub>E</sub> = 10 m/s²; setze π² ≈ 10.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "g", 2, gSor("Ay").map((q, i) => [q, q.replace("of Ay", "of the Moon"), q.replace("von Ay", "des Mondes")][i]),
              [gTr("Ay", "10 · (1/81) / 0,27² ≈ {g:2} m/s²."), gEn("Moon", "10 · (1/81) / 0.27² ≈ {g:2} m/s²."), gEn("Mond", "10 · (1/81) / 0,27² ≈ {g:2} m/s².")]),
            P("cm", "L", 1, ["Sarkacın ip boyu kaç cm olmalıdır?", "What must the length of the pendulum string be, in cm?", "Wie lang muss der Pendelfaden sein, in cm?"],
              ["T = 2π√(L / g<sub>Ay</sub>) ⇒ L = g<sub>Ay</sub>·T² / (4π²) = {g:2} · {T}² / 40 ≈ {=L/100:3} m ≈ {L:1} cm.", "T = 2π√(L / g<sub>Moon</sub>) ⇒ L = g<sub>Moon</sub>·T² / (4π²) = {g:2} · {T}² / 40 ≈ {=L/100:3} m ≈ {L:1} cm.", "T = 2π√(L / g<sub>Mond</sub>) ⇒ L = g<sub>Mond</sub>·T² / (4π²) = {g:2} · {T}² / 40 ≈ {=L/100:3} m ≈ {L:1} cm."]),
          ],
        },
        { // k3: ters — robot periyodu ölçüyor; önce g, sonra gezegenin kütlesi (Dünya kütlesi cinsinden)
          vars: { L: { values: [0.5, 1, 1.5, 2] }, T: { values: [1.2, 1.6, 2, 2.5, 3] }, b: { values: [0.5, 0.8, 1.2, 1.5] }, g: "40 * L / (T * T)", Mr: "g / 10 * b * b" },
          where: ["g >= 2", "g <= 30"], figure: figs[3],
          text: X((w) => w("Bir keşif robotu, yarıçapı Dünya'nın yarıçapının {b} katı olan P gezegenine iniyor. Robot, üzerindeki L = {L} m boyundaki basit sarkacı küçük açılarla salındırıyor ve periyodunu T = {T} s ölçüyor. (Dünya yüzeyinde g<sub>D</sub> = 10 m/s²; π² ≈ 10 alınız; gezegenin dönmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "An exploration robot lands on planet P, whose radius is {b} times Earth's radius. The robot sets its simple pendulum of length L = {L} m swinging through small angles and measures the period T = {T} s. (At Earth's surface g<sub>E</sub> = 10 m/s²; take π² ≈ 10; neglect the planet's rotation.) Answer the questions below.",
            "Ein Erkundungsroboter landet auf dem Planeten P, dessen Radius das {b}-Fache des Erdradius beträgt. Der Roboter lässt sein einfaches Pendel der Länge L = {L} m mit kleinen Ausschlägen schwingen und misst die Periodendauer T = {T} s. (An der Erdoberfläche g<sub>E</sub> = 10 m/s²; setze π² ≈ 10; die Rotation des Planeten vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "g", 2, gSor("P").map((q, i) => [q.replace("P yüzeyinde", "P gezegeninin yüzeyinde"), q.replace("of P", "of planet P"), q.replace("von P", "des Planeten P")][i]),
              ["T = 2π√(L / g<sub>P</sub>) ⇒ g<sub>P</sub> = 4π²·L / T² = 40 · {L} / {T}² ≈ {g:2} m/s².", "T = 2π√(L / g<sub>P</sub>) ⇒ g<sub>P</sub> = 4π²·L / T² = 40 · {L} / {T}² ≈ {g:2} m/s².", "T = 2π√(L / g<sub>P</sub>) ⇒ g<sub>P</sub> = 4π²·L / T² = 40 · {L} / {T}² ≈ {g:2} m/s²."]),
            P("", "Mr", 3, ["P gezegeninin kütlesi Dünya'nın kütlesinin kaç katıdır?", "How many times Earth's mass is the mass of planet P?", "Das Wievielfache der Erdmasse beträgt die Masse des Planeten P?"],
              ["g = G·M/R² ⇒ M<sub>P</sub>/M<sub>D</sub> = (g<sub>P</sub>/g<sub>D</sub>) · (R<sub>P</sub>/R<sub>D</sub>)² = ({g:2} / 10) · {b}² ≈ {Mr:3}.", "g = G·M/R² ⇒ M<sub>P</sub>/M<sub>E</sub> = (g<sub>P</sub>/g<sub>E</sub>) · (R<sub>P</sub>/R<sub>E</sub>)² = ({g:2} / 10) · {b}² ≈ {Mr:3}.", "g = G·M/R² ⇒ M<sub>P</sub>/M<sub>E</sub> = (g<sub>P</sub>/g<sub>E</sub>) · (R<sub>P</sub>/R<sub>E</sub>)² = ({g:2} / 10) · {b}² ≈ {Mr:3}."]),
          ],
        },
        { // k4: aynı yoğunlukta süper Dünya; salıncak → g ∝ R, sonra periyot
          vars: { n: { values: [1.2, 1.5, 1.8, 2, 2.5] }, L: { values: [2, 2.5, 3] }, g: "10 * n", T: "sqrt(40 * L / g)" },
          figure: figs[4],
          text: X((w) => w("Ortalama yoğunluğu Dünya'nınkiyle aynı, yarıçapı ise Dünya'nın yarıçapının {n} katı olan kayalık bir P gezegeninde (bir “süper Dünya”) halat boyu L = {L} m olan bir salıncak kurulmuştur. Salıncak küçük açılarla salınıyor; onu basit sarkaç gibi düşününüz. (Dünya yüzeyinde g<sub>D</sub> = 10 m/s²; π² ≈ 10 alınız; gezegenin dönmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "On a rocky planet P (a “super-Earth”) whose average density equals Earth's and whose radius is {n} times Earth's radius, a swing with rope length L = {L} m has been set up. The swing moves through small angles; treat it as a simple pendulum. (At Earth's surface g<sub>E</sub> = 10 m/s²; take π² ≈ 10; neglect the planet's rotation.) Answer the questions below.",
            "Auf einem Gesteinsplaneten P (einer „Supererde“), dessen mittlere Dichte gleich der der Erde ist und dessen Radius das {n}-Fache des Erdradius beträgt, steht eine Schaukel mit der Seillänge L = {L} m. Die Schaukel schwingt mit kleinen Ausschlägen; betrachte sie als einfaches Pendel. (An der Erdoberfläche g<sub>E</sub> = 10 m/s²; setze π² ≈ 10; die Rotation des Planeten vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "g", 1, gSor("P").map((q, i) => [q.replace("P yüzeyinde", "P gezegeninin yüzeyinde"), q.replace("of P", "of planet P"), q.replace("von P", "des Planeten P")][i]),
              ["Yoğunluk aynı ⇒ M = ρ·(4/3)πR³ ∝ R³; g = G·M/R² ∝ R³/R² = R. Böylece g<sub>P</sub> = g<sub>D</sub> · (R<sub>P</sub>/R<sub>D</sub>) = 10 · {n} = {g:1} m/s². (Kütle {=n*n*n:3} kat, yarıçapın karesi {=n*n:2} kat büyür.)",
                "Same density ⇒ M = ρ·(4/3)πR³ ∝ R³; g = G·M/R² ∝ R³/R² = R. So g<sub>P</sub> = g<sub>E</sub> · (R<sub>P</sub>/R<sub>E</sub>) = 10 · {n} = {g:1} m/s². (The mass grows {=n*n*n:3} times, the square of the radius {=n*n:2} times.)",
                "Gleiche Dichte ⇒ M = ρ·(4/3)πR³ ∝ R³; g = G·M/R² ∝ R³/R² = R. Also g<sub>P</sub> = g<sub>E</sub> · (R<sub>P</sub>/R<sub>E</sub>) = 10 · {n} = {g:1} m/s². (Die Masse wächst um das {=n*n*n:3}-Fache, das Radiusquadrat um das {=n*n:2}-Fache.)"]),
            P("s", "T", 2, ["Salıncağın P gezegenindeki periyodu kaç saniyedir?", "What is the period of the swing on planet P, in seconds?", "Welche Periodendauer in Sekunden hat die Schaukel auf dem Planeten P?"],
              ["T = 2π√(L / g<sub>P</sub>) = √(40 · {L} / {g:1}) ≈ {T:2} s.", "T = 2π√(L / g<sub>P</sub>) = √(40 · {L} / {g:1}) ≈ {T:2} s.", "T = 2π√(L / g<sub>P</sub>) = √(40 · {L} / {g:1}) ≈ {T:2} s."]),
          ],
        },
        { // k5: durum değişimi — Dünya'da ayarlı sarkaçlı saat ağır gezegene götürülüyor; aynı periyot için boy ne kadar uzatılmalı
          vars: { a: { values: [5, 8, 10] }, b: { values: [1.5, 2, 2.5] }, TE: { values: [1, 2] }, g: "10 * a / (b * b)", LE: "10 * TE * TE / 40", LP: "g * TE * TE / 40", dL: "(LP - LE) * 100" },
          where: ["g >= 12", "g <= 30"], figure: figs[5],
          text: X((w) => w("Dünya'da periyodu T = {TE} s olacak biçimde ayarlanmış sarkaçlı bir saat; kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katı olan P gezegenine götürülüyor. Saatin orada da doğru çalışması, yani periyodun yine {TE} s olması için sarkaç boyu ayarlanacaktır. (Dünya yüzeyinde g<sub>D</sub> = 10 m/s²; π² ≈ 10 alınız; gezegenlerin dönmesini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "A pendulum clock adjusted on Earth to a period T = {TE} s is taken to planet P, whose mass is {a} times Earth's mass and whose radius is {b} times Earth's radius. The pendulum length is to be adjusted so that the clock keeps correct time there too, i.e. the period is again {TE} s. (At Earth's surface g<sub>E</sub> = 10 m/s²; take π² ≈ 10; neglect the planets' rotation.) Answer the questions below.",
            "Eine auf der Erde auf die Periodendauer T = {TE} s eingestellte Pendeluhr wird zum Planeten P gebracht, dessen Masse das {a}-Fache und dessen Radius das {b}-Fache der Erde beträgt. Die Pendellänge soll so verstellt werden, dass die Uhr auch dort richtig geht, die Periodendauer also wieder {TE} s beträgt. (An der Erdoberfläche g<sub>E</sub> = 10 m/s²; setze π² ≈ 10; die Rotation der Planeten vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "g", 2, gSor("P").map((q, i) => [q.replace("P yüzeyinde", "P gezegeninin yüzeyinde"), q.replace("of P", "of planet P"), q.replace("von P", "des Planeten P")][i]),
              [gTr("P", "10 · {a} / {b}² ≈ {g:2} m/s²."), gEn("P", "10 · {a} / {b}² ≈ {g:2} m/s²."), gEn("P", "10 · {a} / {b}² ≈ {g:2} m/s².")]),
            P("cm", "dL", 1, ["Sarkaç boyu kaç cm uzatılmalıdır?", "By how many cm must the pendulum be lengthened?", "Um wie viele cm muss das Pendel verlängert werden?"],
              ["L = g·T² / (4π²): Dünya'da L<sub>D</sub> = 10 · {TE}² / 40 = {LE:2} m; P'de L<sub>P</sub> = {g:2} · {TE}² / 40 ≈ {LP:3} m. g büyüdüğü için sarkaç uzatılmalıdır: ΔL = L<sub>P</sub> − L<sub>D</sub> ≈ {dL:1} cm.",
                "L = g·T² / (4π²): on Earth L<sub>E</sub> = 10 · {TE}² / 40 = {LE:2} m; on P L<sub>P</sub> = {g:2} · {TE}² / 40 ≈ {LP:3} m. Since g is larger, the pendulum must be lengthened: ΔL = L<sub>P</sub> − L<sub>E</sub> ≈ {dL:1} cm.",
                "L = g·T² / (4π²): auf der Erde L<sub>E</sub> = 10 · {TE}² / 40 = {LE:2} m; auf P L<sub>P</sub> = {g:2} · {TE}² / 40 ≈ {LP:3} m. Da g größer ist, muss das Pendel verlängert werden: ΔL = L<sub>P</sub> − L<sub>E</sub> ≈ {dL:1} cm."]),
          ],
        },
      ],
    });
  }

})();
