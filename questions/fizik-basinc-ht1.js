// FİZİK · basınç (9. sınıf) — #164 (ht1): açık uçlu kalıplar (U borusunda karışmayan iki sıvı, ...).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-ht1.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);

  // Dikdörtgen kollu U borusu. o: {xl, wl, wr, gap = 30, yb = 176, bt = 24, top = 22, A (alt sıvı sınıfı), yLA, yRA (alt sıvının sol/sağ yüzeyi),
  //   B + yLB (solda üst sıvı), C + yRC (sağda üst sıvı)}
  const uSekil = (f, o) => {
    const gap = o.gap || 30, yb = o.yb || 176, bt = o.bt || 24, top = o.top || 22, yi = yb - bt, xr = o.xl + o.wl + gap, xe = xr + o.wr, A = o.A || "liq";
    let g = f.rect(o.xl, o.yLA, o.wl, yi - o.yLA, A) + f.rect(xr, o.yRA, o.wr, yi - o.yRA, A) + f.rect(o.xl, yi, xe - o.xl, bt, A);
    if (o.B) g += f.rect(o.xl, o.yLB, o.wl, o.yLA - o.yLB, o.B);
    if (o.C) g += f.rect(xr, o.yRC, o.wr, o.yRA - o.yRC, o.C);
    g += f.polyline([[o.xl, top], [o.xl, yb], [xe, yb], [xe, top]]) + f.polyline([[o.xl + o.wl, top], [o.xl + o.wl, yi], [xr, yi], [xr, top]]);
    return g + f.text(o.xl + o.wl / 2, top - 11, "P₀", { cls: "mut" }) + f.text(xr + o.wr / 2, top - 11, "P₀", { cls: "mut" });
  };
  const nots = (s, f, x, y0, arr) => arr.forEach((t, i) => s.add(f.text(x, y0 + 18 * i, t, { a: "start", halo: true, size: 11 })));

  // ---------- yazili-basinc-ht1-u-borusu-iki-sivi (9 | basinc | orta): karışmayan iki sıvı, arayüzde basınç dengesi ----------
  {
    const kg = (n) => n; // yalnız okunurluk
    QB.add({
      id: "yazili-basinc-ht1-u-borusu-iki-sivi", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "ht1-u-borusu", type: "yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 2, unit: U("kPa"), answer: "a1", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Sıvı sütununun basıncını P = d · g · h ile yazar (g = 10 m/s²).", "Writes the pressure of the liquid column as P = d · g · h (g = 10 m/s²).", "Schreibt den Druck der Flüssigkeitssäule als P = d · g · h (g = 10 m/s²).") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "number", points: 3, unit: "", answer: "a2", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Aynı yatay düzeyde (iki sıvının ara yüzü) iki koldaki basınçları eşitler.", "Equates the pressures in the two arms at the same horizontal level (the interface).", "Setzt die Drücke in beiden Schenkeln auf gleicher Höhe (Grenzfläche) gleich.") }, { points: 1, text: L3("Eşitliği doğru düzenler (açık hava basıncı sadeleşir).", "Rearranges the equation correctly (atmospheric pressure cancels).", "Stellt die Gleichung richtig um (Luftdruck kürzt sich).") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "text", points: 3,
          text: L3("Ara yüz düzeyinde iki koldaki basınçları neden eşit aldığınızı ve açık hava basıncının sonucu neden etkilemediğini açıklayınız.", "Explain why you took the pressures in the two arms to be equal at the interface level, and why atmospheric pressure does not affect the result.", "Erkläre, warum du die Drücke in beiden Schenkeln auf Höhe der Grenzfläche gleichgesetzt hast und warum der Luftdruck das Ergebnis nicht beeinflusst."),
          model: L3("Durgun bir sıvıda aynı yatay düzeydeki noktaların basıncı eşittir; sıvılar tabanda birbirine bağlı olduğundan ara yüz düzeyinde iki koldan gelen basınçlar dengededir, aksi halde sıvı akardı. Her iki kol da açık olduğundan her iki taraftaki basınca aynı P₀ eklenir ve eşitlikte sadeleşir; yalnız sıvı sütunlarının d · g · h değerleri karşılaştırılır.",
            "In a liquid at rest, points at the same horizontal level have equal pressure; because the liquids are connected at the bottom, the pressures from the two arms balance at the interface level, otherwise the liquid would flow. Both arms are open, so the same P₀ is added on both sides and cancels; only the d · g · h values of the liquid columns are compared.",
            "In einer ruhenden Flüssigkeit herrscht auf gleicher Höhe gleicher Druck; da die Flüssigkeiten unten verbunden sind, halten sich die Drücke beider Schenkel auf Höhe der Grenzfläche die Waage, sonst würde die Flüssigkeit fließen. Beide Schenkel sind offen, daher kommt auf beiden Seiten dasselbe P₀ hinzu und kürzt sich; verglichen werden nur die Werte d · g · h der Säulen."),
          rubric: [
            { points: 1, text: L3("Aynı düzeydeki noktalarda (durgun sıvıda) basıncın eşit olduğunu söyler.", "States that pressure is equal at points at the same level (liquid at rest).", "Nennt, dass der Druck auf gleicher Höhe (ruhende Flüssigkeit) gleich ist.") },
            { points: 1, text: L3("Dengenin (akış olmamasının) basınç eşitliğiyle ilişkisini belirtir.", "Relates the equilibrium (no flow) to the equality of pressures.", "Verknüpft das Gleichgewicht (kein Fließen) mit der Druckgleichheit.") },
            { points: 1, text: L3("P₀'ın iki tarafta da bulunduğunu ve sadeleştiğini yazar.", "Writes that P₀ is present on both sides and cancels.", "Schreibt, dass P₀ auf beiden Seiten vorkommt und sich kürzt.") }] },
      ],
      scenarios: [
        { // k1 su sağda, yağ solda: yağın özkütlesi
          vars: { r: { values: [0.7, 0.8, 0.9] }, hx: { values: [20, 30, 40] }, hs: "r * hx", a1: "hs / 10", a2: "a1 * 10 / hx" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 2.2, yLA = 130, yLB = yLA - v.hx * sc, yRA = yLA - v.hs * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq", B: "liq2", C: null, yLA, yRA, yLB }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hx) + " cm", true, true), f.dimV(180, yRA, yLA, f.n(v.hs) + " cm", false, true));
            nots(s, f, 244, 60, [FC(f, "su", "water", "Wasser") + " (1 g/cm³)", FC(f, "yağ (özkütle ?)", "oil (density ?)", "Öl (Dichte ?)")]);
            return s;
          },
          text: X((w) => w("U biçimli bir cam borunun sol koluna su, sonra üzerine suyla karışmayan bir yağ dökülüyor. Denge kurulduğunda yağ sütunu {hx} cm, ara yüzün üstünde kalan sağ koldaki su sütunu {hs} cm'dir (şekil). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "Water and then an oil that does not mix with water are poured into the left arm of a U-shaped glass tube. At equilibrium the oil column is {hx} cm high and the water column in the right arm above the interface level is {hs} cm (figure). The density of water is 1 g/cm³, g = 10 m/s².",
            "In den linken Schenkel eines U-förmigen Glasrohrs werden Wasser und danach ein nicht mischbares Öl gegossen. Im Gleichgewicht ist die Ölsäule {hx} cm hoch, die Wassersäule im rechten Schenkel über der Grenzfläche {hs} cm (Abbildung). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Sağ koldaki su sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the water column in the right arm produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Wassersäule im rechten Schenkel auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 1000 kg/m³ · 10 m/s² · {=hs/100:3} m = {=hs*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 kg/m³ · 10 m/s² · {=hs/100:3} m = {=hs*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 kg/m³ · 10 m/s² · {=hs/100:3} m = {=hs*100:0} Pa = {a1} kPa.") },
            { unit: U("g/cm³"), text: L3("Yağın özkütlesi kaç g/cm³'tür?", "What is the density of the oil, in g/cm³?", "Wie groß ist die Dichte des Öls in g/cm³?"),
              solution: L3("Sol koldaki yağ sütununun basıncı da {a1} kPa'dır: d · 10 · {=hx/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "The pressure of the oil column in the left arm is also {a1} kPa: d · 10 · {=hx/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Der Druck der Ölsäule im linken Schenkel beträgt ebenfalls {a1} kPa: d · 10 · {=hx/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.") },
            {},
          ],
        },
        { // k2 tabanda kloroform-benzeri yoğun sıvı, solda su sütunu: bilinmeyen alt sıvı
          vars: { r: { values: [1.2, 1.5, 1.6] }, dh: { values: [10, 20] }, hw: "r * dh", a1: "hw / 10", a2: "a1 * 10 / dh" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 3, yLA = 130, yLB = yLA - v.hw * sc, yRA = yLA - v.dh * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq3", B: "liq", yLA, yRA, yLB }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hw) + " cm", true, true), f.dimV(180, yRA, yLA, f.n(v.dh) + " cm", false, true));
            nots(s, f, 244, 60, [FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), FC(f, "sıvı X (özkütle ?)", "liquid X (density ?)", "Flüssigkeit X (Dichte ?)")]);
            return s;
          },
          text: X((w) => w("U borusunun tabanında suyla karışmayan, sudan yoğun bir X sıvısı bulunuyor. Sol koldaki X sıvısının üzerine {hw} cm yüksekliğinde su sütunu konuyor; denge kurulduğunda sağ koldaki X yüzeyi, sol koldaki su–X ara yüzünden {dh} cm yukarıdadır (şekil). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "A liquid X that does not mix with water and is denser than water fills the bottom of a U-tube. A water column {hw} cm high is placed on the X liquid in the left arm; at equilibrium the X surface in the right arm is {dh} cm above the water–X interface in the left arm (figure). The density of water is 1 g/cm³, g = 10 m/s².",
            "Am Boden eines U-Rohrs befindet sich eine mit Wasser nicht mischbare, dichtere Flüssigkeit X. Auf die X-Flüssigkeit im linken Schenkel wird eine {hw} cm hohe Wassersäule gegeben; im Gleichgewicht liegt die X-Oberfläche im rechten Schenkel {dh} cm über der Grenzfläche Wasser–X im linken Schenkel (Abbildung). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Sol koldaki su sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the water column in the left arm produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Wassersäule im linken Schenkel auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.") },
            { unit: U("g/cm³"), text: L3("X sıvısının özkütlesi kaç g/cm³'tür?", "What is the density of liquid X, in g/cm³?", "Wie groß ist die Dichte der Flüssigkeit X in g/cm³?"),
              solution: L3("Ara yüz düzeyinde sağ koldaki X sütunu ({dh} cm) da {a1} kPa yapar: d · 10 · {=dh/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "At the interface level the X column in the right arm ({dh} cm) also gives {a1} kPa: d · 10 · {=dh/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Auf Höhe der Grenzfläche liefert auch die X-Säule im rechten Schenkel ({dh} cm) {a1} kPa: d · 10 · {=dh/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.") },
            {},
          ],
        },
        { // k3 tabanda cıva, solda su: cıva seviye farkı istenir
          vars: { dh: { values: [2, 3, 4] }, hw: "13.6 * dh", a1: "hw / 10", a2: "a1 * 10 / 13.6" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 1.7, yLA = 140, yLB = yLA - v.hw * sc, yRA = yLA - v.dh * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq3", B: "liq", yLA, yRA, yLB }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hw) + " cm", true, true), f.dimV(180, yRA, yLA, "Δh", false, true));
            nots(s, f, 244, 50, [FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), FC(f, "cıva (13,6 g/cm³)", "mercury (13.6 g/cm³)", "Quecksilber (13,6 g/cm³)")]);
            return s;
          },
          text: X((w) => w("Cıva dolu bir U borusunun sol koluna {hw} cm yüksekliğinde su sütunu dökülüyor. Sol koldaki su–cıva ara yüzü ile sağ koldaki cıva yüzeyi arasındaki yükseklik farkı Δh'tır (şekil). Cıvanın özkütlesi 13,6 g/cm³, suyunki 1 g/cm³, g = 10 m/s²'dir.",
            "A water column {hw} cm high is poured into the left arm of a U-tube filled with mercury. The height difference between the water–mercury interface in the left arm and the mercury surface in the right arm is Δh (figure). The density of mercury is 13.6 g/cm³, that of water 1 g/cm³, g = 10 m/s².",
            "In den linken Schenkel eines mit Quecksilber gefüllten U-Rohrs wird eine {hw} cm hohe Wassersäule gegossen. Der Höhenunterschied zwischen der Grenzfläche Wasser–Quecksilber links und der Quecksilberoberfläche rechts ist Δh (Abbildung). Die Dichte von Quecksilber beträgt 13,6 g/cm³, die von Wasser 1 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Su sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the water column produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Wassersäule auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.") },
            { unit: "cm", text: L3("Cıva yüzeyleri arasındaki Δh kaç cm'dir?", "What is the height difference Δh between the mercury surfaces, in cm?", "Wie groß ist der Höhenunterschied Δh der Quecksilberoberflächen in cm?"),
              solution: L3("Sağ koldaki Δh yüksekliğindeki cıva da {a1} kPa yapar: 13600 · 10 · Δh = {=a1*1000:0} Pa → Δh = {a2} cm.", "The mercury of height Δh in the right arm also gives {a1} kPa: 13600 · 10 · Δh = {=a1*1000:0} Pa → Δh = {a2} cm.", "Das Quecksilber der Höhe Δh im rechten Schenkel liefert ebenfalls {a1} kPa: 13600 · 10 · Δh = {=a1*1000:0} Pa → Δh = {a2} cm.") },
            {},
          ],
        },
        { // k4 farklı kesitli kollar: dökülen yağ hacminden sütun yüksekliği
          vars: { A1: { values: [4, 5] }, V: { values: [80, 100, 120, 160] }, hx: "V / A1", hs: "0.8 * hx", a1: "hx", a2: "hs" },
          where: ["V / A1 <= 40", "V / A1 >= 16"],
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 2.4, yLA = 130, yLB = yLA - v.hx * sc, yRA = yLA - 0.8 * v.hx * sc, wl = v.A1 === 5 ? 50 : 40;
            s.add(uSekil(f, { xl: 60, wl, wr: 20, gap: 28, A: "liq", B: "liq2", yLA, yRA, yLB }), f.dashed(32, yLA, 200, yLA));
            nots(s, f, 224, 40, [FC(f, "yağ: 0,8 g/cm³", "oil: 0.8 g/cm³", "Öl: 0,8 g/cm³"), FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³"), FC(f, "sol kol: " + v.A1 + " cm²", "left arm: " + v.A1 + " cm²", "linker Schenkel: " + v.A1 + " cm²"), FC(f, "sağ kol: 2 cm²", "right arm: 2 cm²", "rechter Schenkel: 2 cm²")]);
            return s;
          },
          text: X((w) => w("Su dolu U borusunun iki kolunun kesit alanları {A1} cm² (sol) ve 2 cm² (sağ)'dir. Sol koldaki suyun üzerine {V} cm³ yağ (özkütlesi 0,8 g/cm³) dökülüyor ve denge kuruluyor. Yağ sol kolda tek bir sütun oluşturur. Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "The two arms of a water-filled U-tube have cross-sectional areas of {A1} cm² (left) and 2 cm² (right). {V} cm³ of oil (density 0.8 g/cm³) is poured onto the water in the left arm and equilibrium is reached. The oil forms a single column in the left arm. The density of water is 1 g/cm³, g = 10 m/s².",
            "Die beiden Schenkel eines mit Wasser gefüllten U-Rohrs haben die Querschnitte {A1} cm² (links) und 2 cm² (rechts). Auf das Wasser im linken Schenkel werden {V} cm³ Öl (Dichte 0,8 g/cm³) gegossen, bis Gleichgewicht herrscht. Das Öl bildet im linken Schenkel eine einzige Säule. Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: "cm", answer: "a1", decimals: 1, text: L3("Yağ sütununun yüksekliği kaç cm'dir? (h = V / A)", "How high is the oil column, in cm? (h = V / A)", "Wie hoch ist die Ölsäule in cm? (h = V / A)"),
              partial: [{ points: 1, text: L3("Hacmi kesit alanına bölerek yüksekliği bulur.", "Finds the height by dividing the volume by the cross-sectional area.", "Findet die Höhe, indem sie das Volumen durch die Querschnittsfläche teilt.") }],
              solution: L3("h = V / A = {V} cm³ / {A1} cm² = {a1} cm.", "h = V / A = {V} cm³ / {A1} cm² = {a1} cm.", "h = V / A = {V} cm³ / {A1} cm² = {a1} cm.") },
            { unit: "cm", decimals: 1, text: L3("Sağ koldaki su yüzeyi, ara yüz düzeyinin kaç cm üstündedir?", "How many cm above the interface level is the water surface in the right arm?", "Wie viele cm liegt die Wasseroberfläche im rechten Schenkel über der Grenzfläche?"),
              solution: L3("Ara yüz düzeyinde basınçlar eşit: 800 · 10 · {=a1/100:3} = 1000 · 10 · h → h = {a2} cm. Kesit alanı sonucu etkilemez, yalnız yağ sütununun yüksekliği önemlidir.", "Pressures are equal at the interface level: 800 · 10 · {=a1/100:3} = 1000 · 10 · h → h = {a2} cm. The cross-sectional area does not matter; only the height of the oil column does.", "Auf Höhe der Grenzfläche sind die Drücke gleich: 800 · 10 · {=a1/100:3} = 1000 · 10 · h → h = {a2} cm. Der Querschnitt spielt keine Rolle, nur die Höhe der Ölsäule.") },
            {},
          ],
        },
        { // k5 iki kolda farklı üst sıvı, ara yüzler aynı düzeyde: bilinmeyen özkütle
          vars: { hB: { values: [14, 21, 28, 35] }, hC: "hB * 8 / 7", a1: "0.8 * hB / 10", a2: "a1 * 10 / hC" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 2.3, yLA = 134, yLB = yLA - v.hB * sc, yRC = yLA - v.hC * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq", B: "liq2", C: "liq3", yLA, yRA: yLA, yLB, yRC }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hB) + " cm", true, true), f.dimV(180, yRC, yLA, f.n(v.hC) + " cm", false, true));
            nots(s, f, 244, 60, [FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), FC(f, "yağ (0,8 g/cm³)", "oil (0.8 g/cm³)", "Öl (0,8 g/cm³)"), FC(f, "sıvı Y (özkütle ?)", "liquid Y (density ?)", "Y (Dichte ?)")]);
            return s;
          },
          text: X((w) => w("U borusuna önce su konuyor. Sol koldaki suyun üstüne {hB} cm yağ (özkütlesi 0,8 g/cm³), sağ koldaki suyun üstüne ise {hC} cm yüksekliğinde özkütlesi bilinmeyen Y sıvısı dökülüyor. Her iki kolda da su–üst sıvı ara yüzü aynı yatay düzeyde kalıyor (şekil). g = 10 m/s²'dir.",
            "Water is first poured into a U-tube. {hB} cm of oil (density 0.8 g/cm³) is poured onto the water in the left arm and {hC} cm of a liquid Y of unknown density onto the water in the right arm. The water–top liquid interface stays at the same horizontal level in both arms (figure). g = 10 m/s².",
            "In ein U-Rohr wird zuerst Wasser gefüllt. Auf das Wasser im linken Schenkel kommen {hB} cm Öl (Dichte 0,8 g/cm³), auf das im rechten Schenkel {hC} cm einer Flüssigkeit Y unbekannter Dichte. Die Grenzfläche Wasser–obere Flüssigkeit liegt in beiden Schenkeln auf gleicher Höhe (Abbildung). g = 10 m/s².")),
          parts: [
            { text: L3("Yağ sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the oil column produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Ölsäule auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 800 · 10 · {=hB/100:3} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 800 · 10 · {=hB/100:3} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 800 · 10 · {=hB/100:3} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("g/cm³"), text: L3("Y sıvısının özkütlesi kaç g/cm³'tür?", "What is the density of liquid Y, in g/cm³?", "Wie groß ist die Dichte der Flüssigkeit Y in g/cm³?"),
              solution: L3("Ara yüzler aynı düzeyde olduğundan Y sütunu da {a1} kPa yapar: d · 10 · {=hC/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Since the interfaces are at the same level, the Y column also gives {a1} kPa: d · 10 · {=hC/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Da die Grenzflächen auf gleicher Höhe liegen, liefert auch die Y-Säule {a1} kPa: d · 10 · {=hC/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.") },
            {},
          ],
        },
      ],
    });
  }

  // ---------- yazili-basinc-ht1-barometre-cmhg (9 | basinc | orta): cıva barometresi, cmHg → kPa, yükseklik ----------
  // Düşey Torricelli tüpü: dish (x0 merkez), tüp genişliği 20; yH = sütun üst ucu; yS = kap yüzeyi.
  const barSekil = (f, o) => {
    const x0 = o.x0, yS = o.yS || 160, top = o.top || 22;
    let g = f.rect(x0 - 55, yS, 110, 18, "liq3") + f.polyline([[x0 - 55, yS - 8], [x0 - 55, yS + 18], [x0 + 55, yS + 18], [x0 + 55, yS - 8]]);
    g += f.rect(x0 - 12, o.yH, 24, yS + 10 - o.yH, "liq3") + f.polyline([[x0 - 12, top], [x0 - 12, yS + 10], [x0 + 12, yS + 10], [x0 + 12, top]]);
    g += f.line(x0 - 12, top, x0 + 12, top);
    g += f.dashed(x0 + 16, o.yH, x0 + 40, o.yH) + f.dashed(x0 + 16, yS, x0 + 40, yS) + f.dimV(x0 + 36, o.yH, yS, o.hEt, false, true);
    return g;
  };
  {
    QB.add({
      id: "yazili-basinc-ht1-barometre-cmhg", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "ht1-barometre", type: "yazili", outcome: "FİZ.9.3.4",
      parts: [
        { kind: "number", points: 2, unit: U("kPa"), answer: "a1", decimals: 1,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Basıncı P = d · g · h ile kurar (cıva için d = 13 600 kg/m³).", "Sets up the pressure as P = d · g · h (d = 13 600 kg/m³ for mercury).", "Stellt den Druck als P = d · g · h auf (d = 13 600 kg/m³ für Quecksilber).") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "number", points: 3, unit: "", answer: "a2", decimals: 1,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Sorulan niceliği doğru bağıntıyla kurar.", "Sets up the asked quantity with the right relation.", "Stellt die gesuchte Größe mit der richtigen Beziehung auf.") }, { points: 1, text: L3("Birimleri doğru çevirir (cm, m, Pa, kPa).", "Converts the units correctly (cm, m, Pa, kPa).", "Rechnet die Einheiten richtig um (cm, m, Pa, kPa).") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "text", points: 3,
          text: L3("Cıva sütununun neden tüpten boşalmadığını açık hava basıncı ile ilişkilendirerek açıklayınız.", "Explain, in terms of atmospheric pressure, why the mercury column does not drain out of the tube.", "Erkläre mit Hilfe des Luftdrucks, warum die Quecksilbersäule nicht aus dem Rohr herausläuft."),
          model: L3("Kaptaki cıva yüzeyine açık hava basıncı etki eder; aynı yatay düzeydeki tüp içi nokta da aynı basınçtadır. Tüpteki cıva sütununun bu düzeyde oluşturduğu basınç (d · g · h), tüpün üstündeki boşlukta basınç yaklaşık sıfır olduğundan açık hava basıncını dengeler. Sütun, dış basınca eşit olana dek iner; bu yüzden h açık hava basıncını ölçer.",
            "Atmospheric pressure acts on the mercury surface in the dish; the point inside the tube at the same horizontal level has the same pressure. Because the pressure in the space above the column is about zero, the pressure of the mercury column at that level (d · g · h) balances atmospheric pressure. The column falls until it equals the outside pressure, so h measures atmospheric pressure.",
            "Auf die Quecksilberoberfläche in der Schale wirkt der Luftdruck; der Punkt im Rohr auf gleicher Höhe hat denselben Druck. Da der Druck im Raum über der Säule etwa null ist, hält der Druck der Quecksilbersäule auf dieser Höhe (d · g · h) dem Luftdruck das Gleichgewicht. Die Säule sinkt, bis sie dem äußeren Druck entspricht; deshalb misst h den Luftdruck."),
          rubric: [
            { points: 1, text: L3("Kaptaki cıva yüzeyine açık hava basıncının etki ettiğini söyler.", "Says atmospheric pressure acts on the mercury surface in the dish.", "Sagt, dass der Luftdruck auf die Quecksilberoberfläche in der Schale wirkt.") },
            { points: 1, text: L3("Aynı düzeyde tüp içindeki basıncın eşit olduğunu (üstteki boşlukta basınç ≈ 0) belirtir.", "States that the pressure inside the tube at the same level is equal (pressure in the space above ≈ 0).", "Nennt, dass der Druck im Rohr auf gleicher Höhe gleich ist (Druck im Raum darüber ≈ 0).") },
            { points: 1, text: L3("Cıva sütununun basıncının (d · g · h) açık hava basıncına eşit olduğu sonucuna varır.", "Concludes that the pressure of the mercury column (d · g · h) equals atmospheric pressure.", "Folgert, dass der Druck der Quecksilbersäule (d · g · h) dem Luftdruck gleich ist.") }] },
      ],
      scenarios: [
        { // k1 deniz kıyısı cıva barometresi: kPa ve eşdeğer su sütunu
          vars: { h: { values: [74, 75, 76, 77] }, a1: "1.36 * h", a2: "a1 / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 1.5;
            s.add(barSekil(f, { x0: 120, yH: 160 - v.h * sc, hEt: f.n(v.h) + " cm" }), f.text(120, 12, FC(f, "boşluk", "vacuum", "Vakuum"), { cls: "mut" }));
            nots(s, f, 230, 70, [FC(f, "cıva barometresi", "mercury barometer", "Quecksilberbarometer"), FC(f, "deniz kıyısı", "seaside", "Meeresküste"), FC(f, "d = 13,6 g/cm³", "d = 13.6 g/cm³", "d = 13,6 g/cm³")]);
            return s;
          },
          text: X((w) => w("Deniz kıyısındaki bir laboratuvarda cıva barometresindeki cıva sütunu, kaptaki cıva yüzeyinden ölçüldüğünde {h} cm yüksekliğindedir (şekil). Cıvanın özkütlesi 13,6 g/cm³, suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "In a seaside laboratory the mercury column of a mercury barometer, measured from the mercury surface in the dish, is {h} cm high (figure). The density of mercury is 13.6 g/cm³, that of water 1 g/cm³, g = 10 m/s².",
            "In einem Labor an der Küste ist die Quecksilbersäule eines Quecksilberbarometers, von der Quecksilberoberfläche in der Schale gemessen, {h} cm hoch (Abbildung). Die Dichte von Quecksilber beträgt 13,6 g/cm³, die von Wasser 1 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Açık hava basıncı kaç kPa'dır?", "What is the atmospheric pressure, in kPa?", "Wie groß ist der Luftdruck in kPa?"),
              solution: L3("P = d · g · h = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: "m", text: L3("Aynı basıncı su ile ölçen bir barometrede su sütunu kaç m yüksekliğinde olurdu?", "How high would the water column be in a barometer that measures the same pressure with water, in m?", "Wie hoch wäre die Wassersäule in einem Barometer, das denselben Druck mit Wasser misst, in m?"),
              solution: L3("h = P / (d · g) = {=a1*1000:0} / (1000 · 10) = {a2} m.", "h = P / (d · g) = {=a1*1000:0} / (1000 · 10) = {a2} m.", "h = P / (d · g) = {=a1*1000:0} / (1000 · 10) = {a2} m.") },
            {},
          ],
        },
        { // k2 dağ: sütun kısalması → yükseklik
          vars: { h: { values: [64, 67, 70, 73] }, a1: "1.36 * h", a2: "(76 - h) * 100" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 1.5;
            s.add(f.poly([[8, 178], [80, 70], [152, 178]], "obj"), f.line(0, 178, 200, 178), f.dashed(84, 70, 170, 70), f.dimV(170, 70, 178, "H = ?", false, true), f.text(80, 58, FC(f, "zirve", "summit", "Gipfel"), { cls: "mut" }),
              barSekil(f, { x0: 312, yH: 160 - v.h * sc, hEt: f.n(v.h) + " cm" }), f.text(312, 12, FC(f, "zirvedeki barometre", "barometer at the summit", "Barometer am Gipfel"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir dağcı, deniz seviyesinden zirveye çıkıyor. Deniz seviyesinde cıva sütunu 76 cm iken zirvedeki cıva barometresinde sütun {h} cm okunuyor (şekil). Bu yükseklik aralığında her 100 m yükselişte basınç yaklaşık 1 cmHg azalır. Cıvanın özkütlesi 13,6 g/cm³, g = 10 m/s²'dir.",
            "A climber goes from sea level to a summit. At sea level the mercury column is 76 cm; at the summit the mercury barometer reads {h} cm (figure). In this range of heights the pressure falls by about 1 cmHg for every 100 m of climb. The density of mercury is 13.6 g/cm³, g = 10 m/s².",
            "Ein Bergsteiger steigt vom Meeresspiegel zu einem Gipfel. Auf Meereshöhe beträgt die Quecksilbersäule 76 cm; am Gipfel zeigt das Quecksilberbarometer {h} cm (Abbildung). In diesem Höhenbereich sinkt der Druck um etwa 1 cmHg je 100 m Anstieg. Die Dichte von Quecksilber beträgt 13,6 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Zirvedeki açık hava basıncı kaç kPa'dır?", "What is the atmospheric pressure at the summit, in kPa?", "Wie groß ist der Luftdruck am Gipfel in kPa?"),
              solution: L3("P = d · g · h = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: "m", decimals: 0, text: L3("Zirve deniz seviyesinden kaç m yüksektedir?", "How many metres above sea level is the summit?", "Wie viele Meter über dem Meeresspiegel liegt der Gipfel?"),
              solution: L3("Sütun 76 − {h} = {=76-h} cm kısalmıştır; her cmHg için 100 m: H = {=76-h} · 100 = {a2} m.", "The column is shorter by 76 − {h} = {=76-h} cm; 100 m per cmHg: H = {=76-h} · 100 = {a2} m.", "Die Säule ist um 76 − {h} = {=76-h} cm kürzer; 100 m je cmHg: H = {=76-h} · 100 = {a2} m.") },
            {},
          ],
        },
        { // k3 eğik tüp: tüp boyunca sütun uzunluğu
          vars: { h: { values: [74, 75, 76, 77] }, kk: { values: [1, 2, 3] }, th: "pick(kk, 30, 37, 53)", sn: "pick(kk, 0.5, 0.6, 0.8)", a1: "1.36 * h", a2: "h / sn" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 1.15, th = Math.asin({ 30: 0.5, 37: 0.6, 53: 0.8 }[v.th]), yS = 150, B = [90, yS + 8], l = v.h / Math.sin(th) * sc;
            const d = [Math.cos(th), -Math.sin(th)], n = [Math.sin(th), Math.cos(th)], T = [B[0] + d[0] * (l + 30), B[1] + d[1] * (l + 30)], C = [B[0] + d[0] * l, B[1] + d[1] * l];
            const q = (P, k) => [P[0] + n[0] * k, P[1] + n[1] * k];
            s.add(f.rect(40, yS, 150, 22, "liq3"), f.polyline([[40, yS - 8], [40, yS + 22], [190, yS + 22], [190, yS - 8]]),
              f.poly([q(B, -10), q(C, -10), q(C, 10), q(B, 10)], "liq3"), f.polyline([q(B, -10), q(T, -10), q(T, 10), q(B, 10)]),
              f.dashed(C[0] + 6, C[1], C[0] + 40, C[1]), f.dashed(C[0] + 6, yS, C[0] + 40, yS), f.dimV(C[0] + 36, C[1], yS, f.n(v.h) + " cm", false, true),
              f.dashed(B[0] - 30, B[1], B[0] + 100, B[1]), f.text(B[0] + 78, B[1] - 9, "θ = " + v.th + "°", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Düşey durumda cıva sütununun dikey yüksekliği {h} cm olan bir Torricelli tüpü, şekildeki gibi yatayla θ = {th}° açı yapacak biçimde eğiliyor. Eğilirken tüpün ucu kaptaki cıvanın içinde kalıyor ve cıvanın dikey yüksekliği değişmiyor. Cıvanın özkütlesi 13,6 g/cm³, g = 10 m/s²'dir.",
            "A Torricelli tube whose mercury column has a vertical height of {h} cm when upright is tilted so that it makes an angle θ = {th}° with the horizontal, as in the figure. While tilting, the end of the tube stays in the mercury of the dish and the vertical height of the mercury does not change. The density of mercury is 13.6 g/cm³, g = 10 m/s².",
            "Ein Torricelli-Rohr, dessen Quecksilbersäule aufrecht {h} cm hoch ist, wird wie in der Abbildung so geneigt, dass es mit der Waagerechten den Winkel θ = {th}° bildet. Beim Neigen bleibt das Rohrende im Quecksilber der Schale, und die senkrechte Höhe des Quecksilbers ändert sich nicht. Die Dichte von Quecksilber beträgt 13,6 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Açık hava basıncı kaç kPa'dır?", "What is the atmospheric pressure, in kPa?", "Wie groß ist der Luftdruck in kPa?"),
              solution: L3("Basınç yalnız dikey yüksekliğe bağlıdır: P = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "The pressure depends only on the vertical height: P = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "Der Druck hängt nur von der senkrechten Höhe ab: P = 13 600 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: "cm", text: L3("Eğik tüpün içindeki cıva sütununun tüp boyunca uzunluğu kaç cm'dir? (sin {th}° = {sn})", "What is the length of the mercury column along the tilted tube, in cm? (sin {th}° = {sn})", "Wie lang ist die Quecksilbersäule entlang des geneigten Rohrs in cm? (sin {th}° = {sn})"),
              solution: L3("Dikey yükseklik h = L · sinθ → L = h / sinθ = {h} / {sn} = {a2} cm.", "Vertical height h = L · sinθ → L = h / sinθ = {h} / {sn} = {a2} cm.", "Senkrechte Höhe h = L · sinθ → L = h / sinθ = {h} / {sn} = {a2} cm.") },
            {},
          ],
        },
        { // k4 tüpte hava kabarcığı: gaz basıncı
          vars: { hs: { values: [68, 70, 72, 74] }, a1: "76 - hs", a2: "1.36 * (76 - hs)" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 1.5;
            s.add(barSekil(f, { x0: 120, yH: 160 - v.hs * sc, hEt: f.n(v.hs) + " cm" }), f.text(120, 36, FC(f, "gaz", "gas", "Gas"), { cls: "mut", size: 10 }));
            nots(s, f, 230, 70, [FC(f, "cıva barometresi", "mercury barometer", "Quecksilberbarometer"), FC(f, "P₀ = 76 cmHg", "P₀ = 76 cmHg", "P₀ = 76 cmHg")]);
            return s;
          },
          text: X((w) => w("Yanlışlıkla tüpün kapalı ucunda bir miktar hava kalmış bir cıva barometresinde, cıva sütunu kaptaki yüzeyden {hs} cm yüksektedir (şekil). O sırada açık hava basıncı 76 cmHg'dir (1 cmHg = 1,36 kPa).",
            "In a mercury barometer in which some air accidentally remained at the closed end of the tube, the mercury column is {hs} cm above the surface in the dish (figure). At that moment atmospheric pressure is 76 cmHg (1 cmHg = 1.36 kPa).",
            "In einem Quecksilberbarometer, bei dem versehentlich etwas Luft am geschlossenen Rohrende geblieben ist, steht die Quecksilbersäule {hs} cm über der Oberfläche in der Schale (Abbildung). Der Luftdruck beträgt dabei 76 cmHg (1 cmHg = 1,36 kPa).")),
          parts: [
            { unit: U("cmHg"), decimals: 0, text: L3("Tüpün kapalı ucundaki hapsolmuş gazın basıncı kaç cmHg'dir?", "What is the pressure of the trapped gas at the closed end of the tube, in cmHg?", "Wie groß ist der Druck des eingeschlossenen Gases am geschlossenen Rohrende in cmHg?"),
              partial: [{ points: 1, text: L3("Kaptaki yüzeyle aynı düzeyde basınçları eşitler: P₀ = P<sub>gaz</sub> + h.", "Equates the pressures at the level of the dish surface: P₀ = P<sub>gas</sub> + h.", "Setzt die Drücke auf Höhe der Schalenoberfläche gleich: P₀ = P<sub>Gas</sub> + h.") }],
              solution: L3("P₀ = P<sub>gaz</sub> + h → P<sub>gaz</sub> = 76 − {hs} = {a1} cmHg.", "P₀ = P<sub>gas</sub> + h → P<sub>gas</sub> = 76 − {hs} = {a1} cmHg.", "P₀ = P<sub>Gas</sub> + h → P<sub>Gas</sub> = 76 − {hs} = {a1} cmHg.") },
            { unit: U("kPa"), decimals: 2, text: L3("Bu gaz basıncı kaç kPa'dır?", "What is this gas pressure in kPa?", "Wie groß ist dieser Gasdruck in kPa?"),
              solution: L3("{a1} cmHg · 1,36 kPa/cmHg = {a2} kPa.", "{a1} cmHg · 1.36 kPa/cmHg = {a2} kPa.", "{a1} cmHg · 1,36 kPa/cmHg = {a2} kPa.") },
            {},
          ],
        },
        { // k5 kuyudan emme pompası: en büyük emme yüksekliği
          vars: { P0: { values: [80, 85, 90, 95, 100] }, a1: "P0 / 1.36", a2: "P0 / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200);
            s.add(f.ground(0, 140, 56), f.ground(270, 392, 56), f.polyline([[140, 56], [140, 186], [270, 186], [270, 56]]), f.rect(140, 120, 130, 66, "liq"),
              f.rect(176, 14, 44, 22, "obj", 3), f.text(198, 25, FC(f, "pompa", "pump", "Pumpe"), { size: 10 }),
              f.line(190, 36, 190, 160), f.line(206, 36, 206, 160), f.line(158, 120, 270, 120, "thin"),
              f.arrow(160, 90, 160, 118, "ln", 7), f.arrow(250, 90, 250, 118, "ln", 7), f.text(160, 80, "P₀", { cls: "mut" }), f.text(250, 80, "P₀", { cls: "mut" }),
              f.dimV(300, 36, 120, "h = ?", false, true));
            nots(s, f, 280, 150, [FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³")]);
            return s;
          },
          text: X((w) => w("Dağ köyündeki bir kuyudan, yüzeydeki bir emme pompasıyla su çekilecektir. Pompa, borunun üst ucundaki havayı tamamen boşaltabilen ideal bir pompadır; kuyu suyunun yüzeyine açık hava basıncı etki eder. O gün köyde açık hava basıncı {P0} kPa'dır. Suyun özkütlesi 1 g/cm³, cıvanın özkütlesi 13,6 g/cm³, g = 10 m/s²'dir.",
            "Water is to be drawn from a well in a mountain village with a suction pump at the surface. The pump is an ideal pump that can remove all the air at the top end of the pipe; atmospheric pressure acts on the surface of the well water. That day the atmospheric pressure in the village is {P0} kPa. The density of water is 1 g/cm³, that of mercury 13.6 g/cm³, g = 10 m/s².",
            "In einem Bergdorf soll mit einer Saugpumpe an der Oberfläche Wasser aus einem Brunnen gefördert werden. Die Pumpe ist eine ideale Pumpe, die die Luft am oberen Rohrende vollständig entfernen kann; auf die Brunnenwasseroberfläche wirkt der Luftdruck. An diesem Tag beträgt der Luftdruck im Dorf {P0} kPa. Die Dichte von Wasser beträgt 1 g/cm³, die von Quecksilber 13,6 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: U("cmHg"), decimals: 1, text: L3("Bu basınç, cıva barometresinde kaç cm'lik cıva sütununa karşılık gelir?", "How many cm of mercury column in a mercury barometer does this pressure correspond to?", "Welcher Quecksilbersäule in cm in einem Quecksilberbarometer entspricht dieser Druck?"),
              solution: L3("h = P / (d · g) = {=P0*1000:0} / (13 600 · 10) = {=a1/100:3} m = {a1} cm.", "h = P / (d · g) = {=P0*1000:0} / (13 600 · 10) = {=a1/100:3} m = {a1} cm.", "h = P / (d · g) = {=P0*1000:0} / (13 600 · 10) = {=a1/100:3} m = {a1} cm.") },
            { unit: "m", decimals: 1, text: L3("Pompa, su yüzeyinden en çok kaç m yukarıya su çekebilir?", "At most how many metres above the water surface can the pump draw water?", "Wie viele Meter über der Wasseroberfläche kann die Pumpe höchstens Wasser fördern?"),
              solution: L3("Tüpteki su sütununun basıncı en çok P₀ olabilir: h = P₀ / (d · g) = {=P0*1000:0} / (1000 · 10) = {a2} m.", "The pressure of the water column in the pipe can be at most P₀: h = P₀ / (d · g) = {=P0*1000:0} / (1000 · 10) = {a2} m.", "Der Druck der Wassersäule im Rohr kann höchstens P₀ betragen: h = P₀ / (d · g) = {=P0*1000:0} / (1000 · 10) = {a2} m.") },
            {},
          ],
        },
      ],
    });
  }
})();
