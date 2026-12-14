// FİZİK · basinc (10. sınıf) — aile 48: açık uçlu iki kalıp (ölçülen basınçtan derinlik ve kuvvet; katmanlı sıvı/gaz ile iki noktada basınç ve kuvvet).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile48.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "basinc-a48" (10 | basinc, açık uçlu, orta): ölçülen sıvı basıncından derinlik (ters soru), yatay yüzeye basınç kuvveti, başka noktadaki basınç ----------
  {
    const { X, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    // sg: K, S'ye göre +1 daha derinde, −1 daha yukarıda
    const ortak = { h: "P * 1000 / (d * 10)", F: "P * A", hK: "h + sg * Dh", PK: "d * 10 * hK / 1000" };
    // sahne + altta veri satırları; S ve K noktaları
    const bFig = (ciz) => (v, f) => {
      const s = f.svg(320, 204);
      s.add(ciz(f));
      s.add(f.text(85, 174, "P_S = " + f.$("P") + " kPa", { halo: true }), f.text(232, 174, "A = " + f.$("A") + " m²", { halo: true }),
        f.text(85, 196, "Δh = " + f.$("Dh") + " m", { halo: true }), f.text(232, 196, "d = " + f.$("d") + " kg/m³", { halo: true }));
      return s;
    };
    const nokta = (f, x, y, ad, tx, ty) => f.dot(x, y, 3) + f.text(tx, ty, ad, { cls: "b", halo: true });
    const ortakSoru = { tr: "Açık hava basıncı hesaba katılmayacaktır (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.", en: "Ignore atmospheric pressure (g = 10 m/s²). Answer the questions.", de: "Der Luftdruck wird nicht berücksichtigt (g = 10 m/s²). Beantworte die Fragen." };
    QB.add({
      id: "yazili-basinc-olculen-basinctan-derinlik-kuvvet", subject: "fizik", topic: "basinc", grade: 10, level: 2,
      aile: "basinc-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "m", answer: "h", decimals: 2,
          text: L3("S noktasının sıvı yüzeyinden derinliği h kaç m'dir?", "What is the depth h of point S below the liquid surface, in m?", "Wie groß ist die Tiefe h des Punktes S unter der Flüssigkeitsoberfläche in m?"),
          solution: L3("P = d·g·h ⇒ h = P / (d·g) = {P}·10³ / ({d}·10) = {=h:2} m.", "P = d·g·h ⇒ h = P / (d·g) = {P}·10³ / ({d}·10) = {=h:2} m.", "P = d·g·h ⇒ h = P / (d·g) = {P}·10³ / ({d}·10) = {=h:2} m.") },
        { kind: "number", points: 2, unit: "kN", answer: "F", decimals: 2,
          text: L3("S'nin bulunduğu, alanı A olan yatay yüzeye sıvının uyguladığı basınç kuvvetinin büyüklüğü kaç kN'dir?", "What is the magnitude of the pressure force exerted by the liquid on the horizontal surface of area A on which S lies, in kN?", "Wie groß ist der Betrag der Druckkraft der Flüssigkeit auf die waagerechte Fläche mit dem Inhalt A, auf der S liegt, in kN?"),
          solution: L3("Yatay yüzeyin her noktasında basınç aynıdır: F = P·A = {P} kPa · {A} m² = {=F:2} kN.", "The pressure is the same at every point of the horizontal surface: F = P·A = {P} kPa · {A} m² = {=F:2} kN.", "Auf der waagerechten Fläche ist der Druck überall gleich: F = P·A = {P} kPa · {A} m² = {=F:2} kN.") },
        { kind: "number", points: 3, unit: "kPa", answer: "PK", decimals: 2,
          text: L3("K noktasındaki sıvı basıncı kaç kPa'dır?", "What is the liquid pressure at point K, in kPa?", "Wie groß ist der Flüssigkeitsdruck im Punkt K in kPa?"),
          partial: [{ points: 1, text: L3("K'nin derinliğini h ± Δh olarak doğru bulur.", "Finds the depth of K correctly as h ± Δh.", "Bestimmt die Tiefe von K richtig als h ± Δh.") }],
          solution: L3("K, S'den Δh = {Dh} m {if:sg > 0|daha derindedir|daha yukarıdadır}: h<sub>K</sub> = {=h:2} {if:sg > 0|+|−} {Dh} = {=hK:2} m. P<sub>K</sub> = d·g·h<sub>K</sub> = {d} · 10 · {=hK:2} Pa = {=PK:2} kPa.",
            "K is Δh = {Dh} m {if:sg > 0|deeper than|higher than} S: h<sub>K</sub> = {=h:2} {if:sg > 0|+|−} {Dh} = {=hK:2} m. P<sub>K</sub> = d·g·h<sub>K</sub> = {d} · 10 · {=hK:2} Pa = {=PK:2} kPa.",
            "K liegt Δh = {Dh} m {if:sg > 0|tiefer|höher} als S: h<sub>K</sub> = {=h:2} {if:sg > 0|+|−} {Dh} = {=hK:2} m. P<sub>K</sub> = d·g·h<sub>K</sub> = {d} · 10 · {=hK:2} Pa = {=PK:2} kPa.") },
      ],
      scenarios: [
        { // k1 yüzme havuzu: dip süzgecinde sensör, K duvar merdiveninin basamağında (yukarıda)
          vars: { p: { values: [1, 2, 3, 4] }, d: 1000, sg: -1, P: pk(20, 25, 18, 30), A: pk(0.25, 0.36, 0.3, 0.2), Dh: pk(0.8, 1.2, 0.6, 1.5), ...ortak },
          figure: bFig((f) => f.rect(10, 30, 30, 8, "obj") + f.rect(200, 30, 30, 8, "obj") + f.rect(40, 38, 160, 112, "liq") + f.polyline([[40, 38], [40, 150], [200, 150], [200, 38]], "ln thick") +
            f.rect(95, 146, 50, 6, "obj") + nokta(f, 120, 146, "S", 120, 134) + nokta(f, 40, 100, "K", 52, 100) +
            f.dimV(26, 100, 150, "Δh", true) + f.dimV(214, 38, 146, "h")),
          text: X((w) => w("Bir yüzme havuzunun dibindeki yatay süzgeç kapağının ortasında bulunan S sensörü suyun basıncını P<sub>S</sub> = {P} kPa ölçüyor. Kapağın alanı A = {A} m²'dir. Havuz duvarındaki K noktası S'den Δh = {Dh} m yukarıdadır; suyun özkütlesi d = {d} kg/m³'tür. " + ortakSoru.tr,
            "The sensor S in the middle of the horizontal drain cover at the bottom of a swimming pool measures the water pressure as P<sub>S</sub> = {P} kPa. The area of the cover is A = {A} m². Point K on the pool wall is Δh = {Dh} m higher than S; the density of water is d = {d} kg/m³. " + ortakSoru.en,
            "Der Sensor S in der Mitte des waagerechten Abflussdeckels am Boden eines Schwimmbeckens misst den Wasserdruck P<sub>S</sub> = {P} kPa. Der Deckel hat die Fläche A = {A} m². Der Punkt K an der Beckenwand liegt Δh = {Dh} m höher als S; die Dichte des Wassers ist d = {d} kg/m³. " + ortakSoru.de)),
        },
        { // k2 limanda batırılmış beton keson: sensör üst yüzeyde, K alt yüzde (daha derinde)
          vars: { p: { values: [1, 2, 3, 4] }, d: 1030, sg: 1, P: pk(61.8, 82.4, 51.5, 103), A: pk(4, 6, 5, 8), Dh: pk(2, 3, 2.5, 4), ...ortak },
          figure: bFig((f) => f.rect(20, 40, 195, 110, "liq") + f.su(20, 215, 40) + f.ground(20, 215, 150) + f.rect(75, 85, 90, 40, "obj") +
            nokta(f, 120, 85, "S", 120, 74) + nokta(f, 120, 125, "K", 120, 138) + f.dimV(200, 40, 85, "h", true) + f.dimV(180, 85, 125, "Δh")),
          text: X((w) => w("Bir liman inşaatında deniz suyuna batırılmış dikdörtgenler prizması biçimindeki beton kesonun yatay üst yüzeyindeki S sensörü suyun basıncını P<sub>S</sub> = {P} kPa ölçüyor. Üst yüzeyin alanı A = {A} m²'dir. Kesonun alt yüzündeki K noktası S'den Δh = {Dh} m daha derindedir; deniz suyunun özkütlesi d = {d} kg/m³'tür. " + ortakSoru.tr,
            "In a harbour construction a concrete caisson shaped like a rectangular box is sunk in sea water. The sensor S on its horizontal top face measures the water pressure as P<sub>S</sub> = {P} kPa. The top face has area A = {A} m². Point K on the bottom face of the caisson is Δh = {Dh} m deeper than S; the density of sea water is d = {d} kg/m³. " + ortakSoru.en,
            "Beim Bau eines Hafens ist ein quaderförmiger Betonsenkkasten im Meerwasser versenkt. Der Sensor S auf seiner waagerechten Oberseite misst den Wasserdruck P<sub>S</sub> = {P} kPa. Die Oberseite hat die Fläche A = {A} m². Der Punkt K auf der Unterseite liegt Δh = {Dh} m tiefer als S; die Dichte des Meerwassers ist d = {d} kg/m³. " + ortakSoru.de)),
        },
        { // k3 baraj gölü: tabandaki yatay dip kapağında sensör, K baraj yüzünde (yukarıda)
          vars: { p: { values: [1, 2, 3, 4] }, d: 1000, sg: -1, P: pk(200, 300, 250, 150), A: pk(2, 1.5, 3, 2.5), Dh: pk(8, 12, 10, 5), ...ortak },
          figure: bFig((f) => f.poly([[20, 45], [166.8, 45], [150, 150], [20, 150]], "liq") + f.poly([[170, 25], [192, 25], [222, 150], [150, 150]], "obj") + f.ground(20, 222, 150) +
            f.rect(70, 146, 40, 6, "obj") + nokta(f, 90, 146, "S", 90, 134) + nokta(f, 158, 100, "K", 147, 88) +
            f.dimV(30, 45, 146, "h") + f.dimV(128, 100, 150, "Δh", true) + f.line(128, 100, 156, 100, "dash")),
          text: X((w) => w("Bir baraj gölünün tabanındaki yatay dip kapağının ortasında bulunan S sensörü suyun basıncını P<sub>S</sub> = {P} kPa ölçüyor. Dip kapağının alanı A = {A} m²'dir. Baraj gövdesinin su tarafındaki K noktası S'den Δh = {Dh} m yukarıdadır; suyun özkütlesi d = {d} kg/m³'tür. " + ortakSoru.tr,
            "The sensor S in the middle of the horizontal bottom gate on the bed of a dam reservoir measures the water pressure as P<sub>S</sub> = {P} kPa. The gate has area A = {A} m². Point K on the water side of the dam wall is Δh = {Dh} m higher than S; the density of water is d = {d} kg/m³. " + ortakSoru.en,
            "Der Sensor S in der Mitte des waagerechten Grundablassdeckels am Boden eines Stausees misst den Wasserdruck P<sub>S</sub> = {P} kPa. Der Deckel hat die Fläche A = {A} m². Der Punkt K auf der Wasserseite der Staumauer liegt Δh = {Dh} m höher als S; die Dichte des Wassers ist d = {d} kg/m³. " + ortakSoru.de)),
        },
        { // k4 yüzen gemi: tabanda sensör, K gövde yan yüzünde (yukarıda)
          vars: { p: { values: [1, 2, 3, 4] }, d: 1030, sg: -1, P: pk(51.5, 61.8, 41.2, 72.1), A: pk(4, 6, 5, 8), Dh: pk(2, 2.5, 1.5, 3), ...ortak },
          figure: bFig((f) => f.rect(20, 80, 195, 70, "liq") + f.su(20, 215, 80) + f.poly([[45, 60], [195, 60], [180, 115], [60, 115]], "obj") + f.rect(95, 40, 40, 20, "obj") +
            nokta(f, 120, 115, "S", 120, 128) + nokta(f, 184.6, 98, "K", 172, 98) + f.dimV(35, 80, 115, "h", true) + f.dimV(205, 98, 115, "Δh") + f.line(180, 115, 203, 115, "dash") + f.line(187, 98, 203, 98, "dash")),
          text: X((w) => w("Denizde yüzen bir geminin yatay tabanındaki S sensörü suyun basıncını P<sub>S</sub> = {P} kPa ölçüyor. Sensörün bulunduğu yatay taban levhasının alanı A = {A} m²'dir. Gövdenin yan yüzündeki K noktası S'den Δh = {Dh} m yukarıdadır; deniz suyunun özkütlesi d = {d} kg/m³'tür. " + ortakSoru.tr,
            "The sensor S on the horizontal bottom of a ship floating at sea measures the water pressure as P<sub>S</sub> = {P} kPa. The horizontal bottom plate carrying the sensor has area A = {A} m². Point K on the side of the hull is Δh = {Dh} m higher than S; the density of sea water is d = {d} kg/m³. " + ortakSoru.en,
            "Der Sensor S am waagerechten Boden eines auf dem Meer schwimmenden Schiffes misst den Wasserdruck P<sub>S</sub> = {P} kPa. Die waagerechte Bodenplatte mit dem Sensor hat die Fläche A = {A} m². Der Punkt K an der Bordwand liegt Δh = {Dh} m höher als S; die Dichte des Meerwassers ist d = {d} kg/m³. " + ortakSoru.de)),
        },
        { // k5 akvaryum gözlem tüneli: düz cam tavanda sensör, K yan camda (daha derinde)
          vars: { p: { values: [1, 2, 3, 4] }, d: 1000, sg: 1, P: pk(40, 60, 50, 80), A: pk(1.5, 2, 1.2, 2.5), Dh: pk(2, 2.5, 1.5, 2), ...ortak },
          figure: bFig((f) => f.rect(20, 30, 195, 120, "liq") + f.line(20, 30, 215, 30, "ln") + f.ground(20, 215, 150) + f.rect(70, 95, 100, 55, "obj") +
            nokta(f, 120, 95, "S", 120, 108) + nokta(f, 70, 125, "K", 82, 125) + f.dimV(55, 95, 125, "Δh", true) + f.dimV(200, 30, 95, "h")),
          text: X((w) => w("Büyük bir akvaryumun içinden geçen gözlem tünelinin yatay cam tavanındaki S sensörü suyun basıncını P<sub>S</sub> = {P} kPa ölçüyor. Cam tavanın alanı A = {A} m²'dir. Tünelin yan camındaki K noktası S'den Δh = {Dh} m daha derindedir; suyun özkütlesi d = {d} kg/m³'tür. " + ortakSoru.tr,
            "The sensor S on the horizontal glass ceiling of a viewing tunnel running through a large aquarium measures the water pressure as P<sub>S</sub> = {P} kPa. The glass ceiling has area A = {A} m². Point K on the side glass of the tunnel is Δh = {Dh} m deeper than S; the density of water is d = {d} kg/m³. " + ortakSoru.en,
            "Der Sensor S an der waagerechten Glasdecke eines Besuchertunnels durch ein großes Aquarium misst den Wasserdruck P<sub>S</sub> = {P} kPa. Die Glasdecke hat die Fläche A = {A} m². Der Punkt K an der Seitenscheibe des Tunnels liegt Δh = {Dh} m tiefer als S; die Dichte des Wassers ist d = {d} kg/m³. " + ortakSoru.de)),
        },
      ],
    });
  }

  // ---------- Aile "basinc-a48" (10 | basinc, açık uçlu, zor): üst üste katmanlar (sıvılar, piston, basınçlı gaz) — iki noktada basınç + basınç kuvveti ----------
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const ortak = { PKk: "PK / 1000", PLk: "PL / 1000", F: "PL * Am" };
    // sahne + altta en çok 2×3 veri (sol sütun x=85, sağ x=232)
    const kFig = (ciz, veri) => (v, f) => {
      const s = f.svg(320, 222);
      s.add(ciz(f));
      veri(f).forEach((t, i) => s.add(f.text(i % 2 ? 232 : 85, 172 + 22 * Math.floor(i / 2), t, { halo: true })));
      return s;
    };
    const nokta = (f, x, y, ad, tx, ty) => f.dot(x, y, 3) + f.text(tx, ty, ad, { cls: "b", halo: true });
    const sivi = (f, x, y, tr, en, de) => f.text(x, y, FC(f, tr, en, de), { cls: "mut", halo: true });
    const son = { tr: "Açık hava basıncı hesaba katılmayacaktır (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.", en: "Ignore atmospheric pressure (g = 10 m/s²). Answer the questions.", de: "Der Luftdruck wird nicht berücksichtigt (g = 10 m/s²). Beantworte die Fragen." };
    QB.add({
      id: "yazili-basinc-katmanli-iki-nokta-basinc-kuvvet", subject: "fizik", topic: "basinc", grade: 10, level: 3,
      aile: "basinc-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 3, unit: "kPa", answer: "PKk", decimals: 2,
          text: L3("K noktasındaki basınç kaç kPa'dır?", "What is the pressure at point K, in kPa?", "Wie groß ist der Druck im Punkt K in kPa?"),
          partial: [{ points: 1, text: L3("K'nin üstündeki her katmanın basınca katkısını ayrı ayrı yazar.", "Writes the contribution of each layer above K separately.", "Schreibt den Beitrag jeder Schicht über K einzeln auf.") }],
          solution: L3("{if:kurgu == 1|K yağ–sirke sınırındadır: P<sub>K</sub> = d₁·g·h₁ = {d1} · 10 · {h1}·10⁻² = {=PK:0} Pa|}{if:kurgu == 2|K pistonun hemen altındadır: P<sub>K</sub> = G / A<sub>p</sub> = {G} / {Ap} = {=PK:0} Pa|}{if:kurgu == 3|P<sub>K</sub> = P₀ + d·g·h₁ = {P0}·10³ + 1000 · 10 · {h1} = {=PK:0} Pa|}{if:kurgu == 4|K su–cıva sınırındadır: P<sub>K</sub> = 800 · 10 · {h1}·10⁻² + 1000 · 10 · {h2}·10⁻² = {=PK:0} Pa|}{if:kurgu == 5|P<sub>K</sub> = 1000 · 10 · {h1} + 1030 · 10 · ({D} − {h1}) = {=PK:0} Pa|} = {=PKk:2} kPa.",
            "{if:kurgu == 1|K is at the oil–vinegar boundary: P<sub>K</sub> = d₁·g·h₁ = {d1} · 10 · {h1}·10⁻² = {=PK:0} Pa|}{if:kurgu == 2|K is just below the piston: P<sub>K</sub> = G / A<sub>p</sub> = {G} / {Ap} = {=PK:0} Pa|}{if:kurgu == 3|P<sub>K</sub> = P₀ + d·g·h₁ = {P0}·10³ + 1000 · 10 · {h1} = {=PK:0} Pa|}{if:kurgu == 4|K is at the water–mercury boundary: P<sub>K</sub> = 800 · 10 · {h1}·10⁻² + 1000 · 10 · {h2}·10⁻² = {=PK:0} Pa|}{if:kurgu == 5|P<sub>K</sub> = 1000 · 10 · {h1} + 1030 · 10 · ({D} − {h1}) = {=PK:0} Pa|} = {=PKk:2} kPa.",
            "{if:kurgu == 1|K liegt an der Grenze Öl–Essig: P<sub>K</sub> = d₁·g·h₁ = {d1} · 10 · {h1}·10⁻² = {=PK:0} Pa|}{if:kurgu == 2|K liegt direkt unter dem Kolben: P<sub>K</sub> = G / A<sub>p</sub> = {G} / {Ap} = {=PK:0} Pa|}{if:kurgu == 3|P<sub>K</sub> = P₀ + d·g·h₁ = {P0}·10³ + 1000 · 10 · {h1} = {=PK:0} Pa|}{if:kurgu == 4|K liegt an der Grenze Wasser–Quecksilber: P<sub>K</sub> = 800 · 10 · {h1}·10⁻² + 1000 · 10 · {h2}·10⁻² = {=PK:0} Pa|}{if:kurgu == 5|P<sub>K</sub> = 1000 · 10 · {h1} + 1030 · 10 · ({D} − {h1}) = {=PK:0} Pa|} = {=PKk:2} kPa.") },
        { kind: "number", points: 3, unit: "kPa", answer: "PLk", decimals: 2,
          text: L3("L noktasındaki basınç kaç kPa'dır?", "What is the pressure at point L, in kPa?", "Wie groß ist der Druck im Punkt L in kPa?"),
          solution: L3("{if:kurgu == 1|P<sub>L</sub> = P<sub>K</sub> + d₂·g·h₂ = {=PK:0} + {d2} · 10 · {h2}·10⁻²|}{if:kurgu == 2|P<sub>L</sub> = P<sub>K</sub> + d·g·h = {=PK:0} + 1000 · 10 · {h}|}{if:kurgu == 3|P<sub>L</sub> = P₀ + d·g·H = {P0}·10³ + 1000 · 10 · {H}|}{if:kurgu == 4|P<sub>L</sub> = P<sub>K</sub> + 13600 · 10 · {h3}·10⁻² = {=PK:0} + {=13600*10*h3/100:0}|}{if:kurgu == 5|P<sub>L</sub> = P<sub>K</sub> + 1030 · 10 · {H} = {=PK:0} + {=10300*H:0}|} = {=PL:0} Pa = {=PLk:2} kPa.",
            "{if:kurgu == 1|P<sub>L</sub> = P<sub>K</sub> + d₂·g·h₂ = {=PK:0} + {d2} · 10 · {h2}·10⁻²|}{if:kurgu == 2|P<sub>L</sub> = P<sub>K</sub> + d·g·h = {=PK:0} + 1000 · 10 · {h}|}{if:kurgu == 3|P<sub>L</sub> = P₀ + d·g·H = {P0}·10³ + 1000 · 10 · {H}|}{if:kurgu == 4|P<sub>L</sub> = P<sub>K</sub> + 13600 · 10 · {h3}·10⁻² = {=PK:0} + {=13600*10*h3/100:0}|}{if:kurgu == 5|P<sub>L</sub> = P<sub>K</sub> + 1030 · 10 · {H} = {=PK:0} + {=10300*H:0}|} = {=PL:0} Pa = {=PLk:2} kPa.",
            "{if:kurgu == 1|P<sub>L</sub> = P<sub>K</sub> + d₂·g·h₂ = {=PK:0} + {d2} · 10 · {h2}·10⁻²|}{if:kurgu == 2|P<sub>L</sub> = P<sub>K</sub> + d·g·h = {=PK:0} + 1000 · 10 · {h}|}{if:kurgu == 3|P<sub>L</sub> = P₀ + d·g·H = {P0}·10³ + 1000 · 10 · {H}|}{if:kurgu == 4|P<sub>L</sub> = P<sub>K</sub> + 13600 · 10 · {h3}·10⁻² = {=PK:0} + {=13600*10*h3/100:0}|}{if:kurgu == 5|P<sub>L</sub> = P<sub>K</sub> + 1030 · 10 · {H} = {=PK:0} + {=10300*H:0}|} = {=PL:0} Pa = {=PLk:2} kPa.") },
        { kind: "number", points: 2, unit: "N", answer: "F", decimals: 2,
          text: L3("L'nin bulunduğu yatay yüzeye ({if:kurgu == 1|şişenin tabanı|}{if:kurgu == 2|tıpa|}{if:kurgu == 3|vana kapağı|}{if:kurgu == 4|silindirin tabanı|}{if:kurgu == 5|kaçış kapağı|}) etki eden basınç kuvvetinin büyüklüğü kaç N'dur?", "What is the magnitude of the pressure force on the horizontal surface at L ({if:kurgu == 1|bottom of the bottle|}{if:kurgu == 2|stopper|}{if:kurgu == 3|valve cover|}{if:kurgu == 4|bottom of the cylinder|}{if:kurgu == 5|escape hatch|}), in N?", "Wie groß ist der Betrag der Druckkraft auf die waagerechte Fläche bei L ({if:kurgu == 1|Flaschenboden|}{if:kurgu == 2|Stopfen|}{if:kurgu == 3|Ventildeckel|}{if:kurgu == 4|Zylinderboden|}{if:kurgu == 5|Notausstiegsluke|}) in N?"),
          solution: L3("F = P<sub>L</sub>·A = {=PL:0} Pa · {=Am:4} m² = {=F:2} N.", "F = P<sub>L</sub>·A = {=PL:0} Pa · {=Am:4} m² = {=F:2} N.", "F = P<sub>L</sub>·A = {=PL:0} Pa · {=Am:4} m² = {=F:2} N.") },
      ],
      scenarios: [
        { // k1 salata sosu şişesi: zeytinyağı sirkenin üstünde; K arayüzde, L tabanda
          vars: { p: { values: [1, 2, 3, 4] }, d1: 900, d2: 1010, h1: pk(6, 8, 5, 10), h2: pk(10, 12, 8, 9), A: pk(50, 40, 60, 30), PK: "d1 * 10 * h1 / 100", PL: "PK + d2 * 10 * h2 / 100", Am: "A / 10000", ...ortak },
          figure: kFig((f) => f.rect(80, 100, 80, 50, "liq") + f.rect(80, 70, 80, 30, "liq2") + f.polyline([[105, 20], [105, 35], [80, 45], [80, 150], [160, 150], [160, 45], [135, 35], [135, 20]], "ln") +
            sivi(f, 120, 86, "yağ", "oil", "Öl") + sivi(f, 120, 122, "sirke", "vinegar", "Essig") + nokta(f, 80, 100, "K", 68, 100) + nokta(f, 120, 150, "L", 120, 139) +
            f.dimV(174, 70, 100, "h_1") + f.dimV(174, 100, 150, "h_2"),
          (f) => ["d_1 = " + f.$("d1") + " kg/m³", "d_2 = " + f.$("d2") + " kg/m³", "h_1 = " + f.$("h1") + " cm", "h_2 = " + f.$("h2") + " cm", "A = " + f.$("A") + " cm²"]),
          text: X((w) => w("Salata sosu şişesinde zeytinyağı (d₁ = {d1} kg/m³) h₁ = {h1} cm kalınlığında, sirkenin (d₂ = {d2} kg/m³) üstünde duruyor; sirke tabakasının kalınlığı h₂ = {h2} cm'dir. K noktası yağ–sirke sınırında, L noktası şişenin yatay tabanındadır; taban alanı A = {A} cm²'dir. " + son.tr,
            "In a salad dressing bottle a layer of olive oil (d₁ = {d1} kg/m³) of thickness h₁ = {h1} cm floats on vinegar (d₂ = {d2} kg/m³); the vinegar layer is h₂ = {h2} cm thick. Point K is at the oil–vinegar boundary and point L on the horizontal bottom of the bottle, whose area is A = {A} cm². " + son.en,
            "In einer Salatdressingflasche schwimmt eine h₁ = {h1} cm dicke Olivenölschicht (d₁ = {d1} kg/m³) auf Essig (d₂ = {d2} kg/m³); die Essigschicht ist h₂ = {h2} cm dick. Punkt K liegt an der Grenze Öl–Essig, Punkt L am waagerechten Flaschenboden mit der Fläche A = {A} cm². " + son.de)),
        },
        { // k2 ağır pistonlu su silindiri: K pistonun altında, L tabandaki tıpada
          vars: { p: { values: [1, 2, 3, 4] }, G: pk(200, 360, 150, 480), Ap: pk(0.02, 0.03, 0.01, 0.04), h: pk(0.5, 0.8, 0.6, 1.2), a: pk(20, 30, 25, 40), PK: "G / Ap", PL: "PK + 1000 * 10 * h", Am: "a / 10000", ...ortak },
          figure: kFig((f) => f.rect(80, 57, 80, 93, "liq") + f.polyline([[80, 20], [80, 150], [160, 150], [160, 20]], "ln") + f.rect(80, 45, 80, 12, "obj") + f.arrow(120, 22, 120, 43, "ln") + f.text(133, 26, "G", { cls: "b", halo: true }) +
            f.rect(105, 147, 30, 6, "obj") + nokta(f, 120, 57, "K", 120, 70) + nokta(f, 120, 147, "L", 120, 136) + f.dimV(174, 57, 147, "h"),
          (f) => ["G = " + f.$("G") + " N", "A_p = " + f.$("Ap") + " m²", "h = " + f.$("h") + " m", "A = " + f.$("a") + " cm²"]),
          text: X((w) => w("Düşey bir silindirdeki suyun (d = 1000 kg/m³) üstünde, kesit alanı A<sub>p</sub> = {Ap} m² olan ve silindire sürtünmeden oturan G = {G} N ağırlığında bir piston dengededir. K noktası pistonun hemen altında, L noktası pistondan h = {h} m aşağıda, silindirin tabanındaki alanı A = {a} cm² olan yatay tıpanın üstündedir. " + son.tr,
            "On top of the water (d = 1000 kg/m³) in a vertical cylinder, a piston of weight G = {G} N and cross-sectional area A<sub>p</sub> = {Ap} m² rests without friction in equilibrium. Point K is just below the piston and point L is h = {h} m below the piston, on the horizontal stopper of area A = {a} cm² in the bottom of the cylinder. " + son.en,
            "Auf dem Wasser (d = 1000 kg/m³) in einem senkrechten Zylinder ruht reibungsfrei ein Kolben mit dem Gewicht G = {G} N und der Querschnittsfläche A<sub>p</sub> = {Ap} m² im Gleichgewicht. Punkt K liegt direkt unter dem Kolben, Punkt L liegt h = {h} m unter dem Kolben auf dem waagerechten Stopfen mit der Fläche A = {a} cm² im Zylinderboden. " + son.de)),
        },
        { // k3 kapalı tank: üstte basınçlı hava (manometre P₀), K yan duvarda, L tabandaki vanada
          vars: { p: { values: [1, 2, 3, 4] }, P0: pk(50, 80, 60, 120), h1: pk(1, 1.5, 2, 0.8), H: pk(3, 4, 5, 2.5), a: pk(50, 40, 80, 100), PK: "P0 * 1000 + 1000 * 10 * h1", PL: "P0 * 1000 + 1000 * 10 * H", Am: "a / 10000", ...ortak },
          figure: kFig((f) => f.rect(70, 55, 110, 95, "liq") + f.rect(70, 25, 110, 125, "ln") + f.line(125, 17, 125, 25, "ln") + f.circle(125, 11, 7, "obj") + f.text(140, 13, "P_0", { cls: "b", halo: true, a: "start" }) +
            f.rect(110, 147, 30, 6, "obj") + nokta(f, 70, 85, "K", 82, 85) + nokta(f, 125, 147, "L", 125, 136) + f.dimV(56, 55, 85, "h_1", true) + f.dimV(194, 55, 147, "H"),
          (f) => ["P_0 = " + f.$("P0") + " kPa", "h_1 = " + f.$("h1") + " m", "H = " + f.$("H") + " m", "A = " + f.$("a") + " cm²"]),
          text: X((w) => w("Kapalı bir su tankında (d = 1000 kg/m³) suyun üstündeki basınçlı havanın basıncını tankın tepesindeki manometre P₀ = {P0} kPa gösteriyor. K noktası yan duvarda, su yüzeyinden h₁ = {h1} m derinde; L noktası su yüzeyinden H = {H} m derinde, tabandaki alanı A = {a} cm² olan yatay vana kapağındadır. " + son.tr,
            "In a closed water tank (d = 1000 kg/m³) the gauge on top shows the pressure of the compressed air above the water as P₀ = {P0} kPa. Point K is on the side wall, h₁ = {h1} m below the water surface; point L is H = {H} m below the surface, on the horizontal valve cover of area A = {a} cm² in the bottom. " + son.en,
            "In einem geschlossenen Wassertank (d = 1000 kg/m³) zeigt das Manometer oben den Druck der Druckluft über dem Wasser als P₀ = {P0} kPa an. Punkt K liegt an der Seitenwand h₁ = {h1} m unter der Wasseroberfläche, Punkt L liegt H = {H} m unter der Oberfläche auf dem waagerechten Ventildeckel mit der Fläche A = {a} cm² im Boden. " + son.de)),
        },
        { // k4 dereceli silindirde yağ–su–cıva; K su–cıva sınırında, L tabanda
          vars: { p: { values: [1, 2, 3, 4] }, h1: pk(5, 4, 6, 8), h2: pk(10, 8, 12, 6), h3: pk(2, 3, 1, 2), A: pk(20, 25, 15, 30), PK: "800 * 10 * h1 / 100 + 1000 * 10 * h2 / 100", PL: "PK + 13600 * 10 * h3 / 100", Am: "A / 10000", ...ortak },
          figure: kFig((f) => f.rect(100, 125, 40, 15, "liq3") + f.rect(100, 85, 40, 40, "liq") + f.rect(100, 60, 40, 25, "liq2") + f.polyline([[100, 10], [100, 140], [140, 140], [140, 10]], "ln") +
            nokta(f, 100, 125, "K", 88, 125) + nokta(f, 120, 140, "L", 120, 153) + f.dimV(152, 60, 85, "h_1") + f.dimV(152, 85, 125, "h_2") + f.dimV(152, 125, 140, "h_3") +
            sivi(f, 215, 73, "yağ", "oil", "Öl") + sivi(f, 215, 105, "su", "water", "Wasser") + sivi(f, 215, 133, "cıva", "mercury", "Quecksilber"),
          (f) => ["h_1 = " + f.$("h1") + " cm", "h_2 = " + f.$("h2") + " cm", "h_3 = " + f.$("h3") + " cm", "A = " + f.$("A") + " cm²"]),
          text: X((w) => w("Bir dereceli silindirde alttan üste cıva (13600 kg/m³), su (1000 kg/m³) ve yağ (800 kg/m³) katmanları vardır; kalınlıkları sırasıyla h₃ = {h3} cm, h₂ = {h2} cm ve h₁ = {h1} cm'dir. K noktası su–cıva sınırında, L noktası silindirin alanı A = {A} cm² olan yatay tabanındadır. " + son.tr,
            "A graduated cylinder holds, from bottom to top, layers of mercury (13600 kg/m³), water (1000 kg/m³) and oil (800 kg/m³) with thicknesses h₃ = {h3} cm, h₂ = {h2} cm and h₁ = {h1} cm. Point K is at the water–mercury boundary and point L on the horizontal bottom of the cylinder, of area A = {A} cm². " + son.en,
            "Ein Messzylinder enthält von unten nach oben Schichten aus Quecksilber (13600 kg/m³), Wasser (1000 kg/m³) und Öl (800 kg/m³) mit den Dicken h₃ = {h3} cm, h₂ = {h2} cm und h₁ = {h1} cm. Punkt K liegt an der Grenze Wasser–Quecksilber, Punkt L am waagerechten Zylinderboden mit der Fläche A = {A} cm². " + son.de)),
        },
        { // k5 haliçte denizaltı: üstte tatlı su tabakası, altta deniz suyu; K gövde üstünde, L alttaki kaçış kapağında
          vars: { p: { values: [1, 2, 3, 4] }, h1: pk(5, 4, 6, 3), D: pk(20, 25, 30, 15), H: pk(8, 10, 9, 7), a: pk(0.5, 0.6, 0.4, 0.8), PK: "1000 * 10 * h1 + 1030 * 10 * (D - h1)", PL: "PK + 1030 * 10 * H", Am: "a", ...ortak },
          figure: kFig((f) => f.rect(20, 55, 195, 95, "liq") + f.rect(20, 30, 195, 25, "liq2") + f.line(62, 55, 215, 55, "dash") + f.su(20, 215, 30) + f.ground(20, 215, 150) +
            f.rect(70, 90, 110, 30, "obj", 14) + f.rect(110, 78, 22, 12, "obj") + f.rect(112, 117, 26, 6, "obj") + nokta(f, 150, 90, "K", 150, 80) + nokta(f, 125, 120, "L", 148, 131) +
            f.dimV(200, 30, 55, "h_1", true) + f.dimV(32, 30, 90, "D") + f.dimV(195, 90, 120, "H") + sivi(f, 100, 44, "tatlı su", "fresh water", "Süßwasser"),
          (f) => ["h_1 = " + f.$("h1") + " m", "D = " + f.$("D") + " m", "H = " + f.$("H") + " m", "A = " + f.$("a") + " m²"]),
          text: X((w) => w("Bir haliçte deniz suyunun (1030 kg/m³) üstünde h₁ = {h1} m kalınlığında tatlı su (1000 kg/m³) tabakası vardır. Bir denizaltının üst yüzündeki K noktası su yüzeyinden D = {D} m derindedir; gövdenin yüksekliği H = {H} m'dir ve L noktası alt yüzdeki alanı A = {a} m² olan yatay kaçış kapağındadır. " + son.tr,
            "In an estuary a layer of fresh water (1000 kg/m³) h₁ = {h1} m thick lies on sea water (1030 kg/m³). Point K on the top of a submarine is D = {D} m below the water surface; the hull is H = {H} m high, and point L is on the horizontal escape hatch of area A = {a} m² on the underside. " + son.en,
            "In einer Flussmündung liegt auf dem Meerwasser (1030 kg/m³) eine h₁ = {h1} m dicke Süßwasserschicht (1000 kg/m³). Punkt K auf der Oberseite eines U-Boots liegt D = {D} m unter der Wasseroberfläche; der Rumpf ist H = {H} m hoch, und Punkt L liegt auf der waagerechten Notausstiegsluke mit der Fläche A = {a} m² an der Unterseite. " + son.de)),
        },
      ],
    });
  }
})();
