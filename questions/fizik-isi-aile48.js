// FİZİK · isi (9. sınıf) — aile 48: açık uçlu iki kalıp (hedef denge sıcaklığı için bilinmeyen kütle; hâl değişimi ve ısıl denge iki adım).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile48.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "isi-a48" (9 | isi, açık uçlu, orta): hedeflenen denge sıcaklığı için bilinmeyen kütle (ters soru) + kütle iki katına çıkınca yeni denge ----------
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    // iki madde + ok + karışım: o = {sol: {ciz(f, x, yb), et: [satır]}, sag: {...}, son: {ciz, et}}; yb = taban y
    const karFig = (o) => (v, f) => {
      const s = f.svg(340, 180), yb = 112;
      s.add(o.sol.ciz(f, 14, yb), f.text(112, yb - 28, "+", { cls: "b", size: 20 }), o.sag.ciz(f, 130, yb));
      s.add(f.arrow(226, yb - 28, 254, yb - 28, "ln"), o.son.ciz(f, 262, yb));
      [[50, o.sol.et], [166, o.sag.et], [298, o.son.et]].forEach(([x, et]) => et.forEach((t, i) => s.add(f.text(x, yb + 18 + 16 * i, t, { cls: "mut", halo: true }))));
      return s;
    };
    const kap = (kind, sv, cls, w = 72, h = 62) => (f, x, yb) => f.isiKap(x, yb - h, w, h, kind, { sivi: sv, cls });
    const mT = (f, m, T, mBil = true) => [(mBil ? "m = " + f.$(m) + " kg" : "m = ?"), "T = " + f.$(T) + " °C"];
    const dengeEt = (f) => [FC(f, "hedef", "target", "Ziel"), "T_d = " + f.$("Td") + " °C"];
    QB.add({
      id: "yazili-isi-hedef-denge-sicakligi-bilinmeyen-kutle", subject: "fizik", topic: "isi", grade: 9, level: 2,
      aile: "isi-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "kJ", answer: "Q", decimals: 1,
          text: L3("Kütlesi bilinen madde, denge sıcaklığına gelirken kaç kJ ısı alır ya da verir?", "How many kJ of heat does the substance of known mass gain or lose until it reaches the equilibrium temperature?", "Wie viel Wärme in kJ nimmt der Stoff mit bekannter Masse auf oder gibt er ab, bis er die Gleichgewichtstemperatur erreicht?"),
          solution: L3("Q = m · c · ΔT = {mb} · {cb} · {dTb} = {Q} kJ.", "Q = m · c · ΔT = {mb} · {cb} · {dTb} = {Q} kJ.", "Q = m · c · ΔT = {mb} · {cb} · {dTb} = {Q} kJ.") },
        { kind: "number", points: 3, unit: "kg", answer: "mx", decimals: 2,
          text: L3("Denge sıcaklığının hedeflenen değer olması için bilinmeyen kütle kaç kg olmalıdır? (Çevreyle ısı alışverişi ihmal edilir.)", "What must the unknown mass be, in kg, for the equilibrium temperature to be the target value? (Heat exchange with the surroundings is neglected.)", "Wie groß muss die unbekannte Masse in kg sein, damit die Gleichgewichtstemperatur den Zielwert erreicht? (Wärmeaustausch mit der Umgebung wird vernachlässigt.)"),
          partial: [{ points: 1, text: L3("Alınan ısı = verilen ısı eşitliğini kurar.", "Sets heat gained = heat lost.", "Setzt aufgenommene Wärme = abgegebene Wärme.") }],
          solution: L3("Alınan ısı = verilen ısı: m · {cx} · {dTx} = {Q} ⇒ m = {Q} / ({cx} · {dTx}) = {mx} kg.", "Heat gained = heat lost: m · {cx} · {dTx} = {Q} ⇒ m = {Q} / ({cx} · {dTx}) = {mx} kg.", "Aufgenommene = abgegebene Wärme: m · {cx} · {dTx} = {Q} ⇒ m = {Q} / ({cx} · {dTx}) = {mx} kg.") },
        { kind: "number", points: 3, unit: "°C", answer: "Tp", decimals: 1,
          text: L3("Bilinmeyen kütle, bulunan değerin iki katı alınsaydı denge sıcaklığı kaç °C olurdu?", "If the unknown mass were twice the value found, what would the equilibrium temperature be, in °C?", "Welche Gleichgewichtstemperatur in °C ergäbe sich, wenn die unbekannte Masse doppelt so groß wie der gefundene Wert wäre?"),
          solution: L3("Denge: Σ m·c·T / Σ m·c. Sıcak: {mh} · {ch} · {Th}, soğuk: {mc} · {cc} · {Tc} (iki kat alınan kütleyle) ⇒ T = ({mh} · {ch} · {Th} + {mc} · {cc} · {Tc}) / ({mh} · {ch} + {mc} · {cc}) = {Tp} °C. {if:kurgu == 4|Daha çok sıcak taş, sıcaklığı hedeften yukarı taşır.|Daha çok soğuk madde, sıcaklığı hedeften aşağı çeker.}",
            "Equilibrium: Σ m·c·T / Σ m·c. Hot: {mh} · {ch} · {Th}, cold: {mc} · {cc} · {Tc} (with the doubled mass) ⇒ T = ({mh} · {ch} · {Th} + {mc} · {cc} · {Tc}) / ({mh} · {ch} + {mc} · {cc}) = {Tp} °C. {if:kurgu == 4|More hot stones raise the temperature above the target.|More of the cold substance pulls the temperature below the target.}",
            "Gleichgewicht: Σ m·c·T / Σ m·c. Heiß: {mh} · {ch} · {Th}, kalt: {mc} · {cc} · {Tc} (mit verdoppelter Masse) ⇒ T = ({mh} · {ch} · {Th} + {mc} · {cc} · {Tc}) / ({mh} · {ch} + {mc} · {cc}) = {Tp} °C. {if:kurgu == 4|Mehr heiße Steine heben die Temperatur über den Zielwert.|Mehr kalter Stoff senkt die Temperatur unter den Zielwert.}") },
      ],
      scenarios: [
        { // k1 küvet: sıcak su + bilinmeyen kütlede soğuk su (aynı madde)
          vars: { p: { values: [1, 2, 3, 4, 5] }, m1: pk(40, 50, 60, 80, 40), T1: pk(65, 70, 65, 70, 60), T2: pk(15, 10, 20, 20, 15), Td: pk(35, 40, 38, 40, 40),
            mb: "m1", cb: 4.2, dTb: "T1 - Td", Q: "mb * cb * dTb", cx: 4.2, dTx: "Td - T2", mx: "Q / (cx * dTx)",
            mh: "m1", ch: 4.2, Th: "T1", mc: "2 * mx", cc: 4.2, Tc: "T2", Tp: "(mh * ch * Th + mc * cc * Tc) / (mh * ch + mc * cc)" },
          figure: (v, f) => karFig({ sol: { ciz: kap("beher", 0.55, "liq"), et: mT(f, "m1", "T1") }, sag: { ciz: kap("beher", 0.55, "liq"), et: mT(f, "x", "T2", false) }, son: { ciz: kap("beher", 0.85, "liq"), et: dengeEt(f) } })(v, f),
          text: X((w) => w("Bir küvete {T1} °C sıcaklıkta {m1} kg sıcak su dolduruluyor. Banyo suyunun sıcaklığının {Td} °C olması için üzerine {T2} °C sıcaklıkta soğuk su eklenecek (c<sub>su</sub> = 4,2 kJ/(kg·°C)). Aşağıdaki soruları cevaplayınız.",
            "A bathtub is filled with {m1} kg of hot water at {T1} °C. Cold water at {T2} °C will be added so that the bath water is at {Td} °C (c<sub>water</sub> = 4.2 kJ/(kg·°C)). Answer the questions.",
            "Eine Badewanne wird mit {m1} kg heißem Wasser von {T1} °C gefüllt. Damit das Badewasser {Td} °C hat, wird kaltes Wasser von {T2} °C hinzugefügt (c<sub>Wasser</sub> = 4,2 kJ/(kg·°C)). Beantworte die Fragen.")),
        },
        { // k2 demirci: kızgın demir parça + bilinmeyen kütlede su (su verme)
          vars: { p: { values: [1, 2, 3, 4] }, m1: pk(2, 3, 4, 5), T1: 600, T2: pk(15, 20, 15, 20), Td: 40,
            mb: "m1", cb: 0.45, dTb: "T1 - Td", Q: "mb * cb * dTb", cx: 4.2, dTx: "Td - T2", mx: "Q / (cx * dTx)",
            mh: "m1", ch: 0.45, Th: "T1", mc: "2 * mx", cc: 4.2, Tc: "T2", Tp: "(mh * ch * Th + mc * cc * Tc) / (mh * ch + mc * cc)" },
          figure: (v, f) => karFig({ sol: { ciz: (F, x, yb) => F.isiKap(x + 6, yb - 50, 60, 50, "blok", {}), et: mT(f, "m1", "T1") }, sag: { ciz: (F, x, yb) => F.kapSivi(x, yb - 62, 72, 62, 40, { kind: "kova" }), et: mT(f, "x", "T2", false) },
            son: { ciz: (F, x, yb) => F.kapSivi(x, yb - 62, 72, 62, 46, { kind: "kova" }) + F.isiKap(x + 18, yb - 40, 36, 34, "blok", {}), et: dengeEt(f) } })(v, f),
          text: X((w) => w("Bir demirci, {T1} °C'deki {m1} kg'lık demir parçayı {T2} °C sıcaklıktaki suyla dolu bir kovaya daldırıyor; demir ile suyun {Td} °C'de dengeye gelmesini istiyor. Suyun buharlaşması ihmal edilmektedir (c<sub>demir</sub> = 0,45 kJ/(kg·°C), c<sub>su</sub> = 4,2 kJ/(kg·°C)). Aşağıdaki soruları cevaplayınız.",
            "A blacksmith plunges a {m1} kg piece of iron at {T1} °C into a bucket of water at {T2} °C and wants the iron and water to reach equilibrium at {Td} °C. Evaporation is neglected (c<sub>iron</sub> = 0.45 kJ/(kg·°C), c<sub>water</sub> = 4.2 kJ/(kg·°C)). Answer the questions.",
            "Ein Schmied taucht ein {m1} kg schweres Eisenstück von {T1} °C in einen Eimer mit Wasser von {T2} °C; Eisen und Wasser sollen sich bei {Td} °C ins Gleichgewicht setzen. Verdunstung wird vernachlässigt (c<sub>Eisen</sub> = 0,45 kJ/(kg·°C), c<sub>Wasser</sub> = 4,2 kJ/(kg·°C)). Beantworte die Fragen.")),
        },
        { // k3 kahve + soğuk süt (farklı öz ısılar)
          vars: { p: { values: [1, 2, 3, 4] }, m1: pk(0.2, 0.2, 0.25, 0.2), T1: pk(85, 93, 93, 85), T2: 5, Td: pk(61, 61, 61, 65),
            mb: "m1", cb: 4.2, dTb: "T1 - Td", Q: "mb * cb * dTb", cx: 4, dTx: "Td - T2", mx: "Q / (cx * dTx)",
            mh: "m1", ch: 4.2, Th: "T1", mc: "2 * mx", cc: 4, Tc: "T2", Tp: "(mh * ch * Th + mc * cc * Tc) / (mh * ch + mc * cc)" },
          figure: (v, f) => karFig({ sol: { ciz: (F, x, yb) => F.isiKap(x + 10, yb - 46, 52, 46, "fincan", { sivi: 0.7, cls: "liq3" }), et: mT(f, "m1", "T1") }, sag: { ciz: (F, x, yb) => F.isiKap(x + 18, yb - 56, 36, 56, "beher", { sivi: 0.6, cls: "liq2" }), et: mT(f, "x", "T2", false) },
            son: { ciz: (F, x, yb) => F.isiKap(x + 10, yb - 46, 52, 46, "fincan", { sivi: 0.85, cls: "liq2" }), et: dengeEt(f) } })(v, f),
          text: X((w) => w("Bir fincandaki {T1} °C sıcaklıkta {m1} kg kahveye, buzdolabından çıkan {T2} °C'deki süt eklenecek; karışımın {Td} °C olması isteniyor. Fincanın ısı alışverişi ihmal edilmektedir (c<sub>kahve</sub> = 4,2 kJ/(kg·°C), c<sub>süt</sub> = 4,0 kJ/(kg·°C)). Aşağıdaki soruları cevaplayınız.",
            "Milk at {T2} °C straight from the fridge will be added to {m1} kg of coffee at {T1} °C in a cup; the mixture should be at {Td} °C. Heat exchange with the cup is neglected (c<sub>coffee</sub> = 4.2 kJ/(kg·°C), c<sub>milk</sub> = 4.0 kJ/(kg·°C)). Answer the questions.",
            "Zu {m1} kg Kaffee von {T1} °C in einer Tasse wird Milch von {T2} °C aus dem Kühlschrank gegeben; die Mischung soll {Td} °C haben. Der Wärmeaustausch mit der Tasse wird vernachlässigt (c<sub>Kaffee</sub> = 4,2 kJ/(kg·°C), c<sub>Milch</sub> = 4,0 kJ/(kg·°C)). Beantworte die Fragen.")),
        },
        { // k4 kamp: bilinmeyen kütlede kızgın taş + bilinen kütlede su (bilinmeyen sıcak taraf)
          vars: { p: { values: [1, 2, 3, 4, 5] }, T1: pk(300, 400, 400, 300, 400), m2: pk(4, 5, 8, 8, 4), T2: pk(20, 10, 10, 20, 15), Td: pk(60, 50, 40, 50, 50),
            mb: "m2", cb: 4.2, dTb: "Td - T2", Q: "mb * cb * dTb", cx: 0.8, dTx: "T1 - Td", mx: "Q / (cx * dTx)",
            mh: "2 * mx", ch: 0.8, Th: "T1", mc: "m2", cc: 4.2, Tc: "T2", Tp: "(mh * ch * Th + mc * cc * Tc) / (mh * ch + mc * cc)" },
          figure: (v, f) => karFig({ sol: { ciz: (F, x, yb) => F.cisimSekli(x + 26, yb - 12, 30, 22, "tas") + F.cisimSekli(x + 52, yb - 10, 26, 18, "tas") + F.cisimSekli(x + 38, yb - 30, 24, 18, "tas"), et: mT(f, "x", "T1", false) },
            sag: { ciz: (F, x, yb) => F.isiKap(x, yb - 56, 72, 56, "tencere", { sivi: 0.6 }), et: mT(f, "m2", "T2") },
            son: { ciz: (F, x, yb) => F.isiKap(x + 4, yb - 56, 58, 56, "tencere", { sivi: 0.6 }) + F.cisimSekli(x + 21, yb - 10, 20, 14, "tas") + F.cisimSekli(x + 43, yb - 10, 20, 14, "tas"), et: dengeEt(f) } })(v, f),
          text: X((w) => w("Kampta bir tencerede {T2} °C sıcaklıkta {m2} kg su var. Suyu ısıtmak için ateşte {T1} °C'ye kadar ısıtılmış taşlar tencereye konacak; taşlarla suyun {Td} °C'de dengeye gelmesi isteniyor. Tencerenin ısı alışverişi ve buharlaşma ihmal edilmektedir (c<sub>taş</sub> = 0,8 kJ/(kg·°C), c<sub>su</sub> = 4,2 kJ/(kg·°C)). Aşağıdaki soruları cevaplayınız.",
            "At a campsite a pot holds {m2} kg of water at {T2} °C. To warm it, stones heated in the fire to {T1} °C will be put into the pot; the stones and water should reach equilibrium at {Td} °C. Heat exchange with the pot and evaporation are neglected (c<sub>stone</sub> = 0.8 kJ/(kg·°C), c<sub>water</sub> = 4.2 kJ/(kg·°C)). Answer the questions.",
            "Beim Zelten steht ein Topf mit {m2} kg Wasser von {T2} °C. Um es zu erwärmen, werden im Feuer auf {T1} °C erhitzte Steine hineingelegt; Steine und Wasser sollen sich bei {Td} °C ins Gleichgewicht setzen. Wärmeaustausch mit dem Topf und Verdunstung werden vernachlässigt (c<sub>Stein</sub> = 0,8 kJ/(kg·°C), c<sub>Wasser</sub> = 4,2 kJ/(kg·°C)). Beantworte die Fragen.")),
        },
        { // k5 atölye: kızgın çelik parça + bilinmeyen kütlede yağ banyosu (sıvı su değil)
          vars: { p: { values: [1, 2, 3, 4, 5] }, m1: pk(1, 1.5, 1, 1.5, 1), T1: pk(600, 600, 700, 700, 800), T2: pk(20, 25, 25, 20, 25), Td: pk(40, 50, 50, 60, 50),
            mb: "m1", cb: 0.5, dTb: "T1 - Td", Q: "mb * cb * dTb", cx: 2, dTx: "Td - T2", mx: "Q / (cx * dTx)",
            mh: "m1", ch: 0.5, Th: "T1", mc: "2 * mx", cc: 2, Tc: "T2", Tp: "(mh * ch * Th + mc * cc * Tc) / (mh * ch + mc * cc)" },
          figure: (v, f) => karFig({ sol: { ciz: (F, x, yb) => F.cisimSekli(x + 36, yb - 12, 58, 20, "silindir"), et: mT(f, "m1", "T1") }, sag: { ciz: (F, x, yb) => F.kapSivi(x, yb - 56, 72, 56, 34, { kind: "akvaryum", cls: "liq2" }), et: mT(f, "x", "T2", false) },
            son: { ciz: (F, x, yb) => F.kapSivi(x + 6, yb - 56, 62, 56, 40, { kind: "akvaryum", cls: "liq2" }) + F.cisimSekli(x + 37, yb - 10, 40, 14, "silindir"), et: dengeEt(f) } })(v, f),
          text: X((w) => w("Bir atölyede {T1} °C'ye ısıtılmış {m1} kg'lık çelik bir mil, sertleştirmek için {T2} °C sıcaklıktaki yağ banyosuna daldırılacak; çelik ile yağın {Td} °C'de dengeye gelmesi isteniyor. Kabın ısı alışverişi ihmal edilmektedir (c<sub>çelik</sub> = 0,5 kJ/(kg·°C), c<sub>yağ</sub> = 2,0 kJ/(kg·°C)). Aşağıdaki soruları cevaplayınız.",
            "In a workshop a {m1} kg steel shaft heated to {T1} °C will be plunged into an oil bath at {T2} °C to harden it; the steel and oil should reach equilibrium at {Td} °C. Heat exchange with the tank is neglected (c<sub>steel</sub> = 0.5 kJ/(kg·°C), c<sub>oil</sub> = 2.0 kJ/(kg·°C)). Answer the questions.",
            "In einer Werkstatt soll eine auf {T1} °C erhitzte Stahlwelle von {m1} kg zum Härten in ein Ölbad von {T2} °C getaucht werden; Stahl und Öl sollen sich bei {Td} °C ins Gleichgewicht setzen. Der Wärmeaustausch mit dem Behälter wird vernachlässigt (c<sub>Stahl</sub> = 0,5 kJ/(kg·°C), c<sub>Öl</sub> = 2,0 kJ/(kg·°C)). Beantworte die Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "isi-a48" (9 | isi, açık uçlu, zor): hâl değişimi + ısıl denge iki adım (önce hâl değişim ısısı, sonra denge sıcaklığı ve aktarılan ısı) ----------
  // s = +1: hâl değiştiren madde ısı verir (yoğuşma, donma); s = −1: ısı alır (erime). Tp: hâl değiştiren maddenin ilk sıcaklığı, Te: hâl değişim sıcaklığı.
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const ortak = { dT1: "abs(Tp - Te)", Q1: "mp * c1 * dT1", Qh: "mp * L", N: "mo * co * To + mp * c2 * Te + mp * c1 * (Tp - Te) + s * mp * L", D: "mo * co + mp * c2", Td: "N / D", Qa: "mo * co * abs(To - Td)" };
    // iki madde + ok + karışım; her parçanın altında ad, kütle, sıcaklık
    const hdFig = (o) => (v, f) => {
      const s = f.svg(340, 180), yb = 108;
      s.add(o.sol.ciz(f, 14, yb), f.text(112, yb - 28, "+", { cls: "b", size: 20 }), o.sag.ciz(f, 130, yb));
      s.add(f.arrow(226, yb - 28, 254, yb - 28, "ln"), o.son.ciz(f, 262, yb));
      [[50, o.sol.et], [166, o.sag.et], [298, o.son.et]].forEach(([x, et]) => et.forEach((t, i) => s.add(f.text(x, yb + 18 + 16 * i, t, { cls: "mut", halo: true }))));
      return s;
    };
    const et = (f, ad, m, T) => [ad, "m = " + f.$(m) + " kg", "T = " + f.$(T) + " °C"];
    const son = (f) => [FC(f, "karışım", "mixture", "Mischung"), "T_d = ?"];
    QB.add({
      id: "yazili-isi-hal-degisimi-denge-iki-adim", subject: "fizik", topic: "isi", grade: 9, level: 3,
      aile: "isi-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "kJ", answer: "Qh", decimals: 2,
          text: L3("Hâl değiştiren madde, yalnız hâl değişimi sırasında kaç kJ ısı alır ya da verir?", "How many kJ of heat does the substance that changes state gain or lose during the change of state alone?", "Wie viel Wärme in kJ nimmt der Stoff, der seinen Aggregatzustand ändert, allein während der Zustandsänderung auf oder gibt er ab?"),
          solution: L3("Hâl değişim ısısı: Q = m · L = {mp} · {L} = {Qh} kJ. {if:s > 0|Bu ısıyı madde verir.|Bu ısıyı madde alır.}", "Latent heat: Q = m · L = {mp} · {L} = {Qh} kJ. {if:s > 0|The substance gives off this heat.|The substance absorbs this heat.}", "Umwandlungswärme: Q = m · L = {mp} · {L} = {Qh} kJ. {if:s > 0|Diese Wärme gibt der Stoff ab.|Diese Wärme nimmt der Stoff auf.}") },
        { kind: "number", points: 4, unit: "°C", answer: "Td", decimals: 1,
          text: L3("Karışım ısıl dengeye geldiğinde sıcaklık kaç °C olur? (Çevreyle ısı alışverişi ihmal edilir.)", "What is the temperature, in °C, when the mixture reaches thermal equilibrium? (Heat exchange with the surroundings is neglected.)", "Welche Temperatur in °C stellt sich im thermischen Gleichgewicht ein? (Wärmeaustausch mit der Umgebung wird vernachlässigt.)"),
          partial: [{ points: 2, text: L3("Hâl değişim ısısını ve iki sıcaklık değişiminin ısısını ayrı terimler olarak alınan ısı = verilen ısı eşitliğine yazar.", "Writes the latent heat and the heat of both temperature changes as separate terms in heat gained = heat lost.", "Schreibt Umwandlungswärme und die Wärme beider Temperaturänderungen als getrennte Terme in aufgenommene = abgegebene Wärme.") }],
          solution: L3("1. adım (hâl değişimi): {if:dT1 > 0|önce {mp} · {c1} · {dT1} = {Q1} kJ ile hâl değişim sıcaklığına gelir, |}hâl değişiminde {Qh} kJ {if:s > 0|verir|alır}. 2. adım (ısıl denge): {if:s > 0|verilen {if:dT1 > 0|{Q1} + |}{Qh} + {mp} · {c2} · ({Te} − T<sub>d</sub>) = alınan {mo} · {co} · (T<sub>d</sub> − {To})|alınan {if:dT1 > 0|{Q1} + |}{Qh} + {mp} · {c2} · (T<sub>d</sub> − {Te}) = verilen {mo} · {co} · ({To} − T<sub>d</sub>)} ⇒ T<sub>d</sub> = {=N:2} / {=D:3} = {=Td:1} °C.",
            "Step 1 (change of state): {if:dT1 > 0|first {mp} · {c1} · {dT1} = {Q1} kJ brings it to the transition temperature, |}during the change of state it {if:s > 0|gives off|absorbs} {Qh} kJ. Step 2 (thermal equilibrium): {if:s > 0|lost {if:dT1 > 0|{Q1} + |}{Qh} + {mp} · {c2} · ({Te} − T<sub>d</sub>) = gained {mo} · {co} · (T<sub>d</sub> − {To})|gained {if:dT1 > 0|{Q1} + |}{Qh} + {mp} · {c2} · (T<sub>d</sub> − {Te}) = lost {mo} · {co} · ({To} − T<sub>d</sub>)} ⇒ T<sub>d</sub> = {=N:2} / {=D:3} = {=Td:1} °C.",
            "1. Schritt (Zustandsänderung): {if:dT1 > 0|zuerst bringen {mp} · {c1} · {dT1} = {Q1} kJ den Stoff auf die Umwandlungstemperatur, |}bei der Zustandsänderung {if:s > 0|gibt er {Qh} kJ ab|nimmt er {Qh} kJ auf}. 2. Schritt (Gleichgewicht): {if:s > 0|abgegeben {if:dT1 > 0|{Q1} + |}{Qh} + {mp} · {c2} · ({Te} − T<sub>d</sub>) = aufgenommen {mo} · {co} · (T<sub>d</sub> − {To})|aufgenommen {if:dT1 > 0|{Q1} + |}{Qh} + {mp} · {c2} · (T<sub>d</sub> − {Te}) = abgegeben {mo} · {co} · ({To} − T<sub>d</sub>)} ⇒ T<sub>d</sub> = {=N:2} / {=D:3} = {=Td:1} °C.") },
        { kind: "number", points: 2, unit: "kJ", answer: "Qa", decimals: 1,
          text: L3("Dengeye gelinceye kadar hâl değiştirmeyen madde kaç kJ ısı alır ya da verir?", "How many kJ of heat does the substance that does not change state gain or lose until equilibrium?", "Wie viel Wärme in kJ nimmt der Stoff ohne Zustandsänderung bis zum Gleichgewicht auf oder gibt er ab?"),
          solution: L3("Q = m · c · ΔT = {mo} · {co} · {=abs(To - Td):1} = {=Qa:1} kJ; bu, hâl değiştiren maddenin toplam {if:s > 0|verdiği|aldığı} ısıya eşittir.", "Q = m · c · ΔT = {mo} · {co} · {=abs(To - Td):1} = {=Qa:1} kJ; this equals the total heat {if:s > 0|given off|absorbed} by the substance that changes state.", "Q = m · c · ΔT = {mo} · {co} · {=abs(To - Td):1} = {=Qa:1} kJ; das ist gleich der gesamten Wärme, die der Stoff mit Zustandsänderung {if:s > 0|abgibt|aufnimmt}.") },
      ],
      scenarios: [
        { // k1 sürahide limonata + 0 °C buz küpleri: buz yalnız erir, sonra ısınır (erime + ısınma)
          vars: { p: { values: [1, 2, 3, 4, 5] }, s: -1, L: 336, c1: 2.1, c2: 4.2, co: 4, Te: 0, Tp: 0,
            mp: pk(0.2, 0.3, 0.4, 0.25, 0.35), mo: pk(1.5, 2, 2.5, 2, 2.5), To: pk(25, 28, 30, 26, 27), ...ortak },
          figure: (v, f) => hdFig({
            sol: { ciz: (F, x, yb) => F.buzKup(x + 14, yb - 14, 14) + F.buzKup(x + 36, yb - 14, 14) + F.buzKup(x + 25, yb - 32, 14), et: et(f, FC(f, "buz", "ice", "Eis"), "mp", "Tp") },
            sag: { ciz: (F, x, yb) => F.isiKap(x + 6, yb - 70, 60, 70, "beher", { sivi: 0.6, cls: "liq2" }), et: et(f, FC(f, "limonata", "lemonade", "Limonade"), "mo", "To") },
            son: { ciz: (F, x, yb) => F.isiKap(x + 6, yb - 70, 60, 70, "beher", { sivi: 0.72, cls: "liq2" }), et: son(f) } })(v, f),
          text: X((w) => w("Bir sürahide {To} °C sıcaklıkta {mo} kg limonata var. Limonatayı soğutmak için içine 0 °C'deki {mp} kg buz küpü atılıyor ve buzun tamamı eriyor. Sürahinin ısı alışverişi ihmal edilmektedir (c<sub>limonata</sub> = 4,0 kJ/(kg·°C), c<sub>su</sub> = 4,2 kJ/(kg·°C), buzun erime ısısı L<sub>e</sub> = 336 kJ/kg). Aşağıdaki soruları cevaplayınız.",
            "A jug holds {mo} kg of lemonade at {To} °C. To cool it, {mp} kg of ice cubes at 0 °C are dropped in and all the ice melts. Heat exchange with the jug is neglected (c<sub>lemonade</sub> = 4.0 kJ/(kg·°C), c<sub>water</sub> = 4.2 kJ/(kg·°C), latent heat of fusion of ice L<sub>f</sub> = 336 kJ/kg). Answer the questions.",
            "In einem Krug sind {mo} kg Limonade von {To} °C. Zum Kühlen werden {mp} kg Eiswürfel von 0 °C hineingegeben, und das Eis schmilzt vollständig. Der Wärmeaustausch mit dem Krug wird vernachlässigt (c<sub>Limonade</sub> = 4,0 kJ/(kg·°C), c<sub>Wasser</sub> = 4,2 kJ/(kg·°C), Schmelzwärme von Eis L<sub>s</sub> = 336 kJ/kg). Beantworte die Fragen.")),
        },
        { // k2 kampta tencerede sıcak su + 0 °C altındaki kar: kar önce 0 °C'ye ısınır, erir, sonra ısınır (üç evre)
          vars: { p: { values: [1, 2, 3, 4] }, s: -1, L: 336, c1: 2.1, c2: 4.2, co: 4.2, Te: 0,
            mp: pk(0.5, 0.8, 1, 0.6), Tp: pk(-10, -5, -8, -6), mo: pk(2, 3, 4, 2.5), To: pk(80, 90, 85, 95), ...ortak },
          figure: (v, f) => hdFig({
            sol: { ciz: (F, x, yb) => F.kapSivi(x + 8, yb - 56, 56, 56, 0, { kind: "kova" }) + [[22, 8], [36, 8], [50, 8], [29, 21], [43, 21], [24, 34], [38, 34], [52, 34], [36, 46]].map(([dx, dy]) => F.cisimSekli(x + dx, yb - dy, 13, 13, "kure")).join(""), et: et(f, FC(f, "kar", "snow", "Schnee"), "mp", "Tp") },
            sag: { ciz: (F, x, yb) => F.isiKap(x + 8, yb - 54, 56, 54, "tencere", { sivi: 0.55 }), et: et(f, FC(f, "su", "water", "Wasser"), "mo", "To") },
            son: { ciz: (F, x, yb) => F.isiKap(x + 8, yb - 54, 56, 54, "tencere", { sivi: 0.75 }), et: son(f) } })(v, f),
          text: X((w) => w("Kışın kampta içme suyu elde etmek için, ateşten alınan bir tencerede {To} °C sıcaklıkta {mo} kg su var. Bu suya bir kovadan {Tp} °C'deki {mp} kg kar ekleniyor ve karın tamamı eriyor. Tencerenin ısı alışverişi ve buharlaşma ihmal edilmektedir (c<sub>kar</sub> = 2,1 kJ/(kg·°C), c<sub>su</sub> = 4,2 kJ/(kg·°C), karın erime ısısı L<sub>e</sub> = 336 kJ/kg). Aşağıdaki soruları cevaplayınız.",
            "At a winter campsite, to get drinking water, a pot taken off the fire holds {mo} kg of water at {To} °C. {mp} kg of snow at {Tp} °C is added from a bucket and all of the snow melts. Heat exchange with the pot and evaporation are neglected (c<sub>snow</sub> = 2.1 kJ/(kg·°C), c<sub>water</sub> = 4.2 kJ/(kg·°C), latent heat of fusion of snow L<sub>f</sub> = 336 kJ/kg). Answer the questions.",
            "Um im Winterlager Trinkwasser zu gewinnen, steht ein vom Feuer genommener Topf mit {mo} kg Wasser von {To} °C bereit. Aus einem Eimer werden {mp} kg Schnee von {Tp} °C hinzugefügt, und der Schnee schmilzt vollständig. Wärmeaustausch mit dem Topf und Verdunstung werden vernachlässigt (c<sub>Schnee</sub> = 2,1 kJ/(kg·°C), c<sub>Wasser</sub> = 4,2 kJ/(kg·°C), Schmelzwärme von Schnee L<sub>s</sub> = 336 kJ/kg). Beantworte die Fragen.")),
        },
        { // k3 kafede buhar çubuğu: 100 °C su buharı soğuk süte verilir; buhar yoğuşur, oluşan su soğur (yoğuşma + soğuma)
          vars: { p: { values: [1, 2, 3, 4] }, s: 1, L: 2260, c1: 2, c2: 4.2, co: 4, Te: 100, Tp: 100,
            mp: pk(0.01, 0.015, 0.02, 0.012), mo: pk(0.2, 0.25, 0.3, 0.2), To: pk(4, 5, 6, 8), ...ortak },
          figure: (v, f) => hdFig({
            sol: { ciz: (F, x, yb) => F.isiKap(x + 26, yb - 20, 20, 20, "tup", { sivi: 0 }) + F.buhar(x + 36, yb - 26, 3, 34), et: et(f, FC(f, "buhar", "steam", "Dampf"), "mp", "Tp") },
            sag: { ciz: (F, x, yb) => F.isiKap(x + 12, yb - 56, 48, 56, "beher", { sivi: 0.5, cls: "liq3" }), et: et(f, FC(f, "süt", "milk", "Milch"), "mo", "To") },
            son: { ciz: (F, x, yb) => F.isiKap(x + 12, yb - 56, 48, 56, "beher", { sivi: 0.56, cls: "liq3" }), et: son(f) } })(v, f),
          text: X((w) => w("Bir kafede kahve makinesinin buhar çubuğundan çıkan {Tp} °C'deki {mp} kg su buharı, içinde {To} °C sıcaklıkta {mo} kg süt bulunan metal bir sürahiye veriliyor ve buharın tamamı süt içinde yoğuşuyor. Sürahinin ısı alışverişi ihmal edilmektedir (c<sub>süt</sub> = 4,0 kJ/(kg·°C), c<sub>su</sub> = 4,2 kJ/(kg·°C), suyun buharlaşma ısısı L<sub>b</sub> = 2260 kJ/kg). Aşağıdaki soruları cevaplayınız.",
            "In a café, {mp} kg of steam at {Tp} °C from the steam wand of a coffee machine is blown into a metal jug holding {mo} kg of milk at {To} °C, and all the steam condenses in the milk. Heat exchange with the jug is neglected (c<sub>milk</sub> = 4.0 kJ/(kg·°C), c<sub>water</sub> = 4.2 kJ/(kg·°C), latent heat of vaporisation of water L<sub>v</sub> = 2260 kJ/kg). Answer the questions.",
            "In einem Café werden {mp} kg Wasserdampf von {Tp} °C aus der Dampflanze einer Kaffeemaschine in eine Metallkanne mit {mo} kg Milch von {To} °C geleitet; der gesamte Dampf kondensiert in der Milch. Der Wärmeaustausch mit der Kanne wird vernachlässigt (c<sub>Milch</sub> = 4,0 kJ/(kg·°C), c<sub>Wasser</sub> = 4,2 kJ/(kg·°C), Verdampfungswärme von Wasser L<sub>v</sub> = 2260 kJ/kg). Beantworte die Fragen.")),
        },
        { // k4 erimiş kurşun suya dökülür: sıvı kurşun 327 °C'ye soğur, katılaşır, katı kurşun soğur (soğuma + donma + soğuma)
          vars: { p: { values: [1, 2, 3, 4] }, s: 1, L: 25, c1: 0.14, c2: 0.13, co: 4.2, Te: 327,
            mp: pk(0.2, 0.3, 0.4, 0.5), Tp: pk(360, 350, 380, 340), mo: pk(1, 1.5, 2, 1), To: pk(15, 20, 18, 22), ...ortak },
          figure: (v, f) => hdFig({
            sol: { ciz: (F, x, yb) => F.isiKap(x + 18, yb - 36, 36, 36, "tencere", { sivi: 0.6, cls: "liq3" }), et: et(f, FC(f, "sıvı kurşun", "liquid lead", "flüssiges Blei"), "mp", "Tp") },
            sag: { ciz: (F, x, yb) => F.kapSivi(x + 8, yb - 62, 56, 62, 40, { kind: "kova" }), et: et(f, FC(f, "su", "water", "Wasser"), "mo", "To") },
            son: { ciz: (F, x, yb) => F.kapSivi(x + 8, yb - 62, 56, 62, 42, { kind: "kova" }) + F.cisimSekli(x + 30, yb - 6, 12, 7, "tas") + F.cisimSekli(x + 43, yb - 6, 10, 6, "tas"), et: son(f) } })(v, f),
          text: X((w) => w("Bir balıkçı olta kurşunu yapmak için küçük bir potada {Tp} °C'ye kadar ısıttığı {mp} kg erimiş kurşunu, {To} °C sıcaklıkta {mo} kg su bulunan bir kovaya döküyor; kurşunun tamamı katılaşıyor. Kovanın ısı alışverişi ve suyun buharlaşması ihmal edilmektedir (kurşunun erime sıcaklığı 327 °C, c<sub>sıvı kurşun</sub> = 0,14 kJ/(kg·°C), c<sub>katı kurşun</sub> = 0,13 kJ/(kg·°C), kurşunun erime ısısı L<sub>e</sub> = 25 kJ/kg, c<sub>su</sub> = 4,2 kJ/(kg·°C)). Aşağıdaki soruları cevaplayınız.",
            "To make fishing sinkers, an angler heats {mp} kg of lead to {Tp} °C in a small crucible until molten and pours it into a bucket holding {mo} kg of water at {To} °C; all of the lead solidifies. Heat exchange with the bucket and evaporation of water are neglected (melting point of lead 327 °C, c<sub>liquid lead</sub> = 0.14 kJ/(kg·°C), c<sub>solid lead</sub> = 0.13 kJ/(kg·°C), latent heat of fusion of lead L<sub>f</sub> = 25 kJ/kg, c<sub>water</sub> = 4.2 kJ/(kg·°C)). Answer the questions.",
            "Für Angelbleie erhitzt ein Angler {mp} kg Blei in einem kleinen Tiegel auf {Tp} °C und gießt das flüssige Blei in einen Eimer mit {mo} kg Wasser von {To} °C; das gesamte Blei erstarrt. Wärmeaustausch mit dem Eimer und Verdunstung des Wassers werden vernachlässigt (Schmelztemperatur von Blei 327 °C, c<sub>flüssiges Blei</sub> = 0,14 kJ/(kg·°C), c<sub>festes Blei</sub> = 0,13 kJ/(kg·°C), Schmelzwärme von Blei L<sub>s</sub> = 25 kJ/kg, c<sub>Wasser</sub> = 4,2 kJ/(kg·°C)). Beantworte die Fragen.")),
        },
        { // k5 sıcak alüminyum blok yalnız buz bulunan yalıtılmış kaba konur: ısıyı katı verir, buz erir, su ısınır (ısı kaynağı katı)
          vars: { p: { values: [1, 2, 3, 4] }, s: -1, L: 336, c1: 2.1, c2: 4.2, co: 0.9, Te: 0, Tp: 0,
            mp: pk(0.05, 0.1, 0.12, 0.15), mo: pk(0.3, 0.8, 0.4, 0.6), To: pk(150, 120, 200, 180), ...ortak },
          figure: (v, f) => hdFig({
            sol: { ciz: (F, x, yb) => F.isiKap(x + 8, yb - 56, 56, 56, "kalorimetre", { sivi: 0, buz: 3 }), et: et(f, FC(f, "buz", "ice", "Eis"), "mp", "Tp") },
            sag: { ciz: (F, x, yb) => F.isiKap(x + 12, yb - 40, 48, 40, "blok", {}), et: et(f, FC(f, "alüminyum", "aluminium", "Aluminium"), "mo", "To") },
            son: { ciz: (F, x, yb) => F.isiKap(x + 8, yb - 56, 56, 56, "kalorimetre", { sivi: 0.45 }) + F.isiKap(x + 20, yb - 34, 32, 28, "blok", {}), et: son(f) } })(v, f),
          text: X((w) => w("Bir deneyde fırında {To} °C'ye ısıtılmış {mo} kg'lık alüminyum blok, içinde yalnız 0 °C'deki {mp} kg buz parçaları bulunan yalıtılmış bir kaba konuyor ve buzun tamamı eriyor. Kabın ısı alışverişi ve buharlaşma ihmal edilmektedir (c<sub>alüminyum</sub> = 0,9 kJ/(kg·°C), c<sub>su</sub> = 4,2 kJ/(kg·°C), buzun erime ısısı L<sub>e</sub> = 336 kJ/kg). Aşağıdaki soruları cevaplayınız.",
            "In an experiment, a {mo} kg aluminium block heated in an oven to {To} °C is placed in an insulated container holding only {mp} kg of ice pieces at 0 °C, and all of the ice melts. Heat exchange with the container and evaporation are neglected (c<sub>aluminium</sub> = 0.9 kJ/(kg·°C), c<sub>water</sub> = 4.2 kJ/(kg·°C), latent heat of fusion of ice L<sub>f</sub> = 336 kJ/kg). Answer the questions.",
            "In einem Versuch wird ein im Ofen auf {To} °C erhitzter Aluminiumblock von {mo} kg in ein isoliertes Gefäß gelegt, in dem sich nur {mp} kg Eisstücke von 0 °C befinden; das Eis schmilzt vollständig. Wärmeaustausch mit dem Gefäß und Verdunstung werden vernachlässigt (c<sub>Aluminium</sub> = 0,9 kJ/(kg·°C), c<sub>Wasser</sub> = 4,2 kJ/(kg·°C), Schmelzwärme von Eis L<sub>s</sub> = 336 kJ/kg). Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
