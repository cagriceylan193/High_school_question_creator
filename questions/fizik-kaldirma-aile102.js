// FİZİK · kaldırma kuvveti (10. sınıf) — aile102 (#157): yüzen türdeş cismin kesilmesi (orta),
// havada tartımda havanın kaldırma kuvveti (zor), sıvı içinde ve dışında cismi taşımanın işi (zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile102.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  // ---------- Yüzen blok sahnesi: kap + sıvı + yüzen türdeş blok (ölçekli) ----------
  // p: {x (kabın sol kenarı), w (kap genişliği), H (blok boyu, cm), out (sıvı üstünde kalan, cm), hp (blok boyu px),
  //     bw (blok eni px), cls (sıvı sınıfı), sivi (sıvı adı), kes: "ust" | "alt" | "ust2", c (alttan kesilecek, cm),
  //     etH, etOut, etC (ölçü yazıları), ad (panel başlığı), tur ("tahta" | "blok")}
  const panel = (f, s, p) => {
    const y = 34, h = 150, yb = y + h, ys = y + (p.ys || 54), k = p.hp / p.H, cx = p.x + p.w / 2;
    const top = ys - p.out * k, bot = top + p.hp, x0 = cx - p.bw / 2, xr = x0 + p.bw + 14, xl = x0 - 14;
    s.add(f.kapSivi(p.x, y, p.w, h, yb - ys, { kind: "akvaryum", cls: p.cls || "liq" }));
    s.add(f.cisimSekli(cx, (top + bot) / 2, p.bw, p.hp, p.tur || "tahta", { cls: "obj" }));
    if (p.kes === "ust" || p.kes === "ust2") s.add(f.line(x0 - 10, ys, x0 + p.bw + 10, ys, "dash"));
    if (p.kes === "alt") { const yc = bot - p.c * k; s.add(f.line(x0 - 10, yc, x0 + p.bw + 10, yc, "dash")); if (p.etC) s.add(f.dimV(xl, yc, bot, "", true), f.text(xl - 8, yc - 8, p.etC, { a: "end", cls: "mut", halo: true })); }
    if (p.etOut) s.add(f.dimV(xr, top, ys, "", false), f.text(xr + 8, (top + ys) / 2, p.etOut, { a: "start", cls: "mut", halo: true }));
    // boy ölçüsü: yazı su yüzeyinin altında (çizgiye binmesin)
    if (p.etH) s.add(f.dimV(xl, top, bot, "", true), f.text(xl - 8, (ys + bot) / 2 + 6, p.etH, { a: "end", cls: "mut", halo: true }));
    if (p.sivi) s.add(f.text(p.x + p.w - 8, yb - 12, p.sivi, { a: "end", size: 11, halo: true }));
    if (p.alt) s.add(f.text(p.x + 8, yb - 12, p.alt, { a: "start", size: 11, halo: true }));
  };
  // notlar: sağ sütunda alt alta (sağa yaslı)
  const blokFig = (f, p, notlar) => {
    const s = f.svg(340, 200);
    panel(f, s, p);
    (notlar || []).forEach((t, i) => s.add(f.text(334, 40 + 20 * i, t, { a: "end", size: 12, halo: true })));
    return s;
  };
  const SU = (f) => FC(f, "su", "water", "Wasser");
  const cm = (f, x, d) => f.n(x, d) + " cm";

  // ---------- fiz10-kaldirma-kesilen-blok-orta (10 | kaldirma | orta) ----------
  QB.add({
    id: "fiz10-kaldirma-kesilen-blok-orta", subject: "fizik", topic: "kaldirma", grade: 10, level: 2,
    aile: "aile102",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 tahta blok suda: su üstündeki kısım kesilir, kalan parçanın su üstünde kalan boyu
        vars: { H: { values: [20, 25, 30, 40] }, fo: { values: [0.2, 0.4] }, a: "H * fo" },
        answer: "H * fo * (1 - fo)",
        distractors: ["H * fo", "H * fo * fo", "H * (1 - fo) * (1 - fo)", "H * (1 - 2 * fo)"],
        figure: (v, f) => blokFig(f, { x: 10, w: 190, H: v.H, out: v.a, hp: 110, bw: 50, kes: "ust", etH: cm(f, v.H), etOut: cm(f, v.a), sivi: SU(f) },
          [FC(f, "- - - kesim yeri", "- - - cut line", "- - - Schnittlinie")]),
        text: X((w) => w("Boyu {H} cm olan türdeş, dikdörtgenler prizması biçimli bir tahta blok suda şekildeki gibi dik yüzüyor ve {a} cm'lik kısmı suyun üstünde kalıyor. Bloğun suyun üstünde kalan kısmı su yüzeyi hizasından kesilip atılıyor. Kalan parça suda yine dik yüzerken kaç cm'lik kısmı suyun üstünde kalır?",
          "A uniform rectangular wooden block of height {H} cm floats upright in water as shown, with {a} cm of it above the water. The part above the water is cut off level with the water surface and thrown away. When the remaining piece again floats upright in water, how many cm of it stay above the water?",
          "Ein homogener quaderförmiger Holzblock der Höhe {H} cm schwimmt wie abgebildet aufrecht im Wasser; {a} cm ragen aus dem Wasser. Der Teil über dem Wasser wird in Höhe der Wasseroberfläche abgeschnitten und entfernt. Wie viele cm des Reststücks ragen aus dem Wasser, wenn es wieder aufrecht schwimmt?")),
        steps: X((w) => [
          w("Yüzen türdeş cisimde batan oran = d_blok/d_su: ({H} − {a})/{H} = {=1-fo} → d_blok = {=1-fo} g/cm³.", "For a floating uniform body the submerged fraction = d_block/d_water: ({H} − {a})/{H} = {=1-fo} → d_block = {=1-fo} g/cm³.", "Beim schwimmenden homogenen Körper ist der eingetauchte Anteil = d_Block/d_Wasser: ({H} − {a})/{H} = {=1-fo} → d_Block = {=1-fo} g/cm³."),
          w("Kalan parça {=H-a} cm boyunda, özkütlesi aynı; yine %{=100*(1-fo)} batar: su üstünde {=H-a}·{fo} = {=H*fo*(1-fo):1} cm.", "The remaining piece is {=H-a} cm tall with the same density; again {=100*(1-fo)}% is submerged: above water {=H-a}·{fo} = {=H*fo*(1-fo):1} cm.", "Das Reststück ist {=H-a} cm hoch und hat dieselbe Dichte; wieder sind {=100*(1-fo)} % eingetaucht: über Wasser {=H-a}·{fo} = {=H*fo*(1-fo):1} cm.")]),
      },
      { // k2 ters: kesimden önce ve sonra su üstündeki boylar ölçülür → ilk boy
        vars: { H: { values: [20, 40, 60] }, fo: { values: [0.2, 0.25, 0.4] }, a: "H * fo", b: "H * fo * (1 - fo)" },
        answer: "H",
        distractors: ["a * a / b", "a + b", "H * (1 - fo)", "a * a / (a + b)"],
        figure: (v, f) => blokFig(f, { x: 10, w: 190, H: v.H, out: v.a, hp: 110, bw: 50, kes: "ust", etH: "? cm", etOut: cm(f, v.a), cls: "liq2", sivi: FC(f, "tuzlu su", "salt water", "Salzwasser") },
          [FC(f, "kesimden sonra", "after cutting", "nach dem Schnitt"), FC(f, "su üstünde:", "above surface:", "ragt heraus:"), cm(f, v.b, 2)]),
        text: X((w) => w("Türdeş, dikdörtgenler prizması biçimli plastik bir şamandıra bloğu tuzlu suda dik yüzerken {a} cm'lik kısmı suyun üstünde kalıyor. Bu kısım su yüzeyi hizasından kesilip atılınca kalan parça aynı tuzlu suda dik yüzüyor ve bu kez {=b:2} cm'lik kısmı suyun üstünde kalıyor. Bloğun kesilmeden önceki boyu kaç cm'dir?",
          "A uniform rectangular plastic buoy block floats upright in salt water with {a} cm of it above the surface. This part is cut off level with the surface and removed; the remaining piece floats upright in the same salt water, now with {=b:2} cm above the surface. What was the height of the block before cutting, in cm?",
          "Ein homogener quaderförmiger Kunststoff-Bojenblock schwimmt aufrecht in Salzwasser; {a} cm ragen heraus. Dieser Teil wird in Höhe der Oberfläche abgeschnitten; das Reststück schwimmt aufrecht im selben Salzwasser, jetzt ragen {=b:2} cm heraus. Wie hoch war der Block vor dem Schnitt (in cm)?")),
        steps: X((w) => [
          w("Özkütle değişmediği için su üstündeki oran iki durumda aynı: kalan parçanın boyu L ise {=b:2}/L = {a}/H, ayrıca L = H − {a}.", "The density is unchanged, so the fraction above the surface is the same: if the remaining height is L, {=b:2}/L = {a}/H, and L = H − {a}.", "Die Dichte ändert sich nicht, also ist der herausragende Anteil gleich: Ist L die Resthöhe, gilt {=b:2}/L = {a}/H und L = H − {a}."),
          w("{=b:2}·H = {a}·(H − {a}) → H·({a} − {=b:2}) = {=a*a} → H = {=a*a}/{=a-b:2} = {H} cm.", "{=b:2}·H = {a}·(H − {a}) → H·({a} − {=b:2}) = {=a*a} → H = {=a*a}/{=a-b:2} = {H} cm.", "{=b:2}·H = {a}·(H − {a}) → H·({a} − {=b:2}) = {=a*a} → H = {=a*a}/{=a-b:2} = {H} cm.")]),
      },
      { // k3 köpük levha: alttan bir tabaka kesilir, su üstünde kalan kalınlık
        vars: { H: { values: [10, 12, 20] }, fo: { values: [0.75, 0.8] }, c: { values: [2, 4] }, a: "H * fo" },
        answer: "(H - c) * fo",
        distractors: ["H * fo", "H * fo - c", "(H - c) * (1 - fo)", "H * fo + c"],
        figure: (v, f) => blokFig(f, { x: 20, w: 240, H: v.H, out: v.a, hp: 80, bw: 100, ys: 100, kes: "alt", c: v.c, tur: "blok", etOut: cm(f, v.a, 1), etC: cm(f, v.c), sivi: SU(f), alt: FC(f, "kalınlık: ", "thickness: ", "Dicke: ") + cm(f, v.H) }),
        text: X((w) => w("Kalınlığı {H} cm olan geniş, türdeş bir köpük levha suda yatay yüzüyor ve {=a:1} cm'lik kalınlığı suyun üstünde kalıyor. Levha sudan çıkarılıp alt yüzünden {c} cm kalınlığında bir tabaka kesilip atılıyor ve levha yeniden suya bırakılıyor. Levha yatay yüzerken kaç cm'lik kalınlığı suyun üstünde kalır?",
          "A wide uniform foam slab {H} cm thick floats horizontally in water with {=a:1} cm of its thickness above the water. The slab is taken out, a layer {c} cm thick is cut off its bottom face and thrown away, and the slab is put back in the water. How many cm of its thickness stay above the water while it floats horizontally?",
          "Eine breite homogene Schaumstoffplatte der Dicke {H} cm schwimmt waagerecht im Wasser; {=a:1} cm ihrer Dicke ragen heraus. Die Platte wird herausgenommen, an der Unterseite wird eine {c} cm dicke Schicht abgeschnitten, und sie wird wieder ins Wasser gelegt. Wie viele cm ihrer Dicke ragen beim waagerechten Schwimmen heraus?")),
        steps: X((w) => [
          w("Batan kalınlık {=H-a:1} cm: d_levha/d_su = {=H-a:1}/{H} = {=1-fo} → su üstündeki oran {fo}.", "Submerged thickness {=H-a:1} cm: d_slab/d_water = {=H-a:1}/{H} = {=1-fo} → fraction above water {fo}.", "Eingetauchte Dicke {=H-a:1} cm: d_Platte/d_Wasser = {=H-a:1}/{H} = {=1-fo} → herausragender Anteil {fo}."),
          w("Yeni kalınlık {=H-c} cm; oran değişmez: su üstünde {=H-c}·{fo} = {=(H-c)*fo:1} cm.", "New thickness {=H-c} cm; the fraction is unchanged: above water {=H-c}·{fo} = {=(H-c)*fo:1} cm.", "Neue Dicke {=H-c} cm; der Anteil bleibt: über Wasser {=H-c}·{fo} = {=(H-c)*fo:1} cm.")]),
      },
      { // k4 gazyağında yüzen blok: üstü kesilir, kalan parça suya konur
        vars: { H: { values: [20, 25, 40] }, fo: { values: [0.25, 0.4] }, a: "H * fo", L: "H * (1 - fo)", db: "0.8 * (1 - fo)" },
        answer: "L * (1 - db)", decimals: 2,
        distractors: ["L * fo", "H * fo", "L * db", "H * (1 - db)"],
        figure: (v, f) => blokFig(f, { x: 10, w: 190, H: v.H, out: v.a, hp: 110, bw: 50, kes: "ust", etH: cm(f, v.H), etOut: cm(f, v.a), cls: "liq2", sivi: FC(f, "gazyağı", "kerosene", "Petroleum") },
          [FC(f, "gazyağı: 0,8 g/cm³", "kerosene: 0.8 g/cm³", "Petroleum: 0,8 g/cm³"), FC(f, "kalan parça → su", "rest → water", "Rest → Wasser")]),
        text: X((w) => w("Boyu {H} cm olan türdeş, dikdörtgenler prizması biçimli bir blok, özkütlesi 0,8 g/cm³ olan gazyağında dik yüzerken {a} cm'lik kısmı sıvının üstünde kalıyor. Bloğun sıvı üstündeki kısmı kesilip atılıyor ve kalan parça su dolu ikinci kaba konuyor. Kalan parça suda dik yüzerken kaç cm'lik kısmı suyun üstünde kalır?",
          "A uniform rectangular block {H} cm tall floats upright in kerosene of density 0.8 g/cm³ with {a} cm of it above the liquid. The part above the liquid is cut off and thrown away, and the remaining piece is put into a second container filled with water. How many cm of the remaining piece stay above the water while it floats upright?",
          "Ein homogener quaderförmiger Block der Höhe {H} cm schwimmt aufrecht in Petroleum der Dichte 0,8 g/cm³; {a} cm ragen heraus. Der herausragende Teil wird abgeschnitten, und das Reststück wird in ein zweites, mit Wasser gefülltes Gefäß gelegt. Wie viele cm des Reststücks ragen beim aufrechten Schwimmen aus dem Wasser?")),
        steps: X((w) => [
          w("Gazyağında batan oran {=1-fo}: d_blok = 0,8·{=1-fo} = {=db:2} g/cm³; kalan parça {=L} cm.", "Submerged fraction in kerosene {=1-fo}: d_block = 0.8·{=1-fo} = {=db:2} g/cm³; remaining piece {=L} cm.", "Eingetauchter Anteil in Petroleum {=1-fo}: d_Block = 0,8·{=1-fo} = {=db:2} g/cm³; Reststück {=L} cm."),
          w("Suda batan oran {=db:2}/1 → su üstünde {=L}·(1 − {=db:2}) = {=L*(1-db):2} cm.", "Submerged fraction in water {=db:2}/1 → above water {=L}·(1 − {=db:2}) = {=L*(1-db):2} cm.", "Eingetauchter Anteil in Wasser {=db:2}/1 → über Wasser {=L}·(1 − {=db:2}) = {=L*(1-db):2} cm.")]),
      },
      { // k5 kesim iki kez tekrarlanır
        vars: { H: { values: [25, 50, 100] }, fo: { values: [0.4, 0.5] }, a: "H * fo" },
        answer: "H * fo * (1 - fo) * (1 - fo)", decimals: 2,
        distractors: ["H * fo * (1 - fo)", "H * fo * fo", "H * fo * fo * fo", "H * fo / 3"],
        figure: (v, f) => blokFig(f, { x: 10, w: 190, H: v.H, out: v.a, hp: 110, bw: 50, kes: "ust2", tur: "silindir", etH: cm(f, v.H), etOut: cm(f, v.a, 1), sivi: SU(f) },
          [FC(f, "kesim 2 kez", "cut twice", "zweimal schneiden")]),
        text: X((w) => w("Boyu {H} cm olan türdeş, silindir biçimli bir plastik şamandıra suda dik yüzerken {a} cm'lik kısmı suyun üstünde kalıyor. Şamandıranın suyun üstündeki kısmı su yüzeyi hizasından kesilip atılıyor; kalan parça yeniden dik yüzünce bu kez onun da suyun üstündeki kısmı aynı biçimde kesilip atılıyor. Son parça suda dik yüzerken kaç cm'lik kısmı suyun üstünde kalır?",
          "A uniform cylindrical plastic float {H} cm tall floats upright in water with {a} cm of it above the water. The part above the water is cut off level with the surface and removed; when the remaining piece floats upright again, its part above the water is cut off in the same way. How many cm of the final piece stay above the water while it floats upright?",
          "Ein homogener zylindrischer Kunststoffschwimmer der Höhe {H} cm schwimmt aufrecht im Wasser; {a} cm ragen heraus. Der Teil über dem Wasser wird in Höhe der Oberfläche abgeschnitten; schwimmt das Reststück wieder aufrecht, wird auch sein herausragender Teil auf dieselbe Weise abgeschnitten. Wie viele cm des letzten Stücks ragen beim aufrechten Schwimmen heraus?")),
        steps: X((w) => [
          w("Su üstündeki oran her parçada aynı: {a}/{H} = {fo}. Birinci kesimden sonra boy {=H*(1-fo)} cm.", "The fraction above water is the same for every piece: {a}/{H} = {fo}. After the first cut the height is {=H*(1-fo)} cm.", "Der herausragende Anteil ist bei jedem Stück gleich: {a}/{H} = {fo}. Nach dem ersten Schnitt ist die Höhe {=H*(1-fo)} cm."),
          w("İkinci kesimden sonra boy {=H*(1-fo)}·{=1-fo} = {=H*(1-fo)*(1-fo):2} cm; su üstünde {=H*(1-fo)*(1-fo):2}·{fo} = {=H*fo*(1-fo)*(1-fo):2} cm.", "After the second cut the height is {=H*(1-fo)}·{=1-fo} = {=H*(1-fo)*(1-fo):2} cm; above water {=H*(1-fo)*(1-fo):2}·{fo} = {=H*fo*(1-fo)*(1-fo):2} cm.", "Nach dem zweiten Schnitt ist die Höhe {=H*(1-fo)}·{=1-fo} = {=H*(1-fo)*(1-fo):2} cm; über Wasser {=H*(1-fo)*(1-fo):2}·{fo} = {=H*fo*(1-fo)*(1-fo):2} cm.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
