// FİZİK · Optik / Fiber optik (11. sınıf, FİZ.11.3.7) — k1011: çekirdek–kılıf sınırında sınır açısı, havadan
// ve sudan kabul açısı, fiberin ucundan giren ışının kılıfa geliş açısı, düz ışın ile zikzak ışın arasındaki
// varış süresi farkı; açık uçlu: fiber optik kablonun yapısı ve çalışma ilkesi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-op.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ST = (...a) => X((w) => a.map((t) => w(t[0], t[1], t[2])));
  const nn = (f, x) => f.n(x);

  // Fiber kesiti: kılıf (liq3) içinde çekirdek (liq); zikzak ışın. o: {ortam, n0, n1, n2, aci (giriş açısı etiketi), duz (düz ışın da çiz), not}
  const fiberFig = (f, o) => {
    const s = f.svg(340, 200), x0 = 70, x1 = 320;
    s.add(f.rect(x0, 52, x1 - x0, 96, "liq3"), f.rect(x0, 76, x1 - x0, 48, "liq"), f.line(x0, 52, x0, 148, "thin"));
    s.add(f.polyline([[x0, 100], [104, 78], [172, 122], [240, 78], [308, 122], [x1, 114]], "acc"));
    if (o.duz) s.add(f.dashed(x0, 100, x1, 100));
    s.add(f.line(26, 126, x0, 100, "acc"), f.dashed(30, 100, x0, 100), f.text(40, 116, o.aci || "θ", { cls: "mut", halo: true }));
    s.add(f.text(x0, 40, FC(f, "kılıf: n₂ = ", "cladding: n₂ = ", "Mantel: n₂ = ") + o.n2, { a: "start", halo: true }));
    s.add(f.text(x0, 164, FC(f, "çekirdek: n₁ = ", "core: n₁ = ", "Kern: n₁ = ") + o.n1, { a: "start", halo: true }));
    s.add(f.text(34, 70, o.ortam, { halo: true }));
    if (o.not) s.add(f.text(334, 186, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const HAVA = (f) => FC(f, "hava", "air", "Luft"), SU = (f) => FC(f, "su", "water", "Wasser");

  QB.add({
    id: "fiz11-optik-fiber-kabul-zor", subject: "fizik", topic: "optik", grade: 11, level: 3,
    aile: "k1011-op-fiber", outcome: "FİZ.11.3.7",
    unit: "°", decimals: 1,
    scenarios: [
      { // k1 çekirdek–kılıf sınır açısı
        vars: { n1: { values: [1.48, 1.5, 1.52] }, n2: { values: [1.4, 1.42, 1.45] } },
        answer: "asin(n2 / n1)", distractors: ["asin(n1 / n2 - 1)", "90 - asin(n2 / n1)", "asin(1 / n1)", "atan(n2 / n1)"],
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), not: "θ_s = ?" }),
        text: T("Bir veri kablosundaki optik fiberin çekirdeğinin kırılma indisi {n1}, çekirdeği saran kılıfınki {n2} değerindedir. Çekirdek içinde ilerleyen ışığın çekirdek–kılıf sınırında tam yansıma yapabilmesi için sınıra gelme açısı en az kaç derece olmalıdır?",
          "In the optical fibre of a data cable, the core has a refractive index of {n1} and the cladding around it {n2}. What is the smallest angle of incidence, in degrees, at the core–cladding boundary for light in the core to be totally reflected?",
          "In der Glasfaser eines Datenkabels hat der Kern die Brechzahl {n1}, der umgebende Mantel {n2}. Wie groß muss der Einfallswinkel an der Grenze Kern–Mantel mindestens sein (in Grad), damit das Licht im Kern totalreflektiert wird?"),
        steps: ST(["Tam yansıma çok yoğun ortamdan az yoğun ortama geçerken, sınır açısından büyük açılarda olur: sin θ_s = n₂/n₁.", "Total reflection happens going from the denser to the less dense medium, at angles larger than the critical angle: sin θ_c = n₂/n₁.", "Totalreflexion tritt beim Übergang ins optisch dünnere Medium oberhalb des Grenzwinkels auf: sin θ_g = n₂/n₁."],
          ["sin θ_s = {n2}/{n1} = {=n2/n1:4} → θ_s ≈ {=asin(n2/n1):1}°.", "sin θ_c = {n2}/{n1} = {=n2/n1:4} → θ_c ≈ {=asin(n2/n1):1}°.", "sin θ_g = {n2}/{n1} = {=n2/n1:4} → θ_g ≈ {=asin(n2/n1):1}°."]),
      },
      { // k2 havadan kabul açısı
        vars: { n1: { values: [1.48, 1.5, 1.52] }, n2: { values: [1.4, 1.42, 1.45] } },
        answer: "asin(sqrt(n1 ^ 2 - n2 ^ 2))", distractors: ["asin(n1 - n2)", "asin(sqrt(n1 ^ 2 - n2 ^ 2) / n1)", "90 - asin(n2 / n1)", "asin(n2 / n1)"],
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), aci: "θ_{max}", not: FC(f, "uçtan giriş", "entry at the end", "Eintritt am Ende") }),
        text: T("Çekirdeğinin kırılma indisi {n1}, kılıfının kırılma indisi {n2} olan bir optik fiberin düz ucuna havadan ışık gönderiliyor. Işığın çekirdekte tam yansımalarla ilerleyebilmesi için uç yüzeyin normaliyle yapabileceği en büyük geliş açısı kaç derecedir? (n_hava = 1)",
          "Light is sent from air into the flat end of an optical fibre whose core has a refractive index of {n1} and whose cladding has {n2}. What is the largest angle of incidence with the normal of the end face, in degrees, for which the light still travels along the core by total reflection? (n_air = 1)",
          "Licht fällt aus Luft auf das ebene Ende einer Glasfaser mit Kernbrechzahl {n1} und Mantelbrechzahl {n2}. Wie groß ist der größte Einfallswinkel zum Lot der Endfläche (in Grad), bei dem das Licht noch durch Totalreflexion im Kern geführt wird? (n_Luft = 1)"),
        steps: ST(["Uçta kırılma: sin θ = n₁·sin r. Kılıf sınırında geliş açısı 90° − r ve en az sınır açısı olmalı: cos r ≥ n₂/n₁.", "Refraction at the end: sin θ = n₁·sin r. At the cladding the angle of incidence is 90° − r and must be at least the critical angle: cos r ≥ n₂/n₁.", "Brechung am Ende: sin θ = n₁·sin r. Am Mantel ist der Einfallswinkel 90° − r und muss mindestens der Grenzwinkel sein: cos r ≥ n₂/n₁."],
          ["sin θ_max = n₁·sin r = √(n₁² − n₂²) = √({=n1^2-n2^2:4}) = {=sqrt(n1^2-n2^2):4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)):1}°.", "sin θ_max = n₁·sin r = √(n₁² − n₂²) = √({=n1^2-n2^2:4}) = {=sqrt(n1^2-n2^2):4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)):1}°.", "sin θ_max = n₁·sin r = √(n₁² − n₂²) = √({=n1^2-n2^2:4}) = {=sqrt(n1^2-n2^2):4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)):1}°."]),
      },
      { // k3 ucu suya daldırılmış fiber (endoskop)
        vars: { n1: { values: [1.5, 1.52, 1.55] }, n2: { values: [1.4, 1.42] } },
        answer: "asin(sqrt(n1 ^ 2 - n2 ^ 2) / 1.33)", distractors: ["asin(sqrt(n1 ^ 2 - n2 ^ 2))", "asin(1.33 * sqrt(n1 ^ 2 - n2 ^ 2))", "asin(sqrt(n1 ^ 2 - n2 ^ 2) / n1)", "asin(n2 / n1)"],
        figure: (v, f) => fiberFig(f, { ortam: SU(f) + ", n₀ = 1,33", n1: nn(f, v.n1), n2: nn(f, v.n2), aci: "θ_{max}", not: FC(f, "uç su içinde", "end in water", "Ende in Wasser") }),
        text: T("Su altı kamerasına görüntü taşıyan bir fiberin ucu suyun içindedir (n_su = 1,33). Fiberin çekirdeğinin kırılma indisi {n1}, kılıfınki {n2} olduğuna göre, sudan gelen ışığın fiberde tam yansımayla ilerleyebilmesi için uç yüzeyin normaliyle yapabileceği en büyük açı kaç derecedir?",
          "The end of a fibre that carries images to an underwater camera is in water (n_water = 1.33). The core has a refractive index of {n1} and the cladding {n2}. What is the largest angle with the normal of the end face, in degrees, at which light from the water still travels along the fibre by total reflection?",
          "Das Ende einer Faser, die Bilder zu einer Unterwasserkamera leitet, liegt im Wasser (n_Wasser = 1,33). Der Kern hat die Brechzahl {n1}, der Mantel {n2}. Wie groß ist der größte Winkel zum Lot der Endfläche (in Grad), bei dem Licht aus dem Wasser noch durch Totalreflexion in der Faser geführt wird?"),
        steps: ST(["Uçta: n₀·sin θ = n₁·sin r; tam yansıma koşulu n₁·sin r ≤ √(n₁² − n₂²) = {=sqrt(n1^2-n2^2):4}.", "At the end: n₀·sin θ = n₁·sin r; total reflection needs n₁·sin r ≤ √(n₁² − n₂²) = {=sqrt(n1^2-n2^2):4}.", "Am Ende: n₀·sin θ = n₁·sin r; Totalreflexion verlangt n₁·sin r ≤ √(n₁² − n₂²) = {=sqrt(n1^2-n2^2):4}."],
          ["sin θ_max = {=sqrt(n1^2-n2^2):4}/1,33 = {=sqrt(n1^2-n2^2)/1.33:4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)/1.33):1}°; havadakinden küçüktür.", "sin θ_max = {=sqrt(n1^2-n2^2):4}/1.33 = {=sqrt(n1^2-n2^2)/1.33:4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)/1.33):1}°; smaller than in air.", "sin θ_max = {=sqrt(n1^2-n2^2):4}/1,33 = {=sqrt(n1^2-n2^2)/1.33:4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)/1.33):1}°; kleiner als in Luft."]),
      },
      { // k4 giren ışının kılıfa geliş açısı
        vars: { n1: { values: [1.46, 1.5, 1.6] }, t0: { values: [20, 30, 40] } },
        answer: "90 - asin(sin(t0) / n1)", distractors: ["asin(sin(t0) / n1)", "90 - t0", "90 - asin(n1 * sin(t0) / 2)", "t0"],
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: "?", aci: v.t0 + "°", not: FC(f, "kılıfa geliş açısı = ?", "angle at cladding = ?", "Winkel am Mantel = ?") }),
        text: T("Kırılma indisi {n1} olan bir fiber çekirdeğinin düz ucuna havadan, uç yüzeyin normaliyle {t0}° açı yapan bir ışın geliyor. Kırılan ışın çekirdek–kılıf sınırına kaç derecelik geliş açısıyla ulaşır?",
          "A ray from air strikes the flat end of a fibre core with refractive index {n1}, making {t0}° with the normal of the end face. At what angle of incidence, in degrees, does the refracted ray reach the core–cladding boundary?",
          "Ein Strahl aus Luft trifft unter {t0}° zum Lot auf das ebene Ende eines Faserkerns mit Brechzahl {n1}. Unter welchem Einfallswinkel (in Grad) erreicht der gebrochene Strahl die Grenze Kern–Mantel?"),
        steps: ST(["Snell: sin {t0}° = {n1}·sin r → sin r = {=sin(t0)/n1:4} → r ≈ {=asin(sin(t0)/n1):1}°.", "Snell: sin {t0}° = {n1}·sin r → sin r = {=sin(t0)/n1:4} → r ≈ {=asin(sin(t0)/n1):1}°.", "Snellius: sin {t0}° = {n1}·sin r → sin r = {=sin(t0)/n1:4} → r ≈ {=asin(sin(t0)/n1):1}°."],
          ["Uç yüzey ile kılıf sınırı birbirine diktir; normaller de dik olduğundan kılıfa geliş açısı 90° − r ≈ {=90-asin(sin(t0)/n1):1}°.", "The end face and the cladding boundary are perpendicular, so are their normals; the angle of incidence at the cladding is 90° − r ≈ {=90-asin(sin(t0)/n1):1}°.", "Endfläche und Mantelgrenze stehen senkrecht aufeinander, ebenso ihre Lote; der Einfallswinkel am Mantel ist 90° − r ≈ {=90-asin(sin(t0)/n1):1}°."]),
      },
      { // k5 düz ve zikzak ışın arasındaki süre farkı
        vars: { n1: { values: [1.48, 1.5] }, n2: { values: [1.4, 1.45] }, L: { values: [1, 2, 5] } },
        answer: "L * n1 * (n1 / n2 - 1) * 10000 / 3", unit: "ns", decimals: 0,
        distractors: ["L * n1 * 10000 / 3", "L * (n1 - n2) * 10000 / 3", "L * n1 * (n1 / n2 - 1) * 10 / 3", "L * n2 * (n1 / n2 - 1) * 10000 / 3"],
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), duz: true, not: "L = " + v.L + " km · Δt = ?" }),
        text: T("{L} km uzunluğundaki düz bir fiberin çekirdeğinin kırılma indisi {n1}, kılıfınki {n2} değerindedir. Aynı anda giren iki ışından biri eksen boyunca düz, öteki kılıfa hep sınır açısıyla gelerek zikzak çizip ilerliyor. Işınların öbür uca varış süreleri arasındaki fark kaç nanosaniyedir? (c = 3·10⁸ m/s)",
          "A straight fibre {L} km long has a core with refractive index {n1} and cladding with {n2}. Two rays enter at the same moment: one travels straight along the axis, the other zigzags, always meeting the cladding at the critical angle. What is the difference between their arrival times at the far end, in nanoseconds? (c = 3·10⁸ m/s)",
          "Eine gerade Faser von {L} km Länge hat einen Kern mit Brechzahl {n1} und einen Mantel mit {n2}. Zwei gleichzeitig eintretende Strahlen: einer läuft gerade entlang der Achse, der andere im Zickzack und trifft den Mantel stets unter dem Grenzwinkel. Wie groß ist der Unterschied ihrer Ankunftszeiten am anderen Ende in Nanosekunden? (c = 3·10⁸ m/s)"),
        steps: ST(["Çekirdekte hız υ = c/n₁; düz ışının süresi t₀ = L·n₁/c = {=L*n1*10000/3:0} ns.", "Speed in the core υ = c/n₁; the straight ray takes t₀ = L·n₁/c = {=L*n1*10000/3:0} ns.", "Geschwindigkeit im Kern υ = c/n₁; der gerade Strahl braucht t₀ = L·n₁/c = {=L*n1*10000/3:0} ns."],
          ["Zikzak ışın eksen boyunca L ilerlerken L/sin θ_s = L·n₁/n₂ yol alır: t = t₀·n₁/n₂. Δt = t₀·(n₁/n₂ − 1) = {=L*n1*(n1/n2-1)*10000/3:0} ns.", "While moving L along the axis, the zigzag ray travels L/sin θ_c = L·n₁/n₂: t = t₀·n₁/n₂. Δt = t₀·(n₁/n₂ − 1) = {=L*n1*(n1/n2-1)*10000/3:0} ns.", "Während der Zickzackstrahl L entlang der Achse vorankommt, legt er L/sin θ_g = L·n₁/n₂ zurück: t = t₀·n₁/n₂. Δt = t₀·(n₁/n₂ − 1) = {=L*n1*(n1/n2-1)*10000/3:0} ns."]),
      },
    ],
  });

  // ---------- Açık uçlu: fiber optik kablonun yapısı ve çalışması ----------
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
  QB.add({
    id: "yazili-optik-k1011-fiber-kablo", subject: "fizik", topic: "optik", grade: 11, level: 3,
    aile: "k1011-op-fiber", type: "yazili", skills: ["hesap", "gerekce", "aciklama"], outcome: "FİZ.11.3.7",
    parts: [
      { kind: "number", points: 1, unit: "°", answer: "asin(n2 / n1)", decimals: 1,
        text: L3("Çekirdek–kılıf sınırındaki sınır açısı kaç derecedir?", "What is the critical angle at the core–cladding boundary, in degrees?", "Wie groß ist der Grenzwinkel an der Grenze Kern–Mantel in Grad?"),
        solution: L3("sin θ_s = n₂/n₁ = {n2}/{n1} = {=n2/n1:4} → θ_s ≈ {=asin(n2/n1):1}°.", "sin θ_c = n₂/n₁ = {n2}/{n1} = {=n2/n1:4} → θ_c ≈ {=asin(n2/n1):1}°.", "sin θ_g = n₂/n₁ = {n2}/{n1} = {=n2/n1:4} → θ_g ≈ {=asin(n2/n1):1}°.") },
      { kind: "number", points: 2, unit: "°", answer: "asin(sqrt(n1 ^ 2 - n2 ^ 2))", decimals: 1,
        text: L3("Havadan fiberin ucuna gelen ışının, uç yüzeyin normaliyle yapabileceği en büyük açı (kabul açısı) kaç derecedir?", "What is the largest angle with the normal of the end face (acceptance angle) for light coming from air, in degrees?", "Wie groß ist der größte Winkel zum Lot der Endfläche (Akzeptanzwinkel) für Licht aus Luft in Grad?"),
        partial: [{ points: 1, text: L3("Kılıfa geliş açısının 90° − r olduğunu kullanır.", "Uses that the angle at the cladding is 90° − r.", "Nutzt, dass der Winkel am Mantel 90° − r ist.") }],
        solution: L3("sin θ = n₁·sin r ve cos r ≥ n₂/n₁ → sin θ_max = √(n₁² − n₂²) = {=sqrt(n1^2-n2^2):4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)):1}°.", "sin θ = n₁·sin r and cos r ≥ n₂/n₁ → sin θ_max = √(n₁² − n₂²) = {=sqrt(n1^2-n2^2):4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)):1}°.", "sin θ = n₁·sin r und cos r ≥ n₂/n₁ → sin θ_max = √(n₁² − n₂²) = {=sqrt(n1^2-n2^2):4} → θ_max ≈ {=asin(sqrt(n1^2-n2^2)):1}°.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Kılıfın kırılma indisi çekirdeğinkinden küçük olmalıdır", "The cladding's refractive index must be smaller than the core's", "Die Brechzahl des Mantels muss kleiner sein als die des Kerns"),
          L3("Kılıfın kırılma indisi çekirdeğinkinden büyük olmalıdır", "The cladding's refractive index must be larger than the core's", "Die Brechzahl des Mantels muss größer sein als die des Kerns"),
          L3("İki indis eşit olmalıdır", "The two indices must be equal", "Beide Brechzahlen müssen gleich sein")),
        text: L3("Fiberde ışığın kılıfa geçmeden ilerlemesi için hangisi gereklidir?", "Which condition is needed for light to travel in the fibre without passing into the cladding?", "Welche Bedingung ist nötig, damit das Licht in der Faser bleibt und nicht in den Mantel übertritt?"),
        solution: L3("Tam yansıma yalnız ışık kırılma indisi büyük ortamdan küçük ortama giderken olur; bu yüzden n₂ < n₁ olmalıdır.", "Total reflection only happens when light goes from a higher to a lower refractive index, so n₂ < n₁ is needed.", "Totalreflexion gibt es nur beim Übergang von höherer zu kleinerer Brechzahl, also muss n₂ < n₁ sein.") },
      { kind: "text",
        text: L3("Çekirdeğin çevresindeki kılıf neden gereklidir? Fiber optik kabloların iki kullanım alanını yazıp bu alanlarda neden tercih edildiklerini açıklayınız.", "Why is the cladding around the core needed? Name two uses of fibre-optic cables and explain why they are preferred there.", "Wozu braucht man den Mantel um den Kern? Nenne zwei Einsatzgebiete von Glasfaserkabeln und erkläre, warum sie dort bevorzugt werden."),
        model: L3("Kılıf, çekirdekten daha küçük kırılma indisiyle sınırda tam yansımayı sağlar ve çekirdek yüzeyini çizik, toz ve başka fiberlerle temastan korur; kılıf olmasa yüzeye değen her şey ışığın kaçmasına yol açardı. Örnek kullanım alanları: internet ve telefon hatları (ışık sinyali çok az kayıpla uzun mesafe gider, elektriksel parazitten etkilenmez, çok veri taşır) ve tıpta endoskopi (ince, esnek kablo vücudun içine ışık götürüp görüntü taşır). Aydınlatma, sensörler ve otomobillerdeki gösterge ışıkları da örnek verilebilir.", "The cladding, with a lower refractive index than the core, makes total reflection happen at the boundary and protects the core surface from scratches, dust and contact with other fibres; without it anything touching the surface would let light escape. Example uses: internet and telephone lines (the light signal travels long distances with very little loss, is not affected by electrical interference and carries a lot of data) and endoscopy in medicine (a thin, flexible cable carries light into the body and brings the image back). Lighting, sensors and dashboard lights in cars are also acceptable.", "Der Mantel mit kleinerer Brechzahl als der Kern sorgt für Totalreflexion an der Grenze und schützt die Kernoberfläche vor Kratzern, Staub und Berührung mit anderen Fasern; ohne ihn würde jede Berührung Licht entweichen lassen. Beispiele: Internet- und Telefonleitungen (das Lichtsignal läuft mit sehr geringem Verlust über weite Strecken, ist unempfindlich gegen elektrische Störungen und trägt viele Daten) und die Endoskopie in der Medizin (ein dünnes, biegsames Kabel bringt Licht in den Körper und das Bild heraus). Beleuchtung, Sensoren und Anzeigeleuchten im Auto sind ebenfalls richtig."),
        rubric: [
          { points: 1, text: L3("Kılıfın küçük indisle tam yansımayı sağladığını yazar.", "States that the lower-index cladding makes total reflection possible.", "Nennt, dass der Mantel mit kleinerer Brechzahl die Totalreflexion ermöglicht.") },
          { points: 1, text: L3("Kılıfın çekirdeği koruduğunu belirtir.", "States that the cladding protects the core.", "Nennt, dass der Mantel den Kern schützt.") },
          { points: 2, text: L3("İki kullanım alanını gerekçesiyle verir.", "Gives two uses with reasons.", "Nennt zwei Einsatzgebiete mit Begründung.") },
        ] },
    ],
    scenarios: [
      { // k1 internet kablosu
        vars: { rot: "0", ans: "1", n1: { values: [1.48, 1.5] }, n2: { values: [1.42, 1.45] } },
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), not: FC(f, "internet kablosu", "internet cable", "Internetkabel") }),
        text: T("Bir şehirlerarası internet hattında kullanılan cam fiberin çekirdeğinin kırılma indisi {n1}, kılıfının kırılma indisi {n2} değerindedir. Işık fibere havadan giriyor. Aşağıdaki soruları cevaplayınız.",
          "The glass fibre of an intercity internet line has a core with refractive index {n1} and a cladding with {n2}. Light enters the fibre from air. Answer the questions below.",
          "Die Glasfaser einer Internet-Fernleitung hat einen Kern mit Brechzahl {n1} und einen Mantel mit {n2}. Das Licht tritt aus Luft in die Faser ein. Beantworte die folgenden Fragen."),
      },
      { // k2 endoskop
        vars: { rot: "1", ans: "3", n1: { values: [1.52, 1.55] }, n2: { values: [1.4, 1.45] } },
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), not: FC(f, "endoskop lifi", "endoscope fibre", "Endoskopfaser") }),
        text: T("Bir endoskopun ışık taşıyan liflerinden birinin çekirdeğinin kırılma indisi {n1}, kılıfınınki {n2} değerindedir. Lambadan gelen ışık lifin ucuna havadan ulaşıyor. Aşağıdaki soruları cevaplayınız.",
          "One of the light-carrying fibres of an endoscope has a core with refractive index {n1} and a cladding with {n2}. Light from the lamp reaches the end of the fibre through air. Answer the questions below.",
          "Eine der lichtführenden Fasern eines Endoskops hat einen Kern mit Brechzahl {n1} und einen Mantel mit {n2}. Das Licht der Lampe erreicht das Faserende durch Luft. Beantworte die folgenden Fragen."),
      },
      { // k3 plastik fiber, dekoratif lamba
        vars: { rot: "2", ans: "2", n1: { values: [1.49, 1.5] }, n2: { values: [1.4, 1.41] } },
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), not: FC(f, "plastik fiber", "plastic fibre", "Kunststofffaser") }),
        text: T("Fiber optik süs lambalarında kullanılan plastik bir lifin çekirdeğinin kırılma indisi {n1}, ince kılıfınınki {n2} değerindedir. Lambanın tabanındaki LED'in ışığı lifin ucuna havadan geliyor. Aşağıdaki soruları cevaplayınız.",
          "A plastic strand used in fibre-optic decorative lamps has a core with refractive index {n1} and a thin cladding with {n2}. Light from the LED in the base of the lamp reaches the end of the strand through air. Answer the questions below.",
          "Eine Kunststofffaser in einer Glasfaser-Dekoleuchte hat einen Kern mit Brechzahl {n1} und einen dünnen Mantel mit {n2}. Das Licht der LED im Fuß der Leuchte erreicht das Faserende durch Luft. Beantworte die folgenden Fragen."),
      },
      { // k4 sensör lifi
        vars: { rot: "0", ans: "1", n1: { values: [1.46, 1.47] }, n2: { values: [1.4, 1.42] } },
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), not: FC(f, "sıcaklık sensörü", "temperature sensor", "Temperatursensor") }),
        text: T("Bir fabrikadaki fiber optik sıcaklık sensörünün lifinde çekirdeğin kırılma indisi {n1}, kılıfınki {n2} değerindedir. Ölçüm ışığı lifin ucuna havadan gönderiliyor. Aşağıdaki soruları cevaplayınız.",
          "In the fibre of a fibre-optic temperature sensor in a factory, the core has a refractive index of {n1} and the cladding {n2}. The measuring light is sent into the end of the fibre from air. Answer the questions below.",
          "In der Faser eines faseroptischen Temperatursensors in einer Fabrik hat der Kern die Brechzahl {n1}, der Mantel {n2}. Das Messlicht wird aus Luft in das Faserende geschickt. Beantworte die folgenden Fragen."),
      },
      { // k5 telefon santrali
        vars: { rot: "1", ans: "3", n1: { values: [1.5, 1.51] }, n2: { values: [1.46, 1.47] } },
        figure: (v, f) => fiberFig(f, { ortam: HAVA(f), n1: nn(f, v.n1), n2: nn(f, v.n2), not: FC(f, "telefon hattı", "telephone line", "Telefonleitung") }),
        text: T("Bir telefon santralini evlere bağlayan fiber kablonun çekirdeğinin kırılma indisi {n1}, kılıfınki {n2} değerindedir. Lazer ışığı fibere havadan giriyor. Aşağıdaki soruları cevaplayınız.",
          "The fibre cable linking a telephone exchange to homes has a core with refractive index {n1} and a cladding with {n2}. Laser light enters the fibre from air. Answer the questions below.",
          "Das Glasfaserkabel, das eine Telefonzentrale mit den Haushalten verbindet, hat einen Kern mit Brechzahl {n1} und einen Mantel mit {n2}. Laserlicht tritt aus Luft in die Faser ein. Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
