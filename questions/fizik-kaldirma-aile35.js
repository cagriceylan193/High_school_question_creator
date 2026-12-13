// FİZİK · kaldırma kuvveti (10; Maarif 9.3.5–9.3.6) — aile-35 kalıpları (K14 parti 32, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35.js) yeniden hesaplar. g = 10 m/s², d_su = 1 g/cm³, d_hava = 1,2 kg/m³.
//   aile35-iki-sivi: karışmayan iki sıvının ara yüzeyinde dengedeki cisim (orta)
//   aile35-iki-sivi-din: dinamometreye asılı cismin farklı sıvılardaki okumaları (orta)
//   aile35-balon: gaz balonunun taşıma kapasitesi, ip gerilmesi, ivmesi (orta)
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const OLCEKSIZ = (f) => FC(f, "Şekil ölçekli değildir", "Figure not to scale", "Abbildung nicht maßstäblich");
  const r2 = (x) => Math.round(x * 100) / 100;

  // ---------- şekil: iki sıvı katmanı + ara yüzeyde cisim ----------
  // o: {kind, bot, top (sıvı sınıfları), adB, adT (sıvı adları), dB, dT (özkütle), x (alt sıvıdaki hacim oranı; null: bilinmiyor → 0,5 çizilir), obj: {kind, w, h, et}, W, not: [[yazı, x, y]], olcekli}
  function ikiFig(f, o) {
    const din = o.din !== undefined, s = f.svg(340, din ? 214 : 190), X0 = 30, W = o.W || 110, BY = din ? 58 : 14, BH = 140, YB = BY + BH, lhB = 62, lhT = 52, yI = YB - lhB;
    s.add(f.kapSivi(X0, BY, W, BH, lhB, { kind: o.kind || "beher", cls: o.bot, cls2: o.top, lh2: lhT }));
    const ob = o.obj, fr = o.x == null ? 0.5 : o.x, cx = X0 + W / 2, cy = yI + (fr - 0.5) * ob.h;
    if (din) s.add(f.dinamometre(cx, 4, o.din, { uz: cy - ob.h / 2 - 64 }));
    s.add(f.cisimSekli(cx, cy, ob.w, ob.h, ob.kind, { et: ob.et }));
    const xr = X0 + W + 12;
    s.add(f.text(xr, yI - lhT / 2 - 4, o.adT, { a: "start", halo: true }), f.text(xr, yI - lhT / 2 + 12, "d = " + f.n(o.dT) + " g/cm³", { a: "start", halo: true, cls: "mut" }));
    s.add(f.text(xr, yI + lhB / 2 - 4, o.adB, { a: "start", halo: true }), f.text(xr, yI + lhB / 2 + 12, o.dB == null ? "d = ?" : "d = " + f.n(o.dB) + " g/cm³", { a: "start", halo: true, cls: "mut" }));
    (o.not || []).forEach(([t, x, y]) => s.add(f.text(x, y, t, { a: "start", halo: true })));
    return s;
  }

  // ---------- şekil: dinamometreye asılı cisim, yan yana sahneler ----------
  // o: {sah: [{et (üst yazı), okuma, sivi (sınıf | null), yar (true: yarısı batık), ad (sıvı adı)}], w, h (cisim px)}
  function dinFig(f, o) {
    const n = o.sah.length, Wc = n === 3 ? 100 : 130, s = f.svg(340, 190), BY = 74, BH = 92, YB = BY + BH, lh = 62, ch = o.h || 30, cw = o.w || 30;
    o.sah.forEach((sc, i) => {
      const x0 = 8 + i * (n === 3 ? 110 : 165), cx = x0 + Wc / 2, yTop = YB - lh;
      if (sc.sivi) s.add(f.kapSivi(x0, BY, Wc, BH, lh, { kind: "beher", cls: sc.sivi }));
      const cy = !sc.sivi ? 112 : sc.yar ? yTop : yTop + 20 + ch / 2;
      s.add(f.dinamometre(cx, 4, sc.okuma, { uz: cy - ch / 2 - 64 }), f.cisimSekli(cx, cy, cw, ch, "blok", {}));
      s.add(f.text(x0 + Wc / 2, 178, sc.et, { halo: true }));
    });
    return s;
  }

  // ======================= 1) iki sıvının ara yüzeyinde dengedeki cisim =======================
  {
    const Q = { q: { values: [1, 2, 3] }, x: "q / 4" };
    QB.add({
      id: "fiz10-kaldirma-iki-sivi-arayuz-orta", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: "aile35-iki-sivi", unit: U("g/cm³"), decimals: 2,
      scenarios: [
        { // k1 yağ + su, oran verilmiş, d_cisim isteniyor
          vars: { ...Q }, answer: "0.8 + 0.2 * x",
          distractors: ["1.0 * x", "0.9", "(0.8 + 1.0) * x", "1.0 - 0.2 * x", "0.8 * x + 0.2"],
          figure: (v, f) => ikiFig(f, { kind: "beher", bot: "liq", top: "liq2", adB: FC(f, "su", "water", "Wasser"), adT: FC(f, "yağ", "oil", "Öl"), dB: 1, dT: 0.8, x: v.x, obj: { kind: "silindir", w: 40, h: 40, et: "?" }, olcekli: true }),
          text: X((w) => w("Bir beherde üstte yağ (0,8 g/cm³), altta su (1,0 g/cm³) bulunuyor; iki sıvı birbirine karışmıyor. Sıvıların ara yüzeyinde dengede duran düzgün bir katı cismin hacminin {q}/4 'ü suyun içinde, kalan kısmı yağın içindedir. Cismin özkütlesi kaç g/cm³'tür?",
            "A beaker holds oil (0.8 g/cm³) on top and water (1.0 g/cm³) below; the two liquids do not mix. A uniform solid in equilibrium at the interface has {q}/4 of its volume in the water and the rest in the oil. What is the density of the solid, in g/cm³?",
            "In einem Becherglas schwimmt Öl (0,8 g/cm³) auf Wasser (1,0 g/cm³); die Flüssigkeiten mischen sich nicht. Ein gleichmäßiger Festkörper im Gleichgewicht an der Grenzfläche liegt mit {q}/4 seines Volumens im Wasser, der Rest im Öl. Wie groß ist die Dichte des Körpers, in g/cm³?")),
          steps: X((w) => [
            w("Dengede cismin ağırlığı iki sıvının kaldırma kuvvetleri toplamına eşittir: d · V = d_yağ · (1 − x) V + d_su · x V.", "In equilibrium the weight equals the sum of the two buoyant forces: d · V = d_oil · (1 − x) V + d_water · x V.", "Im Gleichgewicht ist das Gewicht gleich der Summe beider Auftriebe: d · V = d_Öl · (1 − x) V + d_Wasser · x V."),
            w("d = 0,8 · {=1-x:2} + 1,0 · {x} = {=0.8+0.2*x:2} g/cm³.", "d = 0.8 · {=1-x:2} + 1.0 · {x} = {=0.8+0.2*x:2} g/cm³.", "d = 0,8 · {=1-x:2} + 1,0 · {x} = {=0.8+0.2*x:2} g/cm³."),
          ]),
        },
        { // k2 ters: zeytinyağı + su, cisim özkütlesi verilmiş, sudaki hacim yüzdesi isteniyor
          vars: { dc: { values: [0.92, 0.95, 0.97] } }, unit: U("%"), decimals: 0, answer: "(dc - 0.9) / 0.1 * 100",
          distractors: ["(dc - 0.9) * 100", "dc * 100", "(1 - dc) / 0.1 * 100", "(dc - 0.9) / 1.9 * 100", "(1.0 - dc) * 100"],
          figure: (v, f) => ikiFig(f, { kind: "akvaryum", bot: "liq", top: "liq2", adB: FC(f, "su", "water", "Wasser"), adT: FC(f, "zeytinyağı", "olive oil", "Olivenöl"), dB: 1, dT: 0.9, x: (v.dc - 0.9) / 0.1, obj: { kind: "blok", w: 44, h: 44, et: f.n(v.dc) } }),
          text: X((w) => w("Bir akvaryumda üstte zeytinyağı (0,90 g/cm³), altta su (1,00 g/cm³) bulunuyor; sıvılar karışmıyor. Özkütlesi {dc} g/cm³ olan düzgün bir küp, ara yüzeyde dengede kalıyor. Küpün hacminin yüzde kaçı suyun içindedir?",
            "An aquarium holds olive oil (0.90 g/cm³) above water (1.00 g/cm³); the liquids do not mix. A uniform cube of density {dc} g/cm³ stays in equilibrium at the interface. What percentage of the cube's volume is in the water?",
            "In einem Aquarium schwimmt Olivenöl (0,90 g/cm³) auf Wasser (1,00 g/cm³); die Flüssigkeiten mischen sich nicht. Ein gleichmäßiger Würfel der Dichte {dc} g/cm³ bleibt an der Grenzfläche im Gleichgewicht. Wie viel Prozent seines Volumens liegen im Wasser?")),
          steps: X((w) => [
            w("Denge: d_c = d_yağ + (d_su − d_yağ) · x (x: sudaki hacim oranı).", "Equilibrium: d_c = d_oil + (d_water − d_oil) · x (x: fraction in the water).", "Gleichgewicht: d_c = d_Öl + (d_Wasser − d_Öl) · x (x: Anteil im Wasser)."),
            w("x = ({dc} − 0,90) / (1,00 − 0,90) = {=(dc-0.9)/0.1:2}, yani % {=(dc-0.9)/0.1*100:0}.", "x = ({dc} − 0.90) / (1.00 − 0.90) = {=(dc-0.9)/0.1:2}, i.e. {=(dc-0.9)/0.1*100:0} %.", "x = ({dc} − 0,90) / (1,00 − 0,90) = {=(dc-0.9)/0.1:2}, also {=(dc-0.9)/0.1*100:0} %."),
          ]),
        },
        { // k3 cıva + su, demir benzeri cisim; d isteniyor
          vars: { ...Q }, answer: "1 + 12.6 * x",
          distractors: ["13.6 * x", "1 + 13.6 * x", "(13.6 + 1) * x", "13.6 - 12.6 * x", "12.6 * x"],
          figure: (v, f) => ikiFig(f, { kind: "beher", bot: "liq3", top: "liq", adB: FC(f, "cıva", "mercury", "Quecksilber"), adT: FC(f, "su", "water", "Wasser"), dB: 13.6, dT: 1, x: v.x, W: 70, obj: { kind: "kure", w: 34, h: 34, et: "?" }, olcekli: true }),
          text: X((w) => w("Bir cam tüpte altta cıva (13,6 g/cm³), üstte su (1,0 g/cm³) bulunuyor. Cıva ile su arasındaki ara yüzeyde dengede duran bir metal bilyenin hacminin {q}/4 'ü cıvanın içindedir. Bilyenin özkütlesi kaç g/cm³'tür?",
            "A glass tube holds mercury (13.6 g/cm³) below and water (1.0 g/cm³) above. A metal ball in equilibrium at the mercury–water interface has {q}/4 of its volume in the mercury. What is the density of the ball, in g/cm³?",
            "In einem Glasrohr befindet sich unten Quecksilber (13,6 g/cm³) und oben Wasser (1,0 g/cm³). Eine Metallkugel im Gleichgewicht an der Grenzfläche liegt mit {q}/4 ihres Volumens im Quecksilber. Wie groß ist die Dichte der Kugel, in g/cm³?")),
          steps: X((w) => [
            w("Ağırlık = iki kaldırma kuvvetinin toplamı: d = d_su · (1 − x) + d_cıva · x.", "Weight = sum of the two buoyant forces: d = d_water · (1 − x) + d_mercury · x.", "Gewicht = Summe der beiden Auftriebe: d = d_Wasser · (1 − x) + d_Quecksilber · x."),
            w("d = 1,0 · {=1-x:2} + 13,6 · {x} = {=1+12.6*x:2} g/cm³.", "d = 1.0 · {=1-x:2} + 13.6 · {x} = {=1+12.6*x:2} g/cm³.", "d = 1,0 · {=1-x:2} + 13,6 · {x} = {=1+12.6*x:2} g/cm³."),
          ]),
        },
        { // k4 dinamometreye asılı cisim iki sıvı katmanında: okuma
          vars: { V: { values: [200, 400] }, dc: { values: [2, 3] }, q: { values: [1, 2, 3] }, x: "q / 4", G: "dc * V / 100", F: "G - (0.8 * (1 - x) + x) * V / 100" },
          unit: U("N"), decimals: 1, answer: "F",
          distractors: ["G - V / 100", "G - 0.8 * V / 100", "G - (0.8 + x) * V / 100", "G", "G - 0.8 * (1 - x) * V / 100"],
          figure: (v, f) => ikiFig(f, { kind: "beher", bot: "liq", top: "liq2", adB: FC(f, "su", "water", "Wasser"), adT: FC(f, "yağ", "oil", "Öl"), dB: 1, dT: 0.8, x: v.x, din: "?", obj: { kind: "blok", w: 44, h: 40, et: "" }, not: [["G = " + f.n(r2(v.G)) + " N", 214, 76], ["V = " + f.n(v.V) + " cm³", 214, 96]] }),
          text: X((w) => w("Ağırlığı {=G:0} N, hacmi {V} cm³ olan bir cisim bir dinamometreye asılıyor ve üstte yağ (0,8 g/cm³), altta su (1,0 g/cm³) bulunan bir kaba, hacminin {q}/4 'ü suyun içinde kalacak biçimde, kalan kısmı yağın içinde olacak şekilde batırılıyor (cisim kaba değmiyor). Dinamometre kaç N gösterir? (g = 10 m/s²)",
            "A body of weight {=G:0} N and volume {V} cm³ hangs from a spring scale and is lowered into a vessel with oil (0.8 g/cm³) on top and water (1.0 g/cm³) below, so that {q}/4 of its volume is in the water and the rest in the oil (the body does not touch the vessel). What does the scale read, in N? (g = 10 m/s²)",
            "Ein Körper vom Gewicht {=G:0} N und Volumen {V} cm³ hängt an einem Kraftmesser und wird in ein Gefäß mit Öl (0,8 g/cm³) oben und Wasser (1,0 g/cm³) unten getaucht, sodass {q}/4 seines Volumens im Wasser und der Rest im Öl liegen (er berührt das Gefäß nicht). Was zeigt der Kraftmesser an, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kaldırma kuvveti iki sıvıdan gelir: yağdaki hacim {=V*(1-x):0} cm³ → {=0.8*(1-x)*V/100:2} N, sudaki hacim {=V*x:0} cm³ → {=x*V/100:2} N; toplam {=(0.8*(1-x)+x)*V/100:2} N.", "The buoyant force comes from both liquids: oil volume {=V*(1-x):0} cm³ → {=0.8*(1-x)*V/100:2} N, water volume {=V*x:0} cm³ → {=x*V/100:2} N; total {=(0.8*(1-x)+x)*V/100:2} N.", "Der Auftrieb stammt aus beiden Flüssigkeiten: Ölvolumen {=V*(1-x):0} cm³ → {=0.8*(1-x)*V/100:2} N, Wasservolumen {=V*x:0} cm³ → {=x*V/100:2} N; insgesamt {=(0.8*(1-x)+x)*V/100:2} N."),
            w("Okuma = ağırlık − kaldırma = {=G:0} − {=(0.8*(1-x)+x)*V/100:2} = {=F:1} N.", "Reading = weight − buoyancy = {=G:0} − {=(0.8*(1-x)+x)*V/100:2} = {=F:1} N.", "Anzeige = Gewicht − Auftrieb = {=G:0} − {=(0.8*(1-x)+x)*V/100:2} = {=F:1} N.")]),
        },
        { // k5 ters: alttaki sıvının özkütlesi
          vars: { d2: { values: [1.0, 1.2, 1.4] }, q: { values: [1, 2] }, x: "q / 4", dc: "0.8 + x * (d2 - 0.8)" },
          answer: "d2", distractors: ["dc", "0.8 + (dc - 0.8) * x", "dc / x", "0.8 + (dc - 0.8) / (1 - x)", "dc + 0.8"],
          figure: (v, f) => ikiFig(f, { kind: "akvaryum", bot: "liq3", top: "liq2", adB: FC(f, "şurup", "syrup", "Sirup"), adT: FC(f, "yağ", "oil", "Öl"), dB: null, dT: 0.8, x: v.x, obj: { kind: "blok", w: 42, h: 40, et: f.n(r2(v.dc)) }, olcekli: true }),
          text: X((w) => w("Bir akvaryumda üstte yağ (0,8 g/cm³), altta özkütlesi bilinmeyen bir şurup bulunuyor; sıvılar karışmıyor. Özkütlesi {=dc:2} g/cm³ olan bir blok ara yüzeyde dengede duruyor ve hacminin {q}/4 'ü şurubun içinde. Şurubun özkütlesi kaç g/cm³'tür?",
            "An aquarium holds oil (0.8 g/cm³) above a syrup of unknown density; the liquids do not mix. A block of density {=dc:2} g/cm³ is in equilibrium at the interface with {q}/4 of its volume in the syrup. What is the density of the syrup, in g/cm³?",
            "In einem Aquarium schwimmt Öl (0,8 g/cm³) auf einem Sirup unbekannter Dichte; die Flüssigkeiten mischen sich nicht. Ein Block der Dichte {=dc:2} g/cm³ ruht an der Grenzfläche, {q}/4 seines Volumens liegen im Sirup. Wie groß ist die Dichte des Sirups, in g/cm³?")),
          steps: X((w) => [
            w("Denge: d_c = d_yağ (1 − x) + d_ş · x ⇒ d_ş = d_yağ + (d_c − d_yağ) / x.", "Equilibrium: d_c = d_oil (1 − x) + d_s · x ⇒ d_s = d_oil + (d_c − d_oil) / x.", "Gleichgewicht: d_c = d_Öl (1 − x) + d_S · x ⇒ d_S = d_Öl + (d_c − d_Öl) / x."),
            w("d_ş = 0,8 + ({=dc:2} − 0,8) / {x} = {d2} g/cm³.", "d_s = 0.8 + ({=dc:2} − 0.8) / {x} = {d2} g/cm³.", "d_S = 0,8 + ({=dc:2} − 0,8) / {x} = {d2} g/cm³."),
          ]),
        },
      ],
    });
  }

  // ======================= 2) dinamometreye asılı cisim, farklı sıvılar =======================
  {
    // V (cm³), dc (g/cm³) → G (N); Bw = V/100 N (suda); B_x = dx · V/100
    const B = { V: { values: [200, 400] }, dc: { values: [2.5, 3, 4] }, G: "dc * V / 100", Fw: "G - V / 100" };
    const havada = (f, G) => ({ et: FC(f, "havada", "in air", "in Luft"), okuma: f.n(r2(G)) + " N", sivi: null });
    QB.add({
      id: "fiz10-kaldirma-iki-sivida-dinamometre-orta", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: "aile35-iki-sivi-din", unit: U("g/cm³"), decimals: 2,
      scenarios: [
        { // k1 bilinmeyen sıvının özkütlesi
          vars: { ...B, dx: { values: [0.8, 1.2, 1.5] }, Fx: "G - dx * V / 100" },
          answer: "dx", distractors: ["(G - Fx) / G", "Fx / Fw", "(Fw - Fx) / Fw", "G / Fx", "(G - Fw) / (G - Fx)"],
          figure: (v, f) => dinFig(f, { sah: [havada(f, v.G), { et: FC(f, "su", "water", "Wasser"), okuma: f.n(r2(v.Fw)) + " N", sivi: "liq" }, { et: FC(f, "X sıvısı", "liquid X", "Flüssigkeit X"), okuma: f.n(r2(v.Fx)) + " N", sivi: "liq2" }] }),
          text: X((w) => w("Bir cisim dinamometreye asıldığında havada {=G:1} N, suya tamamen batırıldığında {=Fw:1} N, X sıvısına tamamen batırıldığında {=Fx:1} N gösteriyor. Cisim iki sıvıda da tamamen batıktır ve kaba değmemektedir. X sıvısının özkütlesi kaç g/cm³'tür? (d_su = 1 g/cm³)",
            "A body hung from a spring scale reads {=G:1} N in air, {=Fw:1} N when fully immersed in water and {=Fx:1} N when fully immersed in liquid X. The body is completely submerged in both liquids and does not touch the vessel. What is the density of liquid X, in g/cm³? (d_water = 1 g/cm³)",
            "Ein an einem Kraftmesser hängender Körper zeigt in Luft {=G:1} N, vollständig in Wasser getaucht {=Fw:1} N und vollständig in Flüssigkeit X getaucht {=Fx:1} N. Der Körper ist in beiden Flüssigkeiten ganz untergetaucht und berührt das Gefäß nicht. Wie groß ist die Dichte der Flüssigkeit X, in g/cm³? (d_Wasser = 1 g/cm³)")),
          steps: X((w) => [
            w("Kaldırma kuvveti = ağırlık − okuma. Suda: {=G:1} − {=Fw:1} = {=G-Fw:1} N; X'te: {=G:1} − {=Fx:1} = {=G-Fx:1} N.", "Buoyant force = weight − reading. In water: {=G:1} − {=Fw:1} = {=G-Fw:1} N; in X: {=G:1} − {=Fx:1} = {=G-Fx:1} N.", "Auftrieb = Gewicht − Anzeige. In Wasser: {=G:1} − {=Fw:1} = {=G-Fw:1} N; in X: {=G:1} − {=Fx:1} = {=G-Fx:1} N."),
            w("Hacim aynı olduğundan kaldırma kuvvetleri özkütlelerle orantılıdır: d_X = 1 · {=G-Fx:1} / {=G-Fw:1} = {dx} g/cm³.", "The volume is the same, so the buoyant forces are proportional to the densities: d_X = 1 · {=G-Fx:1} / {=G-Fw:1} = {dx} g/cm³.", "Das Volumen ist gleich, die Auftriebe verhalten sich wie die Dichten: d_X = 1 · {=G-Fx:1} / {=G-Fw:1} = {dx} g/cm³."),
          ]),
        },
        { // k2 aynı hacimli iki cisim, aynı sıvı
          vars: { V: { values: [200, 400] }, dA: { values: [2, 3] }, dB: { values: [4, 5] }, GA: "dA * V / 100", FA: "GA - V / 100", GB: "dB * V / 100", FB: "GB - V / 100" },
          unit: U("N"), decimals: 0, answer: "FB",
          distractors: ["GB", "GB - FA", "FA", "GB - GA", "GB + GA - FA"],
          figure: (v, f) => dinFig(f, { sah: [{ et: "A: G = " + f.n(v.GA) + " N", okuma: f.n(v.FA) + " N", sivi: "liq" }, { et: "B: G = " + f.n(v.GB) + " N", okuma: "?", sivi: "liq" }] }),
          text: X((w) => w("Aynı hacimli ve farklı maddelerden yapılmış A ve B cisimlerinin havadaki ağırlıkları sırasıyla {=GA:0} N ve {=GB:0} N'dur. A cismi dinamometreye asılıp suya tamamen batırıldığında dinamometre {=FA:0} N gösteriyor. B cismi de aynı suya aynı şekilde tamamen batırılırsa dinamometre kaç N gösterir?",
            "Bodies A and B have the same volume but are made of different materials; their weights in air are {=GA:0} N and {=GB:0} N. When A is hung from a spring scale and fully immersed in water the scale reads {=FA:0} N. What does the scale read when B is fully immersed in the same water in the same way, in N?",
            "Die Körper A und B haben dasselbe Volumen, bestehen aber aus verschiedenen Stoffen; ihre Gewichte in Luft betragen {=GA:0} N und {=GB:0} N. Hängt A am Kraftmesser vollständig im Wasser, zeigt dieser {=FA:0} N. Was zeigt der Kraftmesser, wenn B ebenso vollständig in dasselbe Wasser getaucht wird, in N?")),
          steps: X((w) => [
            w("Kaldırma kuvveti yalnız batan hacme ve sıvıya bağlıdır; A için B_k = {=GA:0} − {=FA:0} = {=GA-FA:0} N olur ve aynı hacimli B için de aynıdır.", "The buoyant force depends only on the submerged volume and the liquid; for A it is {=GA:0} − {=FA:0} = {=GA-FA:0} N, and the same for B of equal volume.", "Der Auftrieb hängt nur vom eingetauchten Volumen und der Flüssigkeit ab; für A beträgt er {=GA:0} − {=FA:0} = {=GA-FA:0} N und ist für B gleichen Volumens derselbe."),
            w("B için okuma = {=GB:0} − {=GA-FA:0} = {=FB:0} N.", "Reading for B = {=GB:0} − {=GA-FA:0} = {=FB:0} N.", "Anzeige für B = {=GB:0} − {=GA-FA:0} = {=FB:0} N.")]),
        },
        { // k3 hacim isteniyor (iki sıvıda okuma farkı)
          vars: { ...B, dx: { values: [1.2, 1.5, 1.8] }, Fx: "G - dx * V / 100" },
          unit: U("cm³"), decimals: 0, answer: "V",
          distractors: ["100 * (Fw - Fx)", "100 * (Fw - Fx) / dx", "100 * (Fw - Fx) / (dx + 1)", "10 * (Fw - Fx) / (dx - 1)", "100 * Fx / dx"],
          figure: (v, f) => dinFig(f, { sah: [{ et: FC(f, "su", "water", "Wasser"), okuma: f.n(r2(v.Fw)) + " N", sivi: "liq" }, { et: FC(f, "gliserin", "glycerin", "Glyzerin") + ", d = " + f.n(v.dx), okuma: f.n(r2(v.Fx)) + " N", sivi: "liq3" }] }),
          text: X((w) => w("Dinamometreye asılı bir cisim suya tamamen batırıldığında {=Fw:1} N, özkütlesi {dx} g/cm³ olan bir sıvıya tamamen batırıldığında {=Fx:1} N gösteriyor. Cismin hacmi kaç cm³'tür? (d_su = 1 g/cm³, g = 10 m/s²)",
            "A body hung from a spring scale reads {=Fw:1} N when fully immersed in water and {=Fx:1} N when fully immersed in a liquid of density {dx} g/cm³. What is the volume of the body, in cm³? (d_water = 1 g/cm³, g = 10 m/s²)",
            "Ein an einem Kraftmesser hängender Körper zeigt vollständig in Wasser getaucht {=Fw:1} N und vollständig in einer Flüssigkeit der Dichte {dx} g/cm³ getaucht {=Fx:1} N. Wie groß ist das Volumen des Körpers, in cm³? (d_Wasser = 1 g/cm³, g = 10 m/s²)")),
          steps: X((w) => [
            w("Okuma farkı, kaldırma kuvvetlerinin farkıdır: Fw − Fx = (d_x − d_su) · V · g = {=Fw-Fx:2} N.", "The difference of readings equals the difference of buoyant forces: Fw − Fx = (d_x − d_water) · V · g = {=Fw-Fx:2} N.", "Der Anzeigeunterschied ist der Auftriebsunterschied: Fw − Fx = (d_x − d_Wasser) · V · g = {=Fw-Fx:2} N."),
            w("V = {=Fw-Fx:2} / (({dx} − 1) · 1000 · 10) m³ = {V} cm³ (1 g/cm³ = 1000 kg/m³).", "V = {=Fw-Fx:2} / (({dx} − 1) · 1000 · 10) m³ = {V} cm³ (1 g/cm³ = 1000 kg/m³).", "V = {=Fw-Fx:2} / (({dx} − 1) · 1000 · 10) m³ = {V} cm³ (1 g/cm³ = 1000 kg/m³)."),
          ]),
        },
        { // k4 terazi + dinamometre birlikte: ağırlık
          vars: { V: { values: [200, 400] }, dc: { values: [2, 3] }, dl: { values: [0.8, 1.0, 1.2] }, M0: { values: [500, 600] }, G: "dc * V / 100", F: "G - dl * V / 100", M1: "M0 + dl * V" },
          unit: U("N"), decimals: 1, answer: "G",
          distractors: ["F", "F + (M1 - M0) / 100", "F + (M1 - M0) / 1000", "F + M1 / 100", "F - (M1 - M0) / 100"],
          figure: (v, f) => {
            const s = f.svg(340, 200), X0 = 30, W = 130, BY = 70, BH = 90, YB = BY + BH, cx = X0 + W / 2, cy = 120, ch = 30;
            s.add(f.kapSivi(X0, BY, W, BH, 58, { kind: "beher", cls: v.dl === 1 ? "liq" : v.dl < 1 ? "liq2" : "liq3" }), f.dinamometre(cx, 4, f.n(r2(v.F)) + " N", { uz: cy - ch / 2 - 64 }), f.cisimSekli(cx, cy, 30, ch, "blok", {}), f.terazi(X0, YB, W, f.n(v.M1) + " g"));
            s.add(f.text(X0 + W + 14, 90, FC(f, "önce: ", "before: ", "vorher: ") + f.n(v.M0) + " g", { a: "start", halo: true }), f.text(X0 + W + 14, 110, "d = " + f.n(v.dl) + " g/cm³", { a: "start", halo: true }), f.text(X0 + W + 14, 130, FC(f, "G = ?", "W = ?", "G = ?"), { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Özkütlesi {dl} g/cm³ olan bir sıvıyla dolu kap terazinin üzerinde duruyor ve terazi {M0} g gösteriyor (kap + sıvı). Bir dinamometreye asılı cisim, kaba değmeden sıvıya tamamen batırılıyor; dinamometre {=F:1} N, terazi {M1} g gösteriyor. Cismin havadaki ağırlığı kaç N'dur? (g = 10 m/s²)",
            "A vessel filled with a liquid of density {dl} g/cm³ stands on a balance reading {M0} g (vessel + liquid). A body hung from a spring scale is fully immersed in the liquid without touching the vessel; the spring scale reads {=F:1} N and the balance reads {M1} g. What is the weight of the body in air, in N? (g = 10 m/s²)",
            "Ein mit einer Flüssigkeit der Dichte {dl} g/cm³ gefülltes Gefäß steht auf einer Waage, die {M0} g anzeigt (Gefäß + Flüssigkeit). Ein am Kraftmesser hängender Körper wird, ohne das Gefäß zu berühren, vollständig in die Flüssigkeit getaucht; der Kraftmesser zeigt {=F:1} N, die Waage {M1} g. Wie groß ist das Gewicht des Körpers in Luft, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Terazideki artış, cismin sıvıya uyguladığı tepki kuvvetinin (= kaldırma kuvveti) kütle karşılığıdır: {M1} − {M0} = {=M1-M0:0} g → kaldırma kuvveti {=(M1-M0)/100:1} N.", "The increase on the balance is the mass equivalent of the force the body exerts on the liquid (= buoyant force): {M1} − {M0} = {=M1-M0:0} g → buoyant force {=(M1-M0)/100:1} N.", "Die Zunahme der Waage ist das Massenäquivalent der Kraft des Körpers auf die Flüssigkeit (= Auftrieb): {M1} − {M0} = {=M1-M0:0} g → Auftrieb {=(M1-M0)/100:1} N."),
            w("Ağırlık = dinamometre + kaldırma = {=F:1} + {=(M1-M0)/100:1} = {=G:1} N.", "Weight = spring scale + buoyancy = {=F:1} + {=(M1-M0)/100:1} = {=G:1} N.", "Gewicht = Kraftmesser + Auftrieb = {=F:1} + {=(M1-M0)/100:1} = {=G:1} N.")]),
        },
        { // k5 yarısı batık okuma → tam batık okuma
          vars: { V: { values: [200, 400, 500] }, dc: { values: [2.5, 3, 4] }, dl: { values: [0.8, 1.0, 1.2] }, G: "dc * V / 100", Fh: "G - dl * V / 200", Ft: "G - dl * V / 100" },
          unit: U("N"), decimals: 1, answer: "Ft",
          distractors: ["Fh", "Fh - (G - Fh)", "G - 2 * Fh", "Fh / 2", "G - Fh"],
          figure: (v, f) => dinFig(f, { sah: [{ et: FC(f, "yarısı batık", "half immersed", "halb eingetaucht"), okuma: f.n(r2(v.Fh)) + " N", sivi: "liq", yar: true }, { et: FC(f, "tamamen batık", "fully immersed", "ganz eingetaucht"), okuma: "?", sivi: "liq" }], w: 36, h: 36 }),
          text: X((w) => w("Ağırlığı {=G:1} N olan bir cisim dinamometreye asılıp hacminin yarısı bir sıvıya batırıldığında dinamometre {=Fh:1} N gösteriyor. Cisim aynı sıvıya tamamen batırılırsa (kaba ve dibe değmeden) dinamometre kaç N gösterir?",
            "A body of weight {=G:1} N hangs from a spring scale; when half of its volume is immersed in a liquid, the scale reads {=Fh:1} N. What does the scale read when the body is fully immersed in the same liquid (without touching the vessel or its bottom), in N?",
            "Ein Körper vom Gewicht {=G:1} N hängt an einem Kraftmesser; ist die Hälfte seines Volumens in eine Flüssigkeit getaucht, zeigt der Kraftmesser {=Fh:1} N. Was zeigt er, wenn der Körper vollständig in dieselbe Flüssigkeit getaucht ist (ohne Gefäß oder Boden zu berühren), in N?")),
          steps: X((w) => [
            w("Yarı batıkken kaldırma kuvveti: B/2 = {=G:1} − {=Fh:1} = {=G-Fh:2} N.", "Buoyant force when half immersed: B/2 = {=G:1} − {=Fh:1} = {=G-Fh:2} N.", "Auftrieb bei halber Eintauchtiefe: B/2 = {=G:1} − {=Fh:1} = {=G-Fh:2} N."),
            w("Tamamen batıkken kaldırma kuvveti iki katına çıkar: B = {=2*(G-Fh):2} N. Okuma = {=G:1} − {=2*(G-Fh):2} = {=Ft:1} N.", "When fully immersed the buoyant force doubles: B = {=2*(G-Fh):2} N. Reading = {=G:1} − {=2*(G-Fh):2} = {=Ft:1} N.", "Bei vollständigem Eintauchen verdoppelt sich der Auftrieb: B = {=2*(G-Fh):2} N. Anzeige = {=G:1} − {=2*(G-Fh):2} = {=Ft:1} N."),
          ]),
        },
      ],
    });
  }

  // ======================= 3) gaz balonu =======================
  {
    // hava 1,2 kg/m³; helyum ≈ 0,2; hidrojen ≈ 0,1; sıcak hava ≈ 0,9 kg/m³
    function balonFig(f, o) {
      const s = f.svg(340, 220), rx = 4.4 * Math.cbrt(o.V), ry = 1.2 * rx, cx = o.cx || 120, cy = 12 + ry, yG = 208;
      const ip = o.yer ? yG - (cy + ry) : (o.ip || 30);
      s.add(f.balonSekli(cx, cy, rx, ry, { ip, sepet: !!o.sepet, et: o.gaz }));
      if (o.yer) s.add(f.ground(cx - 70, cx + 70, yG));
      (o.not || []).forEach(([t, x, y]) => s.add(f.text(x, y, t, { a: "start", halo: true })));
      if (o.olcekWarn) s.add(f.text(336, 210, OLCEKSIZ(f), { cls: "mut", size: 11, a: "end" }));
      if (o.ok) s.add(f.vektorOk(cx + rx + 30, cy + 10, cx + rx + 30, cy - 36, o.ok, { off: 18 }));
      return s;
    }
    const B3 = (V, ex) => ({ V: { values: V }, ...ex });
    QB.add({
      id: "fiz10-kaldirma-balon-yuk-orta", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
      aile: "aile35-balon", unit: U("kg"), decimals: 0,
      scenarios: [
        { // k1 helyum balonu: taşıyabileceği en büyük yük
          vars: B3([100, 200, 400], { mb: { values: [20, 30, 50] } }), answer: "V - mb",
          distractors: ["1.2 * V - mb", "V + mb", "V - 2 * mb", "V", "(V - mb) / 2"],
          figure: (v, f) => balonFig(f, { V: v.V, gaz: "He", sepet: true, cx: 110, not: [["V = " + f.n(v.V) + " m³", 200, 40], ["m = " + f.n(v.mb) + " kg", 200, 60]] }),
          text: X((w) => w("Hacmi {V} m³ olan bir reklam balonu helyumla (özkütlesi yaklaşık 0,2 kg/m³) dolduruluyor; balonun kabuğunun ve sepetinin toplam kütlesi {mb} kg'dır. Havanın özkütlesi 1,2 kg/m³ olduğuna göre balon, kendisi dışında en çok kaç kg yük kaldırıp havada asılı kalabilir? (g = 10 m/s²)",
            "An advertising balloon of volume {V} m³ is filled with helium (density about 0.2 kg/m³); the envelope and basket together have a mass of {mb} kg. The air density is 1.2 kg/m³. What is the greatest load, in kg, that the balloon can lift besides itself and still hover? (g = 10 m/s²)",
            "Ein Werbeballon mit {V} m³ Volumen ist mit Helium gefüllt (Dichte etwa 0,2 kg/m³); Hülle und Korb haben zusammen {mb} kg Masse. Die Luftdichte beträgt 1,2 kg/m³. Welche größte Last in kg kann der Ballon außer sich selbst tragen und noch schweben? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kaldırma kuvvetinin kütle karşılığı: 1,2 · {V} = {=1.2*V:0} kg. Helyumun kütlesi 0,2 · {V} = {=0.2*V:0} kg.", "Mass equivalent of the buoyant force: 1.2 · {V} = {=1.2*V:0} kg. Mass of the helium: 0.2 · {V} = {=0.2*V:0} kg.", "Massenäquivalent des Auftriebs: 1,2 · {V} = {=1.2*V:0} kg. Masse des Heliums: 0,2 · {V} = {=0.2*V:0} kg."),
            w("Askıda kalma: {=1.2*V:0} = {=0.2*V:0} + {mb} + m_yük ⇒ m_yük = {=V-mb:0} kg.", "Hovering: {=1.2*V:0} = {=0.2*V:0} + {mb} + m_load ⇒ m_load = {=V-mb:0} kg.", "Schweben: {=1.2*V:0} = {=0.2*V:0} + {mb} + m_Last ⇒ m_Last = {=V-mb:0} kg."),
          ]),
        },
        { // k2 sıcak hava balonu
          vars: B3([1000, 1500, 2000], { mb: { values: [150, 200, 250] } }), answer: "0.3 * V - mb",
          distractors: ["1.2 * V - mb", "0.9 * V - mb", "0.3 * V + mb", "0.3 * V", "0.3 * V - mb / 2"],
          figure: (v, f) => balonFig(f, { V: v.V, gaz: FC(f, "sıcak hava", "hot air", "Heißluft"), sepet: true, cx: 120, not: [["V = " + f.n(v.V) + " m³", 220, 44], [FC(f, "kabuk + sepet", "envelope + basket", "Hülle + Korb") + ":", 220, 64], ["m = " + f.n(v.mb) + " kg", 220, 82]] }),
          text: X((w) => w("Hacmi {V} m³ olan bir sıcak hava balonunun içindeki havanın özkütlesi 0,9 kg/m³, dışarıdaki havanın özkütlesi 1,2 kg/m³'tür. Balonun zarfı ve sepetinin toplam kütlesi {mb} kg'dır. Balon, yolcular ve yükler için en çok kaç kg kütle taşıyarak havada asılı kalabilir? (g = 10 m/s²)",
            "The air inside a hot-air balloon of volume {V} m³ has a density of 0.9 kg/m³; the outside air has 1.2 kg/m³. The envelope and basket together have a mass of {mb} kg. What is the greatest mass of passengers and cargo, in kg, that the balloon can carry while hovering? (g = 10 m/s²)",
            "Die Luft in einem Heißluftballon mit {V} m³ Volumen hat 0,9 kg/m³, die Außenluft 1,2 kg/m³. Hülle und Korb haben zusammen {mb} kg Masse. Welche größte Masse an Passagieren und Fracht in kg kann der Ballon tragen und dabei schweben? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kaldırma, dışarıdaki havanın yerini alan ağırlığına eşittir; içerideki sıcak havanın ağırlığı da yükü artırır: net kaldırma kütlesi (1,2 − 0,9) · {V} = {=0.3*V:0} kg.", "The buoyant force equals the weight of the displaced outside air; the weight of the hot air inside counts against it: net lifting mass (1.2 − 0.9) · {V} = {=0.3*V:0} kg.", "Der Auftrieb ist das Gewicht der verdrängten Außenluft; das Gewicht der Heißluft innen wirkt dagegen: Netto-Hubmasse (1,2 − 0,9) · {V} = {=0.3*V:0} kg."),
            w("Taşınabilir kütle: {=0.3*V:0} − {mb} = {=0.3*V-mb:0} kg.", "Carriable mass: {=0.3*V:0} − {mb} = {=0.3*V-mb:0} kg.", "Tragbare Masse: {=0.3*V:0} − {mb} = {=0.3*V-mb:0} kg."),
          ]),
        },
        { // k3 hidrojen: gerekli hacim
          vars: { V: { values: [100, 200, 300] }, mb: "V / 10", my: "1.1 * V - mb" }, unit: U("m³"), answer: "V",
          distractors: ["my + mb", "(my + mb) / 1.2", "my / 1.1", "(my + mb) / 0.1", "(my - mb) / 1.1"],
          figure: (v, f) => balonFig(f, { olcekWarn: true, V: 200, gaz: "H₂", sepet: true, cx: 110, not: [[FC(f, "kabuk + sepet", "envelope + basket", "Hülle + Korb") + ":", 200, 44], ["m = " + f.n(v.mb) + " kg", 200, 62], [FC(f, "yük", "load", "Last") + ": " + f.n(r2(v.my)) + " kg", 200, 80], ["V = ?", 200, 100]] }),
          text: X((w) => w("Kabuk ve sepetinin kütlesi {mb} kg olan bir balon hidrojenle (özkütlesi yaklaşık 0,1 kg/m³) doldurulacak ve sepetteki {=my:0} kg'lık yükle birlikte havada asılı kalacaktır. Havanın özkütlesi 1,2 kg/m³ ise balonun en az kaç m³ hacimli olması gerekir? (g = 10 m/s²)",
            "A balloon whose envelope and basket have a mass of {mb} kg is to be filled with hydrogen (density about 0.1 kg/m³) and, together with a {=my:0} kg load in the basket, to hover in the air. The air density is 1.2 kg/m³. What is the minimum volume of the balloon, in m³? (g = 10 m/s²)",
            "Ein Ballon, dessen Hülle und Korb {mb} kg wiegen, soll mit Wasserstoff (Dichte etwa 0,1 kg/m³) gefüllt werden und mit einer {=my:0} kg schweren Last im Korb in der Luft schweben. Die Luftdichte beträgt 1,2 kg/m³. Welches Volumen muss der Ballon mindestens haben, in m³? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Askıda kalma için kaldırma = toplam ağırlık: 1,2 V = 0,1 V + {mb} + {=my:0}.", "Hovering needs buoyancy = total weight: 1.2 V = 0.1 V + {mb} + {=my:0}.", "Zum Schweben gilt Auftrieb = Gesamtgewicht: 1,2 V = 0,1 V + {mb} + {=my:0}."),
            w("1,1 V = {=mb+my:0} ⇒ V = {V} m³.", "1.1 V = {=mb+my:0} ⇒ V = {V} m³.", "1,1 V = {=mb+my:0} ⇒ V = {V} m³.")]),
        },
        { // k4 ipe bağlı balon, gerilme
          vars: { V: { values: [20, 30, 40, 50] }, mb: { values: [5, 8, 10, 12] } }, unit: U("N"), answer: "10 * (V - mb)",
          distractors: ["10 * V", "10 * (V + mb)", "10 * (V - 2 * mb)", "10 * (V - mb) / 2", "12 * (V - mb)"],
          figure: (v, f) => balonFig(f, { V: v.V, gaz: "He", yer: true, cx: 120, not: [["V = " + f.n(v.V) + " m³", 200, 40], [FC(f, "kabuk", "envelope", "Hülle") + ": " + f.n(v.mb) + " kg", 200, 60], ["T = ?", 130, 160]] }),
          text: X((w) => w("Hacmi {V} m³ olan bir helyum balonu (helyumun özkütlesi yaklaşık 0,2 kg/m³, kabuğun kütlesi {mb} kg) yere sabitlenmiş bir iple tutuluyor ve ip düşey, gergin durumda dengededir. Havanın özkütlesi 1,2 kg/m³ olduğuna göre ipteki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
            "A helium balloon of volume {V} m³ (helium density about 0.2 kg/m³, envelope mass {mb} kg) is held by a vertical taut string tied to the ground and is in equilibrium. The air density is 1.2 kg/m³. What is the tension in the string, in N? (g = 10 m/s²)",
            "Ein Heliumballon mit {V} m³ Volumen (Heliumdichte etwa 0,2 kg/m³, Hüllenmasse {mb} kg) wird von einer senkrechten, gespannten, am Boden befestigten Schnur gehalten und ist im Gleichgewicht. Die Luftdichte beträgt 1,2 kg/m³. Wie groß ist die Zugkraft in der Schnur, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yukarı: kaldırma 1,2 · {V} · 10 = {=12*V:0} N. Aşağı: helyum 0,2 · {V} · 10 = {=2*V:0} N ve kabuk {=10*mb:0} N.", "Up: buoyancy 1.2 · {V} · 10 = {=12*V:0} N. Down: helium 0.2 · {V} · 10 = {=2*V:0} N and envelope {=10*mb:0} N.", "Aufwärts: Auftrieb 1,2 · {V} · 10 = {=12*V:0} N. Abwärts: Helium 0,2 · {V} · 10 = {=2*V:0} N und Hülle {=10*mb:0} N."),
            w("Denge: T = {=12*V:0} − {=2*V:0} − {=10*mb:0} = {=10*(V-mb):0} N.", "Equilibrium: T = {=12*V:0} − {=2*V:0} − {=10*mb:0} = {=10*(V-mb):0} N.", "Gleichgewicht: T = {=12*V:0} − {=2*V:0} − {=10*mb:0} = {=10*(V-mb):0} N.")]),
        },
        { // k5 ip koptu, ilk ivme
          vars: { i: { values: [1, 2, 3, 4, 5] }, V: "pick(i, 100, 100, 200, 150, 200)", mb: "pick(i, 60, 80, 160, 90, 120)" },
          unit: U("m/s²"), decimals: 1, answer: "10 * (V - mb) / (0.2 * V + mb)",
          distractors: ["10 * (V - mb) / mb", "10 * (V - mb) / (V + mb)", "10 * (1.2 * V - mb) / (1.2 * V + mb)", "10 * V / (0.2 * V + mb)", "(V - mb) / (0.2 * V + mb)"],
          figure: (v, f) => balonFig(f, { V: v.V, gaz: "He", cx: 110, ip: 24, ok: "a = ?", not: [["V = " + f.n(v.V) + " m³", 200, 70], [FC(f, "kabuk", "envelope", "Hülle") + ": " + f.n(v.mb) + " kg", 200, 90]] }),
          text: X((w) => w("Hacmi {V} m³ olan, helyum (yaklaşık 0,2 kg/m³) dolu bir balonun kabuğunun kütlesi {mb} kg'dır. Yerden bırakılan balon serbest kaldığı ilk anda hava direncinin ve ipin etkisi olmadan yükselmeye başlıyor. Havanın özkütlesi 1,2 kg/m³ ise balonun ilk ivmesi kaç m/s²'dir? (Hareket eden kütle olarak yalnız kabuk + helyum alınız; g = 10 m/s²)",
            "A balloon of volume {V} m³ filled with helium (about 0.2 kg/m³) has an envelope of mass {mb} kg. At the instant it is released it starts to rise, with no air drag and no string. The air density is 1.2 kg/m³. What is the initial acceleration of the balloon, in m/s²? (Take only envelope + helium as the moving mass; g = 10 m/s²)",
            "Ein mit Helium (etwa 0,2 kg/m³) gefüllter Ballon mit {V} m³ Volumen hat eine Hülle der Masse {mb} kg. Im Moment des Loslassens steigt er auf, ohne Luftwiderstand und ohne Schnur. Die Luftdichte beträgt 1,2 kg/m³. Wie groß ist die Anfangsbeschleunigung des Ballons, in m/s²? (Als bewegte Masse nur Hülle + Helium; g = 10 m/s²)")),
          steps: X((w) => [
            w("Net kuvvet: kaldırma − ağırlık = (1,2 · {V} − 0,2 · {V} − {mb}) · 10 = {=10*(V-mb):0} N.", "Net force: buoyancy − weight = (1.2 · {V} − 0.2 · {V} − {mb}) · 10 = {=10*(V-mb):0} N.", "Nettokraft: Auftrieb − Gewicht = (1,2 · {V} − 0,2 · {V} − {mb}) · 10 = {=10*(V-mb):0} N."),
            w("Hareket eden kütle m = 0,2 · {V} + {mb} = {=0.2*V+mb:0} kg ⇒ a = {=10*(V-mb):0} / {=0.2*V+mb:0} = {=10*(V-mb)/(0.2*V+mb):1} m/s².", "Moving mass m = 0.2 · {V} + {mb} = {=0.2*V+mb:0} kg ⇒ a = {=10*(V-mb):0} / {=0.2*V+mb:0} = {=10*(V-mb)/(0.2*V+mb):1} m/s².", "Bewegte Masse m = 0,2 · {V} + {mb} = {=0.2*V+mb:0} kg ⇒ a = {=10*(V-mb):0} / {=0.2*V+mb:0} = {=10*(V-mb)/(0.2*V+mb):1} m/s².")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
