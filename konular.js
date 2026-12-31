// Ana sayfa: konu kartları [konu, bağlantıdaki sınıf] ve örnek sorular [kalıp, dosya].
// ELLE DÜZENLEME: node tools/siniflar.js --yaz üretir; check.js güncelliğini denetler. Kullanan: home.js.
(function (g) {
  "use strict";
  g.QB_ANA = {
    konular: [["bilim","9"],["madde","tyt"],["basinc","9"],["kaldirma","9"],["isi","9"],["hareket","10"],["kuvvet","11"],["enerji","12"],["elektrostatik","11"],["elektrik","10"],["optik","11"],["dalga","12"],["vektor","9"],["atis","11"],["momentum","12"],["tork","12"],["elektrikalan","11"],["manyetizma","11"],["cembersel","11"],["bhh","ayt"],["modern","12"],["kutlecekim","ayt"],["atom","12"],["mat-sayilar","tyt"],["mat-rasyonel","tyt"],["mat-problemler","tyt"],["mat-mutlak","9"],["mat-kumeler","9"],["mat-fonksiyon","10"],["mat-olasilik","10"],["mat-cebir","9"],["mat-polinom","12"],["mat-veri","9"],["mat-geometri","tyt"],["mat-mantik","9"],["mat-analitik","10"],["mat-trigonometri","10"],["mat-logaritma","11"],["mat-diziler","12"],["mat-kati","12"],["mat-analiz","12"]],
    ornek: {"fizik":[["fiz-hareket-vt-alan","fizik-hareket.js"],["fiz-elektrik-paralel","fizik-elektrik-optik.js"],["fiz-kuvvet-iki-blok","fizik-hareket.js"],["fiz12-momentum-pt-grafik-net-kuvvet","fizik-momentum-gel2.js"],["fiz-optik-golge","fizik-elektrik-optik.js"],["fiz-dalga-yay","fizik-elektrik-optik.js"]],"matematik":[["mat-tyt-cember-daire","matematik-geometri2.js"],["mat-12-integral-ortalama","matematik-12-artan-ortalama-yaklasim.js"],["mat-10-carkifelek","matematik-10-veri-olasilik.js"],["mat-11-dogru-eksen-ucgen","matematik-11-dogru-cember-eksen-devre.js"],["mat-9-venn-uc","matematik-10-veri-olasilik.js"],["mat-9-ucgen-dis-aci","matematik-9-dis-aci-komite-alan.js"]]},
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
