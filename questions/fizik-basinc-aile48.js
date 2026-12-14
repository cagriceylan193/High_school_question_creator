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
})();
