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

  // ---------- Tartım sahneleri (havanın kaldırma kuvveti) ----------
  // dijital terazi + üstünde cisim; o: {x (terazi sol x), w (kefe eni), yb (kefe üst y), ekran, cisim: (cx, yb) => svg, ad (altta yazı), fanus ("cam" | "kutu"), fEt}
  const dijital = (f, s, o) => {
    const cx = o.x + o.w / 2;
    s.add(f.terazi(o.x, o.yb, o.w, o.ekran));
    if (o.cisim) s.add(o.cisim(cx, o.yb));
    if (o.fanus === "cam") s.add(f.path(`M${o.x - 34} ${o.yb} L${o.x - 34} 60 A${o.w / 2 + 34} 40 0 0 1 ${o.x + o.w + 34} 60 L${o.x + o.w + 34} ${o.yb}`, "ln"), f.rect(cx - 6, 14, 12, 7, "obj", 2));
    if (o.fanus === "kutu") s.add(f.rect(o.x - 34, 26, o.w + 68, o.yb - 26, "ghost"));
    if (o.fEt) s.add(f.text(cx, 40, o.fEt, { halo: true }));
    if (o.ad) s.add(f.text(cx, o.yb + 46, o.ad, { cls: "mut", size: 12 }));
  };
  // ölçekli küp (kenar ∝ V^(1/3)): 1 cm = kp px
  const kup = (f, V, kp, cls, et) => (cx, yb) => { const a = Math.cbrt(V) * kp; return f.rect(cx - a / 2, yb - a, a, a, cls || "obj", 2) + (et ? f.text(cx, yb - a - 10, et, { size: 11, halo: true }) : ""); };
  // eşit kollu terazi: kefelerde sol ve sağ cisim çizicileri
  // eşit kollu (üstten kefeli) terazi: kefeler kolların uçlarındaki dikmelerin üstünde; o.sol/o.sag: (cx, kefe üstü y) => svg
  const esitKollu = (f, s, o) => {
    const xm = 150, yk = 136, L = 100, yp = 112;
    s.add(f.rect(xm - 34, 178, 68, 8, "obj", 2), f.line(xm, 178, xm, yk + 8), f.poly([[xm - 8, yk + 9], [xm + 8, yk + 9], [xm, yk]], "obj"), f.line(xm - L, yk, xm + L, yk, "ln thick"));
    [-1, 1].forEach((sg) => { const px = xm + sg * L; s.add(f.line(px, yk, px, yp + 4), f.rect(px - 40, yp, 80, 5, "obj", 2)); });
    if (o.sol) s.add(o.sol(xm - L, yp));
    if (o.sag) s.add(o.sag(xm + L, yp));
    if (o.solEt) s.add(f.text(xm - L, yk + 22, o.solEt, { cls: "mut", size: 12 }));
    if (o.sagEt) s.add(f.text(xm + L, yk + 22, o.sagEt, { cls: "mut", size: 12 }));
  };
  const notlar = (f, s, ts, x, y0) => ts.forEach((t, i) => s.add(f.text(x || 334, (y0 || 22) + 20 * i, t, { a: "end", size: 12, halo: true })));
  const RHA = "0,0012 g/cm³";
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

  // ---------- fiz10-kaldirma-havada-tartim-zor (10 | kaldirma | zor) ----------
  // Havanın özkütlesi 1,2 kg/m³ = 0,0012 g/cm³; CO₂ 2,0 kg/m³; helyum 0,18 kg/m³. Dijital terazi kefeye etkiyen kuvveti (g ile bölünmüş) gösterir.
  QB.add({
    id: "fiz10-kaldirma-havada-tartim-zor", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    aile: "aile102",
    unit: "g", decimals: 2,
    scenarios: [
      { // k1 eşit kollu terazi havada dengede: pamuk paketi ve pirinç ağırlıkların gerçek kütle farkı
        vars: { Vp: { values: [2000, 4000, 6000] }, Vd: { values: [100, 125] } },
        answer: "0.0012 * (Vp - Vd)",
        distractors: ["0.0012 * Vp", "0.0012 * (Vp + Vd)", "0.012 * (Vp - Vd)", "0.00012 * (Vp - Vd)"],
        figure: (v, f) => {
          const s = f.svg(340, 196), kp = 3;
          esitKollu(f, s, { sol: kup(f, v.Vp, kp, "obj", FC(f, "pamuk", "cotton", "Watte")), sag: (cx, yb) => { const a = Math.cbrt(v.Vd) * kp; return f.nesne("weight", cx - a / 2, yb - a - 12, a, a + 12); },
            solEt: "V = " + f.n(v.Vp) + " cm³", sagEt: "V = " + f.n(v.Vd) + " cm³" });
          notlar(f, s, [FC(f, "hava: ", "air: ", "Luft: ") + RHA]);
          return s;
        },
        text: X((w) => w("Eşit kollu hassas bir terazinin sol kefesinde hacmi {Vp} cm³ olan bir paket pamuk, sağ kefesinde toplam hacmi {Vd} cm³ olan pirinç ağırlıklar vardır ve terazi havada şekildeki gibi dengededir. Havanın özkütlesi 0,0012 g/cm³ olduğuna göre pamuk paketinin gerçek kütlesi pirinç ağırlıkların gerçek kütlesinden kaç g fazladır? (Kefeler özdeştir.)",
          "On the left pan of a sensitive equal-arm balance there is a pack of cotton of volume {Vp} cm³ and on the right pan brass weights of total volume {Vd} cm³; the balance is in equilibrium in air as shown. The density of air is 0.0012 g/cm³. By how many g does the true mass of the cotton pack exceed the true mass of the brass weights? (The pans are identical.)",
          "Auf der linken Schale einer empfindlichen gleicharmigen Balkenwaage liegt eine Packung Watte mit dem Volumen {Vp} cm³, auf der rechten Schale liegen Messinggewichte mit dem Gesamtvolumen {Vd} cm³; die Waage ist in Luft wie abgebildet im Gleichgewicht. Die Dichte der Luft ist 0,0012 g/cm³. Um wie viele g ist die wahre Masse der Watte größer als die wahre Masse der Messinggewichte? (Die Schalen sind gleich.)")),
        steps: X((w) => [
          w("Hava her cisme yerini aldığı havanın ağırlığı kadar kaldırma kuvveti uygular: pamuğa {=0.0012*Vp:2}·g, ağırlıklara {=0.0012*Vd:2}·g (kütleler g).", "Air exerts a buoyant force equal to the weight of displaced air: on the cotton {=0.0012*Vp:2}·g, on the weights {=0.0012*Vd:2}·g (masses in g).", "Die Luft übt eine Auftriebskraft gleich dem Gewicht der verdrängten Luft aus: auf die Watte {=0.0012*Vp:2}·g, auf die Gewichte {=0.0012*Vd:2}·g (Massen in g)."),
          w("Denge: m_p·g − {=0.0012*Vp:2}·g = m_a·g − {=0.0012*Vd:2}·g → m_p − m_a = {=0.0012*Vp:2} − {=0.0012*Vd:2} = {=0.0012*(Vp-Vd):2} g.", "Balance: m_c·g − {=0.0012*Vp:2}·g = m_w·g − {=0.0012*Vd:2}·g → m_c − m_w = {=0.0012*Vp:2} − {=0.0012*Vd:2} = {=0.0012*(Vp-Vd):2} g.", "Gleichgewicht: m_W·g − {=0.0012*Vp:2}·g = m_G·g − {=0.0012*Vd:2}·g → m_W − m_G = {=0.0012*Vp:2} − {=0.0012*Vd:2} = {=0.0012*(Vp-Vd):2} g.")]),
      },
      { // k2 havada ve vakum fanusunda iki okuma → cismin özkütlesi
        vars: { V: { values: [500, 1000, 2500] }, d: { values: [0.4, 0.6, 0.8] }, Mv: "d * V", Ma: "d * V - 0.0012 * V" },
        answer: "0.0012 * Mv / (Mv - Ma)", unit: "g/cm³",
        distractors: ["Mv / (Mv - Ma)", "(Mv - Ma) / (0.0012 * Mv)", "1 - 0.0012 * Mv / (Mv - Ma)", "1.2 * Mv / (Mv - Ma)"],
        figure: (v, f) => {
          const s = f.svg(340, 196), c = kup(f, v.V, 4, "obj", FC(f, "ahşap", "wood", "Holz"));
          dijital(f, s, { x: 50, w: 60, yb: 140, ekran: f.n(v.Ma, 1) + " g", cisim: c, ad: FC(f, "havada", "in air", "in Luft") });
          dijital(f, s, { x: 230, w: 60, yb: 140, ekran: f.n(v.Mv) + " g", cisim: c, fanus: "cam", ad: FC(f, "vakumda", "in vacuum", "im Vakuum") });
          return s;
        },
        text: X((w) => w("Türdeş bir ahşap blok hassas bir dijital terazide havada tartılınca terazi {=Ma:1} g gösteriyor. Aynı terazi ve blok, havası tamamen boşaltılmış bir cam fanusun içine konunca terazi {Mv} g gösteriyor. Havanın özkütlesi 0,0012 g/cm³ olduğuna göre bloğun özkütlesi kaç g/cm³'tür?",
          "A uniform wooden block weighed in air on a sensitive digital scale gives a reading of {=Ma:1} g. When the same scale and block are placed inside a glass bell jar from which all the air has been pumped out, the scale reads {Mv} g. The density of air is 0.0012 g/cm³. What is the density of the block in g/cm³?",
          "Ein homogener Holzblock wird in Luft auf einer empfindlichen Digitalwaage gewogen; sie zeigt {=Ma:1} g. Stellt man Waage und Block in eine Glasglocke, aus der die Luft vollständig abgepumpt ist, zeigt sie {Mv} g. Die Dichte der Luft ist 0,0012 g/cm³. Welche Dichte hat der Block in g/cm³?")),
        steps: X((w) => [
          w("Aradaki fark havanın kaldırma kuvvetidir: {Mv} − {=Ma:1} = {=Mv-Ma:1} g = 0,0012·V → V = {=Mv-Ma:1}/0,0012 = {V} cm³.", "The difference is the buoyancy of air: {Mv} − {=Ma:1} = {=Mv-Ma:1} g = 0.0012·V → V = {=Mv-Ma:1}/0.0012 = {V} cm³.", "Die Differenz ist der Luftauftrieb: {Mv} − {=Ma:1} = {=Mv-Ma:1} g = 0,0012·V → V = {=Mv-Ma:1}/0,0012 = {V} cm³."),
          w("Vakumdaki okuma gerçek kütledir: d = {Mv}/{V} = {d} g/cm³.", "The reading in vacuum is the true mass: d = {Mv}/{V} = {d} g/cm³.", "Die Anzeige im Vakuum ist die wahre Masse: d = {Mv}/{V} = {d} g/cm³.")]),
      },
      { // k3 havada ve CO₂ dolu bölmede iki okuma → gerçek kütle
        vars: { m: { values: [300, 450, 800] }, V: { values: [1000, 1500, 2500] }, m1: "m - 0.0012 * V", m2: "m - 0.002 * V" },
        answer: "m", decimals: 1,
        distractors: ["m1", "m1 + (m1 - m2)", "m1 + 2.5 * (m1 - m2)", "m1 - 1.5 * (m1 - m2)"],
        figure: (v, f) => {
          const s = f.svg(340, 196), c = (cx, yb) => f.rect(cx - 30, yb - 0.04 * v.V / 3 - 16, 60, 0.04 * v.V / 3 + 16, "obj", 3) + f.text(cx, yb - (0.04 * v.V / 3 + 16) / 2, FC(f, "köpük", "foam", "Schaum"), { size: 11, halo: true });
          dijital(f, s, { x: 50, w: 60, yb: 140, ekran: f.n(v.m1, 1) + " g", cisim: c, ad: FC(f, "havada", "in air", "in Luft") });
          dijital(f, s, { x: 230, w: 60, yb: 140, ekran: f.n(v.m2, 1) + " g", cisim: c, fanus: "kutu", fEt: "CO₂", ad: FC(f, "CO₂ dolu bölmede", "in a CO₂ chamber", "in CO₂-Kammer") });
          return s;
        },
        text: X((w) => w("Bir köpük ambalaj kutusu hassas bir dijital terazide havada {=m1:1} g, aynı terazi ve kutu karbon dioksit gazıyla dolu kapalı bir cam bölmenin içine konunca {=m2:1} g okunuyor. Havanın özkütlesi 0,0012 g/cm³, karbon dioksitin özkütlesi 0,0020 g/cm³ olduğuna göre kutunun gerçek kütlesi kaç g'dır? (Kutunun içi boşluksuz köpüktür.)",
          "A foam packaging box reads {=m1:1} g in air on a sensitive digital scale, and {=m2:1} g when the same scale and box are placed in a closed glass chamber filled with carbon dioxide. The density of air is 0.0012 g/cm³ and that of carbon dioxide is 0.0020 g/cm³. What is the true mass of the box in g? (The box is solid foam with no cavities.)",
          "Eine Verpackung aus Schaumstoff zeigt auf einer empfindlichen Digitalwaage in Luft {=m1:1} g; stellt man Waage und Verpackung in eine geschlossene, mit Kohlenstoffdioxid gefüllte Glaskammer, zeigt sie {=m2:1} g. Die Dichte der Luft ist 0,0012 g/cm³, die von Kohlenstoffdioxid 0,0020 g/cm³. Welche wahre Masse hat die Verpackung in g? (Sie ist massiver Schaumstoff ohne Hohlräume.)")),
        steps: X((w) => [
          w("Okumalar farkı, iki gazın kaldırma kuvvetleri farkıdır: {=m1:1} − {=m2:1} = {=m1-m2:1} g = (0,0020 − 0,0012)·V → V = {=m1-m2:1}/0,0008 = {V} cm³.", "The difference of the readings is the difference of the two buoyant forces: {=m1:1} − {=m2:1} = {=m1-m2:1} g = (0.0020 − 0.0012)·V → V = {=m1-m2:1}/0.0008 = {V} cm³.", "Die Differenz der Anzeigen ist die Differenz der Auftriebe: {=m1:1} − {=m2:1} = {=m1-m2:1} g = (0,0020 − 0,0012)·V → V = {=m1-m2:1}/0,0008 = {V} cm³."),
          w("Havada okunan = m − 0,0012·V → m = {=m1:1} + 0,0012·{V} = {=m1:1} + {=0.0012*V:1} = {m} g.", "Reading in air = m − 0.0012·V → m = {=m1:1} + 0.0012·{V} = {=m1:1} + {=0.0012*V:1} = {m} g.", "Anzeige in Luft = m − 0,0012·V → m = {=m1:1} + 0,0012·{V} = {=m1:1} + {=0.0012*V:1} = {m} g.")]),
      },
      { // k4 top şişirilir: okuma artışı ile içeri basılan havanın kütlesi
        vars: { m1: { values: [410, 420, 430] }, V: { values: [4000, 5000] }, di: { values: [2, 3] }, m2: "m1 + di * V / 1000 - 0.0012 * V" },
        answer: "m2 - m1 + 0.0012 * V", decimals: 1,
        distractors: ["m2 - m1", "0.0012 * V", "m2 - m1 + 0.0006 * V", "m2 - m1 + 0.0024 * V"],
        figure: (v, f) => {
          const s = f.svg(340, 196), R = Math.cbrt(v.V * 3 / (4 * Math.PI)) * 3.4;
          dijital(f, s, { x: 50, w: 60, yb: 140, ekran: f.n(v.m1) + " g", cisim: (cx, yb) => f.path(`M${cx - 34} ${yb} Q${cx - 26} ${yb - 14} ${cx} ${yb - 12} Q${cx + 28} ${yb - 16} ${cx + 34} ${yb} Z`, "obj"), ad: FC(f, "boş (buruşuk)", "empty (flat)", "leer (schlaff)") });
          dijital(f, s, { x: 230, w: 60, yb: 140, ekran: f.n(v.m2, 1) + " g", cisim: (cx, yb) => f.circle(cx, yb - R, R) + f.text(cx, yb - 2 * R - 10, "V = " + f.n(v.V) + " cm³", { size: 11, halo: true }), ad: FC(f, "şişirilmiş", "inflated", "aufgepumpt") });
          notlar(f, s, [FC(f, "hava: ", "air: ", "Luft: ") + RHA]);
          return s;
        },
        text: X((w) => w("Havası tamamen boşaltılmış buruşuk bir futbol topu hassas bir dijital terazide {m1} g gösteriyor (buruşuk topun hacmi ihmal edilecek). Top pompayla şişirilip dış hacmi {V} cm³ olunca terazi {=m2:1} g gösteriyor. Havanın özkütlesi 0,0012 g/cm³ olduğuna göre topun içine basılan havanın kütlesi kaç g'dır?",
          "A completely deflated, flat football reads {m1} g on a sensitive digital scale (neglect the volume of the flat ball). After it is pumped up to an outer volume of {V} cm³, the scale reads {=m2:1} g. The density of air is 0.0012 g/cm³. What is the mass of the air pumped into the ball, in g?",
          "Ein völlig luftleerer, schlaffer Fußball zeigt auf einer empfindlichen Digitalwaage {m1} g (das Volumen des schlaffen Balls wird vernachlässigt). Nachdem er auf ein Außenvolumen von {V} cm³ aufgepumpt ist, zeigt die Waage {=m2:1} g. Die Dichte der Luft ist 0,0012 g/cm³. Welche Masse hat die hineingepumpte Luft in g?")),
        steps: X((w) => [
          w("Şişen top {V} cm³ dış havanın yerini alır: kaldırma kuvveti 0,0012·{V} = {=0.0012*V:1} g'lık ağırlığa eşittir; bu, okumayı azaltır.", "The inflated ball displaces {V} cm³ of outside air: the buoyant force equals the weight of 0.0012·{V} = {=0.0012*V:1} g, which lowers the reading.", "Der aufgepumpte Ball verdrängt {V} cm³ Außenluft: Der Auftrieb entspricht dem Gewicht von 0,0012·{V} = {=0.0012*V:1} g und verringert die Anzeige."),
          w("Okuma artışı = m_hava − {=0.0012*V:1} → m_hava = ({=m2:1} − {m1}) + {=0.0012*V:1} = {=m2-m1+0.0012*V:1} g.", "Increase of reading = m_air − {=0.0012*V:1} → m_air = ({=m2:1} − {m1}) + {=0.0012*V:1} = {=m2-m1+0.0012*V:1} g.", "Zunahme der Anzeige = m_Luft − {=0.0012*V:1} → m_Luft = ({=m2:1} − {m1}) + {=0.0012*V:1} = {=m2-m1+0.0012*V:1} g.")]),
      },
      { // k5 helyum balonu bağlı yük terazide → balonun hacmi
        vars: { V: { values: [10, 15, 20] }, M: { values: [30, 40, 50] }, mz: { values: [3, 4] }, R: "M + mz - 1.02 * V" },
        answer: "V", unit: "L", decimals: 1,
        distractors: ["(M + mz - R) / 1.2", "M + mz - R", "(M - R) / 1.02", "(M + mz + R) / 1.02"],
        figure: (v, f) => {
          const s = f.svg(340, 196), rb = 18 + v.V * 0.9;
          dijital(f, s, { x: 60, w: 60, yb: 150, ekran: f.n(v.R, 1) + " g", cisim: (cx, yb) => f.rect(cx - 13, yb - 22, 26, 22, "obj", 2) + f.line(cx, yb - 22, cx, yb - 50) + f.balonSekli(cx, yb - 56 - rb * 1.1, rb, rb * 1.1, { et: "He" }) });
          notlar(f, s, [FC(f, "yük: ", "load: ", "Last: ") + f.n(v.M) + " g", FC(f, "zar + ip: ", "skin + string: ", "Hülle + Schnur: ") + f.n(v.mz) + " g", FC(f, "hava: 1,2 g/L", "air: 1.2 g/L", "Luft: 1,2 g/L"), FC(f, "helyum: 0,18 g/L", "helium: 0.18 g/L", "Helium: 0,18 g/L")], 334, 40);
          return s;
        },
        text: X((w) => w("Kütlesi {M} g olan küçük bir kutu, helyumla şişirilmiş bir balonun ipine bağlanıp hassas bir dijital terazinin kefesine konuyor; kutu kefede duruyor ve ip gergin. Balonun zarı ile ipin toplam kütlesi {mz} g, terazinin gösterdiği değer {=R:1} g'dır. Havanın özkütlesi 1,2 g/L, helyumun özkütlesi 0,18 g/L olduğuna göre balonun hacmi kaç L'dir?",
          "A small box of mass {M} g is tied to the string of a helium balloon and placed on the pan of a sensitive digital scale; the box rests on the pan and the string is taut. The skin of the balloon and the string together have a mass of {mz} g, and the scale reads {=R:1} g. The density of air is 1.2 g/L and that of helium 0.18 g/L. What is the volume of the balloon in L?",
          "Eine kleine Schachtel der Masse {M} g wird an die Schnur eines mit Helium gefüllten Ballons gebunden und auf die Schale einer empfindlichen Digitalwaage gestellt; die Schachtel steht auf der Schale, die Schnur ist gespannt. Ballonhülle und Schnur haben zusammen die Masse {mz} g, die Waage zeigt {=R:1} g. Die Dichte der Luft ist 1,2 g/L, die von Helium 0,18 g/L. Welches Volumen hat der Ballon in L?")),
        steps: X((w) => [
          w("Sistemin toplam kütlesi {M} + {mz} + 0,18·V; havanın kaldırma kuvveti 1,2·V (g cinsinden). Okuma = {=M+mz} + 0,18·V − 1,2·V = {=M+mz} − 1,02·V.", "Total mass of the system {M} + {mz} + 0.18·V; buoyancy of air 1.2·V (in g). Reading = {=M+mz} + 0.18·V − 1.2·V = {=M+mz} − 1.02·V.", "Gesamtmasse {M} + {mz} + 0,18·V; Luftauftrieb 1,2·V (in g). Anzeige = {=M+mz} + 0,18·V − 1,2·V = {=M+mz} − 1,02·V."),
          w("{=R:1} = {=M+mz} − 1,02·V → V = ({=M+mz} − {=R:1})/1,02 = {V} L.", "{=R:1} = {=M+mz} − 1.02·V → V = ({=M+mz} − {=R:1})/1.02 = {V} L.", "{=R:1} = {=M+mz} − 1,02·V → V = ({=M+mz} − {=R:1})/1,02 = {V} L.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
