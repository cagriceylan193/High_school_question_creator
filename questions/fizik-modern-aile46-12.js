// FİZİK · modern (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-modern-fotoelektron-hiz-acik: λ ve bağlanma enerjisinden K_maks, en hızlı fotoelektronun sürati (km/s) ----------
  { // aile modern-fotoelektron-hiz (K = hc/λ − W; v = √(2K/mₑ); hc = 1240 eV·nm, mₑ = 9,1·10⁻³¹ kg, 1 eV = 1,6·10⁻¹⁹ J)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const M46_not = ["(hc = 1240 eV·nm, m<sub>e</sub> = 9,1·10⁻³¹ kg, 1 eV = 1,6·10⁻¹⁹ J alınız.)", "(Take hc = 1240 eV·nm, m<sub>e</sub> = 9.1·10⁻³¹ kg and 1 eV = 1.6·10⁻¹⁹ J.)", "(hc = 1240 eV·nm, m<sub>e</sub> = 9,1·10⁻³¹ kg und 1 eV = 1,6·10⁻¹⁹ J verwenden.)"];
    // M46_isik: (x1, y1)'den (x2, y2)'ye dalgalı ışık oku (foton)
    const M46_isik = (f, x1, y1, x2, y2) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      for (let t = 6; t <= L - 12; t += 6) { const k = (t / 6) % 2 ? 3 : -3; d += ` L ${(x1 + ux * t - uy * k).toFixed(1)} ${(y1 + uy * t + ux * k).toFixed(1)}`; }
      return f.path(d, "acc") + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, "acc", 7);
    };
    // M46_elektron: (x, y)'de elektron + hareket oku (sağa, boy px)
    const M46_elektron = (f, x, y, boy) => f.circle(x, y, 5, "obj") + f.text(x, y, "−", { size: 9 }) + f.arrow(x + 7, y, x + 7 + boy, y, "ln", 7);
    // M46_levha: düşey metal levha (yandan) + üstte etiket
    const M46_levha = (f, x, y1, y2, et) => f.rect(x - 4, y1, 8, y2 - y1, "thead") + f.rect(x - 4, y1, 8, y2 - y1, "ln") + (et ? f.text(x, y1 - 12, et, { size: 12, cls: "b", halo: true }) : "");
    const M46_bilgi = (f, x, y0, satir) => satir.map((t, i) => f.text(x, y0 + 22 * i, t, { a: "start", size: 12, halo: true })).join("");
    const M46_ad = { Na: ["sodyum", "sodium", "Natrium"], Li: ["lityum", "lithium", "Lithium"], Zn: ["çinko", "zinc", "Zink"], Cu: ["bakır", "copper", "Kupfer"], Cs: ["sezyum", "caesium", "Cäsium"] };
    const figs = {
      1: (v, f) => { // sodyum katotlu fotosel + devre
        const s = f.svg(340, 214);
        s.add(f.fotoelektrik({ x: 50, y: 52, w: 170, h: 84, devre: true, etAlt: true, et: { katot: "Na", anot: "A", isik: "λ = " + f.n(v.lam) + " nm" } }),
          M46_bilgi(f, 238, 76, [FC(f, "katot: ", "cathode: ", "Katode: ") + "Na", "W = " + f.n(v.W) + " eV"]));
        return s;
      },
      2: (v, f) => { // vakum odasında lityum levha, uçuş süresi ölçeri; dalga boyu bilinmiyor
        const s = f.svg(340, 200);
        s.add(f.rect(70, 40, 256, 110, "ghost", 10), f.rect(70, 40, 256, 110, "ln", 10), f.text(316, 54, FC(f, "vakum", "vacuum", "Vakuum"), { a: "end", size: 11, cls: "mut" }),
          f.rect(10, 18, 40, 22, "obj", 4), f.text(30, 29, "UV", { size: 11 }), M46_isik(f, 46, 42, 104, 92), f.text(52, 82, "λ = ?", { a: "end", size: 12, cls: "b", halo: true }),
          M46_levha(f, 110, 70, 130, "Li"), M46_elektron(f, 128, 100, 110), f.text(186, 86, "v = " + f.n(v.v) + " km/s", { size: 12, halo: true }),
          f.rect(268, 74, 30, 52, "obj", 3), f.text(283, 140, FC(f, "dedektör", "detector", "Detektor"), { size: 11, cls: "mut" }),
          M46_bilgi(f, 80, 176, ["W = " + f.n(v.W) + " eV"]));
        return s;
      },
      3: (v, f) => { // KrF lazeri bilinmeyen metal levhaya; aday metaller tablosu
        const s = f.svg(340, 236);
        s.add(f.rect(8, 40, 64, 30, "obj", 4), f.text(40, 55, FC(f, "lazer", "laser", "Laser"), { size: 11 }), f.text(10, 22, "λ = " + f.n(v.lam) + " nm", { a: "start", size: 12, halo: true }),
          M46_isik(f, 74, 55, 124, 70), M46_levha(f, 130, 50, 120, "X"), M46_elektron(f, 146, 100, 30), f.text(16, 150, "v = " + f.n(v.v) + " km/s", { a: "start", size: 12, halo: true }),
          f.table(190, 70, [84, 60], 26, [[FC(f, "metal", "metal", "Metall"), "W (eV)"], [FC(f, ...M46_ad.Na), "2,3"], [FC(f, ...M46_ad.Li), "2,9"], [FC(f, ...M46_ad.Zn), "4,3"], [FC(f, ...M46_ad.Cu), "4,7"]].map((r, i) => i ? [r[0], f.n(+r[1].replace(",", "."))] : r)));
        return s;
      },
      4: (v, f) => { // çinko levhalı elektroskop + UV lamba
        const s = f.svg(340, 222), cx = 150;
        s.add(f.rect(cx - 44, 46, 88, 8, "obj", 2), f.line(cx, 54, cx, 150, "ln thick"), f.rect(cx - 50, 92, 100, 104, "ln", 8), f.line(cx - 50, 196, cx + 50, 196, "ln"),
          f.line(cx, 150, cx - 16, 176, "ln"), f.line(cx, 150, cx + 16, 176, "ln"));
        for (const x of [-30, -10, 10, 30]) s.add(f.text(cx + x, 36, "+", { size: 12, cls: "b" }));
        s.add(f.rect(6, 4, 46, 24, "obj", 4), f.text(29, 16, "UV", { size: 11 }), M46_isik(f, 50, 26, cx - 40, 46), f.text(20, 60, "λ = " + f.n(v.lam) + " nm", { a: "start", size: 12, halo: true }),
          f.text(cx + 50, 50, "Zn", { a: "start", size: 12, cls: "b", halo: true }),
          M46_bilgi(f, 220, 100, ["W = " + f.n(v.W) + " eV", "V_1 = " + f.n(v.V1) + " V"]));
        return s;
      },
      5: (v, f) => { // aynı sezyum levha: önce λ, sonra λ/2
        const s = f.svg(340, 196), pan = (x0, lam, et, vEt) => [f.rect(x0, 30, 156, 120, "ln", 8), f.text(x0 + 10, 44, et, { a: "start", size: 11, cls: "mut" }),
          M46_isik(f, x0 + 14, 60, x0 + 56, 92), f.text(x0 + 14, 132, "λ = " + f.n(lam) + " nm", { a: "start", size: 12, halo: true }),
          M46_levha(f, x0 + 64, 70, 124, "Cs"), M46_elektron(f, x0 + 80, 96, 46), f.text(x0 + 104, 80, vEt, { size: 12, halo: true })].join("");
        s.add(pan(10, v.lam, "1", "v_1 = ?"), pan(174, v.lam / 2, "2", "v_2 = ?"), f.text(170, 176, "W = " + f.n(v.W) + " eV", { size: 12, halo: true }));
        return s;
      },
    };
    const M46_vAdim = (Kx) => [ // K (eV) → v (km/s) adımı; Kx: K'nın ifade adı
      "K = {" + Kx + ":2} eV = {" + Kx + ":2} · 1,6·10⁻¹⁹ = {=" + Kx + "*1.6:4}·10⁻¹⁹ J. ½·m<sub>e</sub>·v² = K ⇒ v = √(2K / m<sub>e</sub>) = √(2 · {=" + Kx + "*1.6:4}·10⁻¹⁹ / 9,1·10⁻³¹) = √({=" + Kx + "*3.2/9.1:4}·10¹²) ≈ {=sqrt(" + Kx + "*3.2/9.1):4}·10⁶ m/s",
      "K = {" + Kx + ":2} eV = {" + Kx + ":2} · 1.6·10⁻¹⁹ = {=" + Kx + "*1.6:4}·10⁻¹⁹ J. ½·m<sub>e</sub>·v² = K ⇒ v = √(2K / m<sub>e</sub>) = √(2 · {=" + Kx + "*1.6:4}·10⁻¹⁹ / 9.1·10⁻³¹) = √({=" + Kx + "*3.2/9.1:4}·10¹²) ≈ {=sqrt(" + Kx + "*3.2/9.1):4}·10⁶ m/s",
      "K = {" + Kx + ":2} eV = {" + Kx + ":2} · 1,6·10⁻¹⁹ = {=" + Kx + "*1.6:4}·10⁻¹⁹ J. ½·m<sub>e</sub>·v² = K ⇒ v = √(2K / m<sub>e</sub>) = √(2 · {=" + Kx + "*1.6:4}·10⁻¹⁹ / 9,1·10⁻³¹) = √({=" + Kx + "*3.2/9.1:4}·10¹²) ≈ {=sqrt(" + Kx + "*3.2/9.1):4}·10⁶ m/s"];
    const M46_v = (Kx, vx) => M46_vAdim(Kx).map((t) => t + " ≈ {" + vx + ":0} km/s.");
    QB.add({
      id: "fiz12-modern-fotoelektron-hiz-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-fotoelektron-hiz", outcome: "FİZ.12.4.2",
      type: "yazili",
      parts: [
        P("eV", "K", 2, ["Sökülen fotoelektronların en büyük kinetik enerjisi kaç eV'tur?", "What is the maximum kinetic energy of the emitted photoelectrons, in eV?", "Wie groß ist die maximale kinetische Energie der ausgelösten Photoelektronen in eV?"],
          ["Fotonun enerjisi: E = hc / λ = 1240 / {lam} = {E:4} eV. Einstein bağıntısı: K<sub>maks</sub> = E − W = {E:4} − {W} = {K:2} eV.",
            "Photon energy: E = hc / λ = 1240 / {lam} = {E:4} eV. Einstein's relation: K<sub>max</sub> = E − W = {E:4} − {W} = {K:2} eV.",
            "Photonenenergie: E = hc / λ = 1240 / {lam} = {E:4} eV. Einsteinsche Gleichung: K<sub>max</sub> = E − W = {E:4} − {W} = {K:2} eV."]),
        P("km/s", "v", 0, ["En hızlı fotoelektronun sürati kaç km/s'dir?", "What is the speed of the fastest photoelectron, in km/s?", "Wie groß ist die Geschwindigkeit des schnellsten Photoelektrons in km/s?"],
          M46_v("K", "v")),
      ],
      scenarios: [
        { // k1: sodyum katotlu fotosel — λ'dan K_maks ve en büyük sürat
          vars: { lam: { values: [248, 310, 400] }, W: { values: [2.3] }, E: "1240 / lam", K: "E - W", v: "sqrt(K * 3.2 / 9.1) * 1000" },
          figure: figs[1],
          text: X((w) => w("Bir fotoselin katodu sodyumdan yapılmıştır; sodyumun bağlanma enerjisi (iş fonksiyonu) W = {W} eV'tur. Katoda dalga boyu λ = {lam} nm olan tek renkli ışık düşürülüyor. " + M46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "The cathode of a photocell is made of sodium, whose work function is W = {W} eV. Monochromatic light of wavelength λ = {lam} nm falls on the cathode. " + M46_not[1] + " Answer the questions below.",
            "Die Katode einer Fotozelle besteht aus Natrium mit der Austrittsarbeit W = {W} eV. Auf die Katode fällt einfarbiges Licht der Wellenlänge λ = {lam} nm. " + M46_not[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: ters — ölçülen en büyük süratten K_maks, sonra ışığın dalga boyu (lityum levha)
          vars: { Kt: { values: [0.5, 1, 1.5, 2] }, W: { values: [2.9] }, v: "round(sqrt(Kt * 3.2 / 9.1) * 1000)", K: "round(4.55e-6 * v * v / 1.6, 2)", lam: "1240 / (K + W)" },
          figure: figs[2],
          text: X((w) => w("Vakum odasındaki lityum bir levha (W = {W} eV), dalga boyu bilinmeyen tek renkli morötesi ışıkla aydınlatılıyor. Uçuş süresi dedektörü, levhadan sökülen en hızlı elektronların süratini v = {v} km/s olarak ölçüyor. " + M46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "A lithium plate (W = {W} eV) in a vacuum chamber is illuminated with monochromatic ultraviolet light of unknown wavelength. A time-of-flight detector measures the speed of the fastest electrons leaving the plate as v = {v} km/s. " + M46_not[1] + " Answer the questions below.",
            "Eine Lithiumplatte (W = {W} eV) in einer Vakuumkammer wird mit einfarbigem UV-Licht unbekannter Wellenlänge beleuchtet. Ein Flugzeitdetektor misst die Geschwindigkeit der schnellsten aus der Platte austretenden Elektronen zu v = {v} km/s. " + M46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("eV", "K", 2, ["En hızlı fotoelektronların kinetik enerjisi kaç eV'tur? (İki ondalık basamağa yuvarlayınız.)", "What is the kinetic energy of the fastest photoelectrons, in eV? (Round to two decimal places.)", "Wie groß ist die kinetische Energie der schnellsten Photoelektronen in eV? (Auf zwei Nachkommastellen runden.)"],
              ["K = ½·m<sub>e</sub>·v² = ½ · 9,1·10⁻³¹ · ({v}·10³)² = {=4.55e-6*v*v:4}·10⁻¹⁹ J. eV'a çevirme: K = {=4.55e-6*v*v:4}·10⁻¹⁹ / 1,6·10⁻¹⁹ ≈ {K:2} eV.",
                "K = ½·m<sub>e</sub>·v² = ½ · 9.1·10⁻³¹ · ({v}·10³)² = {=4.55e-6*v*v:4}·10⁻¹⁹ J. In eV: K = {=4.55e-6*v*v:4}·10⁻¹⁹ / 1.6·10⁻¹⁹ ≈ {K:2} eV.",
                "K = ½·m<sub>e</sub>·v² = ½ · 9,1·10⁻³¹ · ({v}·10³)² = {=4.55e-6*v*v:4}·10⁻¹⁹ J. In eV: K = {=4.55e-6*v*v:4}·10⁻¹⁹ / 1,6·10⁻¹⁹ ≈ {K:2} eV."]),
            P("nm", "lam", 0, ["Levhaya düşen ışığın dalga boyu kaç nm'dir?", "What is the wavelength of the light falling on the plate, in nm?", "Welche Wellenlänge in nm hat das Licht, das auf die Platte fällt?"],
              ["Fotonun enerjisi: E = W + K<sub>maks</sub> = {W} + {K:2} = {=W+K:2} eV. λ = hc / E = 1240 / {=W+K:2} ≈ {lam:0} nm (morötesi).",
                "Photon energy: E = W + K<sub>max</sub> = {W} + {K:2} = {=W+K:2} eV. λ = hc / E = 1240 / {=W+K:2} ≈ {lam:0} nm (ultraviolet).",
                "Photonenenergie: E = W + K<sub>max</sub> = {W} + {K:2} = {=W+K:2} eV. λ = hc / E = 1240 / {=W+K:2} ≈ {lam:0} nm (Ultraviolett)."]),
          ],
        },
        { // k3: ters — KrF lazeri (248 nm) bilinmeyen metale; ölçülen süratten bağlanma enerjisi
          vars: { q: { values: [1, 2, 3, 4] }, lam: { values: [248] }, Wt: "pick(q, 2.3, 2.9, 4.3, 4.7)", v: "round(sqrt((1240 / lam - Wt) * 3.2 / 9.1) * 1000)", K: "round(4.55e-6 * v * v / 1.6, 2)", W: "1240 / lam - K" },
          figure: figs[3],
          text: X((w) => w("Bir malzeme laboratuvarında dalga boyu λ = {lam} nm olan bir KrF lazerinin ışığı, türü bilinmeyen bir metal levhaya (X) düşürülüyor. Levhadan sökülen en hızlı elektronların sürati v = {v} km/s ölçülüyor. Şekildeki tabloda bazı metallerin bağlanma enerjileri verilmiştir. " + M46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a materials laboratory the light of a KrF laser of wavelength λ = {lam} nm falls on a metal plate (X) of unknown type. The speed of the fastest electrons leaving the plate is measured as v = {v} km/s. The table in the figure gives the work functions of some metals. " + M46_not[1] + " Answer the questions below.",
            "In einem Materiallabor fällt das Licht eines KrF-Lasers der Wellenlänge λ = {lam} nm auf eine Metallplatte (X) unbekannter Art. Die Geschwindigkeit der schnellsten austretenden Elektronen wird zu v = {v} km/s gemessen. Die Tabelle in der Abbildung gibt die Austrittsarbeiten einiger Metalle an. " + M46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("eV", "K", 2, ["En hızlı fotoelektronların kinetik enerjisi kaç eV'tur? (İki ondalık basamağa yuvarlayınız.)", "What is the kinetic energy of the fastest photoelectrons, in eV? (Round to two decimal places.)", "Wie groß ist die kinetische Energie der schnellsten Photoelektronen in eV? (Auf zwei Nachkommastellen runden.)"],
              ["K = ½·m<sub>e</sub>·v² = ½ · 9,1·10⁻³¹ · ({v}·10³)² = {=4.55e-6*v*v:4}·10⁻¹⁹ J = {=4.55e-6*v*v:4}·10⁻¹⁹ / 1,6·10⁻¹⁹ eV ≈ {K:2} eV.",
                "K = ½·m<sub>e</sub>·v² = ½ · 9.1·10⁻³¹ · ({v}·10³)² = {=4.55e-6*v*v:4}·10⁻¹⁹ J = {=4.55e-6*v*v:4}·10⁻¹⁹ / 1.6·10⁻¹⁹ eV ≈ {K:2} eV.",
                "K = ½·m<sub>e</sub>·v² = ½ · 9,1·10⁻³¹ · ({v}·10³)² = {=4.55e-6*v*v:4}·10⁻¹⁹ J = {=4.55e-6*v*v:4}·10⁻¹⁹ / 1,6·10⁻¹⁹ eV ≈ {K:2} eV."]),
            P("eV", "W", 2, ["Metalin bağlanma enerjisi kaç eV'tur?", "What is the work function of the metal, in eV?", "Wie groß ist die Austrittsarbeit des Metalls in eV?"],
              ["Fotonun enerjisi: E = 1240 / {lam} = {=1240/lam:2} eV. W = E − K<sub>maks</sub> = {=1240/lam:2} − {K:2} = {W:2} eV. Tabloya göre levha {if:q == 1|sodyum|{if:q == 2|lityum|{if:q == 3|çinko|bakır}}} olabilir.",
                "Photon energy: E = 1240 / {lam} = {=1240/lam:2} eV. W = E − K<sub>max</sub> = {=1240/lam:2} − {K:2} = {W:2} eV. According to the table the plate may be {if:q == 1|sodium|{if:q == 2|lithium|{if:q == 3|zinc|copper}}}.",
                "Photonenenergie: E = 1240 / {lam} = {=1240/lam:2} eV. W = E − K<sub>max</sub> = {=1240/lam:2} − {K:2} = {W:2} eV. Laut Tabelle kann die Platte aus {if:q == 1|Natrium|{if:q == 2|Lithium|{if:q == 3|Zink|Kupfer}}} sein."]),
          ],
        },
        { // k4: çinko levhalı elektroskop — levha pozitif yüklendikçe elektronlar enerji kaybeder: en büyük potansiyel, V₁'de uzaktaki sürat
          vars: { lam: { values: [155, 200] }, V1: { values: [0.5, 1, 1.5] }, W: { values: [4.3] }, E: "1240 / lam", K: "E - W", K2: "K - V1", v: "sqrt(K2 * 3.2 / 9.1) * 1000" },
          where: ["K2 >= 0.3"],
          figure: figs[4],
          text: X((w) => w("Yalıtılmış bir elektroskobun topuzuna yüksüz bir çinko levha (W = {W} eV) bağlanmış ve levhaya dalga boyu λ = {lam} nm olan morötesi ışık düşürülüyor. Elektronlar söküldükçe levha pozitif yüklenir; levhadan kurtulan her elektron, levhanın V potansiyelini aşmak için e·V kadar enerji harcar. " + M46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "An uncharged zinc plate (W = {W} eV) is fixed to the knob of an insulated electroscope, and ultraviolet light of wavelength λ = {lam} nm falls on it. As electrons are removed the plate becomes positively charged; every electron that escapes uses energy e·V to overcome the plate's potential V. " + M46_not[1] + " Answer the questions below.",
            "Eine ungeladene Zinkplatte (W = {W} eV) ist am Knopf eines isolierten Elektroskops befestigt, und UV-Licht der Wellenlänge λ = {lam} nm fällt darauf. Während Elektronen ausgelöst werden, lädt sich die Platte positiv auf; jedes entweichende Elektron verbraucht die Energie e·V, um das Potential V der Platte zu überwinden. " + M46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("V", "K", 2, ["Levhanın potansiyeli en fazla kaç volta kadar yükselebilir?", "Up to what maximum potential, in volts, can the plate charge?", "Bis zu welchem höchsten Potential in Volt kann sich die Platte aufladen?"],
              ["E = 1240 / {lam} = {E:2} eV; K<sub>maks</sub> = E − W = {E:2} − {W} = {K:2} eV. Levhanın potansiyeli V iken en hızlı elektron e·V'yi aşamazsa artık kurtulamaz: e·V<sub>maks</sub> = K<sub>maks</sub> ⇒ V<sub>maks</sub> = {K:2} V.",
                "E = 1240 / {lam} = {E:2} eV; K<sub>max</sub> = E − W = {E:2} − {W} = {K:2} eV. Once even the fastest electron cannot overcome e·V, no electron escapes: e·V<sub>max</sub> = K<sub>max</sub> ⇒ V<sub>max</sub> = {K:2} V.",
                "E = 1240 / {lam} = {E:2} eV; K<sub>max</sub> = E − W = {E:2} − {W} = {K:2} eV. Kann selbst das schnellste Elektron e·V nicht mehr überwinden, entweicht keines: e·V<sub>max</sub> = K<sub>max</sub> ⇒ V<sub>max</sub> = {K:2} V."]),
            P("km/s", "v", 0, ["Levhanın potansiyeli V<sub>1</sub> = {V1} V iken sökülen en hızlı fotoelektron, levhadan çok uzaklaştığında kaç km/s süratle hareket eder?", "When the plate's potential is V<sub>1</sub> = {V1} V, with what speed, in km/s, does the fastest emitted photoelectron move once it is far from the plate?", "Mit welcher Geschwindigkeit in km/s bewegt sich das schnellste Photoelektron, das beim Plattenpotential V<sub>1</sub> = {V1} V ausgelöst wird, weit weg von der Platte?"],
              M46_vAdim("K2").map((t, i) => ["Uzakta kalan enerji: K = K<sub>maks</sub> − e·V<sub>1</sub> = {K:2} − {V1} = {K2:2} eV. ", "Energy left far away: K = K<sub>max</sub> − e·V<sub>1</sub> = {K:2} − {V1} = {K2:2} eV. ", "Verbleibende Energie in großer Entfernung: K = K<sub>max</sub> − e·V<sub>1</sub> = {K:2} − {V1} = {K2:2} eV. "][i] + t + " ≈ {v:0} km/s.")),
          ],
        },
        { // k5: durum değişimi — sezyum levha önce λ, sonra λ/2 ile aydınlatılıyor: iki sürat
          vars: { lam: { values: [310, 400, 496] }, W: { values: [2.1] }, K: "1240 / lam - W", K2: "2 * 1240 / lam - W", v: "sqrt(K * 3.2 / 9.1) * 1000", v2: "sqrt(K2 * 3.2 / 9.1) * 1000" },
          figure: figs[5],
          text: X((w) => w("Sezyum bir levha (W = {W} eV) önce dalga boyu λ = {lam} nm olan ışıkla aydınlatılıyor (1). Ardından ışık kaynağı değiştirilerek levhaya dalga boyu bunun yarısı, λ/2 = {=lam/2} nm olan ışık düşürülüyor (2). " + M46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "A caesium plate (W = {W} eV) is first illuminated with light of wavelength λ = {lam} nm (1). Then the source is changed and light of half that wavelength, λ/2 = {=lam/2} nm, falls on the plate (2). " + M46_not[1] + " Answer the questions below.",
            "Eine Cäsiumplatte (W = {W} eV) wird zuerst mit Licht der Wellenlänge λ = {lam} nm beleuchtet (1). Dann wird die Quelle gewechselt, und Licht der halben Wellenlänge λ/2 = {=lam/2} nm fällt auf die Platte (2). " + M46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("km/s", "v", 0, ["(1) durumunda en hızlı fotoelektronun sürati kaç km/s'dir?", "In case (1), what is the speed of the fastest photoelectron, in km/s?", "Wie groß ist im Fall (1) die Geschwindigkeit des schnellsten Photoelektrons in km/s?"],
              M46_vAdim("K").map((t, i) => ["E<sub>1</sub> = 1240 / {lam} = {=1240/lam:2} eV, K<sub>1</sub> = {=1240/lam:2} − {W} = {K:2} eV. ", "E<sub>1</sub> = 1240 / {lam} = {=1240/lam:2} eV, K<sub>1</sub> = {=1240/lam:2} − {W} = {K:2} eV. ", "E<sub>1</sub> = 1240 / {lam} = {=1240/lam:2} eV, K<sub>1</sub> = {=1240/lam:2} − {W} = {K:2} eV. "][i] + t + " ≈ {v:0} km/s.")),
            P("km/s", "v2", 0, ["(2) durumunda en hızlı fotoelektronun sürati kaç km/s'dir?", "In case (2), what is the speed of the fastest photoelectron, in km/s?", "Wie groß ist im Fall (2) die Geschwindigkeit des schnellsten Photoelektrons in km/s?"],
              M46_vAdim("K2").map((t, i) => ["Dalga boyu yarıya inince foton enerjisi iki katına çıkar: E<sub>2</sub> = 2 · {=1240/lam:2} = {=2480/lam:2} eV, K<sub>2</sub> = {=2480/lam:2} − {W} = {K2:2} eV (iki katından fazla). ", "Halving the wavelength doubles the photon energy: E<sub>2</sub> = 2 · {=1240/lam:2} = {=2480/lam:2} eV, K<sub>2</sub> = {=2480/lam:2} − {W} = {K2:2} eV (more than double). ", "Halbe Wellenlänge bedeutet doppelte Photonenenergie: E<sub>2</sub> = 2 · {=1240/lam:2} = {=2480/lam:2} eV, K<sub>2</sub> = {=2480/lam:2} − {W} = {K2:2} eV (mehr als das Doppelte). "][i] + t + " ≈ {v2:0} km/s.")),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-modern-fotoelektrik-sensor-acik: fotoelektrik sensörler — eşik dalga boyu, foton/elektron sayısı, akım ----------
  { // aile modern-fotoelektrik-sensor (λ₀ = hc/W; N = P/E; I = η·N·e; hc = 1240 eV·nm, e = 1,6·10⁻¹⁹ C)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const S46_not = ["(hc = 1240 eV·nm, e = 1,6·10⁻¹⁹ C, 1 eV = 1,6·10⁻¹⁹ J alınız.)", "(Take hc = 1240 eV·nm, e = 1.6·10⁻¹⁹ C and 1 eV = 1.6·10⁻¹⁹ J.)", "(hc = 1240 eV·nm, e = 1,6·10⁻¹⁹ C und 1 eV = 1,6·10⁻¹⁹ J verwenden.)"];
    const S46_isik = (f, x1, y1, x2, y2) => { // dalgalı ışık oku
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      for (let t = 6; t <= L - 12; t += 6) { const k = (t / 6) % 2 ? 3 : -3; d += ` L ${(x1 + ux * t - uy * k).toFixed(1)} ${(y1 + uy * t + ux * k).toFixed(1)}`; }
      return f.path(d, "acc") + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, "acc", 7);
    };
    const S46_sensor = (f, x, y, et) => f.rect(x - 14, y - 18, 28, 36, "obj", 5) + f.circle(x, y, 8, "ghost") + f.circle(x, y, 8, "ln") + (et ? f.text(x, y + 30, et, { size: 11, cls: "mut", halo: true }) : "");
    const S46_eta = (f, n) => f.t({ tr: "η = %" + f.n(n), en: "η = " + f.n(n) + " %", de: "η = " + f.n(n) + " %" });
    const S46_bilgi = (f, x, y0, satir) => satir.map((t, i) => f.text(x, y0 + 21 * i, t, { a: "start", size: 12, halo: true })).join("");
    const figs = {
      1: (v, f) => { // otomatik kapı: kapı kanatları arasından geçen lazer ışık bariyeri
        const s = f.svg(340, 220), yb = 96;
        s.add(f.rect(24, 30, 12, 160, "obj"), f.rect(304, 30, 12, 160, "obj"), f.ground(14, 326, 190),
          f.rect(36, yb - 10, 26, 20, "obj", 3), f.text(49, yb - 22, FC(f, "lazer", "laser", "Laser"), { size: 11, cls: "mut", halo: true }),
          f.line(62, yb, 288, yb, "acc"), f.arrow(250, yb, 288, yb, "acc", 7), S46_sensor(f, 290, yb, FC(f, "fotosel", "photocell", "Fotozelle")),
          f.text(150, yb - 14, "λ = " + f.n(v.lam) + " nm", { size: 12, halo: true }), f.dashed(170, 40, 170, 186),
          S46_bilgi(f, 52, 140, ["P = " + f.n(v.P) + " mW", "W = " + f.n(v.W) + " eV", S46_eta(f, v.eta)]));
        return s;
      },
      2: (v, f) => { // sokak lambası direği + üstte alacakaranlık sensörü
        const s = f.svg(340, 220), xd = 92;
        s.add(f.line(xd, 200, xd, 46, "ln thick"), f.path(`M ${xd} 46 Q ${xd} 26 ${xd + 30} 26 L ${xd + 64} 26`, "ln thick"), f.rect(xd + 58, 24, 34, 10, "obj", 3), f.ground(20, 320, 200),
          f.rect(xd - 22, 82, 22, 16, "obj", 3), f.circle(xd - 11, 82, 5, "ghost"), f.circle(xd - 11, 82, 5, "ln"), f.text(xd - 26, 110, FC(f, "sensör", "sensor", "Sensor"), { a: "end", size: 11, cls: "mut", halo: true }),
          f.circle(34, 34, 12, "obj"), S46_isik(f, 42, 46, xd - 14, 74), f.text(40, 140, "λ = " + f.n(v.lam) + " nm", { size: 12, halo: true }),
          S46_bilgi(f, 176, 80, ["P = " + f.n(v.Pd) + " µW", S46_eta(f, v.eta), "I_s = " + f.n(v.Is) + " µA"]));
        return s;
      },
      3: (v, f) => { // kazan dairesinde alev ve UV alev dedektörü
        const s = f.svg(340, 220);
        s.add(f.rect(20, 120, 110, 70, "obj", 4), [60, 75, 90].map((x) => f.path(`M ${x - 5} 120 Q ${x - 7} 108 ${x} 98 Q ${x + 7} 108 ${x + 5} 120 Z`, "acc")).join(""), f.ground(14, 326, 190),
          S46_isik(f, 96, 96, 198, 72), S46_sensor(f, 214, 66, FC(f, "UV dedektörü", "UV detector", "UV-Detektor")),
          f.text(120, 62, "UV, λ ≈ 200 nm", { size: 12, halo: true }),
          S46_bilgi(f, 186, 128, ["W = " + f.n(v.W) + " eV", S46_eta(f, v.eta), "I_a = " + f.n(v.Ia) + " nA"]));
        return s;
      },
      4: (v, f) => { // optik duman dedektörü (kesit): LED ve fotodiyot birbirini görmez; duman saçar
        const s = f.svg(340, 220), cx = 110, cy = 110;
        s.add(f.path(`M ${cx - 90} ${cy + 40} L ${cx - 90} ${cy - 50} L ${cx + 90} ${cy - 50} L ${cx + 90} ${cy + 40} Z`, "ln"),
          f.rect(cx - 82, cy + 14, 30, 18, "obj", 3), f.text(cx - 67, cy + 48, "LED", { size: 11, cls: "mut" }), f.line(cx - 52, cy + 14, cx - 6, cy - 14, "acc"),
          f.rect(cx + 52, cy + 14, 30, 18, "obj", 3), f.text(cx + 67, cy + 48, FC(f, "fotodiyot", "photodiode", "Fotodiode"), { size: 11, cls: "mut" }), f.line(cx + 8, cy - 14, cx + 52, cy + 14, "acc"),
          f.rect(cx - 6, cy - 6, 12, 50, "obj"));
        for (const [dx, dy] of [[-10, -22], [4, -28], [14, -18], [-2, -12], [-16, -30], [10, -34]]) s.add(f.circle(cx + dx, cy + dy, 2.5, "dot"));
        s.add(f.text(cx, cy - 64, FC(f, "duman", "smoke", "Rauch"), { size: 11, cls: "mut", halo: true }),
          S46_bilgi(f, 214, 60, ["λ = " + f.n(v.lam) + " nm", "P_L = " + f.n(v.PL) + " mW", f.t({ tr: "saçılan: %" + f.n(v.x), en: "scattered: " + f.n(v.x) + " %", de: "gestreut: " + f.n(v.x) + " %" }), S46_eta(f, v.eta), "I_a = " + f.n(v.Ia) + " µA"]));
        return s;
      },
      5: (v, f) => { // sintilatör + fotoçoğaltıcı tüp (katot, dinotlar, anot)
        const s = f.svg(340, 200), y = 96;
        s.add(f.rect(10, y - 26, 44, 52, "liq", 4), f.text(32, y + 40, FC(f, "sintilatör", "scintillator", "Szintillator"), { size: 11, cls: "mut" }),
          S46_isik(f, 40, y - 10, 74, y - 10), f.rect(70, y - 34, 250, 68, "ghost", 30), f.rect(70, y - 34, 250, 68, "ln", 30), f.line(84, y - 22, 84, y + 22, "ln thick"),
          f.text(84, y - 46, FC(f, "katot", "cathode", "Katode"), { size: 11, cls: "mut", halo: true }));
        for (let i = 0; i < 5; i++) s.add(f.line(112 + 34 * i, i % 2 ? y + 16 : y - 16, 128 + 34 * i, i % 2 ? y + 8 : y - 8, "ln thick"));
        s.add(f.line(296, y - 18, 296, y + 18, "ln thick"), f.text(296, y - 46, FC(f, "anot", "anode", "Anode"), { size: 11, cls: "mut", halo: true }),
          S46_bilgi(f, 70, 156, ["λ = " + f.n(v.lam) + " nm,  P = " + f.n(v.Pn) + " nW", S46_eta(f, v.eta) + ",  G = " + (v.gE === 5 ? "10⁵" : "10⁶")]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-modern-fotoelektrik-sensor-acik", subject: "fizik", topic: "modern", grade: 12, level: 2,
      aile: "modern-fotoelektrik-sensor", outcome: "FİZ.12.4.3",
      type: "yazili",
      parts: [
        P("nm", "l0", 0, ["Fotoselin tepki verebileceği en büyük dalga boyu (eşik dalga boyu) kaç nm'dir?", "What is the longest wavelength (threshold wavelength) to which the photocell can respond, in nm?", "Welches ist die größte Wellenlänge (Grenzwellenlänge) in nm, auf die die Fotozelle reagieren kann?"],
          ["Eşikte fotonun enerjisi bağlanma enerjisine eşittir: hc / λ<sub>0</sub> = W ⇒ λ<sub>0</sub> = 1240 / {W} ≈ {l0:0} nm. Lazerin dalga boyu ({lam} nm) bundan küçük olduğundan fotosel çalışır.",
            "At the threshold the photon energy equals the work function: hc / λ<sub>0</sub> = W ⇒ λ<sub>0</sub> = 1240 / {W} ≈ {l0:0} nm. The laser wavelength ({lam} nm) is shorter, so the photocell works.",
            "An der Grenze ist die Photonenenergie gleich der Austrittsarbeit: hc / λ<sub>0</sub> = W ⇒ λ<sub>0</sub> = 1240 / {W} ≈ {l0:0} nm. Die Laserwellenlänge ({lam} nm) ist kleiner, also funktioniert die Fotozelle."]),
        P("µA", "I", 1, ["Işın kesilmemişken fotoselden geçen akım kaç µA'dir?", "While the beam is not interrupted, what current flows through the photocell, in µA?", "Welcher Strom in µA fließt durch die Fotozelle, solange der Strahl nicht unterbrochen ist?"],
          ["Bir fotonun enerjisi: E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. Saniyede gelen foton: N = P / E = {P}·10⁻³ / ({=1240/lam*1.6:3}·10⁻¹⁹) = {=N/1e15:4}·10¹⁵. Saniyede sökülen elektron: η·N = {=eta/100} · {=N/1e15:4}·10¹⁵. I = η·N·e = {=eta/100} · {=N/1e15:4}·10¹⁵ · 1,6·10⁻¹⁹ = {I:1} µA.",
            "Energy of one photon: E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. Photons per second: N = P / E = {P}·10⁻³ / ({=1240/lam*1.6:3}·10⁻¹⁹) = {=N/1e15:4}·10¹⁵. Electrons emitted per second: η·N = {=eta/100} · {=N/1e15:4}·10¹⁵. I = η·N·e = {=eta/100} · {=N/1e15:4}·10¹⁵ · 1.6·10⁻¹⁹ = {I:1} µA.",
            "Energie eines Photons: E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. Photonen pro Sekunde: N = P / E = {P}·10⁻³ / ({=1240/lam*1.6:3}·10⁻¹⁹) = {=N/1e15:4}·10¹⁵. Ausgelöste Elektronen pro Sekunde: η·N = {=eta/100} · {=N/1e15:4}·10¹⁵. I = η·N·e = {=eta/100} · {=N/1e15:4}·10¹⁵ · 1,6·10⁻¹⁹ = {I:1} µA."]),
      ],
      scenarios: [
        { // k1: otomatik kapı ışık bariyeri — fotoselin eşik dalga boyu, ışın açıkken akım
          vars: { W: { values: [1.5, 1.6, 1.8] }, lam: { values: [620] }, P: { values: [1, 2, 5] }, eta: { values: [10, 20, 30] },
            l0: "1240 / W", N: "P * 1e-3 / (1240 / lam * 1.6e-19)", I: "eta / 100 * N * 1.6e-19 * 1e6" },
          figure: figs[1],
          text: X((w) => w("Bir mağazanın otomatik kapısında, kapı aralığının bir yanındaki kırmızı lazer (λ = {lam} nm, gücü P = {P} mW) karşı taraftaki bir fotosele ışık gönderiyor. Fotoselin katodunun bağlanma enerjisi W = {W} eV, kuantum verimi (sökülen elektron sayısının gelen foton sayısına oranı) ise η = %{eta} olarak verilmiştir. Biri geçip ışını kestiğinde akım sıfıra düşer ve kapı açılır. " + S46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a shop's automatic door, a red laser (λ = {lam} nm, power P = {P} mW) on one side of the doorway sends light to a photocell on the other side. The work function of the photocell's cathode is W = {W} eV and its quantum efficiency (number of emitted electrons per incident photon) is η = {eta} %. When someone walks through and interrupts the beam, the current drops to zero and the door opens. " + S46_not[1] + " Answer the questions below.",
            "Bei der automatischen Tür eines Geschäfts sendet ein roter Laser (λ = {lam} nm, Leistung P = {P} mW) auf der einen Seite des Durchgangs Licht zu einer Fotozelle auf der anderen Seite. Die Austrittsarbeit der Katode ist W = {W} eV, die Quantenausbeute (ausgelöste Elektronen pro einfallendem Photon) η = {eta} %. Unterbricht jemand den Strahl, sinkt der Strom auf null und die Tür öffnet sich. " + S46_not[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: sokak lambası alacakaranlık sensörü — gündüz akımı, lambaları yakan ışık gücü (ters)
          vars: { lam: { values: [496] }, eta: { values: [20, 25, 40] }, Pd: { values: [50, 80, 100] }, Is: { values: [0.2, 0.4, 0.5] },
            I: "eta / 100 * Pd * 1e-6 / (1240 / lam * 1.6e-19) * 1.6e-19 * 1e6", Ps: "Is * 1e-6 / 1.6e-19 / (eta / 100) * (1240 / lam * 1.6e-19) * 1e6" },
          where: ["Is < I"],
          figure: figs[2],
          text: X((w) => w("Bir sokak lambasının direğindeki alacakaranlık sensörü bir fotoseldir. Sensöre ortalama dalga boyu λ = {lam} nm olan gün ışığı düşüyor; fotoselin kuantum verimi η = %{eta} olarak verilmiştir. Fotosel akımı I<sub>s</sub> = {Is} µA değerinin altına düştüğünde röle lambaları yakar. Gündüz sensöre ulaşan ışık gücü P = {Pd} µW'tır. " + S46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "The dusk sensor on a street-light pole is a photocell. Daylight with an average wavelength λ = {lam} nm falls on it; the quantum efficiency of the photocell is η = {eta} %. When the photocurrent drops below I<sub>s</sub> = {Is} µA, a relay switches the lamps on. In daytime the light power reaching the sensor is P = {Pd} µW. " + S46_not[1] + " Answer the questions below.",
            "Der Dämmerungssensor an einem Straßenlaternenmast ist eine Fotozelle. Tageslicht mit der mittleren Wellenlänge λ = {lam} nm fällt darauf; die Quantenausbeute beträgt η = {eta} %. Sinkt der Fotostrom unter I<sub>s</sub> = {Is} µA, schaltet ein Relais die Lampen ein. Tagsüber erreicht den Sensor die Lichtleistung P = {Pd} µW. " + S46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("µA", "I", 2, ["Gündüz fotoselden geçen akım kaç µA'dir?", "What current flows through the photocell in daytime, in µA?", "Welcher Strom in µA fließt tagsüber durch die Fotozelle?"],
              ["E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6}·10⁻¹⁹ J. N = P / E = {Pd}·10⁻⁶ / ({=1240/lam*1.6}·10⁻¹⁹) = {=Pd/(1240/lam*1.6)*10:4}·10¹⁴ foton/s. I = η·N·e = {=eta/100} · {=Pd/(1240/lam*1.6)*10:4}·10¹⁴ · 1,6·10⁻¹⁹ = {I:2} µA.",
                "E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6}·10⁻¹⁹ J. N = P / E = {Pd}·10⁻⁶ / ({=1240/lam*1.6}·10⁻¹⁹) = {=Pd/(1240/lam*1.6)*10:4}·10¹⁴ photons/s. I = η·N·e = {=eta/100} · {=Pd/(1240/lam*1.6)*10:4}·10¹⁴ · 1.6·10⁻¹⁹ = {I:2} µA.",
                "E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6}·10⁻¹⁹ J. N = P / E = {Pd}·10⁻⁶ / ({=1240/lam*1.6}·10⁻¹⁹) = {=Pd/(1240/lam*1.6)*10:4}·10¹⁴ Photonen/s. I = η·N·e = {=eta/100} · {=Pd/(1240/lam*1.6)*10:4}·10¹⁴ · 1,6·10⁻¹⁹ = {I:2} µA."]),
            P("µW", "Ps", 2, ["Lambalar sensöre ulaşan ışık gücü kaç µW'a düştüğünde yanar?", "To what light power at the sensor, in µW, must the daylight drop for the lamps to switch on?", "Auf welche Lichtleistung in µW am Sensor muss das Tageslicht sinken, damit die Lampen angehen?"],
              ["Saniyede sökülmesi gereken elektron: n = I<sub>s</sub> / e = {Is}·10⁻⁶ / 1,6·10⁻¹⁹ = {=Is/1.6:4}·10¹³. Bunun için gereken foton: N = n / η = {=Is/1.6/(eta/100):4}·10¹³. P = N·E = {=Is/1.6/(eta/100):4}·10¹³ · {=1240/lam*1.6}·10⁻¹⁹ J/s = {Ps:2} µW.",
                "Electrons needed per second: n = I<sub>s</sub> / e = {Is}·10⁻⁶ / 1.6·10⁻¹⁹ = {=Is/1.6:4}·10¹³. Photons needed: N = n / η = {=Is/1.6/(eta/100):4}·10¹³. P = N·E = {=Is/1.6/(eta/100):4}·10¹³ · {=1240/lam*1.6}·10⁻¹⁹ J/s = {Ps:2} µW.",
                "Benötigte Elektronen pro Sekunde: n = I<sub>s</sub> / e = {Is}·10⁻⁶ / 1,6·10⁻¹⁹ = {=Is/1.6:4}·10¹³. Benötigte Photonen: N = n / η = {=Is/1.6/(eta/100):4}·10¹³. P = N·E = {=Is/1.6/(eta/100):4}·10¹³ · {=1240/lam*1.6}·10⁻¹⁹ J/s = {Ps:2} µW."]),
          ],
        },
        { // k3: UV alev dedektörü — güneş ışığına kör eşik dalga boyu; alarm için gereken foton sayısı
          vars: { W: { values: [4.6, 4.8, 5] }, eta: { values: [10, 20] }, Ia: { values: [0.16, 0.32, 0.48] }, l0: "1240 / W", N: "Ia * 1e-9 / (eta / 100 * 1.6e-19) / 1e10" },
          figure: figs[3],
          text: X((w) => w("Bir kazan dairesindeki UV alev dedektörü, katodunun bağlanma enerjisi W = {W} eV olan bir fotoseldir. Alevden gelen morötesi ışığın dalga boyu 200 nm civarındadır; yeryüzüne ulaşan güneş ışığının dalga boyu ise 290 nm'den büyüktür. Fotoselin kuantum verimi η = %{eta} olarak verilmiştir ve fotosel akımı I<sub>a</sub> = {Ia} nA'e ulaştığında dedektör &quot;alev var&quot; sinyali verir. " + S46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "The UV flame detector in a boiler room is a photocell whose cathode has a work function W = {W} eV. The ultraviolet light from the flame has a wavelength of about 200 nm, while sunlight reaching the ground has wavelengths longer than 290 nm. The quantum efficiency of the photocell is η = {eta} %, and the detector signals &quot;flame present&quot; when the photocurrent reaches I<sub>a</sub> = {Ia} nA. " + S46_not[1] + " Answer the questions below.",
            "Der UV-Flammenmelder in einem Heizraum ist eine Fotozelle mit der Austrittsarbeit W = {W} eV der Katode. Das UV-Licht der Flamme hat eine Wellenlänge von etwa 200 nm, das am Boden ankommende Sonnenlicht dagegen Wellenlängen über 290 nm. Die Quantenausbeute beträgt η = {eta} %, und der Melder meldet „Flamme vorhanden“, sobald der Fotostrom I<sub>a</sub> = {Ia} nA erreicht. " + S46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("nm", "l0", 0, ["Fotoselin eşik dalga boyu kaç nm'dir?", "What is the threshold wavelength of the photocell, in nm?", "Wie groß ist die Grenzwellenlänge der Fotozelle in nm?"],
              ["λ<sub>0</sub> = hc / W = 1240 / {W} ≈ {l0:0} nm. Alevin UV ışığı (≈ 200 nm) bundan kısa olduğu için elektron söker; güneş ışığı (> 290 nm) eşikten uzun olduğu için sökemez, dedektör güneşte yanlış alarm vermez.",
                "λ<sub>0</sub> = hc / W = 1240 / {W} ≈ {l0:0} nm. The flame's UV light (≈ 200 nm) is shorter, so it emits electrons; sunlight (> 290 nm) is longer than the threshold and cannot, so the detector gives no false alarm in sunshine.",
                "λ<sub>0</sub> = hc / W = 1240 / {W} ≈ {l0:0} nm. Das UV-Licht der Flamme (≈ 200 nm) ist kürzer und löst Elektronen aus; Sonnenlicht (> 290 nm) liegt über der Grenze und kann es nicht, daher gibt der Melder in der Sonne keinen Fehlalarm."]),
            P(L3("× 10¹⁰ foton/s", "× 10¹⁰ photons/s", "× 10¹⁰ Photonen/s"), "N", 2, ["Dedektörün sinyal vermesi için katoda saniyede en az kaç UV fotonu düşmelidir? (Cevabı 10¹⁰ cinsinden yazınız.)", "At least how many UV photons per second must strike the cathode for the detector to give the signal? (Give the answer in units of 10¹⁰.)", "Wie viele UV-Photonen pro Sekunde müssen mindestens auf die Katode treffen, damit der Melder anspricht? (Antwort in Einheiten von 10¹⁰.)"],
              ["Saniyede sökülmesi gereken elektron: n = I<sub>a</sub> / e = {Ia}·10⁻⁹ / 1,6·10⁻¹⁹ = {=Ia/1.6:4}·10¹⁰. Her foton η = {=eta/100} olasılıkla elektron söktüğünden: N = n / η = {=Ia/1.6:4}·10¹⁰ / {=eta/100} = {N:2}·10¹⁰ foton/s.",
                "Electrons needed per second: n = I<sub>a</sub> / e = {Ia}·10⁻⁹ / 1.6·10⁻¹⁹ = {=Ia/1.6:4}·10¹⁰. Each photon emits an electron with probability η = {=eta/100}: N = n / η = {=Ia/1.6:4}·10¹⁰ / {=eta/100} = {N:2}·10¹⁰ photons/s.",
                "Benötigte Elektronen pro Sekunde: n = I<sub>a</sub> / e = {Ia}·10⁻⁹ / 1,6·10⁻¹⁹ = {=Ia/1.6:4}·10¹⁰. Jedes Photon löst mit der Wahrscheinlichkeit η = {=eta/100} ein Elektron aus: N = n / η = {=Ia/1.6:4}·10¹⁰ / {=eta/100} = {N:2}·10¹⁰ Photonen/s."]),
          ],
        },
        { // k4: optik duman dedektörü — saçılan ışıkla fotodiyot akımı; alarm için gereken en küçük saçılma yüzdesi (ters)
          vars: { lam: { values: [775] }, PL: { values: [5, 10, 20] }, x: { values: [0.1, 0.2, 0.5] }, eta: { values: [50, 80] }, Ia: { values: [1, 2] },
            I: "eta / 100 * (PL * 1e-3 * x / 100) / (1240 / lam * 1.6e-19) * 1.6e-19 * 1e6", xm: "Ia * 1e-6 / 1.6e-19 / (eta / 100) * (1240 / lam * 1.6e-19) / (PL * 1e-3) * 100" },
          figure: figs[4],
          text: X((w) => w("Optik bir duman dedektöründe kızılötesi LED (λ = {lam} nm, gücü P<sub>L</sub> = {PL} mW) ile bir fotodiyot birbirini doğrudan görmeyecek biçimde yerleştirilmiştir. Hazneye duman girdiğinde LED ışığının bir kısmı duman taneciklerinden saçılarak fotodiyoda ulaşır. Fotodiyodun kuantum verimi η = %{eta} olarak verilmiştir; akım I<sub>a</sub> = {Ia} µA'e ulaştığında alarm çalar. Bir yangında LED ışığının yüzde {x} kadarı fotodiyoda saçılıyor. " + S46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "In an optical smoke detector an infrared LED (λ = {lam} nm, power P<sub>L</sub> = {PL} mW) and a photodiode are placed so that they cannot see each other directly. When smoke enters the chamber, part of the LED light is scattered by the smoke particles onto the photodiode. The quantum efficiency of the photodiode is η = {eta} %; the alarm sounds when the current reaches I<sub>a</sub> = {Ia} µA. In a fire, {x} % of the LED light is scattered onto the photodiode. " + S46_not[1] + " Answer the questions below.",
            "In einem optischen Rauchmelder sind eine Infrarot-LED (λ = {lam} nm, Leistung P<sub>L</sub> = {PL} mW) und eine Fotodiode so angeordnet, dass sie sich nicht direkt sehen. Dringt Rauch in die Kammer, wird ein Teil des LED-Lichts an den Rauchteilchen auf die Fotodiode gestreut. Die Quantenausbeute der Fotodiode ist η = {eta} %; der Alarm ertönt, wenn der Strom I<sub>a</sub> = {Ia} µA erreicht. Bei einem Brand werden {x} % des LED-Lichts auf die Fotodiode gestreut. " + S46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("µA", "I", 2, ["Yangın sırasında fotodiyottan geçen akım kaç µA'dir?", "During the fire, what current flows through the photodiode, in µA?", "Welcher Strom in µA fließt während des Brandes durch die Fotodiode?"],
              ["Fotodiyoda ulaşan güç: P = P<sub>L</sub> · {x} / 100 = {=PL*x*10:2} µW. E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. N = P / E = {=PL*x/(1240/lam*1.6)*100:4}·10¹³ foton/s. I = η·N·e = {=eta/100} · {=PL*x/(1240/lam*1.6)*100:4}·10¹³ · 1,6·10⁻¹⁹ = {I:2} µA.",
                "Power reaching the photodiode: P = P<sub>L</sub> · {x} / 100 = {=PL*x*10:2} µW. E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. N = P / E = {=PL*x/(1240/lam*1.6)*100:4}·10¹³ photons/s. I = η·N·e = {=eta/100} · {=PL*x/(1240/lam*1.6)*100:4}·10¹³ · 1.6·10⁻¹⁹ = {I:2} µA.",
                "Leistung an der Fotodiode: P = P<sub>L</sub> · {x} / 100 = {=PL*x*10:2} µW. E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. N = P / E = {=PL*x/(1240/lam*1.6)*100:4}·10¹³ Photonen/s. I = η·N·e = {=eta/100} · {=PL*x/(1240/lam*1.6)*100:4}·10¹³ · 1,6·10⁻¹⁹ = {I:2} µA."]),
            P("%", "xm", 3, ["Alarmın çalması için LED ışığının en az yüzde kaçı fotodiyoda saçılmalıdır?", "At least what percentage of the LED light must be scattered onto the photodiode for the alarm to sound?", "Wie viel Prozent des LED-Lichts müssen mindestens auf die Fotodiode gestreut werden, damit der Alarm ertönt?"],
              ["Gereken elektron sayısı: n = I<sub>a</sub> / e = {Ia}·10⁻⁶ / 1,6·10⁻¹⁹ = {=Ia/1.6:4}·10¹³ s⁻¹; foton: N = n / η = {=Ia/1.6/(eta/100):4}·10¹³ s⁻¹. Gereken güç: P = N·E = {=Ia/(eta/100)*(1240/lam):4} µW. Oran: P / P<sub>L</sub> = {=Ia/(eta/100)*(1240/lam):4}·10⁻⁶ / {PL}·10⁻³ ⇒ %{xm:3}.",
                "Electrons needed: n = I<sub>a</sub> / e = {Ia}·10⁻⁶ / 1.6·10⁻¹⁹ = {=Ia/1.6:4}·10¹³ s⁻¹; photons: N = n / η = {=Ia/1.6/(eta/100):4}·10¹³ s⁻¹. Power needed: P = N·E = {=Ia/(eta/100)*(1240/lam):4} µW. Ratio: P / P<sub>L</sub> = {=Ia/(eta/100)*(1240/lam):4}·10⁻⁶ / {PL}·10⁻³ ⇒ {xm:3} %.",
                "Benötigte Elektronen: n = I<sub>a</sub> / e = {Ia}·10⁻⁶ / 1,6·10⁻¹⁹ = {=Ia/1.6:4}·10¹³ s⁻¹; Photonen: N = n / η = {=Ia/1.6/(eta/100):4}·10¹³ s⁻¹. Benötigte Leistung: P = N·E = {=Ia/(eta/100)*(1240/lam):4} µW. Anteil: P / P<sub>L</sub> = {=Ia/(eta/100)*(1240/lam):4}·10⁻⁶ / {PL}·10⁻³ ⇒ {xm:3} %."]),
          ],
        },
        { // k5: fotoçoğaltıcı tüp — katotta saniyede sökülen fotoelektron, dinot kazancıyla anot akımı
          vars: { lam: { values: [400] }, Pn: { values: [0.5, 1, 2] }, eta: { values: [20, 25, 30] }, gE: { values: [5, 6] },
            Ne: "eta / 100 * Pn * 1e-9 / (1240 / lam * 1.6e-19) / 1e8", Ia: "Ne * 1e8 * pow(10, gE) * 1.6e-19 * 1e6" },
          figure: figs[5],
          text: X((w) => w("Bir tıbbi görüntüleme cihazında sintilatör kristalinden çıkan mavi ışık (λ = {lam} nm) bir fotoçoğaltıcı tüpün katoduna düşüyor; katoda ulaşan ışık gücü P = {Pn} nW'tır. Katodun kuantum verimi η = %{eta} olarak verilmiştir. Katottan sökülen her elektron, dinot zinciri sayesinde anoda G = {if:gE == 5|10⁵|10⁶} elektron olarak ulaşır. " + S46_not[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a medical imaging device, blue light (λ = {lam} nm) from a scintillator crystal falls on the cathode of a photomultiplier tube; the light power reaching the cathode is P = {Pn} nW. The quantum efficiency of the cathode is η = {eta} %. Thanks to the chain of dynodes, every electron emitted from the cathode arrives at the anode as G = {if:gE == 5|10⁵|10⁶} electrons. " + S46_not[1] + " Answer the questions below.",
            "In einem medizinischen Bildgebungsgerät fällt blaues Licht (λ = {lam} nm) aus einem Szintillatorkristall auf die Katode eines Fotomultipliers; die an der Katode ankommende Lichtleistung ist P = {Pn} nW. Die Quantenausbeute der Katode beträgt η = {eta} %. Dank der Dynodenkette kommt jedes aus der Katode ausgelöste Elektron als G = {if:gE == 5|10⁵|10⁶} Elektronen an der Anode an. " + S46_not[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P(L3("× 10⁸ elektron/s", "× 10⁸ electrons/s", "× 10⁸ Elektronen/s"), "Ne", 2, ["Katottan saniyede kaç fotoelektron sökülür? (Cevabı 10⁸ cinsinden yazınız.)", "How many photoelectrons are emitted from the cathode per second? (Give the answer in units of 10⁸.)", "Wie viele Photoelektronen werden pro Sekunde aus der Katode ausgelöst? (Antwort in Einheiten von 10⁸.)"],
              ["E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. Saniyede gelen foton: N = P / E = {Pn}·10⁻⁹ / ({=1240/lam*1.6:3}·10⁻¹⁹) = {=Pn/(1240/lam*1.6)*10:4}·10⁹. Fotoelektron: η·N = {=eta/100} · {=Pn/(1240/lam*1.6)*10:4}·10⁹ = {Ne:2}·10⁸ s⁻¹.",
                "E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. Photons per second: N = P / E = {Pn}·10⁻⁹ / ({=1240/lam*1.6:3}·10⁻¹⁹) = {=Pn/(1240/lam*1.6)*10:4}·10⁹. Photoelectrons: η·N = {=eta/100} · {=Pn/(1240/lam*1.6)*10:4}·10⁹ = {Ne:2}·10⁸ s⁻¹.",
                "E = 1240 / {lam} = {=1240/lam} eV = {=1240/lam*1.6:3}·10⁻¹⁹ J. Photonen pro Sekunde: N = P / E = {Pn}·10⁻⁹ / ({=1240/lam*1.6:3}·10⁻¹⁹) = {=Pn/(1240/lam*1.6)*10:4}·10⁹. Photoelektronen: η·N = {=eta/100} · {=Pn/(1240/lam*1.6)*10:4}·10⁹ = {Ne:2}·10⁸ s⁻¹."]),
            P("µA", "Ia", 1, ["Anot akımı kaç µA'dir?", "What is the anode current, in µA?", "Wie groß ist der Anodenstrom in µA?"],
              ["Anoda saniyede ulaşan elektron: G · {Ne:2}·10⁸ = {=Ne*pow(10,gE-8):4}·10¹⁶. I = (elektron/s) · e = {=Ne*pow(10,gE-8):4}·10¹⁶ · 1,6·10⁻¹⁹ = {=Ia/1e6:7} A ≈ {Ia:1} µA.",
                "Electrons reaching the anode per second: G · {Ne:2}·10⁸ = {=Ne*pow(10,gE-8):4}·10¹⁶. I = (electrons/s) · e = {=Ne*pow(10,gE-8):4}·10¹⁶ · 1.6·10⁻¹⁹ = {=Ia/1e6:7} A ≈ {Ia:1} µA.",
                "Elektronen pro Sekunde an der Anode: G · {Ne:2}·10⁸ = {=Ne*pow(10,gE-8):4}·10¹⁶. I = (Elektronen/s) · e = {=Ne*pow(10,gE-8):4}·10¹⁶ · 1,6·10⁻¹⁹ = {=Ia/1e6:7} A ≈ {Ia:1} µA."]),
          ],
        },
      ],
    });
  }
})();
