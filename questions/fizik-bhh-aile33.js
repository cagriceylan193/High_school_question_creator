// FİZİK · bhh (12. sınıf) — zor (iki adım) kalıplar (tools/iskelet.js ile açıldı, 2026-12-13; issue #21 parti 2).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile33.js) yeniden hesaplar. g = 10 m/s², π = 3 (metinde belirtilir).
// Her kurguda iki ayrı fizik adımı vardır (denge / kinematik / momentum → BHH); steps ikisini ayrı gösterir.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  // where: cevap ve çeldiriciler d ondalıkta pozitif ve birbirinden farklı
  const ayri = (d, ans, ds) => {
    const K = 10 ** d, R = (e) => `round(${K} * (${e}))`, all = [ans, ...ds], w = all.map((e) => `${R(e)} > 0`);
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) w.push(`${R(all[i])} != ${R(all[j])}`);
    return w;
  };
  const yaz = (f, x, y, s, o = {}) => f.text(x, y, s, { halo: true, size: 11, ...o });
  const st2 = (a, b) => X((w) => [w(a[0], a[1], a[2]), w(b[0], b[1], b[2])]);
  const olcekYok = (f, x, y) => yaz(f, x, y, FC(f, "(yay ölçekli değil)", "(spring not to scale)", "(Feder nicht maßstäblich)"), { cls: "mut", size: 10 });

  // ---------- fiz12-bhh-dusey-yay-zor: adım 1 statik denge (k·x₀ = m·g), adım 2 BHH (ω = √(k/m), T, v_maks, a_maks) ----------
  { // aile bhh-dusey-yay
    // yaylı araba (yandan): tekerlek + iki düşey yay + gövde; d: gövdenin çökmesi (px)
    const arabaYayli = (f, x, yZ, d, et) => {
      const yg = yZ - 46 + d;
      return f.circle(x + 16, yZ - 8, 8) + f.circle(x + 74, yZ - 8, 8) + f.yayCiz(x + 16, yZ - 8, x + 16, yg + 16, 4, 4) + f.yayCiz(x + 74, yZ - 8, x + 74, yg + 16, 4, 4) +
        f.rect(x, yg - 2, 90, 18, "obj", 3) + f.rect(x + 18, yg - 18, 52, 16, "obj", 3) + (et ? f.text(x + 45, yZ + 14, et, { halo: true, size: 11 }) : "");
    };
    const figs = {
      1: (v, f) => { // tavana (sehpaya) asılı yay + kova; 2 px/cm, doğal boy 60 px
        const s = f.svg(340, 236), px = 2, yN = 14 + 60, yEnd = yN + px * v.x0, bh = 30, yO = yEnd + bh / 2, cx = 180;
        s.add(f.duseyYay({ cx, yT: 14, yc: yO, bw: 48, bh, tur: "bucket", ad: f.n(v.m) + " kg", yO, A: px * v.A, adA: "A = " + f.n(v.A) + " cm" }),
          f.line(cx - 70, yN, cx + 10, yN, "dash"), yaz(f, cx - 74, yN, FC(f, "doğal boy", "natural length", "ungedehnt"), { a: "end", cls: "mut" }),
          f.dimV(cx - 44, yN, yEnd, "x_0 = " + f.n(v.x0) + " cm", true), olcekYok(f, 170, 228));
        return s;
      },
      2: (v, f) => { // otomobil: boş / yolcularla (çökme 3 px/cm)
        const s = f.svg(340, 170), d = 3 * v.D, yZ = 130;
        s.add(arabaYayli(f, 20, yZ, 0, FC(f, "boş: " + f.n(v.M) + " kg", "empty: " + f.n(v.M) + " kg", "leer: " + f.n(v.M) + " kg")),
          arabaYayli(f, 180, yZ, d, FC(f, "yolcularla", "with passengers", "mit Insassen")), f.zemin("plain", 10, 330, yZ),
          f.dashed(110, yZ - 64, 294, yZ - 64), f.dimV(290, yZ - 64, yZ - 64 + d, f.n(v.D) + " cm", false),
          yaz(f, 225, 18, FC(f, "+ " + f.n(v.m) + " kg yolcu", "+ " + f.n(v.m) + " kg passengers", "+ " + f.n(v.m) + " kg Insassen")), yaz(f, 170, 160, FC(f, "(çizim ölçekli değil)", "(not to scale)", "(nicht maßstäblich)"), { cls: "mut", size: 10 }));
        return s;
      },
      3: (v, f) => { // yerdeki yay + tabla: (1) tabla yalnız, (2) tabla + paket; 5 px/cm
        const s = f.svg(340, 236), px = 5, yG = 214, yN = yG - 90, tw = 60, th = 10;
        const panel = (cx, sik, paket) => {
          const yt = yN + sik;
          return f.yayCiz(cx, yG, cx, yt + th, 8, 7) + f.nesne("tray", cx - tw / 2, yt, tw, th, "") + (paket ? f.nesne("parcel", cx - 16, yt - 22, 32, 22, "") : "") + f.ground(cx - 46, cx + 46, yG);
        };
        const yt2 = yN + px * v.x1 * (v.Mt + v.m) / v.Mt;
        s.add(panel(80, px * v.x1, false), f.dashed(30, yN, 130, yN), f.dimV(136, yN, yN + px * v.x1, "x_1", false), yaz(f, 80, 38, "x_1 = " + f.n(v.x1) + " cm"),
          yaz(f, 80, 20, FC(f, "tabla: " + f.n(v.Mt) + " kg", "plate: " + f.n(v.Mt) + " kg", "Teller: " + f.n(v.Mt) + " kg")),
          panel(250, yt2 - yN, true), f.rect(220, yt2 + px * v.A, 60, th, "ghost", 2), f.dimV(292, yt2, yt2 + px * v.A, "A", false), yaz(f, 250, 38, "A = " + f.n(v.A) + " cm"),
          yaz(f, 250, 20, FC(f, "paket: " + f.n(v.m) + " kg", "parcel: " + f.n(v.m) + " kg", "Paket: " + f.n(v.m) + " kg")));
        return s;
      },
      4: (v, f) => { // el kantarı: (1) ayar ağırlığı, (2) karpuz salınıyor; ayar uzaması 4 px/cm
        const s = f.svg(340, 236), yN = 100;
        s.add(f.duseyYay({ cx: 100, yT: 14, yc: yN + 4 * v.x1 + 16, bw: 40, bh: 32, tur: "basket", ad: f.n(v.m1) + " kg" }), f.line(50, yN, 150, yN, "dash"),
          f.dimV(44, yN, yN + 4 * v.x1, "x_1", true), yaz(f, 100, 176, FC(f, "ayar ağırlığı", "calibration mass", "Eichgewicht"), { cls: "mut" }), yaz(f, 100, 196, "x_1 = " + f.n(v.x1) + " cm"),
          f.duseyYay({ cx: 250, yT: 14, yc: 136, bw: 44, bh: 34, tur: "basket", ad: "" }), f.circle(250, 136, 12), yaz(f, 250, 176, FC(f, "karpuz", "watermelon", "Wassermelone"), { cls: "mut" }),
          yaz(f, 250, 196, "T = " + f.n(v.T) + " s"), olcekYok(f, 170, 226));
        return s;
      },
      5: (v, f) => { // yay doğal boyda, sepet tutulup bırakılıyor
        const s = f.svg(340, 190), cx = 150, yN = 14 + 70;
        s.add(f.duseyYay({ cx, yT: 14, yc: yN + 16, bw: 44, bh: 32, tur: "basket", ad: f.n(v.m) + " kg" }), f.line(cx - 70, yN, cx + 70, yN, "dash"),
          yaz(f, cx + 74, yN, FC(f, "doğal boy", "natural length", "ungedehnt"), { a: "start", cls: "mut" }), yaz(f, cx + 34, 44, "k = " + f.n(v.k) + " N/m", { a: "start" }),
          yaz(f, cx, yN + 52, FC(f, "v = 0 iken bırakılır", "released at v = 0", "bei v = 0 losgelassen"), { cls: "mut" }), olcekYok(f, 170, 180));
        return s;
      },
    };
    const k1a = "A / 100 * sqrt(1000 / x0)";
    const k1d = ["A / 100 * 1000 / x0", "x0 / 100 * sqrt(1000 / x0)", "A / 100 * sqrt(1000 / x0) / 6", "(A + x0) / 100 * sqrt(1000 / x0)"];
    const k2a = "6 * sqrt((M + m) * D / (m * 1000))";
    const k2d = ["6 * sqrt(M * D / (m * 1000))", "6 * sqrt(D / 1000)", "1 / (6 * sqrt((M + m) * D / (m * 1000)))", "3 * sqrt((M + m) * D / (m * 1000))"];
    const k3a = "10 * A * Mt / (x1 * (Mt + m))";
    const k3d = ["10 * A * Mt / (x1 * m)", "10 * A / x1", "A / 100 * sqrt(1000 * Mt / (x1 * (Mt + m)))", "10 * Mt / (Mt + m)"];
    const k4a = "1000 * m1 / x1 * T * T / 36";
    const k4d = ["1000 * m1 / x1 * T * T / 6", "1000 * m1 / x1 * T / 6", "100 * m1 / x1 * T * T / 36", "1000 * m1 / x1 * T * T / 9"];
    const k5a = "10 * sqrt(m / k)";
    const k5d = ["sqrt(2 * 10 * 10 * m / k)", "20 * sqrt(m / k)", "10 * sqrt(m / k) / 6", "5 * sqrt(m / k)"];
    QB.add({
      id: "fiz12-bhh-dusey-yay-zor", subject: "fizik", topic: "bhh", grade: 12, level: 3,
      aile: "bhh-dusey-yay", celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1 sehpaya asılı yay + kova: denge uzamasından k, çekilip bırakılınca v_maks
          vars: { m: { values: [0.2, 0.5, 1] }, x0: { values: [10, 20, 40] }, A: { values: [2, 3, 4, 5] } },
          where: ["A < x0"].concat(ayri(2, k1a, k1d)),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir laboratuvarda sehpaya asılı hafif, düşey bir yayın ucuna {m} kg kütleli bir kova takılıyor; yay {x0} cm uzayarak dengeye geliyor. Kova denge konumundan {A} cm aşağı çekilip serbest bırakılıyor. Kovanın basit harmonik hareketteki en büyük sürati kaç m/s'dir? (g = 10 m/s²)",
            "In a laboratory a bucket of mass {m} kg is attached to the end of a light vertical spring hanging from a stand; the spring stretches {x0} cm and comes to equilibrium. The bucket is pulled {A} cm down from equilibrium and released. What is the bucket's greatest speed in the simple harmonic motion, in m/s? (g = 10 m/s²)",
            "In einem Labor wird an das Ende einer leichten, senkrecht an einem Stativ hängenden Feder ein Eimer der Masse {m} kg gehängt; die Feder dehnt sich um {x0} cm und kommt ins Gleichgewicht. Der Eimer wird {A} cm aus der Gleichgewichtslage nach unten gezogen und losgelassen. Wie groß ist seine größte Geschwindigkeit bei der harmonischen Schwingung, in m/s? (g = 10 m/s²)")),
          steps: st2(["1. adım (denge): k·x<sub>0</sub> = m·g ⇒ k = {m} · 10 / {=x0/100} = {=m*1000/x0} N/m.", "Step 1 (equilibrium): k·x<sub>0</sub> = m·g ⇒ k = {m} · 10 / {=x0/100} = {=m*1000/x0} N/m.", "Schritt 1 (Gleichgewicht): k·x<sub>0</sub> = m·g ⇒ k = {m} · 10 / {=x0/100} = {=m*1000/x0} N/m."],
            ["2. adım (BHH): ω = √(k/m) = √({=m*1000/x0} / {m}) = {=sqrt(1000/x0):2} rad/s; v<sub>maks</sub> = A·ω = {=A/100} · {=sqrt(1000/x0):2} = {=A/100*sqrt(1000/x0):2} m/s.", "Step 2 (SHM): ω = √(k/m) = √({=m*1000/x0} / {m}) = {=sqrt(1000/x0):2} rad/s; v<sub>max</sub> = A·ω = {=A/100} · {=sqrt(1000/x0):2} = {=A/100*sqrt(1000/x0):2} m/s.", "Schritt 2 (harmonische Schwingung): ω = √(k/m) = √({=m*1000/x0} / {m}) = {=sqrt(1000/x0):2} rad/s; v<sub>max</sub> = A·ω = {=A/100} · {=sqrt(1000/x0):2} = {=A/100*sqrt(1000/x0):2} m/s."]),
        },
        { // k2 otomobil süspansiyonu: yolcular binince çökme → k; yolcularla salınım periyodu
          vars: { M: { values: [1000, 1200, 1400] }, m: { values: [160, 240, 320] }, D: { values: [2, 3, 4] } },
          where: ayri(2, k2a, k2d),
          answer: k2a, unit: "s", distractors: k2d, figure: figs[2],
          text: X((w) => w("Yolcuların toplam kütlesi {m} kg'dır. Bu yolcular {M} kg kütleli bir otomobile binince otomobilin gövdesi {D} cm çöküyor. Yolcularla birlikte otomobil bir tümsekten geçtikten sonra gövde düşey doğrultuda basit harmonik hareket yapıyor. Bu salınımın periyodu kaç s'dir? (Süspansiyon yaylarını tek bir eşdeğer yay gibi düşünün; sönümü ihmal edin; g = 10 m/s², π = 3)",
            "When passengers with a total mass of {m} kg get into a car of mass {M} kg, the car body sinks by {D} cm. After the car with its passengers passes over a bump, the body performs vertical simple harmonic motion. What is the period of this oscillation, in s? (Treat the suspension springs as one equivalent spring; ignore damping; g = 10 m/s², π = 3)",
            "Steigen in ein Auto der Masse {M} kg Insassen mit einer Gesamtmasse von {m} kg ein, senkt sich die Karosserie um {D} cm. Nachdem das Auto mit den Insassen über eine Bodenwelle gefahren ist, führt die Karosserie eine senkrechte harmonische Schwingung aus. Wie groß ist die Periodendauer dieser Schwingung, in s? (Federung als eine Ersatzfeder betrachten; Dämpfung vernachlässigen; g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (denge): ek ağırlık ek çökmeyi yapar: k·Δx = m<sub>yolcu</sub>·g ⇒ k = {m} · 10 / {=D/100} = {=m*1000/D} N/m.", "Step 1 (equilibrium): the extra weight causes the extra sinking: k·Δx = m<sub>pass</sub>·g ⇒ k = {m} · 10 / {=D/100} = {=m*1000/D} N/m.", "Schritt 1 (Gleichgewicht): das Zusatzgewicht bewirkt die zusätzliche Absenkung: k·Δx = m<sub>Ins</sub>·g ⇒ k = {m} · 10 / {=D/100} = {=m*1000/D} N/m."],
            ["2. adım (BHH): salınan kütle otomobil + yolcular = {=M+m} kg; T = 2π√(m<sub>top</sub>/k) = 6 · √({=M+m} / {=m*1000/D}) = {=6*sqrt((M+m)*D/(m*1000)):2} s.", "Step 2 (SHM): the oscillating mass is car + passengers = {=M+m} kg; T = 2π√(m<sub>tot</sub>/k) = 6 · √({=M+m} / {=m*1000/D}) = {=6*sqrt((M+m)*D/(m*1000)):2} s.", "Schritt 2 (Schwingung): schwingende Masse Auto + Insassen = {=M+m} kg; T = 2π√(m<sub>ges</sub>/k) = 6 · √({=M+m} / {=m*1000/D}) = {=6*sqrt((M+m)*D/(m*1000)):2} s."]),
        },
        { // k3 yerdeki yay üstünde tabla: tabla yalnızken sıkışma → k; paket eklenip bastırılınca a_maks
          vars: { Mt: { values: [0.5, 1] }, x1: { values: [1, 2] }, m: { values: [0.5, 1, 1.5] }, A: { values: [1, 2] } },
          where: [k3a + " < 10"].concat(ayri(2, k3a, k3d)),
          answer: k3a, unit: "m/s²", distractors: k3d, figure: figs[3],
          text: X((w) => w("Yere sabitlenmiş hafif, düşey bir yayın üst ucuna {Mt} kg kütleli bir tabla bağlıdır; tabla tek başınayken yay {x1} cm sıkışarak dengededir. Tablanın üzerine {m} kg kütleli bir paket yavaşça konuyor ve sistem yeni denge konumuna geliyor. Tabla bu konumdan {A} cm aşağı bastırılıp bırakılıyor; paket tabladan ayrılmıyor. Tablanın ivmesinin en büyük değeri kaç m/s²'dir? (g = 10 m/s²)",
            "A plate of mass {Mt} kg is fixed to the upper end of a light vertical spring standing on the floor; with the plate alone the spring is compressed {x1} cm at equilibrium. A parcel of mass {m} kg is placed gently on the plate and the system comes to a new equilibrium. The plate is pushed {A} cm down from this position and released; the parcel does not leave the plate. What is the greatest magnitude of the plate's acceleration, in m/s²? (g = 10 m/s²)",
            "Am oberen Ende einer leichten, senkrecht auf dem Boden stehenden Feder ist ein Teller der Masse {Mt} kg befestigt; mit dem Teller allein ist die Feder im Gleichgewicht um {x1} cm zusammengedrückt. Ein Paket der Masse {m} kg wird sanft auf den Teller gelegt, und das System kommt in eine neue Gleichgewichtslage. Der Teller wird von dort {A} cm nach unten gedrückt und losgelassen; das Paket bleibt auf dem Teller. Wie groß ist der Betrag der größten Beschleunigung des Tellers, in m/s²? (g = 10 m/s²)")),
          steps: st2(["1. adım (denge, tabla yalnız): k·x<sub>1</sub> = M<sub>t</sub>·g ⇒ k = {Mt} · 10 / {=x1/100} = {=Mt*1000/x1} N/m.", "Step 1 (equilibrium, plate alone): k·x<sub>1</sub> = M<sub>p</sub>·g ⇒ k = {Mt} · 10 / {=x1/100} = {=Mt*1000/x1} N/m.", "Schritt 1 (Gleichgewicht, Teller allein): k·x<sub>1</sub> = M<sub>T</sub>·g ⇒ k = {Mt} · 10 / {=x1/100} = {=Mt*1000/x1} N/m."],
            ["2. adım (BHH, tabla + paket): ω² = k / (M<sub>t</sub> + m) = {=Mt*1000/x1} / {=Mt+m} = {=Mt*1000/(x1*(Mt+m)):2} s⁻²; a<sub>maks</sub> = A·ω² = {=A/100} · {=Mt*1000/(x1*(Mt+m)):2} = {=10*A*Mt/(x1*(Mt+m)):2} m/s².", "Step 2 (SHM, plate + parcel): ω² = k / (M<sub>p</sub> + m) = {=Mt*1000/x1} / {=Mt+m} = {=Mt*1000/(x1*(Mt+m)):2} s⁻²; a<sub>max</sub> = A·ω² = {=A/100} · {=Mt*1000/(x1*(Mt+m)):2} = {=10*A*Mt/(x1*(Mt+m)):2} m/s².", "Schritt 2 (Schwingung, Teller + Paket): ω² = k / (M<sub>T</sub> + m) = {=Mt*1000/x1} / {=Mt+m} = {=Mt*1000/(x1*(Mt+m)):2} s⁻²; a<sub>max</sub> = A·ω² = {=A/100} · {=Mt*1000/(x1*(Mt+m)):2} = {=10*A*Mt/(x1*(Mt+m)):2} m/s²."]),
        },
        { // k4 manavın el kantarı: ayar ağırlığıyla k; karpuzun salınım periyodundan kütle (ters soru)
          vars: { m1: { values: [1, 2] }, x1: { values: [2, 4] }, T: { values: [0.6, 0.9, 1.2] } },
          where: [k4a + " >= 2", k4a + " <= 12"].concat(ayri(2, k4a, k4d)),
          answer: k4a, unit: "kg", distractors: k4d, figure: figs[4],
          text: X((w) => w("Bir manavın yaylı el kantarında, hafif kefeye {m1} kg kütleli bir ayar ağırlığı konunca yay {x1} cm uzuyor. Ağırlık alınıp kefeye bir karpuz konuyor; kefe biraz aşağı çekilip bırakılınca karpuzla birlikte {T} s periyotla düşey doğrultuda salınıyor. Karpuzun kütlesi kaç kg'dır? (g = 10 m/s², π = 3; kefenin kütlesi önemsizdir)",
            "On a greengrocer's spring hand scale the spring stretches {x1} cm when a calibration mass of {m1} kg is put on the light pan. The mass is removed and a watermelon is put on the pan; when the pan is pulled down a little and released, it oscillates vertically with the watermelon with a period of {T} s. What is the mass of the watermelon, in kg? (g = 10 m/s², π = 3; the mass of the pan is negligible)",
            "Bei der Federhandwaage eines Gemüsehändlers dehnt sich die Feder um {x1} cm, wenn ein Eichgewicht von {m1} kg auf die leichte Schale gelegt wird. Das Gewicht wird entfernt und eine Wassermelone auf die Schale gelegt; zieht man die Schale etwas nach unten und lässt sie los, schwingt sie mit der Melone senkrecht mit der Periodendauer {T} s. Welche Masse hat die Wassermelone, in kg? (g = 10 m/s², π = 3; Masse der Schale vernachlässigbar)")),
          steps: st2(["1. adım (ayar): k·x<sub>1</sub> = m<sub>1</sub>·g ⇒ k = {m1} · 10 / {=x1/100} = {=m1*1000/x1} N/m.", "Step 1 (calibration): k·x<sub>1</sub> = m<sub>1</sub>·g ⇒ k = {m1} · 10 / {=x1/100} = {=m1*1000/x1} N/m.", "Schritt 1 (Eichung): k·x<sub>1</sub> = m<sub>1</sub>·g ⇒ k = {m1} · 10 / {=x1/100} = {=m1*1000/x1} N/m."],
            ["2. adım (BHH): T = 2π√(m/k) ⇒ m = k·T² / (4π²) = {=m1*1000/x1} · {T}² / 36 = {=1000*m1/x1*T*T/36:2} kg.", "Step 2 (SHM): T = 2π√(m/k) ⇒ m = k·T² / (4π²) = {=m1*1000/x1} · {T}² / 36 = {=1000*m1/x1*T*T/36:2} kg.", "Schritt 2 (Schwingung): T = 2π√(m/k) ⇒ m = k·T² / (4π²) = {=m1*1000/x1} · {T}² / 36 = {=1000*m1/x1*T*T/36:2} kg."]),
        },
        { // k5 yay doğal boydayken bırakılan sepet: genlik = denge uzaması; v_maks
          vars: { k: { values: [50, 100, 200, 400] }, m: { values: [0.5, 1, 2] } },
          where: ["1000 * m / k >= 2", "1000 * m / k <= 40"].concat(ayri(2, k5a, k5d)),
          answer: k5a, distractors: k5d, figure: figs[5],
          text: X((w) => w("Tavana asılı, yay sabiti {k} N/m olan hafif bir yayın ucuna {m} kg kütleli bir sepet takılıyor. Sepet, yay doğal boyundayken elle tutuluyor ve ilk hızsız serbest bırakılıyor; sepet düşey doğrultuda basit harmonik hareket yapıyor. Sepetin en büyük sürati kaç m/s'dir? (g = 10 m/s²)",
            "A basket of mass {m} kg is attached to the end of a light spring of spring constant {k} N/m hanging from the ceiling. The basket is held by hand while the spring has its natural length and is released from rest; it performs vertical simple harmonic motion. What is the basket's greatest speed, in m/s? (g = 10 m/s²)",
            "An das Ende einer leichten, an der Decke hängenden Feder mit der Federkonstante {k} N/m wird ein Korb der Masse {m} kg gehängt. Der Korb wird bei ungedehnter Feder mit der Hand gehalten und aus der Ruhe losgelassen; er führt eine senkrechte harmonische Schwingung aus. Wie groß ist seine größte Geschwindigkeit, in m/s? (g = 10 m/s²)")),
          steps: st2(["1. adım (denge): denge uzaması x<sub>0</sub> = m·g / k = {m} · 10 / {k} = {=10*m/k:3} m. Sepet doğal boyda (dengeden x<sub>0</sub> yukarıda) hızsız bırakıldığından genlik A = x<sub>0</sub> = {=10*m/k:3} m.", "Step 1 (equilibrium): equilibrium stretch x<sub>0</sub> = m·g / k = {m} · 10 / {k} = {=10*m/k:3} m. The basket is released from rest at the natural length (x<sub>0</sub> above equilibrium), so the amplitude is A = x<sub>0</sub> = {=10*m/k:3} m.", "Schritt 1 (Gleichgewicht): Gleichgewichtsdehnung x<sub>0</sub> = m·g / k = {m} · 10 / {k} = {=10*m/k:3} m. Der Korb wird bei ungedehnter Feder (x<sub>0</sub> über der Gleichgewichtslage) aus der Ruhe losgelassen, also ist die Amplitude A = x<sub>0</sub> = {=10*m/k:3} m."],
            ["2. adım (BHH): ω = √(k/m) = √({k} / {m}) = {=sqrt(k/m):2} rad/s; v<sub>maks</sub> = A·ω = {=10*m/k:3} · {=sqrt(k/m):2} = {=10*sqrt(m/k):2} m/s.", "Step 2 (SHM): ω = √(k/m) = √({k} / {m}) = {=sqrt(k/m):2} rad/s; v<sub>max</sub> = A·ω = {=10*m/k:3} · {=sqrt(k/m):2} = {=10*sqrt(m/k):2} m/s.", "Schritt 2 (Schwingung): ω = √(k/m) = √({k} / {m}) = {=sqrt(k/m):2} rad/s; v<sub>max</sub> = A·ω = {=10*m/k:3} · {=sqrt(k/m):2} = {=10*sqrt(m/k):2} m/s."]),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-ivmeli-sarkac-zor: adım 1 ivme / g (kinematik, dinamik ya da kütle-yarıçap oranı), adım 2 T = 2π√(L/g_etkin) ----------
  { // aile bhh-ivmeli-sarkac
    // asansör kabini: halat + kutu, tavanında sarkaç; yon: hız oku (−1 yukarı, 1 aşağı)
    const kabin = (f, x, y, w, h, L, yon, et) => f.line(x + w / 2, 0, x + w / 2, y) + f.rect(x, y, w, h, "obj", 2) +
      f.sarkac({ px: x + w / 2, py: y, L, aci: 12, r: 7, tavanW: 18, adL: "L" }) +
      f.arrow(x + w + 22, y + h / 2 - yon * 22, x + w + 22, y + h / 2 + yon * 22, "ln", 8) + (et ? f.text(x + w + 32, y + h / 2, et, { halo: true, size: 11, a: "start" }) : "");
    const figs = {
      1: (v, f) => { // yukarı hızlanan asansör (L: 60 px/m)
        const s = f.svg(340, 200), L = 60 * v.L;
        s.add(kabin(f, 60, 30, 110, Math.max(120, L + 40), L, -1, "v"), f.ground(40, 190, 34 + Math.max(120, L + 40)), yaz(f, 115, 52 + Math.max(120, L + 40), FC(f, "zemin kat", "ground floor", "Erdgeschoss"), { cls: "mut" }), yaz(f, 220, 150, "t = 0: v = 0", { a: "start" }), yaz(f, 220, 168, "t = " + f.n(v.t) + " s: v = " + f.n(v.v) + " m/s", { a: "start" }), yaz(f, 220, 186, "L = " + f.n(v.L) + " m", { a: "start" }));
        return s;
      },
      2: (v, f) => { // yukarı çıkarken yavaşlayan asansör
        const s = f.svg(340, 200), L = 60 * v.L;
        s.add(kabin(f, 60, 30, 110, Math.max(120, L + 40), L, -1, "v"), f.dashed(40, 14, 210, 14), yaz(f, 214, 14, FC(f, "üst kat", "top floor", "oberes Stockwerk"), { a: "start", cls: "mut" }), yaz(f, 220, 150, "t = 0: v = " + f.n(v.v) + " m/s", { a: "start" }), yaz(f, 220, 168, "t = " + f.n(v.t) + " s: v = 0", { a: "start" }), yaz(f, 220, 186, "L = " + f.n(v.L) + " m", { a: "start" }));
        return s;
      },
      3: (v, f) => { // yatay hızlanan otomobil, tavanda sarkaç (geriye eğik; L: 150 px/m)
        const s = f.svg(340, 180), L = 150 * v.L, yR = 50, yZ = yR + L + 34, aci = -Math.atan(v.v / v.t / 10) * 180 / Math.PI;
        s.add(f.rect(40, yR, 220, yZ - yR - 14, "obj", 10), f.circle(90, yZ - 8, 10), f.circle(210, yZ - 8, 10), f.zemin("plain", 10, 330, yZ + 2),
          f.sarkac({ px: 150, py: yR, L, aci, r: 6, tavanW: 16 }), f.arrow(270, yR + 10, 320, yR + 10, "ln", 8), yaz(f, 295, yR - 4, "v"),
          yaz(f, 330, 20, "t = " + f.n(v.t) + " s: 0 → " + f.n(v.v) + " m/s", { a: "end" }), yaz(f, 330, yR + 34, "L = " + f.n(v.L) + " m", { a: "end" }));
        return s;
      },
      4: (v, f) => { // Dünya ve gezegen (Dünya 14 px) + gezegen yüzeyindeki sarkaç
        const s = f.svg(340, 200), Rp = 14 * v.n;
        s.add(f.gezegen(40, 60, 14, ""), yaz(f, 40, 88, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }), yaz(f, 40, 106, "M, R"),
          f.gezegen(130, 60, Rp, ""), yaz(f, 130, 60 + Rp + 14, FC(f, "gezegen", "planet", "Planet"), { cls: "b" }), yaz(f, 130, 60 + Rp + 32, (v.k === 1 ? "" : f.n(v.k)) + "M, " + f.n(v.n) + "R"),
          f.line(232, 186, 232, 30, "ln thick"), f.line(232, 30, 280, 30, "ln thick"), f.sarkac({ px: 280, py: 30, L: 80 * v.L, aci: 12, r: 7, tavanW: 12, adL: "L = " + f.n(v.L) + " m" }), f.ground(220, 330, 186));
        return s;
      },
      5: (v, f) => { // aşağı inen asansörde baskül üzerinde öğrenci + tavanda sarkaç
        const s = f.svg(340, 200), L = 60 * v.L, h = Math.max(140, L + 70), y = 30;
        s.add(kabin(f, 40, y, 150, h, L, 1, "v"), f.kisi(80, y + h - 10, 44, 1), f.rect(62, y + h - 10, 36, 8, "obj", 1), yaz(f, 102, y + h - 20, f.n(v.N) + " N", { a: "start" }),
          yaz(f, 250, 168, "m = " + f.n(v.m) + " kg", { a: "start" }), yaz(f, 250, 186, "L = " + f.n(v.L) + " m", { a: "start" }));
        return s;
      },
    };
    const k1a = "6 * sqrt(L / (10 + v / t))";
    const k1d = ["6 * sqrt(L / (10 - v / t))", "6 * sqrt(L / 10)", "6 * L / (10 + v / t)", "3 * sqrt(L / (10 + v / t))"];
    const k2a = "6 * sqrt(L / (10 - v / t))";
    const k2d = ["6 * sqrt(L / (10 + v / t))", "6 * sqrt(L / 10)", "6 * L / (10 - v / t)", "3 * sqrt(L / (10 - v / t))"];
    const k3a = "6 * sqrt(L / sqrt(100 + (v / t) ^ 2))";
    const k3d = ["6 * sqrt(L / (10 + v / t))", "6 * sqrt(L / 10)", "6 * sqrt(L / (10 - v / t))", "6 * sqrt(L / sqrt(100 - (v / t) ^ 2))"];
    const k4a = "6 * sqrt(L / (10 * k / (n * n)))";
    const k4d = ["6 * sqrt(L / (10 * k / n))", "6 * sqrt(L / (10 * n * n / k))", "6 * sqrt(L / 10)", "6 * L / (10 * k / (n * n))"];
    const k5a = "6 * sqrt(L / (N / m))";
    const k5d = ["6 * sqrt(L / (20 - N / m))", "6 * sqrt(L / 10)", "6 * L * m / N", "6 * sqrt(L / (10 - N / m))"];
    QB.add({
      id: "fiz12-bhh-ivmeli-sarkac-zor", subject: "fizik", topic: "bhh", grade: 12, level: 3,
      aile: "bhh-ivmeli-sarkac", celdiriciIsaret: true,
      unit: "s", decimals: 2,
      scenarios: [
        { // k1 durgun hâlden yukarı hızlanan asansör: a = Δv/Δt, g' = g + a
          vars: { p: { min: 1, max: 5 }, v: "pick(p, 4, 6, 5, 3, 3)", t: "pick(p, 2, 3, 2, 1, 2)", L: { values: [0.4, 0.9, 1.6] } },
          where: ayri(2, k1a, k1d),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir asansörün tavanına boyu {L} m olan bir basit sarkaç asılmıştır. Asansör durgun hâlden harekete geçip yukarı doğru düzgün hızlanarak {t} s'de {v} m/s sürate ulaşıyor. Bu hızlanma sırasında küçük açılarla salınan sarkacın periyodu kaç s'dir? (g = 10 m/s², π = 3)",
            "A simple pendulum of length {L} m hangs from the ceiling of a lift. Starting from rest, the lift accelerates uniformly upward and reaches {v} m/s in {t} s. What is the period of the pendulum swinging with small angles during this acceleration, in s? (g = 10 m/s², π = 3)",
            "An der Decke eines Aufzugs hängt ein Fadenpendel der Länge {L} m. Der Aufzug fährt aus der Ruhe an, beschleunigt gleichmäßig nach oben und erreicht in {t} s die Geschwindigkeit {v} m/s. Wie groß ist die Periodendauer des mit kleinen Winkeln schwingenden Pendels während dieser Beschleunigung, in s? (g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (kinematik): a = Δv / Δt = {v} / {t} = {=v/t} m/s², yukarı yönde.", "Step 1 (kinematics): a = Δv / Δt = {v} / {t} = {=v/t} m/s², upward.", "Schritt 1 (Kinematik): a = Δv / Δt = {v} / {t} = {=v/t} m/s², nach oben."],
            ["2. adım (sarkaç): yukarı ivmede etkin çekim g' = g + a = {=10+v/t} m/s²; T = 2π√(L/g') = 6 · √({L} / {=10+v/t}) = {=6*sqrt(L/(10+v/t)):2} s.", "Step 2 (pendulum): with upward acceleration the effective gravity is g' = g + a = {=10+v/t} m/s²; T = 2π√(L/g') = 6 · √({L} / {=10+v/t}) = {=6*sqrt(L/(10+v/t)):2} s.", "Schritt 2 (Pendel): bei Beschleunigung nach oben ist die effektive Fallbeschleunigung g' = g + a = {=10+v/t} m/s²; T = 2π√(L/g') = 6 · √({L} / {=10+v/t}) = {=6*sqrt(L/(10+v/t)):2} s."]),
        },
        { // k2 yukarı çıkarken yavaşlayıp duran asansör: ivme aşağı, g' = g − a
          vars: { p: { min: 1, max: 5 }, v: "pick(p, 6, 5, 4, 3, 2)", t: "pick(p, 2, 2, 2, 2, 1)", L: { values: [0.5, 1, 1.5] } },
          where: ayri(2, k2a, k2d),
          answer: k2a, distractors: k2d, figure: figs[2],
          text: X((w) => w("Yukarı doğru {v} m/s sabit süratle çıkan bir asansör, üst kata yaklaşırken düzgün yavaşlayarak {t} s'de duruyor. Asansörün tavanına asılı, boyu {L} m olan basit sarkacın bu yavaşlama sırasında küçük açılarla salınım periyodu kaç s'dir? (g = 10 m/s², π = 3)",
            "A lift moving upward at a constant {v} m/s slows down uniformly as it approaches the top floor and stops in {t} s. What is the period of small-angle oscillation of a simple pendulum of length {L} m hanging from the lift's ceiling during this slowing down, in s? (g = 10 m/s², π = 3)",
            "Ein Aufzug, der mit konstant {v} m/s nach oben fährt, bremst vor dem oberen Stockwerk gleichmäßig ab und hält nach {t} s. Wie groß ist während des Abbremsens die Periodendauer eines an der Decke hängenden Fadenpendels der Länge {L} m bei kleinen Winkeln, in s? (g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (kinematik): a = Δv / Δt = (0 − {v}) / {t} = −{=v/t} m/s²; ivme aşağı yöndedir (hız yukarı, yavaşlıyor).", "Step 1 (kinematics): a = Δv / Δt = (0 − {v}) / {t} = −{=v/t} m/s²; the acceleration points downward (velocity up, slowing down).", "Schritt 1 (Kinematik): a = Δv / Δt = (0 − {v}) / {t} = −{=v/t} m/s²; die Beschleunigung zeigt nach unten (Geschwindigkeit nach oben, abbremsend)."],
            ["2. adım (sarkaç): aşağı ivmede etkin çekim g' = g − a = {=10-v/t} m/s²; T = 2π√(L/g') = 6 · √({L} / {=10-v/t}) = {=6*sqrt(L/(10-v/t)):2} s.", "Step 2 (pendulum): with downward acceleration the effective gravity is g' = g − a = {=10-v/t} m/s²; T = 2π√(L/g') = 6 · √({L} / {=10-v/t}) = {=6*sqrt(L/(10-v/t)):2} s.", "Schritt 2 (Pendel): bei Beschleunigung nach unten ist g' = g − a = {=10-v/t} m/s²; T = 2π√(L/g') = 6 · √({L} / {=10-v/t}) = {=6*sqrt(L/(10-v/t)):2} s."]),
        },
        { // k3 yatay hızlanan otomobilin tavanındaki sarkaç: g' = √(g² + a²)
          vars: { p: { min: 1, max: 5 }, v: "pick(p, 15, 12, 20, 10, 14)", t: "pick(p, 5, 4, 8, 4, 7)", L: { values: [0.25, 0.3, 0.4] } },
          where: ayri(3, k3a, k3d),
          answer: k3a, decimals: 3, distractors: k3d, figure: figs[3],
          text: X((w) => w("Düz bir yolda duran bir otomobil harekete geçip düzgün hızlanarak {t} s'de {v} m/s sürate ulaşıyor. Otomobilin tavanına asılı, boyu {L} m olan bir süs sarkacı bu hızlanma sırasında (geriye eğik denge konumu çevresinde) küçük açılarla salınıyor. Sarkacın periyodu kaç s'dir? (g = 10 m/s², π = 3)",
            "A car at rest on a level road starts and accelerates uniformly, reaching {v} m/s in {t} s. During this acceleration an ornamental pendulum of length {L} m hanging from the car's ceiling swings with small angles (about its backward-tilted equilibrium position). What is the period of the pendulum, in s? (g = 10 m/s², π = 3)",
            "Ein auf ebener Straße stehendes Auto fährt an und beschleunigt gleichmäßig, bis es nach {t} s {v} m/s erreicht. Währenddessen schwingt ein an der Decke hängendes Zierpendel der Länge {L} m mit kleinen Winkeln (um seine nach hinten geneigte Gleichgewichtslage). Wie groß ist die Periodendauer des Pendels, in s? (g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (kinematik): a = Δv / Δt = {v} / {t} = {=v/t} m/s², yatay.", "Step 1 (kinematics): a = Δv / Δt = {v} / {t} = {=v/t} m/s², horizontal.", "Schritt 1 (Kinematik): a = Δv / Δt = {v} / {t} = {=v/t} m/s², waagerecht."],
            ["2. adım (sarkaç): düşey g ile yatay a birbirine diktir: g' = √(g² + a²) = √(100 + {=(v/t)^2:2}) = {=sqrt(100+(v/t)^2):3} m/s²; T = 6 · √({L} / {=sqrt(100+(v/t)^2):3}) = {=6*sqrt(L/sqrt(100+(v/t)^2)):3} s.", "Step 2 (pendulum): vertical g and horizontal a are perpendicular: g' = √(g² + a²) = √(100 + {=(v/t)^2:2}) = {=sqrt(100+(v/t)^2):3} m/s²; T = 6 · √({L} / {=sqrt(100+(v/t)^2):3}) = {=6*sqrt(L/sqrt(100+(v/t)^2)):3} s.", "Schritt 2 (Pendel): senkrechtes g und waagerechtes a stehen senkrecht aufeinander: g' = √(g² + a²) = √(100 + {=(v/t)^2:2}) = {=sqrt(100+(v/t)^2):3} m/s²; T = 6 · √({L} / {=sqrt(100+(v/t)^2):3}) = {=6*sqrt(L/sqrt(100+(v/t)^2)):3} s."]),
        },
        { // k4 kütle ve yarıçap oranı verilen gezegende sarkaç: g_p = g·k/n²
          vars: { p: { min: 1, max: 5 }, k: "pick(p, 1, 8, 0.1, 3, 0.2)", n: "pick(p, 2, 2, 0.5, 1.5, 0.5)", L: { values: [0.4, 0.9, 1.6] } },
          where: ayri(2, k4a, k4d),
          answer: k4a, distractors: k4d, figure: figs[4],
          text: X((w) => w("Bir keşif aracı, kütlesi Dünya'nınkinin {k} katı, yarıçapı Dünya'nınkinin {n} katı olan bir gezegenin yüzeyine boyu {L} m olan bir basit sarkaç kuruyor. Sarkaç küçük açılarla salındığında periyodu kaç s olur? (Dünya'da g = 10 m/s², π = 3)",
            "A rover sets up a simple pendulum of length {L} m on the surface of a planet that has {k} times the mass and {n} times the radius of the Earth. What is the period of the pendulum when it swings with small angles, in s? (g = 10 m/s² on the Earth, π = 3)",
            "Ein Rover baut auf der Oberfläche eines Planeten mit der {k}-fachen Masse und dem {n}-fachen Radius der Erde ein Fadenpendel der Länge {L} m auf. Wie groß ist die Periodendauer bei kleinen Winkeln, in s? (g = 10 m/s² auf der Erde, π = 3)")),
          steps: st2(["1. adım (kütle çekim): g = GM/R² ⇒ g<sub>p</sub> = 10 · {k} / {n}² = {=10*k/(n*n):2} m/s².", "Step 1 (gravitation): g = GM/R² ⇒ g<sub>p</sub> = 10 · {k} / {n}² = {=10*k/(n*n):2} m/s².", "Schritt 1 (Gravitation): g = GM/R² ⇒ g<sub>P</sub> = 10 · {k} / {n}² = {=10*k/(n*n):2} m/s²."],
            ["2. adım (sarkaç): T = 2π√(L/g<sub>p</sub>) = 6 · √({L} / {=10*k/(n*n):2}) = {=6*sqrt(L/(10*k/(n*n))):2} s.", "Step 2 (pendulum): T = 2π√(L/g<sub>p</sub>) = 6 · √({L} / {=10*k/(n*n):2}) = {=6*sqrt(L/(10*k/(n*n))):2} s.", "Schritt 2 (Pendel): T = 2π√(L/g<sub>P</sub>) = 6 · √({L} / {=10*k/(n*n):2}) = {=6*sqrt(L/(10*k/(n*n))):2} s."]),
        },
        { // k5 aşağı inen asansörde baskülün gösterdiği değerden ivme (dinamik), sonra sarkaç
          vars: { m: { values: [50, 60] }, a: { values: [1, 1.5, 2, 2.5] }, N: "m * (10 - a)", L: { values: [0.5, 1, 1.5] } },
          where: ayri(2, k5a, k5d),
          answer: k5a, distractors: k5d, figure: figs[5],
          text: X((w) => w("Aşağı doğru hareket eden bir asansörde {m} kg kütleli bir öğrenci baskülün üzerinde duruyor ve baskül {N} N gösteriyor. Asansörün tavanına asılı, boyu {L} m olan bir basit sarkaç aynı anda küçük açılarla salınıyor. Sarkacın periyodu kaç s'dir? (g = 10 m/s², π = 3)",
            "In a lift moving downward a student of mass {m} kg stands on a bathroom scale, which reads {N} N. At the same time a simple pendulum of length {L} m hanging from the lift's ceiling swings with small angles. What is the period of the pendulum, in s? (g = 10 m/s², π = 3)",
            "In einem nach unten fahrenden Aufzug steht eine Schülerin der Masse {m} kg auf einer Personenwaage, die {N} N anzeigt. Gleichzeitig schwingt ein an der Decke hängendes Fadenpendel der Länge {L} m mit kleinen Winkeln. Wie groß ist die Periodendauer des Pendels, in s? (g = 10 m/s², π = 3)")),
          steps: st2(["1. adım (dinamik): m·g − N = m·a ⇒ a = g − N/m = 10 − {N} / {m} = {=10-N/m} m/s² (aşağı); asansördeki etkin çekim g' = g − a = N/m = {=N/m} m/s².", "Step 1 (dynamics): m·g − N = m·a ⇒ a = g − N/m = 10 − {N} / {m} = {=10-N/m} m/s² (downward); the effective gravity in the lift is g' = g − a = N/m = {=N/m} m/s².", "Schritt 1 (Dynamik): m·g − N = m·a ⇒ a = g − N/m = 10 − {N} / {m} = {=10-N/m} m/s² (nach unten); effektive Fallbeschleunigung im Aufzug g' = g − a = N/m = {=N/m} m/s²."],
            ["2. adım (sarkaç): T = 2π√(L/g') = 6 · √({L} / {=N/m}) = {=6*sqrt(L/(N/m)):2} s.", "Step 2 (pendulum): T = 2π√(L/g') = 6 · √({L} / {=N/m}) = {=6*sqrt(L/(N/m)):2} s.", "Schritt 2 (Pendel): T = 2π√(L/g') = 6 · √({L} / {=N/m}) = {=6*sqrt(L/(N/m)):2} s."]),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-carpisma-genlik-zor: adım 1 momentum korunumu (yapışma), adım 2 BHH (A = v'/ω, a_maks, F_maks) ----------
  { // aile bhh-carpisma
    const hizEt = (f, x, y, s) => f.text(x, y, s, { halo: true, size: 11, cls: "b" });
    const figs = {
      1: (v, f) => { // mermi → yaya bağlı tahta blok (blok genişliği kütleyle)
        const s = f.svg(340, 140), bw = 30 + 14 * v.M;
        s.add(f.yatayYay({ xW: 20, yZ: 100, xc: 150, bw, bh: 34, tur: "wood", ad: f.n(v.M) + " kg", zemin: "plain", xEnd: 330, xO: 150, adO: "x = 0" }),
          f.rect(262, 80, 14, 5, "obj", 2), f.arrow(258, 70, 222, 70, "ln", 8), hizEt(f, 290, 56, f.n(v.v) + " m/s"), yaz(f, 290, 82, f.n(v.m) + " g", { a: "start" }), yaz(f, 70, 40, "k = " + f.n(v.k) + " N/m"));
        return s;
      },
      2: (v, f) => { // kil top → yaya bağlı araba
        const s = f.svg(340, 140), bw = 30 + 16 * v.M;
        s.add(f.yatayYay({ xW: 20, yZ: 100, xc: 150, bw, bh: 34, tur: "cart", ad: f.n(v.M) + " kg", zemin: "plain", xEnd: 330, xO: 150, adO: "x = 0" }),
          f.circle(280, 86, 6 + 6 * Math.cbrt(v.m)), f.arrow(262, 58, 226, 58, "ln", 8), hizEt(f, 280, 44, f.n(v.v) + " m/s"), yaz(f, 306, 86, f.n(v.m) + " kg", { a: "start" }), yaz(f, 70, 40, "k = " + f.n(v.k) + " N/m"));
        return s;
      },
      3: (v, f) => { // iki oyuncak vagon + duvardaki yaylı tampon
        const s = f.svg(340, 140), yZ = 104, w1 = 30 + 20 * v.m1, w2 = 30 + 20 * v.m2;
        s.add(f.zemin("ray", 20, 330, yZ), f.duvar(20, yZ - 50, yZ, -1), f.yayCiz(20, yZ - 22, 70, yZ - 22, 6, 6), f.line(70, yZ - 34, 70, yZ - 10, "ln thick"),
          f.nesne("wagon", 150 - w2 / 2, yZ - 30, w2, 30, f.n(v.m2) + " kg"), hizEt(f, 150, yZ - 44, "v = 0"),
          f.nesne("wagon", 262 - w1 / 2, yZ - 30, w1, 30, f.n(v.m1) + " kg"), f.arrow(262 + 18, yZ - 46, 262 - 18, yZ - 46, "ln", 8), hizEt(f, 262, yZ - 60, f.n(v.v) + " m/s"),
          yaz(f, 46, 40, "k = " + f.n(v.k) + " N/m"));
        return s;
      },
      4: (v, f) => { // buzda hokey diski → yaya bağlı yapışkan blok
        const s = f.svg(340, 140), bw = 30 + 16 * v.M;
        s.add(f.yatayYay({ xW: 20, yZ: 100, xc: 150, bw, bh: 32, tur: "crate", ad: "", zemin: "buz", xEnd: 330, xO: 150, adO: "x = 0" }), yaz(f, 150, 48, f.n(v.M) + " kg"),
          f.nesne("puck", 270, 88, 26, 12, ""), f.arrow(262, 66, 226, 66, "ln", 8), hizEt(f, 286, 52, f.n(v.v) + " m/s"), yaz(f, 283, 116, "0,16 kg".replace("0,16", f.n(0.16)), {}), yaz(f, 70, 28, "k = " + f.n(v.k) + " N/m"));
        return s;
      },
      5: (v, f) => { // salınan blok denge noktasından geçerken üstüne kum torbası (3 px/cm)
        const s = f.svg(340, 160), A = 3 * v.A0, bw = 34 + 8 * v.M;
        s.add(f.yatayYay({ xW: 20, yZ: 130, xc: 170, bw, bh: 30, tur: "block", ad: f.n(v.M) + " kg", zemin: "plain", xEnd: 330, xO: 170, adO: "x = 0", A, adA: " " }),
          yaz(f, 170 + A + 10, 90, "A_0 = " + f.n(v.A0) + " cm", { a: "start", cls: "mut" }),
          f.nesne("bag", 156, 8, 28, 26, ""), f.arrow(170, 38, 170, 60, "ln", 7), yaz(f, 192, 22, f.n(v.m) + " kg", { a: "start" }),
          yaz(f, 60, 30, "k = " + f.n(v.k) + " N/m"));
        return s;
      },
    };
    // k1: mermi (g) → blok; cm
    const k1u = "m / 1000 * v / (m / 1000 + M)";
    const k1a = `${k1u} * sqrt((m / 1000 + M) / k) * 100`;
    const k1d = ["v * sqrt(m / 1000 / k) * 100", `2 * ${k1u} * sqrt((m / 1000 + M) / k) * 100`, `${k1u} * (m / 1000 + M) / k * 100`, "v * sqrt((m / 1000 + M) / k) * 100"];
    // k2: kil top → araba; a_maks
    const k2u = "m * v / (m + M)";
    const k2a = `${k2u} * sqrt(k / (m + M))`;
    const k2d = ["v * sqrt(k / (m + M))", `${k2u} * sqrt(k / M)`, `m * v / M * sqrt(k / (m + M))`, `${k2u} * k / (m + M)`];
    // k3: iki vagon kenetlenir → tampon; cm
    const k3u = "m1 * v / (m1 + m2)";
    const k3a = `${k3u} * sqrt((m1 + m2) / k) * 100`;
    const k3d = ["v * sqrt(m1 / k) * 100", `${k3u} * sqrt(m1 / k) * 100`, "v * sqrt((m1 + m2) / k) * 100", `${k3u} * (m1 + m2) / k * 100`];
    // k4: disk (0,16 kg) → blok; F_maks = k·A
    const k4u = "0.16 * v / (0.16 + M)";
    const k4a = `${k4u} * sqrt(k * (0.16 + M))`;
    const k4d = ["v * sqrt(0.16 * k)", `${k4u} * sqrt(k * M)`, `2 * ${k4u} * sqrt(k * (0.16 + M))`, `0.5 * ${k4u} * sqrt(k * (0.16 + M))`];
    // k5: kum torbası; yeni genlik cm
    const k5a = "A0 * sqrt(M / (M + m))";
    const k5d = ["A0", "A0 * M / (M + m)", "A0 * sqrt((M + m) / M)", "A0 * (M + m) / M"];
    QB.add({
      id: "fiz12-bhh-carpisma-genlik-zor", subject: "fizik", topic: "bhh", grade: 12, level: 3,
      aile: "bhh-carpisma", celdiriciIsaret: true,
      unit: "cm", decimals: 1,
      scenarios: [
        { // k1 mermi yaya bağlı tahta bloğa saplanır → genlik
          vars: { m: { values: [10, 15, 20] }, v: { values: [300, 400, 500, 600] }, M: { values: [1, 1.5, 2] }, k: { values: [500, 1000, 2000] } },
          where: [k1a + " >= 3", k1a + " <= 20"].concat(ayri(1, k1a, k1d)),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Sürtünmesiz yatay bir düzlemde, yay sabiti {k} N/m olan bir yayın ucuna bağlı {M} kg kütleli tahta bir blok denge konumunda durmaktadır. Yay doğrultusunda {v} m/s süratle gelen {m} g kütleli bir mermi bloğa saplanıyor. Blok–mermi sisteminin basit harmonik hareketinin genliği kaç cm olur?",
            "On a frictionless horizontal surface a wooden block of mass {M} kg attached to a spring of spring constant {k} N/m is at rest at its equilibrium position. A bullet of mass {m} g moving along the spring's axis at {v} m/s embeds itself in the block. What is the amplitude of the simple harmonic motion of the block–bullet system, in cm?",
            "Auf einer reibungsfreien waagerechten Unterlage ruht ein Holzklotz der Masse {M} kg, der an einer Feder mit der Federkonstante {k} N/m befestigt ist, in seiner Gleichgewichtslage. Ein Geschoss der Masse {m} g fliegt mit {v} m/s in Richtung der Federachse und bleibt im Klotz stecken. Wie groß ist die Amplitude der harmonischen Schwingung des Systems Klotz–Geschoss, in cm?")),
          steps: st2(["1. adım (momentum, tam esnek olmayan çarpışma): m·v = (m + M)·v' ⇒ v' = {=m/1000} · {v} / {=m/1000+M} = {=m/1000*v/(m/1000+M):3} m/s. (Çarpışmada kinetik enerji korunmaz.)", "Step 1 (momentum, perfectly inelastic collision): m·v = (m + M)·v' ⇒ v' = {=m/1000} · {v} / {=m/1000+M} = {=m/1000*v/(m/1000+M):3} m/s. (Kinetic energy is not conserved in the collision.)", "Schritt 1 (Impuls, vollständig unelastischer Stoß): m·v = (m + M)·v' ⇒ v' = {=m/1000} · {v} / {=m/1000+M} = {=m/1000*v/(m/1000+M):3} m/s. (Beim Stoß bleibt die kinetische Energie nicht erhalten.)"],
            ["2. adım (BHH): v' denge konumundaki en büyük sürattir; ω = √(k/(m + M)) = √({k} / {=m/1000+M}) = {=sqrt(k/(m/1000+M)):2} rad/s; A = v'/ω = {=(m/1000*v/(m/1000+M))*sqrt((m/1000+M)/k)*100:1} cm.", "Step 2 (SHM): v' is the greatest speed at the equilibrium position; ω = √(k/(m + M)) = √({k} / {=m/1000+M}) = {=sqrt(k/(m/1000+M)):2} rad/s; A = v'/ω = {=(m/1000*v/(m/1000+M))*sqrt((m/1000+M)/k)*100:1} cm.", "Schritt 2 (Schwingung): v' ist die größte Geschwindigkeit in der Gleichgewichtslage; ω = √(k/(m + M)) = √({k} / {=m/1000+M}) = {=sqrt(k/(m/1000+M)):2} rad/s; A = v'/ω = {=(m/1000*v/(m/1000+M))*sqrt((m/1000+M)/k)*100:1} cm."]),
        },
        { // k2 kil top yaya bağlı arabaya yapışır → en büyük ivme
          vars: { m: { values: [0.2, 0.3, 0.5] }, v: { values: [3, 4, 6] }, M: { values: [0.8, 1, 1.5] }, k: { values: [50, 100, 200] } },
          where: [`${k2u} * sqrt((m + M) / k) >= 0.03`, `${k2u} * sqrt((m + M) / k) <= 0.25`].concat(ayri(2, k2a, k2d.slice(0, 3))),
          answer: k2a, unit: "m/s²", decimals: 2, distractors: k2d, figure: figs[2],
          text: X((w) => w("Sürtünmesiz yatay bir rayda, yay sabiti {k} N/m olan bir yayla duvara bağlı {M} kg kütleli bir araba denge konumunda durmaktadır. Yay doğrultusunda {v} m/s süratle gelen {m} kg kütleli bir kil top arabaya çarpıp yapışıyor. Sonraki basit harmonik harekette arabanın (top yapışık) ivmesinin en büyük değeri kaç m/s²'dir?",
            "On a frictionless horizontal track a cart of mass {M} kg, connected to a wall by a spring of spring constant {k} N/m, is at rest at its equilibrium position. A clay ball of mass {m} kg moving along the spring's axis at {v} m/s hits the cart and sticks to it. In the following simple harmonic motion, what is the greatest magnitude of the cart's acceleration (with the ball attached), in m/s²?",
            "Auf einer reibungsfreien waagerechten Schiene ruht ein Wagen der Masse {M} kg, der über eine Feder mit der Federkonstante {k} N/m mit der Wand verbunden ist, in seiner Gleichgewichtslage. Eine Tonkugel der Masse {m} kg trifft mit {v} m/s in Richtung der Federachse auf den Wagen und bleibt kleben. Wie groß ist bei der folgenden harmonischen Schwingung der Betrag der größten Beschleunigung des Wagens (mit Kugel), in m/s²?")),
          steps: st2(["1. adım (momentum): m·v = (m + M)·v' ⇒ v' = {m} · {v} / {=m+M} = {=m*v/(m+M):3} m/s.", "Step 1 (momentum): m·v = (m + M)·v' ⇒ v' = {m} · {v} / {=m+M} = {=m*v/(m+M):3} m/s.", "Schritt 1 (Impuls): m·v = (m + M)·v' ⇒ v' = {m} · {v} / {=m+M} = {=m*v/(m+M):3} m/s."],
            ["2. adım (BHH): ω = √(k/(m + M)) = √({k} / {=m+M}) = {=sqrt(k/(m+M)):3} rad/s; v' = A·ω olduğundan a<sub>maks</sub> = A·ω² = v'·ω = {=m*v/(m+M):3} · {=sqrt(k/(m+M)):3} = {=m*v/(m+M)*sqrt(k/(m+M)):2} m/s².", "Step 2 (SHM): ω = √(k/(m + M)) = √({k} / {=m+M}) = {=sqrt(k/(m+M)):3} rad/s; since v' = A·ω, a<sub>max</sub> = A·ω² = v'·ω = {=m*v/(m+M):3} · {=sqrt(k/(m+M)):3} = {=m*v/(m+M)*sqrt(k/(m+M)):2} m/s².", "Schritt 2 (Schwingung): ω = √(k/(m + M)) = √({k} / {=m+M}) = {=sqrt(k/(m+M)):3} rad/s; wegen v' = A·ω gilt a<sub>max</sub> = A·ω² = v'·ω = {=m*v/(m+M):3} · {=sqrt(k/(m+M)):3} = {=m*v/(m+M)*sqrt(k/(m+M)):2} m/s²."]),
        },
        { // k3 iki oyuncak vagon kenetlenir, yaylı tamponu sıkıştırır → en büyük sıkışma
          vars: { m1: { values: [0.4, 0.6, 0.8] }, m2: { values: [0.4, 0.6, 0.8, 1.2] }, v: { values: [1, 1.5, 2] }, k: { values: [40, 80, 160] } },
          where: [k3a + " >= 2", k3a + " <= 25"].concat(ayri(1, k3a, k3d)),
          answer: k3a, distractors: k3d, figure: figs[3],
          text: X((w) => w("Sürtünmesiz yatay bir rayda {m1} kg kütleli oyuncak bir vagon {v} m/s süratle giderek durmakta olan {m2} kg kütleli ikinci bir vagona çarpıyor ve iki vagon kenetleniyor. Birlikte hareket eden vagonlar, rayın sonundaki yay sabiti {k} N/m olan yaylı tampona çarpıyor. Tampondaki yay en çok kaç cm sıkışır?",
            "On a frictionless horizontal track a toy wagon of mass {m1} kg moving at {v} m/s hits a second wagon of mass {m2} kg at rest, and the two wagons couple together. Moving together, they hit a spring buffer of spring constant {k} N/m at the end of the track. What is the greatest compression of the buffer spring, in cm?",
            "Auf einer reibungsfreien waagerechten Schiene stößt ein Spielzeugwaggon der Masse {m1} kg mit {v} m/s auf einen ruhenden zweiten Waggon der Masse {m2} kg; die beiden kuppeln zusammen. Gemeinsam prallen sie auf einen Federpuffer mit der Federkonstante {k} N/m am Ende der Schiene. Um wie viel cm wird die Pufferfeder höchstens zusammengedrückt?")),
          steps: st2(["1. adım (momentum, kenetlenme): m<sub>1</sub>·v = (m<sub>1</sub> + m<sub>2</sub>)·v' ⇒ v' = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):3} m/s.", "Step 1 (momentum, coupling): m<sub>1</sub>·v = (m<sub>1</sub> + m<sub>2</sub>)·v' ⇒ v' = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):3} m/s.", "Schritt 1 (Impuls, Kupplung): m<sub>1</sub>·v = (m<sub>1</sub> + m<sub>2</sub>)·v' ⇒ v' = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):3} m/s."],
            ["2. adım (BHH): tamponla temas yarım salınımdır; yay serbest uçtan (x = 0) v' ile sıkışmaya başlar: ω = √(k/(m<sub>1</sub> + m<sub>2</sub>)) = {=sqrt(k/(m1+m2)):3} rad/s; x<sub>maks</sub> = A = v'/ω = {=m1*v/(m1+m2)*sqrt((m1+m2)/k)*100:1} cm.", "Step 2 (SHM): contact with the buffer is half an oscillation; the spring starts to be compressed from its free end (x = 0) at v': ω = √(k/(m<sub>1</sub> + m<sub>2</sub>)) = {=sqrt(k/(m1+m2)):3} rad/s; x<sub>max</sub> = A = v'/ω = {=m1*v/(m1+m2)*sqrt((m1+m2)/k)*100:1} cm.", "Schritt 2 (Schwingung): der Kontakt mit dem Puffer ist eine halbe Schwingung; die Feder wird ab ihrem freien Ende (x = 0) mit v' zusammengedrückt: ω = √(k/(m<sub>1</sub> + m<sub>2</sub>)) = {=sqrt(k/(m1+m2)):3} rad/s; x<sub>max</sub> = A = v'/ω = {=m1*v/(m1+m2)*sqrt((m1+m2)/k)*100:1} cm."]),
        },
        { // k4 buzda hokey diski yapışkan bloğa yapışır → en büyük yay kuvveti
          vars: { v: { values: [8, 12, 16, 20] }, M: { values: [0.8, 1.2, 1.6] }, k: { values: [100, 200, 400] } },
          where: [`${k4u} * sqrt((0.16 + M) / k) >= 0.03`, `${k4u} * sqrt((0.16 + M) / k) <= 0.25`].concat(ayri(2, k4a, k4d)),
          answer: k4a, unit: "N", decimals: 2, distractors: k4d, figure: figs[4],
          text: X((w) => w("Sürtünmesiz buz üzerinde, yay sabiti {k} N/m olan bir yayla duvara bağlı {M} kg kütleli, yüzeyi yapışkan bir blok denge konumunda durmaktadır. Yay doğrultusunda {v} m/s süratle kayan 0,16 kg kütleli bir hokey diski bloğa çarpıp yapışıyor. Sonraki basit harmonik harekette yayın bloğa uyguladığı kuvvetin en büyük değeri kaç N'dur?",
            "On frictionless ice a block of mass {M} kg with a sticky surface, connected to a wall by a spring of spring constant {k} N/m, is at rest at its equilibrium position. A hockey puck of mass 0.16 kg sliding along the spring's axis at {v} m/s hits the block and sticks to it. In the following simple harmonic motion, what is the greatest magnitude of the force the spring exerts on the block, in N?",
            "Auf reibungsfreiem Eis ruht ein Klotz der Masse {M} kg mit klebriger Oberfläche, der über eine Feder mit der Federkonstante {k} N/m mit der Wand verbunden ist, in seiner Gleichgewichtslage. Ein Eishockeypuck der Masse 0,16 kg gleitet mit {v} m/s in Richtung der Federachse, trifft den Klotz und bleibt kleben. Wie groß ist bei der folgenden harmonischen Schwingung der Betrag der größten Federkraft auf den Klotz, in N?")),
          steps: st2(["1. adım (momentum): 0,16·{v} = (0,16 + {M})·v' ⇒ v' = {=0.16*v/(0.16+M):3} m/s.", "Step 1 (momentum): 0.16·{v} = (0.16 + {M})·v' ⇒ v' = {=0.16*v/(0.16+M):3} m/s.", "Schritt 1 (Impuls): 0,16·{v} = (0,16 + {M})·v' ⇒ v' = {=0.16*v/(0.16+M):3} m/s."],
            ["2. adım (BHH): ω = √(k/(m + M)) = {=sqrt(k/(0.16+M)):3} rad/s; A = v'/ω = {=0.16*v/(0.16+M)*sqrt((0.16+M)/k):4} m; F<sub>maks</sub> = k·A = {k} · {=0.16*v/(0.16+M)*sqrt((0.16+M)/k):4} = {=0.16*v/(0.16+M)*sqrt(k*(0.16+M)):2} N.", "Step 2 (SHM): ω = √(k/(m + M)) = {=sqrt(k/(0.16+M)):3} rad/s; A = v'/ω = {=0.16*v/(0.16+M)*sqrt((0.16+M)/k):4} m; F<sub>max</sub> = k·A = {k} · {=0.16*v/(0.16+M)*sqrt((0.16+M)/k):4} = {=0.16*v/(0.16+M)*sqrt(k*(0.16+M)):2} N.", "Schritt 2 (Schwingung): ω = √(k/(m + M)) = {=sqrt(k/(0.16+M)):3} rad/s; A = v'/ω = {=0.16*v/(0.16+M)*sqrt((0.16+M)/k):4} m; F<sub>max</sub> = k·A = {k} · {=0.16*v/(0.16+M)*sqrt((0.16+M)/k):4} = {=0.16*v/(0.16+M)*sqrt(k*(0.16+M)):2} N."]),
        },
        { // k5 salınan blok denge noktasından geçerken üstüne kum torbası bırakılır → yeni genlik
          vars: { M: { values: [1, 2, 3] }, m: { values: [0.5, 1, 2] }, k: { values: [100, 200] }, A0: { values: [8, 10, 12, 15] } },
          where: ayri(1, k5a, k5d),
          answer: k5a, distractors: k5d, figure: figs[5],
          text: X((w) => w("Sürtünmesiz yatay bir düzlemde, yay sabiti {k} N/m olan bir yaya bağlı {M} kg kütleli bir blok {A0} cm genlikle basit harmonik hareket yapıyor. Blok denge konumundan geçerken üstüne {m} kg kütleli bir kum torbası düşey doğrultuda yavaşça bırakılıyor; torba bloğa yapışıp onunla birlikte hareket ediyor. Yeni hareketin genliği kaç cm olur?",
            "On a frictionless horizontal surface a block of mass {M} kg attached to a spring of spring constant {k} N/m performs simple harmonic motion with an amplitude of {A0} cm. As the block passes its equilibrium position, a sandbag of mass {m} kg is gently dropped vertically onto it; the bag sticks and moves with the block. What is the amplitude of the new motion, in cm?",
            "Auf einer reibungsfreien waagerechten Unterlage führt ein Klotz der Masse {M} kg an einer Feder mit der Federkonstante {k} N/m eine harmonische Schwingung mit der Amplitude {A0} cm aus. Während der Klotz die Gleichgewichtslage durchläuft, wird ein Sandsack der Masse {m} kg sanft senkrecht auf ihn fallen gelassen; der Sack bleibt haften und bewegt sich mit. Wie groß ist die Amplitude der neuen Bewegung, in cm?")),
          steps: st2(["1. adım (önce BHH, sonra momentum): denge noktasında v<sub>0</sub> = A<sub>0</sub>·√(k/M) = {=A0/100} · {=sqrt(k/M):3} = {=A0/100*sqrt(k/M):3} m/s. Torba düşey geldiğinden yatay momentum korunur: M·v<sub>0</sub> = (M + m)·v' ⇒ v' = {=M*A0/100*sqrt(k/M)/(M+m):3} m/s.", "Step 1 (SHM first, then momentum): at equilibrium v<sub>0</sub> = A<sub>0</sub>·√(k/M) = {=A0/100} · {=sqrt(k/M):3} = {=A0/100*sqrt(k/M):3} m/s. The bag arrives vertically, so horizontal momentum is conserved: M·v<sub>0</sub> = (M + m)·v' ⇒ v' = {=M*A0/100*sqrt(k/M)/(M+m):3} m/s.", "Schritt 1 (erst Schwingung, dann Impuls): in der Gleichgewichtslage v<sub>0</sub> = A<sub>0</sub>·√(k/M) = {=A0/100} · {=sqrt(k/M):3} = {=A0/100*sqrt(k/M):3} m/s. Der Sack kommt senkrecht, also bleibt der waagerechte Impuls erhalten: M·v<sub>0</sub> = (M + m)·v' ⇒ v' = {=M*A0/100*sqrt(k/M)/(M+m):3} m/s."],
            ["2. adım (yeni BHH): ω' = √(k/(M + m)) = {=sqrt(k/(M+m)):3} rad/s; A' = v'/ω' = {=A0*sqrt(M/(M+m)):1} cm (A' = A<sub>0</sub>·√(M/(M + m))).", "Step 2 (new SHM): ω' = √(k/(M + m)) = {=sqrt(k/(M+m)):3} rad/s; A' = v'/ω' = {=A0*sqrt(M/(M+m)):1} cm (A' = A<sub>0</sub>·√(M/(M + m))).", "Schritt 2 (neue Schwingung): ω' = √(k/(M + m)) = {=sqrt(k/(M+m)):3} rad/s; A' = v'/ω' = {=A0*sqrt(M/(M+m)):1} cm (A' = A<sub>0</sub>·√(M/(M + m)))."]),
        },
      ],
    });
  }
})();
