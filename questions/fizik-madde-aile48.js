// FİZİK · madde (9. sınıf) — aile 48: açık uçlu iki kalıp (kütle sabitken hacim değişimi ve özkütle; iki bileşenli karışımda bileşen kütlesi).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile48.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "madde-a48" (9 | madde, açık uçlu, orta): kütle sabitken hacim değişir; ilk özkütle, son özkütleden yeni hacim (ters soru) ve hacim değişimi ----------
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const ortak = { d1: "m / V1", V2: "m / d2", dV: "abs(V2 - V1)" };
    // solda önceki, sağda sonraki durum; boylar yalnız artış/azalış yönünü gösterir (sabit, cevabı ölçekle vermez); altlarında veriler
    const osFig = (once, sonra, h1, h2) => (v, f) => {
      const s = f.svg(320, 190), yb = 116;
      s.add(once(f, 85, yb, h1), f.arrow(142, 70, 178, 70, "ln"), sonra(f, 235, yb, h2));
      const sol = [FC(f, "önce", "before", "vorher"), "m = " + f.$("m") + " g", "V_1 = " + f.$("V1") + " cm³"];
      const sag = [FC(f, "sonra", "after", "nachher"), "d_2 = " + f.$("d2") + " g/cm³", "V_2 = ?"];
      [[85, sol], [235, sag]].forEach(([x, et]) => et.forEach((t, i) => s.add(f.text(x, yb + 18 + 18 * i, t, { cls: i ? "" : "mut", halo: true }))));
      return s;
    };
    // beher içinde hacimle orantılı dolgu (cx: orta, yb: taban, hh: dolgu yüksekliği)
    const beher = (cls) => (f, cx, yb, hh) => f.kapSivi(cx - 34, yb - 96, 68, 96, hh, { kind: "beher", cls });
    QB.add({
      id: "yazili-madde-sabit-kutle-hacim-degisimi-ozkutle", subject: "fizik", topic: "madde", grade: 9, level: 2,
      aile: "madde-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "g/cm³", answer: "d1", decimals: 2,
          text: L3("Maddenin ilk özkütlesi kaç g/cm³'tür?", "What is the initial density of the substance, in g/cm³?", "Wie groß ist die anfängliche Dichte des Stoffes in g/cm³?"),
          solution: L3("d₁ = m / V₁ = {m} / {V1} = {d1} g/cm³.", "d₁ = m / V₁ = {m} / {V1} = {d1} g/cm³.", "d₁ = m / V₁ = {m} / {V1} = {d1} g/cm³.") },
        { kind: "number", points: 3, unit: "cm³", answer: "V2", decimals: 1,
          text: L3("Değişimden sonra maddenin hacmi kaç cm³ olur?", "What is the volume of the substance after the change, in cm³?", "Wie groß ist das Volumen des Stoffes nach der Änderung in cm³?"),
          partial: [{ points: 1, text: L3("Kütlenin değişmediğini belirtir.", "States that the mass does not change.", "Stellt fest, dass sich die Masse nicht ändert.") }],
          solution: L3("Kütle değişmez: m = {m} g. V₂ = m / d₂ = {m} / {d2} = {=V2:1} cm³.", "The mass does not change: m = {m} g. V₂ = m / d₂ = {m} / {d2} = {=V2:1} cm³.", "Die Masse bleibt gleich: m = {m} g. V₂ = m / d₂ = {m} / {d2} = {=V2:1} cm³.") },
        { kind: "number", points: 2, unit: "cm³", answer: "dV", decimals: 1,
          text: L3("Maddenin hacmi kaç cm³ değişmiştir?", "By how many cm³ has the volume of the substance changed?", "Um wie viele cm³ hat sich das Volumen des Stoffes geändert?"),
          solution: L3("{if:V2 > V1|Hacim artar|Hacim azalır}: ΔV = {=max(V1, V2):1} − {=min(V1, V2):1} = {=dV:1} cm³. Özkütle {if:V2 > V1|azalmış|artmış}tır, çünkü aynı kütle {if:V2 > V1|daha büyük|daha küçük} hacme yayılmıştır.",
            "The volume {if:V2 > V1|increases|decreases}: ΔV = {=max(V1, V2):1} − {=min(V1, V2):1} = {=dV:1} cm³. The density has {if:V2 > V1|decreased|increased} because the same mass occupies a {if:V2 > V1|larger|smaller} volume.",
            "Das Volumen {if:V2 > V1|nimmt zu|nimmt ab}: ΔV = {=max(V1, V2):1} − {=min(V1, V2):1} = {=dV:1} cm³. Die Dichte ist {if:V2 > V1|gesunken|gestiegen}, weil dieselbe Masse ein {if:V2 > V1|größeres|kleineres} Volumen einnimmt.") },
      ],
      scenarios: [
        { // k1 dondurucuda meyve suyu donuyor (sıvı → katı, hacim artar)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(624, 530, 864, 1040), V1: pk(600, 500, 800, 1000), d2: 0.92, ...ortak },
          figure: osFig(beher("liq2"), (f, cx, yb, hh) => f.kapSivi(cx - 34, yb - 96, 68, 96, 0, { kind: "beher" }) + f.cisimSekli(cx, yb - hh / 2, 66, hh, "buz", { cls: "liq2" }), 70, 78),
          text: X((w) => w("Plastik bir kaptaki {m} g kütleli, {V1} cm³ hacimli meyve suyu dondurucuya konuyor ve tamamı donuyor. Donmuş meyve suyunun özkütlesi d₂ = {d2} g/cm³ olarak ölçülüyor; donma sırasında kütle değişmiyor. Aşağıdaki soruları cevaplayınız.",
            "{m} g of fruit juice with a volume of {V1} cm³ in a plastic container is put into a freezer and freezes completely. The density of the frozen juice is measured as d₂ = {d2} g/cm³; the mass does not change during freezing. Answer the questions.",
            "{m} g Fruchtsaft mit einem Volumen von {V1} cm³ werden in einem Kunststoffbehälter in den Gefrierschrank gestellt und gefrieren vollständig. Die Dichte des gefrorenen Safts wird zu d₂ = {d2} g/cm³ gemessen; die Masse ändert sich beim Gefrieren nicht. Beantworte die Fragen.")),
        },
        { // k2 ekmek hamuru mayalanıyor (içinde gaz kabarcıkları oluşur, hacim artar)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(840, 600, 960, 720), V1: pk(700, 500, 800, 600), d2: pk(0.5, 0.6, 0.48, 0.45), ...ortak },
          figure: osFig((f, cx, yb, hh) => f.isiKap(cx - 40, yb - 96, 80, 96, "tencere", { sivi: hh / 96, cls: "liq3" }), (f, cx, yb, hh) => f.isiKap(cx - 40, yb - 96, 80, 96, "tencere", { sivi: hh / 96, cls: "liq3" }), 34, 80),
          text: X((w) => w("Bir fırıncı, kütlesi {m} g ve hacmi {V1} cm³ olan ekmek hamurunu bir kapta mayalanmaya bırakıyor. Mayalanma sırasında hamurun içinde gaz kabarcıkları oluşuyor; sonunda hamurun özkütlesi d₂ = {d2} g/cm³ ölçülüyor. Mayalanma sırasında hamurun kütlesindeki değişim ihmal edilmektedir. Aşağıdaki soruları cevaplayınız.",
            "A baker leaves bread dough of mass {m} g and volume {V1} cm³ to rise in a bowl. While rising, gas bubbles form inside the dough; at the end the density of the dough is measured as d₂ = {d2} g/cm³. Any change in the mass of the dough while rising is neglected. Answer the questions.",
            "Ein Bäcker lässt Brotteig mit der Masse {m} g und dem Volumen {V1} cm³ in einer Schüssel gehen. Dabei bilden sich Gasbläschen im Teig; am Ende wird die Dichte des Teigs zu d₂ = {d2} g/cm³ gemessen. Eine Änderung der Teigmasse beim Gehen wird vernachlässigt. Beantworte die Fragen.")),
        },
        { // k3 polistiren boncuklar buharla şişirilip köpük (strafor) blok oluyor (hacim çok artar)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(210, 105, 315, 168), V1: pk(200, 100, 300, 160), d2: pk(0.02, 0.025, 0.035, 0.021), ...ortak },
          figure: osFig((f, cx, yb, hh) => [-12, 0, 12, -6, 6, 0].map((dx, i) => f.cisimSekli(cx + dx, yb - 4 - (i > 2 ? 8 : 0) - (i > 4 ? 8 : 0), 8, 8, "kure")).join(""),
            (f, cx, yb, hh) => f.cisimSekli(cx, yb - hh / 2, hh * 1.1, hh, "blok"), 0, 86),
          text: X((w) => w("Bir fabrikada toplam kütlesi {m} g, toplam hacmi {V1} cm³ olan polistiren boncuklar buharla ısıtılarak şişiriliyor ve bir kalıpta köpük (strafor) blok hâline getiriliyor. Bloğun özkütlesi d₂ = {d2} g/cm³ olarak ölçülüyor; işlem sırasında polistirenin kütlesi değişmiyor. Aşağıdaki soruları cevaplayınız.",
            "In a factory, polystyrene beads with a total mass of {m} g and a total volume of {V1} cm³ are expanded with steam and moulded into a foam block. The density of the block is measured as d₂ = {d2} g/cm³; the mass of the polystyrene does not change during the process. Answer the questions.",
            "In einer Fabrik werden Polystyrolkügelchen mit einer Gesamtmasse von {m} g und einem Gesamtvolumen von {V1} cm³ mit Dampf aufgeschäumt und in einer Form zu einem Schaumstoffblock gepresst. Die Dichte des Blocks wird zu d₂ = {d2} g/cm³ gemessen; die Masse des Polystyrols ändert sich dabei nicht. Beantworte die Fragen.")),
        },
        { // k4 katı parafin bir tencerede eritiliyor (katı → sıvı, hacim artar)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(450, 360, 720, 270), V1: pk(500, 400, 800, 300), d2: pk(0.75, 0.78, 0.8, 0.76), ...ortak },
          figure: osFig((f, cx, yb, hh) => f.isiKap(cx - 38, yb - 96, 76, 96, "tencere", { sivi: 0 }) + f.cisimSekli(cx, yb - hh / 2, 44, hh, "silindir"),
            (f, cx, yb, hh) => f.isiKap(cx - 38, yb - 96, 76, 96, "tencere", { sivi: hh / 96, cls: "liq2" }), 70, 48),
          text: X((w) => w("Mum yapımında kütlesi {m} g ve hacmi {V1} cm³ olan katı bir parafin kalıbı tencerede eritiliyor. Erimiş (sıvı) parafinin özkütlesi d₂ = {d2} g/cm³'tür; erime sırasında kütle değişmiyor. Aşağıdaki soruları cevaplayınız.",
            "In candle making, a solid paraffin block of mass {m} g and volume {V1} cm³ is melted in a pot. The density of the molten (liquid) paraffin is d₂ = {d2} g/cm³; the mass does not change while melting. Answer the questions.",
            "Bei der Kerzenherstellung wird ein fester Paraffinblock mit der Masse {m} g und dem Volumen {V1} cm³ in einem Topf geschmolzen. Die Dichte des geschmolzenen (flüssigen) Paraffins beträgt d₂ = {d2} g/cm³; die Masse ändert sich beim Schmelzen nicht. Beantworte die Fragen.")),
        },
        { // k5 sünger bir presle sıkıştırılıyor (gözeneklerdeki hava çıkar, hacim azalır)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(24, 18, 30, 20), V1: pk(800, 600, 750, 500), d2: pk(0.12, 0.12, 0.16, 0.16), ...ortak },
          figure: osFig((f, cx, yb, hh) => f.cisimSekli(cx, yb - hh / 2, 72, hh, "blok", { cls: "liq2" }),
            (f, cx, yb, hh) => f.cisimSekli(cx, yb - hh / 2, 72, hh, "blok", { cls: "liq2" }) + f.arrow(cx, yb - hh - 34, cx, yb - hh - 4, "ln") + f.arrow(cx - 26, yb - hh - 34, cx - 26, yb - hh - 4, "ln") + f.arrow(cx + 26, yb - hh - 34, cx + 26, yb - hh - 4, "ln"), 84, 24),
          text: X((w) => w("Kütlesi {m} g ve hacmi {V1} cm³ olan kuru bir sünger blok, bir presle sıkıştırılıyor; gözeneklerindeki hava dışarı çıkıyor. Sıkıştırılmış süngerin özkütlesi d₂ = {d2} g/cm³ olarak ölçülüyor. Havanın kütlesi ihmal edilmektedir. Aşağıdaki soruları cevaplayınız.",
            "A dry sponge block of mass {m} g and volume {V1} cm³ is squeezed in a press; the air in its pores is pushed out. The density of the compressed sponge is measured as d₂ = {d2} g/cm³. The mass of the air is neglected. Answer the questions.",
            "Ein trockener Schwammblock mit der Masse {m} g und dem Volumen {V1} cm³ wird in einer Presse zusammengedrückt; die Luft in seinen Poren entweicht. Die Dichte des zusammengedrückten Schwamms wird zu d₂ = {d2} g/cm³ gemessen. Die Masse der Luft wird vernachlässigt. Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
