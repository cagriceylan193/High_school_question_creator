// FİZİK · AYT elektrik ve manyetizma (4. tur kalıplar).
//   Yüklü iletken kürenin V–r grafiğinden yük taşıma işi (grafikli); karma bağlı üç sığaçta enerji sıralaması
//   (devre şekilli); eş potansiyel çizgilerinde alan, iş ve yön yargıları (şekilli); itilen yüklü kürenin
//   kazandığı sürat; düz tel + halka bileşke manyetik alanı (şekilli); akım makarasında sarım/boy/çekirdek/
//   gerilim değişimi (artar/azalır/değişmez; Maarif 2026, 11. sınıf FİZ.11.2.6); manyetik alana giren çerçeveden
//   geçen yük (şekilli; FİZ.11.2.11); akım–zaman grafiğinden öz-indüksiyon emk'sı (grafikli);
//   seri RLC devresi ve rezonans (yazılı); manyetik alanda iki parçacığın yarıçap, periyot ve dönme yönü yargıları (şekilli).
//   Potansiyel, sığaç, halka alanı, öz-indüksiyon, empedans ve yüklü parçacığın çembersel hareketi Maarif'te yok: AYT (_mufredat.js → 0).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (SI birimleriyle Coulomb potansiyeli, düğüm yük denklemi, Biot–Savart sayısal integrali, akı integrali,
// karmaşık empedans, Lorentz kuvvetiyle adım adım yörünge).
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

  // ---------- 1) Yüklü iletken kürenin V–r grafiği: yük taşıma işi (grafikli) ----------
  // Dışarıda V = V₀·R/r ; n·R'den yüzeye getirme işi W = q·(V₀ − V₀/n)
  // V–r grafiği (iletken küre): kurgular yarıçapı cm cinsinden verir, kV ekseni, P ve yüzey noktası işaretleri ekler.
  const VRV = (extra) => Object.assign({
    V0: { values: [600, 900, 1200, 1800, 2400] },
    q: { values: [2, 3, 4, 5] },
    n: { values: [2, 3, 4] },
    W: "q * V0 * (1 - 1 / n) / 1000",
    d1: "q * V0 / 1000",                  // başlangıç potansiyeli yok sayıldı
    d2: "q * V0 / n / 1000",              // yalnız başlangıç noktasının potansiyeli
    d3: "q * V0 * (1 - 1 / (n * n)) / 1000", // potansiyel 1/r² ile azalır sanıldı
    d4: "q * V0 * (n - 1) / 1000",        // potansiyel uzaklıkla artar sanıldı
  }, extra);
  const VR_GRAF = (o) => (v, f) => {
    const s = f.svg(320, 196);
    const X = (t) => 60 + (210 * t) / 4.6, Y = (u) => 154 - (130 * u) / (v.V0 * 1.2);
    const pts = [];
    for (let i = 0; i <= 100; i++) { const r = (4.6 * i) / 100; pts.push([r, r <= 1 ? v.V0 : v.V0 / r]); }
    const R = o.cm ? v.Rcm : 0;
    s.add(f.graph({
      x: 60, y: 24, w: 210, h: 130, xmax: 4.6, ymax: v.V0 * 1.2,
      xticks: [1, 2, 3, 4], yticks: [v.V0],
      fx: (x) => (o.cm ? f.n(x * R) + " cm" : x === 1 ? "R" : x + "R"),
      fy: (y) => (o.kv ? f.n(y / 1000) : f.n(y)),
      xLabel: "r", yLabel: o.kv ? "V (kV)" : "V (V)", pts,
    }));
    if (o.P) s.add(f.dashed(X(v.n), Y(v.V0 / v.n), X(v.n), 154), f.dot(X(v.n), Y(v.V0 / v.n), 3.5), f.text(X(v.n) + 12, Y(v.V0 / v.n) - 12, "P", { cls: "b", halo: true }));
    if (o.Q) s.add(f.dot(X(1), Y(v.V0), 3.5), f.text(X(1) - 12, Y(v.V0) - 12, "Q", { cls: "b", halo: true }));
    return s;
  };
  QB.add({
    id: "fiz-potansiyel-kure-vr-grafik-is",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    vars: VRV({}),
    where: [exact("W", 2), ...distinct(["W", "d1", "d2", "d3", "d4"], 2)],
    answer: "W", decimals: 2, unit: "mJ",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Yarıçapı R olan pozitif yüklü iletken bir kürenin elektriksel potansiyelinin, küre merkezine olan r uzaklığına bağlı grafiği şekildeki gibidir. +{q} μC'luk noktasal bir yük, küre merkezinden {n}R uzaklıktaki bir noktadan kürenin yüzeyine sabit süratle getiriliyor. Buna göre bu işlem için dış kuvvetin yaptığı iş kaç mJ'dür? (Potansiyel sonsuzda sıfırdır; kürenin yükünün dağılımı değişmez.)",
      "The graph shows the electric potential of a positively charged conducting sphere of radius R against the distance r from its centre. A point charge of +{q} μC is brought at constant speed from a point {n}R from the centre of the sphere to its surface. How much work does the external force do, in mJ? (The potential is zero at infinity; the charge distribution of the sphere does not change.)",
      "Das Diagramm zeigt das elektrische Potential einer positiv geladenen leitenden Kugel mit dem Radius R in Abhängigkeit vom Abstand r zum Kugelmittelpunkt. Eine Punktladung von +{q} μC wird mit konstanter Geschwindigkeit von einem Punkt im Abstand {n}R vom Mittelpunkt bis zur Kugeloberfläche gebracht. Wie viel Arbeit in mJ verrichtet die äußere Kraft? (Das Potential im Unendlichen ist null; die Ladungsverteilung der Kugel ändert sich nicht.)",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 190);
      const pts = [];
      for (let i = 0; i <= 100; i++) { const r = (4.6 * i) / 100; pts.push([r, r <= 1 ? v.V0 : v.V0 / r]); }
      s.add(f.graph({
        x: 60, y: 24, w: 210, h: 130, xmax: 4.6, ymax: v.V0 * 1.2,
        xticks: [1, 2, 3, 4], yticks: [v.V0], fx: (x) => (x === 1 ? "R" : x + "R"), fy: (y) => f.n(y),
        xLabel: "r", yLabel: "V (V)", pts,
      }));
      return s;
    },
    // Kurgular: iletken küre grafiği; Van de Graaff küresi (cm), deney küresi (P ve Q noktaları), jeneratör terminali (kV), yüklü metal top (P noktası)
    scenarios: [
      { figure: VR_GRAF({}) },
      { vars: VRV({ Rcm: { values: [4, 5, 8, 10, 12] } }), figure: VR_GRAF({ cm: true }), text: T(
        "Bir Van de Graaff makinesinin yarıçapı {Rcm} cm olan pozitif yüklü iletken küresinin elektriksel potansiyelinin, küre merkezine olan r uzaklığına bağlı grafiği şekildeki gibidir. +{q} μC'luk noktasal bir deney yükü, küre merkezinden {=n*Rcm} cm uzaktaki bir noktadan kürenin yüzeyine sabit süratle getiriliyor. Bu işlem için dış kuvvetin yaptığı iş kaç mJ'dür? (Potansiyel sonsuzda sıfırdır; kürenin yükünün dağılımı değişmez.)",
        "The graph shows the electric potential of the positively charged conducting sphere, of radius {Rcm} cm, of a Van de Graaff machine against the distance r from its centre. A +{q} μC point test charge is brought at constant speed from a point {=n*Rcm} cm from the centre of the sphere to its surface. How much work does the external force do, in mJ? (The potential is zero at infinity; the charge distribution of the sphere does not change.)",
        "Das Diagramm zeigt das elektrische Potential der positiv geladenen leitenden Kugel einer Van-de-Graaff-Maschine mit dem Radius {Rcm} cm in Abhängigkeit vom Abstand r zum Kugelmittelpunkt. Eine Punktprobeladung von +{q} μC wird mit konstanter Geschwindigkeit von einem Punkt im Abstand {=n*Rcm} cm vom Mittelpunkt bis zur Kugeloberfläche gebracht. Wie viel Arbeit in mJ verrichtet die äußere Kraft? (Das Potential im Unendlichen ist null; die Ladungsverteilung der Kugel ändert sich nicht.)") },
      { figure: VR_GRAF({ P: true, Q: true }), text: T(
        "Bir elektrostatik deneyde yarıçapı R olan pozitif yüklü iletken bir metal kürenin potansiyel–uzaklık grafiği şekildeki gibidir; küre merkezinden {n}R uzaklıkta P noktası, kürenin yüzeyinde Q noktası işaretlenmiştir. Bir öğrenci +{q} μC'lik küçük bir yükü yalıtkan bir sapla P'den Q'ya sabit süratle getiriyor. Dış kuvvetin yaptığı iş kaç mJ'dür? (Potansiyel sonsuzda sıfırdır; kürenin yükünün dağılımı değişmez.)",
        "In an electrostatics experiment the potential–distance graph of a positively charged conducting metal sphere of radius R is as shown; point P is marked at a distance {n}R from the centre and point Q on the sphere's surface. A student carries a small +{q} μC charge on an insulating handle from P to Q at constant speed. How much work does the external force do, in mJ? (The potential is zero at infinity; the charge distribution of the sphere does not change.)",
        "In einem Elektrostatikversuch ist das Potential-Abstand-Diagramm einer positiv geladenen leitenden Metallkugel mit dem Radius R abgebildet; im Abstand {n}R vom Mittelpunkt ist der Punkt P, auf der Kugeloberfläche der Punkt Q markiert. Ein Schüler trägt eine kleine Ladung von +{q} μC an einem Isoliergriff mit konstanter Geschwindigkeit von P nach Q. Wie viel Arbeit in mJ verrichtet die äußere Kraft? (Das Potential im Unendlichen ist null; die Ladungsverteilung der Kugel ändert sich nicht.)") },
      { figure: VR_GRAF({ kv: true }), text: T(
        "Bir elektrostatik jeneratörün yarıçapı R olan küresel terminali pozitif yüklenmiştir; terminalin potansiyelinin merkezden r uzaklığına bağlı grafiği şekildeki gibidir (potansiyel kV ölçekli çizilmiştir). Bir teknisyen +{q} μC'luk küçük bir yükü, terminal merkezinden {n}R uzaklıktaki bir noktadan terminalin yüzeyine sabit süratle getiriyor. Dış kuvvetin yaptığı iş kaç mJ'dür? (Potansiyel sonsuzda sıfırdır; terminalin yükünün dağılımı değişmez.)",
        "The spherical terminal of radius R of an electrostatic generator is positively charged; the graph of its potential against the distance r from the centre is as shown (the potential axis is drawn in kV). A technician brings a small +{q} μC charge at constant speed from a point {n}R from the terminal's centre to the terminal's surface. How much work does the external force do, in mJ? (The potential is zero at infinity; the charge distribution of the terminal does not change.)",
        "Die kugelförmige Elektrode mit dem Radius R eines elektrostatischen Generators ist positiv geladen; das Diagramm ihres Potentials gegen den Abstand r vom Mittelpunkt ist abgebildet (die Potentialachse ist in kV gezeichnet). Ein Techniker bringt eine kleine Ladung von +{q} μC mit konstanter Geschwindigkeit von einem Punkt im Abstand {n}R vom Mittelpunkt der Elektrode zu ihrer Oberfläche. Wie viel Arbeit in mJ verrichtet die äußere Kraft? (Das Potential im Unendlichen ist null; die Ladungsverteilung der Elektrode ändert sich nicht.)") },
      { figure: VR_GRAF({ P: true }), text: T(
        "Yarıçapı R olan, pozitif yüklenmiş metal bir topun potansiyelinin top merkezine olan r uzaklığına bağlı grafiği şekildeki gibidir; P noktası merkezden {n}R uzaklıktadır. Tavandan yalıtkan bir iple sarkıtılmış bu topun yüzeyine, +{q} μC'luk küçük bir yük P noktasından sabit süratle getiriliyor. Dış kuvvetin yaptığı iş kaç mJ'dür? (Potansiyel sonsuzda sıfırdır; topun yükünün dağılımı değişmez.)",
        "The graph shows the potential of a positively charged metal ball of radius R against the distance r from its centre; point P is {n}R from the centre. A small +{q} μC charge is brought at constant speed from P to the surface of this ball, which hangs from the ceiling on an insulating string. How much work does the external force do, in mJ? (The potential is zero at infinity; the charge distribution of the ball does not change.)",
        "Das Diagramm zeigt das Potential einer positiv geladenen Metallkugel mit dem Radius R in Abhängigkeit vom Abstand r zum Kugelmittelpunkt; der Punkt P liegt im Abstand {n}R vom Mittelpunkt. Eine kleine Ladung von +{q} μC wird mit konstanter Geschwindigkeit von P zur Oberfläche dieser Kugel gebracht, die an einem Isolierfaden von der Decke hängt. Wie viel Arbeit in mJ verrichtet die äußere Kraft? (Das Potential im Unendlichen ist null; die Ladungsverteilung der Kugel ändert sich nicht.)") },
    ],
  });

  // ---------- 2) Karma bağlı üç sığaçta enerji sıralaması (devre şekilli) ----------
  // C₁ doğrudan üretece, C₂ ile C₃ seri olarak C₁'e paralel. U = Q²/(2C) = ½·C·V².
  // Sığaç devresi şekilleri (karma enerji sıralaması): K, L–M seri kolu ile paralel; düzen ve eleman yerleri kurguya göre değişir.
  const SIGAC_KARMA = (o) => (v, f) => {
    const s = f.svg(320, 224);
    const L = o.sol || 40, R = o.sag || 280, mid = (L + R) / 2;
    const yU = o.pilUst ? 40 : 180, yA = o.pilUst ? 105 : 45, yB = o.pilUst ? 165 : 115;   // pil teli, ilk kol, ikinci kol
    const kUst = o.kUst !== false, yK = kUst ? yA : yB, yLM = kUst ? yB : yA;
    if (o.kutu) s.add(f.rect(L - 18, 20, R - L + 36, 198, "ghost", 8), f.text(R + 18, 9, o.kutu, { cls: "mut", a: "end" }));
    s.add(f.line(L, yU, L, o.pilUst ? 165 : 45), f.line(R, yU, R, o.pilUst ? 165 : 45));
    if (o.hat) s.add(f.text(R - 8, yU - 14, o.hat, { cls: "mut", a: "end" }));
    const bx1 = o.anahtar ? 150 : 120, bx2 = o.anahtar ? 230 : 200;
    const bat = () => { s.add(f.line(L, yU, o.anahtar ? L + 20 : bx1, yU), f.battery(bx1, yU, bx2, yU, f.n(v.V) + " V"), f.line(bx2, yU, R, yU));
      if (o.anahtar) s.add(f.switchClosed(L + 20, yU, L + 70, "S"), f.line(L + 70, yU, bx1, yU)); };
    const kk = () => s.add(f.kondansator(L, R, yK, "K"));
    const lm = () => s.add(f.kondansator(L, mid, yLM, "L"), f.kondansator(mid, R, yLM, "M"), f.dot(mid, yLM, 2.5));
    const sira = [[o.pilUst ? 40 : 180, bat], [yK, kk], [yLM, lm]].sort((a, b) => a[0] - b[0]);
    sira.forEach(([, g]) => g());
    return s;
  };

  QB.add({
    id: "fiz-sigac-karma-enerji-siralama",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    vars: {
      C1: { values: [1, 2, 3, 4, 6] }, C2: { values: [1, 2, 3, 4, 6] }, C3: { values: [1, 2, 3, 4, 6] },
      V: { values: [6, 12, 18, 24] },
      Qs: "V * C2 * C3 / (C2 + C3)",
      U1: "C1 * V * V / 2", U2: "Qs * Qs / (2 * C2)", U3: "Qs * Qs / (2 * C3)",
    },
    where: ["C2 != C3"],
    items: { K: "U1", L: "U2", M: "U3" },
    // yanılgı: sığası büyük olan her zaman daha çok enerji depolar
    lures: [{ K: "C1", L: "C2", M: "C3" }],
    symbol: "E",
    text: T(
      "Sığaları C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF ve C<sub>M</sub> = {C3} μF olan başlangıçta yüksüz K, L ve M sığaçları, gerilimi {V} V olan bir üretece şekildeki gibi bağlanıyor. Sığaçlar tamamen dolduğunda depoladıkları enerjiler E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
      "Initially uncharged capacitors K, L and M with capacitances C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF and C<sub>M</sub> = {C3} μF are connected to a {V} V battery as shown. When they are fully charged, how are the energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in them related?",
      "Die anfangs ungeladenen Kondensatoren K, L und M mit den Kapazitäten C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF und C<sub>M</sub> = {C3} μF werden wie abgebildet an eine Spannungsquelle mit {V} V angeschlossen. Wie verhalten sich die gespeicherten Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>, wenn die Kondensatoren vollständig geladen sind?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 210);
      const L = 40, R = 280, y1 = 45, y2 = 115, yb = 180;
      s.add(f.line(L, y1, L, yb), f.line(R, y1, R, yb));
      s.add(f.kondansator(L, R, y1, "K"));
      s.add(f.kondansator(L, 160, y2, "L"), f.kondansator(160, R, y2, "M"));
      s.add(f.line(L, yb, 120, yb), f.battery(120, yb, 200, yb, f.n(v.V) + " V"), f.line(200, yb, R, yb));
      return s;
    },
    // Kurgular: sığaçlar + üreteç, breadboard (anahtarlı), oyuncak robot yedek gücü (anahtarlı), flaş devresi, bellek yedekleme (anahtarlı)
    scenarios: [
      { figure: SIGAC_KARMA({}) },
      { figure: SIGAC_KARMA({ pilUst: true, anahtar: true, kUst: false, kutu: "breadboard" }), text: T(
        "Bir öğrenci lehimsiz devre tahtası (breadboard) üzerinde, başlangıçta yüksüz K, L ve M sığaçlarını (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) {V} V'luk bir üretece şekildeki gibi bağlıyor; devredeki S anahtarını kapatıp sığaçların dolmasını bekliyor. Sığaçlar tamamen dolduğunda depoladıkları enerjiler E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "On a solderless breadboard, a student connects initially uncharged capacitors K, L and M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) to a {V} V supply as shown, closes switch S and waits for the capacitors to charge. When they are fully charged, how are the energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in them related?",
        "Auf einem Steckbrett schließt ein Schüler die anfangs ungeladenen Kondensatoren K, L und M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) wie abgebildet an eine {V}-V-Quelle an, schließt den Schalter S und wartet, bis die Kondensatoren geladen sind. Wie verhalten sich die gespeicherten Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>, wenn die Kondensatoren vollständig geladen sind?") },
      { figure: SIGAC_KARMA({ anahtar: true, kUst: false }), text: T(
        "Bir oyuncak robotun yedek güç devresinde, başlangıçta yüksüz K, L ve M sığaçları (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) {V} V'luk bir pil yuvasına şekildeki gibi bağlanıyor ve S anahtarı kapatılıyor. Sığaçlar tamamen dolduğunda depoladıkları enerjiler E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "In the backup power circuit of a toy robot, initially uncharged capacitors K, L and M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) are connected to a {V} V battery holder as shown, and switch S is closed. When they are fully charged, how are the energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in them related?",
        "In der Notstromschaltung eines Spielzeugroboters werden die anfangs ungeladenen Kondensatoren K, L und M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) wie abgebildet an einen {V}-V-Batteriehalter angeschlossen, und der Schalter S wird geschlossen. Wie verhalten sich die gespeicherten Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>, wenn die Kondensatoren vollständig geladen sind?") },
      { figure: SIGAC_KARMA({ pilUst: true }), text: T(
        "Bir fotoğraf makinesinin flaş devresini inceleyen öğrenci, başlangıçta yüksüz K, L ve M sığaçlarının (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) {V} V'luk bir kaynağa şekildeki gibi bağlandığını görüyor. Sığaçlar tamamen dolduğunda depoladıkları enerjiler E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "A student studying a camera's flash circuit finds that initially uncharged capacitors K, L and M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) are connected to a {V} V source as shown. When they are fully charged, how are the energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in them related?",
        "Eine Schülerin untersucht die Blitzschaltung einer Kamera und stellt fest, dass die anfangs ungeladenen Kondensatoren K, L und M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) wie abgebildet an eine {V}-V-Quelle angeschlossen sind. Wie verhalten sich die gespeicherten Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>, wenn die Kondensatoren vollständig geladen sind?") },
      { figure: SIGAC_KARMA({ sol: 55, sag: 265, anahtar: true, hat: "Vcc" }), text: T(
        "Bir bilgisayar kartında bellek yedekleme devresindeki, başlangıçta yüksüz K, L ve M sığaçları (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF), kart çalışırken {V} V'luk besleme hattına şekildeki gibi bağlıdır; S anahtarı kapalıdır ve sığaçlar tamamen dolmuştur. Sığaçlar tamamen dolduğunda depoladıkları enerjiler E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
        "In the memory backup circuit on a computer board, the initially uncharged capacitors K, L and M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) are connected to the {V} V supply line as shown while the board runs; switch S is closed and the capacitors are fully charged. When they are fully charged, how are the energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> stored in them related?",
        "Im Speicher-Pufferkreis einer Computerplatine sind die anfangs ungeladenen Kondensatoren K, L und M (C<sub>K</sub> = {C1} μF, C<sub>L</sub> = {C2} μF, C<sub>M</sub> = {C3} μF) beim Betrieb wie abgebildet an die {V}-V-Versorgungsleitung angeschlossen; der Schalter S ist geschlossen und die Kondensatoren sind vollständig geladen. Wie verhalten sich die gespeicherten Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>, wenn die Kondensatoren vollständig geladen sind?") },
    ],
  });

  // ---------- 3) Eş potansiyel çizgileri: alan, iş ve yön yargıları (şekilli) ----------
  // Dört paralel eş potansiyel çizgisi; aralık d cm, ardışık fark ΔV. j ∈ {0..3} çizgi sırası (soldan).
  const Vj = (j) => `(V0 + sg * ${j} * dV)`;
  QB.add({
    id: "fiz-potansiyel-es-potansiyel-yargi",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    vars: {
      V0: { values: [10, 20, 40, 60] },
      dV: { values: [5, 10, 20] },
      sg: { values: [1, -1] },
      d: { values: [1, 2, 4, 5] },
      jK: { min: 0, max: 3 }, jM: { min: 0, max: 3 },
      yK: { values: [60, 90, 120] }, yM: { values: [75, 105, 145] },
      E: "dV / (d / 100)",
      s1: { values: [0, 1] }, q2: { values: [1, 2, 3] }, q3: { values: [0, 1] },
      Es: "if(s1 == 1, E, dV / d)",
      VK: "V0 + sg * jK * dV", VM: "V0 + sg * jM * dV",
    },
    where: ["V0 - 3 * dV > 0 or sg == 1"],
    statements: [
      {
        text: T("Elektrik alanın büyüklüğü {Es} V/m'dir.", "The magnitude of the electric field is {Es} V/m.", "Der Betrag des elektrischen Feldes beträgt {Es} V/m."),
        truth: "abs(Es - E) < 0.000001",
      },
      {
        text: T(
          "+q yükü K noktasından M noktasına götürülürken elektriksel kuvvetin yaptığı iş {if:q2 == 1|pozitiftir|{if:q2 == 2|negatiftir|sıfırdır}}.",
          "The work done by the electric force when a charge +q is moved from K to M is {if:q2 == 1|positive|{if:q2 == 2|negative|zero}}.",
          "Die Arbeit der elektrischen Kraft, wenn eine Ladung +q von K nach M gebracht wird, ist {if:q2 == 1|positiv|{if:q2 == 2|negativ|null}}.",
        ),
        truth: "if(q2 == 1, VK > VM, if(q2 == 2, VK < VM, VK == VM))",
      },
      {
        text: T(
          "Elektrik alan çizgileri {if:q3 == 1|soldan sağa|sağdan sola} doğrudur.",
          "The electric field lines point from {if:q3 == 1|left to right|right to left}.",
          "Die elektrischen Feldlinien zeigen von {if:q3 == 1|links nach rechts|rechts nach links}.",
        ),
        truth: "if(q3 == 1, sg == -1, sg == 1)",
      },
    ],
    text: T(
      "Düzgün bir elektrik alanda birbirine paralel dört eş potansiyel çizgisi ve bu çizgilerin potansiyelleri şekilde gösterilmiştir. Ardışık iki çizgi arasındaki uzaklık {d} cm'dir; K ve M bu çizgiler üzerindeki noktalardır. Buna göre,",
      "The figure shows four parallel equipotential lines in a uniform electric field and their potentials. The distance between adjacent lines is {d} cm; K and M are points on these lines. Accordingly,",
      "Die Abbildung zeigt vier parallele Äquipotentiallinien in einem homogenen elektrischen Feld und ihre Potentiale. Benachbarte Linien sind {d} cm voneinander entfernt; K und M sind Punkte auf diesen Linien. Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 180);
      const X = (j) => 60 + j * 60;
      for (let j = 0; j < 4; j++) s.add(f.dashed(X(j), 30, X(j), 160), f.text(X(j), 18, f.n(v.V0 + v.sg * j * v.dV) + " V", { cls: "mut" }));
      s.add(f.dimH(X(0), X(1), 172, f.n(v.d) + " cm", false));
      s.add(f.dot(X(v.jK), v.yK, 4), f.text(X(v.jK) - 8, v.yK - 10, "K", { cls: "b", a: "end" }));
      s.add(f.dot(X(v.jM), v.yM, 4), f.text(X(v.jM) + 8, v.yM - 10, "M", { cls: "b", a: "start" }));
      return s;
    },
    // Kurgular (yalnız v2): k1 = ana kalıp. Fizik aynı (düzgün alanda eş potansiyel yüzeyler: E = ΔV/d, W = q·(V_ilk − V_son),
    // alan potansiyelin azaldığı yöne); düzenek ve yük değişir: k2 baca gazı elektrostatik filtresi (levhalar, negatif toz),
    // k3 açık havada yere yakın atmosfer alanı (yatay yüzeyler, pozitif toz zerresi), k4 hücre zarı (mV, nm; Na⁺ iyonu),
    // k5 vakum tüpünde ızgaralar arasından geçen elektron (kinetik enerji değişimi eV ile).
    scenarios: [
      {},
      { // k2: elektrostatik filtre; 5 yüzey (j = 0 sol levha … 4 sağ levha), pl = 1 sağ levha yüksek potansiyelde
        where: [],
        vars: {
          V: { values: [12, 24, 36, 48] }, D: { values: [12, 16, 20, 24] }, pl: { values: [1, -1] },
          jK: { min: 0, max: 4 }, jM: { min: 0, max: 4 },
          yK: { values: [60, 90, 120] }, yM: { values: [75, 105, 140] },
          E: "V / (D / 100)",
          s1: { values: [0, 1] }, q2: { values: [1, 2, 3] }, q3: { values: [0, 1] },
          Es: "if(s1 == 1, E, 4 * E)",
          VK: "V * if(pl == 1, jK, 4 - jK) / 4", VM: "V * if(pl == 1, jM, 4 - jM) / 4",
        },
        text: T(
          "Bir fabrika bacasının elektrostatik filtresinde, aralarındaki uzaklık {D} cm olan iki paralel metal levha arasına {V} kV potansiyel farkı uygulanmıştır; levhalar arasındaki alan düzgündür. Şekilde levhalar ve aralarındaki eş aralıklı eş potansiyel yüzeyler potansiyelleriyle gösterilmiştir. Baca gazındaki toz parçacıkları negatif yüklenmiştir; K ve M bu yüzeyler üzerindeki noktalardır. Buna göre,",
          "In the electrostatic precipitator of a factory chimney, a potential difference of {V} kV is applied between two parallel metal plates {D} cm apart; the field between the plates is uniform. The figure shows the plates and the equally spaced equipotential surfaces between them with their potentials. The dust particles in the flue gas are negatively charged; K and M are points on these surfaces. Accordingly,",
          "Im Elektrofilter eines Fabrikschornsteins liegt zwischen zwei parallelen Metallplatten im Abstand {D} cm eine Spannung von {V} kV; das Feld zwischen den Platten ist homogen. Die Abbildung zeigt die Platten und die gleichabständigen Äquipotentialflächen dazwischen mit ihren Potentialen. Die Staubteilchen im Rauchgas sind negativ geladen; K und M sind Punkte auf diesen Flächen. Demnach gilt:",
        ),
        statements: [
          {
            text: T("Levhalar arasındaki elektrik alanın büyüklüğü {Es} kV/m'dir.", "The magnitude of the electric field between the plates is {Es} kV/m.", "Der Betrag des elektrischen Feldes zwischen den Platten beträgt {Es} kV/m."),
            truth: "s1 == 1",
          },
          {
            text: T(
              "Negatif yüklü bir toz parçacığı K noktasından M noktasına giderken elektriksel kuvvetin yaptığı iş {if:q2 == 1|pozitiftir|{if:q2 == 2|negatiftir|sıfırdır}}.",
              "The work done by the electric force on a negatively charged dust particle moving from K to M is {if:q2 == 1|positive|{if:q2 == 2|negative|zero}}.",
              "Die Arbeit der elektrischen Kraft an einem negativ geladenen Staubteilchen, das sich von K nach M bewegt, ist {if:q2 == 1|positiv|{if:q2 == 2|negativ|null}}.",
            ),
            truth: "if(q2 == 1, VM > VK, if(q2 == 2, VM < VK, VK == VM))",
          },
          {
            text: T(
              "Levhalar arasındaki elektrik alan {if:q3 == 1|soldan sağa|sağdan sola} doğrudur.",
              "The electric field between the plates points from {if:q3 == 1|left to right|right to left}.",
              "Das elektrische Feld zwischen den Platten zeigt von {if:q3 == 1|links nach rechts|rechts nach links}.",
            ),
            truth: "if(q3 == 1, pl == -1, pl == 1)",
          },
        ],
        steps: {
          tr: [
            "I. Düzgün alanda E = ΔV / d; levhalar arası tüm potansiyel farkı tüm uzaklığa bölünür: E = {V} kV / {=D/100} m = {E} kV/m. I {if:s1 == 1|doğru|yanlış (bir aralıktaki uzaklık tüm potansiyel farkıyla kullanılmış)}.",
            "II. V<sub>K</sub> = {VK} kV, V<sub>M</sub> = {VM} kV. W = q·(V<sub>K</sub> − V<sub>M</sub>) ve q negatif olduğundan iş, V<sub>M</sub> > V<sub>K</sub> iken pozitiftir → {if:VM > VK|pozitif|{if:VM < VK|negatif|sıfır}}. II {if:(q2 == 1 and VM > VK) or (q2 == 2 and VM < VK) or (q2 == 3 and VK == VM)|doğru|yanlış}.",
            "III. Alan yüksek potansiyelden düşük potansiyele, yani {if:pl == 1|sağdan sola|soldan sağa} doğrudur. III {if:(q3 == 1) == (pl == -1)|doğru|yanlış}.",
          ],
          en: [
            "I. In a uniform field E = ΔV / d; the whole potential difference is divided by the whole gap: E = {V} kV / {=D/100} m = {E} kV/m. I is {if:s1 == 1|true|false (the spacing of one interval was used with the whole potential difference)}.",
            "II. V<sub>K</sub> = {VK} kV, V<sub>M</sub> = {VM} kV. W = q·(V<sub>K</sub> − V<sub>M</sub>) and q is negative, so the work is positive when V<sub>M</sub> > V<sub>K</sub> → {if:VM > VK|positive|{if:VM < VK|negative|zero}}. II is {if:(q2 == 1 and VM > VK) or (q2 == 2 and VM < VK) or (q2 == 3 and VK == VM)|true|false}.",
            "III. The field points from high to low potential, i.e. from {if:pl == 1|right to left|left to right}. III is {if:(q3 == 1) == (pl == -1)|true|false}.",
          ],
          de: [
            "I. Im homogenen Feld gilt E = ΔV / d; die gesamte Spannung wird durch den gesamten Abstand geteilt: E = {V} kV / {=D/100} m = {E} kV/m. I ist {if:s1 == 1|richtig|falsch (der Abstand eines Intervalls wurde mit der gesamten Spannung verwendet)}.",
            "II. V<sub>K</sub> = {VK} kV, V<sub>M</sub> = {VM} kV. W = q·(V<sub>K</sub> − V<sub>M</sub>) mit negativem q, also ist die Arbeit positiv, wenn V<sub>M</sub> > V<sub>K</sub> → {if:VM > VK|positiv|{if:VM < VK|negativ|null}}. II ist {if:(q2 == 1 and VM > VK) or (q2 == 2 and VM < VK) or (q2 == 3 and VK == VM)|richtig|falsch}.",
            "III. Das Feld zeigt vom hohen zum niedrigen Potential, also von {if:pl == 1|rechts nach links|links nach rechts}. III ist {if:(q3 == 1) == (pl == -1)|richtig|falsch}.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(320, 196), X = (j) => 50 + j * 55;
          s.add(f.rect(X(0) - 8, 30, 8, 128, "obj"), f.rect(X(4), 30, 8, 128, "obj"));
          for (let j = 1; j < 4; j++) s.add(f.dashed(X(j), 30, X(j), 158));
          for (let j = 0; j <= 4; j++) s.add(f.text(X(j), 20, f.n((v.V * (v.pl === 1 ? j : 4 - j)) / 4) + " kV", { cls: "mut" }));
          s.add(f.dimH(X(0), X(4), 182, f.$("D") + " cm", false, true));
          s.add(f.dot(X(v.jK), v.yK, 4), f.text(X(v.jK) - 8, v.yK - 10, "K", { cls: "b", a: "end", halo: true }));
          s.add(f.dot(X(v.jM), v.yM, 4), f.text(X(v.jM) + 8, v.yM - 10, "M", { cls: "b", a: "start", halo: true }));
          return s;
        },
      },
      { // k3: açık havada atmosfer alanı; yatay yüzeyler yerden yukarı (j = 0 yer), potansiyel yükseklikle artar, alan aşağı
        where: [],
        vars: {
          E0: { values: [100, 120, 130, 150] }, dh: { values: [0.5, 2, 2.5] },
          jK: { min: 0, max: 3 }, jM: { min: 0, max: 3 },
          xK: { values: [70, 110, 150] }, xM: { values: [190, 230, 260] },
          dV: "E0 * dh",
          s1: { values: [0, 1] }, q2: { values: [1, 2, 3] }, q3: { values: [0, 1] },
          Es: "if(s1 == 1, E0, dV)",
          VK: "jK * dV", VM: "jM * dV",
        },
        text: T(
          "Açık ve sakin bir havada yere yakın atmosferde düzgün bir elektrik alan vardır. Şekilde yer yüzeyi ve onun üstünde, aralarındaki düşey uzaklık {dh} m olan yatay eş potansiyel yüzeyler potansiyelleriyle gösterilmiştir. K ve M bu yüzeyler üzerindeki noktalardır. Buna göre,",
          "In clear, calm weather there is a uniform electric field in the atmosphere near the ground. The figure shows the ground and, above it, horizontal equipotential surfaces {dh} m apart vertically, with their potentials. K and M are points on these surfaces. Accordingly,",
          "Bei klarem, ruhigem Wetter herrscht in der Atmosphäre in Bodennähe ein homogenes elektrisches Feld. Die Abbildung zeigt den Erdboden und darüber waagerechte Äquipotentialflächen im senkrechten Abstand {dh} m mit ihren Potentialen. K und M sind Punkte auf diesen Flächen. Demnach gilt:",
        ),
        statements: [
          {
            text: T("Yere yakın havadaki elektrik alanın büyüklüğü {Es} V/m'dir.", "The magnitude of the electric field in the air near the ground is {Es} V/m.", "Der Betrag des elektrischen Feldes in der Luft in Bodennähe beträgt {Es} V/m."),
            truth: "s1 == 1",
          },
          {
            text: T(
              "Pozitif yüklü bir toz zerresi K noktasından M noktasına taşınırken elektriksel kuvvetin yaptığı iş {if:q2 == 1|pozitiftir|{if:q2 == 2|negatiftir|sıfırdır}}.",
              "The work done by the electric force on a positively charged dust grain carried from K to M is {if:q2 == 1|positive|{if:q2 == 2|negative|zero}}.",
              "Die Arbeit der elektrischen Kraft an einem positiv geladenen Staubkorn, das von K nach M gebracht wird, ist {if:q2 == 1|positiv|{if:q2 == 2|negativ|null}}.",
            ),
            truth: "if(q2 == 1, VK > VM, if(q2 == 2, VK < VM, VK == VM))",
          },
          {
            text: T(
              "Yere yakın havadaki elektrik alan {if:q3 == 1|düşey aşağı|düşey yukarı} yönlüdür.",
              "The electric field in the air near the ground points vertically {if:q3 == 1|downwards|upwards}.",
              "Das elektrische Feld in der Luft in Bodennähe zeigt senkrecht nach {if:q3 == 1|unten|oben}.",
            ),
            truth: "q3 == 1",
          },
        ],
        steps: {
          tr: [
            "I. Ardışık iki yüzey arasındaki potansiyel farkı {dV} V, uzaklık {dh} m: E = ΔV / d = {dV} / {dh} = {E0} V/m. I {if:s1 == 1|doğru|yanlış (potansiyel farkı uzaklığa bölünmemiş)}.",
            "II. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. W = q·(V<sub>K</sub> − V<sub>M</sub>), q pozitif → {if:VK > VM|pozitif|{if:VK < VM|negatif|sıfır}}. II {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|doğru|yanlış}.",
            "III. Potansiyel yükseldikçe artıyor; alan potansiyelin azaldığı yöne, yani düşey aşağı doğrudur. III {if:q3 == 1|doğru|yanlış}.",
          ],
          en: [
            "I. The potential difference between adjacent surfaces is {dV} V over {dh} m: E = ΔV / d = {dV} / {dh} = {E0} V/m. I is {if:s1 == 1|true|false (the potential difference was not divided by the distance)}.",
            "II. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. W = q·(V<sub>K</sub> − V<sub>M</sub>), q positive → {if:VK > VM|positive|{if:VK < VM|negative|zero}}. II is {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|true|false}.",
            "III. The potential increases with height; the field points towards decreasing potential, i.e. vertically downwards. III is {if:q3 == 1|true|false}.",
          ],
          de: [
            "I. Zwischen benachbarten Flächen liegt die Spannung {dV} V auf {dh} m: E = ΔV / d = {dV} / {dh} = {E0} V/m. I ist {if:s1 == 1|richtig|falsch (die Spannung wurde nicht durch den Abstand geteilt)}.",
            "II. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. W = q·(V<sub>K</sub> − V<sub>M</sub>), q positiv → {if:VK > VM|positiv|{if:VK < VM|negativ|null}}. II ist {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|richtig|falsch}.",
            "III. Das Potential nimmt mit der Höhe zu; das Feld zeigt in Richtung abnehmenden Potentials, also senkrecht nach unten. III ist {if:q3 == 1|richtig|falsch}.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(320, 196), Y = (j) => 168 - j * 46;
          s.add(f.ground(20, 300, Y(0)));
          for (let j = 1; j < 4; j++) s.add(f.dashed(20, Y(j), 270, Y(j)));
          for (let j = 0; j < 4; j++) s.add(f.text(276, Y(j) - (j ? 0 : 10), f.n(j * v.dV) + " V", { cls: "mut", a: "start", halo: true }));
          s.add(f.dimV(36, Y(2), Y(1), f.$("dh") + " m", false, true));
          s.add(f.dot(v.xK, Y(v.jK), 4), f.text(v.xK, Y(v.jK) - 12, "K", { cls: "b", halo: true }));
          s.add(f.dot(v.xM, Y(v.jM), 4), f.text(v.xM, Y(v.jM) - 12, "M", { cls: "b", halo: true }));
          return s;
        },
      },
      { // k4: hücre zarı; j = 0 dış yüzey (0 mV) … 3 iç yüzey (−Vm); alan dıştan içe
        where: [],
        vars: {
          Vm: { values: [60, 75, 90] }, dz: { values: [5, 6, 10] },
          jK: { min: 0, max: 3 }, jM: { min: 0, max: 3 },
          yK: { values: [60, 90, 120] }, yM: { values: [75, 105, 140] },
          E6: "Vm / dz",
          s1: { values: [0, 1] }, q2: { values: [1, 2, 3] }, q3: { values: [0, 1] },
          Es: "if(s1 == 1, E6, 1000 * E6)",
          VK: "-Vm * jK / 3", VM: "-Vm * jM / 3",
        },
        text: T(
          "Bir sinir hücresinin zarı, kalınlığı {dz} nm olan ince bir yalıtkan tabakadır. Dinlenme durumunda hücrenin dışı 0 mV, içi −{Vm} mV potansiyeldedir ve zarın içindeki elektrik alan düzgün kabul edilir. Şekilde zarın içindeki eş aralıklı eş potansiyel yüzeyler potansiyelleriyle gösterilmiştir; K ve M bu yüzeyler üzerindeki noktalardır. Buna göre,",
          "The membrane of a nerve cell is a thin insulating layer {dz} nm thick. At rest the outside of the cell is at 0 mV and the inside at −{Vm} mV, and the electric field inside the membrane is taken as uniform. The figure shows equally spaced equipotential surfaces inside the membrane with their potentials; K and M are points on these surfaces. Accordingly,",
          "Die Membran einer Nervenzelle ist eine dünne isolierende Schicht der Dicke {dz} nm. Im Ruhezustand liegt das Zelläußere auf 0 mV und das Zellinnere auf −{Vm} mV; das elektrische Feld in der Membran gilt als homogen. Die Abbildung zeigt gleichabständige Äquipotentialflächen in der Membran mit ihren Potentialen; K und M sind Punkte auf diesen Flächen. Demnach gilt:",
        ),
        statements: [
          {
            text: T("Zarın içindeki elektrik alanın büyüklüğü {Es}·10<sup>6</sup> V/m'dir.", "The magnitude of the electric field inside the membrane is {Es}·10<sup>6</sup> V/m.", "Der Betrag des elektrischen Feldes in der Membran beträgt {Es}·10<sup>6</sup> V/m."),
            truth: "s1 == 1",
          },
          {
            text: T(
              "Bir Na<sup>+</sup> iyonu K noktasından M noktasına giderken elektriksel kuvvetin yaptığı iş {if:q2 == 1|pozitiftir|{if:q2 == 2|negatiftir|sıfırdır}}.",
              "The work done by the electric force on a Na<sup>+</sup> ion moving from K to M is {if:q2 == 1|positive|{if:q2 == 2|negative|zero}}.",
              "Die Arbeit der elektrischen Kraft an einem Na<sup>+</sup>-Ion, das sich von K nach M bewegt, ist {if:q2 == 1|positiv|{if:q2 == 2|negativ|null}}.",
            ),
            truth: "if(q2 == 1, VK > VM, if(q2 == 2, VK < VM, VK == VM))",
          },
          {
            text: T(
              "Zarın içindeki elektrik alan {if:q3 == 1|hücrenin dışından içine|hücrenin içinden dışına} doğrudur.",
              "The electric field inside the membrane points from the {if:q3 == 1|outside of the cell to the inside|inside of the cell to the outside}.",
              "Das elektrische Feld in der Membran zeigt vom {if:q3 == 1|Zelläußeren ins Zellinnere|Zellinneren nach außen}.",
            ),
            truth: "q3 == 1",
          },
        ],
        steps: {
          tr: [
            "I. E = ΔV / d = {=Vm/1000} V / ({dz}·10<sup>−9</sup> m) = {E6}·10<sup>6</sup> V/m. I {if:s1 == 1|doğru|yanlış (mV, V'ye çevrilmemiş)}.",
            "II. V<sub>K</sub> = {VK} mV, V<sub>M</sub> = {VM} mV. W = q·(V<sub>K</sub> − V<sub>M</sub>), Na<sup>+</sup> pozitif → {if:VK > VM|pozitif|{if:VK < VM|negatif|sıfır}}. II {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|doğru|yanlış}.",
            "III. Dış yüzey (0 mV) iç yüzeyden (−{Vm} mV) yüksek potansiyeldedir; alan potansiyelin azaldığı yöne, yani dıştan içe doğrudur. III {if:q3 == 1|doğru|yanlış}.",
          ],
          en: [
            "I. E = ΔV / d = {=Vm/1000} V / ({dz}·10<sup>−9</sup> m) = {E6}·10<sup>6</sup> V/m. I is {if:s1 == 1|true|false (mV not converted to V)}.",
            "II. V<sub>K</sub> = {VK} mV, V<sub>M</sub> = {VM} mV. W = q·(V<sub>K</sub> − V<sub>M</sub>), Na<sup>+</sup> is positive → {if:VK > VM|positive|{if:VK < VM|negative|zero}}. II is {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|true|false}.",
            "III. The outer surface (0 mV) is at a higher potential than the inner surface (−{Vm} mV); the field points towards decreasing potential, i.e. from outside to inside. III is {if:q3 == 1|true|false}.",
          ],
          de: [
            "I. E = ΔV / d = {=Vm/1000} V / ({dz}·10<sup>−9</sup> m) = {E6}·10<sup>6</sup> V/m. I ist {if:s1 == 1|richtig|falsch (mV nicht in V umgerechnet)}.",
            "II. V<sub>K</sub> = {VK} mV, V<sub>M</sub> = {VM} mV. W = q·(V<sub>K</sub> − V<sub>M</sub>), Na<sup>+</sup> ist positiv → {if:VK > VM|positiv|{if:VK < VM|negativ|null}}. II ist {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|richtig|falsch}.",
            "III. Die Außenseite (0 mV) liegt auf höherem Potential als die Innenseite (−{Vm} mV); das Feld zeigt in Richtung abnehmenden Potentials, also von außen nach innen. III ist {if:q3 == 1|richtig|falsch}.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(320, 196), X = (j) => 70 + j * 60;
          s.add(f.rect(X(0), 30, X(3) - X(0), 128, "liq2"));
          for (let y = 36; y <= 154; y += 14) s.add(f.circle(X(0) - 10, y, 4), f.circle(X(3) + 10, y, 4));
          for (let j = 0; j < 4; j++) s.add(f.dashed(X(j), 30, X(j), 158), f.text(X(j), 20, f.n((-v.Vm * j) / 3) + " mV", { cls: "mut" }));
          s.add(f.text(30, 98, f.t({ tr: "dış", en: "outside", de: "außen" }), { cls: "mut" }), f.text(290, 98, f.t({ tr: "iç", en: "inside", de: "innen" }), { cls: "mut" }));
          s.add(f.dimH(X(0), X(3), 182, f.$("dz") + " nm", false, true));
          // kenar yüzeylerde harf zar içine yazılır (baş grupları dışarıda)
          const yan = (j, d) => (j === 0 ? 1 : j === 3 ? -1 : d);
          const lab = (j, y, L, d) => s.add(f.dot(X(j), y, 4), f.text(X(j) + 8 * yan(j, d), y - 10, L, { cls: "b", a: yan(j, d) > 0 ? "start" : "end", halo: true }));
          lab(v.jK, v.yK, "K", -1);
          lab(v.jM, v.yM, "M", 1);
          return s;
        },
      },
      { // k5: vakum tüpünde ızgaralar; elektron K'den M'ye (jK < jM, soldan sağa) gidiyor; ΔEk = e·(V_M − V_K)
        vars: {
          V0: { values: [0, 300, 600] }, dV: { values: [50, 100, 200] }, sg: { values: [1, -1] },
          d: { values: [0.5, 1, 2] },
          jK: { min: 0, max: 2 }, jM: { min: 1, max: 3 },
          VK: "V0 + sg * jK * dV", VM: "V0 + sg * jM * dV",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, q3: { values: [0, 1] },
          W: "abs(VM - VK)", Ws: "if(s2 == 1, W, W + dV)",
        },
        where: ["jM > jK", "V0 - 3 * dV >= 0 or sg == 1"],
        text: T(
          "Bir vakum tüpünde birbirine paralel dört metal ızgara arasında düzgün bir elektrik alan oluşturulmuştur. Ardışık iki ızgara arasındaki uzaklık {d} cm'dir ve ızgaraların potansiyelleri şekilde gösterilmiştir. Bir elektron, ızgaraların deliklerinden geçerek K noktasından M noktasına doğru gidiyor. Buna göre,",
          "In a vacuum tube a uniform electric field is set up between four parallel metal grids. Adjacent grids are {d} cm apart, and the potentials of the grids are shown in the figure. An electron passes through the holes of the grids, moving from point K towards point M. Accordingly,",
          "In einer Vakuumröhre wird zwischen vier parallelen Metallgittern ein homogenes elektrisches Feld erzeugt. Benachbarte Gitter sind {d} cm voneinander entfernt, die Potentiale der Gitter sind in der Abbildung angegeben. Ein Elektron fliegt durch die Gitteröffnungen von Punkt K in Richtung Punkt M. Demnach gilt:",
        ),
        statements: [
          {
            text: T(
              "Elektron K'den M'ye giderken kinetik enerjisi {if:s1 == 1|artar|azalır}.",
              "As the electron moves from K to M its kinetic energy {if:s1 == 1|increases|decreases}.",
              "Auf dem Weg von K nach M {if:s1 == 1|nimmt die kinetische Energie des Elektrons zu|nimmt die kinetische Energie des Elektrons ab}.",
            ),
            truth: "if(s1 == 1, VM > VK, VM < VK)",
          },
          {
            text: T("Elektronun K ile M arasındaki kinetik enerji değişiminin büyüklüğü {Ws} eV'dir.", "The magnitude of the change in the electron's kinetic energy between K and M is {Ws} eV.", "Der Betrag der Änderung der kinetischen Energie des Elektrons zwischen K und M beträgt {Ws} eV."),
            truth: "s2 == 1",
          },
          {
            text: T(
              "Izgaralar arasındaki elektrik alan {if:q3 == 1|soldan sağa|sağdan sola} doğrudur.",
              "The electric field between the grids points from {if:q3 == 1|left to right|right to left}.",
              "Das elektrische Feld zwischen den Gittern zeigt von {if:q3 == 1|links nach rechts|rechts nach links}.",
            ),
            truth: "if(q3 == 1, sg == -1, sg == 1)",
          },
        ],
        steps: {
          tr: [
            "I. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. Elektriksel kuvvetin işi W = q·(V<sub>K</sub> − V<sub>M</sub>); q = −e olduğundan W = e·(V<sub>M</sub> − V<sub>K</sub>) = {=VM-VK} eV. Elektron yüksek potansiyele giderse hızlanır: kinetik enerji {if:VM > VK|artar|azalır}. I {if:(s1 == 1) == (VM > VK)|doğru|yanlış}.",
            "II. Kinetik enerji değişimi = iş: |ΔE<sub>k</sub>| = e·|V<sub>M</sub> − V<sub>K</sub>| = {W} eV (yalnız K ile M arasındaki ızgara aralıkları sayılır). II {if:s2 == 1|doğru|yanlış}.",
            "III. Alan potansiyelin azaldığı yöne, yani {if:sg == 1|sağdan sola|soldan sağa} doğrudur. III {if:(q3 == 1) == (sg == -1)|doğru|yanlış}.",
          ],
          en: [
            "I. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. Work of the electric force W = q·(V<sub>K</sub> − V<sub>M</sub>); with q = −e, W = e·(V<sub>M</sub> − V<sub>K</sub>) = {=VM-VK} eV. An electron speeds up when it moves to a higher potential: its kinetic energy {if:VM > VK|increases|decreases}. I is {if:(s1 == 1) == (VM > VK)|true|false}.",
            "II. Change in kinetic energy = work: |ΔE<sub>k</sub>| = e·|V<sub>M</sub> − V<sub>K</sub>| = {W} eV (only the grid gaps between K and M count). II is {if:s2 == 1|true|false}.",
            "III. The field points towards decreasing potential, i.e. from {if:sg == 1|right to left|left to right}. III is {if:(q3 == 1) == (sg == -1)|true|false}.",
          ],
          de: [
            "I. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. Arbeit der elektrischen Kraft W = q·(V<sub>K</sub> − V<sub>M</sub>); mit q = −e gilt W = e·(V<sub>M</sub> − V<sub>K</sub>) = {=VM-VK} eV. Ein Elektron wird schneller, wenn es zu höherem Potential fliegt: Seine kinetische Energie {if:VM > VK|nimmt zu|nimmt ab}. I ist {if:(s1 == 1) == (VM > VK)|richtig|falsch}.",
            "II. Änderung der kinetischen Energie = Arbeit: |ΔE<sub>k</sub>| = e·|V<sub>M</sub> − V<sub>K</sub>| = {W} eV (nur die Gitterabstände zwischen K und M zählen). II ist {if:s2 == 1|richtig|falsch}.",
            "III. Das Feld zeigt in Richtung abnehmenden Potentials, also von {if:sg == 1|rechts nach links|links nach rechts}. III ist {if:(q3 == 1) == (sg == -1)|richtig|falsch}.",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(320, 184), X = (j) => 70 + j * 62, yb = 90;
          s.add(f.rect(14, 30, 300, 120, "thin", 14));
          for (let j = 0; j < 4; j++) {
            for (let y = 38; y < 142; y += 12) if (Math.abs(y + 4 - yb) > 8) s.add(f.line(X(j), y, X(j), y + 8, "ln thick"));
            s.add(f.text(X(j), 20, f.n(v.V0 + v.sg * j * v.dV) + " V", { cls: "mut" }));
          }
          s.add(f.dashed(30, yb, 300, yb), f.dimH(X(0), X(1), 172, f.$("d") + " cm", false, true));
          s.add(f.dot(X(v.jK), yb, 4), f.text(X(v.jK) - 6, yb - 14, "K", { cls: "b", a: "end", halo: true }));
          s.add(f.dot(X(v.jM), yb, 4), f.text(X(v.jM) + 6, yb - 14, "M", { cls: "b", a: "start", halo: true }));
          s.add(f.text(38, yb + 16, "e⁻", { halo: true }));
          return s;
        },
      },
    ],
  });

  // ---------- 4) Sabit yükün ittiği küre: kazanılan sürat ----------
  // ½·m·υ² = k·Q·q·(1/r₁ − 1/r₂)
  QB.add({
    id: "fiz-potansiyel-itilen-kure-surat",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    vars: {
      Q: { values: [2, 3, 4, 5] },
      q: { values: [1, 2] },
      m: { values: [1, 2, 4, 5] },
      r1: { values: [10, 15, 20, 30] },
      kr: { values: [2, 3, 4] },
      r2: "kr * r1",
      dU: "9000000000 * Q * q / 1000000000000 * (100 / r1 - 100 / r2)",
      v: "sqrt(2 * dU / (m / 1000))",
      d1: "sqrt(2 * 9000000000 * Q * q / 1000000000000 * (100 / r1) / (m / 1000))", // sonsuza gittiği varsayıldı
      d2: "sqrt(dU / (m / 1000))",                                                  // ½ unutuldu
      d3: "sqrt(2 * 9000000000 * Q * q / 1000000000000 * (100 / r2) / (m / 1000))", // yalnız son konumun enerjisi
      d4: "sqrt(2 * 9000000000 * Q * q / 1000000000000 * (10000 / (r1 * r1) - 10000 / (r2 * r2)) / (m / 1000))", // 1/r² ile
    },
    where: ["v <= 60", ...distinct(["v", "d1", "d2", "d3", "d4"], 1)],
    answer: "v", decimals: 1, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Yalıtkan, sürtünmesiz yatay bir düzlemde +{Q} μC yüklü küçük bir küre sabitlenmiştir. Kütlesi {m} g ve yükü +{q} μC olan küçük bir küre, sabit kürenin {r1} cm uzağından serbest bırakılıyor. Hareketli küre sabit küreden {r2} cm uzaklaştığı anda sürati kaç m/s olur? (k = 9·10⁹ N·m²/C²; yer çekimi ve hava direncinin etkisi yoktur.)",
      "A small sphere with a charge of +{Q} μC is fixed on an insulating, frictionless horizontal plane. A small sphere of mass {m} g and charge +{q} μC is released {r1} cm from the fixed sphere. What is its speed, in m/s, when it is {r2} cm from the fixed sphere? (k = 9·10⁹ N·m²/C²; gravity and air resistance play no role.)",
      "Auf einer isolierenden, reibungsfreien waagerechten Ebene ist eine kleine Kugel mit der Ladung +{Q} μC befestigt. Eine kleine Kugel der Masse {m} g und der Ladung +{q} μC wird {r1} cm von der festen Kugel entfernt losgelassen. Wie groß ist ihre Geschwindigkeit in m/s, wenn sie {r2} cm von der festen Kugel entfernt ist? (k = 9·10⁹ N·m²/C²; Schwerkraft und Luftwiderstand spielen keine Rolle.)",
    ),
    // Kurgular: yatay düzlemde küre, hava rayı kızağı, yalıtkan çubukta boncuk, hava hokeyi diski, cam masada pinpon topu
    scenarios: [
      {},
      { text: T(
        "Sürtünmesi önemsiz bir hava rayının bir ucuna +{Q} μC yüklü küçük bir küre sabitlenmiştir. Kütlesi {m} g olan ve +{q} μC yük taşıyan küçük bir kızak, bu küreden {r1} cm uzakta tutulurken serbest bırakılıyor. Kızak sabit kürenin {r2} cm uzağına geldiğinde sürati kaç m/s olur? (k = 9·10⁹ N·m²/C²; ray yataydır, hava direnci yoktur.)",
        "A small sphere of charge +{Q} μC is fixed at one end of an air track whose friction is negligible. A small glider of mass {m} g carrying +{q} μC is released {r1} cm from that sphere. What is the glider's speed, in m/s, when it is {r2} cm from the fixed sphere? (k = 9·10⁹ N·m²/C²; the track is horizontal and there is no air resistance.)",
        "Am einen Ende einer nahezu reibungsfreien Luftkissenbahn ist eine kleine Kugel mit der Ladung +{Q} μC befestigt. Ein kleiner Gleiter der Masse {m} g mit der Ladung +{q} μC wird {r1} cm von dieser Kugel entfernt losgelassen. Wie groß ist seine Geschwindigkeit in m/s, wenn er {r2} cm von der festen Kugel entfernt ist? (k = 9·10⁹ N·m²/C²; die Bahn ist waagerecht, kein Luftwiderstand.)") },
      { text: T(
        "Yatay, düz ve ince bir yalıtkan çubuğun ucuna +{Q} μC yüklü bir boncuk yapıştırılmıştır. Çubuğa geçirilmiş, kütlesi {m} g ve yükü +{q} μC olan ikinci boncuk, birincinin {r1} cm yanından serbest bırakılıyor ve çubuk boyunca sürtünmesiz kayıyor. İkinci boncuk sabit boncuktan {r2} cm uzaklaştığında sürati kaç m/s olur? (k = 9·10⁹ N·m²/C²)",
        "A bead of charge +{Q} μC is glued to the end of a thin, horizontal, straight insulating rod. A second bead of mass {m} g and charge +{q} μC, threaded on the rod, is released {r1} cm from the first and slides along the rod without friction. What is the second bead's speed, in m/s, when it is {r2} cm from the fixed bead? (k = 9·10⁹ N·m²/C²)",
        "Am Ende eines dünnen, waagerechten, geraden Isolierstabs ist eine Perle mit der Ladung +{Q} μC festgeklebt. Eine zweite, auf den Stab gefädelte Perle der Masse {m} g und der Ladung +{q} μC wird {r1} cm von der ersten losgelassen und gleitet reibungsfrei am Stab entlang. Wie groß ist die Geschwindigkeit der zweiten Perle in m/s, wenn sie {r2} cm von der festen Perle entfernt ist? (k = 9·10⁹ N·m²/C²)") },
      { text: T(
        "Hava üflemeli bir hokey masasında, masaya tutturulmuş küçük bir disk +{Q} μC ile yüklenmiştir. Kütlesi {m} g ve yükü +{q} μC olan küçük bir disk, sabit diskten {r1} cm uzaktan serbest bırakılıyor ve masa üzerinde sürtünmesiz ilerliyor. Hareketli disk sabit diskten {r2} cm uzaklaştığında sürati kaç m/s olur? (k = 9·10⁹ N·m²/C²; hava direnci yoktur.)",
        "On an air-hockey table, a small disc fixed to the table carries a charge of +{Q} μC. A small disc of mass {m} g and charge +{q} μC is released {r1} cm from the fixed disc and moves across the table without friction. What is its speed, in m/s, when it is {r2} cm from the fixed disc? (k = 9·10⁹ N·m²/C²; no air resistance.)",
        "Auf einem Airhockey-Tisch ist eine kleine Scheibe fest mit +{Q} μC geladen. Eine kleine Scheibe der Masse {m} g und der Ladung +{q} μC wird {r1} cm von der festen Scheibe entfernt losgelassen und gleitet reibungsfrei über den Tisch. Wie groß ist ihre Geschwindigkeit in m/s, wenn sie {r2} cm von der festen Scheibe entfernt ist? (k = 9·10⁹ N·m²/C²; kein Luftwiderstand.)") },
      { text: T(
        "Cilalı yatay bir cam masada, yalıtkan bir kıskaçla tutulan, metal kaplı bir pinpon topu +{Q} μC yüklüdür. Aynı biçimde yüklenmiş, kütlesi {m} g ve yükü +{q} μC olan küçük bir top, kıskaçtaki topun {r1} cm yanında bırakılıyor ve masa üzerinde yuvarlanmadan kayarak uzaklaşıyor. Top, sabit toptan {r2} cm uzaklaştığında sürati kaç m/s olur? (k = 9·10⁹ N·m²/C²; sürtünme ve hava direnci önemsizdir.)",
        "On a polished horizontal glass table, a metal-coated table-tennis ball held by an insulating clamp carries +{Q} μC. A small ball of mass {m} g and charge +{q} μC is released {r1} cm from the clamped ball and slides away across the table, not rolling. What is its speed, in m/s, when it is {r2} cm from the fixed ball? (k = 9·10⁹ N·m²/C²; friction and air resistance are negligible.)",
        "Auf einer polierten waagerechten Glasplatte trägt ein von einer Isolierklemme gehaltener, metallbeschichteter Tischtennisball +{Q} μC. Ein kleiner Ball der Masse {m} g und der Ladung +{q} μC wird {r1} cm neben dem eingeklemmten Ball losgelassen und gleitet, ohne zu rollen, über die Platte davon. Wie groß ist seine Geschwindigkeit in m/s, wenn er {r2} cm vom festen Ball entfernt ist? (k = 9·10⁹ N·m²/C²; Reibung und Luftwiderstand sind vernachlässigbar.)") },
    ],
  });

  // ---------- 5) Düz tel + halka: merkezde bileşke manyetik alan (şekilli) ----------
  // Tel (merkezin solunda, d cm): B_t = 2·10⁻⁷·I₁/d ; halka: B_h = 2π·10⁻⁷·I₂/r (π = 3).
  // Tel akımı yukarı → merkezde sayfa içine; halka saat yönünde → içine, tersine → dışına.
// Kurgular için ortak şekil: düz tel + halka (tel konumu: sol | sag | alt | ust). Tel akımı "up" yönünde (soldaki telde yukarı)
  // sayılır; diğer konumlarda alan yönünü korumak için ok yönü çevrilir (O'da B yönü aynı kalır).
  const TEL_HALKA = (o) => (v, f) => {
    const dik = o.konum === "alt" || o.konum === "ust";
    const s = f.svg(300, dik ? 230 : 180);
    const R = 15 + 8 * v.r, gap = Math.max(R + 22, 3.5 * v.d);
    const cx = dik ? 170 : (o.konum === "sag" ? 110 : 190), cy = dik ? (o.konum === "alt" ? 80 : 150) : 90;
    const O = (cx2, cy2) => (o.pusula ? f.pusula(cx2, cy2, 9) + f.text(cx2 + 14, cy2 + 14, "O", { a: "start" }) : f.dot(cx2, cy2, 3) + f.text(cx2 + 8, cy2 + 10, "O", { a: "start" }));
    if (!dik) {
      const gp = Math.max(R + 25, 10 * v.d / 1.2), xw = o.konum === "sag" ? cx + gp : cx - gp;
      const yukari = o.konum === "sag" ? !v.up : !!v.up;
      s.add(f.line(xw, 10, xw, 170, "ln thick"), yukari ? f.arrow(xw, 110, xw, 70, "acc", 9) : f.arrow(xw, 70, xw, 110, "acc", 9), f.text(o.konum === "sag" ? xw - 8 : xw + 8, 30, f.n(v.I1) + " A", { a: o.konum === "sag" ? "end" : "start", cls: "mut" }));
      s.add(f.circle(cx, cy, R, "ln"), O(cx, cy));
      s.add(v.cw ? f.arrow(cx - 8, cy - R, cx + 8, cy - R, "acc", 8) : f.arrow(cx + 8, cy - R, cx - 8, cy - R, "acc", 8), f.text(o.konum === "sag" ? cx - R - 6 : cx + R + 6, cy - R, f.n(v.I2) + " A", { a: o.konum === "sag" ? "end" : "start", cls: "mut" }));
      s.add(f.dimH(Math.min(xw, cx), Math.max(xw, cx), cy + R + 18, f.n(v.d) + " cm", true));
    } else {
      const yw = o.konum === "alt" ? cy + gap : cy - gap;
      const sola = o.konum === "alt" ? !!v.up : !v.up;
      s.add(o.konum === "alt" ? f.ground(20, 280, yw + 3) : f.tavan(20, 280, yw - 7) + f.line(60, yw - 7, 60, yw, "thin") + f.line(240, yw - 7, 240, yw, "thin"), f.line(20, yw, 280, yw, "ln thick"), sola ? f.arrow(cx + 20, yw, cx - 20, yw, "acc", 9) : f.arrow(cx - 20, yw, cx + 20, yw, "acc", 9), f.text(28, o.konum === "alt" ? yw - 14 : yw + 14, f.n(v.I1) + " A", { a: "start", cls: "mut" }));
      s.add(f.circle(cx, cy, R, "ln"), O(cx, cy));
      s.add(v.cw ? f.arrow(cx - 8, cy - R, cx + 8, cy - R, "acc", 8) : f.arrow(cx + 8, cy - R, cx - 8, cy - R, "acc", 8), f.text(cx + R + 6, cy - R, f.n(v.I2) + " A", { a: "start", cls: "mut" }));
      s.add(f.dimV(cx - R - 30, Math.min(cy, yw), Math.max(cy, yw), f.n(v.d) + " cm", true));
    }
    return s;
  };

  QB.add({
    id: "fiz-manyetik-tel-halka-merkez-bileske",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
    vars: {
      I1: { values: [5, 10, 15, 20, 30] },
      I2: { values: [1, 2, 3, 4, 5] },
      d: { values: [5, 10, 15, 20] },
      r: { values: [2, 3, 4, 5, 6] },
      up: { values: [0, 1] }, cw: { values: [0, 1] },
      Bt: "2 * I1 / (d / 100) / 10",
      Bh: "6 * I2 / (r / 100) / 10",
      same: "if(up == cw, 1, 0)",
      B: "if(same == 1, Bt + Bh, abs(Bt - Bh))",
      d1: "if(same == 1, abs(Bt - Bh), Bt + Bh)",          // yönler ters değerlendirildi
      d2: "if(same == 1, Bt + Bh / 3, abs(Bt - Bh / 3))",  // halka düz tel gibi (π yok)
      d3: "Bh",                                          // yalnız halkanın alanı
      d4: "Bt",                                          // yalnız telin alanı
    },
    where: ["r < d", "abs(Bt - Bh) > 0.5", "abs(Bt - Bh / 3) > 0.5", ...distinct(["B", "d1", "d2", "d3", "d4"], 1)],
    answer: "B", decimals: 1, unit: "μT",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Sayfa düzlemindeki çok uzun düz telden {I1} A, yarıçapı {r} cm olan tek sarımlı çembersel halkadan {I2} A akım şekildeki yönlerde geçiyor. Tel, halkanın O merkezinden {d} cm uzaktadır. Buna göre O noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dır? (Düz tel için B = 2·10⁻⁷·I/d, halkanın merkezinde B = 2π·10⁻⁷·I/r; π = 3.)",
      "A current of {I1} A flows in a very long straight wire and {I2} A in a single circular loop of radius {r} cm, both in the plane of the page, in the directions shown. The wire is {d} cm from the centre O of the loop. What is the magnitude of the resultant magnetic field at O, in μT? (Straight wire: B = 2·10⁻⁷·I/d; centre of a loop: B = 2π·10⁻⁷·I/r; π = 3.)",
      "In einem sehr langen geraden Draht fließt der Strom {I1} A, in einer kreisförmigen Leiterschleife mit dem Radius {r} cm der Strom {I2} A, beide in der Zeichenebene und in den abgebildeten Richtungen. Der Draht ist {d} cm vom Mittelpunkt O der Schleife entfernt. Wie groß ist das resultierende Magnetfeld in O in μT? (Gerader Draht: B = 2·10⁻⁷·I/d; Mitte einer Schleife: B = 2π·10⁻⁷·I/r; π = 3.)",
    ),
    figure: (v, f) => {
      const s = f.svg(300, 180);
      const cx = 190, cy = 90, R = 15 + 8 * v.r, xw = cx - Math.max(R + 25, 10 * v.d / 1.2);
      s.add(f.line(xw, 10, xw, 170, "ln thick"));
      s.add(v.up ? f.arrow(xw, 110, xw, 70, "acc", 9) : f.arrow(xw, 70, xw, 110, "acc", 9), f.text(xw + 8, 30, f.n(v.I1) + " A", { a: "start", cls: "mut" }));
      s.add(f.circle(cx, cy, R, "ln"), f.dot(cx, cy, 3), f.text(cx + 8, cy + 10, "O", { a: "start" }));
      // halka üzerinde yön oku (üst noktada)
      s.add(v.cw ? f.arrow(cx - 8, cy - R, cx + 8, cy - R, "acc", 8) : f.arrow(cx + 8, cy - R, cx - 8, cy - R, "acc", 8));
      s.add(f.text(cx + R + 6, cy - R, f.n(v.I2) + " A", { a: "start", cls: "mut" }));
      s.add(f.dimH(xw, cx, cy + R + 18, f.n(v.d) + " cm", true));
      return s;
    },
    scenarios: [
      {}, // 1: ana kalıp
      { figure: TEL_HALKA({ konum: "sag" }), text: T(
        "Bir laboratuvar masasında, uzun ve düz bir iletkenin sol yanına tek sarımlı çembersel bir halka konmuştur. İletkenden {I1} A, yarıçapı {r} cm olan halkadan {I2} A akım şekildeki yönlerde akmaktadır; iletkenin halka merkezine olan uzaklığı {d} cm'dir. Buna göre halkanın O merkezindeki bileşke manyetik alanın büyüklüğü kaç μT'dır? (Düz tel için B = 2·10⁻⁷·I/d, halkanın merkezinde B = 2π·10⁻⁷·I/r; π = 3.)",
        "A single circular loop has been placed on a laboratory table just to the left of a long straight conductor. Currents of {I1} A (conductor) and {I2} A (loop of radius {r} cm) flow in the directions shown, and the conductor is {d} cm from the loop's centre. What is the magnitude of the resultant magnetic field at O, in μT? (Straight wire: B = 2·10⁻⁷·I/d; centre of a loop: B = 2π·10⁻⁷·I/r; π = 3.)",
        "Auf einem Labortisch liegt direkt links neben einem langen geraden Leiter eine kreisförmige Leiterschleife. Die Ströme {I1} A (Leiter) und {I2} A (Schleife mit dem Radius {r} cm) fließen in den abgebildeten Richtungen; der Leiter ist {d} cm vom Mittelpunkt der Schleife entfernt. Wie groß ist das resultierende Magnetfeld in O in μT? (Gerader Draht: B = 2·10⁻⁷·I/d; Mitte einer Schleife: B = 2π·10⁻⁷·I/r; π = 3.)") },
      { figure: TEL_HALKA({ konum: "alt" }), text: T(
        "Zemine yatay döşenmiş çok uzun bir kablodan {I1} A akım geçerken, kablonun hemen üstünde sayfa düzleminde duran yarıçapı {r} cm olan tek sarımlı bir halkadan {I2} A akım şekildeki yönlerde geçmektedir. Kablo, halkanın O merkezinden {d} cm uzaktadır. O noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dır? (Düz tel için B = 2·10⁻⁷·I/d, halkanın merkezinde B = 2π·10⁻⁷·I/r; π = 3.)",
        "A current of {I1} A flows in a very long cable laid horizontally on the ground, and {I2} A flows in a single loop of radius {r} cm lying in the plane of the page just above the cable, in the directions shown. The cable is {d} cm from the centre O of the loop. What is the magnitude of the resultant magnetic field at O, in μT? (Straight wire: B = 2·10⁻⁷·I/d; centre of a loop: B = 2π·10⁻⁷·I/r; π = 3.)",
        "Durch ein sehr langes, waagerecht am Boden verlegtes Kabel fließen {I1} A, durch eine Schleife mit dem Radius {r} cm, die in der Zeichenebene knapp darüber liegt, fließen {I2} A in den abgebildeten Richtungen. Das Kabel ist {d} cm vom Mittelpunkt O der Schleife entfernt. Wie groß ist das resultierende Magnetfeld in O in μT? (Gerader Draht: B = 2·10⁻⁷·I/d; Mitte einer Schleife: B = 2π·10⁻⁷·I/r; π = 3.)") },
      { figure: TEL_HALKA({ konum: "ust" }), text: T(
        "Tavandan geçen çok uzun yatay bir iletkenden {I1} A akım geçmektedir. İletkenin altında, sayfa düzleminde tek sarımlı çembersel bir tel halka vardır; halkanın yarıçapı {r} cm ve içinden geçen akım {I2} A'dir (yönler şekilde). İletken, halkanın O merkezinden {d} cm yukarıdadır. O noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dır? (Düz tel için B = 2·10⁻⁷·I/d, halkanın merkezinde B = 2π·10⁻⁷·I/r; π = 3.)",
        "A current of {I1} A flows in a very long horizontal conductor running along the ceiling. Below it, in the plane of the page, there is a single circular wire loop of radius {r} cm carrying {I2} A (directions in the figure). The conductor is {d} cm above the centre O of the loop. What is the magnitude of the resultant magnetic field at O, in μT? (Straight wire: B = 2·10⁻⁷·I/d; centre of a loop: B = 2π·10⁻⁷·I/r; π = 3.)",
        "Durch einen sehr langen waagerechten Leiter an der Decke fließen {I1} A. Darunter liegt in der Zeichenebene eine kreisförmige Drahtschleife mit dem Radius {r} cm und dem Strom {I2} A (Richtungen in der Abbildung). Der Leiter liegt {d} cm über dem Mittelpunkt O der Schleife. Wie groß ist das resultierende Magnetfeld in O in μT? (Gerader Draht: B = 2·10⁻⁷·I/d; Mitte einer Schleife: B = 2π·10⁻⁷·I/r; π = 3.)") },
      { figure: TEL_HALKA({ konum: "sol", pusula: true }), text: T(
        "Bir öğrenci, uzun düz bir telin sağına çembersel tek sarımlı bir halka koyup halkanın O merkezine küçük bir manyetik alan sensörü yerleştiriyor. Telden {I1} A, yarıçapı {r} cm olan halkadan {I2} A akım şekildeki yönlerde geçerken tel sensöre {d} cm uzaktadır. Sensörün ölçeceği bileşke manyetik alanın büyüklüğü kaç μT olur? (Düz tel için B = 2·10⁻⁷·I/d, halkanın merkezinde B = 2π·10⁻⁷·I/r; π = 3.)",
        "A student puts a single circular loop to the right of a long straight wire and places a small magnetic-field sensor at the centre O of the loop. With {I1} A in the wire and {I2} A in the loop of radius {r} cm, in the directions shown, the wire is {d} cm from the sensor. What magnitude of resultant magnetic field, in μT, will the sensor measure? (Straight wire: B = 2·10⁻⁷·I/d; centre of a loop: B = 2π·10⁻⁷·I/r; π = 3.)",
        "Eine Schülerin legt rechts neben einen langen geraden Draht eine kreisförmige Schleife und setzt in den Mittelpunkt O einen kleinen Magnetfeldsensor. Bei {I1} A im Draht und {I2} A in der Schleife mit dem Radius {r} cm in den abgebildeten Richtungen ist der Draht {d} cm vom Sensor entfernt. Welches resultierende Magnetfeld in μT misst der Sensor? (Gerader Draht: B = 2·10⁻⁷·I/d; Mitte einer Schleife: B = 2π·10⁻⁷·I/r; π = 3.)") },
    ],
  });

  // ---------- 6) Akım makarası: değişikliklerde akım, alan ve güç ----------
  // Makara ideal bir üretece bağlı; telin direnci uzunlukla orantılı. B = μ·N·I/ℓ.
  // sc 1: aynı telden ekleme ile sarım 2 katı (ℓ aynı) ; 2: sarım sayısı aynı, makara boyu 2 katı ;
  //     3: yumuşak demir çekirdek ; 4: üreteç gerilimi 2 katı ; 5: telin yarısı çıkarılıp sarım yarıya (ℓ aynı).
  QB.add({
    id: "fiz11-manyetik-makara-degisiklik-degisim",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    outcome: "FİZ.11.2.6", beceri: ["FBAB10"],
    vars: {
      sc: { min: 1, max: 5 },
      N: { values: [200, 300, 400, 500] },
      V: { values: [6, 9, 12] },
      nN: "pick(sc, 2, 1, 1, 1, 0.5)",   // sarım oranı
      nL: "pick(sc, 1, 2, 1, 1, 1)",     // boy oranı
      nR: "pick(sc, 2, 1, 1, 1, 0.5)",   // direnç oranı (tel uzunluğu)
      nV: "if(sc == 4, 2, 1)",
      nM: "if(sc == 3, 200, 1)",         // çekirdeğin bağıl geçirgenliği
      I2: "nV / nR", B2: "nM * nN * I2 / nL", P2: "nV * I2",
    },
    changes: [
      { label: T("Makaradan geçen akım", "Current through the solenoid", "Strom durch die Spule"), before: "1", after: "I2" },
      { label: T("Makaranın içindeki manyetik alan", "Magnetic field inside the solenoid", "Magnetfeld im Inneren der Spule"), before: "1", after: "B2" },
      { label: T("Üretecin verdiği güç", "Power delivered by the source", "Von der Quelle abgegebene Leistung"), before: "1", after: "P2" },
    ],
    text: T(
      "Yalıtılmış bakır telden yapılmış {N} sarımlı, hava çekirdekli bir akım makarası, iç direnci önemsiz {V} V'luk bir üretece bağlıdır; devrenin direnci yalnız makaranın telinden kaynaklanmaktadır. " +
        "{if:sc == 1|Aynı cins telden ek tel kullanılarak sarım sayısı {=2*N} yapılıyor; makaranın boyu ve yarıçapı değişmiyor.|}{if:sc == 2|Sarım sayısı ve tel değişmeden sarımlar aralanarak makaranın boyu 2 katına çıkarılıyor.|}{if:sc == 3|Makaranın içine yumuşak demirden bir çekirdek yerleştiriliyor.|}{if:sc == 4|Üreteç, iç direnci önemsiz {=2*V} V'luk bir üreteçle değiştiriliyor.|}{if:sc == 5|Telin yarısı sökülüp çıkarılıyor; kalan telle aynı boyda ve yarıçapta {=N/2} sarımlı bir makara yapılıyor.|}" +
        " Buna göre makaradan geçen akım, makaranın içindeki manyetik alan ve üretecin verdiği güç nasıl değişir?",
      "A solenoid of {N} turns of insulated copper wire with an air core is connected to a {V} V source of negligible internal resistance; the only resistance in the circuit is that of the solenoid's wire. " +
        "{if:sc == 1|Using extra wire of the same kind, the number of turns is increased to {=2*N}; the length and radius of the solenoid do not change.|}{if:sc == 2|With the same turns and wire, the turns are spread out so that the length of the solenoid doubles.|}{if:sc == 3|A soft-iron core is placed inside the solenoid.|}{if:sc == 4|The source is replaced by a {=2*V} V source of negligible internal resistance.|}{if:sc == 5|Half of the wire is unwound and removed; the remaining wire is used to make a solenoid of the same length and radius with {=N/2} turns.|}" +
        " How do the current through the solenoid, the magnetic field inside it and the power delivered by the source change?",
      "Eine Spule mit {N} Windungen aus isoliertem Kupferdraht und Luftkern ist an eine Spannungsquelle von {V} V mit vernachlässigbarem Innenwiderstand angeschlossen; der einzige Widerstand im Stromkreis ist der Draht der Spule. " +
        "{if:sc == 1|Mit zusätzlichem Draht derselben Art wird die Windungszahl auf {=2*N} erhöht; Länge und Radius der Spule bleiben gleich.|}{if:sc == 2|Bei gleicher Windungszahl und gleichem Draht werden die Windungen auseinandergezogen, sodass sich die Länge der Spule verdoppelt.|}{if:sc == 3|In die Spule wird ein Kern aus Weicheisen gesteckt.|}{if:sc == 4|Die Quelle wird durch eine Quelle mit {=2*V} V und vernachlässigbarem Innenwiderstand ersetzt.|}{if:sc == 5|Die Hälfte des Drahtes wird abgewickelt und entfernt; mit dem Rest wird eine Spule gleicher Länge und gleichen Radius mit {=N/2} Windungen gewickelt.|}" +
        " Wie ändern sich der Strom durch die Spule, das Magnetfeld in ihrem Inneren und die von der Quelle abgegebene Leistung?",
    ),
    // Kurgular: gerilim kaynağındaki makara (ana), akım kaynağındaki makara, paralel teller, rayda çubuk, manyetik alanda parçacık. Her kurgu 5 değişiklik durumu (sc) taşır.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: sabit akım kaynağı: alan, uç gerilimi, ısıl güç
        vars: { sc: { min: 1, max: 5 }, N: { values: [200, 300, 400, 500] }, I: { values: [1, 2, 3] }, nN: "pick(sc, 2, 1, 1, 1, 0.5)", nL: "pick(sc, 1, 2, 1, 1, 1)", nM: "if(sc == 3, 200, 1)", nR: "pick(sc, 2, 1, 1, 0.5, 0.5)", B2: "nM * nN / nL", U2: "nR", P2: "nR" },
        changes: [
          { label: T("Makaranın içindeki manyetik alan", "Magnetic field inside the solenoid", "Magnetfeld im Inneren der Spule"), before: "1", after: "B2" },
          { label: T("Makaranın uçları arasındaki gerilim", "Voltage across the solenoid", "Spannung an der Spule"), before: "1", after: "U2" },
          { label: T("Makarada ısıya dönüşen güç", "Power dissipated as heat in the solenoid", "In der Spule in Wärme umgesetzte Leistung"), before: "1", after: "P2" },
        ],
        text: T(
          "Yalıtılmış bakır telden yapılmış {N} sarımlı, hava çekirdekli bir akım makarası, sabit {I} A akım veren bir akım kaynağına bağlıdır; devrenin direnci yalnız makaranın telinden kaynaklanmaktadır. " +
            "{if:sc == 1|Aynı cins telden ek tel kullanılarak sarım sayısı {=2*N} yapılıyor; makaranın boyu ve yarıçapı değişmiyor.|}{if:sc == 2|Sarım sayısı ve tel değişmeden sarımlar aralanarak makaranın boyu 2 katına çıkarılıyor.|}{if:sc == 3|Makaranın içine yumuşak demirden bir çekirdek yerleştiriliyor.|}{if:sc == 4|Makara, aynı uzunlukta fakat 2 kat kesit alanlı (daha kalın) bakır telle, aynı sarım sayısı, boy ve yarıçapta yeniden sarılıyor.|}{if:sc == 5|Telin yarısı sökülüp çıkarılıyor; kalan telle aynı boyda ve yarıçapta {=N/2} sarımlı bir makara yapılıyor.|}" +
            " Buna göre makaranın içindeki manyetik alan, makaranın uçları arasındaki gerilim ve makarada ısıya dönüşen güç nasıl değişir?",
          "A solenoid of {N} turns of insulated copper wire with an air core is connected to a current source that supplies a constant {I} A; the only resistance in the circuit is that of the solenoid's wire. " +
            "{if:sc == 1|Using extra wire of the same kind, the number of turns is increased to {=2*N}; the length and radius of the solenoid do not change.|}{if:sc == 2|With the same turns and wire, the turns are spread out so that the length of the solenoid doubles.|}{if:sc == 3|A soft-iron core is placed inside the solenoid.|}{if:sc == 4|The solenoid is rewound with copper wire of the same length but twice the cross-section (thicker), with the same number of turns, length and radius.|}{if:sc == 5|Half of the wire is unwound and removed; the remaining wire is used to make a solenoid of the same length and radius with {=N/2} turns.|}" +
            " How do the magnetic field inside the solenoid, the voltage across it and the power dissipated as heat in it change?",
          "Eine Spule mit {N} Windungen aus isoliertem Kupferdraht und Luftkern ist an eine Stromquelle angeschlossen, die konstant {I} A liefert; der einzige Widerstand im Kreis ist der Draht der Spule. " +
            "{if:sc == 1|Mit zusätzlichem Draht derselben Art wird die Windungszahl auf {=2*N} erhöht; Länge und Radius der Spule bleiben gleich.|}{if:sc == 2|Bei gleicher Windungszahl und gleichem Draht werden die Windungen auseinandergezogen, sodass sich die Länge der Spule verdoppelt.|}{if:sc == 3|In die Spule wird ein Kern aus Weicheisen gesteckt.|}{if:sc == 4|Die Spule wird mit Kupferdraht gleicher Länge, aber doppeltem Querschnitt (dicker) neu gewickelt, mit gleicher Windungszahl, Länge und gleichem Radius.|}{if:sc == 5|Die Hälfte des Drahtes wird abgewickelt und entfernt; mit dem Rest wird eine Spule gleicher Länge und gleichen Radius mit {=N/2} Windungen gewickelt.|}" +
            " Wie ändern sich das Magnetfeld im Inneren der Spule, die Spannung an ihr und die in ihr in Wärme umgesetzte Leistung?"),
        steps: {
          tr: ["Akım sabit (I = {I} A). Alan B = μ·N·I / ℓ; gerilim U = I·R; güç P = I²·R; direnç R = ρ·(tel boyu) / (kesit alanı).", "{if:sc == 1|Tel 2 kat uzun → R 2 kat; N 2 kat → B 2 kat. U ve P artar.|}{if:sc == 2|R aynı; ℓ 2 kat → B yarıya iner. U ve P aynı.|}{if:sc == 3|R aynı; demirin geçirgenliği çok büyük → B artar. U ve P aynı.|}{if:sc == 4|N ve ℓ aynı → B aynı; kesit 2 kat → R yarıya iner. U ve P azalır.|}{if:sc == 5|N yarı → B yarıya iner; tel yarı → R yarıya iner. B, U ve P azalır.|}", "Akım kaynağında akım sabit kaldığından gerilim direnç değişimini izler (gerilim kaynağındakinin tersi)."],
          en: ["The current is fixed (I = {I} A). Field B = μ·N·I / ℓ; voltage U = I·R; power P = I²·R; resistance R = ρ·(wire length) / (cross-section).", "{if:sc == 1|Wire twice as long → R doubles; N doubles → B doubles. U and P increase.|}{if:sc == 2|R unchanged; ℓ doubles → B halves. U and P unchanged.|}{if:sc == 3|R unchanged; iron's permeability is far larger → B increases. U and P unchanged.|}{if:sc == 4|N and ℓ unchanged → B unchanged; cross-section doubles → R halves. U and P decrease.|}{if:sc == 5|N halves → B halves; wire halves → R halves. B, U and P decrease.|}", "With a current source the current stays fixed, so the voltage follows the change in resistance (the opposite of a voltage source)."],
          de: ["Der Strom ist fest (I = {I} A). Feld B = μ·N·I / ℓ; Spannung U = I·R; Leistung P = I²·R; Widerstand R = ρ·(Drahtlänge) / (Querschnitt).", "{if:sc == 1|Draht doppelt so lang → R verdoppelt; N verdoppelt → B verdoppelt. U und P steigen.|}{if:sc == 2|R gleich; ℓ verdoppelt → B halbiert. U und P gleich.|}{if:sc == 3|R gleich; Eisen hat eine viel größere Permeabilität → B steigt. U und P gleich.|}{if:sc == 4|N und ℓ gleich → B gleich; Querschnitt verdoppelt → R halbiert. U und P sinken.|}{if:sc == 5|N halbiert → B halbiert; Draht halbiert → R halbiert. B, U und P sinken.|}", "Bei einer Stromquelle bleibt der Strom fest, die Spannung folgt also der Widerstandsänderung (umgekehrt wie bei einer Spannungsquelle)."],
        },
      },
      { // 3: iki paralel telin karşılıklı alanları ve kuvveti
        vars: { sc: { min: 1, max: 5 }, IK: { values: [2, 4, 5, 10] }, IL: { values: [3, 6, 8] }, d: { values: [5, 10, 20] }, nK: "pick(sc, 2, 1, 3, 1, 0.5)", nL: "pick(sc, 1, 1, 1, 2, 2)", nd: "pick(sc, 1, 2, 3, 1, 1)", Bk: "nK / nd", Bl: "nL / nd", Fm: "nK * nL / nd" },
        changes: [
          { label: T("K telinin L telinin bulunduğu yerde oluşturduğu alan", "Field of wire K at the position of wire L", "Feld von Draht K am Ort von Draht L"), before: "1", after: "Bk" },
          { label: T("L telinin K telinin bulunduğu yerde oluşturduğu alan", "Field of wire L at the position of wire K", "Feld von Draht L am Ort von Draht K"), before: "1", after: "Bl" },
          { label: T("Tellerin birim uzunluğundaki karşılıklı kuvvet", "Mutual force per unit length of the wires", "Gegenseitige Kraft pro Länge der Drähte"), before: "1", after: "Fm" },
        ],
        text: T(
          "Çok uzun, birbirine paralel K ve L tellerinden {IK} A ve {IL} A akımlar geçiyor; teller arası uzaklık {d} cm'dir. " +
            "{if:sc == 1|K telinin akımı iki katına çıkarılıyor.|}{if:sc == 2|Teller arasındaki uzaklık iki katına çıkarılıyor.|}{if:sc == 3|K telinin akımı üç katına çıkarılıyor ve teller arasındaki uzaklık da üç katına çıkarılıyor.|}{if:sc == 4|L telinin akımı iki katına çıkarılıyor.|}{if:sc == 5|K telinin akımı yarıya indiriliyor, L telinin akımı iki katına çıkarılıyor.|}" +
            " Buna göre K telinin L'nin bulunduğu yerde oluşturduğu alan, L telinin K'nin bulunduğu yerde oluşturduğu alan ve tellerin birim uzunluğundaki karşılıklı kuvvet nasıl değişir?",
          "Two very long parallel wires K and L carry currents of {IK} A and {IL} A and are {d} cm apart. " +
            "{if:sc == 1|The current in K is doubled.|}{if:sc == 2|The distance between the wires is doubled.|}{if:sc == 3|The current in K is tripled and the distance between the wires is also tripled.|}{if:sc == 4|The current in L is doubled.|}{if:sc == 5|The current in K is halved and the current in L is doubled.|}" +
            " How do the field of K at the position of L, the field of L at the position of K and the mutual force per unit length of the wires change?",
          "Zwei sehr lange parallele Drähte K und L führen Ströme von {IK} A und {IL} A und sind {d} cm voneinander entfernt. " +
            "{if:sc == 1|Der Strom in K wird verdoppelt.|}{if:sc == 2|Der Abstand der Drähte wird verdoppelt.|}{if:sc == 3|Der Strom in K wird verdreifacht und der Abstand der Drähte ebenfalls verdreifacht.|}{if:sc == 4|Der Strom in L wird verdoppelt.|}{if:sc == 5|Der Strom in K wird halbiert, der Strom in L verdoppelt.|}" +
            " Wie ändern sich das Feld von K am Ort von L, das Feld von L am Ort von K und die gegenseitige Kraft pro Länge der Drähte?"),
        steps: {
          tr: ["B<sub>K</sub> (L'de) = 2·10<sup>−7</sup>·I<sub>K</sub> / d, B<sub>L</sub> (K'de) = 2·10<sup>−7</sup>·I<sub>L</sub> / d; birim boydaki kuvvet F = 2·10<sup>−7</sup>·I<sub>K</sub>·I<sub>L</sub> / d (etki–tepki: iki telde eşit).", "{if:sc == 1|I<sub>K</sub> 2 kat → B<sub>K</sub> 2 kat; B<sub>L</sub> aynı; F 2 kat.|}{if:sc == 2|d 2 kat → B<sub>K</sub>, B<sub>L</sub> ve F yarıya iner.|}{if:sc == 3|I<sub>K</sub> / d aynı → B<sub>K</sub> aynı; d 3 kat → B<sub>L</sub> azalır; F = I<sub>K</sub>·I<sub>L</sub> / d aynı.|}{if:sc == 4|I<sub>L</sub> 2 kat → B<sub>L</sub> 2 kat; B<sub>K</sub> aynı; F 2 kat.|}{if:sc == 5|I<sub>K</sub> yarı → B<sub>K</sub> azalır; I<sub>L</sub> 2 kat → B<sub>L</sub> artar; F = I<sub>K</sub>·I<sub>L</sub> / d aynı.|}"],
          en: ["B<sub>K</sub> (at L) = 2·10<sup>−7</sup>·I<sub>K</sub> / d, B<sub>L</sub> (at K) = 2·10<sup>−7</sup>·I<sub>L</sub> / d; force per unit length F = 2·10<sup>−7</sup>·I<sub>K</sub>·I<sub>L</sub> / d (action–reaction: equal on both wires).", "{if:sc == 1|I<sub>K</sub> doubles → B<sub>K</sub> doubles; B<sub>L</sub> unchanged; F doubles.|}{if:sc == 2|d doubles → B<sub>K</sub>, B<sub>L</sub> and F halve.|}{if:sc == 3|I<sub>K</sub> / d unchanged → B<sub>K</sub> unchanged; d triples → B<sub>L</sub> decreases; F = I<sub>K</sub>·I<sub>L</sub> / d unchanged.|}{if:sc == 4|I<sub>L</sub> doubles → B<sub>L</sub> doubles; B<sub>K</sub> unchanged; F doubles.|}{if:sc == 5|I<sub>K</sub> halves → B<sub>K</sub> decreases; I<sub>L</sub> doubles → B<sub>L</sub> increases; F = I<sub>K</sub>·I<sub>L</sub> / d unchanged.|}"],
          de: ["B<sub>K</sub> (bei L) = 2·10<sup>−7</sup>·I<sub>K</sub> / d, B<sub>L</sub> (bei K) = 2·10<sup>−7</sup>·I<sub>L</sub> / d; Kraft pro Länge F = 2·10<sup>−7</sup>·I<sub>K</sub>·I<sub>L</sub> / d (Wechselwirkung: auf beide Drähte gleich).", "{if:sc == 1|I<sub>K</sub> verdoppelt → B<sub>K</sub> verdoppelt; B<sub>L</sub> gleich; F verdoppelt.|}{if:sc == 2|d verdoppelt → B<sub>K</sub>, B<sub>L</sub> und F halbieren sich.|}{if:sc == 3|I<sub>K</sub> / d gleich → B<sub>K</sub> gleich; d verdreifacht → B<sub>L</sub> sinkt; F = I<sub>K</sub>·I<sub>L</sub> / d gleich.|}{if:sc == 4|I<sub>L</sub> verdoppelt → B<sub>L</sub> verdoppelt; B<sub>K</sub> gleich; F verdoppelt.|}{if:sc == 5|I<sub>K</sub> halbiert → B<sub>K</sub> sinkt; I<sub>L</sub> verdoppelt → B<sub>L</sub> steigt; F = I<sub>K</sub>·I<sub>L</sub> / d gleich.|}"],
        },
      },
      { // 4: rayda kayan çubuk: emk, akım, kuvvet
        vars: { sc: { min: 1, max: 5 }, B: { values: [0.2, 0.5, 1] }, L: { values: [0.5, 1, 2] }, v: { values: [2, 4, 5] }, R: { values: [2, 4, 5] }, nB: "pick(sc, 1, 1, 1, 1, 1)", nLx: "pick(sc, 1, 1, 2, 1, 1)", nv: "pick(sc, 2, 1, 1, 2, 1)", nR: "pick(sc, 1, 2, 2, 2, 0.5)", E2: "nB * nLx * nv", I2: "nB * nLx * nv / nR", F2: "nB * nB * nLx * nLx * nv / nR" },
        changes: [
          { label: T("Çubuğun uçları arasındaki emk", "Emf between the ends of the rod", "Spannung zwischen den Stabenden"), before: "1", after: "E2" },
          { label: T("Devreden geçen akım", "Current in the circuit", "Strom im Kreis"), before: "1", after: "I2" },
          { label: T("Çubuğu sabit hızda tutmak için gereken kuvvet", "Force needed to keep the rod at constant speed", "Kraft für konstante Geschwindigkeit des Stabes"), before: "1", after: "F2" },
        ],
        text: T(
          "Büyüklüğü {B} T olan düzgün manyetik alana dik konumdaki iki ray arasına {R} Ω'luk bir direnç bağlanmıştır. Rayları dik kesen {L} m uzunluğundaki iletken bir çubuk {v} m/s sabit süratle kaydırılıyor (çubuk ve raylarda direnç ve sürtünme yok). " +
            "{if:sc == 1|Çubuğun sürati iki katına çıkarılıyor.|}{if:sc == 2|Dirençle aynı cinsten ikinci bir direnç ilk dirence seri bağlanarak devrenin direnci iki katına çıkarılıyor.|}{if:sc == 3|Raylar iki kat açılıp çubuk iki kat uzun bir çubukla değiştiriliyor ve devrenin direnci iki katına çıkarılıyor.|}{if:sc == 4|Çubuğun sürati iki katına, devrenin direnci de iki katına çıkarılıyor.|}{if:sc == 5|Dirençle aynı cinsten ikinci bir direnç ilk dirence paralel bağlanarak devrenin direnci yarıya indiriliyor.|}" +
            " Buna göre çubuğun uçları arasındaki emk, devreden geçen akım ve çubuğu sabit hızda tutmak için gereken kuvvet nasıl değişir?",
          "A {R} Ω resistor joins two rails lying perpendicular to a uniform magnetic field of {B} T. A conducting rod {L} m long, perpendicular to the rails, slides along them at a constant {v} m/s (no resistance or friction in rod and rails). " +
            "{if:sc == 1|The speed of the rod is doubled.|}{if:sc == 2|A second resistor of the same kind is connected in series with the first, doubling the resistance of the circuit.|}{if:sc == 3|The rails are moved twice as far apart, the rod is replaced by one twice as long, and the resistance of the circuit is doubled.|}{if:sc == 4|The speed of the rod is doubled and the resistance of the circuit is also doubled.|}{if:sc == 5|A second resistor of the same kind is connected in parallel with the first, halving the resistance of the circuit.|}" +
            " How do the emf between the ends of the rod, the current in the circuit and the force needed to keep the rod at constant speed change?",
          "Zwischen zwei Schienen, die senkrecht zu einem homogenen Magnetfeld von {B} T liegen, ist ein Widerstand von {R} Ω geschaltet. Ein {L} m langer Leiterstab, der die Schienen senkrecht verbindet, gleitet mit konstant {v} m/s darauf (kein Widerstand und keine Reibung in Stab und Schienen). " +
            "{if:sc == 1|Die Geschwindigkeit des Stabes wird verdoppelt.|}{if:sc == 2|Ein zweiter gleichartiger Widerstand wird in Reihe zum ersten geschaltet, sodass sich der Widerstand des Kreises verdoppelt.|}{if:sc == 3|Die Schienen werden doppelt so weit auseinandergesetzt, der Stab durch einen doppelt so langen ersetzt, und der Widerstand des Kreises verdoppelt sich.|}{if:sc == 4|Die Geschwindigkeit des Stabes wird verdoppelt und der Widerstand des Kreises ebenfalls verdoppelt.|}{if:sc == 5|Ein zweiter gleichartiger Widerstand wird parallel zum ersten geschaltet, sodass sich der Widerstand des Kreises halbiert.|}" +
            " Wie ändern sich die Spannung zwischen den Stabenden, der Strom im Kreis und die Kraft, die nötig ist, um den Stab mit konstanter Geschwindigkeit zu halten?"),
        steps: {
          tr: ["ε = B·L·v, I = ε / R, F = B·I·L = B²·L²·v / R.", "{if:sc == 1|v 2 kat → ε 2 kat, I 2 kat, F 2 kat.|}{if:sc == 2|R 2 kat → ε aynı, I yarıya iner, F yarıya iner.|}{if:sc == 3|L 2 kat → ε 2 kat; R 2 kat → I = ε / R aynı; F = B²L²v / R: 4 / 2 = 2 kat.|}{if:sc == 4|v 2 kat → ε 2 kat; R 2 kat → I aynı; F = B²L²v / R: 2 / 2 = aynı.|}{if:sc == 5|R yarıya iner → ε aynı, I 2 kat, F 2 kat.|}"],
          en: ["ε = B·L·v, I = ε / R, F = B·I·L = B²·L²·v / R.", "{if:sc == 1|v doubles → ε doubles, I doubles, F doubles.|}{if:sc == 2|R doubles → ε unchanged, I halves, F halves.|}{if:sc == 3|L doubles → ε doubles; R doubles → I = ε / R unchanged; F = B²L²v / R: 4 / 2 = doubles.|}{if:sc == 4|v doubles → ε doubles; R doubles → I unchanged; F = B²L²v / R: 2 / 2 = unchanged.|}{if:sc == 5|R halves → ε unchanged, I doubles, F doubles.|}"],
          de: ["ε = B·L·v, I = ε / R, F = B·I·L = B²·L²·v / R.", "{if:sc == 1|v verdoppelt → ε, I und F verdoppeln sich.|}{if:sc == 2|R verdoppelt → ε gleich, I und F halbieren sich.|}{if:sc == 3|L verdoppelt → ε verdoppelt; R verdoppelt → I = ε / R gleich; F = B²L²v / R: 4 / 2 = verdoppelt.|}{if:sc == 4|v verdoppelt → ε verdoppelt; R verdoppelt → I gleich; F = B²L²v / R: 2 / 2 = gleich.|}{if:sc == 5|R halbiert → ε gleich, I und F verdoppeln sich.|}"],
        },
      },
      { // 5: manyetik alanda dairesel hareket: yarıçap, periyot, kinetik enerji
        vars: { sc: { min: 1, max: 5 }, v: { values: [2, 4, 5] }, B: { values: [0.1, 0.2, 0.5] }, nm: "pick(sc, 1, 1, 4, 1, 2)", nq: "1", nv: "pick(sc, 2, 1, 0.5, 2, 1)", nB: "pick(sc, 1, 2, 1, 2, 2)", r2: "nm * nv / (nq * nB)", T2: "nm / (nq * nB)", K2: "nm * nv * nv" },
        changes: [
          { label: T("Yörünge yarıçapı", "Radius of the orbit", "Bahnradius"), before: "1", after: "r2" },
          { label: T("Dönme periyodu", "Period of revolution", "Umlaufdauer"), before: "1", after: "T2" },
          { label: T("Kinetik enerji", "Kinetic energy", "Kinetische Energie"), before: "1", after: "K2" },
        ],
        text: T(
          "Yüklü bir parçacık, büyüklüğü {B} T olan düzgün manyetik alana alanın çizgilerine dik olarak {v} · 10<sup>6</sup> m/s süratle giriyor ve çembersel yörüngede dönüyor. " +
            "{if:sc == 1|Parçacık aynı alana iki katı sürate sahip olarak gönderiliyor.|}{if:sc == 2|Alanın büyüklüğü iki katına çıkarılıyor.|}{if:sc == 3|Kütlesi dört katı olan, aynı yüke sahip bir parçacık, yarı sürate sahip olarak gönderiliyor.|}{if:sc == 4|Parçacık iki katı sürate sahip olarak, büyüklüğü iki katına çıkarılmış alana gönderiliyor.|}{if:sc == 5|Kütlesi iki katı olan, aynı yüke sahip bir parçacık, aynı sürate sahip olarak, büyüklüğü iki katına çıkarılmış alana gönderiliyor.|}" +
            " Buna göre yörünge yarıçapı, dönme periyodu ve kinetik enerji nasıl değişir?",
          "A charged particle enters a uniform magnetic field of {B} T perpendicular to the field lines at {v} · 10<sup>6</sup> m/s and moves on a circular path. " +
            "{if:sc == 1|The particle is sent into the same field at twice the speed.|}{if:sc == 2|The magnitude of the field is doubled.|}{if:sc == 3|A particle of four times the mass and the same charge is sent in at half the speed.|}{if:sc == 4|The particle is sent in at twice the speed into a field whose magnitude has been doubled.|}{if:sc == 5|A particle of twice the mass and the same charge is sent in at the same speed into a field whose magnitude has been doubled.|}" +
            " How do the radius of the path, the period of revolution and the kinetic energy change?",
          "Ein geladenes Teilchen tritt senkrecht zu den Feldlinien mit {v} · 10<sup>6</sup> m/s in ein homogenes Magnetfeld von {B} T ein und bewegt sich auf einer Kreisbahn. " +
            "{if:sc == 1|Das Teilchen wird mit doppelter Geschwindigkeit in dasselbe Feld geschossen.|}{if:sc == 2|Das Feld wird verdoppelt.|}{if:sc == 3|Ein Teilchen mit vierfacher Masse und gleicher Ladung wird mit halber Geschwindigkeit hineingeschossen.|}{if:sc == 4|Das Teilchen wird mit doppelter Geschwindigkeit in ein verdoppeltes Feld geschossen.|}{if:sc == 5|Ein Teilchen mit doppelter Masse und gleicher Ladung wird mit gleicher Geschwindigkeit in ein verdoppeltes Feld geschossen.|}" +
            " Wie ändern sich der Bahnradius, die Umlaufdauer und die kinetische Energie?"),
        steps: {
          tr: ["Manyetik kuvvet merkezcil kuvvettir: r = m·v / (q·B), T = 2π·m / (q·B) (süratten bağımsız), K = ½·m·v².", "{if:sc == 1|v 2 kat → r 2 kat, T aynı, K 4 kat.|}{if:sc == 2|B 2 kat → r yarıya, T yarıya iner, K aynı.|}{if:sc == 3|m 4 kat, v yarı → r = m·v 2 kat artar; T ∝ m 4 kat artar; K = m·v² : 4 · ¼ = aynı.|}{if:sc == 4|v 2 kat, B 2 kat → r aynı; T yarıya iner; K 4 kat artar.|}{if:sc == 5|m 2 kat, B 2 kat → r aynı; T aynı; K = ½·m·v² 2 kat artar.|}"],
          en: ["The magnetic force provides the centripetal force: r = m·v / (q·B), T = 2π·m / (q·B) (independent of speed), K = ½·m·v².", "{if:sc == 1|v doubles → r doubles, T unchanged, K four times.|}{if:sc == 2|B doubles → r halves, T halves, K unchanged.|}{if:sc == 3|m four times, v half → r ∝ m·v doubles; T ∝ m is four times; K ∝ m·v²: 4 · ¼ = unchanged.|}{if:sc == 4|v doubles, B doubles → r unchanged; T halves; K four times.|}{if:sc == 5|m doubles, B doubles → r unchanged; T unchanged; K = ½·m·v² doubles.|}"],
          de: ["Die magnetische Kraft liefert die Zentripetalkraft: r = m·v / (q·B), T = 2π·m / (q·B) (unabhängig von der Geschwindigkeit), K = ½·m·v².", "{if:sc == 1|v verdoppelt → r verdoppelt, T gleich, K vierfach.|}{if:sc == 2|B verdoppelt → r und T halbieren sich, K gleich.|}{if:sc == 3|m vierfach, v halb → r ∝ m·v verdoppelt; T ∝ m vierfach; K ∝ m·v²: 4 · ¼ = gleich.|}{if:sc == 4|v verdoppelt, B verdoppelt → r gleich; T halbiert; K vierfach.|}{if:sc == 5|m verdoppelt, B verdoppelt → r gleich; T gleich; K = ½·m·v² verdoppelt.|}"],
        },
      },
    ],
  });

  // ---------- 7) Manyetik alana giren çerçeveden geçen yük (şekilli) ----------
  // q = ΔΦ / R = B·a·b / R ; süratten bağımsız.
  QB.add({
    id: "fiz11-induksiyon-cerceve-alana-giris-yuk",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
    outcome: "FİZ.11.2.11", beceri: ["FBAB10"],
    vars: {
      B: { values: [0.2, 0.4, 0.5, 0.8] },
      a: { values: [10, 20, 30] },
      b: { values: [10, 20, 40] },
      R: { values: [0.5, 1, 2, 4] },
      v: { values: [2, 4, 5] },
      q: "B * a * b / (10 * R)",
      d1: "B * (a / 100) * v / R * 1000",  // akım (A) mC sanıldı
      d2: "B * a * b / R",                // cm² → m² çevrilmedi
      d3: "2 * B * a * b / (10 * R)",     // giriş ve çıkış birlikte sayıldı
      d4: "B * a * b * v / (10 * R)",     // süratle çarpıldı
    },
    where: [exact("q", 1), "q >= 1", ...distinct(["q", "d1", "d2", "d3", "d4"], 1)],
    answer: "q", decimals: 1, unit: "mC",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kenarları {a} cm ve {b} cm olan dikdörtgen biçimli tek sarımlı iletken bir çerçevenin direnci {R} Ω'dur. Çerçeve, sayfa düzlemine dik ve büyüklüğü {B} T olan düzgün manyetik alanın bulunduğu bölgeye şekildeki gibi {v} m/s sabit süratle giriyor. Çerçeve alana tamamen girene kadar çerçevenin herhangi bir kesitinden geçen toplam yük kaç mC'dur?",
      "A rectangular single-turn conducting frame with sides {a} cm and {b} cm has a resistance of {R} Ω. It enters, as shown, a region of uniform magnetic field of {B} T perpendicular to the page at a constant speed of {v} m/s. What total charge passes through any cross-section of the frame until it is completely inside the field, in mC?",
      "Ein rechteckiger Leiterrahmen mit einer Windung und den Seitenlängen {a} cm und {b} cm hat den Widerstand {R} Ω. Er fährt wie abgebildet mit der konstanten Geschwindigkeit {v} m/s in ein Gebiet mit einem homogenen Magnetfeld von {B} T senkrecht zur Zeichenebene. Welche Ladung in mC fließt insgesamt durch einen Querschnitt des Rahmens, bis er ganz im Feld ist?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, f.dimHalo ? 184 : 170);
      const x0 = 170, k = 2.5, w = v.b * (f.dimHalo ? k : 1.98), h = v.a * (f.dimHalo ? k : 3.08), y0 = 85 - h / 2; // v2: iki kenar aynı ölçekte
      s.add(f.rect(x0, 10, 150, 150, "ghost"));
      s.add(f.alanDik(x0 + 15, 320, 25, 160, 30));
      s.add(f.text(x0 + 75, f.dimHalo ? 174 : 166, "B = " + f.n(v.B) + " T", { cls: "mut" }));
      const xf = x0 - w - 18;
      s.add(f.rect(xf, y0, w, h, "ln"), f.arrow(xf + w / 2 - 20, y0 - 10, xf + w / 2 + 20, y0 - 10, "acc", 8), f.text(xf + w / 2, y0 - 22, f.n(v.v) + " m/s", { cls: "mut" }));
      s.add(f.text(xf - 6, y0 + h / 2, f.n(v.a) + " cm", { cls: "mut", a: "end", size: 11 }), f.text(xf + w / 2, y0 + h + 12, f.n(v.b) + " cm", { cls: "mut", size: 11 }));
      return s;
    },
    // Kurgular: giriş / çıkış / düşey giriş / sönen alan / kısmen giriş; istenen yük, R ya da B. Hepsi q = ΔΦ / R (sürate bağlı değil).
    scenarios: [
      {}, // 1: ana kalıp (yatay giriş, yük istenir)
      { // 2: alandan çıkış, ters soru: direnç
        vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, a: { values: [10, 20, 30] }, b: { values: [10, 20, 40] }, R: { values: [0.5, 1, 2, 4] }, v: { values: [2, 4, 5] }, q: "B * a * b / (10 * R)" },
        where: [exact("q", 1), "q >= 1", ...distinct(["R", "2 * R", "R / 2", "10 * R", "R / 10"], 1)],
        answer: "R", unit: "Ω", decimals: 1,
        distractors: ["2 * R", "R / 2", "10 * R", "R / 10"],
        text: T(
          "Kenarları {a} cm ve {b} cm olan dikdörtgen biçimli tek sarımlı iletken bir çerçeve, sayfa düzlemine dik ve büyüklüğü {B} T olan düzgün manyetik alanın içinden {v} m/s sabit süratle çıkarılıyor. Çerçeve alandan tamamen çıkana kadar çerçevenin bir kesitinden toplam {q} mC yük geçtiğine göre çerçevenin direnci kaç Ω'dur?",
          "A single-turn rectangular conducting frame with sides {a} cm and {b} cm is pulled out of a region of uniform magnetic field of {B} T perpendicular to the page at a constant speed of {v} m/s. A total charge of {q} mC passes through a cross-section of the frame until it has left the field completely. What is the resistance of the frame, in Ω?",
          "Ein rechteckiger Leiterrahmen mit einer Windung und den Seitenlängen {a} cm und {b} cm wird mit der konstanten Geschwindigkeit {v} m/s aus einem homogenen Magnetfeld von {B} T senkrecht zur Zeichenebene herausgezogen. Bis er das Feld ganz verlassen hat, fließt insgesamt die Ladung {q} mC durch einen Querschnitt des Rahmens. Wie groß ist der Widerstand des Rahmens in Ω?"),
        figure: (v, f) => {
          const s = f.svg(330, 184);
          const k = 2.5, w = v.b * k, h = v.a * k, y0 = 85 - h / 2, x0 = 10, xr = x0 + 150 - 0.45 * w;
          s.add(f.rect(x0, 10, 150, 150, "ghost"), f.alanDik(x0 + 15, xr - 10, 25, 160, 30));
          s.add(f.text(x0 + 75, 174, "B = " + f.n(v.B) + " T", { cls: "mut" }));
          s.add(f.rect(xr, y0, w, h, "ln"), f.arrow(225, 30, 275, 30, "acc", 8), f.text(250, 16, f.n(v.v) + " m/s", { cls: "mut" }));
          s.add(f.text(275, 125, "a = " + f.n(v.a) + " cm", { cls: "mut", size: 11 }), f.text(275, 145, "b = " + f.n(v.b) + " cm", { cls: "mut", size: 11 }));
          return s;
        },
        steps: {
          tr: ["Çerçeve alandan çıkarken içinden geçen akı Φ = B·A değerinden 0'a düşer; A = {=a/100} · {=b/100} = {=a*b/10000} m² → ΔΦ = {B} · {=a*b/10000} = {=B*a*b/10000} Wb.", "Geçen yük q = ΔΦ / R (sürate bağlı değil) olduğundan R = ΔΦ / q.", "q = {q} mC = {=q/1000} C → R = {=B*a*b/10000} / {=q/1000} = {R} Ω."],
          en: ["As the frame leaves the field the flux falls from Φ = B·A to 0; A = {=a/100} · {=b/100} = {=a*b/10000} m² → ΔΦ = {B} · {=a*b/10000} = {=B*a*b/10000} Wb.", "The charge is q = ΔΦ / R (independent of the speed), so R = ΔΦ / q.", "q = {q} mC = {=q/1000} C → R = {=B*a*b/10000} / {=q/1000} = {R} Ω."],
          de: ["Beim Verlassen des Feldes sinkt der Fluss von Φ = B·A auf 0; A = {=a/100} · {=b/100} = {=a*b/10000} m² → ΔΦ = {B} · {=a*b/10000} = {=B*a*b/10000} Wb.", "Die Ladung ist q = ΔΦ / R (unabhängig von der Geschwindigkeit), also R = ΔΦ / q.", "q = {q} mC = {=q/1000} C → R = {=B*a*b/10000} / {=q/1000} = {R} Ω."],
        },
      },
      { // 3: yukarıdan düşey giriş, ters soru: manyetik alan
        vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, a: { values: [10, 20, 30] }, b: { values: [10, 20, 40] }, R: { values: [0.5, 1, 2, 4] }, v: { values: [2, 4, 5] }, q: "B * a * b / (10 * R)" },
        where: [exact("q", 1), "q >= 1", ...distinct(["B", "2 * B", "5 * B", "10 * B", "B / 2"], 1)],
        answer: "B", unit: "T", decimals: 1,
        distractors: ["2 * B", "5 * B", "10 * B", "B / 2"],
        text: T(
          "Yatay kenarı {a} cm, düşey kenarı {b} cm olan tek sarımlı iletken bir çerçevenin direnci {R} Ω'dur. Çerçeve, altındaki sayfa düzlemine dik düzgün manyetik alan bölgesine şekildeki gibi {v} m/s sabit süratle düşey olarak iniyor. Çerçeve alana tamamen girene kadar bir kesitinden toplam {q} mC yük geçtiğine göre alanın büyüklüğü kaç T'dır?",
          "A single-turn conducting frame has a horizontal side of {a} cm, a vertical side of {b} cm and a resistance of {R} Ω. As shown, it moves vertically downwards at a constant {v} m/s into a region of uniform magnetic field perpendicular to the page below it. A total charge of {q} mC passes through a cross-section until the frame is completely inside the field. What is the magnitude of the field, in T?",
          "Ein Leiterrahmen mit einer Windung hat eine waagerechte Seite von {a} cm, eine senkrechte Seite von {b} cm und den Widerstand {R} Ω. Er sinkt wie abgebildet mit der konstanten Geschwindigkeit {v} m/s senkrecht nach unten in ein homogenes Magnetfeld senkrecht zur Zeichenebene. Bis der Rahmen ganz im Feld ist, fließt insgesamt die Ladung {q} mC durch einen Querschnitt. Wie groß ist das Magnetfeld in T?"),
        figure: (v, f) => {
          const s = f.svg(330, 170);
          const k = 1.6, w = v.a * k, h = v.b * k, x0 = 150 - w / 2;
          s.add(f.rect(10, 95, 310, 65, "ghost"), f.alanDik(25, 310, 105, 155, 30), f.text(280, 88, "B", { cls: "mut" }));
          s.add(f.rect(x0, 85 - h - 4, w, h, "ln"), f.arrow(x0 + w + 20, 20, x0 + w + 20, 60, "acc", 8), f.text(x0 + w + 30, 40, f.n(v.v) + " m/s", { cls: "mut", a: "start" }));
          s.add(f.text(x0 - 6, 85 - h / 2 - 4, f.n(v.b) + " cm", { cls: "mut", a: "end", size: 11 }), f.text(x0 + w / 2, 84 - h - 12, f.n(v.a) + " cm", { cls: "mut", size: 11 }));
          return s;
        },
        steps: {
          tr: ["Çerçeve alana girerken akı 0'dan Φ = B·A'ya çıkar: A = {=a/100} · {=b/100} = {=a*b/10000} m².", "q = ΔΦ / R = B·A / R olduğundan B = q·R / A (sürate bağlı değil).", "q = {q} mC = {=q/1000} C → B = {=q/1000} · {R} / {=a*b/10000} = {B} T."],
          en: ["As the frame enters, the flux rises from 0 to Φ = B·A: A = {=a/100} · {=b/100} = {=a*b/10000} m².", "Since q = ΔΦ / R = B·A / R, we get B = q·R / A (independent of the speed).", "q = {q} mC = {=q/1000} C → B = {=q/1000} · {R} / {=a*b/10000} = {B} T."],
          de: ["Beim Eintreten steigt der Fluss von 0 auf Φ = B·A: A = {=a/100} · {=b/100} = {=a*b/10000} m².", "Wegen q = ΔΦ / R = B·A / R gilt B = q·R / A (unabhängig von der Geschwindigkeit).", "q = {q} mC = {=q/1000} C → B = {=q/1000} · {R} / {=a*b/10000} = {B} T."],
        },
      },
      { // 4: durgun kare halka, alan sıfıra iner
        vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, a: { values: [10, 20, 30] }, R: { values: [0.5, 1, 2, 4] }, q: "B * a * a / (10 * R)" },
        where: [exact("q", 1), "q >= 1", ...distinct(["q", "2 * q", "q / 2", "10 * q", "q / 10"], 1)],
        answer: "q", unit: "mC", decimals: 1,
        distractors: ["2 * q", "q / 2", "10 * q", "q / 10"],
        text: T(
          "Kenar uzunluğu {a} cm ve direnci {R} Ω olan kare biçimli tek sarımlı bir tel halka, sayfa düzlemine dik duran düzgün bir manyetik alanın içinde hareketsiz durmaktadır. Alanın büyüklüğü {B} T'dan sıfıra kadar düzgün biçimde azaltılırken halkanın bir kesitinden geçen toplam yük kaç mC olur?",
          "A square single-turn wire loop of side {a} cm and resistance {R} Ω sits at rest in a uniform magnetic field perpendicular to its plane. While the field is reduced steadily from {B} T to zero, what total charge passes through a cross-section of the loop, in mC?",
          "Eine quadratische Drahtschleife mit einer Windung, Seitenlänge {a} cm und Widerstand {R} Ω ruht in einem homogenen Magnetfeld senkrecht zu ihrer Ebene. Das Feld wird gleichmäßig von {B} T auf null verringert. Welche Ladung in mC fließt insgesamt durch einen Querschnitt der Schleife?"),
        figure: (v, f) => {
          const s = f.svg(330, 170);
          const w = 40 + v.a * 2.5, x1 = 130 - w / 2, y1 = 85 - w / 2;
          s.add(f.rect(x1, y1, w, w, "ln"), f.alanDik(x1 + 12, x1 + w - 6, y1 + 12, y1 + w - 6, 24));
          s.add(f.text(260, 70, "B = " + f.n(v.B) + " T → 0", { cls: "mut" }), f.text(260, 95, "a = " + f.n(v.a) + " cm", { cls: "mut", size: 11 }));
          return s;
        },
        steps: {
          tr: ["Halka duruyor; akı alanın azalmasıyla değişir: A = ({=a/100})² = {=a*a/10000} m², ΔΦ = ΔB · A = {B} · {=a*a/10000} = {=B*a*a/10000} Wb.", "Geçen yük q = ΔΦ / R (azalma hızına bağlı değil).", "q = {=B*a*a/10000} / {R} = {=q/1000} C = {q} mC."],
          en: ["The loop is at rest; the flux changes because the field falls: A = ({=a/100})² = {=a*a/10000} m², ΔΦ = ΔB · A = {B} · {=a*a/10000} = {=B*a*a/10000} Wb.", "The charge is q = ΔΦ / R (independent of how fast the field falls).", "q = {=B*a*a/10000} / {R} = {=q/1000} C = {q} mC."],
          de: ["Die Schleife ruht; der Fluss ändert sich, weil das Feld abnimmt: A = ({=a/100})² = {=a*a/10000} m², ΔΦ = ΔB · A = {B} · {=a*a/10000} = {=B*a*a/10000} Wb.", "Die Ladung ist q = ΔΦ / R (unabhängig davon, wie schnell das Feld abnimmt).", "q = {=B*a*a/10000} / {R} = {=q/1000} C = {q} mC."],
        },
      },
      { // 5: çerçevenin yalnız ilk x cm'i girer
        vars: { B: { values: [0.2, 0.4, 0.5, 0.8] }, a: { values: [10, 20, 30] }, b: { values: [20, 40] }, x: { values: [5, 10, 15] }, R: { values: [0.5, 1, 2, 4] }, v: { values: [2, 4, 5] }, q: "B * a * x / (10 * R)" },
        where: ["x < b", exact("q", 1), "q >= 1", ...distinct(["q", "B * a * b / (10 * R)", "B * a * x / R", "q * x", "q / 10"], 1)],
        answer: "q", unit: "mC", decimals: 1,
        distractors: ["B * a * b / (10 * R)", "B * a * x / R", "q * x", "q / 10"],
        text: T(
          "Kenarları {a} cm ve {b} cm olan dikdörtgen biçimli tek sarımlı iletken bir çerçevenin direnci {R} Ω'dur. Çerçeve, sayfa düzlemine dik ve büyüklüğü {B} T olan düzgün manyetik alan bölgesine şekildeki gibi {v} m/s sabit süratle giriyor. Çerçevenin ön kenarı alana {x} cm girdiği anda çerçevenin bir kesitinden o ana kadar geçen toplam yük kaç mC'dur?",
          "A single-turn rectangular conducting frame with sides {a} cm and {b} cm has a resistance of {R} Ω. As shown, it enters a region of uniform magnetic field of {B} T perpendicular to the page at a constant speed of {v} m/s. At the moment its leading side is {x} cm inside the field, what total charge has passed through a cross-section of the frame so far, in mC?",
          "Ein rechteckiger Leiterrahmen mit einer Windung und den Seitenlängen {a} cm und {b} cm hat den Widerstand {R} Ω. Er fährt wie abgebildet mit der konstanten Geschwindigkeit {v} m/s in ein homogenes Magnetfeld von {B} T senkrecht zur Zeichenebene. Im Moment, in dem seine Vorderseite {x} cm im Feld ist: Welche Ladung in mC ist bis dahin durch einen Querschnitt des Rahmens geflossen?"),
        figure: (v, f) => {
          const s = f.svg(330, 186);
          const x0 = 170, k = 2.5, w = v.b * k, h = v.a * k, y0 = 85 - h / 2, xin = v.x * k;
          s.add(f.rect(x0, 10, 150, 150, "ghost"), f.alanDik(x0 + 15, 320, 25, 160, 30));
          s.add(f.text(320, 174, "B = " + f.n(v.B) + " T", { cls: "mut", a: "end" }));
          const xf = x0 + xin - w;
          s.add(f.rect(xf, y0, w, h, "ln"), f.arrow(30, 30, 80, 30, "acc", 8), f.text(55, 16, f.n(v.v) + " m/s", { cls: "mut" }));
          s.add(f.dimH(x0, x0 + xin, 168, "x = " + f.n(v.x) + " cm", true));
          s.add(f.text(20, 140, "a = " + f.n(v.a) + " cm", { cls: "mut", a: "start", size: 11 }), f.text(20, 157, "b = " + f.n(v.b) + " cm", { cls: "mut", a: "start", size: 11 }));
          return s;
        },
        steps: {
          tr: ["Alana giren kısmın alanı A' = a·x = {=a/100} · {=x/100} = {=a*x/10000} m²; o ana kadar akı değişimi ΔΦ = B·A' = {B} · {=a*x/10000} = {=B*a*x/10000} Wb.", "Geçen yük q = ΔΦ / R (sürate ve çerçevenin b kenarına bağlı değil).", "q = {=B*a*x/10000} / {R} = {=q/1000} C = {q} mC."],
          en: ["The part inside the field has area A' = a·x = {=a/100} · {=x/100} = {=a*x/10000} m²; so far ΔΦ = B·A' = {B} · {=a*x/10000} = {=B*a*x/10000} Wb.", "The charge is q = ΔΦ / R (independent of the speed and of side b).", "q = {=B*a*x/10000} / {R} = {=q/1000} C = {q} mC."],
          de: ["Der Teil im Feld hat die Fläche A' = a·x = {=a/100} · {=x/100} = {=a*x/10000} m²; bisher ΔΦ = B·A' = {B} · {=a*x/10000} = {=B*a*x/10000} Wb.", "Die Ladung ist q = ΔΦ / R (unabhängig von Geschwindigkeit und Seite b).", "q = {=B*a*x/10000} / {R} = {=q/1000} C = {q} mC."],
        },
      },
    ],
  });

  // ---------- 8) Akım–zaman grafiğinden öz-indüksiyon emk'sı (grafikli) ----------
// Kurgular için ortak şekil: akım–zaman grafiği + yanında bobin simgesi (çekirdek ve etiket kurguya göre)
  const OZIND_FIG = (o) => (v, f) => {
    const s = f.svg(390, 190);
    const ymax = Math.max(v.i1, v.i2, v.i3) * 1.25;
    s.add(f.graph({
      x: 50, y: 24, w: 200, h: 130, xmax: 3.3 * v.Tm, ymax,
      xticks: [v.Tm, 2 * v.Tm, 3 * v.Tm], yticks: [...new Set([v.i1, v.i2, v.i3].filter((x) => x > 0))], fx: (x) => f.n(x), fy: (y) => f.n(y),
      xLabel: "t (ms)", yLabel: "i (A)", pts: [[0, 0], [v.Tm, v.i1], [2 * v.Tm, v.i2], [3 * v.Tm, v.i3]],
    }));
    s.add(f.bobin(292, 60, 84, 36, 5, { akim: 1, cekirdek: !!o.cekirdek }), f.text(334, 124, o.et(v, f), { cls: "b" }));
    return s;
  };

  QB.add({
    id: "fiz-ozinduksiyon-it-grafik-emk",
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    vars: {
      L: { values: [20, 40, 50, 100, 200] },
      Tm: { values: [2, 4, 5, 10] },
      i1: { values: [2, 4, 6] },
      i2: { values: [0, 2, 4, 6, 8] },
      i3: { values: [0, 2, 4, 6] },
      j: { min: 1, max: 3 },
      di: "abs(pick(j, i1, i2 - i1, i3 - i2))",
      dio: "abs(pick(j, i2 - i1, i3 - i2, i1))",   // başka bir aralığın değişimi
      ie: "pick(j, i1, i2, i3)",                   // aralığın sonundaki akım değeri
      E: "L * di / Tm",
      d1: "L * di / 1000",          // Δt ile bölünmedi (L·ΔI)
      d2: "L * ie / Tm",            // değişim yerine akımın değeri
      d3: "L * dio / Tm",           // yanlış aralık
      d4: "L * max(i1, i2, i3) / (3 * Tm)", // tüm süre boyunca ortalama
    },
    where: ["di > 0", "i2 != i1", "i3 != i2", "d2 > 0", "d3 > 0", ...distinct(["E", "d1", "d2", "d3", "d4"], 2)],
    answer: "E", decimals: 2, unit: "V",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Öz-indüksiyon katsayısı {L} mH olan bir bobinden geçen akımın zamana bağlı grafiği şekildeki gibidir. Buna göre {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms zaman aralığında bobinde oluşan öz-indüksiyon emk'sının büyüklüğü kaç V'tur?",
      "The graph shows the current through a coil with a self-inductance of {L} mH as a function of time. What is the magnitude of the self-induced emf in the coil during the time interval {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms, in V?",
      "Das Diagramm zeigt den Strom durch eine Spule mit der Induktivität {L} mH in Abhängigkeit von der Zeit. Wie groß ist der Betrag der Selbstinduktionsspannung im Zeitintervall {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms in V?",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 190);
      const ymax = Math.max(v.i1, v.i2, v.i3) * 1.25;
      s.add(f.graph({
        x: 50, y: 24, w: 200, h: 130, xmax: 3.3 * v.Tm, ymax,
        xticks: [v.Tm, 2 * v.Tm, 3 * v.Tm], yticks: [...new Set([v.i1, v.i2, v.i3].filter((x) => x > 0))], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "t (ms)", yLabel: "i (A)", pts: [[0, 0], [v.Tm, v.i1], [2 * v.Tm, v.i2], [3 * v.Tm, v.i3]],
      }));
      return s;
    },
    scenarios: [
      {}, // 1: ana kalıp
      { figure: OZIND_FIG({ cekirdek: true, et: (v, f) => "L = " + f.n(v.L) + " mH" }), text: T(
        "Bir rölenin demir çekirdekli bobininin öz-indüksiyon katsayısı {L} mH'dir. Bobinden geçen akımın zamana bağlı grafiği şekildeki gibi ölçülmüştür. Buna göre {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms zaman aralığında bobinin uçları arasında oluşan öz-indüksiyon emk'sının büyüklüğü kaç V'tur?",
        "The iron-cored coil of a relay has a self-inductance of {L} mH. The current through the coil has been measured as a function of time, as in the figure. What is the magnitude of the self-induced emf across the coil during the interval {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms, in V?",
        "Die Spule mit Eisenkern eines Relais hat die Induktivität {L} mH. Der Strom durch die Spule wurde in Abhängigkeit von der Zeit gemessen (Abbildung). Wie groß ist der Betrag der Selbstinduktionsspannung an der Spule im Zeitintervall {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms in V?") },
      { figure: OZIND_FIG({ et: (v, f) => "L = " + f.n(v.L) + " mH" }),
        where: ["i2 != i1", "i3 != i2", "i1 != 0", ...distinct(["L * max(i1, abs(i2 - i1), abs(i3 - i2)) / Tm", "L * max(i1, abs(i2 - i1), abs(i3 - i2)) / 1000", "L * max(i1, i2, i3) / Tm", "L * (i1 + abs(i2 - i1) + abs(i3 - i2)) / (3 * Tm)", "L * max(i1, abs(i2 - i1), abs(i3 - i2)) / (2 * Tm)"], 2)],
        answer: "L * max(i1, abs(i2 - i1), abs(i3 - i2)) / Tm", decimals: 2, unit: "V",
        distractors: ["L * max(i1, abs(i2 - i1), abs(i3 - i2)) / 1000", "L * max(i1, i2, i3) / Tm", "L * (i1 + abs(i2 - i1) + abs(i3 - i2)) / (3 * Tm)", "L * max(i1, abs(i2 - i1), abs(i3 - i2)) / (2 * Tm)"],
        text: T(
          "Bir benzinli aracın ateşleme bobininin birincil sargısının öz-indüksiyon katsayısı {L} mH'dir. Sargıdan geçen akımın zamana bağlı grafiği şekildeki gibidir. Buna göre grafikteki üç zaman aralığı içinde bobinde oluşan öz-indüksiyon emk'sının en büyük değeri kaç V'tur?",
          "The primary winding of a car's ignition coil has a self-inductance of {L} mH. The graph shows the current through the winding as a function of time. What is the largest value of the self-induced emf in the coil during the three time intervals of the graph, in V?",
          "Die Primärwicklung der Zündspule eines Autos hat die Induktivität {L} mH. Das Diagramm zeigt den Strom durch die Wicklung in Abhängigkeit von der Zeit. Wie groß ist der größte Wert der Selbstinduktionsspannung in der Spule während der drei Zeitintervalle des Diagramms in V?"),
        steps: {
          tr: ["Her aralıkta ε = L·|Δi/Δt| hesaplanır; Δt = {Tm} ms olduğundan emk, akımın aralıktaki değişiminin büyüklüğüyle orantılıdır.", "Aralıklardaki değişimler: |Δi| = {i1} A, {=abs(i2-i1)} A ve {=abs(i3-i2)} A; en büyüğü {=max(i1, abs(i2-i1), abs(i3-i2))} A.", "ε<sub>maks</sub> = {=L/1000} H · {=max(i1, abs(i2-i1), abs(i3-i2))} A / {=Tm/1000} s = {=L*max(i1, abs(i2-i1), abs(i3-i2))/Tm:2} V. (Sık hata: akımın en büyük değerini kullanmak; emk değişime bağlıdır.)"],
          en: ["In each interval ε = L·|Δi/Δt|; since Δt = {Tm} ms, the emf is proportional to the magnitude of the current change in the interval.", "The changes are |Δi| = {i1} A, {=abs(i2-i1)} A and {=abs(i3-i2)} A; the largest is {=max(i1, abs(i2-i1), abs(i3-i2))} A.", "ε<sub>max</sub> = {=L/1000} H · {=max(i1, abs(i2-i1), abs(i3-i2))} A / {=Tm/1000} s = {=L*max(i1, abs(i2-i1), abs(i3-i2))/Tm:2} V. (Common mistake: using the largest current value; the emf depends on the change.)"],
          de: ["In jedem Intervall gilt ε = L·|Δi/Δt|; wegen Δt = {Tm} ms ist die Spannung proportional zum Betrag der Stromänderung im Intervall.", "Die Änderungen sind |Δi| = {i1} A, {=abs(i2-i1)} A und {=abs(i3-i2)} A; die größte ist {=max(i1, abs(i2-i1), abs(i3-i2))} A.", "ε<sub>max</sub> = {=L/1000} H · {=max(i1, abs(i2-i1), abs(i3-i2))} A / {=Tm/1000} s = {=L*max(i1, abs(i2-i1), abs(i3-i2))/Tm:2} V. (Häufiger Fehler: den größten Stromwert nehmen; die Spannung hängt von der Änderung ab.)"],
        } },
      { figure: OZIND_FIG({ et: () => "L = ?" }),
        where: ["di > 0", "i2 != i1", "i3 != i2", ...distinct(["L", "E * Tm", "E * di / Tm", "E * Tm * di", "E * Tm / ie"], 0)],
        answer: "L", decimals: 0, unit: "mH",
        distractors: ["E * Tm", "E * di / Tm", "E * Tm * di", "E * Tm / ie"],
        text: T(
          "Bir selenoidin öz-indüksiyon katsayısı bilinmiyor. Selenoidden geçen akımın zamana bağlı grafiği şekildeki gibidir ve {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms aralığında selenoidin uçları arasında büyüklüğü {E} V olan bir öz-indüksiyon emk'sı ölçülmüştür. Buna göre selenoidin öz-indüksiyon katsayısı kaç mH'dir?",
          "The self-inductance of a solenoid is unknown. The graph shows the current through it as a function of time, and during the interval {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms a self-induced emf of magnitude {E} V is measured across the solenoid. What is the self-inductance of the solenoid, in mH?",
          "Die Induktivität einer Spule ist unbekannt. Das Diagramm zeigt den Strom durch sie in Abhängigkeit von der Zeit; im Intervall {if:j == 1|0 – {Tm}|{if:j == 2|{Tm} – {=2*Tm}|{=2*Tm} – {=3*Tm}}} ms wird an der Spule eine Selbstinduktionsspannung vom Betrag {E} V gemessen. Wie groß ist die Induktivität der Spule in mH?"),
        steps: {
          tr: ["ε = L·|Δi/Δt| bağıntısından L = ε·Δt / |Δi| bulunur.", "Bu aralıkta akım {if:j == 1|0'dan {i1} A'e|{if:j == 2|{i1} A'den {i2} A'e|{i2} A'den {i3} A'e}} değişir: |Δi| = {di} A, Δt = {Tm} ms; ε = {E} V.", "L = {E} V · {=Tm/1000} s / {di} A = {=E*Tm/di/1000} H = {L} mH. (Sık hata: Δi'yi hesaba katmamak.)"],
          en: ["From ε = L·|Δi/Δt| we get L = ε·Δt / |Δi|.", "In this interval the current changes {if:j == 1|from 0 to {i1} A|{if:j == 2|from {i1} A to {i2} A|from {i2} A to {i3} A}}: |Δi| = {di} A, Δt = {Tm} ms; ε = {E} V.", "L = {E} V · {=Tm/1000} s / {di} A = {=E*Tm/di/1000} H = {L} mH. (Common mistake: ignoring Δi.)"],
          de: ["Aus ε = L·|Δi/Δt| folgt L = ε·Δt / |Δi|.", "In diesem Intervall ändert sich der Strom {if:j == 1|von 0 auf {i1} A|{if:j == 2|von {i1} A auf {i2} A|von {i2} A auf {i3} A}}: |Δi| = {di} A, Δt = {Tm} ms; ε = {E} V.", "L = {E} V · {=Tm/1000} s / {di} A = {=E*Tm/di/1000} H = {L} mH. (Häufiger Fehler: Δi nicht berücksichtigen.)"],
        } },
      { figure: OZIND_FIG({ cekirdek: true, et: (v, f) => "L = " + f.n(v.L) + " mH" }),
        where: ["i2 != i1", "i3 != i2", "ie > 0", ...distinct(["0.5 * L * ie * ie", "L * ie * ie", "L * ie", "0.5 * L * ie", "0.5 * L * ie * ie / 1000"], 0)],
        answer: "0.5 * L * ie * ie", decimals: 0, unit: "mJ",
        distractors: ["L * ie * ie", "L * ie", "0.5 * L * ie", "0.5 * L * ie * ie / 1000"],
        text: T(
          "Demir çekirdekli bir elektromıknatısın bobininin öz-indüksiyon katsayısı {L} mH'dir. Bobinden geçen akımın zamana bağlı grafiği şekildeki gibidir. Buna göre t = {=j*Tm} ms anında bobinde depolanan manyetik enerji kaç mJ'dür?",
          "The coil of an iron-cored electromagnet has a self-inductance of {L} mH. The graph shows the current through the coil as a function of time. How much magnetic energy is stored in the coil at t = {=j*Tm} ms, in mJ?",
          "Die Spule eines Elektromagneten mit Eisenkern hat die Induktivität {L} mH. Das Diagramm zeigt den Strom durch die Spule in Abhängigkeit von der Zeit. Wie viel magnetische Energie ist zur Zeit t = {=j*Tm} ms in der Spule gespeichert, in mJ?"),
        steps: {
          tr: ["Bobinde depolanan enerji W = ½·L·i² bağıntısıyla bulunur; emk'ya ya da Δt'ye gerek yoktur.", "Grafikten t = {=j*Tm} ms anında akım i = {ie} A okunur.", "W = ½ · {=L/1000} H · ({ie} A)² = {=0.5*L*ie*ie/1000:3} J = {=0.5*L*ie*ie} mJ. (Sık hata: ½ çarpanını ya da akımın karesini unutmak.)"],
          en: ["The energy stored in a coil is W = ½·L·i²; neither the emf nor Δt is needed.", "From the graph the current at t = {=j*Tm} ms is i = {ie} A.", "W = ½ · {=L/1000} H · ({ie} A)² = {=0.5*L*ie*ie/1000:3} J = {=0.5*L*ie*ie} mJ. (Common mistake: forgetting the ½ or squaring the current.)"],
          de: ["Die in einer Spule gespeicherte Energie ist W = ½·L·i²; weder die Spannung noch Δt wird gebraucht.", "Aus dem Diagramm liest man bei t = {=j*Tm} ms den Strom i = {ie} A ab.", "W = ½ · {=L/1000} H · ({ie} A)² = {=0.5*L*ie*ie/1000:3} J = {=0.5*L*ie*ie} mJ. (Häufiger Fehler: den Faktor ½ oder das Quadrat des Stroms vergessen.)"],
        } },
    ],
  });

  // ---------- 9) Yazılı: seri RLC devresi ve rezonans ----------
  QB.add({
    id: "yazili-ac-rlc-empedans-rezonans",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
    vars: {
      Lm: { values: [20, 40, 60, 80, 100] },
      Cu: { values: [10, 20, 25, 50] },
      R: { values: [30, 40, 60, 80] },
      V: { values: [100, 120, 200, 240] },
      XL: "1000 * Lm / 1000",
      XC: "1 / (1000 * Cu / 1000000)",
      Z: "sqrt(R * R + (XL - XC) * (XL - XC))",
      I: "V / Z",
      w0: "1 / sqrt(Lm / 1000 * Cu / 1000000)",
    },
    where: ["XL != XC", exact("Z", 0), exact("I", 2)],
    text: T(
      "Direnci {R} Ω olan bir direnç, öz-indüksiyon katsayısı {Lm} mH olan ideal bir bobin ve sığası {Cu} μF olan bir sığaç seri bağlanarak etkin gerilimi {V} V, açısal frekansı ω = 1000 rad/s olan bir alternatif akım kaynağına bağlanıyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "A {R} Ω resistor, an ideal coil with a self-inductance of {Lm} mH and a capacitor of {Cu} μF are connected in series to an alternating-current source with an effective voltage of {V} V and an angular frequency of ω = 1000 rad/s. Answer the following questions.",
      "Ein Widerstand von {R} Ω, eine ideale Spule mit der Induktivität {Lm} mH und ein Kondensator mit {Cu} μF werden in Reihe an eine Wechselspannungsquelle mit der Effektivspannung {V} V und der Kreisfrequenz ω = 1000 rad/s angeschlossen. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 1, unit: "Ω", answer: "XL", decimals: 0,
        text: T("Bobinin indüktif reaktansı kaç Ω'dur?", "What is the inductive reactance of the coil, in Ω?", "Wie groß ist der induktive Blindwiderstand der Spule in Ω?"),
        solution: T("X<sub>L</sub> = ω·L = 1000 · {=Lm/1000} = {XL} Ω", "X<sub>L</sub> = ω·L = 1000 · {=Lm/1000} = {XL} Ω", "X<sub>L</sub> = ω·L = 1000 · {=Lm/1000} = {XL} Ω"),
      },
      {
        kind: "number", points: 1, unit: "Ω", answer: "XC", decimals: 0,
        text: T("Sığacın kapasitif reaktansı kaç Ω'dur?", "What is the capacitive reactance of the capacitor, in Ω?", "Wie groß ist der kapazitive Blindwiderstand des Kondensators in Ω?"),
        solution: T("X<sub>C</sub> = 1 / (ω·C) = 1 / (1000 · {Cu}·10⁻⁶) = {XC} Ω", "X<sub>C</sub> = 1 / (ω·C) = 1 / (1000 · {Cu}·10⁻⁶) = {XC} Ω", "X<sub>C</sub> = 1 / (ω·C) = 1 / (1000 · {Cu}·10⁻⁶) = {XC} Ω"),
      },
      {
        kind: "number", points: 2, unit: "Ω", answer: "Z", decimals: 0,
        text: T("Devrenin empedansı kaç Ω'dur?", "What is the impedance of the circuit, in Ω?", "Wie groß ist die Impedanz des Stromkreises in Ω?"),
        partial: [{ points: 1, text: T("Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²) bağıntısını yazar.", "Writes Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²).", "Schreibt Z = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²).") }],
        solution: T("Z = √({R}² + ({XL} − {XC})²) = {Z} Ω", "Z = √({R}² + ({XL} − {XC})²) = {Z} Ω", "Z = √({R}² + ({XL} − {XC})²) = {Z} Ω"),
      },
      {
        kind: "number", points: 2, unit: "A", answer: "I", decimals: 2,
        text: T("Devreden geçen etkin akım kaç A'dir?", "What is the effective current in the circuit, in A?", "Wie groß ist der Effektivstrom im Stromkreis in A?"),
        solution: T("I<sub>e</sub> = V<sub>e</sub> / Z = {V} / {Z} = {I} A", "I<sub>e</sub> = V<sub>e</sub> / Z = {V} / {Z} = {I} A", "I<sub>e</sub> = V<sub>e</sub> / Z = {V} / {Z} = {I} A"),
      },
      {
        kind: "number", points: 2, unit: "rad/s", answer: "w0", decimals: 0,
        text: T("Devre hangi açısal frekansta rezonansa gelir (rad/s)?", "At what angular frequency is the circuit in resonance, in rad/s?", "Bei welcher Kreisfrequenz ist der Stromkreis in Resonanz, in rad/s?"),
        partial: [{ points: 1, text: T("Rezonansta X<sub>L</sub> = X<sub>C</sub> olduğunu yazar.", "Writes that X<sub>L</sub> = X<sub>C</sub> at resonance.", "Schreibt, dass bei Resonanz X<sub>L</sub> = X<sub>C</sub> gilt.") }],
        solution: T("ω₀·L = 1 / (ω₀·C) → ω₀ = 1 / √(L·C) = 1 / √({=Lm/1000} · {Cu}·10⁻⁶) ≈ {w0:0} rad/s", "ω₀·L = 1 / (ω₀·C) → ω₀ = 1 / √(L·C) = 1 / √({=Lm/1000} · {Cu}·10⁻⁶) ≈ {w0:0} rad/s", "ω₀·L = 1 / (ω₀·C) → ω₀ = 1 / √(L·C) = 1 / √({=Lm/1000} · {Cu}·10⁻⁶) ≈ {w0:0} rad/s"),
      },
      {
        kind: "text",
        text: T("Rezonans frekansında devreden geçen etkin akım kaç A olur? Nedenini açıklayınız.", "What is the effective current at the resonance frequency? Explain why.", "Wie groß ist der Effektivstrom bei der Resonanzfrequenz? Begründe."),
        model: T(
          "Rezonansta X<sub>L</sub> = X<sub>C</sub> olur; reaktansların etkisi birbirini götürür ve empedans en küçük değerine, Z = R = {R} Ω'a iner. Akım en büyük olur: I = {V} / {R} = {=V/R:2} A (şimdiki {I} A'den büyük).",
          "At resonance X<sub>L</sub> = X<sub>C</sub>; the reactances cancel and the impedance drops to its minimum, Z = R = {R} Ω. The current is then largest: I = {V} / {R} = {=V/R:2} A (more than the present {I} A).",
          "Bei Resonanz gilt X<sub>L</sub> = X<sub>C</sub>; die Blindwiderstände heben sich auf, die Impedanz sinkt auf ihren kleinsten Wert Z = R = {R} Ω. Der Strom ist dann am größten: I = {V} / {R} = {=V/R:2} A (mehr als die jetzigen {I} A).",
        ),
        rubric: [
          { points: 1, text: T("Rezonansta Z = R olduğunu belirtir.", "States that Z = R at resonance.", "Gibt an, dass bei Resonanz Z = R gilt.") },
          { points: 1, text: T("Akımı {=V/R:2} A olarak bulur ve en büyük olduğunu söyler.", "Finds the current as {=V/R:2} A and says it is the maximum.", "Bestimmt den Strom zu {=V/R:2} A und nennt ihn als Maximum.") },
        ],
      },
    ],
    // Kurgular: seri RLC (ana); radyo ayar devresi, motor güç çarpanı, RC ses filtresi, voltmetre okumalarından kaynak gerilimi.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: radyo alıcısının ayar devresi: sığaç değeri, rezonansta akım, bobin gerilimi, kalite çarpanı
        vars: {
          w0: { values: [500, 1000, 2000] }, Lm: { values: [20, 40, 50, 100, 200] }, R: { values: [10, 20, 40] }, V: { values: [12, 24, 60] },
          Cu: "1000000000 / (w0 * w0 * Lm)", I0: "V / R", XL: "w0 * Lm / 1000", VL: "V * XL / R", Q: "XL / R",
        },
        where: [exact("Cu", 2), exact("I0", 2), exact("VL", 1), exact("Q", 1), "Q >= 2"],
        text: T(
          "Bir radyo alıcısının ayar devresinde {R} Ω'luk bir direnç, öz-indüksiyon katsayısı {Lm} mH olan ideal bir bobin ve ayarlanabilir bir sığaç seri bağlıdır. Dinlenecek istasyonun antende oluşturduğu sinyalin etkin gerilimi {V} V, açısal frekansı ω₀ = {w0} rad/s'dir. Buna göre aşağıdaki soruları cevaplayınız.",
          "In the tuning circuit of a radio receiver a {R} Ω resistor, an ideal coil with a self-inductance of {Lm} mH and a variable capacitor are connected in series. The signal of the station to be received has an effective voltage of {V} V in the aerial and an angular frequency of ω₀ = {w0} rad/s. Answer the following questions.",
          "Im Abstimmkreis eines Radios sind ein Widerstand von {R} Ω, eine ideale Spule mit der Induktivität {Lm} mH und ein veränderlicher Kondensator in Reihe geschaltet. Das Signal des gewünschten Senders hat in der Antenne eine Effektivspannung von {V} V und die Kreisfrequenz ω₀ = {w0} rad/s. Beantworte die folgenden Fragen."),
        parts: [
      { kind: "number", points: 2, unit: "μF", answer: "Cu", decimals: 2,
        text: T("Devrenin bu istasyona ayarlanabilmesi (rezonansa gelmesi) için sığacın kapasitesi kaç μF olmalıdır?", "What capacitance, in μF, must the capacitor have for the circuit to be tuned to this station (to be in resonance)?", "Welche Kapazität in μF muss der Kondensator haben, damit der Kreis auf diesen Sender abgestimmt ist (Resonanz)?"),
        partial: [{ points: 1, text: T("Rezonansta X<sub>L</sub> = X<sub>C</sub> (ω₀ = 1 / √(L·C)) olduğunu yazar.", "Writes that X<sub>L</sub> = X<sub>C</sub> (ω₀ = 1 / √(L·C)) at resonance.", "Schreibt, dass bei Resonanz X<sub>L</sub> = X<sub>C</sub> (ω₀ = 1 / √(L·C)) gilt.") }],
        solution: T("Rezonansta ω₀ = 1 / √(L·C) → C = 1 / (ω₀²·L) = 1 / ({w0}² · {=Lm/1000}) = {Cu:2}·10⁻⁶ F = {Cu:2} μF", "At resonance ω₀ = 1 / √(L·C) → C = 1 / (ω₀²·L) = 1 / ({w0}² · {=Lm/1000}) = {Cu:2}·10⁻⁶ F = {Cu:2} μF", "Bei Resonanz gilt ω₀ = 1 / √(L·C) → C = 1 / (ω₀²·L) = 1 / ({w0}² · {=Lm/1000}) = {Cu:2}·10⁻⁶ F = {Cu:2} μF") },
      { kind: "number", points: 1, unit: "A", answer: "I0", decimals: 2,
        text: T("Rezonansta devreden geçen etkin akım kaç A'dir?", "What is the effective current in the circuit at resonance, in A?", "Wie groß ist der Effektivstrom im Kreis bei Resonanz in A?"),
        solution: T("Rezonansta Z = R: I = V / R = {V} / {R} = {I0:2} A", "Rezonansta Z = R: I = V / R = {V} / {R} = {I0:2} A", "Rezonansta Z = R: I = V / R = {V} / {R} = {I0:2} A") },
      { kind: "number", points: 2, unit: "V", answer: "VL", decimals: 1,
        text: T("Rezonansta bobinin uçları arasındaki etkin gerilim kaç V'tur?", "What is the effective voltage across the coil at resonance, in V?", "Wie groß ist die Effektivspannung an der Spule bei Resonanz in V?"),
        partial: [{ points: 1, text: T("Bobinin reaktansını X<sub>L</sub> = ω₀·L olarak hesaplar.", "Calculates the coil's reactance as X<sub>L</sub> = ω₀·L.", "Berechnet den Blindwiderstand der Spule als X<sub>L</sub> = ω₀·L.") }],
        solution: T("X<sub>L</sub> = ω₀·L = {w0} · {=Lm/1000} = {XL} Ω; V<sub>L</sub> = I·X<sub>L</sub> = {I0:2} · {XL} = {VL:1} V", "X<sub>L</sub> = ω₀·L = {w0} · {=Lm/1000} = {XL} Ω; V<sub>L</sub> = I·X<sub>L</sub> = {I0:2} · {XL} = {VL:1} V", "X<sub>L</sub> = ω₀·L = {w0} · {=Lm/1000} = {XL} Ω; V<sub>L</sub> = I·X<sub>L</sub> = {I0:2} · {XL} = {VL:1} V") },
      { kind: "number", points: 1, unit: "", answer: "Q", decimals: 1,
        text: T("Devrenin kalite çarpanı Q = X<sub>L</sub> / R kaçtır?", "What is the quality factor Q = X<sub>L</sub> / R of the circuit?", "Wie groß ist der Gütefaktor Q = X<sub>L</sub> / R des Kreises?"),
        solution: T("Q = X<sub>L</sub> / R = {XL} / {R} = {Q:1}", "Q = X<sub>L</sub> / R = {XL} / {R} = {Q:1}", "Q = X<sub>L</sub> / R = {XL} / {R} = {Q:1}") },
      { kind: "text",
        text: T("Bobin uçlarındaki gerilim, antenin verdiği {V} V'tan çok daha büyük çıktı. Bu bir çelişki midir? Açıklayınız.", "The voltage across the coil turned out much larger than the {V} V supplied by the aerial. Is this a contradiction? Explain.", "Die Spannung an der Spule ist viel größer als die von der Antenne gelieferten {V} V. Ist das ein Widerspruch? Erkläre."),
        model: T("Çelişki değildir. Rezonansta bobin ve sığaçtaki gerilimler zıt fazdadır ve birbirini götürür; kaynak gerilimi yalnız dirence düşer ({V} V). Bobin ve sığacın her birindeki gerilim ise Q = {Q:1} katı kadar ({VL:1} V) olabilir; enerji kaynaktan değil, bobin ile sığaç arasında alışverişten gelir.", "It is not a contradiction. At resonance the voltages across the coil and the capacitor are in antiphase and cancel; the source voltage appears only across the resistor ({V} V). The voltage across the coil or the capacitor alone can be Q = {Q:1} times larger ({VL:1} V); energy is exchanged between coil and capacitor, not created.", "Das ist kein Widerspruch. Bei Resonanz sind die Spannungen an Spule und Kondensator gegenphasig und heben sich auf; die Quellenspannung fällt nur am Widerstand ab ({V} V). Die Spannung an Spule oder Kondensator allein kann das Q = {Q:1}-Fache betragen ({VL:1} V); Energie wird zwischen Spule und Kondensator ausgetauscht, nicht erzeugt."),
        rubric: [
          { points: 1, text: T("Rezonansta bobin ve sığaç gerilimlerinin zıt fazda olduğunu ve toplamının sıfır olduğunu belirtir.", "States that at resonance the coil and capacitor voltages are in antiphase and sum to zero.", "Gibt an, dass bei Resonanz die Spannungen an Spule und Kondensator gegenphasig sind und sich zu null addieren.") },
          { points: 1, text: T("Kaynak geriliminin yalnız dirence düştüğünü ve çelişki olmadığını söyler.", "Says that the source voltage drops only across the resistor and that there is no contradiction.", "Sagt, dass die Quellenspannung nur am Widerstand abfällt und kein Widerspruch besteht.") },
        ] },
        ],
      },
      { // 3: indüktif motor (R + L): akım, güç, cos φ ve seri sığaçla düzeltme
        vars: {
          t: { values: [1, 2, 3, 4] }, R: "pick(t, 30, 40, 60, 80)", XL: "pick(t, 40, 30, 80, 60)", V: { values: [100, 200, 240] },
          Z: "sqrt(R * R + XL * XL)", I: "V / Z", P: "I * I * R", cf: "R / Z", Cu: "1000 / XL", Ic: "V / R",
        },
        where: [exact("Z", 0), exact("I", 2), exact("P", 1), exact("cf", 2), exact("Ic", 2), exact("Ic * Ic * R", 1)],
        text: T(
          "Bir motorun sargısı, {R} Ω'luk direnç ile indüktif reaktansı {XL} Ω olan ideal bir bobinin seri bağlanmasıyla modellenebiliyor. Motor, etkin gerilimi {V} V ve açısal frekansı ω = 1000 rad/s olan şebekeye bağlanıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A motor winding can be modelled as a {R} Ω resistor in series with an ideal coil of inductive reactance {XL} Ω. The motor is connected to a supply of effective voltage {V} V and angular frequency ω = 1000 rad/s. Answer the following questions.",
          "Die Wicklung eines Motors lässt sich als Reihenschaltung eines Widerstands von {R} Ω und einer idealen Spule mit dem induktiven Blindwiderstand {XL} Ω modellieren. Der Motor liegt an einem Netz mit der Effektivspannung {V} V und der Kreisfrequenz ω = 1000 rad/s. Beantworte die folgenden Fragen."),
        parts: [
      { kind: "number", points: 2, unit: "Ω", answer: "Z", decimals: 0,
        text: T("Motor sargısının empedansı kaç Ω'dur?", "What is the impedance of the motor winding, in Ω?", "Wie groß ist die Impedanz der Motorwicklung in Ω?"),
        partial: [{ points: 1, text: T("Z = √(R² + X<sub>L</sub>²) bağıntısını yazar.", "Writes Z = √(R² + X<sub>L</sub>²).", "Schreibt Z = √(R² + X<sub>L</sub>²).") }],
        solution: T("Z = √(R² + X<sub>L</sub>²) = √({R}² + {XL}²) = {Z} Ω", "Z = √(R² + X<sub>L</sub>²) = √({R}² + {XL}²) = {Z} Ω", "Z = √(R² + X<sub>L</sub>²) = √({R}² + {XL}²) = {Z} Ω") },
      { kind: "number", points: 1, unit: "A", answer: "I", decimals: 2,
        text: T("Motordan geçen etkin akım kaç A'dir?", "What is the effective current through the motor, in A?", "Wie groß ist der Effektivstrom durch den Motor in A?"),
        solution: T("I = V / Z = {V} / {Z} = {I:2} A", "I = V / Z = {V} / {Z} = {I:2} A", "I = V / Z = {V} / {Z} = {I:2} A") },
      { kind: "number", points: 2, unit: "W", answer: "P", decimals: 1,
        text: T("Motorda harcanan ortalama güç kaç W'tır?", "What average power is dissipated in the motor, in W?", "Welche mittlere Leistung wird im Motor umgesetzt, in W?"),
        partial: [{ points: 1, text: T("Ortalama gücün yalnız dirençte harcandığını (P = I²·R) belirtir.", "Notes that the average power is dissipated only in the resistance (P = I²·R).", "Gibt an, dass die mittlere Leistung nur im Widerstand umgesetzt wird (P = I²·R).") }],
        solution: T("Güç yalnız dirençte harcanır: P = I²·R = {I:2}² · {R} = {P:1} W", "Power is dissipated only in the resistance: P = I²·R = {I:2}² · {R} = {P:1} W", "Leistung wird nur im Widerstand umgesetzt: P = I²·R = {I:2}² · {R} = {P:1} W") },
      { kind: "number", points: 1, unit: "", answer: "cf", decimals: 2,
        text: T("Güç çarpanı cos φ kaçtır?", "What is the power factor cos φ?", "Wie groß ist der Leistungsfaktor cos φ?"),
        solution: T("cos φ = R / Z = {R} / {Z} = {cf:2}", "cos φ = R / Z = {R} / {Z} = {cf:2}", "cos φ = R / Z = {R} / {Z} = {cf:2}") },
      { kind: "number", points: 2, unit: "μF", answer: "Cu", decimals: 1,
        text: T("Güç çarpanını 1 yapmak için motora seri bağlanması gereken sığacın kapasitesi kaç μF olmalıdır?", "What capacitance in μF must be connected in series with the motor to make the power factor 1?", "Welche Kapazität in μF muss in Reihe zum Motor geschaltet werden, damit der Leistungsfaktor 1 wird?"),
        partial: [{ points: 1, text: T("Güç çarpanı 1 için X<sub>C</sub> = X<sub>L</sub> koşulunu yazar.", "Writes the condition X<sub>C</sub> = X<sub>L</sub> for power factor 1.", "Schreibt die Bedingung X<sub>C</sub> = X<sub>L</sub> für den Leistungsfaktor 1.") }],
        solution: T("Güç çarpanı 1 için X<sub>C</sub> = X<sub>L</sub> = {XL} Ω: C = 1 / (ω·X<sub>C</sub>) = 1 / (1000 · {XL}) = {Cu:1}·10⁻⁶ F = {Cu:1} μF", "For power factor 1, X<sub>C</sub> = X<sub>L</sub> = {XL} Ω: C = 1 / (ω·X<sub>C</sub>) = 1 / (1000 · {XL}) = {Cu:1}·10⁻⁶ F = {Cu:1} μF", "Für den Leistungsfaktor 1 gilt X<sub>C</sub> = X<sub>L</sub> = {XL} Ω: C = 1 / (ω·X<sub>C</sub>) = 1 / (1000 · {XL}) = {Cu:1}·10⁻⁶ F = {Cu:1} μF") },
      { kind: "text",
        text: T("Sığaç bağlandıktan sonra motorda harcanan ortalama güç ve devreden geçen akım nasıl değişir? Nedenini açıklayınız.", "How do the average power dissipated in the motor and the current in the circuit change after the capacitor is connected? Explain why.", "Wie ändern sich die im Motor umgesetzte mittlere Leistung und der Strom im Kreis nach dem Anschließen des Kondensators? Erkläre."),
        model: T("Sığaç bağlanınca X<sub>C</sub> = X<sub>L</sub> olur, reaktanslar birbirini götürür ve Z = R'ye düşer. Akım {I:2} A'den {Ic:2} A'e artar; motorun gücü I²·R ile {P:1} W'tan {=Ic*Ic*R:1} W'a çıkar. Motor sargısının gerilimi ise değişmeyen dirençle artan akım nedeniyle yükselir; bu yüzden gerçek uygulamalarda sığaç motora paralel bağlanır.", "Once the capacitor is connected X<sub>C</sub> = X<sub>L</sub>, the reactances cancel and Z drops to R. The current rises from {I:2} A to {Ic:2} A; the power I²·R rises from {P:1} W to {=Ic*Ic*R:1} W. The voltage across the winding rises because of the larger current through the unchanged resistance; that is why in practice the capacitor is connected in parallel with the motor.", "Nach dem Anschließen ist X<sub>C</sub> = X<sub>L</sub>, die Blindwiderstände heben sich auf und Z sinkt auf R. Der Strom steigt von {I:2} A auf {Ic:2} A; die Leistung I²·R steigt von {P:1} W auf {=Ic*Ic*R:1} W. Die Spannung an der Wicklung steigt wegen des größeren Stroms durch den unveränderten Widerstand; deshalb schaltet man den Kondensator in der Praxis parallel zum Motor."),
        rubric: [
          { points: 1, text: T("Reaktansların birbirini götürdüğünü ve Z = R olduğunu belirtir.", "States that the reactances cancel and Z = R.", "Gibt an, dass sich die Blindwiderstände aufheben und Z = R ist.") },
          { points: 1, text: T("Akımın {Ic:2} A'e arttığını, gücün I²·R ile arttığını bulur.", "Finds that the current rises to {Ic:2} A and that the power rises as I²·R.", "Bestimmt, dass der Strom auf {Ic:2} A und die Leistung als I²·R steigt.") },
        ] },
        ],
      },
      { // 4: RC ses filtresi: reaktans, empedans, akım, gerilimler, frekans iki katına çıkınca
        vars: {
          t: { values: [1, 2, 3] }, R: "pick(t, 30, 60, 120)", Cu: "pick(t, 25, 12.5, 20)", kq: { values: [1, 2, 4] },
          XC: "1000 / Cu", Z: "sqrt(R * R + XC * XC)", V: "Z * kq", I: "kq", VR: "I * R", VC: "I * XC", Z2: "sqrt(R * R + XC * XC / 4)", I2: "V / Z2",
        },
        where: [exact("Z", 0), exact("XC", 0), exact("V", 0)],
        text: T(
          "Bir ses filtresinde {R} Ω'luk bir direnç ile sığası {Cu} μF olan bir sığaç seri bağlanmıştır. Filtre, etkin gerilimi {V} V ve açısal frekansı ω = 1000 rad/s olan bir ses kaynağına bağlanıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In an audio filter a {R} Ω resistor and a capacitor of {Cu} μF are connected in series. The filter is connected to an audio source of effective voltage {V} V and angular frequency ω = 1000 rad/s. Answer the following questions.",
          "In einem Audiofilter sind ein Widerstand von {R} Ω und ein Kondensator von {Cu} μF in Reihe geschaltet. Der Filter wird an eine Tonquelle mit der Effektivspannung {V} V und der Kreisfrequenz ω = 1000 rad/s angeschlossen. Beantworte die folgenden Fragen."),
        parts: [
      { kind: "number", points: 1, unit: "Ω", answer: "XC", decimals: 0,
        text: T("Sığacın kapasitif reaktansı kaç Ω'dur?", "What is the capacitive reactance of the capacitor, in Ω?", "Wie groß ist der kapazitive Blindwiderstand des Kondensators in Ω?"),
        solution: T("X<sub>C</sub> = 1 / (ω·C) = 1 / (1000 · {Cu}·10⁻⁶) = {XC} Ω", "X<sub>C</sub> = 1 / (ω·C) = 1 / (1000 · {Cu}·10⁻⁶) = {XC} Ω", "X<sub>C</sub> = 1 / (ω·C) = 1 / (1000 · {Cu}·10⁻⁶) = {XC} Ω") },
      { kind: "number", points: 1, unit: "Ω", answer: "Z", decimals: 0,
        text: T("Devrenin empedansı kaç Ω'dur?", "What is the impedance of the circuit, in Ω?", "Wie groß ist die Impedanz des Kreises in Ω?"),
        solution: T("Z = √(R² + X<sub>C</sub>²) = √({R}² + {XC}²) = {Z} Ω", "Z = √(R² + X<sub>C</sub>²) = √({R}² + {XC}²) = {Z} Ω", "Z = √(R² + X<sub>C</sub>²) = √({R}² + {XC}²) = {Z} Ω") },
      { kind: "number", points: 2, unit: "A", answer: "I", decimals: 1,
        text: T("Devreden geçen etkin akım kaç A'dir?", "What is the effective current in the circuit, in A?", "Wie groß ist der Effektivstrom im Kreis in A?"),
        partial: [{ points: 1, text: T("I = V / Z bağıntısını yazar.", "Writes I = V / Z.", "Schreibt I = V / Z.") }],
        solution: T("I = V / Z = {V} / {Z} = {I:1} A", "I = V / Z = {V} / {Z} = {I:1} A", "I = V / Z = {V} / {Z} = {I:1} A") },
      { kind: "number", points: 2, unit: "V", answer: "VR", decimals: 1,
        text: T("Direncin uçları arasındaki etkin gerilim kaç V'tur?", "What is the effective voltage across the resistor, in V?", "Wie groß ist die Effektivspannung am Widerstand in V?"),
        solution: T("V<sub>R</sub> = I·R = {I:1} · {R} = {VR:1} V", "V<sub>R</sub> = I·R = {I:1} · {R} = {VR:1} V", "V<sub>R</sub> = I·R = {I:1} · {R} = {VR:1} V") },
      { kind: "number", points: 2, unit: "V", answer: "VC", decimals: 1,
        text: T("Sığacın uçları arasındaki etkin gerilim kaç V'tur? (Gerilimlerin fazlarını göz önüne alınız.)", "What is the effective voltage across the capacitor, in V? (Take the phases of the voltages into account.)", "Wie groß ist die Effektivspannung am Kondensator in V? (Berücksichtige die Phasen der Spannungen.)"),
        partial: [{ points: 1, text: T("V<sub>C</sub> = I·X<sub>C</sub> bağıntısını kullanır.", "Uses V<sub>C</sub> = I·X<sub>C</sub>.", "Verwendet V<sub>C</sub> = I·X<sub>C</sub>.") }],
        solution: T("V<sub>C</sub> = I·X<sub>C</sub> = {I:1} · {XC} = {VC:1} V. Kontrol: √(V<sub>R</sub>² + V<sub>C</sub>²) = √({VR:1}² + {VC:1}²) = {V} V (gerilimler cebirsel toplanmaz, fazları 90° farklıdır).", "V<sub>C</sub> = I·X<sub>C</sub> = {I:1} · {XC} = {VC:1} V. Check: √(V<sub>R</sub>² + V<sub>C</sub>²) = √({VR:1}² + {VC:1}²) = {V} V (the voltages do not add algebraically; their phases differ by 90°).", "V<sub>C</sub> = I·X<sub>C</sub> = {I:1} · {XC} = {VC:1} V. Kontrolle: √(V<sub>R</sub>² + V<sub>C</sub>²) = √({VR:1}² + {VC:1}²) = {V} V (die Spannungen addieren sich nicht algebraisch; ihre Phasen unterscheiden sich um 90°).") },
      { kind: "text",
        text: T("Bu devre alçak geçiren mi yoksa yüksek geçiren bir filtre gibi davranır (direnç üzerinden çıkış alınırsa)? Bulduğunuz sonuçlara dayanarak açıklayınız.", "Does this circuit behave as a low-pass or a high-pass filter (if the output is taken across the resistor)? Explain using your results.", "Verhält sich diese Schaltung wie ein Tiefpass oder ein Hochpass (wenn der Ausgang am Widerstand abgegriffen wird)? Begründe mit deinen Ergebnissen."),
        model: T("Yüksek geçiren filtre gibi davranır. Frekans arttıkça X<sub>C</sub> küçülür, empedans azalır ve akım artar ({I:1} A → {I2:2} A); dirençteki gerilim (I·R) de artar. Düşük frekansta X<sub>C</sub> büyük olduğundan akım ve dirençteki gerilim küçüktür.", "It behaves as a high-pass filter. As the frequency rises X<sub>C</sub> falls, the impedance falls and the current rises ({I:1} A → {I2:2} A); so does the voltage across the resistor (I·R). At low frequency X<sub>C</sub> is large, so the current and the resistor voltage are small.", "Sie verhält sich wie ein Hochpass. Mit steigender Frequenz sinkt X<sub>C</sub>, die Impedanz sinkt und der Strom steigt ({I:1} A → {I2:2} A); ebenso die Spannung am Widerstand (I·R). Bei niedriger Frequenz ist X<sub>C</sub> groß, Strom und Widerstandsspannung sind klein."),
        rubric: [
          { points: 1, text: T("Frekans arttıkça X<sub>C</sub>'nin azaldığını ve akımın arttığını belirtir.", "States that X<sub>C</sub> falls and the current rises as the frequency rises.", "Gibt an, dass X<sub>C</sub> sinkt und der Strom steigt, wenn die Frequenz steigt.") },
          { points: 1, text: T("Sonucu 'yüksek geçiren' olarak yorumlar.", "Interprets the result as 'high-pass'.", "Deutet das Ergebnis als 'Hochpass'.") },
        ] },
        ],
      },
      { // 5: voltmetre okumalarından kaynak gerilimi, akım, empedans, güç çarpanı
        vars: {
          t: { values: [1, 2, 3, 4, 5] }, VR: "pick(t, 60, 80, 120, 90, 160)", d: "pick(t, 80, 60, 50, 120, 120)", VC: { values: [30, 40, 50] }, R: { values: [20, 30, 40] },
          VL: "VC + d", V: "sqrt(VR * VR + d * d)", I: "VR / R", Z: "V / I", cf: "VR / V",
        },
        where: [exact("V", 0), exact("I", 2), exact("Z", 1)],
        text: T(
          "Seri bağlı bir direnç, bir bobin ve bir sığaç, etkin gerilimi bilinmeyen bir alternatif akım kaynağına bağlanıyor. Direncin değeri {R} Ω'dur. Direncin, bobinin ve sığacın uçlarına bağlanan ideal voltmetreler sırasıyla {VR} V, {VL} V ve {VC} V (etkin değer) gösteriyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A resistor, a coil and a capacitor in series are connected to an alternating-current source of unknown effective voltage. The resistance is {R} Ω. Ideal voltmeters across the resistor, the coil and the capacitor read {VR} V, {VL} V and {VC} V (effective values) respectively. Answer the following questions.",
          "Ein Widerstand, eine Spule und ein Kondensator in Reihe sind an eine Wechselspannungsquelle mit unbekannter Effektivspannung angeschlossen. Der Widerstand beträgt {R} Ω. Ideale Voltmeter am Widerstand, an der Spule und am Kondensator zeigen der Reihe nach {VR} V, {VL} V und {VC} V (Effektivwerte). Beantworte die folgenden Fragen."),
        parts: [
      { kind: "number", points: 1, unit: "A", answer: "I", decimals: 2,
        text: T("Devreden geçen etkin akım kaç A'dir?", "What is the effective current in the circuit, in A?", "Wie groß ist der Effektivstrom im Kreis in A?"),
        solution: T("I = V<sub>R</sub> / R = {VR} / {R} = {I:2} A", "I = V<sub>R</sub> / R = {VR} / {R} = {I:2} A", "I = V<sub>R</sub> / R = {VR} / {R} = {I:2} A") },
      { kind: "number", points: 3, unit: "V", answer: "V", decimals: 0,
        text: T("Kaynağın etkin gerilimi kaç V'tur?", "What is the effective voltage of the source, in V?", "Wie groß ist die Effektivspannung der Quelle in V?"),
        partial: [{ points: 1, text: T("V<sub>L</sub> − V<sub>C</sub> farkını alıp V = √(V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)²) bağıntısını yazar.", "Takes the difference V<sub>L</sub> − V<sub>C</sub> and writes V = √(V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)²).", "Bildet die Differenz V<sub>L</sub> − V<sub>C</sub> und schreibt V = √(V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)²).") }],
        solution: T("Bobin ve sığaç gerilimleri zıt fazdadır: V = √(V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)²) = √({VR}² + {d}²) = {V} V. (Cebirsel toplam {=VR+VL+VC} V olmaz.)", "The coil and capacitor voltages are in antiphase: V = √(V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)²) = √({VR}² + {d}²) = {V} V. (The algebraic sum {=VR+VL+VC} V is wrong.)", "Die Spannungen an Spule und Kondensator sind gegenphasig: V = √(V<sub>R</sub>² + (V<sub>L</sub> − V<sub>C</sub>)²) = √({VR}² + {d}²) = {V} V. (Die algebraische Summe {=VR+VL+VC} V ist falsch.)") },
      { kind: "number", points: 1, unit: "Ω", answer: "Z", decimals: 1,
        text: T("Devrenin empedansı kaç Ω'dur?", "What is the impedance of the circuit, in Ω?", "Wie groß ist die Impedanz des Kreises in Ω?"),
        solution: T("Z = V / I = {V} / {I:2} = {Z:1} Ω", "Z = V / I = {V} / {I:2} = {Z:1} Ω", "Z = V / I = {V} / {I:2} = {Z:1} Ω") },
      { kind: "number", points: 1, unit: "", answer: "cf", decimals: 2,
        text: T("Güç çarpanı cos φ kaçtır?", "What is the power factor cos φ?", "Wie groß ist der Leistungsfaktor cos φ?"),
        solution: T("cos φ = V<sub>R</sub> / V = {VR} / {V} = {cf:2}", "cos φ = V<sub>R</sub> / V = {VR} / {V} = {cf:2}", "cos φ = V<sub>R</sub> / V = {VR} / {V} = {cf:2}") },
      { kind: "text",
        text: T("Devre indüktif mi, kapasitif mi davranır? Akım kaynak geriliminden ileride mi, geride mi? Nedenini açıklayınız.", "Does the circuit behave inductively or capacitively? Does the current lead or lag the source voltage? Explain why.", "Verhält sich der Kreis induktiv oder kapazitiv? Eilt der Strom der Quellenspannung voraus oder nach? Erkläre."),
        model: T("V<sub>L</sub> = {VL} V, V<sub>C</sub> = {VC} V; V<sub>L</sub> {if:VL > VC|>|<} V<sub>C</sub> olduğundan devre {if:VL > VC|indüktif|kapasitif} davranır (X<sub>L</sub> {if:VL > VC|>|<} X<sub>C</sub>). Akım kaynak geriliminden {if:VL > VC|geridedir|ileridedir}; faz farkı cos φ = {cf:2} olacak biçimdedir.", "V<sub>L</sub> = {VL} V, V<sub>C</sub> = {VC} V; since V<sub>L</sub> {if:VL > VC|>|<} V<sub>C</sub> the circuit behaves {if:VL > VC|inductively|capacitively} (X<sub>L</sub> {if:VL > VC|>|<} X<sub>C</sub>). The current {if:VL > VC|lags|leads} the source voltage, with a phase angle such that cos φ = {cf:2}.", "V<sub>L</sub> = {VL} V, V<sub>C</sub> = {VC} V; wegen V<sub>L</sub> {if:VL > VC|>|<} V<sub>C</sub> verhält sich der Kreis {if:VL > VC|induktiv|kapazitiv} (X<sub>L</sub> {if:VL > VC|>|<} X<sub>C</sub>). Der Strom {if:VL > VC|eilt der Quellenspannung nach|eilt der Quellenspannung voraus}, mit einem Phasenwinkel mit cos φ = {cf:2}."),
        rubric: [
          { points: 1, text: T("V<sub>L</sub> ile V<sub>C</sub>'yi (ya da X<sub>L</sub> ile X<sub>C</sub>'yi) karşılaştırır.", "Compares V<sub>L</sub> with V<sub>C</sub> (or X<sub>L</sub> with X<sub>C</sub>).", "Vergleicht V<sub>L</sub> mit V<sub>C</sub> (oder X<sub>L</sub> mit X<sub>C</sub>).") },
          { points: 1, text: T("Devrenin türünü ve akımın fazını doğru belirtir.", "States the type of circuit and the phase of the current correctly.", "Gibt die Art des Kreises und die Phase des Stroms richtig an.") },
        ] },
        ],
      },
    ],
  });

  // ---------- 10) Manyetik alanda iki parçacık: yarıçap, periyot, dönme yönü (şekilli, yargı) ----------
  // r = m·υ / (|q|·B), T = 2π·m / (|q|·B). Pozitif yük ile negatif yük zıt yönde döner.
// Kurgular için ortak şekil: iki parçacığın düzgün alana girişi (yerleşim kurguya göre)
  const IKI_PARC = (o) => (v, f) => {
    const lab = (n, m, q, sgn, vv) => n + ": " + (m === 1 ? "" : m) + "m, " + (sgn > 0 ? "+" : "−") + (q === 1 ? "" : q) + "q, " + (vv === 1 ? "" : vv) + "υ";
    const K = lab("K", v.mK, v.qK, v.sK, v.vK), L = lab("L", v.mL, v.qL, v.sL, v.vL);
    const s = f.svg(320, 200);
    if (o.yon === "alt") {
      s.add(f.rect(20, 14, 280, 100, "ghost"), f.alanDik(40, 300, 26, 112, 32, "•"), f.text(292, 24, "B", { cls: "b", a: "end" }));
      s.add(f.arrow(120, 190, 120, 118, "acc", 8), f.text(106, 160, K, { a: "end" }), f.arrow(200, 190, 200, 118, "acc", 8), f.text(214, 160, L, { a: "start" }));
    } else if (o.yon === "yarik") {
      s.add(f.line(10, 56, 144, 56, "ln thick"), f.line(176, 56, 310, 56, "ln thick"), f.rect(10, 56, 300, 138, "ghost"), f.alanDik(26, 310, 76, 190, 32));
      s.add(f.text(300, 70, "B", { cls: "b", a: "end" }));
      s.add(f.arrow(150, 10, 150, 52, "acc", 8), f.text(142, 20, K, { a: "end" }), f.arrow(170, 10, 170, 52, "acc", 8), f.text(178, 38, L, { a: "start" }));
    } else if (o.yon === "karsi") {
      s.add(f.rect(100, 14, 120, 172, "ghost"), f.alanDik(116, 220, 30, 186, 32), f.dimHalo ? f.text(196, 46, "B", { cls: "b" }) : f.text(212, 26, "B", { cls: "b", a: "end" }));
      s.add(f.arrow(6, 62, 96, 62, "acc", 8), f.dimHalo ? f.text(94, 46, K, { a: "end" }) : f.text(6, 46, K, { a: "start" }), f.arrow(314, 138, 224, 138, "acc", 8), f.dimHalo ? f.text(226, 122, L, { a: "start" }) : f.text(314, 122, L, { a: "end" }));
    } else {
      s.add(f.circle(190, 100, 90, "ghost"), f.alanDik(140, 240, 60, 150, 32, "•"), f.text(190, 22, "B", { cls: "b" }));
      s.add(f.arrow(6, 70, 108, 70, "acc", 8), f.text(6, 54, K, { a: "start" }), f.arrow(6, 140, 112, 140, "acc", 8), f.text(6, 156, L, { a: "start" }));
    }
    return s;
  };

  QB.add({
    id: "fiz-manyetik-iki-parcacik-yaricap-periyot-yargi",
    subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
    vars: {
      mK: { values: [1, 2, 4] }, mL: { values: [1, 2, 4] },
      qK: { values: [1, 2] }, qL: { values: [1, 2] },
      sK: { values: [1, -1] }, sL: { values: [1, -1] },
      vK: { values: [1, 2, 3] }, vL: { values: [1, 2, 3] },
      nT: "mK * vK * qL", dT: "mL * vL * qK", gT: "gcd(nT, dT)",
      nW: "mK * qL", dW: "mL * qK", gW: "gcd(nW, dW)",
      s1: { values: [0, 1] }, q2: { values: [1, 2, 3] }, q3: { values: [0, 1] },
      nS: "if(s1 == 1, nT / gT, nW / gW)", dS: "if(s1 == 1, dT / gT, dW / gW)",
      TK: "mK / qK", TL: "mL / qL",
    },
    where: ["nT * dW != nW * dT", "vK != vL"],
    statements: [
      {
        text: T("Yörünge yarıçaplarının oranı r<sub>K</sub> / r<sub>L</sub> = {if:dS == 1|{nS}|{nS}/{dS}} olur.", "The ratio of the orbit radii is r<sub>K</sub> / r<sub>L</sub> = {if:dS == 1|{nS}|{nS}/{dS}}.", "Das Verhältnis der Bahnradien ist r<sub>K</sub> / r<sub>L</sub> = {if:dS == 1|{nS}|{nS}/{dS}}."),
        truth: "nS * dT == nT * dS",
      },
      {
        text: T(
          "K'nin dolanım periyodu L'ninkinden {if:q2 == 1|büyüktür|{if:q2 == 2|küçüktür|farklı değildir}}.",
          "The period of revolution of K is {if:q2 == 1|greater than|{if:q2 == 2|smaller than|equal to}} that of L.",
          "Die Umlaufdauer von K ist {if:q2 == 1|größer als|{if:q2 == 2|kleiner als|gleich}} die von L.",
        ),
        truth: "if(q2 == 1, TK > TL, if(q2 == 2, TK < TL, TK == TL))",
      },
      {
        text: T(
          "K ve L parçacıkları {if:q3 == 1|aynı|zıt} yönde dolanır.",
          "Particles K and L revolve in {if:q3 == 1|the same direction|opposite directions}.",
          "Die Teilchen K und L laufen {if:q3 == 1|im gleichen|im entgegengesetzten} Drehsinn um.",
        ),
        truth: "if(q3 == 1, sK == sL, sK != sL)",
      },
    ],
    text: T(
      "K ve L parçacıkları, sayfa düzlemine dik düzgün bir manyetik alana alan çizgilerine dik olarak giriyor. Parçacıkların kütle, yük ve süratleri m, q ve υ cinsinden şekilde verilmiştir. Buna göre,",
      "Particles K and L enter a uniform magnetic field perpendicular to the page, moving perpendicular to the field lines. The masses, charges and speeds of the particles are given in the figure in terms of m, q and υ. Accordingly,",
      "Die Teilchen K und L treten senkrecht zu den Feldlinien in ein homogenes Magnetfeld senkrecht zur Zeichenebene ein. Massen, Ladungen und Geschwindigkeiten sind in der Abbildung in Einheiten von m, q und υ angegeben. Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 170);
      const x0 = 150;
      s.add(f.rect(x0, 18, 160, 144, "ghost"));
      s.add(f.alanDik(x0 + 16, 310, 26, 160, 32));
      const lab = (n, m, q, sgn, vv) => n + ": " + (m === 1 ? "" : m) + "m, " + (sgn > 0 ? "+" : "−") + (q === 1 ? "" : q) + "q, " + (vv === 1 ? "" : vv) + "υ";
      s.add(f.arrow(20, 55, x0 - 4, 55, "acc", 8), f.text(20, 40, lab("K", v.mK, v.qK, v.sK, v.vK), { a: "start" }));
      s.add(f.arrow(20, 120, x0 - 4, 120, "acc", 8), f.text(20, 105, lab("L", v.mL, v.qL, v.sL, v.vL), { a: "start" }));
      s.add(f.text(x0 + 158, 9, "B", { cls: "b", a: "end" }));
      return s;
    },
    scenarios: [
      {}, // 1: ana kalıp
      { figure: IKI_PARC({ yon: "alt" }), text: T(
        "Bir bulut odasında K ve L parçacıkları, odanın altından yukarı doğru, sayfa düzleminden dışarı yönelen düzgün bir manyetik alana alan çizgilerine dik olarak giriyor. Parçacıkların kütle, yük ve süratleri m, q ve υ cinsinden şekilde verilmiştir. Buna göre,",
        "In a cloud chamber, particles K and L enter from below, moving upward and perpendicular to the field lines, into a uniform magnetic field pointing out of the page. The masses, charges and speeds of the particles are given in the figure in terms of m, q and υ. Accordingly,",
        "In einer Nebelkammer treten die Teilchen K und L von unten, nach oben und senkrecht zu den Feldlinien, in ein homogenes Magnetfeld ein, das aus der Zeichenebene herauszeigt. Massen, Ladungen und Geschwindigkeiten sind in der Abbildung in Einheiten von m, q und υ angegeben. Demnach gilt:") },
      { figure: IKI_PARC({ yon: "yarik" }), text: T(
        "Kütle spektrometresinin giriş yarığından peş peşe geçen K ve L iyonları, yarığın altındaki bölgeye, sayfa düzlemine dik olan düzgün manyetik alanın içine doğru dik olarak fırlatılıyor. İyonların kütle, yük ve süratleri m, q ve υ cinsinden şekilde verilmiştir. Buna göre,",
        "Ions K and L pass one after the other through the entrance slit of a mass spectrometer and are shot straight down into the region below the slit, where the uniform magnetic field is perpendicular to the page. The masses, charges and speeds of the ions are given in the figure in terms of m, q and υ. Accordingly,",
        "Die Ionen K und L passieren nacheinander den Eintrittsspalt eines Massenspektrometers und werden senkrecht nach unten in den Bereich unter dem Spalt geschossen, wo das homogene Magnetfeld senkrecht zur Zeichenebene steht. Massen, Ladungen und Geschwindigkeiten sind in der Abbildung in Einheiten von m, q und υ angegeben. Demnach gilt:") },
      { figure: IKI_PARC({ yon: "karsi" }), text: T(
        "İki ayrı hızlandırıcıdan çıkan K ve L parçacıkları birbirine doğru ilerleyerek, aralarındaki bölgede bulunan ve sayfa düzlemine dik olan düzgün bir manyetik alana alan çizgilerine dik olarak giriyor. Parçacıkların kütle, yük ve süratleri m, q ve υ cinsinden şekilde verilmiştir. Buna göre,",
        "Particles K and L leaving two separate accelerators move towards each other and enter, perpendicular to the field lines, a uniform magnetic field perpendicular to the page in the region between them. The masses, charges and speeds of the particles are given in the figure in terms of m, q and υ. Accordingly,",
        "Die Teilchen K und L aus zwei getrennten Beschleunigern laufen aufeinander zu und treten senkrecht zu den Feldlinien in ein homogenes Magnetfeld senkrecht zur Zeichenebene im Bereich zwischen ihnen ein. Massen, Ladungen und Geschwindigkeiten sind in der Abbildung in Einheiten von m, q und υ angegeben. Demnach gilt:") },
      { figure: IKI_PARC({ yon: "daire" }), text: T(
        "Dairesel kesitli bir deney odasında, sayfa düzleminden dışarı yönelen düzgün bir manyetik alan vardır. K ve L parçacıkları odaya soldan, alan çizgilerine dik olarak giriyor. Parçacıkların kütle, yük ve süratleri m, q ve υ cinsinden şekilde verilmiştir. Buna göre,",
        "A circular experimental chamber contains a uniform magnetic field pointing out of the page. Particles K and L enter the chamber from the left, perpendicular to the field lines. The masses, charges and speeds of the particles are given in the figure in terms of m, q and υ. Accordingly,",
        "In einer kreisförmigen Versuchskammer herrscht ein homogenes Magnetfeld, das aus der Zeichenebene herauszeigt. Die Teilchen K und L treten von links senkrecht zu den Feldlinien in die Kammer ein. Massen, Ladungen und Geschwindigkeiten sind in der Abbildung in Einheiten von m, q und υ angegeben. Demnach gilt:") },
    ],
  });

  QB.solve({
    "fiz-potansiyel-kure-vr-grafik-is": {
      tr: [
        "Grafikten: kürenin yüzeyinde (r = R) potansiyel {V0} V; dışarıda V = V₀·R/r azalır → r = {n}R'de V = {V0} / {n} = {=V0/n} V.",
        "Sabit süratle taşımada dış kuvvetin işi W = q·(V<sub>son</sub> − V<sub>ilk</sub>) = {q}·10⁻⁶ · ({V0} − {=V0/n}).",
        "W = {=q*(V0-V0/n)} μJ = {W} mJ. (Sık hatalar: başlangıç noktasının potansiyelini unutmak, potansiyeli 1/r² ile azaltmak.)",
      ],
      en: [
        "From the graph: on the surface (r = R) the potential is {V0} V; outside it falls as V = V₀·R/r → at r = {n}R, V = {V0} / {n} = {=V0/n} V.",
        "Moving at constant speed, the work of the external force is W = q·(V<sub>final</sub> − V<sub>initial</sub>) = {q}·10⁻⁶ · ({V0} − {=V0/n}).",
        "W = {=q*(V0-V0/n)} μJ = {W} mJ. (Common mistakes: forgetting the potential at the starting point, letting the potential fall as 1/r².)",
      ],
      de: [
        "Aus dem Diagramm: an der Oberfläche (r = R) beträgt das Potential {V0} V; außen fällt es wie V = V₀·R/r → bei r = {n}R ist V = {V0} / {n} = {=V0/n} V.",
        "Bei konstanter Geschwindigkeit ist die Arbeit der äußeren Kraft W = q·(V<sub>End</sub> − V<sub>Anfang</sub>) = {q}·10⁻⁶ · ({V0} − {=V0/n}).",
        "W = {=q*(V0-V0/n)} μJ = {W} mJ. (Häufige Fehler: das Potential am Startpunkt vergessen, das Potential wie 1/r² abfallen lassen.)",
      ],
    },
    "fiz-sigac-karma-enerji-siralama": {
      tr: [
        "K doğrudan üretecin uçlarına bağlıdır: V<sub>K</sub> = {V} V → E<sub>K</sub> = ½ · {C1} · {V}² = {U1} μJ.",
        "L ve M seridir, yükleri eşittir: C<sub>eş</sub> = {C2}·{C3} / ({C2} + {C3}) → Q = C<sub>eş</sub>·V = {Qs:2} μC.",
        "E<sub>L</sub> = Q² / (2·C<sub>L</sub>) = {U2:2} μJ, E<sub>M</sub> = Q² / (2·C<sub>M</sub>) = {U3:2} μJ. Seri sığaçlarda küçük sığalı olan daha çok enerji depolar. (Sık yanılgı: sığası büyük olan her zaman daha çok enerji depolar.)",
      ],
      en: [
        "K is connected directly across the battery: V<sub>K</sub> = {V} V → E<sub>K</sub> = ½ · {C1} · {V}² = {U1} μJ.",
        "L and M are in series and carry equal charges: C<sub>eq</sub> = {C2}·{C3} / ({C2} + {C3}) → Q = C<sub>eq</sub>·V = {Qs:2} μC.",
        "E<sub>L</sub> = Q² / (2·C<sub>L</sub>) = {U2:2} μJ, E<sub>M</sub> = Q² / (2·C<sub>M</sub>) = {U3:2} μJ. In series the smaller capacitance stores more energy. (Common misconception: the larger capacitance always stores more energy.)",
      ],
      de: [
        "K liegt direkt an der Quelle: V<sub>K</sub> = {V} V → E<sub>K</sub> = ½ · {C1} · {V}² = {U1} μJ.",
        "L und M sind in Reihe und tragen gleiche Ladungen: C<sub>ers</sub> = {C2}·{C3} / ({C2} + {C3}) → Q = C<sub>ers</sub>·V = {Qs:2} μC.",
        "E<sub>L</sub> = Q² / (2·C<sub>L</sub>) = {U2:2} μJ, E<sub>M</sub> = Q² / (2·C<sub>M</sub>) = {U3:2} μJ. In Reihe speichert die kleinere Kapazität mehr Energie. (Häufiger Irrtum: die größere Kapazität speichere immer mehr Energie.)",
      ],
    },
    "fiz-potansiyel-es-potansiyel-yargi": {
      tr: [
        "I. Düzgün alanda E = ΔV / d = {dV} V / {=d/100} m = {E} V/m. I {if:s1 == 1|doğru|yanlış (cm metreye çevrilmemiş)}.",
        "II. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. Elektriksel kuvvetin işi W = q·(V<sub>K</sub> − V<sub>M</sub>) = q · {=VK-VM} V → {if:VK > VM|pozitif|{if:VK < VM|negatif|sıfır}}. II {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|doğru|yanlış}.",
        "III. Alan çizgileri potansiyelin azaldığı yöne, yani {if:sg == 1|sağdan sola|soldan sağa} doğrudur. III {if:(q3 == 1) == (sg == -1)|doğru|yanlış}.",
      ],
      en: [
        "I. In a uniform field E = ΔV / d = {dV} V / {=d/100} m = {E} V/m. I is {if:s1 == 1|true|false (cm not converted to m)}.",
        "II. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. The work of the electric force W = q·(V<sub>K</sub> − V<sub>M</sub>) = q · {=VK-VM} V → {if:VK > VM|positive|{if:VK < VM|negative|zero}}. II is {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|true|false}.",
        "III. Field lines point towards decreasing potential, i.e. from {if:sg == 1|right to left|left to right}. III is {if:(q3 == 1) == (sg == -1)|true|false}.",
      ],
      de: [
        "I. Im homogenen Feld gilt E = ΔV / d = {dV} V / {=d/100} m = {E} V/m. I ist {if:s1 == 1|richtig|falsch (cm nicht in m umgerechnet)}.",
        "II. V<sub>K</sub> = {VK} V, V<sub>M</sub> = {VM} V. Arbeit der elektrischen Kraft W = q·(V<sub>K</sub> − V<sub>M</sub>) = q · {=VK-VM} V → {if:VK > VM|positiv|{if:VK < VM|negativ|null}}. II ist {if:(q2 == 1 and VK > VM) or (q2 == 2 and VK < VM) or (q2 == 3 and VK == VM)|richtig|falsch}.",
        "III. Feldlinien zeigen in Richtung abnehmenden Potentials, also von {if:sg == 1|rechts nach links|links nach rechts}. III ist {if:(q3 == 1) == (sg == -1)|richtig|falsch}.",
      ],
    },
    "fiz-potansiyel-itilen-kure-surat": {
      tr: [
        "Yükler aynı işaretli: hareketli küre itilir, elektriksel potansiyel enerji kinetik enerjiye dönüşür.",
        "ΔE<sub>p</sub> = k·Q·q·(1/r₁ − 1/r₂) = 9·10⁹ · {Q}·10⁻⁶ · {q}·10⁻⁶ · (1/{=r1/100} − 1/{=r2/100}) = {dU:4} J.",
        "½·m·υ² = ΔE<sub>p</sub> → υ = √(2 · {dU:4} / {=m/1000}) ≈ {v:1} m/s.",
      ],
      en: [
        "The charges have the same sign: the moving sphere is repelled and electric potential energy turns into kinetic energy.",
        "ΔE<sub>p</sub> = k·Q·q·(1/r₁ − 1/r₂) = 9·10⁹ · {Q}·10⁻⁶ · {q}·10⁻⁶ · (1/{=r1/100} − 1/{=r2/100}) = {dU:4} J.",
        "½·m·υ² = ΔE<sub>p</sub> → υ = √(2 · {dU:4} / {=m/1000}) ≈ {v:1} m/s.",
      ],
      de: [
        "Die Ladungen haben gleiches Vorzeichen: Die bewegliche Kugel wird abgestoßen, elektrische Lageenergie wird zu kinetischer Energie.",
        "ΔE<sub>p</sub> = k·Q·q·(1/r₁ − 1/r₂) = 9·10⁹ · {Q}·10⁻⁶ · {q}·10⁻⁶ · (1/{=r1/100} − 1/{=r2/100}) = {dU:4} J.",
        "½·m·υ² = ΔE<sub>p</sub> → υ = √(2 · {dU:4} / {=m/1000}) ≈ {v:1} m/s.",
      ],
    },
    "fiz-manyetik-tel-halka-merkez-bileske": {
      tr: [
        "Telin O'daki alanı: B<sub>t</sub> = 2·10⁻⁷ · {I1} / {=d/100} = {Bt:1} μT, yönü sağ el kuralıyla sayfa düzleminden {if:up == 1|içeri|dışarı}.",
        "Halkanın merkezdeki alanı: B<sub>h</sub> = 2π·10⁻⁷ · {I2} / {=r/100} = {Bh:1} μT, yönü {if:cw == 1|içeri (saat yönünde akım)|dışarı (saatin tersi yönde akım)}.",
        "{if:same == 1|Alanlar aynı yönde → toplanır|Alanlar zıt yönde → çıkarılır}: B = {B:1} μT.",
      ],
      en: [
        "Field of the wire at O: B<sub>w</sub> = 2·10⁻⁷ · {I1} / {=d/100} = {Bt:1} μT, by the right-hand rule {if:up == 1|into|out of} the page.",
        "Field of the loop at its centre: B<sub>l</sub> = 2π·10⁻⁷ · {I2} / {=r/100} = {Bh:1} μT, {if:cw == 1|into the page (clockwise current)|out of the page (anticlockwise current)}.",
        "{if:same == 1|Fields in the same direction → add|Fields in opposite directions → subtract}: B = {B:1} μT.",
      ],
      de: [
        "Feld des Drahtes in O: B<sub>D</sub> = 2·10⁻⁷ · {I1} / {=d/100} = {Bt:1} μT, nach der Rechte-Hand-Regel {if:up == 1|in die Zeichenebene hinein|aus der Zeichenebene heraus}.",
        "Feld der Schleife in ihrer Mitte: B<sub>S</sub> = 2π·10⁻⁷ · {I2} / {=r/100} = {Bh:1} μT, {if:cw == 1|hinein (Strom im Uhrzeigersinn)|heraus (Strom gegen den Uhrzeigersinn)}.",
        "{if:same == 1|Gleiche Richtung → addieren|Entgegengesetzte Richtung → subtrahieren}: B = {B:1} μT.",
      ],
    },
    "fiz11-manyetik-makara-degisiklik-degisim": {
      tr: [
        "Akım I = V / R; telin direnci telin uzunluğuyla orantılıdır. Makaranın içindeki alan B = μ·N·I / ℓ; güç P = V·I.",
        "{if:sc == 1|Tel 2 kat uzun → R 2 kat, I yarıya iner; N 2 kat → B = μ·(2N)·(I/2)/ℓ değişmez; P = V·I azalır.|}{if:sc == 2|R ve I aynı; ℓ 2 kat → B yarıya iner; P aynı.|}{if:sc == 3|R ve I aynı; demir çekirdeğin geçirgenliği havadan çok büyük → B artar; P aynı.|}{if:sc == 4|R aynı, V 2 kat → I 2 kat, B 2 kat, P = V·I 4 kat.|}{if:sc == 5|Tel yarı → R yarı, I 2 kat; N yarı → B = μ·(N/2)·(2I)/ℓ değişmez; P 2 kat.|}",
      ],
      en: [
        "Current I = V / R; the wire's resistance is proportional to its length. Field inside B = μ·N·I / ℓ; power P = V·I.",
        "{if:sc == 1|Wire twice as long → R doubles, I halves; N doubles → B = μ·(2N)·(I/2)/ℓ stays the same; P = V·I decreases.|}{if:sc == 2|R and I unchanged; ℓ doubles → B halves; P unchanged.|}{if:sc == 3|R and I unchanged; iron has a far larger permeability than air → B increases; P unchanged.|}{if:sc == 4|R unchanged, V doubles → I doubles, B doubles, P = V·I four times.|}{if:sc == 5|Half the wire → R halves, I doubles; N halves → B = μ·(N/2)·(2I)/ℓ stays the same; P doubles.|}",
      ],
      de: [
        "Strom I = V / R; der Drahtwiderstand ist proportional zur Drahtlänge. Feld im Inneren B = μ·N·I / ℓ; Leistung P = V·I.",
        "{if:sc == 1|Draht doppelt so lang → R verdoppelt, I halbiert; N verdoppelt → B = μ·(2N)·(I/2)/ℓ bleibt gleich; P = V·I sinkt.|}{if:sc == 2|R und I gleich; ℓ verdoppelt → B halbiert; P gleich.|}{if:sc == 3|R und I gleich; Eisen hat eine viel größere Permeabilität als Luft → B steigt; P gleich.|}{if:sc == 4|R gleich, V verdoppelt → I verdoppelt, B verdoppelt, P = V·I vervierfacht.|}{if:sc == 5|Halber Draht → R halbiert, I verdoppelt; N halbiert → B = μ·(N/2)·(2I)/ℓ bleibt gleich; P verdoppelt.|}",
      ],
    },
    "fiz11-induksiyon-cerceve-alana-giris-yuk": {
      tr: [
        "Çerçeve alana girerken içinden geçen akı 0'dan Φ = B·A'ya çıkar: A = {=a/100} · {=b/100} = {=a*b/10000} m² → ΔΦ = {B} · {=a*b/10000} = {=B*a*b/10000} Wb.",
        "Akım I = ε/R, ε = ΔΦ/Δt → geçen yük q = I·Δt = ΔΦ / R (sürate bağlı değil).",
        "q = {=B*a*b/10000} / {R} = {=q/1000} C = {q} mC.",
      ],
      en: [
        "As the frame enters, the flux through it rises from 0 to Φ = B·A: A = {=a/100} · {=b/100} = {=a*b/10000} m² → ΔΦ = {B} · {=a*b/10000} = {=B*a*b/10000} Wb.",
        "Current I = ε/R with ε = ΔΦ/Δt → charge q = I·Δt = ΔΦ / R (independent of the speed).",
        "q = {=B*a*b/10000} / {R} = {=q/1000} C = {q} mC.",
      ],
      de: [
        "Beim Eintreten steigt der Fluss durch den Rahmen von 0 auf Φ = B·A: A = {=a/100} · {=b/100} = {=a*b/10000} m² → ΔΦ = {B} · {=a*b/10000} = {=B*a*b/10000} Wb.",
        "Strom I = ε/R mit ε = ΔΦ/Δt → Ladung q = I·Δt = ΔΦ / R (unabhängig von der Geschwindigkeit).",
        "q = {=B*a*b/10000} / {R} = {=q/1000} C = {q} mC.",
      ],
    },
    "fiz-ozinduksiyon-it-grafik-emk": {
      tr: [
        "Öz-indüksiyon emk'sı akımın değişim hızıyla orantılıdır: ε = L·|Δi/Δt|.",
        "Bu aralıkta akım {if:j == 1|0'dan {i1} A'e|{if:j == 2|{i1} A'den {i2} A'e|{i2} A'den {i3} A'e}} değişir: |Δi| = {di} A, Δt = {Tm} ms.",
        "ε = {=L/1000} H · {di} A / {=Tm/1000} s = {E:2} V. (Sık hatalar: akımın kendisini kullanmak, Δt'ye bölmemek.)",
      ],
      en: [
        "The self-induced emf is proportional to the rate of change of the current: ε = L·|Δi/Δt|.",
        "In this interval the current changes {if:j == 1|from 0 to {i1} A|{if:j == 2|from {i1} A to {i2} A|from {i2} A to {i3} A}}: |Δi| = {di} A, Δt = {Tm} ms.",
        "ε = {=L/1000} H · {di} A / {=Tm/1000} s = {E:2} V. (Common mistakes: using the current itself, not dividing by Δt.)",
      ],
      de: [
        "Die Selbstinduktionsspannung ist proportional zur Änderungsrate des Stroms: ε = L·|Δi/Δt|.",
        "In diesem Intervall ändert sich der Strom {if:j == 1|von 0 auf {i1} A|{if:j == 2|von {i1} A auf {i2} A|von {i2} A auf {i3} A}}: |Δi| = {di} A, Δt = {Tm} ms.",
        "ε = {=L/1000} H · {di} A / {=Tm/1000} s = {E:2} V. (Häufige Fehler: den Strom selbst einsetzen, nicht durch Δt teilen.)",
      ],
    },
    "fiz-manyetik-iki-parcacik-yaricap-periyot-yargi": {
      tr: [
        "I. r = m·υ / (|q|·B) → r<sub>K</sub> / r<sub>L</sub> = ({mK} · {vK} / {qK}) / ({mL} · {vL} / {qL}) = {=nT/gT}/{=dT/gT}. I {if:s1 == 1|doğru|yanlış (sürat hesaba katılmamış)}.",
        "II. T = 2π·m / (|q|·B) süratten bağımsızdır: T<sub>K</sub> ∝ {mK}/{qK}, T<sub>L</sub> ∝ {mL}/{qL} → T<sub>K</sub> {if:TK > TL|>|{if:TK < TL|<|=}} T<sub>L</sub>. II {if:(q2 == 1 and TK > TL) or (q2 == 2 and TK < TL) or (q2 == 3 and TK == TL)|doğru|yanlış}.",
        "III. Kuvvetin yönü yükün işaretine bağlıdır; yükler {if:sK == sL|aynı işaretli → aynı yönde|zıt işaretli → zıt yönde} dolanırlar. III {if:(q3 == 1) == (sK == sL)|doğru|yanlış}.",
      ],
      en: [
        "I. r = m·υ / (|q|·B) → r<sub>K</sub> / r<sub>L</sub> = ({mK} · {vK} / {qK}) / ({mL} · {vL} / {qL}) = {=nT/gT}/{=dT/gT}. I is {if:s1 == 1|true|false (the speed was ignored)}.",
        "II. T = 2π·m / (|q|·B) does not depend on the speed: T<sub>K</sub> ∝ {mK}/{qK}, T<sub>L</sub> ∝ {mL}/{qL} → T<sub>K</sub> {if:TK > TL|>|{if:TK < TL|<|=}} T<sub>L</sub>. II is {if:(q2 == 1 and TK > TL) or (q2 == 2 and TK < TL) or (q2 == 3 and TK == TL)|true|false}.",
        "III. The direction of the force depends on the sign of the charge; the charges {if:sK == sL|have the same sign → same direction|have opposite signs → opposite directions}. III is {if:(q3 == 1) == (sK == sL)|true|false}.",
      ],
      de: [
        "I. r = m·υ / (|q|·B) → r<sub>K</sub> / r<sub>L</sub> = ({mK} · {vK} / {qK}) / ({mL} · {vL} / {qL}) = {=nT/gT}/{=dT/gT}. I ist {if:s1 == 1|richtig|falsch (die Geschwindigkeit wurde vergessen)}.",
        "II. T = 2π·m / (|q|·B) hängt nicht von der Geschwindigkeit ab: T<sub>K</sub> ∝ {mK}/{qK}, T<sub>L</sub> ∝ {mL}/{qL} → T<sub>K</sub> {if:TK > TL|>|{if:TK < TL|<|=}} T<sub>L</sub>. II ist {if:(q2 == 1 and TK > TL) or (q2 == 2 and TK < TL) or (q2 == 3 and TK == TL)|richtig|falsch}.",
        "III. Die Kraftrichtung hängt vom Vorzeichen der Ladung ab; die Ladungen {if:sK == sL|haben gleiches Vorzeichen → gleicher Drehsinn|haben entgegengesetzte Vorzeichen → entgegengesetzter Drehsinn}. III ist {if:(q3 == 1) == (sK == sL)|richtig|falsch}.",
      ],
    },
  });
})();
