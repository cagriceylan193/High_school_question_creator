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
  });

  // ---------- 2) Siyah cisim ışıması: yıldızların sıcaklık sıralaması (grafikli) ----------
  // Wien: λ_max·T = sabit. Eğrilerin yüksekliği yıldızın büyüklüğüne/uzaklığına bağlı (gözlenen şiddet).
  const LP = [300, 400, 500, 600, 750, 900];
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
  });

  // ---------- 5) Parçacıkların de Broglie dalga boyu sıralaması ----------
  // tür: 1 elektron (m = 1/1836, q = 1), 2 proton (1, 1), 3 nötron (1, 0), 4 alfa (4, 2), 5 döteron (2, 1)
  // sc 1: aynı sürat (λ ∝ 1/m), 2: aynı kinetik enerji (λ ∝ 1/√m), 3: aynı gerilimle hızlandırılmış (λ ∝ 1/√(m·q))
  const mOf = (X) => `pick(p${X}, 1 / 1836, 1, 1, 4, 2)`;
  const qOf = (X) => `pick(p${X}, 1, 1, 0, 2, 1)`;
  const lamOf = (X) => `pick(sc, 1 / ${mOf(X)}, 1 / sqrt(${mOf(X)}), 1 / sqrt(${mOf(X)} * ${qOf(X)}))`;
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
