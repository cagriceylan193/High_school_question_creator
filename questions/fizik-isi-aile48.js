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
})();
