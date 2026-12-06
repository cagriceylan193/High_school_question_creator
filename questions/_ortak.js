// Ortak kalıp yardımcıları (aile kalıpları ve tools/iskelet.js iskeletleri kullanır). Şablon kaydetmez; yalnız QB.ORTAK tanımlar.
// Soru dosyaları: const { X, FC, add } = QB.ORTAK;   (yükleme sırası: _surum.js'ten sonra, soru dosyalarından önce)
(function () {
  "use strict";
  const tr3 = (a) => a, en3 = (a, b) => b, de3 = (a, b, c) => c;
  // X(w => ...): w(tr, en, de) ile üç dilli metin (ya da dizi) üretir; fn(w, dil) ikinci argüman olarak dil alır
  const X = (fn) => ({ tr: fn(tr3, "tr"), en: fn(en3, "en"), de: fn(de3, "de") });
  // şekil içi üç dilli metin: FC(f, tr, en, de)
  const FC = (f, tr, en, de) => f.t({ tr, en, de });
  // {tr, en, de} nesnesi
  const L3 = (tr, en, de) => ({ tr, en, de });
  // konu/sınıf varsayılanlı kayıt: add(topic, grade, kalıp) ya da ekleyici = ekleyici("fizik")(...)
  const add = (topic, grade, t) => QB.add({ subject: "fizik", topic, grade, ...t });
  // iki değerli (0/1) değişken tanımları: flags("a1", "a2")
  const flags = (...n) => Object.fromEntries(n.map((k) => [k, { values: [0, 1] }]));
  // a == 0 → "pozitif (+)" iddiası; S (±1) gerçek işaret → iddia doğru mu (1/0)
  const sgn = (a, S) => `if(${a} == if(${S} == 1, 0, 1), 1, 0)`;
  // Yanılgı: tek yargıyı ters değerlendirmek (boş küme çıkarsa yanındaki yargıyı doğru saymak). statements kalıplarının lures'ı.
  const flipLures = () => [1, 2, 3].map((k) => [1, 2, 3].map((j) => {
    if (j === k) return `1 - tr${j}`;
    const o = 6 - k - j;
    return j === (k % 3) + 1 ? `if(tr${k} == 1 and tr${j} + tr${o} == 0, 1, tr${j})` : `tr${j}`;
  }));

  // yatay yay + kütle (genlik varsa hayalet kütle ve A ölçüsü)
  function yatayFig(f, o) {
    const s = f.svg(340, 122);
    s.add(f.yatayYay({ xW: 24, yZ: 84, xc: o.A ? 200 : 160, bw: 46, bh: 28, tur: o.tur, ad: o.ad, zemin: o.zemin || "plain", xEnd: 322, xO: 160, adO: "x = 0", A: o.A ? 40 : 0, adA: o.adA || "A" }));
    if (o.k) s.add(f.text(92, 48, o.k, { halo: true }));
    return s;
  }

  // yalıtkan ayaklı iletken küreler: [{x, q ("+"/"−"/""/"?"), lab (alt yazı), et (ad)}], o: {tel, dokun, zemin (kürenin dizini)}
  const KURE_R = 28, KURE_Y = 55;
  function kureFig(f, items, o = {}) {
    const R = KURE_R, Y = KURE_Y;
    const s = f.svg(340, o.birlikte ? 176 : 140);
    items.forEach((k) => s.add(f.yukluKure(k.x, Y, R, k.q, { et: k.et, ayak: 22 }), f.text(k.x, 128, k.lab)));
    if (o.birlikte) s.add(f.dimH(items[0].x - R, items[items.length - 1].x + R, 160, FC(f, "aynı anda", "at the same time", "gleichzeitig")));
    if (o.tel) s.add(f.line(items[0].x + R, Y, items[1].x - R, Y), f.text((items[0].x + items[1].x) / 2, Y - 8, FC(f, "tel", "wire", "Draht"), { cls: "mut" }));
    if (o.zemin !== undefined) {
      const k = items[o.zemin], gx = k.x + R + 22;
      s.add(f.polyline([[k.x + R, Y], [gx, Y], [gx, 100]]), f.ground(gx - 14, gx + 14, 100));
    }
    return s;
  }

  // elektroskop şekli (topuz merkezi (x, ESY); çubuk: yukluCubuk)
  const ESY = 30, ESX = 250;
  function eskFig(f, o) {
    const s = f.svg(340, 190);
    (o.esk || []).forEach((e) => s.add(f.elektroskop(e.x, ESY, e.o || {})));
    (o.rods || []).forEach((r) => s.add(f.yukluCubuk(r.x, r.y || ESY, r.L, r.q, { sap: r.sap === undefined ? 30 : r.sap, et: r.et })));
    if (o.zemin) s.add(f.polyline([[o.zemin + 9, ESY], [o.zemin + 60, ESY], [o.zemin + 60, 64]]), f.ground(o.zemin + 46, o.zemin + 74, 64));
    if (o.tel) s.add(f.line(o.tel[0], ESY, o.tel[1], ESY));
    if (o.cap) s.add(f.text(170, 182, o.cap, { cls: "mut" }));
    return s;
  }

  QB.ORTAK = { X, FC, L3, add, flags, sgn, flipLures, yatayFig, kureFig, KURE_R, KURE_Y, eskFig, ESY, ESX };
})();
