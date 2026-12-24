// FİZİK · AYT modern fizik (4. tur kalıplar).
//   Compton saçılmasında saçılan fotonun dalga boyu; siyah cisim ışıması grafiğinden yıldızların sıcaklık
//   sıralaması (grafikli; Maarif 2026, 12. sınıf FİZ.12.4.1); uzay aracının boyunun kısalması; göreli
//   enerji ve momentum yargıları; parçacıkların de Broglie dalga boyu sıralaması; çekirdek tepkimesinde
//   kütle eksikliğinden açığa çıkan enerji (FİZ.12.4.8); X-ışını tüpünde en kısa dalga boyu.
//   Compton, görelilik, de Broglie ve X-ışını tüpü Maarif programında yok: yalnız AYT (_mufredat.js → 0).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (enerji–momentum korunumu, SI sabitleriyle Wien yasası ve de Broglie bağıntısı, göreli dönüşümler).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Compton saçılması: saçılan fotonun dalga boyu ----------
  // λ' = λ + λ_C·(1 − cosθ), λ_C = h/(m_e·c) ≈ 2,4 pm
  QB.add({
    id: "fiz12-compton-sacilan-dalgaboyu",
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    subject: "fizik", topic: "modern", grade: 12, level: 2,
    vars: {
      lam: { values: [10, 12, 15, 20, 24, 30] },
      th: { values: [37, 53, 60, 120] },
      cs: "if(th == 37, 0.8, if(th == 53, 0.6, if(th == 60, 0.5, -0.5)))",
      dl: "2.4 * (1 - cs)",
      L2: "lam + dl",
      d1: "lam - dl",                 // kayma ters yönde
      d2: "lam + 2.4 * (1 + cs)",     // cos işareti hatası
      d3: "dl",                       // yalnız kayma
      d4: "lam",                      // dalga boyu değişmez sanıldı
    },
    where: [...distinct(["L2", "d1", "d2", "d3", "d4"], 2)],
    answer: "L2", decimals: 2, unit: "pm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Dalga boyu {lam} pm olan bir X-ışını fotonu, durgun bir serbest elektronla etkileşip geliş doğrultusuyla {th}° açı yapacak biçimde saçılıyor. Buna göre saçılan fotonun dalga boyu kaç pm'dir? (Elektronun Compton dalga boyu h / (m<sub>e</sub>·c) = 2,4 pm; cos {th}° = {cs:1}.)",
      "An X-ray photon with a wavelength of {lam} pm interacts with a free electron at rest and is scattered at an angle of {th}° to its original direction. What is the wavelength of the scattered photon, in pm? (Compton wavelength of the electron h / (m<sub>e</sub>·c) = 2.4 pm; cos {th}° = {cs:1}.)",
      "Ein Röntgenphoton der Wellenlänge {lam} pm wechselwirkt mit einem ruhenden freien Elektron und wird unter einem Winkel von {th}° zu seiner ursprünglichen Richtung gestreut. Welche Wellenlänge in pm hat das gestreute Photon? (Compton-Wellenlänge des Elektrons h / (m<sub>e</sub>·c) = 2,4 pm; cos {th}° = {cs:1}.)",
    ),
    // Kurgular (aynı model: foton–elektron çarpışması; farklı bilinen/istenen): 1 ana (λ'), 2 dalga boyu kayması Δλ,
    // 3 ters soru (saçılma açısı), 4 geri saçılmada elektronun kinetik enerjisi, 5 saçılan fotonun enerjisi (keV).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: Δλ
        vars: {
          lam: { values: [10, 15, 20, 25, 30] }, th: { values: [60, 90, 120, 180] },
          cs: "if(th == 60, 0.5, if(th == 90, 0, if(th == 120, -0.5, -1)))",
          dl: "2.4 * (1 - cs)", d1: "lam + dl", d2: "dl / 2", d3: "2 * dl", d4: "2.4 * (1 + cs)", d5: "dl + 1.2",
        },
        where: [],
        answer: "dl", decimals: 2, unit: "pm",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Dalga boyu {lam} pm olan bir X-ışını fotonu, durgun bir serbest elektronla çarpışıp geliş doğrultusuyla {th}° açı yapacak biçimde saçılıyor. Saçılan fotonun dalga boyu, gelen fotonunkinden kaç pm daha büyüktür? (Elektronun Compton dalga boyu h / (m<sub>e</sub>·c) = 2,4 pm; cos {th}° = {cs:1}.)",
          "An X-ray photon with a wavelength of {lam} pm collides with a free electron at rest and is scattered at an angle of {th}° to its original direction. By how many pm is the wavelength of the scattered photon longer than that of the incident photon? (Compton wavelength of the electron h / (m<sub>e</sub>·c) = 2.4 pm; cos {th}° = {cs:1}.)",
          "Ein Röntgenphoton der Wellenlänge {lam} pm stößt mit einem ruhenden freien Elektron und wird unter einem Winkel von {th}° zu seiner ursprünglichen Richtung gestreut. Um wie viele pm ist die Wellenlänge des gestreuten Photons größer als die des einfallenden? (Compton-Wellenlänge des Elektrons h / (m<sub>e</sub>·c) = 2,4 pm; cos {th}° = {cs:1}.)"),
        steps: {
          tr: ["Compton bağıntısı: Δλ = λ' − λ = (h / m<sub>e</sub>c)·(1 − cos θ).", "Δλ = 2,4 · (1 − {cs:1}) = {dl:2} pm.", "Kayma yalnız saçılma açısına bağlıdır; gelen dalga boyu ({lam} pm) sonucu değiştirmez. (Sık hata: λ' = {=lam+dl:2} pm değerini cevap sanmak.)"],
          en: ["Compton relation: Δλ = λ' − λ = (h / m<sub>e</sub>c)·(1 − cos θ).", "Δλ = 2.4 · (1 − {cs:1}) = {dl:2} pm.", "The shift depends only on the scattering angle; the incident wavelength ({lam} pm) does not change it. (Common mistake: giving λ' = {=lam+dl:2} pm as the answer.)"],
          de: ["Compton-Beziehung: Δλ = λ' − λ = (h / m<sub>e</sub>c)·(1 − cos θ).", "Δλ = 2,4 · (1 − {cs:1}) = {dl:2} pm.", "Die Verschiebung hängt nur vom Streuwinkel ab; die einfallende Wellenlänge ({lam} pm) ändert sie nicht. (Häufiger Fehler: λ' = {=lam+dl:2} pm als Antwort angeben.)"],
        } },
      { // 3: ters soru, saçılma açısı
        vars: {
          lam: { values: [10, 12, 15, 20, 24, 30] }, j: { values: [1, 2, 3, 4] },
          th: "pick(j, 60, 90, 120, 180)", dl: "pick(j, 1.2, 2.4, 3.6, 4.8)", L2: "lam + dl",
          d1: "pick(j, 90, 60, 60, 90)", d2: "pick(j, 120, 120, 90, 120)", d3: "pick(j, 180, 180, 180, 60)", d4: "pick(j, 30, 45, 150, 150)",
        },
        where: [],
        answer: "th", decimals: 0, unit: "°",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Dalga boyu {lam} pm olan bir X-ışını fotonu durgun bir serbest elektrondan saçılıyor ve saçılan fotonun dalga boyu {L2:1} pm olarak ölçülüyor. Fotonun saçılma açısı (geliş doğrultusuyla yaptığı açı) kaç derecedir? (Elektronun Compton dalga boyu h / (m<sub>e</sub>·c) = 2,4 pm)",
          "An X-ray photon with a wavelength of {lam} pm is scattered by a free electron at rest, and the wavelength of the scattered photon is measured as {L2:1} pm. What is the scattering angle of the photon (the angle to its original direction), in degrees? (Compton wavelength of the electron h / (m<sub>e</sub>·c) = 2.4 pm)",
          "Ein Röntgenphoton der Wellenlänge {lam} pm wird an einem ruhenden freien Elektron gestreut; das gestreute Photon hat die gemessene Wellenlänge {L2:1} pm. Wie groß ist der Streuwinkel des Photons (Winkel zur ursprünglichen Richtung) in Grad? (Compton-Wellenlänge des Elektrons h / (m<sub>e</sub>·c) = 2,4 pm)"),
        steps: {
          tr: ["Dalga boyu kayması: Δλ = {L2:1} − {lam} = {dl:1} pm.", "Compton bağıntısından 1 − cos θ = Δλ / 2,4 = {=dl/2.4:2}, buradan cos θ = {=1-dl/2.4:2}.", "cos θ = {=1-dl/2.4:2} değerini sağlayan açı θ = {th}°'dir."],
          en: ["Wavelength shift: Δλ = {L2:1} − {lam} = {dl:1} pm.", "From the Compton relation 1 − cos θ = Δλ / 2.4 = {=dl/2.4:2}, so cos θ = {=1-dl/2.4:2}.", "The angle with cos θ = {=1-dl/2.4:2} is θ = {th}°."],
          de: ["Wellenlängenverschiebung: Δλ = {L2:1} − {lam} = {dl:1} pm.", "Aus der Compton-Beziehung folgt 1 − cos θ = Δλ / 2,4 = {=dl/2.4:2}, also cos θ = {=1-dl/2.4:2}.", "Der Winkel mit cos θ = {=1-dl/2.4:2} ist θ = {th}°."],
        } },
      { // 4: geri saçılma, elektronun kinetik enerjisi
        vars: {
          lam: { values: [5, 10, 12.4, 20, 31] }, E: "1240 / lam", L2: "lam + 4.8", E2: "1240 / L2", K: "E - E2",
          d1: "E", d2: "E2", d3: "E - 1240 / (lam + 2.4)", d4: "E * 4.8 / lam", d5: "E + E2",
        },
        where: [],
        answer: "K", decimals: 2, unit: "keV",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Dalga boyu {lam} pm olan bir X-ışını fotonu durgun bir serbest elektrona çarpıp tam geri yönde (180°) saçılıyor. Elektronun kazandığı kinetik enerji kaç keV'dir? (h·c = 1240 keV·pm; Compton dalga boyu h / (m<sub>e</sub>·c) = 2,4 pm; cos 180° = −1)",
          "An X-ray photon with a wavelength of {lam} pm hits a free electron at rest and is scattered straight back (180°). What kinetic energy does the electron gain, in keV? (h·c = 1240 keV·pm; Compton wavelength h / (m<sub>e</sub>·c) = 2.4 pm; cos 180° = −1)",
          "Ein Röntgenphoton der Wellenlänge {lam} pm trifft ein ruhendes freies Elektron und wird genau zurückgestreut (180°). Welche kinetische Energie in keV gewinnt das Elektron? (h·c = 1240 keV·pm; Compton-Wellenlänge h / (m<sub>e</sub>·c) = 2,4 pm; cos 180° = −1)"),
        steps: {
          tr: ["Geri saçılmada Δλ = 2,4·(1 − (−1)) = 4,8 pm; saçılan fotonun dalga boyu λ' = {lam} + 4,8 = {L2:1} pm.", "Foton enerjileri: E = 1240 / {lam} = {E:2} keV, E' = 1240 / {L2:1} = {E2:2} keV.", "Enerji korunumundan elektronun kinetik enerjisi K = E − E' = {E:2} − {E2:2} = {K:2} keV."],
          en: ["For backscattering Δλ = 2.4·(1 − (−1)) = 4.8 pm, so the scattered wavelength is λ' = {lam} + 4.8 = {L2:1} pm.", "Photon energies: E = 1240 / {lam} = {E:2} keV, E' = 1240 / {L2:1} = {E2:2} keV.", "By energy conservation the electron's kinetic energy is K = E − E' = {E:2} − {E2:2} = {K:2} keV."],
          de: ["Bei Rückstreuung ist Δλ = 2,4·(1 − (−1)) = 4,8 pm, also λ' = {lam} + 4,8 = {L2:1} pm.", "Photonenenergien: E = 1240 / {lam} = {E:2} keV, E' = 1240 / {L2:1} = {E2:2} keV.", "Nach dem Energiesatz ist die kinetische Energie des Elektrons K = E − E' = {E:2} − {E2:2} = {K:2} keV."],
        } },
      { // 5: saçılan fotonun enerjisi
        vars: {
          Ef: { values: [62, 124, 155, 248] }, th: { values: [60, 90, 120] },
          cs: "if(th == 60, 0.5, if(th == 90, 0, -0.5))", lam: "1240 / Ef", dl: "2.4 * (1 - cs)", E2: "1240 / (lam + dl)",
          d1: "1240 / (lam - dl)", d2: "Ef - dl", d3: "Ef / (1 + dl)", d4: "Ef * (1 - cs) / 2", d5: "Ef / 2",
        },
        where: [],
        answer: "E2", decimals: 1, unit: "keV",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Enerjisi {Ef} keV olan bir X-ışını fotonu, durgun bir serbest elektronla çarpışıp geliş doğrultusuyla {th}° açı yapacak biçimde saçılıyor. Saçılan fotonun enerjisi kaç keV'dir? (h·c = 1240 keV·pm; Compton dalga boyu h / (m<sub>e</sub>·c) = 2,4 pm; cos {th}° = {cs:1}.)",
          "An X-ray photon of energy {Ef} keV collides with a free electron at rest and is scattered at an angle of {th}° to its original direction. What is the energy of the scattered photon, in keV? (h·c = 1240 keV·pm; Compton wavelength h / (m<sub>e</sub>·c) = 2.4 pm; cos {th}° = {cs:1}.)",
          "Ein Röntgenphoton der Energie {Ef} keV stößt mit einem ruhenden freien Elektron und wird unter einem Winkel von {th}° zu seiner ursprünglichen Richtung gestreut. Welche Energie in keV hat das gestreute Photon? (h·c = 1240 keV·pm; Compton-Wellenlänge h / (m<sub>e</sub>·c) = 2,4 pm; cos {th}° = {cs:1}.)"),
        steps: {
          tr: ["Gelen fotonun dalga boyu: λ = 1240 / {Ef} = {lam:1} pm.", "Saçılan fotonun dalga boyu: λ' = λ + 2,4·(1 − {cs:1}) = {lam:1} + {dl:2} = {=lam+dl:2} pm.", "E' = 1240 / λ' = {E2:1} keV. (Sık hata: kaymayı enerjiden doğrudan çıkarmak.)"],
          en: ["Wavelength of the incident photon: λ = 1240 / {Ef} = {lam:1} pm.", "Scattered wavelength: λ' = λ + 2.4·(1 − {cs:1}) = {lam:1} + {dl:2} = {=lam+dl:2} pm.", "E' = 1240 / λ' = {E2:1} keV. (Common mistake: subtracting the shift directly from the energy.)"],
          de: ["Wellenlänge des einfallenden Photons: λ = 1240 / {Ef} = {lam:1} pm.", "Gestreute Wellenlänge: λ' = λ + 2,4·(1 − {cs:1}) = {lam:1} + {dl:2} = {=lam+dl:2} pm.", "E' = 1240 / λ' = {E2:1} keV. (Häufiger Fehler: die Verschiebung direkt von der Energie abziehen.)"],
        } },
    ],
  });

  // ---------- 2) Siyah cisim ışıması: yıldızların sıcaklık sıralaması (grafikli) ----------
  // Wien: λ_max·T = sabit. Eğrilerin yüksekliği yıldızın büyüklüğüne/uzaklığına bağlı (gözlenen şiddet).
  const LP = [300, 400, 500, 600, 750, 900];
  // Wien eğrileri (Planck biçimi, tepe λp'de; yükseklik h): curves [{ n, lp, h }], eksen 0..lmax nm; kurgulara özel çizim
  function wienEgri(f, curves, lmax, o = {}) {
    const s = f.svg(330, 206);
    const x0 = 40, y0 = 170, W = 260, H = 140, X = (l) => x0 + (l / lmax) * W, Y = (i) => y0 - i * H;
    const B = (x) => Math.pow(x, -5) / (Math.exp(4.965 / x) - 1), B1 = B(1);
    s.add(f.arrow(x0, y0, x0 + W + 14, y0), f.arrow(x0, y0, x0, 14));
    s.add(f.text(x0 + 4, 12, f.t({ tr: "Şiddet", en: "Intensity", de: "Intensität" }), { a: "start" }), f.dimHalo ? f.text(x0 + W + 18, y0, "λ (nm)", { a: "start", cls: "eks" }) : f.text(x0 + W + 14, y0 + 14, "λ (nm)", { a: "end" }));
    const order = curves.slice().sort((p, q) => p.lp - q.lp);
    let alt = false; // v2: bir öncekine yakın değer öbür satıra yazılır
    order.forEach((c, i) => {
      const pts = [];
      for (let l = lmax / 24; l <= lmax; l += lmax / 70) pts.push([X(l), Y((c.h * B(l / c.lp)) / B1)]);
      alt = i > 0 && X(c.lp) - X(order[i - 1].lp) < 40 && !alt;
      const close = f.dimHalo ? alt : i > 0 && X(c.lp) - X(order[i - 1].lp) < 40 && i % 2 === 1;
      s.add(f.polyline(pts, "plot"), f.dashed(X(c.lp), Y(c.h), X(c.lp), y0), f.text(X(c.lp), y0 + (close ? 24 : 12), String(c.lp), { cls: "mut", size: 11 }), f.text(X(c.lp) + 6, Y(c.h) - 8, c.n, { cls: "b", a: "start", halo: true }));
    });
    return s;
  }
  // Yalnız en şiddetli dalga boyları işaretli eksen (0..1000 nm, görünür bölge bandı)
  function wienEksen(f, lps) {
    const s = f.svg(330, 142);
    const x0 = 20, W = 280, y0 = 78, X = (l) => x0 + (l / 1000) * W;
    s.add(f.rect(X(380), y0 - 30, X(750) - X(380), 30, "thead"), f.arrow(x0, y0, x0 + W + 14, y0), f.text(x0, y0 + 14, "λ (nm)", { a: "start" }));
    const order = ["K", "L", "M"].slice().sort((a, b) => lps[a] - lps[b]);
    order.forEach((n, i) => {
      const close = i > 0 && X(lps[n]) - X(lps[order[i - 1]]) < 34 && i % 2 === 1;
      s.add(f.arrow(X(lps[n]), 30, X(lps[n]), y0), f.text(X(lps[n]), 20, n, { cls: "b" }), f.text(X(lps[n]), y0 + (close ? 30 : 14), String(lps[n]), { cls: "mut", size: 11 }));
    });
    s.add(f.text(X(565), 126, f.t({ tr: "görünür bölge", en: "visible region", de: "sichtbarer Bereich" }), { cls: "mut", size: 11 }));
    return s;
  }
  // Üç satırlı veri tablosu (K, L, M): sütunlar [[başlık, (X) => hücre], …]
  function wienTablo(f, v, cols) {
    const s = f.svg(300, 110);
    const rows = [[f.t({ tr: "Parça", en: "Piece", de: "Teil" }), ...cols.map((c) => c[0])]];
    for (const n of ["K", "L", "M"]) rows.push([n, ...cols.map((c) => c[1](n))]);
    s.add(f.table(20, 6, [64, 112, 94].slice(0, cols.length + 1), 24, rows));
    return s;
  }
  QB.add({
    id: "fiz12-siyah-cisim-wien-yildiz-siralama",
    subject: "fizik", topic: "modern", grade: 12, level: 2,
    outcome: "FİZ.12.4.1", beceri: ["KB2.4"],
    vars: {
      pK: { min: 1, max: 6 }, pL: { min: 1, max: 6 }, pM: { min: 1, max: 6 },
      lK: `pick(pK, ${LP.join(", ")})`, lL: `pick(pL, ${LP.join(", ")})`, lM: `pick(pM, ${LP.join(", ")})`,
      hK: { values: [0.45, 0.6, 0.75, 0.9] }, hL: { values: [0.45, 0.6, 0.75, 0.9] }, hM: { values: [0.45, 0.6, 0.75, 0.9] },
    },
    where: ["pK != pL", "pL != pM", "pK != pM", "hK != hL", "hL != hM", "hK != hM"],
    items: { K: "1 / lK", L: "1 / lL", M: "1 / lM" },
    // yanılgılar: tepesi yüksek olan sıcaktır; tepe dalga boyu uzun olan sıcaktır
    lures: [{ K: "hK", L: "hL", M: "hM" }, { K: "lK", L: "lL", M: "lM" }],
    symbol: "T",
    text: T(
      "Gökbilimciler K, L ve M yıldızlarından gelen ışığın şiddetinin dalga boyuna göre dağılımını ölçüyor. Yıldızların siyah cisim gibi ışıdığı kabul ediliyor; ölçülen eğriler şekildeki gibidir (eğrilerin yüksekliği yıldızların büyüklüğüne ve uzaklığına da bağlıdır). Buna göre yıldızların yüzey sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir?",
      "Astronomers measure how the intensity of the light from stars K, L and M is distributed over wavelength. The stars are assumed to radiate as black bodies; the measured curves are shown (the heights of the curves also depend on the sizes and distances of the stars). How are the surface temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> related?",
      "Astronomen messen die Verteilung der Intensität des Lichts der Sterne K, L und M über die Wellenlänge. Die Sterne strahlen wie schwarze Körper; die gemessenen Kurven sind abgebildet (die Höhe der Kurven hängt auch von Größe und Entfernung der Sterne ab). Wie verhalten sich die Oberflächentemperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub>?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 206);
      const x0 = 40, y0 = 170, W = 260, H = 140, lmax = 1400, X = (l) => x0 + (l / lmax) * W, Y = (i) => y0 - i * H;
      // Planck biçimi, tepe λp'de 1 olacak şekilde: x = λ/λp, B ∝ x⁻⁵ / (e^(4,965/x) − 1)
      const B = (x) => Math.pow(x, -5) / (Math.exp(4.965 / x) - 1), B1 = B(1);
      s.add(f.arrow(x0, y0, x0 + W + 14, y0), f.arrow(x0, y0, x0, 14));
      s.add(f.text(x0 + 4, 12, f.t({ tr: "Şiddet", en: "Intensity", de: "Intensität" }), { a: "start" }), f.text(x0 + W + 14, y0 + 14, "λ (nm)", { a: "end" }));
      const order = ["K", "L", "M"].slice().sort((p, q) => v["l" + p] - v["l" + q]);
      const curve = (n) => { const lp = v["l" + n], h = v["h" + n], pts = []; for (let l = 60; l <= lmax; l += 20) pts.push([X(l), Y((h * B(l / lp)) / B1)]); return pts; };
      const all = order.map(curve);
      const far = (cx, cy, skip) => all.every((pts, k) => k === skip || pts.every(([px, py]) => Math.hypot(px - cx, py - cy) > 9));   // etiket komşu eğrilerden uzak seçilir
      order.forEach((n, i) => {
        const lp = v["l" + n], h = v["h" + n], pts = all[i];
        const close = i > 0 && X(lp) - X(v["l" + order[i - 1]]) < 40 && i % 2 === 1;
        const C = f.dimHalo ? [[-4, -14, "end"], [6, -14, "start"], [0, -22, "middle"], [-12, -6, "end"], [12, -6, "start"]] : [[6, -8, "start"]];
        const [dx, dy, an] = C.find(([dx, dy, a]) => far(X(lp) + dx + (a === "start" ? 4 : a === "end" ? -4 : 0), Y(h) + dy - 4, i)) || C[0];
        s.add(f.polyline(pts, "plot"), f.dashed(X(lp), Y(h), X(lp), y0), f.text(X(lp), y0 + (close ? 24 : 12), String(lp), { cls: "mut", size: 11 }), f.text(X(lp) + dx, Y(h) + dy, n, { cls: "b", a: an, halo: !!f.dimHalo }));
      });
      return s;
    },
    // Kurgular: 1 ana (yıldız tayfı eğrileri); 2 fırında ısıtılan parçalar (λmax tablosu, alan yanıltıcı);
    // 3 sıcaklığı °C verilen teller (tepe dalga boyu sıralaması); 4 yalnız tepe dalga boyları işaretli tayf ekseni;
    // 5 soğuyan metal parça (ölçüm zamanı sırası).
    scenarios: [
      { // 1: ana kalıp (şekil yeni yardımcıyla; v1 eski şekli korur)
        figure: (v, f) => wienEgri(f, ["K", "L", "M"].map((n) => ({ n, lp: v["l" + n], h: v["h" + n] })), 1400),
      },
      { // 2: fırındaki seramik parçalar, tepe dalga boyu tablosu
        vars: {
          pK: { min: 1, max: 6 }, pL: { min: 1, max: 6 }, pM: { min: 1, max: 6 },
          lK: "pick(pK, 1, 1.2, 1.5, 1.9, 2.4, 2.9)", lL: "pick(pL, 1, 1.2, 1.5, 1.9, 2.4, 2.9)", lM: "pick(pM, 1, 1.2, 1.5, 1.9, 2.4, 2.9)",
          aK: { values: [20, 40, 60, 80, 100] }, aL: { values: [20, 40, 60, 80, 100] }, aM: { values: [20, 40, 60, 80, 100] },
        },
        where: ["pK != pL", "pL != pM", "pK != pM", "aK != aL", "aL != aM", "aK != aM"],
        items: { K: "1 / lK", L: "1 / lL", M: "1 / lM" },
        // yanılgılar: tepe dalga boyu uzun olan sıcaktır; yüzey alanı büyük olan sıcaktır
        lures: [{ K: "lK", L: "lL", M: "lM" }, { K: "aK", L: "aL", M: "aM" }],
        symbol: "T",
        text: T(
          "Bir seramik fırında ısıtılan K, L ve M parçalarının yaydığı ışımanın şiddetinin en büyük olduğu dalga boyları ile yüzey alanları tabloda verilmiştir. Parçalar siyah cisim gibi ışıdığına göre sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir?",
          "The wavelengths at which the radiation of pieces K, L and M heated in a ceramic kiln is most intense, and their surface areas, are given in the table. The pieces radiate like black bodies. How are their temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> related?",
          "Die Wellenlängen, bei denen die Strahlung der in einem Keramikofen erhitzten Teile K, L und M am stärksten ist, sowie ihre Oberflächen stehen in der Tabelle. Die Teile strahlen wie schwarze Körper. Wie verhalten sich ihre Temperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub>?"),
        figure: (v, f) => wienTablo(f, v, [["λ<sub>max</sub> (µm)".replace(/<\/?sub>/g, ""), (X) => f.n(v["l" + X], 1)], [f.t({ tr: "Alan (cm²)", en: "Area (cm²)", de: "Fläche (cm²)" }), (X) => String(v["a" + X])]]),
        steps: {
          tr: ["Wien yasası: λ<sub>max</sub>·T = 2898 µm·K → T = 2898 / λ<sub>max</sub>.", "Sıcaklıklar (K): K: {=2898/lK:0}, L: {=2898/lL:0}, M: {=2898/lM:0}.", "Tepe dalga boyu küçük olan parça daha sıcaktır; yüzey alanı sıcaklığı belirlemez. (Sık yanılgılar: tepe dalga boyu uzun olanı ya da alanı büyük olanı sıcak sanmak.)"],
          en: ["Wien's law: λ<sub>max</sub>·T = 2898 µm·K → T = 2898 / λ<sub>max</sub>.", "Temperatures (K): K: {=2898/lK:0}, L: {=2898/lL:0}, M: {=2898/lM:0}.", "The piece with the shorter peak wavelength is hotter; the surface area does not set the temperature. (Common misconceptions: thinking that the longer peak wavelength, or the larger area, means the hotter piece.)"],
          de: ["Wiensches Gesetz: λ<sub>max</sub>·T = 2898 µm·K → T = 2898 / λ<sub>max</sub>.", "Temperaturen (K): K: {=2898/lK:0}, L: {=2898/lL:0}, M: {=2898/lM:0}.", "Das Teil mit der kürzeren Maximumwellenlänge ist heißer; die Oberfläche bestimmt die Temperatur nicht. (Häufige Irrtümer: die längere Maximumwellenlänge oder die größere Fläche bedeute das heißere Teil.)"],
        } },
      { // 3: sıcaklığı °C verilen tungsten teller; tepe dalga boyu sıralanır
        vars: {
          pK: { min: 1, max: 6 }, pL: { min: 1, max: 6 }, pM: { min: 1, max: 6 },
          tK: "pick(pK, 1227, 1527, 1827, 2127, 2427, 2727)", tL: "pick(pL, 1227, 1527, 1827, 2127, 2427, 2727)", tM: "pick(pM, 1227, 1527, 1827, 2127, 2427, 2727)",
        },
        where: ["pK != pL", "pL != pM", "pK != pM"],
        items: { K: "1 / (tK + 273)", L: "1 / (tL + 273)", M: "1 / (tM + 273)" },
        // yanılgı: sıcak olanın tepe dalga boyu uzundur
        lures: [{ K: "tK", L: "tL", M: "tM" }],
        symbol: "λ",
        text: T(
          "Üç ayrı ampulün tungsten flamanları K, L ve M, tabloda verilen sıcaklıklarda ışıyor. Flamanlar siyah cisim gibi kabul edilirse ışımalarının şiddetinin en büyük olduğu dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir?",
          "The tungsten filaments K, L and M of three lamps glow at the temperatures given in the table. Treating the filaments as black bodies, how are the wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> at which their radiation is most intense related?",
          "Die Wolframwendeln K, L und M dreier Lampen glühen bei den in der Tabelle angegebenen Temperaturen. Wie verhalten sich die Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub> der stärksten Strahlung, wenn man die Wendeln als schwarze Körper betrachtet?"),
        figure: (v, f) => wienTablo(f, v, [[f.t({ tr: "Sıcaklık (°C)", en: "Temp. (°C)", de: "Temp. (°C)" }), (X) => String(v["t" + X])]]),
        steps: {
          tr: ["Wien yasası Kelvin cinsinden yazılır: T = θ + 273. Sıcaklıklar (K): K: {=tK+273:0}, L: {=tL+273:0}, M: {=tM+273:0}.", "λ<sub>max</sub> = 2898 / T (µm): K: {=2898/(tK+273):2}, L: {=2898/(tL+273):2}, M: {=2898/(tM+273):2}.", "Sıcaklık arttıkça tepe dalga boyu küçülür; sıralama sıcaklığın tersinedir. (Sık hata: sıcak olana büyük dalga boyu vermek.)"],
          en: ["Wien's law uses kelvin: T = θ + 273. Temperatures (K): K: {=tK+273:0}, L: {=tL+273:0}, M: {=tM+273:0}.", "λ<sub>max</sub> = 2898 / T (µm): K: {=2898/(tK+273):2}, L: {=2898/(tL+273):2}, M: {=2898/(tM+273):2}.", "The hotter the filament, the shorter the peak wavelength; the ranking is the reverse of the temperatures. (Common mistake: giving the hotter filament the longer wavelength.)"],
          de: ["Das Wiensche Gesetz verwendet Kelvin: T = θ + 273. Temperaturen (K): K: {=tK+273:0}, L: {=tL+273:0}, M: {=tM+273:0}.", "λ<sub>max</sub> = 2898 / T (µm): K: {=2898/(tK+273):2}, L: {=2898/(tL+273):2}, M: {=2898/(tM+273):2}.", "Je heißer die Wendel, desto kürzer die Maximumwellenlänge; die Reihenfolge ist umgekehrt zu den Temperaturen. (Häufiger Fehler: der heißeren Wendel die größere Wellenlänge zuordnen.)"],
        } },
      { // 4: tayf ekseninde yalnız tepe dalga boyları işaretli
        vars: {
          pK: { min: 1, max: 6 }, pL: { min: 1, max: 6 }, pM: { min: 1, max: 6 },
          lK: `pick(pK, ${LP.join(", ")})`, lL: `pick(pL, ${LP.join(", ")})`, lM: `pick(pM, ${LP.join(", ")})`,
        },
        where: ["pK != pL", "pL != pM", "pK != pM"],
        items: { K: "1 / lK", L: "1 / lL", M: "1 / lM" },
        // yanılgılar: tepe dalga boyu büyük olan sıcaktır; harf sırası (K en sıcak)
        lures: [{ K: "lK", L: "lL", M: "lM" }, { K: "3", L: "2", M: "1" }],
        symbol: "T",
        text: T(
          "Bir spektrometre, K, L ve M yıldızlarının ışığının şiddetinin en büyük olduğu dalga boylarını şekildeki gibi ölçüyor (görünür bölge işaretlenmiştir). Yıldızlar siyah cisim gibi ışıdığına göre yüzey sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir?",
          "A spectrometer measures the wavelengths at which the light of stars K, L and M is most intense, as shown (the visible region is marked). The stars radiate like black bodies. How are their surface temperatures T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> related?",
          "Ein Spektrometer misst die Wellenlängen, bei denen das Licht der Sterne K, L und M am stärksten ist (der sichtbare Bereich ist markiert). Die Sterne strahlen wie schwarze Körper. Wie verhalten sich ihre Oberflächentemperaturen T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub>?"),
        figure: (v, f) => wienEksen(f, { K: v.lK, L: v.lL, M: v.lM }),
        steps: {
          tr: ["Şekilden tepe dalga boyları: λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm.", "Wien yasası: T = 2898·10³ nm·K / λ<sub>max</sub> → T (K): K: {=2898000/lK:0}, L: {=2898000/lL:0}, M: {=2898000/lM:0}.", "Tepe dalga boyu küçük olan yıldız daha sıcaktır; görünür bölgeye düşmesi tek başına sıcaklığı belirlemez. (Sık hata: dalga boyu büyük olana büyük sıcaklık vermek.)"],
          en: ["Peak wavelengths from the figure: λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm.", "Wien's law: T = 2898·10³ nm·K / λ<sub>max</sub> → T (K): K: {=2898000/lK:0}, L: {=2898000/lL:0}, M: {=2898000/lM:0}.", "The star with the shorter peak wavelength is hotter; lying in the visible region alone does not fix the temperature. (Common mistake: giving the larger temperature to the longer wavelength.)"],
          de: ["Maximumwellenlängen aus der Abbildung: λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm.", "Wiensches Gesetz: T = 2898·10³ nm·K / λ<sub>max</sub> → T (K): K: {=2898000/lK:0}, L: {=2898000/lL:0}, M: {=2898000/lM:0}.", "Der Stern mit der kürzeren Maximumwellenlänge ist heißer; allein im sichtbaren Bereich zu liegen legt die Temperatur nicht fest. (Häufiger Fehler: der größeren Wellenlänge die größere Temperatur zuordnen.)"],
        } },
      { // 5: soğuyan demir parça, üç ölçümün zaman sırası
        vars: {
          pK: { min: 1, max: 5 }, pL: { min: 1, max: 5 }, pM: { min: 1, max: 5 },
          lK: "pick(pK, 900, 1050, 1200, 1350, 1500)", lL: "pick(pL, 900, 1050, 1200, 1350, 1500)", lM: "pick(pM, 900, 1050, 1200, 1350, 1500)",
        },
        where: ["pK != pL", "pL != pM", "pK != pM"],
        items: { K: "lK", L: "lL", M: "lM" },
        // yanılgı: tepe dalga boyu küçük olan ölçüm sonra yapılmıştır
        lures: [{ K: "1 / lK", L: "1 / lL", M: "1 / lM" }],
        symbol: "t",
        text: T(
          "Fırından çıkarılan demir bir parça havada soğurken ışıması üç ayrı anda ölçülüyor ve K, L, M eğrileri elde ediliyor (eğriler tepe değerlerine göre ölçeklenmiştir). Parça siyah cisim gibi ışıdığına göre K, L ve M ölçümlerinin yapıldığı t<sub>K</sub>, t<sub>L</sub> ve t<sub>M</sub> anları arasındaki ilişki nedir?",
          "An iron piece taken out of a furnace cools in air while its radiation is measured at three moments, giving curves K, L and M (the curves are scaled to their peak values). The piece radiates like a black body. How are the moments t<sub>K</sub>, t<sub>L</sub> and t<sub>M</sub> of the measurements K, L and M related?",
          "Ein aus dem Ofen genommenes Eisenstück kühlt an der Luft ab, während seine Strahlung zu drei Zeitpunkten gemessen wird; es ergeben sich die Kurven K, L und M (auf ihre Maxima normiert). Das Stück strahlt wie ein schwarzer Körper. Wie verhalten sich die Zeitpunkte t<sub>K</sub>, t<sub>L</sub> und t<sub>M</sub> der Messungen K, L und M?"),
        figure: (v, f) => wienEgri(f, ["K", "L", "M"].map((n) => ({ n, lp: v["l" + n], h: 0.9 })), 1800),
        steps: {
          tr: ["Parça soğudukça sıcaklığı sürekli azalır. Wien yasasına göre T = 2898·10³ / λ<sub>max</sub>: tepe dalga boyları λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm.", "Sıcaklıklar (K): K: {=2898000/lK:0}, L: {=2898000/lL:0}, M: {=2898000/lM:0}.", "Sıcaklığı en düşük (tepe dalga boyu en uzun) olan ölçüm en geç yapılmıştır. (Sık hata: tepe dalga boyu kısa olan ölçümü daha geç sanmak.)"],
          en: ["As the piece cools its temperature keeps falling. By Wien's law T = 2898·10³ / λ<sub>max</sub>: peak wavelengths λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm.", "Temperatures (K): K: {=2898000/lK:0}, L: {=2898000/lL:0}, M: {=2898000/lM:0}.", "The measurement with the lowest temperature (longest peak wavelength) was taken last. (Common mistake: thinking the measurement with the shorter peak wavelength came later.)"],
          de: ["Beim Abkühlen sinkt die Temperatur des Stücks ständig. Nach Wien gilt T = 2898·10³ / λ<sub>max</sub>: Maximumwellenlängen λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm.", "Temperaturen (K): K: {=2898000/lK:0}, L: {=2898000/lL:0}, M: {=2898000/lM:0}.", "Die Messung mit der niedrigsten Temperatur (längste Maximumwellenlänge) erfolgte zuletzt. (Häufiger Fehler: die Messung mit der kürzeren Maximumwellenlänge für die spätere halten.)"],
        } },
    ],
  });

  // ---------- 3) Uzay aracının boyunun kısalması ----------
  // L = L₀ / γ ; j = 1 L soruluyor, j = 2 L₀ soruluyor.
  QB.add({
    id: "fiz12-gorelilik-boy-kisalmasi",
    subject: "fizik", topic: "modern", grade: 12, level: 2,
    vars: {
      b: { values: [0.6, 0.8] },
      g: "1 / sqrt(1 - b * b)",
      L0: { values: [60, 120, 150, 240, 300] },
      j: { values: [1, 2] },
      L: "L0 / g",
      ans: "if(j == 1, L, L0)",
      d1: "if(j == 1, L0 * g, L / g)",           // ters dönüşüm
      d2: "if(j == 1, L0 * b, L / b)",           // γ yerine υ/c
      d3: "if(j == 1, L0 * (1 - b), L * (1 + b))", // doğrusal kısalma
      d4: "if(j == 1, L0 / (g * g), L * g * g)",   // γ²
    },
    where: [exact("L", 1), ...distinct(["ans", "d1", "d2", "d3", "d4"], 1)],
    answer: "ans", decimals: 1, unit: "m",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir uzay aracı Dünya'ya göre {b}c süratle, boyu hareket doğrultusunda olacak biçimde gidiyor. {if:j == 1|Araç içindeki astronotların ölçtüğü boyu {L0} m'dir. Dünya'daki bir gözlemci aracın boyunu kaç m ölçer?|Dünya'daki bir gözlemci aracın boyunu {L} m ölçüyor. Araç içindeki astronotlar aracın boyunu kaç m ölçer?} (c: ışık hızı)",
      "A spaceship moves at {b}c relative to the Earth, with its length along the direction of motion. {if:j == 1|The astronauts on board measure its length as {L0} m. What length does an observer on the Earth measure, in m?|An observer on the Earth measures its length as {L} m. What length do the astronauts on board measure, in m?} (c: speed of light)",
      "Ein Raumschiff fliegt mit {b}c relativ zur Erde, seine Länge liegt in Bewegungsrichtung. {if:j == 1|Die Astronauten an Bord messen seine Länge zu {L0} m. Welche Länge in m misst ein Beobachter auf der Erde?|Ein Beobachter auf der Erde misst seine Länge zu {L} m. Welche Länge in m messen die Astronauten an Bord?} (c: Lichtgeschwindigkeit)",
    ),
    // Kurgular (aynı model: L = L₀·√(1 − β²)): 1 ana (uzay aracı, düz ve ters), 2 yıldıza olan uzaklık (ışık yılı),
    // 3 ters soru (hız), 4 yüzde kısalma, 5 hareket eden kare levhanın alanı (dik boyut değişmez).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: Dünya–yıldız uzaklığı, araçtaki yolcunun ölçtüğü uzaklık
        vars: {
          b: { values: [0.6, 0.8] }, g: "1 / sqrt(1 - b * b)", D0: { values: [5, 10, 15, 20, 25] }, D: "D0 / g",
          d1: "D0 * g", d2: "D0 * b", d3: "D0 * (1 - b)", d4: "D0 / (g * g)", d5: "D0 / b",
        },
        where: [],
        answer: "D", decimals: 1, unit: { tr: "ışık yılı", en: "light-years", de: "Lichtjahre" },
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Dünya'dan ölçülen uzaklığı {D0} ışık yılı olan bir yıldıza, Dünya'ya göre {b}c süratle giden bir uzay aracı gidiyor; araç doğrudan yıldıza doğru hareket ediyor. Araçtaki yolcular Dünya ile yıldız arasındaki uzaklığı kaç ışık yılı ölçer? (c: ışık hızı)",
          "A spaceship travels at {b}c relative to the Earth straight towards a star whose distance, measured from the Earth, is {D0} light-years. What distance between the Earth and the star do the passengers on board measure, in light-years? (c: speed of light)",
          "Ein Raumschiff fliegt mit {b}c relativ zur Erde geradewegs auf einen Stern zu, dessen von der Erde aus gemessene Entfernung {D0} Lichtjahre beträgt. Welche Entfernung zwischen Erde und Stern in Lichtjahren messen die Passagiere an Bord? (c: Lichtgeschwindigkeit)"),
        steps: {
          tr: ["Erde ile yıldız arasındaki uzaklığın bulunduğu eksen hareket doğrultusudur; Dünya'ya göre durgun olan bu uzaklık özboydur: L<sub>0</sub> = {D0} ışık yılı.", "Araçtaki yolcular için bu uzaklık kısalır: L = L<sub>0</sub>·√(1 − β²) = {D0}·√(1 − {b}²) = {D0} / {=g:2}.", "L = {D:1} ışık yılı. (Sık hata: kısalan değil uzayan boyu hesaplamak, L<sub>0</sub>·γ = {=D0*g:1}.)"],
          en: ["The Earth–star axis is the direction of motion; the distance, at rest relative to the Earth, is the proper length L<sub>0</sub> = {D0} light-years.", "For the passengers it is contracted: L = L<sub>0</sub>·√(1 − β²) = {D0}·√(1 − {b}²) = {D0} / {=g:2}.", "L = {D:1} light-years. (Common mistake: computing a lengthened distance, L<sub>0</sub>·γ = {=D0*g:1}.)"],
          de: ["Die Achse Erde–Stern ist die Bewegungsrichtung; die relativ zur Erde ruhende Entfernung ist die Eigenlänge L<sub>0</sub> = {D0} Lichtjahre.", "Für die Passagiere ist sie verkürzt: L = L<sub>0</sub>·√(1 − β²) = {D0}·√(1 − {b}²) = {D0} / {=g:2}.", "L = {D:1} Lichtjahre. (Häufiger Fehler: eine verlängerte Strecke berechnen, L<sub>0</sub>·γ = {=D0*g:1}.)"],
        } },
      { // 3: ters soru, hız
        vars: {
          j: { values: [1, 2, 3] }, b: "pick(j, 0.6, 0.8, 0.96)", r: "pick(j, 0.8, 0.6, 0.28)", L0: { values: [50, 100, 150, 200, 250] }, L: "r * L0",
          d1: "1 - r", d2: "r", d3: "1 - r * r", d4: "sqrt(r)", d5: "r * r",
        },
        where: [],
        answer: "b", decimals: 2, unit: "c",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Durgun hâlde boyu {L0} m olan bir tren, Dünya'daki bir gözlemciye göre boyuna paralel doğrultuda sabit süratle geçerken gözlemci tren boyunu {L} m ölçüyor. Trenin Dünya'ya göre sürati ışık hızının kaç katıdır? (c: ışık hızı)",
          "A train whose length at rest is {L0} m passes an observer on the Earth at constant speed along its length, and the observer measures the length of the train as {L} m. How many times the speed of light is the speed of the train relative to the Earth? (c: speed of light)",
          "Ein Zug, dessen Ruhelänge {L0} m beträgt, fährt mit konstanter Geschwindigkeit längs seiner Richtung an einem Beobachter auf der Erde vorbei, der die Länge des Zuges zu {L} m misst. Das Wievielfache der Lichtgeschwindigkeit ist die Geschwindigkeit des Zuges relativ zur Erde? (c: Lichtgeschwindigkeit)"),
        steps: {
          tr: ["Kısalma bağıntısı: L = L<sub>0</sub>·√(1 − β²) olduğundan L / L<sub>0</sub> = {L} / {L0} = {r:2}.", "1 − β² = {r:2}² = {=r*r:4} ve β² = {=1-r*r:4}.", "β = υ / c = {b:2}; tren {b:2}c süratle gidiyor. (Sık hata: 1 − L / L<sub>0</sub> = {=1-r:2} değerini sürat sanmak.)"],
          en: ["Contraction relation: L = L<sub>0</sub>·√(1 − β²), so L / L<sub>0</sub> = {L} / {L0} = {r:2}.", "1 − β² = {r:2}² = {=r*r:4}, so β² = {=1-r*r:4}.", "β = υ / c = {b:2}; the train moves at {b:2}c. (Common mistake: taking 1 − L / L<sub>0</sub> = {=1-r:2} as the speed.)"],
          de: ["Verkürzungsformel: L = L<sub>0</sub>·√(1 − β²), also L / L<sub>0</sub> = {L} / {L0} = {r:2}.", "1 − β² = {r:2}² = {=r*r:4}, also β² = {=1-r*r:4}.", "β = υ / c = {b:2}; der Zug fährt mit {b:2}c. (Häufiger Fehler: 1 − L / L<sub>0</sub> = {=1-r:2} als Geschwindigkeit nehmen.)"],
        } },
      { // 4: yüzde kısalma
        vars: {
          j: { values: [1, 2, 3] }, b: "pick(j, 0.6, 0.8, 0.96)", g: "1 / sqrt(1 - b * b)", pc: "100 * (1 - 1 / g)",
          d1: "100 * b", d2: "100 * (1 - b)", d3: "100 / g", d4: "100 * b * b", d5: "100 * (g - 1)",
        },
        where: [],
        answer: "pc", decimals: 0, unit: "%",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir uzay mekiği, Dünya'daki gözlemciye göre {b}c süratle boyuna paralel doğrultuda ilerliyor. Dünya'daki gözlemci mekiğin boyunu, mekik durgunken ölçülen boyuna göre yüzde kaç kısalmış ölçer? (c: ışık hızı)",
          "A space shuttle moves along its length at {b}c relative to an observer on the Earth. By what percentage shorter does the observer on the Earth measure the shuttle's length than its length measured at rest? (c: speed of light)",
          "Eine Raumfähre bewegt sich längs ihrer Länge mit {b}c relativ zu einem Beobachter auf der Erde. Um wie viel Prozent kürzer misst der Beobachter auf der Erde die Länge der Fähre als ihre im Ruhezustand gemessene Länge? (c: Lichtgeschwindigkeit)"),
        steps: {
          tr: ["L = L<sub>0</sub>·√(1 − β²) = L<sub>0</sub>·√(1 − {b}²) = L<sub>0</sub> / {=g:2}.", "Oran: L / L<sub>0</sub> = {=1/g:2} = %{=100/g:0}.", "Kısalma = 100 − {=100/g:0} = %{pc:0}. (Sık hata: β·100 = {=100*b:0} değerini yüzde kısalma sanmak.)"],
          en: ["L = L<sub>0</sub>·√(1 − β²) = L<sub>0</sub>·√(1 − {b}²) = L<sub>0</sub> / {=g:2}.", "Ratio: L / L<sub>0</sub> = {=1/g:2} = {=100/g:0}%.", "Contraction = 100 − {=100/g:0} = {pc:0}%. (Common mistake: taking β·100 = {=100*b:0} as the percentage.)"],
          de: ["L = L<sub>0</sub>·√(1 − β²) = L<sub>0</sub>·√(1 − {b}²) = L<sub>0</sub> / {=g:2}.", "Verhältnis: L / L<sub>0</sub> = {=1/g:2} = {=100/g:0} %.", "Verkürzung = 100 − {=100/g:0} = {pc:0} %. (Häufiger Fehler: β·100 = {=100*b:0} als Prozentwert nehmen.)"],
        } },
      { // 5: kare levha, dik boyut değişmez
        vars: {
          b: { values: [0.6, 0.8] }, g: "1 / sqrt(1 - b * b)", a: { values: [5, 10, 15, 20, 25] }, A: "a * a / g",
          d1: "a * a", d2: "a * a * g", d3: "a * a * b", d4: "a * a / (g * g)", d5: "a * a * (1 - b)",
        },
        where: [],
        answer: "A", decimals: 1, unit: "m²",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Kenar uzunluğu durgun hâlde {a} m olan kare şeklindeki bir güneş paneli, bir kenarına paralel doğrultuda Dünya'ya göre {b}c süratle ilerleyen bir uzay istasyonuna monte edilmiştir. Dünya'daki bir gözlemci panelin alanını kaç m² ölçer? (c: ışık hızı)",
          "A square solar panel with a side length of {a} m at rest is mounted on a space station that moves at {b}c relative to the Earth, parallel to one of its sides. What area does an observer on the Earth measure for the panel, in m²? (c: speed of light)",
          "Ein quadratisches Solarpanel mit der Ruhe-Seitenlänge {a} m ist an einer Raumstation montiert, die sich parallel zu einer Seite mit {b}c relativ zur Erde bewegt. Welche Fläche in m² misst ein Beobachter auf der Erde für das Panel? (c: Lichtgeschwindigkeit)"),
        steps: {
          tr: ["Hareket doğrultusundaki kenar kısalır: L = {a}·√(1 − {b}²) = {a} / {=g:2} = {=a/g:1} m.", "Harekete dik kenar değişmez: {a} m.", "Alan: A = {=a/g:1} · {a} = {A:1} m². (Sık hata: iki kenarı da kısaltmak ya da alanı değişmez sanmak.)"],
          en: ["The side along the motion is contracted: L = {a}·√(1 − {b}²) = {a} / {=g:2} = {=a/g:1} m.", "The side perpendicular to the motion is unchanged: {a} m.", "Area: A = {=a/g:1} · {a} = {A:1} m². (Common mistake: contracting both sides or assuming the area is unchanged.)"],
          de: ["Die Seite in Bewegungsrichtung wird verkürzt: L = {a}·√(1 − {b}²) = {a} / {=g:2} = {=a/g:1} m.", "Die Seite senkrecht zur Bewegung bleibt unverändert: {a} m.", "Fläche: A = {=a/g:1} · {a} = {A:1} m². (Häufiger Fehler: beide Seiten verkürzen oder die Fläche für unverändert halten.)"],
        } },
    ],
  });

  // ---------- 4) Göreli enerji ve momentum yargıları ----------
  QB.add({
    id: "fiz12-gorelilik-enerji-momentum-yargi",
    subject: "fizik", topic: "modern", grade: 12, level: 3,
    vars: {
      b: { values: [0.6, 0.8] },
      g: "1 / sqrt(1 - b * b)",
      E0: { values: [150, 300, 450, 600] },
      Et: "g * E0", Ek: "(g - 1) * E0", p: "g * b * E0",
      Etw: "E0 + b * b * E0 / 2", Ekw: "b * b * E0 / 2", pw: "b * E0",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      Ets: "if(s1 == 1, Et, Etw)", Eks: "if(s2 == 1, Ek, Ekw)", ps: "if(s3 == 1, p, pw)",
    },
    statements: [
      { text: T("Parçacığın toplam enerjisi {Ets} MeV'dir.", "The total energy of the particle is {Ets} MeV.", "Die Gesamtenergie des Teilchens beträgt {Ets} MeV."), truth: "abs(Ets - Et) < 0.000001" },
      { text: T("Parçacığın kinetik enerjisi {Eks} MeV'dir.", "The kinetic energy of the particle is {Eks} MeV.", "Die kinetische Energie des Teilchens beträgt {Eks} MeV."), truth: "abs(Eks - Ek) < 0.000001" },
      { text: T("Parçacığın momentumunun büyüklüğü {ps} MeV/c'dir.", "The magnitude of the momentum of the particle is {ps} MeV/c.", "Der Impulsbetrag des Teilchens beträgt {ps} MeV/c."), truth: "abs(ps - p) < 0.000001" },
    ],
    // yanılgı: klasik (Newton) bağıntıları ışık hızına yakın da geçerli sanmak
    lures: [["if(s1 + s2 + s3 == 3, 1, abs(Ets - Etw) < 0.000001)", "abs(Eks - Ekw) < 0.000001", "abs(ps - pw) < 0.000001"]],   // üçü doğruyken yanılgı boş kalmasın
    text: T(
      "Durgun kütle enerjisi m₀·c² = {E0} MeV olan bir parçacık, bir hızlandırıcıda {b}c süratle hareket ediyor. Buna göre, (c: ışık hızı)",
      "A particle with a rest energy of m₀·c² = {E0} MeV moves at {b}c in an accelerator. Accordingly, (c: speed of light)",
      "Ein Teilchen mit der Ruheenergie m₀·c² = {E0} MeV bewegt sich in einem Beschleuniger mit {b}c. Demnach gilt (c: Lichtgeschwindigkeit):",
    ),
    // Kurgular: 1 ana (hız verilir: E, E_k, p); 2 toplam enerji E₀'ın n katı (hızlandırıcıda müon/pion/proton);
    // 3 p·c ve E₀ verilir, E² = (pc)² + E₀² (Pisagor üçlüleri); 4 aynı toplam enerjili foton ve kütleli parçacık;
    // 5 parçacık–karşıt parçacık yok oluşu (iki foton).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: toplam enerji durgun kütle enerjisinin n katı
        vars: {
          pm: { values: [1, 2, 3] }, E0: "pick(pm, 106, 140, 938)", n: { values: [2, 3, 4, 5] },
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["s1 + s2 + s3 >= 1"],
        statements: [
          { text: T("Parçacığın kinetik enerjisi {if:s1|{=(n-1)*E0}|{=n*E0}} MeV'dir.", "The kinetic energy of the particle is {if:s1|{=(n-1)*E0}|{=n*E0}} MeV.", "Die kinetische Energie des Teilchens beträgt {if:s1|{=(n-1)*E0}|{=n*E0}} MeV."), truth: "s1" },
          { text: T("Parçacığın momentumunun büyüklüğü {if:s2|{=sqrt(n*n-1)*E0:0}|{=n*E0}} MeV/c'dir.", "The magnitude of the momentum of the particle is {if:s2|{=sqrt(n*n-1)*E0:0}|{=n*E0}} MeV/c.", "Der Impulsbetrag des Teilchens beträgt {if:s2|{=sqrt(n*n-1)*E0:0}|{=n*E0}} MeV/c."), truth: "s2" },
          { text: T("Parçacığın sürati yaklaşık {if:s3|{=sqrt(1-1/(n*n)):2}|{=(n-1)/n:2}}c'dir.", "The speed of the particle is about {if:s3|{=sqrt(1-1/(n*n)):2}|{=(n-1)/n:2}}c.", "Die Geschwindigkeit des Teilchens beträgt etwa {if:s3|{=sqrt(1-1/(n*n)):2}|{=(n-1)/n:2}}c."), truth: "s3" },
        ],
        // yanılgı: kinetik enerji = toplam enerji, p·c = E, hız (n−1)/n
        lures: [["1 - s1", "1 - s2", "1 - s3"], ["s1", "1 - s2", "s3"]],
        text: T(
          "Bir hızlandırıcıda durgun kütle enerjisi m₀·c² = {E0} MeV olan bir {if:pm == 1|müon|{if:pm == 2|pion|proton}} hızlandırılıyor ve toplam enerjisi durgun kütle enerjisinin {n} katına çıkıyor. Buna göre, (c: ışık hızı)",
          "In an accelerator a {if:pm == 1|muon|{if:pm == 2|pion|proton}} with a rest energy of m₀·c² = {E0} MeV is accelerated until its total energy is {n} times its rest energy. Accordingly, (c: speed of light)",
          "In einem Beschleuniger wird ein {if:pm == 1|Myon|{if:pm == 2|Pion|Proton}} mit der Ruheenergie m₀·c² = {E0} MeV beschleunigt, bis seine Gesamtenergie das {n}-Fache der Ruheenergie beträgt. Demnach gilt (c: Lichtgeschwindigkeit):"),
        steps: {
          tr: ["E = {n}·m₀c² = {=n*E0} MeV; kinetik enerji E<sub>k</sub> = E − m₀c² = {=(n-1)*E0} MeV → I. yargı {if:s1|doğru|yanlış (toplam enerji kinetik enerji sanılmış)}.", "E² = (p·c)² + (m₀c²)² → p·c = {=sqrt(n*n-1)*E0:0} MeV, yani p = {=sqrt(n*n-1)*E0:0} MeV/c; bu değer E = {=n*E0} MeV'a eşit değildir → II. yargı {if:s2|doğru|yanlış}.", "γ = E / m₀c² = {n} ve υ/c = √(1 − 1/γ²) = {=sqrt(1-1/(n*n)):3} → III. yargı {if:s3|doğru|yanlış ((γ − 1)/γ = {=(n-1)/n:2} sürat değildir)}."],
          en: ["E = {n}·m₀c² = {=n*E0} MeV; kinetic energy E<sub>k</sub> = E − m₀c² = {=(n-1)*E0} MeV → statement I is {if:s1|true|false (the total energy was taken as the kinetic energy)}.", "E² = (p·c)² + (m₀c²)² → p·c = {=sqrt(n*n-1)*E0:0} MeV, so p = {=sqrt(n*n-1)*E0:0} MeV/c; this is not equal to E = {=n*E0} MeV → statement II is {if:s2|true|false}.", "γ = E / m₀c² = {n} and υ/c = √(1 − 1/γ²) = {=sqrt(1-1/(n*n)):3} → statement III is {if:s3|true|false ((γ − 1)/γ = {=(n-1)/n:2} is not the speed)}."],
          de: ["E = {n}·m₀c² = {=n*E0} MeV; kinetische Energie E<sub>kin</sub> = E − m₀c² = {=(n-1)*E0} MeV → Aussage I ist {if:s1|richtig|falsch (die Gesamtenergie wurde für die kinetische Energie gehalten)}.", "E² = (p·c)² + (m₀c²)² → p·c = {=sqrt(n*n-1)*E0:0} MeV, also p = {=sqrt(n*n-1)*E0:0} MeV/c; das ist nicht gleich E = {=n*E0} MeV → Aussage II ist {if:s2|richtig|falsch}.", "γ = E / m₀c² = {n} und υ/c = √(1 − 1/γ²) = {=sqrt(1-1/(n*n)):3} → Aussage III ist {if:s3|richtig|falsch ((γ − 1)/γ = {=(n-1)/n:2} ist nicht die Geschwindigkeit)}."],
        } },
      { // 3: p·c ve E₀ verilir
        vars: {
          tri: { values: [1, 2, 3, 4] }, E0: "pick(tri, 300, 400, 250, 600)", pc: "pick(tri, 400, 300, 600, 250)", E: "pick(tri, 500, 500, 650, 650)",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["s1 + s2 + s3 >= 1"],
        statements: [
          { text: T("Parçacığın toplam enerjisi {if:s1|{E}|{=E0+pc}} MeV'dir.", "The total energy of the particle is {if:s1|{E}|{=E0+pc}} MeV.", "Die Gesamtenergie des Teilchens beträgt {if:s1|{E}|{=E0+pc}} MeV."), truth: "s1" },
          { text: T("Parçacığın kinetik enerjisi {if:s2|{=E-E0}|{pc}} MeV'dir.", "The kinetic energy of the particle is {if:s2|{=E-E0}|{pc}} MeV.", "Die kinetische Energie des Teilchens beträgt {if:s2|{=E-E0}|{pc}} MeV."), truth: "s2" },
          { text: T("Parçacığın sürati {if:s3|{=pc/E:2}|{=E0/E:2}}c'dir.", "The speed of the particle is {if:s3|{=pc/E:2}|{=E0/E:2}}c.", "Die Geschwindigkeit des Teilchens beträgt {if:s3|{=pc/E:2}|{=E0/E:2}}c."), truth: "s3" },
        ],
        // yanılgılar: enerjiler doğrudan toplanır (E = E₀ + pc); kinetik enerji p·c sanılır; hız E₀/E sanılır
        lures: [["1 - s1", "1 - s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
        text: T(
          "Bir parçacık dedektöründe durgun kütle enerjisi {E0} MeV olan bir parçacığın momentumu ile ışık hızının çarpımı p·c = {pc} MeV olarak ölçülüyor. Buna göre, (c: ışık hızı)",
          "In a particle detector the product of the momentum and the speed of light of a particle with a rest energy of {E0} MeV is measured as p·c = {pc} MeV. Accordingly, (c: speed of light)",
          "In einem Teilchendetektor wird für ein Teilchen mit der Ruheenergie {E0} MeV das Produkt aus Impuls und Lichtgeschwindigkeit zu p·c = {pc} MeV gemessen. Demnach gilt (c: Lichtgeschwindigkeit):"),
        steps: {
          tr: ["E² = (p·c)² + (m₀c²)² = {pc}² + {E0}² → E = {E} MeV → I. yargı {if:s1|doğru|yanlış (E₀ ile p·c doğrudan toplanmaz; E₀ + p·c = {=E0+pc} MeV yanlış değerdir)}.", "E<sub>k</sub> = E − m₀c² = {E} − {E0} = {=E-E0} MeV; p·c = {pc} MeV kinetik enerji değildir → II. yargı {if:s2|doğru|yanlış}.", "υ/c = p·c / E = {pc} / {E} = {=pc/E:2} (E₀ / E = {=E0/E:2} değildir) → III. yargı {if:s3|doğru|yanlış}."],
          en: ["E² = (p·c)² + (m₀c²)² = {pc}² + {E0}² → E = {E} MeV → statement I is {if:s1|true|false (E₀ and p·c are not added directly; E₀ + p·c = {=E0+pc} MeV is wrong)}.", "E<sub>k</sub> = E − m₀c² = {E} − {E0} = {=E-E0} MeV; p·c = {pc} MeV is not the kinetic energy → statement II is {if:s2|true|false}.", "υ/c = p·c / E = {pc} / {E} = {=pc/E:2} (not E₀ / E = {=E0/E:2}) → statement III is {if:s3|true|false}."],
          de: ["E² = (p·c)² + (m₀c²)² = {pc}² + {E0}² → E = {E} MeV → Aussage I ist {if:s1|richtig|falsch (E₀ und p·c werden nicht direkt addiert; E₀ + p·c = {=E0+pc} MeV ist falsch)}.", "E<sub>kin</sub> = E − m₀c² = {E} − {E0} = {=E-E0} MeV; p·c = {pc} MeV ist nicht die kinetische Energie → Aussage II ist {if:s2|richtig|falsch}.", "υ/c = p·c / E = {pc} / {E} = {=pc/E:2} (nicht E₀ / E = {=E0/E:2}) → Aussage III ist {if:s3|richtig|falsch}."],
        } },
      { // 4: aynı toplam enerjili foton ve kütleli parçacık
        vars: {
          pm: { values: [1, 2, 3] }, E0: "pick(pm, 106, 140, 938)", n: { values: [2, 3, 4] }, E: "n * E0",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["s1 + s2 + s3 >= 1"],
        statements: [
          { text: T("Fotonun momentumunun büyüklüğü {if:s1|{E}|{=E-E0}} MeV/c'dir.", "The magnitude of the momentum of the photon is {if:s1|{E}|{=E-E0}} MeV/c.", "Der Impulsbetrag des Photons beträgt {if:s1|{E}|{=E-E0}} MeV/c."), truth: "s1" },
          { text: T("Kütleli parçacığın p·c değeri fotonunkinden {if:s2|küçüktür|büyüktür}.", "The p·c value of the massive particle is {if:s2|smaller|larger} than that of the photon.", "Der Wert p·c des Teilchens mit Masse ist {if:s2|kleiner|größer} als der des Photons."), truth: "s2" },
          { text: T("Kütleli parçacığın sürati ışık hızından {if:s3|küçüktür|büyüktür}.", "The speed of the massive particle is {if:s3|less|greater} than the speed of light.", "Die Geschwindigkeit des Teilchens mit Masse ist {if:s3|kleiner|größer} als die Lichtgeschwindigkeit."), truth: "s3" },
        ],
        // yanılgılar: foton momentumu E − E₀ sanılır, kütleli parçacığın momentumu daha büyük sanılır
        lures: [["1 - s1", "1 - s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
        text: T(
          "Toplam enerjisi {E} MeV olan bir foton ile durgun kütle enerjisi {E0} MeV olan, toplam enerjisi de {E} MeV olan bir {if:pm == 1|müon|{if:pm == 2|pion|proton}} karşılaştırılıyor. Buna göre, (c: ışık hızı)",
          "A photon with a total energy of {E} MeV is compared with a {if:pm == 1|muon|{if:pm == 2|pion|proton}} that has a rest energy of {E0} MeV and also a total energy of {E} MeV. Accordingly, (c: speed of light)",
          "Ein Photon mit der Gesamtenergie {E} MeV wird mit einem {if:pm == 1|Myon|{if:pm == 2|Pion|Proton}} verglichen, das die Ruheenergie {E0} MeV und ebenfalls die Gesamtenergie {E} MeV hat. Demnach gilt (c: Lichtgeschwindigkeit):"),
        steps: {
          tr: ["Fotonun kütlesi yoktur: E = p·c → p = {E} MeV/c; {=E-E0} MeV/c değildir → I. yargı {if:s1|doğru|yanlış}.", "Kütleli parçacık için (p·c)² = E² − (m₀c²)² → p·c = {=sqrt(E*E-E0*E0):0} MeV; bu, fotonun p·c = {E} MeV değerinden küçüktür (enerjinin bir kısmı kütle enerjisidir) → II. yargı {if:s2|doğru|yanlış}.", "υ/c = p·c / E = {=sqrt(E*E-E0*E0)/E:3} < 1: kütleli parçacık ışık hızına ulaşamaz → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The photon has no mass: E = p·c → p = {E} MeV/c, not {=E-E0} MeV/c → statement I is {if:s1|true|false}.", "For the massive particle (p·c)² = E² − (m₀c²)² → p·c = {=sqrt(E*E-E0*E0):0} MeV; this is smaller than the photon's p·c = {E} MeV (part of the energy is rest energy) → statement II is {if:s2|true|false}.", "υ/c = p·c / E = {=sqrt(E*E-E0*E0)/E:3} < 1: a massive particle cannot reach the speed of light → statement III is {if:s3|true|false}."],
          de: ["Das Photon hat keine Masse: E = p·c → p = {E} MeV/c, nicht {=E-E0} MeV/c → Aussage I ist {if:s1|richtig|falsch}.", "Für das Teilchen mit Masse gilt (p·c)² = E² − (m₀c²)² → p·c = {=sqrt(E*E-E0*E0):0} MeV; das ist kleiner als p·c = {E} MeV des Photons (ein Teil der Energie ist Ruheenergie) → Aussage II ist {if:s2|richtig|falsch}.", "υ/c = p·c / E = {=sqrt(E*E-E0*E0)/E:3} < 1: ein Teilchen mit Masse kann die Lichtgeschwindigkeit nicht erreichen → Aussage III ist {if:s3|richtig|falsch}."],
        } },
      { // 5: parçacık–karşıt parçacık yok oluşu
        vars: {
          pm: { values: [1, 2, 3] }, E0: "pick(pm, 0.511, 105.7, 938.3)", E2: "2 * E0",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
        },
        where: ["s1 + s2 + s3 >= 1"],
        statements: [
          { text: T("Oluşan fotonların toplam enerjisi {if:s1|{E2}|{E0}} MeV'dir.", "The total energy of the photons produced is {if:s1|{E2}|{E0}} MeV.", "Die Gesamtenergie der entstehenden Photonen beträgt {if:s1|{E2}|{E0}} MeV."), truth: "s1" },
          { text: T("İki foton {if:s2|zıt yönlerde|aynı yönde} yayılır.", "The two photons are emitted {if:s2|in opposite directions|in the same direction}.", "Die beiden Photonen werden {if:s2|in entgegengesetzte Richtungen|in dieselbe Richtung} ausgesandt."), truth: "s2" },
          { text: T("Fotonlardan her birinin enerjisi {if:s3|{E0}|{E2}} MeV'dir.", "The energy of each of the photons is {if:s3|{E0}|{E2}} MeV.", "Die Energie jedes der Photonen beträgt {if:s3|{E0}|{E2}} MeV."), truth: "s3" },
        ],
        // yanılgılar: enerji yalnız bir parçacığın kütle enerjisi kadardır; fotonlar aynı yöne gider
        lures: [["1 - s1", "1 - s2", "1 - s3"], ["s1", "1 - s2", "1 - s3"]],
        text: T(
          "Durgun hâlde birbirine çarpan bir {if:pm == 1|elektron ile pozitron|{if:pm == 2|müon ile karşıt müon|proton ile karşıt proton}} (her birinin durgun kütle enerjisi {E0} MeV) tamamen yok olup iki foton oluşturuyor. Buna göre,",
          "A {if:pm == 1|an electron and a positron|{if:pm == 2|a muon and an antimuon|a proton and an antiproton}} (each with a rest energy of {E0} MeV) collide at rest and annihilate completely into two photons. Therefore,",
          "{if:pm == 1|Ein Elektron und ein Positron|{if:pm == 2|Ein Myon und ein Antimyon|Ein Proton und ein Antiproton}} (Ruheenergie jeweils {E0} MeV) stoßen in Ruhe zusammen und zerstrahlen vollständig in zwei Photonen. Damit gilt:"),
        steps: {
          tr: ["Başlangıçta iki parçacığın kütle enerjisi var: E = 2·{E0} = {E2} MeV (kinetik enerji yok). Enerji korunur → fotonların toplam enerjisi {E2} MeV → I. yargı {if:s1|doğru|yanlış}.", "Başlangıçtaki toplam momentum sıfırdır; sonuçta da sıfır olmalıdır. Bu ancak iki fotonun zıt yönlerde gitmesiyle olur → II. yargı {if:s2|doğru|yanlış}.", "Momentumun sıfır olması için fotonların enerjileri (p = E/c) eşittir: her biri {E2} / 2 = {E0} MeV → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Initially there are the rest energies of two particles: E = 2·{E0} = {E2} MeV (no kinetic energy). Energy is conserved → the photons carry {E2} MeV in total → statement I is {if:s1|true|false}.", "The initial total momentum is zero, so it must be zero afterwards. That is possible only if the photons travel in opposite directions → statement II is {if:s2|true|false}.", "For zero momentum the photon energies (p = E/c) must be equal: each is {E2} / 2 = {E0} MeV → statement III is {if:s3|true|false}."],
          de: ["Anfangs sind die Ruheenergien zweier Teilchen vorhanden: E = 2·{E0} = {E2} MeV (keine kinetische Energie). Die Energie bleibt erhalten → die Photonen tragen zusammen {E2} MeV → Aussage I ist {if:s1|richtig|falsch}.", "Der Anfangsimpuls ist null, also muss er auch danach null sein. Das geht nur, wenn die Photonen in entgegengesetzte Richtungen fliegen → Aussage II ist {if:s2|richtig|falsch}.", "Für den Impuls null müssen die Photonenenergien (p = E/c) gleich sein: jedes hat {E2} / 2 = {E0} MeV → Aussage III ist {if:s3|richtig|falsch}."],
        } },
    ],
  });

  // ---------- 5) Parçacıkların de Broglie dalga boyu sıralaması ----------
  // tür: 1 elektron (m = 1/1836, q = 1), 2 proton (1, 1), 3 nötron (1, 0), 4 alfa (4, 2), 5 döteron (2, 1)
  // sc 1: aynı sürat (λ ∝ 1/m), 2: aynı kinetik enerji (λ ∝ 1/√m), 3: aynı gerilimle hızlandırılmış (λ ∝ 1/√(m·q))
  const mOf = (X) => `pick(p${X}, 1 / 1836, 1, 1, 4, 2)`;
  const qOf = (X) => `pick(p${X}, 1, 1, 0, 2, 1)`;
  const lamOf = (X) => `pick(sc, 1 / ${mOf(X)}, 1 / sqrt(${mOf(X)}), 1 / sqrt(${mOf(X)} * ${qOf(X)}))`;
  // Sıralama kurguları için ortak tablo (şekil): satırlar K, L, M; sütunlar parçacık türü + istenen ek sütunlar
  const PADI = (f, p) => f.t([null, { tr: "elektron", en: "electron", de: "Elektron" }, { tr: "proton", en: "proton", de: "Proton" }, { tr: "nötron", en: "neutron", de: "Neutron" }, { tr: "alfa", en: "alpha", de: "Alpha" }, { tr: "döteron", en: "deuteron", de: "Deuteron" }][p]);
  const PKUTLE = [null, "1/1836", "1", "1", "4", "2"], PYUK = [null, "−e", "+e", "0", "+2e", "+e"];
  const partTablo = (v, f, ek) => {   // ek: [[başlık, (X) => hücre], …]
    const s = f.svg(330, 112);
    const rows = [["", f.t({ tr: "Parçacık", en: "Particle", de: "Teilchen" }), ...ek.map((e) => e[0])]];
    for (const X of ["K", "L", "M"]) rows.push([X, PADI(f, v["p" + X]), ...ek.map((e) => e[1](X))]);
    s.add(f.table(15, 6, [40, 90, ...ek.map(() => 95)], 24, rows));
    return s;
  };
  QB.add({
    id: "fiz12-de-broglie-parcacik-siralama",
    subject: "fizik", topic: "modern", grade: 12, level: 3,
    vars: {
      sc: { min: 1, max: 3 },
      pK: { min: 1, max: 5 }, pL: { min: 1, max: 5 }, pM: { min: 1, max: 5 },
      V: { values: [100, 200, 500, 1000] },
      E: { values: [10, 50, 100] },
    },
    where: ["pK != pL", "pL != pM", "pK != pM", "sc != 3 or (pK != 3 and pL != 3 and pM != 3)"],
    items: { K: lamOf("K"), L: lamOf("L"), M: lamOf("M") },
    // yanılgı: ağır parçacığın dalga boyu daha uzundur
    lures: [{ K: mOf("K"), L: mOf("L"), M: mOf("M") }],
    symbol: "λ",
    text: T(
      "Şekildeki tabloda verilen K, L ve M parçacıkları {if:sc == 1|aynı süratle|{if:sc == 2|aynı kinetik enerjiyle ({E} eV)|durgun hâlden aynı {V} V potansiyel farkıyla hızlandırılarak}} hareket ediyor. Buna göre parçacıkların de Broglie dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir? (Işık hızına göre süratler küçüktür; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, döteron ≈ 2·m<sub>p</sub>, alfa ≈ 4·m<sub>p</sub>.)",
      "Particles K, L and M given in the table move {if:sc == 1|with the same speed|{if:sc == 2|with the same kinetic energy ({E} eV)|after being accelerated from rest through the same potential difference of {V} V}}. How are their de Broglie wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> related? (Speeds are small compared with the speed of light; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, deuteron ≈ 2·m<sub>p</sub>, alpha ≈ 4·m<sub>p</sub>.)",
      "Die in der Tabelle angegebenen Teilchen K, L und M bewegen sich {if:sc == 1|mit gleicher Geschwindigkeit|{if:sc == 2|mit gleicher kinetischer Energie ({E} eV)|nachdem sie aus der Ruhe mit derselben Spannung {V} V beschleunigt wurden}}. Wie verhalten sich ihre de-Broglie-Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub>? (Geschwindigkeiten klein gegen die Lichtgeschwindigkeit; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, Deuteron ≈ 2·m<sub>p</sub>, Alpha ≈ 4·m<sub>p</sub>.)",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 110);
      const nm = (p) => f.t([null,
        { tr: "elektron", en: "electron", de: "Elektron" }, { tr: "proton", en: "proton", de: "Proton" }, { tr: "nötron", en: "neutron", de: "Neutron" },
        { tr: "alfa", en: "alpha", de: "Alpha" }, { tr: "döteron", en: "deuteron", de: "Deuteron" }][p]);
      const q = (p) => ["", "−e", "+e", "0", "+2e", "+e"][p];
      const rows = [[f.t({ tr: "Parçacık", en: "Particle", de: "Teilchen" }), f.t({ tr: "Tür", en: "Type", de: "Art" }), f.t({ tr: "Yük", en: "Charge", de: "Ladung" })]];
      for (const n of ["K", "L", "M"]) rows.push([n, nm(v["p" + n]), q(v["p" + n])]);
      s.add(f.table(20, 6, [80, 120, 70], 24, rows));
      return s;
    },
    // Kurgular: 1 ana (aynı sürat / aynı E_k / aynı gerilim); 2 farklı E_k'li parçacıklar; 3 farklı kütle ve sürat tablosu;
    // 4 aynı dalga boylu parçacıkların kinetik enerji sıralaması; 5 farklı gerilimlerle hızlandırılan parçacıklar.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: parçacıklar farklı kinetik enerjili: λ ∝ 1/√(m·E_k)
        vars: {
          pK: { min: 1, max: 5 }, pL: { min: 1, max: 5 }, pM: { min: 1, max: 5 },
          EK: { values: [10, 20, 40, 80, 160] }, EL: { values: [10, 20, 40, 80, 160] }, EM: { values: [10, 20, 40, 80, 160] },
          mK: mOf("K"), mL: mOf("L"), mM: mOf("M"),
          lK: "1 / sqrt(mK * EK)", lL: "1 / sqrt(mL * EL)", lM: "1 / sqrt(mM * EM)",
        },
        where: ["pK != pL", "pL != pM", "pK != pM", "abs(lK - lL) > 0.000001 * lK", "abs(lL - lM) > 0.000001 * lL", "abs(lK - lM) > 0.000001 * lK"],
        items: { K: "lK", L: "lL", M: "lM" },
        // yanılgılar: ağır parçacığın dalga boyu daha uzundur; enerjisi büyük olanın dalga boyu daha uzundur
        lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "EK", L: "EL", M: "EM" }],
        symbol: "λ",
        text: T(
          "Bir kırınım deneyinde tablodaki K, L ve M parçacıkları, tabloda verilen farklı kinetik enerjilerle hızlandırılıp aynı kristale gönderiliyor. Parçacıkların de Broglie dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir? (Işık hızına göre süratler küçüktür; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, döteron ≈ 2·m<sub>p</sub>, alfa ≈ 4·m<sub>p</sub>.)",
          "In a diffraction experiment the particles K, L and M in the table are accelerated to the different kinetic energies given and sent onto the same crystal. How are their de Broglie wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> related? (Speeds are small compared with the speed of light; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, deuteron ≈ 2·m<sub>p</sub>, alpha ≈ 4·m<sub>p</sub>.)",
          "Bei einem Beugungsversuch werden die Teilchen K, L und M der Tabelle auf die angegebenen unterschiedlichen kinetischen Energien beschleunigt und auf denselben Kristall geschossen. Wie verhalten sich ihre De-Broglie-Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub>? (Geschwindigkeiten klein gegen die Lichtgeschwindigkeit; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, Deuteron ≈ 2·m<sub>p</sub>, Alpha ≈ 4·m<sub>p</sub>.)"),
        figure: (v, f) => partTablo(v, f, [["m (m<sub>p</sub>)".replace(/<\/?sub>/g, ""), (X) => PKUTLE[v["p" + X]]], ["E<sub>k</sub> (eV)".replace(/<\/?sub>/g, ""), (X) => String(v["E" + X])]]),
        steps: {
          tr: ["λ = h / p ve p = √(2·m·E<sub>k</sub>) olduğundan λ ∝ 1 / √(m·E<sub>k</sub>).", "Her parçacık için m·E<sub>k</sub> çarpımı (m<sub>p</sub> ve eV cinsinden): K: {=mK*EK:3}, L: {=mL*EL:3}, M: {=mM*EM:3}.", "Çarpım büyük olanın dalga boyu küçüktür; sıralama bu çarpımların tersine göre yapılır. (Sık hata: yalnız kütleye ya da yalnız enerjiye bakmak.)"],
          en: ["λ = h / p and p = √(2·m·E<sub>k</sub>), so λ ∝ 1 / √(m·E<sub>k</sub>).", "The product m·E<sub>k</sub> for each particle (in m<sub>p</sub> and eV): K: {=mK*EK:3}, L: {=mL*EL:3}, M: {=mM*EM:3}.", "The larger the product, the shorter the wavelength; rank by the inverse of the products. (Common mistake: looking only at the mass or only at the energy.)"],
          de: ["λ = h / p und p = √(2·m·E<sub>k</sub>), also λ ∝ 1 / √(m·E<sub>k</sub>).", "Das Produkt m·E<sub>k</sub> je Teilchen (in m<sub>p</sub> und eV): K: {=mK*EK:3}, L: {=mL*EL:3}, M: {=mM*EM:3}.", "Je größer das Produkt, desto kürzer die Wellenlänge; man ordnet nach dem Kehrwert der Produkte. (Häufiger Fehler: nur auf die Masse oder nur auf die Energie achten.)"],
        } },
      { // 3: kütle ve sürat tablosu: λ ∝ 1/(m·υ)
        vars: {
          pK: { min: 1, max: 5 }, pL: { min: 1, max: 5 }, pM: { min: 1, max: 5 },
          vK: { values: [1, 2, 3, 4, 5] }, vL: { values: [1, 2, 3, 4, 5] }, vM: { values: [1, 2, 3, 4, 5] },
          mK: mOf("K"), mL: mOf("L"), mM: mOf("M"),
          lK: "1 / (mK * vK)", lL: "1 / (mL * vL)", lM: "1 / (mM * vM)",
        },
        where: ["pK != pL", "pL != pM", "pK != pM", "abs(lK - lL) > 0.000001 * lK", "abs(lL - lM) > 0.000001 * lL", "abs(lK - lM) > 0.000001 * lK"],
        items: { K: "lK", L: "lL", M: "lM" },
        // yanılgılar: ağır parçacığın dalga boyu daha uzundur; hızlı parçacığın dalga boyu daha uzundur
        lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "vK", L: "vL", M: "vM" }],
        symbol: "λ",
        text: T(
          "Bir parçacık demeti deneyinde tabloda verilen K, L ve M parçacıkları, yine tabloda verilen süratlerle yatay olarak ilerliyor. Parçacıkların de Broglie dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir? (Süratler ışık hızından çok küçüktür; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, döteron ≈ 2·m<sub>p</sub>, alfa ≈ 4·m<sub>p</sub>.)",
          "In a particle-beam experiment the particles K, L and M in the table move horizontally at the speeds given in the table. How are their de Broglie wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> related? (The speeds are much smaller than the speed of light; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, deuteron ≈ 2·m<sub>p</sub>, alpha ≈ 4·m<sub>p</sub>.)",
          "Bei einem Teilchenstrahlversuch bewegen sich die Teilchen K, L und M der Tabelle waagerecht mit den in der Tabelle angegebenen Geschwindigkeiten. Wie verhalten sich ihre De-Broglie-Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub>? (Die Geschwindigkeiten sind sehr klein gegen die Lichtgeschwindigkeit; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, Deuteron ≈ 2·m<sub>p</sub>, Alpha ≈ 4·m<sub>p</sub>.)"),
        figure: (v, f) => partTablo(v, f, [["m (m<sub>p</sub>)".replace(/<\/?sub>/g, ""), (X) => PKUTLE[v["p" + X]]], ["υ (10⁵ m/s)", (X) => String(v["v" + X])]]),
        steps: {
          tr: ["λ = h / p ve p = m·υ olduğundan λ ∝ 1 / (m·υ).", "m·υ çarpımı (m<sub>p</sub>·10⁵ m/s cinsinden): K: {=mK*vK:3}, L: {=mL*vL:3}, M: {=mM*vM:3}.", "Momentumu büyük olanın dalga boyu küçüktür; sıralama momentumların tersine göredir. (Sık hata: yalnız kütleye ya da yalnız sürate bakmak.)"],
          en: ["λ = h / p and p = m·υ, so λ ∝ 1 / (m·υ).", "The product m·υ (in m<sub>p</sub>·10⁵ m/s): K: {=mK*vK:3}, L: {=mL*vL:3}, M: {=mM*vM:3}.", "The larger the momentum, the shorter the wavelength; rank by the inverse of the momenta. (Common mistake: looking only at the mass or only at the speed.)"],
          de: ["λ = h / p und p = m·υ, also λ ∝ 1 / (m·υ).", "Das Produkt m·υ (in m<sub>p</sub>·10⁵ m/s): K: {=mK*vK:3}, L: {=mL*vL:3}, M: {=mM*vM:3}.", "Je größer der Impuls, desto kürzer die Wellenlänge; man ordnet nach dem Kehrwert der Impulse. (Häufiger Fehler: nur auf die Masse oder nur auf die Geschwindigkeit achten.)"],
        } },
      { // 4: aynı dalga boylu parçacıkların kinetik enerjileri: E_k ∝ 1/m
        vars: {
          pK: { min: 1, max: 5 }, pL: { min: 1, max: 5 }, pM: { min: 1, max: 5 },
          mK: mOf("K"), mL: mOf("L"), mM: mOf("M"),
        },
        where: ["pK != pL", "pL != pM", "pK != pM", "abs(mK - mL) > 0.000001", "abs(mL - mM) > 0.000001", "abs(mK - mM) > 0.000001"],
        items: { K: "1 / mK", L: "1 / mL", M: "1 / mM" },
        // yanılgı: ağır parçacığın kinetik enerjisi daha büyüktür
        lures: [{ K: "mK", L: "mL", M: "mM" }],
        symbol: "E",
        text: T(
          "Bir madde dalgası girişim düzeneğinde, tabloda türleri verilen K, L ve M parçacıkları aynı de Broglie dalga boyuna sahip olacak biçimde hazırlanıyor. Parçacıkların kinetik enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (Işık hızına göre süratler küçüktür; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, döteron ≈ 2·m<sub>p</sub>, alfa ≈ 4·m<sub>p</sub>.)",
          "In a matter-wave interference set-up, the particles K, L and M, whose types are given in the table, are prepared with the same de Broglie wavelength. How are their kinetic energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> related? (Speeds are small compared with the speed of light; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, deuteron ≈ 2·m<sub>p</sub>, alpha ≈ 4·m<sub>p</sub>.)",
          "In einem Materiewellen-Interferenzaufbau werden die Teilchen K, L und M, deren Arten in der Tabelle stehen, mit gleicher De-Broglie-Wellenlänge präpariert. Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>? (Geschwindigkeiten klein gegen die Lichtgeschwindigkeit; m<sub>p</sub> ≈ m<sub>n</sub> ≈ 1836·m<sub>e</sub>, Deuteron ≈ 2·m<sub>p</sub>, Alpha ≈ 4·m<sub>p</sub>.)"),
        figure: (v, f) => partTablo(v, f, [["m (m<sub>p</sub>)".replace(/<\/?sub>/g, ""), (X) => PKUTLE[v["p" + X]]], [f.t({ tr: "Yük", en: "Charge", de: "Ladung" }), (X) => PYUK[v["p" + X]]]]),
        steps: {
          tr: ["λ aynı olduğundan momentumlar eşittir: p = h / λ. Kinetik enerji E<sub>k</sub> = p² / (2·m).", "Momentum ortak olduğundan E<sub>k</sub> ∝ 1 / m: kütlesi küçük olanın kinetik enerjisi büyüktür.", "1 / m değerleri (1 / m<sub>p</sub>): K: {=1/mK:3}, L: {=1/mL:3}, M: {=1/mM:3}. (Sık hata: ağır parçacığın enerjisini büyük sanmak; yük sonucu etkilemez.)"],
          en: ["Since λ is the same, the momenta are equal: p = h / λ. The kinetic energy is E<sub>k</sub> = p² / (2·m).", "With a common momentum, E<sub>k</sub> ∝ 1 / m: the particle with the smaller mass has the larger kinetic energy.", "Values of 1 / m (in 1 / m<sub>p</sub>): K: {=1/mK:3}, L: {=1/mL:3}, M: {=1/mM:3}. (Common mistake: thinking the heavier particle has more energy; the charge does not matter.)"],
          de: ["Da λ gleich ist, sind die Impulse gleich: p = h / λ. Die kinetische Energie ist E<sub>k</sub> = p² / (2·m).", "Bei gleichem Impuls gilt E<sub>k</sub> ∝ 1 / m: Das Teilchen mit der kleineren Masse hat die größere kinetische Energie.", "Werte von 1 / m (in 1 / m<sub>p</sub>): K: {=1/mK:3}, L: {=1/mL:3}, M: {=1/mM:3}. (Häufiger Fehler: das schwerere Teilchen für energiereicher halten; die Ladung spielt keine Rolle.)"],
        } },
      { // 5: farklı gerilimlerle hızlandırılan parçacıklar: λ ∝ 1/√(m·q·V)
        vars: {
          pK: { values: [1, 2, 4, 5] }, pL: { values: [1, 2, 4, 5] }, pM: { values: [1, 2, 4, 5] },
          VK: { values: [50, 100, 200, 400, 800] }, VL: { values: [50, 100, 200, 400, 800] }, VM: { values: [50, 100, 200, 400, 800] },
          mK: mOf("K"), mL: mOf("L"), mM: mOf("M"), qK: qOf("K"), qL: qOf("L"), qM: qOf("M"),
          lK: "1 / sqrt(mK * qK * VK)", lL: "1 / sqrt(mL * qL * VL)", lM: "1 / sqrt(mM * qM * VM)",
        },
        where: ["pK != pL", "pL != pM", "pK != pM", "abs(lK - lL) > 0.000001 * lK", "abs(lL - lM) > 0.000001 * lL", "abs(lK - lM) > 0.000001 * lK"],
        items: { K: "lK", L: "lL", M: "lM" },
        // yanılgılar: ağır parçacığın dalga boyu daha uzundur; gerilimi büyük olanın dalga boyu daha uzundur
        lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "VK", L: "VL", M: "VM" }],
        symbol: "λ",
        text: T(
          "Bir hızlandırıcıda tabloda türleri verilen K, L ve M parçacıkları durgun hâlden, tabloda verilen farklı potansiyel farklarıyla hızlandırılıyor. Parçacıkların de Broglie dalga boyları λ<sub>K</sub>, λ<sub>L</sub> ve λ<sub>M</sub> arasındaki ilişki nedir? (Işık hızına göre süratler küçüktür; m<sub>p</sub> ≈ 1836·m<sub>e</sub>, döteron ≈ 2·m<sub>p</sub>, alfa ≈ 4·m<sub>p</sub>.)",
          "In an accelerator the particles K, L and M, whose types are given in the table, are accelerated from rest through the different potential differences given in the table. How are their de Broglie wavelengths λ<sub>K</sub>, λ<sub>L</sub> and λ<sub>M</sub> related? (Speeds are small compared with the speed of light; m<sub>p</sub> ≈ 1836·m<sub>e</sub>, deuteron ≈ 2·m<sub>p</sub>, alpha ≈ 4·m<sub>p</sub>.)",
          "In einem Beschleuniger werden die Teilchen K, L und M, deren Arten in der Tabelle stehen, aus der Ruhe mit den in der Tabelle angegebenen unterschiedlichen Spannungen beschleunigt. Wie verhalten sich ihre De-Broglie-Wellenlängen λ<sub>K</sub>, λ<sub>L</sub> und λ<sub>M</sub>? (Geschwindigkeiten klein gegen die Lichtgeschwindigkeit; m<sub>p</sub> ≈ 1836·m<sub>e</sub>, Deuteron ≈ 2·m<sub>p</sub>, Alpha ≈ 4·m<sub>p</sub>.)"),
        figure: (v, f) => partTablo(v, f, [[f.t({ tr: "Yük", en: "Charge", de: "Ladung" }), (X) => PYUK[v["p" + X]]], ["V (volt)", (X) => String(v["V" + X])]]),
        steps: {
          tr: ["Kazanılan kinetik enerji q·V = p² / (2·m) olduğundan p = √(2·m·q·V) ve λ = h / p ∝ 1 / √(m·q·V).", "m·q·V çarpımı (m<sub>p</sub>·e·V biriminde): K: {=mK*qK*VK:3}, L: {=mL*qL*VL:3}, M: {=mM*qM*VM:3}.", "Çarpımı büyük olanın dalga boyu küçüktür. (Sık hata: gerilimi ya da yükü göz ardı etmek.)"],
          en: ["The gained kinetic energy is q·V = p² / (2·m), so p = √(2·m·q·V) and λ = h / p ∝ 1 / √(m·q·V).", "The product m·q·V (in units of m<sub>p</sub>·e·V): K: {=mK*qK*VK:3}, L: {=mL*qL*VL:3}, M: {=mM*qM*VM:3}.", "The larger the product, the shorter the wavelength. (Common mistake: ignoring the voltage or the charge.)"],
          de: ["Die gewonnene kinetische Energie ist q·V = p² / (2·m), also p = √(2·m·q·V) und λ = h / p ∝ 1 / √(m·q·V).", "Das Produkt m·q·V (in Einheiten m<sub>p</sub>·e·V): K: {=mK*qK*VK:3}, L: {=mL*qL*VL:3}, M: {=mM*qM*VM:3}.", "Je größer das Produkt, desto kürzer die Wellenlänge. (Häufiger Fehler: Spannung oder Ladung außer Acht lassen.)"],
        } },
    ],
  });

  // ---------- 6) Çekirdek tepkimesinde kütle eksikliğinden enerji ----------
  // X + Y → Z + n ; Q = (m_X + m_Y − m_Z − m_n)·931,5 MeV
  QB.add({
    id: "fiz12-nukleer-tepkime-kutle-eksigi-enerji",
    subject: "fizik", topic: "atom", grade: 12, level: 2,
    outcome: "FİZ.12.4.8", beceri: ["KB2.8"],
    vars: {
      mX: { values: [2.0141, 3.0160, 6.0151] },
      mY: { values: [2.0141, 3.0160] },
      dm: { values: [0.0040, 0.0060, 0.0100, 0.0120, 0.0180, 0.0200] },
      mn: 1.0087,
      mZ: "mX + mY - mn - dm",
      Q: "dm * 931.5",
      d1: "(mX + mY - mZ) * 931.5",       // nötron unutuldu
      d2: "Q * 10",                       // ondalık kaydırma
      d3: "Q / 10",
      d4: "(mX + mY + mn - mZ) * 931.5",  // nötron giren tarafa yazıldı
    },
    where: [...distinct(["Q", "d1", "d2", "d3", "d4"], 3)],
    answer: "Q", decimals: 3, unit: "MeV",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir füzyon deneyinde X + Y → Z + n (nötron) tepkimesi gerçekleşiyor. Çekirdeklerin kütleleri m<sub>X</sub> = {mX:4} u, m<sub>Y</sub> = {mY:4} u, m<sub>Z</sub> = {mZ:4} u ve nötronun kütlesi m<sub>n</sub> = {mn:4} u'dur. Buna göre bir tepkimede açığa çıkan enerji kaç MeV'dir? (1 u = 931,5 MeV/c²)",
      "In a fusion experiment the reaction X + Y → Z + n (neutron) takes place. The nuclear masses are m<sub>X</sub> = {mX:4} u, m<sub>Y</sub> = {mY:4} u, m<sub>Z</sub> = {mZ:4} u, and the neutron mass is m<sub>n</sub> = {mn:4} u. How much energy is released in one reaction, in MeV? (1 u = 931.5 MeV/c²)",
      "In einem Fusionsexperiment läuft die Reaktion X + Y → Z + n (Neutron) ab. Die Kernmassen sind m<sub>X</sub> = {mX:4} u, m<sub>Y</sub> = {mY:4} u, m<sub>Z</sub> = {mZ:4} u, die Neutronenmasse m<sub>n</sub> = {mn:4} u. Wie viel Energie in MeV wird bei einer Reaktion frei? (1 u = 931,5 MeV/c²)",
    ),
  });

  // ---------- 7) X-ışını tüpünde en kısa dalga boyu ----------
  // e·V = h·c / λ_min → λ_min (pm) = 1240 / V(kV)
  QB.add({
    id: "fiz12-x-isini-tupu-en-kisa-dalgaboyu",
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    subject: "fizik", topic: "modern", grade: 12, level: 2,
    vars: {
      V: { values: [10, 20, 25, 31, 40, 50, 62, 80] },
      lam: "1240 / V",
      d1: "1240 / V * 10",       // 10 kat (birim)
      d2: "2 * 1240 / V",        // ½·m·υ² karışıklığı
      d3: "1240 / V / 2",
      d4: "1240 / V * 1.6",      // e = 1,6 ile gereksiz çarpma
    },
    where: [...distinct(["lam", "d1", "d2", "d3", "d4"], 1)],
    answer: "lam", decimals: 1, unit: "pm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir hastanedeki röntgen cihazının X-ışını tüpünde elektronlar durgun hâlden {V} kV'luk gerilimle hızlandırılıp hedef metale çarptırılıyor. Buna göre tüpten yayılan X-ışınlarının en kısa dalga boyu kaç pm'dir? (h·c = 1240 eV·nm; 1 nm = 1000 pm)",
      "In the X-ray tube of a hospital's X-ray machine, electrons are accelerated from rest through a voltage of {V} kV and hit a metal target. What is the shortest wavelength of the X-rays emitted by the tube, in pm? (h·c = 1240 eV·nm; 1 nm = 1000 pm)",
      "In der Röntgenröhre eines Krankenhaus-Röntgengeräts werden Elektronen aus der Ruhe mit einer Spannung von {V} kV beschleunigt und treffen auf ein Metall. Welche kürzeste Wellenlänge in pm haben die ausgesandten Röntgenstrahlen? (h·c = 1240 eV·nm; 1 nm = 1000 pm)",
    ),
    // Kurgular: 1 ana (gerilim → en kısa dalga boyu); 2 ters soru (dalga boyu → tüp gerilimi); 3 gerilim katı;
    // 4 saniyede hedefe çarpan elektron sayısı (akımdan); 5 hedefte açığa çıkan ısı gücü (I·V).
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: dalga boyundan tüp gerilimi
        vars: { lam: { values: [10, 20, 31, 40, 62, 124] }, V: "1240 / lam", d1: "1240 * lam / 1000", d2: "1240 / lam * 10", d3: "620 / lam", d4: "2480 / lam", d5: "1240 / lam / 10" },
        where: [],
        answer: "V", decimals: 1, unit: "kV",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir dişçi röntgen cihazının X-ışını tüpünden yayılan ışınların en kısa dalga boyu {lam} pm olarak ölçülüyor. Elektronlar tüpte durgun hâlden hızlandırıldığına göre tüpün anot–katot gerilimi kaç kV'tur? (h·c = 1240 eV·nm; 1 nm = 1000 pm)",
          "The shortest wavelength of the rays emitted by the X-ray tube of a dental X-ray machine is measured as {lam} pm. If the electrons are accelerated from rest in the tube, what is the anode–cathode voltage of the tube, in kV? (h·c = 1240 eV·nm; 1 nm = 1000 pm)",
          "Die kürzeste Wellenlänge der von der Röntgenröhre eines zahnärztlichen Röntgengeräts ausgesandten Strahlung wird zu {lam} pm gemessen. Wie groß ist die Röhrenspannung zwischen Anode und Kathode in kV, wenn die Elektronen in der Röhre aus der Ruhe beschleunigt werden? (h·c = 1240 eV·nm; 1 nm = 1000 pm)"),
        steps: {
          tr: ["En kısa dalga boyu, elektronun tüm kinetik enerjisinin tek fotona dönüştüğü durumdur: e·V = h·c / λ<sub>min</sub>.", "λ<sub>min</sub> = {lam} pm = {=lam/1000:3} nm olduğundan e·V = 1240 / {=lam/1000:3} eV = {=1240000/lam:0} eV.", "V = {V:1} kV. (Sık hata: pm'yi nm'ye çevirmeyi unutmak.)"],
          en: ["The shortest wavelength occurs when the electron's whole kinetic energy goes into one photon: e·V = h·c / λ<sub>min</sub>.", "With λ<sub>min</sub> = {lam} pm = {=lam/1000:3} nm, e·V = 1240 / {=lam/1000:3} eV = {=1240000/lam:0} eV.", "V = {V:1} kV. (Common mistake: forgetting to convert pm to nm.)"],
          de: ["Die kürzeste Wellenlänge entsteht, wenn die gesamte kinetische Energie des Elektrons in ein Photon übergeht: e·V = h·c / λ<sub>min</sub>.", "Mit λ<sub>min</sub> = {lam} pm = {=lam/1000:3} nm ist e·V = 1240 / {=lam/1000:3} eV = {=1240000/lam:0} eV.", "V = {V:1} kV. (Häufiger Fehler: die Umrechnung von pm in nm vergessen.)"],
        } },
      { // 3: gerilim k katına çıkarılırsa
        vars: { lam: { values: [40, 60, 80, 120, 160] }, k: { values: [2, 3, 4, 5] }, L2: "lam / k", d1: "lam * k", d2: "lam / (k * k)", d3: "lam / sqrt(k)", d4: "lam", d5: "lam * k * k" },
        where: "abs(L2 * 10 - round(L2 * 10)) < 0.000001",
        answer: "L2", decimals: 1, unit: "pm",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir X-ışını tüpü belli bir gerilimde çalışırken yayılan ışınların en kısa dalga boyu {lam} pm'dir. Tüpün gerilimi {k} katına çıkarılırsa en kısa dalga boyu kaç pm olur?",
          "When an X-ray tube operates at a certain voltage, the shortest wavelength of the emitted rays is {lam} pm. If the voltage of the tube is increased {k} times, what is the shortest wavelength in pm?",
          "Arbeitet eine Röntgenröhre bei einer bestimmten Spannung, beträgt die kürzeste Wellenlänge der ausgesandten Strahlung {lam} pm. Wie groß ist die kürzeste Wellenlänge in pm, wenn die Röhrenspannung auf das {k}-fache erhöht wird?"),
        steps: {
          tr: ["λ<sub>min</sub> = h·c / (e·V) olduğundan λ<sub>min</sub> ∝ 1 / V.", "Gerilim {k} katına çıkarsa en kısa dalga boyu {k} kat küçülür.", "λ'<sub>min</sub> = {lam} / {k} = {L2:1} pm. (Sık hata: dalga boyunu gerilimle doğru orantılı sanmak.)"],
          en: ["λ<sub>min</sub> = h·c / (e·V), so λ<sub>min</sub> ∝ 1 / V.", "If the voltage is multiplied by {k}, the shortest wavelength becomes {k} times smaller.", "λ'<sub>min</sub> = {lam} / {k} = {L2:1} pm. (Common mistake: taking the wavelength proportional to the voltage.)"],
          de: ["λ<sub>min</sub> = h·c / (e·V), also λ<sub>min</sub> ∝ 1 / V.", "Wird die Spannung mit {k} multipliziert, wird die kürzeste Wellenlänge {k}-mal kleiner.", "λ'<sub>min</sub> = {lam} / {k} = {L2:1} pm. (Häufiger Fehler: die Wellenlänge proportional zur Spannung ansetzen.)"],
        } },
      { // 4: saniyede hedefe çarpan elektron sayısı
        vars: { I: { values: [1.6, 3.2, 4.8, 8, 16] }, N: "I / 1.6", d1: "I", d2: "I * 1.6", d3: "I / 16", d4: "I / 1.6 * 10", d5: "I / 1.6 / 10" },
        where: [],
        answer: "N", decimals: 0, unit: "× 10¹⁶",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir röntgen tüpünde anot akımı {I} mA'dir. Elektronların tümü hedef metale çarptığına göre hedefe bir saniyede çarpan elektron sayısı kaç × 10¹⁶'dır? (e = 1,6·10⁻¹⁹ C)",
          "The anode current in an X-ray tube is {I} mA. If all the electrons hit the metal target, how many electrons, in units of 10¹⁶, hit the target per second? (e = 1.6·10⁻¹⁹ C)",
          "Der Anodenstrom einer Röntgenröhre beträgt {I} mA. Wie viele Elektronen, in Einheiten von 10¹⁶, treffen pro Sekunde auf das Metalltarget, wenn alle Elektronen es erreichen? (e = 1,6·10⁻¹⁹ C)"),
        steps: {
          tr: ["Akım, birim zamanda geçen yüktür: I = N·e / t, dolayısıyla N / t = I / e.", "I = {I} mA = {I}·10⁻³ A olduğundan N / t = {I}·10⁻³ / (1,6·10⁻¹⁹).", "N / t = {N:0}·10¹⁶ elektron/s. (Sık hata: mA'yı A'ye çevirmeyi unutmak.)"],
          en: ["Current is charge per unit time: I = N·e / t, so N / t = I / e.", "With I = {I} mA = {I}·10⁻³ A, N / t = {I}·10⁻³ / (1.6·10⁻¹⁹).", "N / t = {N:0}·10¹⁶ electrons/s. (Common mistake: forgetting to convert mA to A.)"],
          de: ["Stromstärke ist Ladung pro Zeit: I = N·e / t, also N / t = I / e.", "Mit I = {I} mA = {I}·10⁻³ A ist N / t = {I}·10⁻³ / (1,6·10⁻¹⁹).", "N / t = {N:0}·10¹⁶ Elektronen/s. (Häufiger Fehler: die Umrechnung von mA in A vergessen.)"],
        } },
      { // 5: hedefte açığa çıkan ısı gücü
        vars: { V: { values: [40, 60, 80, 100] }, I: { values: [5, 10, 20, 50] }, P: "V * I", d1: "V * I / 1000", d2: "V * I * 1000", d3: "V + I", d4: "V * I / 2", d5: "V * I / 100" },
        where: [],
        answer: "P", decimals: 0, unit: "W",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Bir röntgen tüpü {V} kV gerilimle ve {I} mA anot akımıyla çalışıyor. Elektronların kinetik enerjisinin tümünün hedefte ısıya dönüştüğü varsayılırsa hedefte açığa çıkan ısı gücü kaç W'tır?",
          "An X-ray tube operates at {V} kV with an anode current of {I} mA. Assuming that all the kinetic energy of the electrons is turned into heat in the target, what is the heating power in the target, in W?",
          "Eine Röntgenröhre arbeitet mit {V} kV und einem Anodenstrom von {I} mA. Welche Heizleistung in W entsteht im Target, wenn die gesamte kinetische Energie der Elektronen im Target in Wärme umgewandelt wird?"),
        steps: {
          tr: ["Her elektron hedefe e·V enerjiyle çarpar; saniyede çarpan elektron sayısı I / e'dir.", "Güç P = (I / e)·(e·V) = I·V.", "P = {I}·10⁻³ A · {V}·10³ V = {P:0} W. (Sık hata: kilo ve mili önekleriyle 10³ ya da 10⁶ kat hata yapmak.)"],
          en: ["Each electron hits the target with energy e·V; the number hitting per second is I / e.", "Power P = (I / e)·(e·V) = I·V.", "P = {I}·10⁻³ A · {V}·10³ V = {P:0} W. (Common mistake: an error of 10³ or 10⁶ from the kilo and milli prefixes.)"],
          de: ["Jedes Elektron trifft das Target mit der Energie e·V; pro Sekunde treffen I / e Elektronen.", "Leistung P = (I / e)·(e·V) = I·V.", "P = {I}·10⁻³ A · {V}·10³ V = {P:0} W. (Häufiger Fehler: ein Fehler um 10³ oder 10⁶ durch die Vorsätze Kilo und Milli.)"],
        } },
    ],
  });

  QB.solve({
    "fiz12-compton-sacilan-dalgaboyu": {
      tr: [
        "Compton kayması: Δλ = (h / (m<sub>e</sub>·c)) · (1 − cosθ) = 2,4 · (1 − ({cs})) = {dl:2} pm.",
        "Foton enerjisinin bir kısmını elektrona verdiği için dalga boyu uzar: λ' = λ + Δλ = {lam} + {dl:2} = {L2:2} pm.",
      ],
      en: [
        "Compton shift: Δλ = (h / (m<sub>e</sub>·c)) · (1 − cosθ) = 2.4 · (1 − ({cs})) = {dl:2} pm.",
        "The photon gives part of its energy to the electron, so its wavelength increases: λ' = λ + Δλ = {lam} + {dl:2} = {L2:2} pm.",
      ],
      de: [
        "Compton-Verschiebung: Δλ = (h / (m<sub>e</sub>·c)) · (1 − cosθ) = 2,4 · (1 − ({cs})) = {dl:2} pm.",
        "Das Photon gibt einen Teil seiner Energie an das Elektron ab, daher wird seine Wellenlänge größer: λ' = λ + Δλ = {lam} + {dl:2} = {L2:2} pm.",
      ],
    },
    "fiz12-siyah-cisim-wien-yildiz-siralama": {
      tr: [
        "Wien yasası: λ<sub>max</sub>·T = sabit → şiddetin en büyük olduğu dalga boyu kısa olan yıldız daha sıcaktır.",
        "λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm → T ∝ 1/λ<sub>max</sub>.",
        "Eğrinin yüksekliği sıcaklığı göstermez; yıldızın büyüklüğü ve uzaklığı da gözlenen şiddeti etkiler. (Sık yanılgılar: tepesi yüksek olanı ya da tepesi uzun dalga boyunda olanı sıcak sanmak.)",
      ],
      en: [
        "Wien's law: λ<sub>max</sub>·T = constant → the star whose intensity peaks at the shorter wavelength is hotter.",
        "λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm → T ∝ 1/λ<sub>max</sub>.",
        "The height of a curve does not show the temperature; the size and distance of the star also affect the observed intensity. (Common misconceptions: thinking that the star with the highest peak, or with the peak at the longer wavelength, is hotter.)",
      ],
      de: [
        "Wiensches Gesetz: λ<sub>max</sub>·T = konstant → der Stern, dessen Intensitätsmaximum bei der kürzeren Wellenlänge liegt, ist heißer.",
        "λ<sub>K</sub> = {lK} nm, λ<sub>L</sub> = {lL} nm, λ<sub>M</sub> = {lM} nm → T ∝ 1/λ<sub>max</sub>.",
        "Die Höhe einer Kurve zeigt nicht die Temperatur; Größe und Entfernung des Sterns beeinflussen die beobachtete Intensität. (Häufige Irrtümer: der Stern mit dem höchsten Maximum oder mit dem Maximum bei größerer Wellenlänge sei heißer.)",
      ],
    },
    "fiz12-gorelilik-boy-kisalmasi": {
      tr: [
        "γ = 1 / √(1 − υ²/c²) = 1 / √(1 − {b}²) = {g:4}.",
        "Durgun gözlemci, kendisine göre hareket eden cismin boyunu hareket doğrultusunda kısa ölçer: L = L₀ / γ.",
        "{if:j == 1|L = {L0} / {g:4} = {L:1} m.|L₀ = L·γ = {L:1} · {g:4} = {L0} m (astronotlara göre araç durgundur, en uzun boy budur).}",
      ],
      en: [
        "γ = 1 / √(1 − υ²/c²) = 1 / √(1 − {b}²) = {g:4}.",
        "An observer at rest measures a moving object as shorter along the direction of motion: L = L₀ / γ.",
        "{if:j == 1|L = {L0} / {g:4} = {L:1} m.|L₀ = L·γ = {L:1} · {g:4} = {L0} m (the ship is at rest relative to the astronauts; this is the longest length).}",
      ],
      de: [
        "γ = 1 / √(1 − υ²/c²) = 1 / √(1 − {b}²) = {g:4}.",
        "Ein ruhender Beobachter misst einen bewegten Körper in Bewegungsrichtung verkürzt: L = L₀ / γ.",
        "{if:j == 1|L = {L0} / {g:4} = {L:1} m.|L₀ = L·γ = {L:1} · {g:4} = {L0} m (für die Astronauten ruht das Schiff; das ist die größte Länge).}",
      ],
    },
    "fiz12-gorelilik-enerji-momentum-yargi": {
      tr: [
        "γ = 1 / √(1 − {b}²) = {g:4}. I. Toplam enerji E = γ·m₀c² = {Et:1} MeV → I {if:s1 == 1|doğru|yanlış (klasik ½mυ² eklenmiş)}.",
        "II. Kinetik enerji E<sub>k</sub> = (γ − 1)·m₀c² = {Ek:1} MeV → II {if:s2 == 1|doğru|yanlış (½·m₀·υ² = {Ekw:1} MeV klasik değerdir)}.",
        "III. Momentum p = γ·m₀·υ = γ·{b}·m₀c²/c = {p:1} MeV/c → III {if:s3 == 1|doğru|yanlış (m₀·υ = {pw:1} MeV/c klasik değerdir)}.",
      ],
      en: [
        "γ = 1 / √(1 − {b}²) = {g:4}. I. Total energy E = γ·m₀c² = {Et:1} MeV → I is {if:s1 == 1|true|false (the classical ½mυ² was added)}.",
        "II. Kinetic energy E<sub>k</sub> = (γ − 1)·m₀c² = {Ek:1} MeV → II is {if:s2 == 1|true|false (½·m₀·υ² = {Ekw:1} MeV is the classical value)}.",
        "III. Momentum p = γ·m₀·υ = γ·{b}·m₀c²/c = {p:1} MeV/c → III is {if:s3 == 1|true|false (m₀·υ = {pw:1} MeV/c is the classical value)}.",
      ],
      de: [
        "γ = 1 / √(1 − {b}²) = {g:4}. I. Gesamtenergie E = γ·m₀c² = {Et:1} MeV → I ist {if:s1 == 1|richtig|falsch (klassisches ½mυ² addiert)}.",
        "II. Kinetische Energie E<sub>k</sub> = (γ − 1)·m₀c² = {Ek:1} MeV → II ist {if:s2 == 1|richtig|falsch (½·m₀·υ² = {Ekw:1} MeV ist der klassische Wert)}.",
        "III. Impuls p = γ·m₀·υ = γ·{b}·m₀c²/c = {p:1} MeV/c → III ist {if:s3 == 1|richtig|falsch (m₀·υ = {pw:1} MeV/c ist der klassische Wert)}.",
      ],
    },
    "fiz12-de-broglie-parcacik-siralama": {
      tr: [
        "de Broglie: λ = h / p. {if:sc == 1|Süratler eşit → p = m·υ, λ ∝ 1/m.|{if:sc == 2|Kinetik enerjiler eşit → p = √(2·m·E<sub>k</sub>), λ ∝ 1/√m.|q·V = E<sub>k</sub> → p = √(2·m·q·V), λ ∝ 1/√(m·q).}}",
        "Kütleler (m<sub>p</sub> biriminde): elektron ≈ 1/1836, proton = nötron = 1, döteron 2, alfa 4; yükler (e biriminde): elektron 1, proton 1, döteron 1, alfa 2.",
        "Bu oranlarla λ<sub>K</sub>, λ<sub>L</sub>, λ<sub>M</sub> karşılaştırılır. (Sık yanılgı: ağır parçacığın dalga boyunu uzun sanmak.)",
      ],
      en: [
        "de Broglie: λ = h / p. {if:sc == 1|Equal speeds → p = m·υ, λ ∝ 1/m.|{if:sc == 2|Equal kinetic energies → p = √(2·m·E<sub>k</sub>), λ ∝ 1/√m.|q·V = E<sub>k</sub> → p = √(2·m·q·V), λ ∝ 1/√(m·q).}}",
        "Masses (in m<sub>p</sub>): electron ≈ 1/1836, proton = neutron = 1, deuteron 2, alpha 4; charges (in e): electron 1, proton 1, deuteron 1, alpha 2.",
        "Compare λ<sub>K</sub>, λ<sub>L</sub>, λ<sub>M</sub> with these ratios. (Common misconception: the heavier particle has the longer wavelength.)",
      ],
      de: [
        "de Broglie: λ = h / p. {if:sc == 1|Gleiche Geschwindigkeit → p = m·υ, λ ∝ 1/m.|{if:sc == 2|Gleiche kinetische Energie → p = √(2·m·E<sub>k</sub>), λ ∝ 1/√m.|q·V = E<sub>k</sub> → p = √(2·m·q·V), λ ∝ 1/√(m·q).}}",
        "Massen (in m<sub>p</sub>): Elektron ≈ 1/1836, Proton = Neutron = 1, Deuteron 2, Alpha 4; Ladungen (in e): Elektron 1, Proton 1, Deuteron 1, Alpha 2.",
        "Mit diesen Verhältnissen werden λ<sub>K</sub>, λ<sub>L</sub>, λ<sub>M</sub> verglichen. (Häufiger Irrtum: das schwerere Teilchen habe die größere Wellenlänge.)",
      ],
    },
    "fiz12-nukleer-tepkime-kutle-eksigi-enerji": {
      tr: [
        "Girenlerin kütlesi: {mX:4} + {mY:4} = {=mX+mY:4} u. Çıkanların kütlesi: {mZ:4} + {mn:4} = {=mZ+mn:4} u.",
        "Kütle eksikliği Δm = {=mX+mY:4} − {=mZ+mn:4} = {dm:4} u.",
        "Açığa çıkan enerji Q = Δm·931,5 = {dm:4} · 931,5 = {Q:3} MeV. (Sık hata: ürün tarafındaki nötronu unutmak.)",
      ],
      en: [
        "Mass of the reactants: {mX:4} + {mY:4} = {=mX+mY:4} u. Mass of the products: {mZ:4} + {mn:4} = {=mZ+mn:4} u.",
        "Mass defect Δm = {=mX+mY:4} − {=mZ+mn:4} = {dm:4} u.",
        "Energy released Q = Δm·931.5 = {dm:4} · 931.5 = {Q:3} MeV. (Common mistake: forgetting the neutron among the products.)",
      ],
      de: [
        "Masse der Ausgangsstoffe: {mX:4} + {mY:4} = {=mX+mY:4} u. Masse der Produkte: {mZ:4} + {mn:4} = {=mZ+mn:4} u.",
        "Massendefekt Δm = {=mX+mY:4} − {=mZ+mn:4} = {dm:4} u.",
        "Freiwerdende Energie Q = Δm·931,5 = {dm:4} · 931,5 = {Q:3} MeV. (Häufiger Fehler: das Neutron bei den Produkten vergessen.)",
      ],
    },
    "fiz12-x-isini-tupu-en-kisa-dalgaboyu": {
      tr: [
        "Elektron hedefe {V} keV kinetik enerjiyle çarpar. En kısa dalga boylu foton, bu enerjinin tamamı tek fotona dönüştüğünde oluşur: e·V = h·c / λ<sub>min</sub>.",
        "λ<sub>min</sub> = 1240 eV·nm / ({V}·10³ eV) = {=1.24/V:5} nm = {lam:1} pm.",
      ],
      en: [
        "The electron hits the target with a kinetic energy of {V} keV. The shortest-wavelength photon arises when all of this energy goes into a single photon: e·V = h·c / λ<sub>min</sub>.",
        "λ<sub>min</sub> = 1240 eV·nm / ({V}·10³ eV) = {=1.24/V:5} nm = {lam:1} pm.",
      ],
      de: [
        "Das Elektron trifft mit {V} keV kinetischer Energie auf. Das Photon kürzester Wellenlänge entsteht, wenn diese Energie ganz in ein Photon übergeht: e·V = h·c / λ<sub>min</sub>.",
        "λ<sub>min</sub> = 1240 eV·nm / ({V}·10³ eV) = {=1.24/V:5} nm = {lam:1} pm.",
      ],
    },
  });
})();
