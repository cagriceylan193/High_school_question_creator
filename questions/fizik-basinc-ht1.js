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

  // ---------- yazili-basinc-ht1-bilesik-kap-seviye (9 | basinc | orta): bileşik kaplarda sıvı eklenince seviye ----------
  // Tabanda birleşik dik kollar. o: {x0, arms: [{w, top (üst uç y)}], gap = 26, yb = 180, bt = 20, yL (sıvı yüzeyi y), cls}
  const bilSekil = (f, o) => {
    const gap = o.gap === undefined ? 26 : o.gap, yb = o.yb || 180, bt = o.bt || 20, yi = yb - bt;
    let x = o.x0, g = "";
    const pos = o.arms.map((a) => { const r = { x, w: a.w, top: a.top }; x += a.w + gap; return r; });
    const xe = pos[pos.length - 1].x + pos[pos.length - 1].w;
    g += f.rect(o.x0, yi, xe - o.x0, bt, o.cls || "liq");
    pos.forEach((a) => { g += f.rect(a.x, o.yL, a.w, yi - o.yL, o.cls || "liq"); });
    pos.forEach((a, i) => {
      g += f.polyline([[a.x, a.top], [a.x, i === 0 ? yb : yi]]) + f.polyline([[a.x + a.w, a.top], [a.x + a.w, i === pos.length - 1 ? yb : yi]]);
      if (i < pos.length - 1) g += f.line(a.x + a.w, yi, pos[i + 1].x, yi);
    });
    return g + f.line(o.x0, yb, xe, yb);
  };
  {
    const KG = (b) => b;
    QB.add({
      id: "yazili-basinc-ht1-bilesik-kap-seviye", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "ht1-bilesik-kap", type: "yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 3, unit: "", answer: "a1", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Seviyenin tüm kollarda aynı olduğunu kullanır (bileşik kap).", "Uses that the level is the same in all arms (communicating vessels).", "Nutzt, dass der Spiegel in allen Schenkeln gleich hoch ist (verbundene Gefäße).") }, { points: 1, text: L3("Hacim = toplam kesit × yükseklik bağıntısını kurar.", "Sets up the relation volume = total cross-section × height.", "Stellt die Beziehung Volumen = Gesamtquerschnitt × Höhe auf.") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "number", points: 2, unit: "", answer: "a2", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Sorulan niceliği doğru bağıntıyla yazar.", "Writes the asked quantity with the right relation.", "Schreibt die gesuchte Größe mit der richtigen Beziehung auf.") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "text", points: 3,
          text: L3("Bileşik kapta sıvının, kapların şekil ve kesit alanı farklı olsa da tüm kollarda aynı yüksekliğe çıkmasını basınçla gerekçelendiriniz.", "Using pressure, justify why the liquid in a set of connected vessels rises to the same height in all arms, even when the vessels differ in shape and cross-section.", "Begründe mit dem Druck, warum die Flüssigkeit in verbundenen Gefäßen in allen Schenkeln gleich hoch steht, auch wenn Form und Querschnitt verschieden sind."),
          model: L3("Tabandaki bir noktanın basıncı yalnız sıvının özkütlesine ve o noktanın üstündeki sıvı yüksekliğine bağlıdır (P = d · g · h); kesit alanına ya da kabın şekline bağlı değildir. Kollar tabanda bağlı olduğundan aynı yatay düzeydeki noktaların basıncı eşit olmak zorundadır; aksi halde sıvı akardı. Basınçlar eşit olabilmesi için yükseklikler de eşit olur. Kesit alanı yalnız seviyenin ne kadar yükseldiğini (Δh = V / toplam kesit) belirler.",
            "The pressure at a point near the bottom depends only on the density of the liquid and the height of liquid above that point (P = d · g · h), not on the cross-section or the shape of the vessel. Because the arms are connected at the bottom, points at the same horizontal level must have equal pressure, otherwise liquid would flow. Equal pressures require equal heights. The cross-section only determines how much the level rises (Δh = V / total cross-section).",
            "Der Druck an einem Punkt nahe dem Boden hängt nur von der Dichte der Flüssigkeit und der Höhe der Flüssigkeit darüber ab (P = d · g · h), nicht vom Querschnitt oder der Form des Gefäßes. Da die Schenkel unten verbunden sind, muss der Druck an Punkten auf gleicher Höhe gleich sein, sonst würde Flüssigkeit fließen. Gleiche Drücke erfordern gleiche Höhen. Der Querschnitt bestimmt nur, wie stark der Spiegel steigt (Δh = V / Gesamtquerschnitt)."),
          rubric: [
            { points: 1, text: L3("Basıncın yalnız özkütle ve yüksekliğe bağlı olduğunu (P = d · g · h), kesit ve şekilden bağımsız olduğunu belirtir.", "States that pressure depends only on density and height (P = d · g · h), not on cross-section or shape.", "Nennt, dass der Druck nur von Dichte und Höhe abhängt (P = d · g · h), nicht von Querschnitt oder Form.") },
            { points: 1, text: L3("Tabanda bağlı kollarda aynı düzeydeki basınçların eşit olması gerektiğini söyler.", "Says that pressures at the same level must be equal in arms connected at the bottom.", "Sagt, dass die Drücke auf gleicher Höhe in unten verbundenen Schenkeln gleich sein müssen.") },
            { points: 1, text: L3("Eşit basıncın eşit yükseklik demek olduğu sonucuna varır.", "Concludes that equal pressure means equal height.", "Folgert, dass gleicher Druck gleiche Höhe bedeutet.") }] },
      ],
      scenarios: [
        { // k1 eşit kesitli U borusu: ekleme, seviye yükselişi ve taban basıncı artışı
          vars: { A: { values: [4, 5] }, V: { values: [40, 80, 120] }, a1: "V / (2 * A)", a2: "a1 / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 3, dh = v.V / (2 * v.A), yF = 100;
            s.add(bilSekil(f, { x0: 70, arms: [{ w: 34, top: 36 }, { w: 34, top: 36 }], yL: yF }), f.dashed(40, yF + dh * sc, 230, yF + dh * sc), f.dimV(160, yF, yF + dh * sc, "Δh", false, true),
              f.arrow(151, 26, 151, 52, "acc", 8), f.text(151, 14, "V = " + f.n(v.V) + " cm³", { cls: "mut" }));
            nots(s, f, 250, 120, [FC(f, "her kolun kesiti", "cross-section of each arm", "Querschnitt je Schenkel"), FC(f, "A = " + v.A + " cm²", "A = " + v.A + " cm²", "A = " + v.A + " cm²")]);
            return s;
          },
          text: X((w) => w("İki kolunun kesit alanı da {A} cm² olan U biçimli bir kapta su vardır. Sağ kola {V} cm³ su daha ekleniyor ve denge kuruluyor (şekil; kesikli çizgi ilk seviyedir). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "A U-shaped vessel whose two arms both have a cross-sectional area of {A} cm² contains water. A further {V} cm³ of water is added to the right arm and equilibrium is reached (figure; the dashed line is the initial level). The density of water is 1 g/cm³, g = 10 m/s².",
            "Ein U-förmiges Gefäß, dessen beide Schenkel einen Querschnitt von {A} cm² haben, enthält Wasser. In den rechten Schenkel werden weitere {V} cm³ Wasser gegossen, bis Gleichgewicht herrscht (Abbildung; gestrichelt: ursprünglicher Spiegel). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: "cm", text: L3("Her iki koldaki su seviyesi kaç cm yükselir?", "By how many cm does the water level rise in each arm?", "Um wie viele cm steigt der Wasserspiegel in jedem Schenkel?"),
              solution: L3("Seviye iki kolda da aynı kalır; V = (A + A) · Δh → Δh = {V} / {=2*A} = {a1} cm.", "The level stays the same in both arms; V = (A + A) · Δh → Δh = {V} / {=2*A} = {a1} cm.", "Der Spiegel bleibt in beiden Schenkeln gleich; V = (A + A) · Δh → Δh = {V} / {=2*A} = {a1} cm.") },
            { unit: U("kPa"), text: L3("Kabın tabanındaki basınç kaç kPa artar?", "By how many kPa does the pressure at the bottom of the vessel increase?", "Um wie viele kPa steigt der Druck am Boden des Gefäßes?"),
              solution: L3("ΔP = d · g · Δh = 1000 · 10 · {=a1/100:3} = {=a2*1000:0} Pa = {a2} kPa.", "ΔP = d · g · Δh = 1000 · 10 · {=a1/100:3} = {=a2*1000:0} Pa = {a2} kPa.", "ΔP = d · g · Δh = 1000 · 10 · {=a1/100:3} = {=a2*1000:0} Pa = {a2} kPa.") },
            {},
          ],
        },
        { // k2 kesitleri farklı iki kol: ekleme, narin kola giren hacim
          vars: { A1: { values: [30, 40] }, A2: { values: [10, 20] }, V: { values: [120, 240, 360] }, a1: "V / (A1 + A2)", a2: "a1 * A2" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 4, dh = v.V / (v.A1 + v.A2), yF = 96;
            s.add(bilSekil(f, { x0: 50, arms: [{ w: v.A1 * 1.4, top: 36 }, { w: v.A2 * 1.4, top: 36 }], yL: yF }), f.dashed(30, yF + dh * sc, 220, yF + dh * sc),
              f.arrow(50 + v.A1 * 1.4 / 2, 24, 50 + v.A1 * 1.4 / 2, 50, "acc", 8), f.text(50 + v.A1 * 0.7, 12, "V = " + f.n(v.V) + " cm³", { cls: "mut" }));
            nots(s, f, 250, 110, [FC(f, "sol kol: " + v.A1 + " cm²", "left arm: " + v.A1 + " cm²", "linker Schenkel: " + v.A1 + " cm²"), FC(f, "sağ kol: " + v.A2 + " cm²", "right arm: " + v.A2 + " cm²", "rechter Schenkel: " + v.A2 + " cm²")]);
            return s;
          },
          text: X((w) => w("Kesit alanları {A1} cm² (sol) ve {A2} cm² (sağ) olan iki dik kol tabanda birbirine bağlıdır ve içinde su vardır. Geniş (sol) kola {V} cm³ su ekleniyor ve denge kuruluyor (şekil; kesikli çizgi ilk seviyedir).",
            "Two vertical arms with cross-sectional areas of {A1} cm² (left) and {A2} cm² (right) are connected at the bottom and contain water. {V} cm³ of water is added to the wide (left) arm and equilibrium is reached (figure; the dashed line is the initial level).",
            "Zwei senkrechte Schenkel mit den Querschnitten {A1} cm² (links) und {A2} cm² (rechts) sind unten verbunden und enthalten Wasser. In den weiten (linken) Schenkel werden {V} cm³ Wasser gegossen, bis Gleichgewicht herrscht (Abbildung; gestrichelt: ursprünglicher Spiegel).")),
          parts: [
            { unit: "cm", text: L3("Su seviyesi kaç cm yükselir?", "By how many cm does the water level rise?", "Um wie viele cm steigt der Wasserspiegel?"),
              solution: L3("V = (A<sub>1</sub> + A<sub>2</sub>) · Δh → Δh = {V} / ({A1} + {A2}) = {a1} cm.", "V = (A<sub>1</sub> + A<sub>2</sub>) · Δh → Δh = {V} / ({A1} + {A2}) = {a1} cm.", "V = (A<sub>1</sub> + A<sub>2</sub>) · Δh → Δh = {V} / ({A1} + {A2}) = {a1} cm.") },
            { unit: U("cm³"), text: L3("Eklenen suyun kaç cm³'ü sağ (dar) kola geçer?", "How many cm³ of the added water pass into the right (narrow) arm?", "Wie viele cm³ des zugegebenen Wassers gelangen in den rechten (engen) Schenkel?"),
              solution: L3("Sağ koldaki hacim artışı = A<sub>2</sub> · Δh = {A2} · {a1} = {a2} cm³ (kalan kısım sol kolda kalır).", "Volume increase in the right arm = A<sub>2</sub> · Δh = {A2} · {a1} = {a2} cm³ (the rest stays in the left arm).", "Volumenzunahme im rechten Schenkel = A<sub>2</sub> · Δh = {A2} · {a1} = {a2} cm³ (der Rest bleibt im linken Schenkel).") },
            {},
          ],
        },
        { // k3 üç kollu kap: seviye yükselişinden eklenen hacim
          vars: { A1: { values: [10, 20] }, A2: { values: [20, 30] }, A3: { values: [10, 40] }, dh: { values: [2, 3, 4, 5] }, a1: "dh * (A1 + A2 + A3)", a2: "dh / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 5, yF = 96;
            s.add(bilSekil(f, { x0: 40, gap: 22, arms: [{ w: v.A1 * 1.2, top: 36 }, { w: v.A2 * 1.2, top: 36 }, { w: v.A3 * 1.2, top: 36 }], yL: yF }), f.dashed(24, yF + v.dh * sc, 232, yF + v.dh * sc), f.dimV(240, yF, yF + v.dh * sc, "", false, true),
              f.text(246, yF + v.dh * sc / 2, f.n(v.dh) + " cm", { a: "start", halo: true }));
            nots(s, f, 250, 130, [FC(f, "kesitler (cm²):", "cross-sections (cm²):", "Querschnitte (cm²):"), FC(f, "sol " + v.A1, "left " + v.A1, "links " + v.A1), FC(f, "orta " + v.A2, "middle " + v.A2, "Mitte " + v.A2), FC(f, "sağ " + v.A3, "right " + v.A3, "rechts " + v.A3)]);
            return s;
          },
          text: X((w) => w("Kesit alanları {A1} cm², {A2} cm² ve {A3} cm² olan üç dik kol tabanda birbirine bağlıdır ve içinde su vardır. Kollardan birine su ekleniyor; denge kurulunca her kolda su seviyesi {dh} cm yükselmiş oluyor (şekil; kesikli çizgi ilk seviyedir). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "Three vertical arms with cross-sectional areas of {A1} cm², {A2} cm² and {A3} cm² are connected at the bottom and contain water. Water is added to one of the arms; once equilibrium is reached the water level has risen by {dh} cm in every arm (figure; the dashed line is the initial level). The density of water is 1 g/cm³, g = 10 m/s².",
            "Drei senkrechte Schenkel mit den Querschnitten {A1} cm², {A2} cm² und {A3} cm² sind unten verbunden und enthalten Wasser. In einen der Schenkel wird Wasser gegeben; im Gleichgewicht ist der Spiegel in jedem Schenkel um {dh} cm gestiegen (Abbildung; gestrichelt: ursprünglicher Spiegel). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: U("cm³"), decimals: 0, text: L3("Eklenen suyun hacmi kaç cm³'tür?", "What is the volume of the added water, in cm³?", "Wie groß ist das Volumen des zugegebenen Wassers in cm³?"),
              solution: L3("V = (A<sub>1</sub> + A<sub>2</sub> + A<sub>3</sub>) · Δh = ({A1} + {A2} + {A3}) · {dh} = {a1} cm³.", "V = (A<sub>1</sub> + A<sub>2</sub> + A<sub>3</sub>) · Δh = ({A1} + {A2} + {A3}) · {dh} = {a1} cm³.", "V = (A<sub>1</sub> + A<sub>2</sub> + A<sub>3</sub>) · Δh = ({A1} + {A2} + {A3}) · {dh} = {a1} cm³.") },
            { unit: U("kPa"), text: L3("Her kolun tabanındaki basınç kaç kPa artar?", "By how many kPa does the pressure increase at the bottom of each arm?", "Um wie viele kPa steigt der Druck am Boden jedes Schenkels?"),
              solution: L3("Seviye her kolda aynı kadar yükseldiğinden ΔP = d · g · Δh = 1000 · 10 · {=dh/100:3} = {=a2*1000:0} Pa = {a2} kPa.", "Since the level rises by the same amount in every arm, ΔP = d · g · Δh = 1000 · 10 · {=dh/100:3} = {=a2*1000:0} Pa = {a2} kPa.", "Da der Spiegel in jedem Schenkel gleich steigt, gilt ΔP = d · g · Δh = 1000 · 10 · {=dh/100:3} = {=a2*1000:0} Pa = {a2} kPa.") },
            {},
          ],
        },
        { // k4 çaydanlık: emzik ağzına kadar eklenebilecek en çok su
          vars: { A1: { values: [80, 100] }, A2: { values: [10, 20] }, h0: { values: [8, 10] }, H: { values: [14, 16, 20] }, a1: "(H - h0) * (A1 + A2)", a2: "H / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 4, yi = 160, yH = yi - v.H * sc, yL = yi - v.h0 * sc, w1 = v.A1 * 0.75, w2 = v.A2 * 1.2;
            // dashed çizgi soldan emzik ağzına kadar
            s.add(bilSekil(f, { x0: 60, gap: 10, arms: [{ w: w1, top: 24 }, { w: w2, top: yH }], yL }), f.dashed(40, yH, 60 + w1 + 10 + w2 + 30, yH),
              f.text(60 + w1 + 10 + w2 + 6, yH - 10, FC(f, "emzik ağzı", "spout rim", "Schnabelrand"), { a: "start", halo: true, size: 11 }),
              f.dimV(44, yL, yi, f.n(v.h0) + " cm", true, true));
            nots(s, f, 250, 120, [FC(f, "gövde: " + v.A1 + " cm²", "body: " + v.A1 + " cm²", "Kanne: " + v.A1 + " cm²"), FC(f, "emzik: " + v.A2 + " cm²", "spout: " + v.A2 + " cm²", "Schnabel: " + v.A2 + " cm²"), FC(f, "H = " + v.H + " cm", "H = " + v.H + " cm", "H = " + v.H + " cm")]);
            return s;
          },
          text: X((w) => w("Gövde kesiti {A1} cm², emzik kesiti {A2} cm² olan bir çaydanlıkta, tabandan {h0} cm yüksekliğe kadar su vardır. Emziğin ağzı tabandan H = {H} cm yüksekliktedir (şekil). Çaydanlığa, su emzikten taşmayacak biçimde en çok ne kadar su eklenebileceği soruluyor. Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "A teapot with a body cross-section of {A1} cm² and a spout cross-section of {A2} cm² contains water up to a height of {h0} cm above the base. The rim of the spout is at a height H = {H} cm above the base (figure). We ask how much water can be added at most so that no water spills from the spout. The density of water is 1 g/cm³, g = 10 m/s².",
            "Eine Teekanne mit einem Kannenquerschnitt von {A1} cm² und einem Schnabelquerschnitt von {A2} cm² enthält Wasser bis {h0} cm über dem Boden. Der Schnabelrand liegt H = {H} cm über dem Boden (Abbildung). Gefragt ist, wie viel Wasser höchstens zugegeben werden kann, ohne dass Wasser aus dem Schnabel läuft. Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: U("cm³"), decimals: 0, text: L3("Eklenebilecek en büyük su hacmi kaç cm³'tür?", "What is the largest volume of water that can be added, in cm³?", "Wie groß ist das größte Wasservolumen, das zugegeben werden kann, in cm³?"),
              solution: L3("Su seviyesi gövdede ve emzikte aynı kalır: Δh = H − {h0} = {=H-h0} cm; V = ({A1} + {A2}) · {=H-h0} = {a1} cm³.", "The water level stays the same in the body and in the spout: Δh = H − {h0} = {=H-h0} cm; V = ({A1} + {A2}) · {=H-h0} = {a1} cm³.", "Der Wasserspiegel bleibt in Kanne und Schnabel gleich: Δh = H − {h0} = {=H-h0} cm; V = ({A1} + {A2}) · {=H-h0} = {a1} cm³.") },
            { unit: U("kPa"), text: L3("Bu durumda çaydanlığın tabanındaki sıvı basıncı kaç kPa olur? (açık hava basıncı hariç)", "In this case what is the liquid pressure at the bottom of the teapot, in kPa? (excluding atmospheric pressure)", "Wie groß ist in diesem Fall der Flüssigkeitsdruck am Boden der Kanne in kPa? (ohne Luftdruck)"),
              solution: L3("P = d · g · H = 1000 · 10 · {=H/100:2} = {=a2*1000:0} Pa = {a2} kPa.", "P = d · g · H = 1000 · 10 · {=H/100:2} = {=a2*1000:0} Pa = {a2} kPa.", "P = d · g · H = 1000 · 10 · {=H/100:2} = {=a2*1000:0} Pa = {a2} kPa.") },
            {},
          ],
        },
        { // k5 iki akvaryum arası vana açılınca
          vars: { A1: { values: [200, 300] }, A2: { values: [100, 200] }, h1: { values: [20, 30, 40] }, a1: "A1 * h1 / (A1 + A2)", a2: "a1 * A2" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 2.6, yb = 176, w1 = v.A1 * 0.4, w2 = v.A2 * 0.4, x1 = 56, x2 = x1 + w1 + 44;
            const yw = yb - v.h1 * sc;
            s.add(f.rect(x1, yw, w1, yb - yw, "liq"), f.polyline([[x1, 40], [x1, yb], [x1 + w1, yb], [x1 + w1, 40]]), f.polyline([[x2, 40], [x2, yb], [x2 + w2, yb], [x2 + w2, 40]]),
              f.rect(x1 + w1, yb - 18, 44, 8, "liq"), f.polyline([[x1 + w1, yb - 18], [x2, yb - 18]]), f.polyline([[x1 + w1, yb - 10], [x2, yb - 10]]),
              f.circle(x1 + w1 + 22, yb - 14, 6, "obj"), f.text(x1 + w1 + 22, yb - 30, FC(f, "vana", "valve", "Ventil"), { cls: "mut", size: 10 }),
              f.dimV(x1 - 8, yw, yb, f.n(v.h1) + " cm", true, true), f.text(x1 + w1 / 2, 28, "A₁ = " + v.A1 + " cm²", { cls: "mut" }), f.text(x2 + w2 / 2, 28, "A₂ = " + v.A2 + " cm²", { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Taban kesiti {A1} cm² olan I. akvaryumda {h1} cm yüksekliğe kadar su vardır; taban kesiti {A2} cm² olan II. akvaryum boştur. İkisi tabana yakın bir borudan geçen, kapalı bir vana ile bağlıdır (şekil). Vana açılıp denge beklenir. Boru hacmi önemsizdir, suyun özkütlesi 1 g/cm³'tür.",
            "Aquarium I with a base cross-section of {A1} cm² holds water up to a height of {h1} cm; aquarium II with a base cross-section of {A2} cm² is empty. They are connected by a pipe near the bottom with a closed valve (figure). The valve is opened and equilibrium is awaited. The volume of the pipe is negligible, the density of water is 1 g/cm³.",
            "Aquarium I mit einer Grundfläche von {A1} cm² enthält Wasser bis {h1} cm Höhe; Aquarium II mit {A2} cm² Grundfläche ist leer. Beide sind über ein Rohr nahe dem Boden mit geschlossenem Ventil verbunden (Abbildung). Das Ventil wird geöffnet und das Gleichgewicht abgewartet. Das Rohrvolumen ist vernachlässigbar, die Dichte von Wasser beträgt 1 g/cm³.")),
          parts: [
            { unit: "cm", text: L3("Denge kurulunca her iki akvaryumdaki su yüksekliği kaç cm olur?", "Once equilibrium is reached, what is the water height in each aquarium, in cm?", "Wie hoch steht das Wasser im Gleichgewicht in jedem Aquarium, in cm?"),
              solution: L3("Toplam hacim korunur: {A1} · {h1} = ({A1} + {A2}) · h → h = {a1} cm.", "The total volume is conserved: {A1} · {h1} = ({A1} + {A2}) · h → h = {a1} cm.", "Das Gesamtvolumen bleibt erhalten: {A1} · {h1} = ({A1} + {A2}) · h → h = {a1} cm.") },
            { unit: U("cm³"), decimals: 0, text: L3("II. akvaryuma geçen su kaç cm³'tür?", "How many cm³ of water pass into aquarium II?", "Wie viele cm³ Wasser gelangen in Aquarium II?"),
              solution: L3("V = A<sub>2</sub> · h = {A2} · {a1} = {a2} cm³.", "V = A<sub>2</sub> · h = {A2} · {a1} = {a2} cm³.", "V = A<sub>2</sub> · h = {A2} · {a1} = {a2} cm³.") },
            {},
          ],
        },
      ],
    });
  }

  // ---------- yazili-basinc-ht1-kesit-aktarma-basinc-kuvvet (9 | basinc | orta): aynı sıvıyı farklı kesitli kaba aktarma ----------
  // Silindirik açık kap. o: {x, w, yb = 172, hc (kap yüksekliği px), hl (sıvı yüksekliği px), cls, et (altta yazı), dim (sıvı yüksekliği etiketi)}
  const silSekil = (f, o) => {
    const yb = o.yb || 172;
    let g = "";
    if (o.hl > 0) g += f.rect(o.x, yb - o.hl, o.w, o.hl, o.cls || "liq");
    g += f.polyline([[o.x, yb - o.hc], [o.x, yb], [o.x + o.w, yb], [o.x + o.w, yb - o.hc]]);
    if (o.et) g += f.text(o.x + o.w / 2, yb + 14 + (o.etY || 0), o.et, { cls: "mut", size: 11 });
    if (o.dim && o.hl > 0) g += f.dimV(o.x - 6, yb - o.hl, yb, o.dim, true, true);
    return g;
  };
  {
    QB.add({
      id: "yazili-basinc-ht1-kesit-aktarma-basinc-kuvvet", subject: "fizik", topic: "basinc", grade: 9, level: 3,
      aile: "ht1-kesit-aktarma", type: "yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 2, unit: "", answer: "a1", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Sıvı basıncını P = d · g · h ile yazar.", "Writes the liquid pressure as P = d · g · h.", "Schreibt den Flüssigkeitsdruck als P = d · g · h.") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "number", points: 3, unit: "", answer: "a2", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Sıvının hacminin aktarmada korunduğunu kullanır (V = A · h).", "Uses that the volume of the liquid is conserved when it is transferred (V = A · h).", "Nutzt, dass das Flüssigkeitsvolumen beim Umfüllen erhalten bleibt (V = A · h).") }, { points: 1, text: L3("Yeni yükseklik / basınç / kuvveti doğru bağıntıyla bulur.", "Finds the new height / pressure / force with the correct relation.", "Findet neue Höhe / Druck / Kraft mit der richtigen Beziehung.") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "text", points: 3,
          text: L3("Sıvı düşey duvarlı başka bir kaba aktarıldığında taban basıncı değişirken tabana etki eden kuvvetin neden değişmediğini açıklayınız.", "Explain why, when the liquid is transferred to another vessel with vertical walls, the pressure at the base changes while the force on the base does not.", "Erkläre, warum sich beim Umfüllen der Flüssigkeit in ein anderes Gefäß mit senkrechten Wänden der Bodendruck ändert, die Kraft auf den Boden aber nicht."),
          model: L3("Taban basıncı P = d · g · h yalnız yüksekliğe bağlıdır; kesit alanı değişince aynı hacim farklı yüksekliğe çıkar, bu yüzden P değişir. Tabana etki eden kuvvet F = P · A = d · g · h · A = d · g · V'dir; düşey duvarlı kapta h · A sıvının hacmine eşittir. Hacim ve özkütle değişmediğinden F, sıvının ağırlığına (d · V · g) eşit kalır; kesit küçülünce basınç artar ama alan aynı oranda azaldığı için kuvvet değişmez.",
            "The pressure at the base, P = d · g · h, depends only on the height; when the cross-section changes the same volume reaches a different height, so P changes. The force on the base is F = P · A = d · g · h · A = d · g · V; in a vessel with vertical walls h · A equals the volume of the liquid. Since volume and density do not change, F stays equal to the weight of the liquid (d · V · g); when the cross-section gets smaller the pressure rises but the area falls in the same ratio, so the force is unchanged.",
            "Der Bodendruck P = d · g · h hängt nur von der Höhe ab; ändert sich der Querschnitt, erreicht dasselbe Volumen eine andere Höhe, also ändert sich P. Die Kraft auf den Boden ist F = P · A = d · g · h · A = d · g · V; in einem Gefäß mit senkrechten Wänden ist h · A gleich dem Flüssigkeitsvolumen. Da Volumen und Dichte gleich bleiben, ist F weiterhin gleich dem Gewicht der Flüssigkeit (d · V · g); wird der Querschnitt kleiner, steigt der Druck, die Fläche sinkt aber im gleichen Verhältnis, daher bleibt die Kraft gleich."),
          rubric: [
            { points: 1, text: L3("Basıncın yalnız yüksekliğe (ve özkütleye) bağlı olduğunu, hacim aynıyken yüksekliğin kesite göre değiştiğini belirtir.", "States that pressure depends only on height (and density) and that for the same volume the height changes with the cross-section.", "Nennt, dass der Druck nur von Höhe (und Dichte) abhängt und sich bei gleichem Volumen die Höhe mit dem Querschnitt ändert.") },
            { points: 1, text: L3("F = P · A = d · g · h · A = d · g · V bağıntısını kurar.", "Sets up F = P · A = d · g · h · A = d · g · V.", "Stellt F = P · A = d · g · h · A = d · g · V auf.") },
            { points: 1, text: L3("Kuvvetin sıvının ağırlığına eşit kaldığı sonucuna varır.", "Concludes that the force stays equal to the weight of the liquid.", "Folgert, dass die Kraft gleich dem Gewicht der Flüssigkeit bleibt.") }] },
      ],
      scenarios: [
        { // k1 su, geniş kaptan dar kaba
          vars: { k: { values: [2, 3] }, A2: { values: [40, 60] }, h1: { values: [6, 9, 12] }, A1: "k * A2", h2: "k * h1", a1: "h1 / 10", a2: "h2 / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 3.2, hc = (3 * 12 + 4) * sc * 0.8;
            s.add(silSekil(f, { x: 60, w: v.A1 * 0.5, hc: 150, hl: v.h1 * sc, dim: f.n(v.h1) + " cm", et: "A₁ = " + v.A1 + " cm²" }),
              silSekil(f, { x: 60 + v.A1 * 0.5 + 70, w: v.A2 * 0.5, hc: 150, hl: 0, et: "A₂ = " + v.A2 + " cm²" }),
              f.arrow(60 + v.A1 * 0.5 + 12, 70, 60 + v.A1 * 0.5 + 58, 70, "acc", 9), f.text(60 + v.A1 * 0.5 + 35, 56, FC(f, "aktarılır", "poured over", "umgefüllt"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Taban kesiti {A1} cm² olan düşey duvarlı bir kapta {h1} cm yüksekliğe kadar su vardır. Suyun tamamı, taban kesiti {A2} cm² olan başka bir düşey duvarlı kaba boşaltılıyor (şekil). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "A vessel with vertical walls and a base cross-section of {A1} cm² contains water to a height of {h1} cm. All of the water is poured into another vessel with vertical walls and a base cross-section of {A2} cm² (figure). The density of water is 1 g/cm³, g = 10 m/s².",
            "Ein Gefäß mit senkrechten Wänden und {A1} cm² Grundfläche enthält Wasser bis {h1} cm Höhe. Das ganze Wasser wird in ein anderes Gefäß mit senkrechten Wänden und {A2} cm² Grundfläche umgefüllt (Abbildung). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: U("kPa"), text: L3("İlk kabın tabanındaki sıvı basıncı kaç kPa'dır?", "What is the liquid pressure at the bottom of the first vessel, in kPa?", "Wie groß ist der Flüssigkeitsdruck am Boden des ersten Gefäßes in kPa?"),
              solution: L3("P<sub>1</sub> = d · g · h<sub>1</sub> = 1000 · 10 · {=h1/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P<sub>1</sub> = d · g · h<sub>1</sub> = 1000 · 10 · {=h1/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P<sub>1</sub> = d · g · h<sub>1</sub> = 1000 · 10 · {=h1/100:2} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("kPa"), text: L3("Su ikinci kaba aktarıldıktan sonra o kabın tabanındaki sıvı basıncı kaç kPa olur?", "After the water is transferred to the second vessel, what is the liquid pressure at its bottom, in kPa?", "Wie groß ist der Flüssigkeitsdruck am Boden des zweiten Gefäßes nach dem Umfüllen in kPa?"),
              solution: L3("V = {A1} · {h1} = {=A1*h1} cm³; h<sub>2</sub> = V / A<sub>2</sub> = {h2} cm; P<sub>2</sub> = 1000 · 10 · {=h2/100:2} = {=a2*1000:0} Pa = {a2} kPa.", "V = {A1} · {h1} = {=A1*h1} cm³; h<sub>2</sub> = V / A<sub>2</sub> = {h2} cm; P<sub>2</sub> = 1000 · 10 · {=h2/100:2} = {=a2*1000:0} Pa = {a2} kPa.", "V = {A1} · {h1} = {=A1*h1} cm³; h<sub>2</sub> = V / A<sub>2</sub> = {h2} cm; P<sub>2</sub> = 1000 · 10 · {=h2/100:2} = {=a2*1000:0} Pa = {a2} kPa.") },
            {},
          ],
        },
        { // k2 taban kuvveti verilmiş: aktarılınca basınç ve kuvvet
          vars: { A1: { values: [100, 200] }, A2: { values: [50, 400] }, F1: { values: [20, 40, 60] }, a1: "F1 / A1 * 10", a2: "F1 / A2 * 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 1.6, p1 = v.F1 / v.A1 * 10, p2 = v.F1 / v.A2 * 10, w1 = v.A1 * 0.3, w2 = v.A2 * 0.3;
            s.add(silSekil(f, { x: 50, w: w1, hc: 140, hl: p1 * 10 * sc, et: "A₁ = " + v.A1 + " cm²" }), f.arrow(50 + w1 / 2, 150, 50 + w1 / 2, 170, "acc", 7),
              silSekil(f, { x: 50 + w1 + 80, w: w2, hc: 140, hl: 0, et: "A₂ = " + v.A2 + " cm²" }),
              f.arrow(50 + w1 + 14, 60, 50 + w1 + 66, 60, "acc", 9), f.text(50 + w1 + 40, 46, FC(f, "aktarılır", "poured over", "umgefüllt"), { cls: "mut", size: 11 }));
            nots(s, f, 262, 60, ["F₁ = " + f.n(v.F1) + " N"]);
            return s;
          },
          text: X((w) => w("Düşey duvarlı bir kabın tabanına suyun uyguladığı kuvvet F<sub>1</sub> = {F1} N'dur; kabın taban kesiti {A1} cm²'dir. Suyun tamamı, taban kesiti {A2} cm² olan başka bir düşey duvarlı kaba boşaltılıyor (şekil). Taban basınçları sıvı basıncıdır; g = 10 m/s²'dir.",
            "The force that water exerts on the base of a vessel with vertical walls is F<sub>1</sub> = {F1} N; the base cross-section of the vessel is {A1} cm². All the water is poured into another vessel with vertical walls and a base cross-section of {A2} cm² (figure). The base pressures are liquid pressures; g = 10 m/s².",
            "Die Kraft, die das Wasser auf den Boden eines Gefäßes mit senkrechten Wänden ausübt, beträgt F<sub>1</sub> = {F1} N; die Grundfläche des Gefäßes beträgt {A1} cm². Das gesamte Wasser wird in ein anderes Gefäß mit senkrechten Wänden und {A2} cm² Grundfläche umgefüllt (Abbildung). Die Bodendrücke sind Flüssigkeitsdrücke; g = 10 m/s².")),
          parts: [
            { unit: U("kPa"), text: L3("İlk kabın tabanındaki basınç kaç kPa'dır? (P = F / A)", "What is the pressure at the base of the first vessel, in kPa? (P = F / A)", "Wie groß ist der Druck am Boden des ersten Gefäßes in kPa? (P = F / A)"),
              solution: L3("P<sub>1</sub> = F<sub>1</sub> / A<sub>1</sub> = {F1} N / {=A1/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.", "P<sub>1</sub> = F<sub>1</sub> / A<sub>1</sub> = {F1} N / {=A1/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.", "P<sub>1</sub> = F<sub>1</sub> / A<sub>1</sub> = {F1} N / {=A1/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("kPa"), text: L3("Su ikinci kaba aktarıldıktan sonra o kabın tabanındaki basınç kaç kPa olur?", "After the water is transferred to the second vessel, what is the pressure at its base, in kPa?", "Wie groß ist der Druck am Boden des zweiten Gefäßes nach dem Umfüllen in kPa?"),
              solution: L3("Düşey duvarlı kapta taban kuvveti suyun ağırlığına eşittir ve aktarmada değişmez: F<sub>2</sub> = {F1} N; P<sub>2</sub> = F<sub>2</sub> / A<sub>2</sub> = {F1} / {=A2/10000:4} = {=a2*1000:0} Pa = {a2} kPa.", "In a vessel with vertical walls the force on the base equals the weight of the water and does not change when transferred: F<sub>2</sub> = {F1} N; P<sub>2</sub> = F<sub>2</sub> / A<sub>2</sub> = {F1} / {=A2/10000:4} = {=a2*1000:0} Pa = {a2} kPa.", "In einem Gefäß mit senkrechten Wänden ist die Kraft auf den Boden gleich dem Gewicht des Wassers und ändert sich beim Umfüllen nicht: F<sub>2</sub> = {F1} N; P<sub>2</sub> = F<sub>2</sub> / A<sub>2</sub> = {F1} / {=A2/10000:4} = {=a2*1000:0} Pa = {a2} kPa.") },
            {},
          ],
        },
        { // k3 yağ, iki kaba eşit paylaştırma
          vars: { r: { values: [1, 2] }, A2: { values: [40, 60] }, h1: { values: [12, 16, 20] }, A1: "2 * A2", A3: "A2 / r", h3: "r * h1", a1: "0.8 * h1 / 10", a2: "0.8 * h3 / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 3, w1 = v.A1 * 0.5, w2 = v.A2 * 0.5, w3 = v.A3 * 0.5, x2 = 60 + w1 + 56, x3 = x2 + w2 + 30;
            s.add(silSekil(f, { x: 60, w: w1, hc: 130, hl: v.h1 * sc, yb: 160, cls: "liq2", dim: f.n(v.h1) + " cm", et: "A₁ = " + v.A1 + " cm²" }),
              silSekil(f, { x: x2, w: w2, hc: 130, hl: 0, yb: 160, et: "A₂ = " + v.A2 + " cm²" }), silSekil(f, { x: x3, w: w3, hc: 130, hl: 0, yb: 160, etY: 14, et: "A₃ = " + v.A3 + " cm²" }),
              f.arrow(60 + w1 + 8, 60, 60 + w1 + 46, 60, "acc", 9), f.text(60 + w1 + 27, 46, "V/2", { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Taban kesiti {A1} cm² olan düşey duvarlı bir kapta {h1} cm yüksekliğe kadar yağ (özkütlesi 0,8 g/cm³) vardır. Yağın yarısı hacimce taban kesiti {A2} cm² olan, diğer yarısı taban kesiti {A3} cm² olan düşey duvarlı iki boş kaba aktarılıyor (şekil). g = 10 m/s²'dir.",
            "A vessel with vertical walls and a base cross-section of {A1} cm² contains oil (density 0.8 g/cm³) to a height of {h1} cm. Half of the oil by volume is poured into an empty vessel with vertical walls and a base cross-section of {A2} cm², the other half into one with a base cross-section of {A3} cm² (figure). g = 10 m/s².",
            "Ein Gefäß mit senkrechten Wänden und {A1} cm² Grundfläche enthält Öl (Dichte 0,8 g/cm³) bis {h1} cm Höhe. Die eine Hälfte des Öls (nach Volumen) wird in ein leeres Gefäß mit senkrechten Wänden und {A2} cm² Grundfläche, die andere Hälfte in eines mit {A3} cm² Grundfläche umgefüllt (Abbildung). g = 10 m/s².")),
          parts: [
            { unit: U("kPa"), text: L3("İlk kabın tabanındaki yağ basıncı kaç kPa'dır?", "What is the oil pressure at the bottom of the first vessel, in kPa?", "Wie groß ist der Öldruck am Boden des ersten Gefäßes in kPa?"),
              solution: L3("P<sub>1</sub> = d · g · h<sub>1</sub> = 800 · 10 · {=h1/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P<sub>1</sub> = d · g · h<sub>1</sub> = 800 · 10 · {=h1/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P<sub>1</sub> = d · g · h<sub>1</sub> = 800 · 10 · {=h1/100:2} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("kPa"), text: L3("Aktarmadan sonra, taban kesiti {A3} cm² olan kabın tabanındaki yağ basıncı kaç kPa olur?", "After the transfer, what is the oil pressure at the bottom of the vessel with a base cross-section of {A3} cm², in kPa?", "Wie groß ist der Öldruck am Boden des Gefäßes mit {A3} cm² Grundfläche nach dem Umfüllen in kPa?"),
              solution: L3("Her kaba V/2 = {=A1*h1/2} cm³ girer; h<sub>3</sub> = {=A1*h1/2} / {A3} = {h3} cm; P<sub>3</sub> = 800 · 10 · {=h3/100:2} = {=a2*1000:0} Pa = {a2} kPa.", "Each vessel receives V/2 = {=A1*h1/2} cm³; h<sub>3</sub> = {=A1*h1/2} / {A3} = {h3} cm; P<sub>3</sub> = 800 · 10 · {=h3/100:2} = {=a2*1000:0} Pa = {a2} kPa.", "Jedes Gefäß erhält V/2 = {=A1*h1/2} cm³; h<sub>3</sub> = {=A1*h1/2} / {A3} = {h3} cm; P<sub>3</sub> = 800 · 10 · {=h3/100:2} = {=a2*1000:0} Pa = {a2} kPa.") },
            {},
          ],
        },
        { // k4 ters: aktarma sonrası basınçtan sıvı kütlesi
          vars: { A2: { values: [50, 100, 200] }, P2: { values: [2, 3, 4] }, a1: "P2 * 10", a2: "A2 * a1 / 1000" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 2.6, w2 = v.A2 * 0.4, hl = v.P2 * 10 * sc;
            s.add(silSekil(f, { x: 140, w: w2, hc: 150, hl, et: "A = " + v.A2 + " cm²" }), f.text(140 + w2 + 20, 172 - hl - 10, "P = " + f.n(v.P2) + " kPa", { a: "start", halo: true }),
              f.dashed(140 + w2 + 6, 172 - hl, 140 + w2 + 18, 172 - hl),
              silSekil(f, { x: 40, w: 36, hc: 100, hl: 0, et: FC(f, "boş kap", "empty vessel", "leeres Gefäß") }));
            return s;
          },
          text: X((w) => w("Bir kapta bulunan suyun tamamı, taban kesiti {A2} cm² olan düşey duvarlı bir kaba boşaltılıyor. Boşaltma bittikten sonra bu kabın tabanındaki sıvı basıncı {P2} kPa'dır (şekil). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "All the water in one vessel is poured into a vessel with vertical walls and a base cross-section of {A2} cm². After pouring, the liquid pressure at the bottom of this vessel is {P2} kPa (figure). The density of water is 1 g/cm³, g = 10 m/s².",
            "Das gesamte Wasser eines Gefäßes wird in ein Gefäß mit senkrechten Wänden und {A2} cm² Grundfläche umgefüllt. Nach dem Umfüllen beträgt der Flüssigkeitsdruck am Boden dieses Gefäßes {P2} kPa (Abbildung). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: "cm", decimals: 0, text: L3("Kaptaki su yüksekliği kaç cm'dir?", "How high is the water in the vessel, in cm?", "Wie hoch steht das Wasser im Gefäß in cm?"),
              solution: L3("P = d · g · h → h = {=P2*1000:0} / (1000 · 10) = {=a1/100:2} m = {a1} cm.", "P = d · g · h → h = {=P2*1000:0} / (1000 · 10) = {=a1/100:2} m = {a1} cm.", "P = d · g · h → h = {=P2*1000:0} / (1000 · 10) = {=a1/100:2} m = {a1} cm.") },
            { unit: "kg", text: L3("Aktarılan suyun kütlesi kaç kg'dır?", "What is the mass of the transferred water, in kg?", "Wie groß ist die Masse des umgefüllten Wassers in kg?"),
              solution: L3("V = A · h = {A2} · {a1} = {=A2*a1} cm³ = {=A2*a1/1000:2} L; m = d · V = {a2} kg.", "V = A · h = {A2} · {a1} = {=A2*a1} cm³ = {=A2*a1/1000:2} L; m = d · V = {a2} kg.", "V = A · h = {A2} · {a1} = {=A2*a1} cm³ = {=A2*a1/1000:2} L; m = d · V = {a2} kg.") },
            {},
          ],
        },
        { // k5 cıva, geniş kaptan ince mezüre
          vars: { k: { values: [2, 3] }, A2: { values: [10, 20] }, h1: { values: [4, 5, 6] }, A1: "k * A2", h2: "k * h1", a1: "1.36 * h2", a2: "a1 * A2 / 10" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 3.3, w1 = v.A1 * 1.2, w2 = v.A2 * 1.2;
            s.add(silSekil(f, { x: 70, w: w1, hc: 130, hl: v.h1 * sc, cls: "liq3", dim: f.n(v.h1) + " cm", et: "A₁ = " + v.A1 + " cm²" }),
              silSekil(f, { x: 70 + w1 + 80, w: w2, hc: 140, hl: 0, et: "A₂ = " + v.A2 + " cm²" }),
              f.arrow(70 + w1 + 14, 60, 70 + w1 + 66, 60, "acc", 9), f.text(70 + w1 + 40, 46, FC(f, "aktarılır", "poured over", "umgefüllt"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir deneyde, taban kesiti {A1} cm² olan düşey duvarlı bir kapta {h1} cm yüksekliğe kadar cıva vardır. Cıvanın tamamı, taban kesiti {A2} cm² olan ince, düşey duvarlı bir mezüre boşaltılıyor (şekil). Cıvanın özkütlesi 13,6 g/cm³, g = 10 m/s²'dir.",
            "In an experiment a vessel with vertical walls and a base cross-section of {A1} cm² contains mercury to a height of {h1} cm. All the mercury is poured into a thin graduated cylinder with vertical walls and a base cross-section of {A2} cm² (figure). The density of mercury is 13.6 g/cm³, g = 10 m/s².",
            "In einem Versuch enthält ein Gefäß mit senkrechten Wänden und {A1} cm² Grundfläche Quecksilber bis {h1} cm Höhe. Das gesamte Quecksilber wird in einen dünnen Messzylinder mit senkrechten Wänden und {A2} cm² Grundfläche umgefüllt (Abbildung). Die Dichte von Quecksilber beträgt 13,6 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: U("kPa"), text: L3("Mezürdeki cıvanın tabanda oluşturduğu basınç kaç kPa'dır?", "What pressure does the mercury in the graduated cylinder produce at its base, in kPa?", "Welchen Druck erzeugt das Quecksilber im Messzylinder am Boden in kPa?"),
              solution: L3("V = {A1} · {h1} = {=A1*h1} cm³; h<sub>2</sub> = {h2} cm; P = d · g · h<sub>2</sub> = 13 600 · 10 · {=h2/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "V = {A1} · {h1} = {=A1*h1} cm³; h<sub>2</sub> = {h2} cm; P = d · g · h<sub>2</sub> = 13 600 · 10 · {=h2/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "V = {A1} · {h1} = {=A1*h1} cm³; h<sub>2</sub> = {h2} cm; P = d · g · h<sub>2</sub> = 13 600 · 10 · {=h2/100:2} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: "N", text: L3("Mezürün tabanına etki eden sıvı kuvveti kaç N'dur?", "What is the force of the liquid on the base of the graduated cylinder, in N?", "Wie groß ist die Kraft der Flüssigkeit auf den Boden des Messzylinders in N?"),
              solution: L3("F = P · A = {=a1*1000:0} Pa · {=A2/10000:4} m² = {a2} N (cıvanın ağırlığına eşittir).", "F = P · A = {=a1*1000:0} Pa · {=A2/10000:4} m² = {a2} N (equal to the weight of the mercury).", "F = P · A = {=a1*1000:0} Pa · {=A2/10000:4} m² = {a2} N (gleich dem Gewicht des Quecksilbers).") },
            {},
          ],
        },
      ],
    });
  }

  // ---------- yazili-basinc-ht1-kati-ust-uste-kesme-oran (9 | basinc | zor): katı cisimlerde kesme ve üst üste koyma ----------
  {
    const MODEL_ORT = L3("Katı basıncı P = F / A ile bulunur; yüzeye dik kuvvet cismin ağırlığı, A temas yüzeyinin alanıdır. ", "Pressure of a solid is P = F / A, where F is the weight pressing on the surface and A the contact area. ", "Der Druck eines Festkörpers ist P = F / A; F ist die Gewichtskraft senkrecht zur Fläche, A die Auflagefläche. ");
    QB.add({
      id: "yazili-basinc-ht1-kati-ust-uste-kesme-oran", subject: "fizik", topic: "basinc", grade: 9, level: 3,
      aile: "ht1-kati-basinc", type: "yazili", outcome: "FİZ.9.3.1",
      parts: [
        { kind: "number", points: 2, unit: U("kPa"), answer: "a1", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Basıncı P = F / A (ya da P = d · g · h) ile kurar.", "Sets up the pressure as P = F / A (or P = d · g · h).", "Stellt den Druck als P = F / A (oder P = d · g · h) auf.") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "number", points: 3, unit: "", answer: "a2", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Kuvvet (ağırlık) ve temas alanının değişimini doğru belirler.", "Determines correctly how the force (weight) and the contact area change.", "Bestimmt richtig, wie sich Kraft (Gewicht) und Auflagefläche ändern.") }, { points: 1, text: L3("Birimleri doğru çevirir (cm², m², Pa, kPa).", "Converts the units correctly (cm², m², Pa, kPa).", "Rechnet die Einheiten richtig um (cm², m², Pa, kPa).") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "text", points: 3,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          model: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          rubric: [
            { points: 1, text: L3("P = F / A bağıntısını kullanır.", "Uses the relation P = F / A.", "Verwendet die Beziehung P = F / A.") },
            { points: 1, text: L3("Kuvvetin (ağırlığın) ve alanın nasıl değiştiğini ayrı ayrı belirtir.", "States separately how the force (weight) and the area change.", "Nennt getrennt, wie sich Kraft (Gewicht) und Fläche ändern.") },
            { points: 1, text: L3("Bu değişimden basıncın artacağı/azalacağı/değişmeyeceği sonucuna varır.", "Concludes from this whether the pressure rises, falls or stays the same.", "Folgert daraus, ob der Druck steigt, sinkt oder gleich bleibt.") }] },
      ],
      scenarios: [
        { // k1 yatay kesme: üst kısım kaldırılır (düzgün prizma, P = d g h)
          vars: { h: { values: [40, 60, 80] }, d: { values: [2400, 2700] }, hk: "h / 4", a1: "d * 10 * h / 100 / 1000", a2: "d * 10 * (h - hk) / 100 / 1000" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 1.7, hh = v.h * sc, yb = 176, x = 70, w = 100, ck = v.hk * sc;
            s.add(f.rect(x, yb - hh + ck, w, hh - ck, "liq3"), f.rect(x, yb - hh, w, ck, "liq2"), f.line(x - 12, yb - hh + ck, x + w + 12, yb - hh + ck, "dash"),
              f.ground(30, 210, yb), f.dimV(x - 10, yb - hh, yb, f.n(v.h) + " cm", true, true), f.dimV(x + w + 10, yb - hh, yb - hh + ck, f.n(v.hk) + " cm", false, true));
            nots(s, f, 250, 60, [FC(f, "düzgün katı blok", "uniform solid block", "homogener Quader"), "d = " + f.n(v.d) + " kg/m³", FC(f, "turuncu: alınan parça", "orange: removed piece", "orange: entferntes Stück")]);
            return s;
          },
          text: X((w) => w("Özkütlesi {d} kg/m³ olan, düzgün dikdörtgenler prizması biçimli bir blok yatay bir zemin üzerinde duruyor; yüksekliği {h} cm'dir. Bloğun üst kısmı, yatay bir kesitle {hk} cm kalınlığında kesilip alınıyor (şekil). Kalan blok aynı yüzeyi üzerinde durmaya devam ediyor. g = 10 m/s²'dir.",
            "A uniform rectangular block with a density of {d} kg/m³ stands on a horizontal floor; its height is {h} cm. A {hk} cm thick slice is cut off the top of the block with a horizontal cut and removed (figure). The remaining block continues to stand on the same face. g = 10 m/s².",
            "Ein homogener Quader der Dichte {d} kg/m³ steht auf einem waagerechten Boden; seine Höhe beträgt {h} cm. Mit einem waagerechten Schnitt wird oben eine {hk} cm dicke Scheibe abgeschnitten und entfernt (Abbildung). Der Restquader steht weiter auf derselben Fläche. g = 10 m/s².")),
          parts: [
            { text: L3("Kesmeden önce bloğun zemine uyguladığı basınç kaç kPa'dır?", "What pressure does the block exert on the floor before cutting, in kPa?", "Welchen Druck übt der Quader vor dem Schneiden auf den Boden aus, in kPa?"),
              solution: L3("P = F / A = d · V · g / A = d · g · h = {d} · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P = F / A = d · V · g / A = d · g · h = {d} · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.", "P = F / A = d · V · g / A = d · g · h = {d} · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("kPa"), text: L3("Kesip alma işleminden sonra kalan bloğun zemine uyguladığı basınç kaç kPa olur?", "After the slice is removed, what pressure does the remaining block exert on the floor, in kPa?", "Welchen Druck übt der Restquader nach dem Abschneiden der Scheibe auf den Boden aus, in kPa?"),
              solution: L3("Alan değişmez, kalan yükseklik h − {hk} = {=h-hk} cm olur: P = {d} · 10 · {=(h-hk)/100:3} = {=a2*1000:0} Pa = {a2} kPa.", "The area does not change, the remaining height is h − {hk} = {=h-hk} cm: P = {d} · 10 · {=(h-hk)/100:3} = {=a2*1000:0} Pa = {a2} kPa.", "Die Fläche bleibt gleich, die Resthöhe ist h − {hk} = {=h-hk} cm: P = {d} · 10 · {=(h-hk)/100:3} = {=a2*1000:0} Pa = {a2} kPa.") },
            { text: L3("Bloğun yatay kesilmesinde basıncın neden azaldığını, kuvvet ve alan açısından açıklayınız.", "Explain, in terms of force and area, why the pressure decreases when the block is cut horizontally.", "Erkläre mit Kraft und Fläche, warum der Druck beim waagerechten Schneiden des Quaders sinkt."),
              model: L3(MODEL_ORT.tr + "Yatay kesimde zemine temas eden alan değişmez, ama kesilen parçanın ağırlığı kadar kuvvet azalır. Kuvvet azalıp alan sabit kaldığı için basınç, yükseklikle orantılı olarak azalır (P = d · g · h).", MODEL_ORT.en + "With a horizontal cut the contact area stays the same but the force decreases by the weight of the removed slice. With the force smaller and the area constant, the pressure falls in proportion to the height (P = d · g · h).", MODEL_ORT.de + "Beim waagerechten Schnitt bleibt die Auflagefläche gleich, die Kraft sinkt aber um das Gewicht der abgeschnittenen Scheibe. Bei kleinerer Kraft und gleicher Fläche sinkt der Druck proportional zur Höhe (P = d · g · h).") },
          ],
        },
        { // k2 dikey kesme: kesilen parça alınır, basınç değişmez ama kuvvet azalır
          vars: { a: { values: [30, 40] }, c: { values: [10, 20] }, b: { values: [20, 25] }, h: { values: [15, 20, 25] }, a1: "2700 * 10 * h / 100 / 1000", a2: "2700 * 10 * (h / 100) * ((a - c) / 100) * (b / 100)" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 3.2, hh = v.h * sc, yb = 176, x = 50, w = v.a * 3.2, wc = v.c * 3.2;
            s.add(f.rect(x, yb - hh, w - wc, hh, "obj"), f.rect(x + w - wc, yb - hh, wc, hh, "liq2"), f.line(x + w - wc, yb - hh - 10, x + w - wc, yb + 4, "dash"),
              f.ground(30, x + w + 40, yb), f.dimH(x, x + w - wc, yb - hh - 14, f.n(v.a - v.c) + " cm", false, true), f.dimH(x + w - wc, x + w, yb - hh - 14, f.n(v.c) + " cm", false, true), f.dimV(x - 10, yb - hh, yb, f.n(v.h) + " cm", true, true));
            nots(s, f, 250, 80, [FC(f, "alüminyum blok", "aluminium block", "Aluminiumquader"), "d = 2700 kg/m³", FC(f, "derinlik b = " + v.b + " cm", "depth b = " + v.b + " cm", "Tiefe b = " + v.b + " cm"), FC(f, "turuncu: alınan parça", "orange: removed piece", "orange: entferntes Stück")]);
            return s;
          },
          text: X((w) => w("Özkütlesi 2700 kg/m³ olan, düzgün dikdörtgenler prizması biçimli bir alüminyum blok yatay masada, geniş yüzeyi üzerinde duruyor; yüksekliği {h} cm, derinliği b = {b} cm'dir. Blok, düşey bir kesitle yan taraftan {c} cm genişliğinde bir parça kesilip alınıyor; kalan genişlik {=a-c} cm olur (şekil). g = 10 m/s²'dir.",
            "A uniform rectangular aluminium block with a density of 2700 kg/m³ stands on its wide face on a horizontal table; its height is {h} cm and its depth is b = {b} cm. A {c} cm wide piece is cut off the side with a vertical cut and removed; the remaining width is {=a-c} cm (figure). g = 10 m/s².",
            "Ein homogener Aluminiumquader der Dichte 2700 kg/m³ steht mit seiner breiten Fläche auf einem waagerechten Tisch; seine Höhe beträgt {h} cm, seine Tiefe b = {b} cm. Mit einem senkrechten Schnitt wird seitlich ein {c} cm breites Stück abgeschnitten und entfernt; die Restbreite beträgt {=a-c} cm (Abbildung). g = 10 m/s².")),
          parts: [
            { text: L3("Kesme işleminden sonra kalan bloğun masaya uyguladığı basınç kaç kPa'dır?", "After cutting, what pressure does the remaining block exert on the table, in kPa?", "Welchen Druck übt der Restquader nach dem Schneiden auf den Tisch aus, in kPa?"),
              solution: L3("Düşey kesimde ağırlık ve alan aynı oranda azalır; P = d · g · h = 2700 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa (kesmeden öncekiyle aynı).", "With a vertical cut the weight and the area decrease in the same ratio; P = d · g · h = 2700 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa (same as before cutting).", "Beim senkrechten Schnitt nehmen Gewicht und Fläche im gleichen Verhältnis ab; P = d · g · h = 2700 · 10 · {=h/100:2} = {=a1*1000:0} Pa = {a1} kPa (wie vor dem Schneiden).") },
            { unit: "N", text: L3("Kalan bloğun masaya uyguladığı kuvvet kaç N'dur?", "What force does the remaining block exert on the table, in N?", "Welche Kraft übt der Restquader auf den Tisch aus, in N?"),
              solution: L3("F = P · A = {=a1*1000:0} Pa · ({=(a-c)/100:2} m · {=b/100:2} m) = {a2} N.", "F = P · A = {=a1*1000:0} Pa · ({=(a-c)/100:2} m · {=b/100:2} m) = {a2} N.", "F = P · A = {=a1*1000:0} Pa · ({=(a-c)/100:2} m · {=b/100:2} m) = {a2} N.") },
            { text: L3("Bloğun düşey kesilmesinde basıncın neden değişmediği halde kuvvetin azaldığını açıklayınız.", "Explain why, when the block is cut vertically, the force decreases although the pressure does not change.", "Erkläre, warum beim senkrechten Schneiden des Quaders die Kraft sinkt, obwohl der Druck gleich bleibt."),
              model: L3(MODEL_ORT.tr + "Düşey kesimde hem ağırlık (kuvvet) hem de zemine temas eden alan, kalan genişlikle orantılı olarak aynı oranda azalır. Oran değişmediği için P = F / A değişmez (P = d · g · h yalnız yüksekliğe bağlıdır); kuvvet ise azalan ağırlık kadar küçülür.", MODEL_ORT.en + "With a vertical cut both the weight (force) and the contact area decrease in the same ratio, in proportion to the remaining width. Because the ratio does not change, P = F / A stays the same (P = d · g · h depends only on the height); the force decreases with the weight.", MODEL_ORT.de + "Beim senkrechten Schnitt nehmen Gewicht (Kraft) und Auflagefläche im gleichen Verhältnis ab, proportional zur Restbreite. Da das Verhältnis gleich bleibt, ändert sich P = F / A nicht (P = d · g · h hängt nur von der Höhe ab); die Kraft sinkt mit dem Gewicht.") },
          ],
        },
        { // k3 iki küp üst üste (aynı malzeme)
          vars: { a: { values: [20, 30] }, b: { values: [10, 15] }, d: { values: [2700, 7800] }, a1: "d * 10 * b / 100 / 1000", a2: "d * 10 * ((a / 100) * (a / 100) * (a / 100) + (b / 100) * (b / 100) * (b / 100)) / ((a / 100) * (a / 100)) / 1000" },
          figure: (v, f) => {
            const s = f.svg(392, 200), sc = 3, A = v.a * sc, B = v.b * sc, yb = 176, x = 70;
            s.add(f.rect(x, yb - A, A, A, "obj"), f.rect(x + (A - B) / 2, yb - A - B, B, B, "liq3"), f.ground(30, x + A + 40, yb),
              f.dimV(x + A + 10, yb - A, yb, "a = " + f.n(v.a) + " cm", false, true), f.dimH(x + (A - B) / 2, x + (A + B) / 2, yb - A - B - 12, "b = " + f.n(v.b) + " cm", false, true));
            nots(s, f, 270, 40, [FC(f, "aynı maddeden iki küp", "two cubes of the same material", "zwei Würfel aus gleichem Stoff"), "d = " + f.n(v.d) + " kg/m³"]);
            return s;
          },
          text: X((w) => w("Özkütlesi {d} kg/m³ olan aynı maddeden yapılmış iki küp var: kenarı a = {a} cm olan büyük küp yatay zeminde duruyor, kenarı b = {b} cm olan küçük küp de büyüğün üst yüzünün ortasına konuyor (şekil). g = 10 m/s²'dir.",
            "There are two cubes made of the same material of density {d} kg/m³: the large cube with edge a = {a} cm stands on a horizontal floor and the small cube with edge b = {b} cm is placed in the middle of the top face of the large one (figure). g = 10 m/s².",
            "Es gibt zwei Würfel aus demselben Stoff der Dichte {d} kg/m³: der große Würfel mit der Kante a = {a} cm steht auf einem waagerechten Boden, der kleine mit der Kante b = {b} cm wird mittig auf die Oberseite des großen gelegt (Abbildung). g = 10 m/s².")),
          parts: [
            { text: L3("Küçük küpün büyük küpe uyguladığı basınç kaç kPa'dır?", "What pressure does the small cube exert on the large cube, in kPa?", "Welchen Druck übt der kleine Würfel auf den großen aus, in kPa?"),
              solution: L3("P = d · g · b = {d} · 10 · {=b/100:2} = {=a1*1000:0} Pa = {a1} kPa (küçük küpün tüm tabanı temas eder).", "P = d · g · b = {d} · 10 · {=b/100:2} = {=a1*1000:0} Pa = {a1} kPa (the whole base of the small cube is in contact).", "P = d · g · b = {d} · 10 · {=b/100:2} = {=a1*1000:0} Pa = {a1} kPa (die ganze Grundfläche des kleinen Würfels liegt auf).") },
            { unit: U("kPa"), text: L3("Büyük küpün zemine uyguladığı basınç kaç kPa'dır?", "What pressure does the large cube exert on the floor, in kPa?", "Welchen Druck übt der große Würfel auf den Boden aus, in kPa?"),
              solution: L3("Toplam ağırlık d · g · (a³ + b³); zemin ile temas alanı a²: P = {d} · 10 · ({=a*a*a/1000000:5} + {=b*b*b/1000000:5}) / {=a*a/10000:4} = {=a2*1000:0} Pa = {a2} kPa.", "Total weight d · g · (a³ + b³); contact area with the floor a²: P = {d} · 10 · ({=a*a*a/1000000:5} + {=b*b*b/1000000:5}) / {=a*a/10000:4} = {=a2*1000:0} Pa = {a2} kPa.", "Gesamtgewicht d · g · (a³ + b³); Auflagefläche am Boden a²: P = {d} · 10 · ({=a*a*a/1000000:5} + {=b*b*b/1000000:5}) / {=a*a/10000:4} = {=a2*1000:0} Pa = {a2} kPa.") },
            { text: L3("Küçük küp büyük küpün üstüne konunca zemindeki basıncın neden arttığını, kuvvet ve alan açısından açıklayınız.", "Explain, in terms of force and area, why the pressure on the floor increases when the small cube is placed on the large one.", "Erkläre mit Kraft und Fläche, warum der Druck auf dem Boden steigt, wenn der kleine Würfel auf den großen gelegt wird."),
              model: L3(MODEL_ORT.tr + "Küçük küp konunca zemine uygulanan kuvvet küçük küpün ağırlığı kadar artar, ama zemine temas eden alan yine yalnız büyük küpün tabanıdır ve değişmez. Kuvvet artıp alan sabit kaldığından zemindeki basınç artar.", MODEL_ORT.en + "When the small cube is placed on top, the force on the floor increases by the weight of the small cube, but the contact area is still only the base of the large cube and does not change. With the force larger and the area constant, the pressure on the floor increases.", MODEL_ORT.de + "Wird der kleine Würfel aufgelegt, wächst die Kraft auf den Boden um das Gewicht des kleinen Würfels, die Auflagefläche ist aber weiter nur die Grundfläche des großen Würfels und bleibt gleich. Bei größerer Kraft und gleicher Fläche steigt der Druck auf den Boden.") },
          ],
        },
        { // k4 iki farklı blok: arayüz ve zemin basıncı
          vars: { m1: { values: [20, 30] }, m2: { values: [10, 15] }, A1: { values: [400, 600] }, A2: { values: [100, 200] }, a1: "m2 * 10 / (A2 / 10000) / 1000", a2: "(m1 + m2) * 10 / (A1 / 10000) / 1000" },
          figure: (v, f) => {
            const s = f.svg(392, 200), w1 = Math.sqrt(v.A1) * 6, w2 = Math.sqrt(v.A2) * 6, yb = 176, h1 = 56, h2 = 46, x = 60;
            s.add(f.rect(x, yb - h1, w1, h1, "obj"), f.rect(x + (w1 - w2) / 2, yb - h1 - h2, w2, h2, "liq3"), f.ground(30, x + w1 + 40, yb),
              f.text(x + w1 / 2, yb - h1 / 2, "m₁ = " + f.n(v.m1) + " kg", { size: 12 }), f.text(x + w1 / 2, yb - h1 - h2 / 2, "m₂ = " + f.n(v.m2) + " kg", { size: 12 }));
            nots(s, f, 250, 80, ["A₁ = " + v.A1 + " cm²", "A₂ = " + v.A2 + " cm²"]);
            return s;
          },
          text: X((w) => w("Taban alanı A<sub>1</sub> = {A1} cm² ve kütlesi m<sub>1</sub> = {m1} kg olan bir sandık yatay zeminde duruyor. Sandığın üstüne taban alanı A<sub>2</sub> = {A2} cm², kütlesi m<sub>2</sub> = {m2} kg olan ikinci bir sandık konuyor (şekil). g = 10 m/s²'dir.",
            "A crate with a base area A<sub>1</sub> = {A1} cm² and mass m<sub>1</sub> = {m1} kg stands on a horizontal floor. A second crate with a base area A<sub>2</sub> = {A2} cm² and mass m<sub>2</sub> = {m2} kg is placed on top of it (figure). g = 10 m/s².",
            "Eine Kiste mit der Grundfläche A<sub>1</sub> = {A1} cm² und der Masse m<sub>1</sub> = {m1} kg steht auf einem waagerechten Boden. Darauf wird eine zweite Kiste mit der Grundfläche A<sub>2</sub> = {A2} cm² und der Masse m<sub>2</sub> = {m2} kg gestellt (Abbildung). g = 10 m/s².")),
          parts: [
            { text: L3("Üstteki sandığın alttaki sandığa uyguladığı basınç kaç kPa'dır?", "What pressure does the upper crate exert on the lower crate, in kPa?", "Welchen Druck übt die obere Kiste auf die untere aus, in kPa?"),
              solution: L3("P = m<sub>2</sub> · g / A<sub>2</sub> = {=m2*10:0} N / {=A2/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.", "P = m<sub>2</sub> · g / A<sub>2</sub> = {=m2*10:0} N / {=A2/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.", "P = m<sub>2</sub> · g / A<sub>2</sub> = {=m2*10:0} N / {=A2/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("kPa"), text: L3("Alttaki sandığın zemine uyguladığı basınç kaç kPa'dır?", "What pressure does the lower crate exert on the floor, in kPa?", "Welchen Druck übt die untere Kiste auf den Boden aus, in kPa?"),
              solution: L3("P = (m<sub>1</sub> + m<sub>2</sub>) · g / A<sub>1</sub> = {=(m1+m2)*10:0} N / {=A1/10000:4} m² = {=a2*1000:0} Pa = {a2} kPa.", "P = (m<sub>1</sub> + m<sub>2</sub>) · g / A<sub>1</sub> = {=(m1+m2)*10:0} N / {=A1/10000:4} m² = {=a2*1000:0} Pa = {a2} kPa.", "P = (m<sub>1</sub> + m<sub>2</sub>) · g / A<sub>1</sub> = {=(m1+m2)*10:0} N / {=A1/10000:4} m² = {=a2*1000:0} Pa = {a2} kPa.") },
            { text: L3("Zemindeki basıncın ve iki sandık arasındaki basıncın her birini hesaplarken hangi kuvvet ve hangi alanı kullandığınızı gerekçelendiriniz.", "Justify which force and which area you used for each of the two pressures: on the floor and between the two crates.", "Begründe, welche Kraft und welche Fläche du für die beiden Drücke verwendet hast: am Boden und zwischen den beiden Kisten."),
              model: L3(MODEL_ORT.tr + "İki sandık arasındaki basıncı bulurken kuvvet yalnız üstteki sandığın ağırlığıdır ve temas alanı üstteki sandığın tabanıdır (A<sub>2</sub>). Zemindeki basınçta zemine bastıran kuvvet iki sandığın toplam ağırlığıdır ve temas alanı alttaki sandığın tabanıdır (A<sub>1</sub>).", MODEL_ORT.en + "For the pressure between the two crates the force is only the weight of the upper crate and the contact area is the base of the upper crate (A<sub>2</sub>). For the pressure on the floor the force pressing on the floor is the total weight of both crates and the contact area is the base of the lower crate (A<sub>1</sub>).", MODEL_ORT.de + "Für den Druck zwischen den Kisten ist die Kraft nur das Gewicht der oberen Kiste und die Auflagefläche die Grundfläche der oberen Kiste (A<sub>2</sub>). Für den Druck am Boden ist die Kraft das Gesamtgewicht beider Kisten und die Auflagefläche die Grundfläche der unteren Kiste (A<sub>1</sub>).") },
          ],
        },
        { // k5 dört ayaklı masa: bir ayak boşta
          vars: { m1: { values: [10, 12, 15] }, m2: { values: [20, 30, 40] }, s: { values: [4, 5] }, a1: "(m1 + m2) * 10 / (4 * s / 10000) / 1000", a2: "(m1 + m2) * 10 / (3 * s / 10000) / 1000" },
          figure: (v, f) => {
            const s = f.svg(392, 200), yb = 176, x = 50, W = 150;
            s.add(f.rect(x, 80, W, 12, "obj"), f.rect(x + 40, 40, 70, 40, "liq3"), f.text(x + 75, 60, "m₂ = " + f.n(v.m2) + " kg", { size: 11 }), f.ground(20, x + W + 30, yb));
            for (const lx of [x + 6, x + 40, x + W - 46, x + W - 12]) s.add(f.rect(lx, 92, 6, yb - 92, "obj"));
            nots(s, f, 250, 70, [FC(f, "masa: m₁ = " + v.m1 + " kg", "table: m₁ = " + v.m1 + " kg", "Tisch: m₁ = " + v.m1 + " kg"), FC(f, "4 özdeş ayak", "4 identical legs", "4 gleiche Beine"), FC(f, "her ayak: " + v.s + " cm²", "each leg: " + v.s + " cm²", "jedes Bein: " + v.s + " cm²")]);
            return s;
          },
          text: X((w) => w("Kütlesi {m1} kg olan, dört özdeş ayaklı bir masanın üstüne kütlesi {m2} kg olan bir kutu konuyor; her ayağın zemine temas eden alanı {s} cm²'dir (şekil). Yük dört ayağa eşit dağılır. Daha sonra masanın bir ayağı kırılıyor ve masa, yük hâlâ üstündeyken üç ayak üstünde dengede kalıyor; yük bu üç ayağa eşit dağılıyor. g = 10 m/s²'dir.",
            "A box of mass {m2} kg is placed on a table of mass {m1} kg with four identical legs; the contact area of each leg with the floor is {s} cm² (figure). The load is shared equally by the four legs. Later one leg of the table breaks and, with the load still on it, the table stays balanced on three legs; the load is shared equally by these three legs. g = 10 m/s².",
            "Auf einen Tisch der Masse {m1} kg mit vier gleichen Beinen wird eine Kiste der Masse {m2} kg gestellt; die Auflagefläche jedes Beins am Boden beträgt {s} cm² (Abbildung). Die Last verteilt sich gleichmäßig auf die vier Beine. Später bricht ein Bein ab, und der Tisch bleibt mit der Last auf drei Beinen im Gleichgewicht; die Last verteilt sich gleichmäßig auf diese drei Beine. g = 10 m/s².")),
          parts: [
            { text: L3("Dört ayak üzerindeyken her ayağın zemine uyguladığı basınç kaç kPa'dır?", "With four legs, what pressure does each leg exert on the floor, in kPa?", "Welchen Druck übt jedes Bein bei vier Beinen auf den Boden aus, in kPa?"),
              solution: L3("P = (m<sub>1</sub> + m<sub>2</sub>) · g / (4 · s) = {=(m1+m2)*10:0} N / {=4*s/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.", "P = (m<sub>1</sub> + m<sub>2</sub>) · g / (4 · s) = {=(m1+m2)*10:0} N / {=4*s/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.", "P = (m<sub>1</sub> + m<sub>2</sub>) · g / (4 · s) = {=(m1+m2)*10:0} N / {=4*s/10000:4} m² = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("kPa"), text: L3("Bir ayak kırıldıktan sonra kalan ayakların her biri zemine kaç kPa basınç uygular?", "After one leg breaks, what pressure does each remaining leg exert on the floor, in kPa?", "Welchen Druck übt nach dem Abbrechen eines Beins jedes verbleibende Bein auf den Boden aus, in kPa?"),
              solution: L3("Toplam kuvvet aynı, temas alanı 3 · s: P = {=(m1+m2)*10:0} N / {=3*s/10000:4} m² = {=a2*1000:0} Pa = {a2} kPa.", "The total force is the same, the contact area is 3 · s: P = {=(m1+m2)*10:0} N / {=3*s/10000:4} m² = {=a2*1000:0} Pa = {a2} kPa.", "Die Gesamtkraft ist gleich, die Auflagefläche ist 3 · s: P = {=(m1+m2)*10:0} N / {=3*s/10000:4} m² = {=a2*1000:0} Pa = {a2} kPa.") },
            { text: L3("Ayak sayısı azalınca ayaklardaki basıncın neden arttığını, kuvvet ve alan açısından açıklayınız.", "Explain, in terms of force and area, why the pressure under the legs increases when the number of legs decreases.", "Erkläre mit Kraft und Fläche, warum der Druck unter den Beinen steigt, wenn die Zahl der Beine abnimmt."),
              model: L3(MODEL_ORT.tr + "Masa ve kutunun toplam ağırlığı, yani zemine uygulanan toplam kuvvet değişmez. Ayak sayısı 4'ten 3'e inince toplam temas alanı 4s'den 3s'ye azalır. Kuvvet aynı, alan küçük olduğundan basınç 4/3 katına çıkar.", MODEL_ORT.en + "The total weight of the table and the box, i.e. the total force on the floor, does not change. When the number of legs drops from 4 to 3 the total contact area falls from 4s to 3s. With the same force and a smaller area the pressure rises by a factor of 4/3.", MODEL_ORT.de + "Das Gesamtgewicht von Tisch und Kiste, also die Gesamtkraft auf den Boden, ändert sich nicht. Sinkt die Zahl der Beine von 4 auf 3, verringert sich die gesamte Auflagefläche von 4s auf 3s. Bei gleicher Kraft und kleinerer Fläche steigt der Druck auf das 4/3-Fache.") },
          ],
        },
      ],
    });
  }
})();
