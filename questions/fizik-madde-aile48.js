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

  // ---------- Aile "madde-a48" (9 | madde, açık uçlu, zor): 1. adım cismin (karışımın) hacmini ölç, 2. adım kütle ve hacim denklemlerinden bileşen kütlesi ve hacmi ----------
  // A: özkütlesi büyük bileşen, B: küçük. VA, VB yalnız sayı üretmek için (metinde yok); metin M ve hacim ölçümünü verir.
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const ortak = { M: "dA * VA + dB * VB", V: "VA + VB", mA: "dA * VA" };
    // solda düzenek, sağda kısa veri listesi
    const kFig = (ciz, liste) => (v, f) => {
      const s = f.svg(320, 180);
      s.add(ciz(f, v));
      liste(f).forEach((t, i) => s.add(f.text(214, 34 + 22 * i, t, { a: "start", halo: true })));
      return s;
    };
    const dl = (f) => ["d_A = " + f.$("dA") + " g/cm³", "d_B = " + f.$("dB") + " g/cm³"];
    QB.add({
      id: "yazili-madde-karisim-bilesen-kutlesi-iki-adim", subject: "fizik", topic: "madde", grade: 9, level: 3,
      aile: "madde-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "cm³", answer: "V", decimals: 1,
          text: L3("Cismin (karışımın) toplam hacmi kaç cm³'tür?", "What is the total volume of the object (mixture), in cm³?", "Wie groß ist das Gesamtvolumen des Körpers (Gemisches) in cm³?"),
          solution: L3("1. adım (hacim): {if:kurgu == 1|taşan suyun hacmi cismin hacmine eşittir: V = m<sub>su</sub> / d<sub>su</sub> = {msu} / 1 = {V} cm³.|}{if:kurgu == 2|V = V<sub>son</sub> − V<sub>ilk</sub> = {Vs} − {V0} = {V} cm³.|}{if:kurgu == 3|V = a · b · c = {a} · {b} · {c} = {V} cm³.|}{if:kurgu == 4|V = M / d<sub>k</sub> = {M} / {dk} = {V} cm³.|}{if:kurgu == 5|V = S · L = {S} · {L} = {V} cm³.|}",
            "Step 1 (volume): {if:kurgu == 1|the volume of the overflowing water equals the volume of the object: V = m<sub>w</sub> / d<sub>w</sub> = {msu} / 1 = {V} cm³.|}{if:kurgu == 2|V = V<sub>final</sub> − V<sub>initial</sub> = {Vs} − {V0} = {V} cm³.|}{if:kurgu == 3|V = a · b · c = {a} · {b} · {c} = {V} cm³.|}{if:kurgu == 4|V = M / d<sub>m</sub> = {M} / {dk} = {V} cm³.|}{if:kurgu == 5|V = S · L = {S} · {L} = {V} cm³.|}",
            "1. Schritt (Volumen): {if:kurgu == 1|das Volumen des übergelaufenen Wassers ist gleich dem Volumen des Körpers: V = m<sub>W</sub> / d<sub>W</sub> = {msu} / 1 = {V} cm³.|}{if:kurgu == 2|V = V<sub>end</sub> − V<sub>anf</sub> = {Vs} − {V0} = {V} cm³.|}{if:kurgu == 3|V = a · b · c = {a} · {b} · {c} = {V} cm³.|}{if:kurgu == 4|V = M / d<sub>G</sub> = {M} / {dk} = {V} cm³.|}{if:kurgu == 5|V = S · L = {S} · {L} = {V} cm³.|}") },
        { kind: "number", points: 4, unit: "g", answer: "mA", decimals: 1,
          text: L3("Cisimdeki A maddesinin kütlesi kaç g'dır?", "What is the mass of substance A in the object, in g?", "Wie groß ist die Masse des Stoffes A im Körper in g?"),
          partial: [{ points: 2, text: L3("Kütleler toplamı ve hacimler toplamı için iki denklem kurar.", "Sets up two equations: sum of masses and sum of volumes.", "Stellt zwei Gleichungen auf: Summe der Massen und Summe der Volumina.") }],
          solution: L3("2. adım: m<sub>A</sub> + m<sub>B</sub> = {M} ve m<sub>A</sub> / {dA} + m<sub>B</sub> / {dB} = {V}. İkinci denklemde m<sub>B</sub> = {M} − m<sub>A</sub> yazılırsa m<sub>A</sub> = {dA} · ({M} − {dB} · {V}) / ({dA} − {dB}) = {=mA:1} g.",
            "Step 2: m<sub>A</sub> + m<sub>B</sub> = {M} and m<sub>A</sub> / {dA} + m<sub>B</sub> / {dB} = {V}. Substituting m<sub>B</sub> = {M} − m<sub>A</sub> gives m<sub>A</sub> = {dA} · ({M} − {dB} · {V}) / ({dA} − {dB}) = {=mA:1} g.",
            "2. Schritt: m<sub>A</sub> + m<sub>B</sub> = {M} und m<sub>A</sub> / {dA} + m<sub>B</sub> / {dB} = {V}. Setzt man m<sub>B</sub> = {M} − m<sub>A</sub> ein, folgt m<sub>A</sub> = {dA} · ({M} − {dB} · {V}) / ({dA} − {dB}) = {=mA:1} g.") },
        { kind: "number", points: 2, unit: "cm³", answer: "VB", decimals: 1,
          text: L3("Cisimdeki B maddesinin hacmi kaç cm³'tür?", "What is the volume of substance B in the object, in cm³?", "Wie groß ist das Volumen des Stoffes B im Körper in cm³?"),
          solution: L3("V<sub>A</sub> = m<sub>A</sub> / d<sub>A</sub> = {=mA:1} / {dA} = {=VA:1} cm³ ⇒ V<sub>B</sub> = {V} − {=VA:1} = {=VB:1} cm³.", "V<sub>A</sub> = m<sub>A</sub> / d<sub>A</sub> = {=mA:1} / {dA} = {=VA:1} cm³ ⇒ V<sub>B</sub> = {V} − {=VA:1} = {=VB:1} cm³.", "V<sub>A</sub> = m<sub>A</sub> / d<sub>A</sub> = {=mA:1} / {dA} = {=VA:1} cm³ ⇒ V<sub>B</sub> = {V} − {=VA:1} = {=VB:1} cm³.") },
      ],
      scenarios: [
        { // k1 kuyumcu: altın–gümüş bilezik, hacim taşırma kabından taşan suyun kütlesiyle
          vars: { p: { values: [1, 2, 3, 4] }, dA: 19.3, dB: 10.5, VA: pk(5, 8, 6, 10), VB: pk(10, 4, 6, 5), ...ortak, msu: "V" },
          figure: kFig((f) => f.tasmaKabi(40, 30, 90, 100) + f.cisimSekli(85, 116, 34, 14, "kure", { cls: "obj" }) + f.kapSivi(140, 96, 44, 50, 14, { kind: "beher" }) + f.text(85, 160, FC(f, "bilezik", "bracelet", "Armreif"), { cls: "mut", halo: true }),
            (f) => ["M = " + f.$("M") + " g", FC(f, "m_{su}", "m_{w}", "m_{W}") + " = " + f.$("msu") + " g", ...dl(f)]),
          text: X((w) => w("Bir kuyumcu, altın (A) ve gümüşten (B) yapılmış {M} g kütleli bir bileziği ağzına kadar suyla dolu bir taşırma kabına bırakıyor; kaptan {msu} g su taşıyor (d<sub>su</sub> = 1 g/cm³, d<sub>altın</sub> = d<sub>A</sub> = 19,3 g/cm³, d<sub>gümüş</sub> = d<sub>B</sub> = 10,5 g/cm³). Bileziğin içinde boşluk yoktur ve hacmi iki metalin hacimleri toplamıdır. Aşağıdaki soruları cevaplayınız.",
            "A jeweller drops a bracelet of mass {M} g, made of gold (A) and silver (B), into an overflow can filled to the brim with water; {msu} g of water overflows (d<sub>water</sub> = 1 g/cm³, d<sub>gold</sub> = d<sub>A</sub> = 19.3 g/cm³, d<sub>silver</sub> = d<sub>B</sub> = 10.5 g/cm³). The bracelet has no cavities and its volume is the sum of the volumes of the two metals. Answer the questions.",
            "Ein Juwelier legt einen Armreif der Masse {M} g aus Gold (A) und Silber (B) in ein randvoll mit Wasser gefülltes Überlaufgefäß; dabei laufen {msu} g Wasser über (d<sub>Wasser</sub> = 1 g/cm³, d<sub>Gold</sub> = d<sub>A</sub> = 19,3 g/cm³, d<sub>Silber</sub> = d<sub>B</sub> = 10,5 g/cm³). Der Armreif hat keine Hohlräume, sein Volumen ist die Summe der Volumina der beiden Metalle. Beantworte die Fragen.")),
        },
        { // k2 bronz heykelcik (bakır + kalay), hacim dereceli silindirde su seviyesi farkıyla
          vars: { p: { values: [1, 2, 3, 4] }, dA: 8.9, dB: 7.3, VA: pk(10, 19, 14, 21), VB: pk(4, 3, 4, 5), V0: pk(40, 50, 60, 45), ...ortak, Vs: "V0 + V" },
          figure: kFig((f, v) => { const k = 1.3; return f.kapSivi(40, 30, 50, 120, v.V0 * k, { kind: "beher" }) + f.arrow(100, 90, 126, 90, "ln") + f.kapSivi(136, 30, 50, 120, v.Vs * k, { kind: "beher" }) + f.cisimSekli(161, 138, 22, 22, "kure", { cls: "obj" }) + f.text(65, 164, FC(f, "V_{ilk}", "V_{initial}", "V_{anf}"), { cls: "mut", halo: true }) + f.text(161, 164, FC(f, "V_{son}", "V_{final}", "V_{end}"), { cls: "mut", halo: true }); },
            (f) => ["M = " + f.$("M") + " g", FC(f, "V_{ilk}", "V_{initial}", "V_{anf}") + " = " + f.$("V0") + " cm³", FC(f, "V_{son}", "V_{final}", "V_{end}") + " = " + f.$("Vs") + " cm³", ...dl(f)]),
          text: X((w) => w("Bakır (A) ve kalaydan (B) dökülmüş {M} g kütleli küçük bir bronz heykelcik, içinde V<sub>ilk</sub> = {V0} cm³ su bulunan dereceli bir silindire bırakılıyor ve tamamen batıyor; su seviyesi V<sub>son</sub> = {Vs} cm³ çizgisine çıkıyor (d<sub>bakır</sub> = d<sub>A</sub> = 8,9 g/cm³, d<sub>kalay</sub> = d<sub>B</sub> = 7,3 g/cm³). Heykelcikte boşluk yoktur. Aşağıdaki soruları cevaplayınız.",
            "A small bronze figurine of mass {M} g, cast from copper (A) and tin (B), is lowered into a measuring cylinder containing V<sub>initial</sub> = {V0} cm³ of water and sinks completely; the water level rises to the V<sub>final</sub> = {Vs} cm³ mark (d<sub>copper</sub> = d<sub>A</sub> = 8.9 g/cm³, d<sub>tin</sub> = d<sub>B</sub> = 7.3 g/cm³). The figurine has no cavities. Answer the questions.",
            "Eine kleine Bronzefigur der Masse {M} g, gegossen aus Kupfer (A) und Zinn (B), wird in einen Messzylinder mit V<sub>anf</sub> = {V0} cm³ Wasser gelegt und taucht ganz ein; der Wasserstand steigt bis zur Marke V<sub>end</sub> = {Vs} cm³ (d<sub>Kupfer</sub> = d<sub>A</sub> = 8,9 g/cm³, d<sub>Zinn</sub> = d<sub>B</sub> = 7,3 g/cm³). Die Figur hat keine Hohlräume. Beantworte die Fragen.")),
        },
        { // k3 bakır ve alüminyum levhaların yapıştırılmasıyla dikdörtgen plaka, hacim boyutlardan
          vars: { p: { values: [1, 2, 3, 4] }, dA: 8.9, dB: 2.7, a: pk(10, 10, 12, 8), b: pk(5, 4, 5, 5), c: pk(0.4, 0.5, 0.5, 0.5), VA: pk(8, 5, 11, 12), VB: "a * b * c - VA", M: "dA * VA + dB * VB", V: "a * b * c", mA: "dA * VA" },
          figure: kFig((f, v) => { const k = 14, w = v.a * k, h = v.c * k * 3, x = 100 - w / 2, y = 70; return f.rect(x, y, w, h, "obj") + f.poly([[x, y], [x + 26, y - 22], [x + w + 26, y - 22], [x + w, y]], "obj") + f.poly([[x + w, y], [x + w + 26, y - 22], [x + w + 26, y - 22 + h], [x + w, y + h]], "obj") + f.dimH(x, x + w, y + h + 14, "a", true) + f.text(x + w + 22, y - 30, "b", { cls: "mut", halo: true }) + f.text(x - 10, y + h / 2, "c", { cls: "mut", halo: true }); },
            (f) => ["M = " + f.$("M") + " g", "a = " + f.$("a") + " cm", "b = " + f.$("b") + " cm", "c = " + f.$("c") + " cm", ...dl(f)]),
          text: X((w) => w("Bakır (A) ve alüminyum (B) levhaların üst üste yapıştırılmasıyla yapılmış dikdörtgen prizma biçimli bir plakanın boyutları a = {a} cm, b = {b} cm, c = {c} cm'dir ve kütlesi {M} g'dır; levhaların kalınlıkları bilinmiyor (d<sub>bakır</sub> = d<sub>A</sub> = 8,9 g/cm³, d<sub>alüminyum</sub> = d<sub>B</sub> = 2,7 g/cm³). Yapıştırıcının kütlesi ve hacmi ihmal edilmektedir. Aşağıdaki soruları cevaplayınız.",
            "A plate in the shape of a rectangular prism, made by gluing a copper (A) sheet and an aluminium (B) sheet together, has dimensions a = {a} cm, b = {b} cm, c = {c} cm and a mass of {M} g; the thicknesses of the sheets are unknown (d<sub>copper</sub> = d<sub>A</sub> = 8.9 g/cm³, d<sub>aluminium</sub> = d<sub>B</sub> = 2.7 g/cm³). The mass and volume of the glue are neglected. Answer the questions.",
            "Eine quaderförmige Platte aus einem aufeinandergeklebten Kupferblech (A) und Aluminiumblech (B) hat die Maße a = {a} cm, b = {b} cm, c = {c} cm und die Masse {M} g; die Dicken der Bleche sind unbekannt (d<sub>Kupfer</sub> = d<sub>A</sub> = 8,9 g/cm³, d<sub>Aluminium</sub> = d<sub>B</sub> = 2,7 g/cm³). Masse und Volumen des Klebers werden vernachlässigt. Beantworte die Fragen.")),
        },
        { // k4 su (A) + alkol (B) karışımı; hacim, karışımın ölçülen özkütlesinden
          vars: { p: { values: [1, 2, 3, 4] }, dA: 1, dB: 0.8, VA: pk(300, 400, 50, 320), VB: pk(700, 600, 450, 480), ...ortak, dk: "M / V" },
          figure: kFig((f) => f.kapSivi(60, 40, 80, 110, 80, { kind: "beher", cls: "liq" }) + f.text(100, 164, FC(f, "karışım", "mixture", "Gemisch"), { cls: "mut", halo: true }),
            (f) => ["M = " + f.$("M") + " g", FC(f, "d_k", "d_m", "d_G") + " = " + f.$("dk") + " g/cm³", ...dl(f)]),
          text: X((w) => w("Bir laboratuvarda su (A) ve alkolden (B) hazırlanan {M} g kütleli bir karışımın özkütlesi d<sub>k</sub> = {dk} g/cm³ olarak ölçülüyor (d<sub>su</sub> = d<sub>A</sub> = 1 g/cm³, d<sub>alkol</sub> = d<sub>B</sub> = 0,8 g/cm³). Karışımın hacminin, su ve alkolün hacimleri toplamına eşit olduğu varsayılmaktadır. Aşağıdaki soruları cevaplayınız.",
            "In a laboratory, a mixture of water (A) and alcohol (B) with a mass of {M} g has a measured density of d<sub>m</sub> = {dk} g/cm³ (d<sub>water</sub> = d<sub>A</sub> = 1 g/cm³, d<sub>alcohol</sub> = d<sub>B</sub> = 0.8 g/cm³). The volume of the mixture is assumed to equal the sum of the volumes of water and alcohol. Answer the questions.",
            "In einem Labor wird für ein Gemisch aus Wasser (A) und Alkohol (B) mit der Masse {M} g die Dichte d<sub>G</sub> = {dk} g/cm³ gemessen (d<sub>Wasser</sub> = d<sub>A</sub> = 1 g/cm³, d<sub>Alkohol</sub> = d<sub>B</sub> = 0,8 g/cm³). Es wird angenommen, dass das Volumen des Gemisches gleich der Summe der Volumina von Wasser und Alkohol ist. Beantworte die Fragen.")),
        },
        { // k5 kurşun (A) + kalay (B) lehim çubuğu; hacim kesit alanı ve boydan
          vars: { p: { values: [1, 2, 3, 4] }, dA: 11.3, dB: 7.3, S: pk(1, 0.5, 0.5, 1), L: pk(24, 50, 34, 28), VA: pk(8, 14, 6, 10), VB: "S * L - VA", M: "dA * VA + dB * VB", V: "S * L", mA: "dA * VA" },
          figure: kFig((f, v) => { const w = v.L * 4.4, x = 100 - w / 2, h = 10 + v.S * 8; return f.cisimSekli(100, 80, w, h, "silindir") + f.dimH(x, x + w, 80 + h / 2 + 16, "L", true) + f.text(100, 80 - h / 2 - 14, "S", { cls: "mut", halo: true }); },
            (f) => ["M = " + f.$("M") + " g", "S = " + f.$("S") + " cm²", "L = " + f.$("L") + " cm", ...dl(f)]),
          text: X((w) => w("Kurşun (A) ve kalaydan (B) yapılmış silindir biçimli bir lehim çubuğunun kesit alanı S = {S} cm², boyu L = {L} cm ve kütlesi {M} g'dır (d<sub>kurşun</sub> = d<sub>A</sub> = 11,3 g/cm³, d<sub>kalay</sub> = d<sub>B</sub> = 7,3 g/cm³). Çubukta boşluk yoktur ve hacmi iki metalin hacimleri toplamıdır. Aşağıdaki soruları cevaplayınız.",
            "A cylindrical solder bar made of lead (A) and tin (B) has a cross-sectional area S = {S} cm², a length L = {L} cm and a mass of {M} g (d<sub>lead</sub> = d<sub>A</sub> = 11.3 g/cm³, d<sub>tin</sub> = d<sub>B</sub> = 7.3 g/cm³). The bar has no cavities and its volume is the sum of the volumes of the two metals. Answer the questions.",
            "Ein zylindrischer Lötstab aus Blei (A) und Zinn (B) hat die Querschnittsfläche S = {S} cm², die Länge L = {L} cm und die Masse {M} g (d<sub>Blei</sub> = d<sub>A</sub> = 11,3 g/cm³, d<sub>Zinn</sub> = d<sub>B</sub> = 7,3 g/cm³). Der Stab hat keine Hohlräume, sein Volumen ist die Summe der Volumina der beiden Metalle. Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
