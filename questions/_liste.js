// Kalıp dosyalarının TEK listesi (sıra önemli: yardımcılar önce, sonra kalıplar; buildExam seçimi bu sıraya bağlı).
// Dört sayfa (index, sorular, ogretmen, hesap) bu dosyayı figures.js'ten hemen sonra yükler.
// Yeni kalıp dosyası yalnız buraya eklenir; HTML'e satır eklenmez (tools/iskelet.js bunu kendisi yapar).
(function (g) {
  "use strict";
  const LISTE = [
    "_maarif.js",
    "_mufredat.js",
    "_mufredat-matematik.js",
    "_surum.js",
    "_ortak.js",
    "fizik.js",
    "fizik-madde.js",
    "fizik-hareket.js",
    "fizik-elektrik-optik.js",
    "fizik-maarif.js",
    "fizik-mekanik-ek.js",
    "fizik-ek2.js",
    "fizik-12-v12p1.js",
    "fizik-isi-abc.js",
    "fizik-dalga-abc.js",
    "fizik-isi-grafik.js",
    "fizik-optik-abc.js",
    "fizik-elektrostatik-abc.js",
    "fizik-cembersel-abc.js",
    "fizik-atis-abc.js",
    "fizik-momentum-abc.js",
    "fizik-enerji-abc.js",
    "fizik-elektrikalan-abc.js",
    "fizik-vektor-abc.js",
    "fizik-12-v12p2.js",
    "fizik-isi-gel2.js",
    "fizik-optik-gel2.js",
    "fizik-dalga-gel2.js",
    "fizik-acik-k1011.js",
    "fizik-cembersel-gel2.js",
    "fizik-basinc-gel.js",
    "fizik-kaldirma-gel.js",
    "fizik-madde-gel.js",
    "fizik-madde-gel3.js",
    "fizik-bilim-gel.js",
    "fizik-bilim-gel3.js",
    "fizik-enerji-tablo.js",
    "fizik-hareket-grafik-yargi.js",
    "fizik-optik-isin-ayna.js",
    "fizik-elektrik-reosta.js",
    "fizik-ayt-ac-sigac.js",
    "fizik-dalga-yansima-yargi.js",
    "fizik-kutlecekim-gel.js",
    "fizik-bhh-gel.js",
    "fizik-atom-gel.js",
    "fizik-modern-gel.js",
    "fizik-tork-gel.js",
    "fizik-manyetizma-gel.js",
    "fizik-elektrikalan-gel2.js",
    "fizik-elektrik-gel2.js",
    "fizik-elektrostatik-gel2.js",
    "fizik-momentum-gel2.js",
    "fizik-yazili.js",
    "fizik-ayt.js",
    "fizik-tyt-ek.js",
    "fizik-ayt-ek.js",
    "fizik-hareket-kavram.js",
    "fizik-kuvvet-temel.js",
    "fizik-kuvvet-k9p1.js",
    "fizik-kuvvet9-k1011.js",
    "fizik-vektor12-k1011.js",
    "fizik-vektor-dogrultu.js",
    "fizik-akis-kesit.js",
    "fizik-isi-aktarim.js",
    "fizik-acik9-k1011.js",
    "fizik-genlesme-tyt.js",
    "fizik-termometre-tyt.js",
    "fizik-manyetizma-tyt.js",
    "fizik-gaz-basinci.js",
    "fizik-bilim-kariyer.js",
    "fizik-hareket-gozlem.js",
    "fizik-vektor-gel9.js",
    "fizik-akiskan-isi-gel9.js",
    "fizik-hareket-ivme10.js",
    "fizik-elektrik-gel10.js",
    "fizik-dalga-gel10.js",
    "fizik-enerji-donusum10.js",
    "fizik-kuvvet-tyt-gel.js",
    "fizik-kuvvet-k9p2.js",
    "fizik-manyetizma-tyt-gel.js",
    "fizik-elektrostatik-tyt-gel.js",
    "fizik-elektrostatik-aile1.js",
    "fizik-aile2.js",
    "fizik-optik-tyt-gel.js",
    "fizik-hareket-sayidogrusu-tyt.js",
    "fizik-dalga-ayt.js",
    "fizik-enerji-makine-ayt.js",
    "fizik-donme-ayt.js",
    "fizik-elektrik-ayt.js",
    "fizik-cekim-bhh-ayt.js",
    "fizik-modern-ayt.js",
    "fizik-mekanik-ayt.js",
    "ornekler.js",
    "cozumler.js",
    "fizik-momentum-yeni.js",
    "fizik-aile3.js",
    "fizik-aile6.js",
    "fizik-aile7.js",
    "fizik-hareket-aile8.js",
    "fizik-vektor-aile8.js",
    "fizik-tork-aile5.js",
    "fizik-momentum-aile5.js",
    "fizik-aile4.js",
    "fizik-aile9.js",
    "fizik-kutlecekim-yeni.js",
    "fizik-atis-yeni.js",
    "fizik-elektrostatik-aile11.js",
    "fizik-momentum-aile11.js",
    "fizik-aile12.js",
    "fizik-aile13-tork.js",
    "fizik-aile13-bhh.js",
    "fizik-aile13-modern.js",
    "fizik-aile13-atom.js",
    "fizik-aile14.js",
    "fizik-aile15-bhh.js",
    "fizik-aile15-modern.js",
    "fizik-aile15-cembersel.js",
    "fizik-aile15-tork.js",
    "fizik-aile16-kaldirma.js",
    "fizik-aile16-basinc.js",
    "fizik-vektor-k14.js",
    "fizik-kaldirma-k14.js",
    "fizik-aile18-sarkac.js",
    "fizik-aile18-dusey-yay.js",
    "fizik-aile18-batma.js",
    "fizik-aile18-tork-destek.js",
    "fizik-aile18-tork-cubuk.js",
    "fizik-aile18-tork-merdiven.js",
    "fizik-momentum-aile22.js",
    "fizik-vektor-aile22.js",
    "fizik-kuvvet-aile23.js",
    "fizik-basinc-aile23.js",
    "fizik-elektrik-aile23.js",
    "fizik-basinc-aile24.js",
    "fizik-kuvvet-aile24.js",
    "fizik-madde-aile24.js",
    "fizik-kaldirma-aile24.js",
    "fizik-vektor-aile25.js",
    "fizik-hareket-aile25.js",
    "fizik-basinc-aile25.js",
    "fizik-basinc-aile26.js",
    "fizik-kuvvet-aile26.js",
    "fizik-enerji-aile26.js",
    "fizik-hareket-aile26.js",
    "fizik-elektrik-aile27.js",
    "fizik-kaldirma-aile27.js",
    "fizik-elektrostatik-aile96.js",
    "fizik-atis-aile96.js",
    "fizik-kuvvet-aile96.js",
    "fizik-optik-aile97.js",
    "fizik-hareket-aile97.js",
    "fizik-madde-aile97.js",
    "fizik-basinc-aile98.js",
    "fizik-kaldirma-aile98.js",
    "fizik-bilim-aile98.js",
    "fizik-kuvvet-aile99.js",
    "fizik-elektrik-aile99.js",
    "fizik-enerji-aile99.js",
    "fizik-optik-aile105.js",
    "fizik-manyetizma-aile106.js",
    "fizik-elektrostatik-aile27.js",
    "fizik-p31.js",
    "fizik-p32.js",
    "fizik-vektor-aile36.js",
    "fizik-atis-aile36.js",
    "fizik-manyetizma-aile36.js",
    "fizik-enerji-aile28.js",
    "fizik-momentum-aile28.js",
    "fizik-tork-aile28.js",
    "fizik-vektor-aile28.js",
    "fizik-manyetizma-aile28.js",
    "fizik-elektrostatik-aile28.js",
    "fizik-hareket-aile29.js",
    "fizik-elektrostatik-aile29.js",
    "fizik-kaldirma-aile29.js",
    "fizik-hareket-aile30.js",
    "fizik-kuvvet-aile30.js",
    "fizik-vektor-aile30.js",
    "fizik-vektor-k11p3.js",
    "fizik-manyetizma-k11p3.js",
    "fizik-manyetizma-aile30.js",
    "fizik-optik-aile30.js",
    "fizik-elektrikalan-aile30.js",
    "fizik-tork-aile32.js",
    "fizik-enerji-aile32.js",
    "fizik-basinc-aile31.js",
    "fizik-kaldirma-aile31.js",
    "fizik-optik-aile31.js",
    "fizik-bilim-aile31.js",
    "fizik-atom-aile39-12.js",
    "fizik-modern-aile39-12.js",
    "fizik-kutlecekim-aile39-12.js",
    "fizik-dalga-aile38-12.js",
    "fizik-kutlecekim-aile38-12.js",
    "fizik-momentum-aile38-12.js",
    "fizik-atom-aile37-12.js",
    "fizik-modern-aile37-12.js",
    "fizik-bhh-aile37-12.js",
    "fizik-tork-aile37-12.js",
    "fizik-kuvvet-aile42.js",
    "fizik-kuvvet9-aile42.js",
    "fizik-enerji-aile42.js",
    "fizik-atis-aile42.js",
    "fizik-basinc-aile41.js",
    "fizik-momentum-aile41.js",
    "fizik-optik-aile41.js",
    "fizik-madde-aile41.js",
    "fizik-elektrik-aile40.js",
    "fizik-elektrikalan-aile40.js",
    "fizik-elektrikalan-k11p2.js",
    "fizik-elektrikalan-k1011.js",
    "fizik-manyetizma-k11p2.js",
    "fizik-isi-aile40.js",
    "fizik-hareket-aile40.js",
    "fizik-dalga-aile39.js",
    "fizik-tork-aile39.js",
    "fizik-enerji-aile39.js",
    "fizik-kuvvet-aile39.js",
    "fizik-momentum-aile38.js",
    "fizik-enerji-aile103.js",
    "fizik-hareket-aile103.js",
    "fizik-hareket-aile38.js",
    "fizik-elektrostatik-aile38.js",
    "fizik-basinc-aile38.js",
    "fizik-kaldirma-aile37.js",
    "fizik-vektor-aile37.js",
    "fizik-enerji-aile37.js",
    "fizik-enerji-e12p1.js",
    "fizik-dalga-aile37.js",
    "fizik-atis-aile37.js",
    "fizik-basinc-aile37.js",
    "fizik-hareket-aile35.js",
    "fizik-hareket-k11p1.js",
    "fizik-hareket-k1011.js",
    "fizik-enerji-k11p1.js",
    "fizik-kaldirma-aile35.js",
    "fizik-vektor-aile35.js",
    "fizik-dalga-aile35.js",
    "fizik-dalga-aile33.js",
    "fizik-kutlecekim-aile33.js",
    "fizik-bhh-aile33.js",
    "fizik-dalga-aile47.js",
    "fizik-manyetizma-aile47.js",
    "fizik-hareket-aile48.js",
    "fizik-isi-aile48.js",
    "fizik-kaldirma-aile102.js",
    "fizik-basinc-aile102.js",
    "fizik-elektrostatik-aile102.js",
    "fizik-hareket-aile102.js",
    "fizik-kaldirma-aile44.js",
    "fizik-bilim-aile44.js",
    "fizik-basinc-aile44.js",
    "fizik-elektrostatik-aile44.js",
    "fizik-elektrik-aile44.js",
    "fizik-manyetizma-aile43.js",
    "fizik-dalga-aile43.js",
    "fizik-hareket-aile43.js",
    "fizik-elektrik-aile104.js",
    "fizik-kaldirma-aile104.js",
    "fizik-elektrostatik-aile104.js",
    "fizik-optik-aile47.js",
    "fizik-optik-k1011.js",
    "fizik-elektrikalan-aile47.js",
    "fizik-vektor-aile47.js",
    "fizik-kuvvet-aile48.js",
    "fizik-madde-aile48.js",
    "fizik-vektor-aile48.js",
    "fizik-basinc-aile48.js",
    "fizik-elektrostatik-aile100.js",
    "fizik-vektor-aile100.js",
    "fizik-enerji-aile100.js",
    "fizik-dalga-aile100.js",
    "fizik-isi-aile100.js",
    "fizik-bilim-aile100.js",
    "fizik-vektor-aile45.js",
    "fizik-manyetizma-aile45.js",
    "fizik-bilim-aile45.js",
    "fizik-basinc-aile45.js",
    "fizik-atis-aile46.js",
    "fizik-elektrostatik-aile46.js",
    "fizik-hareket-aile46.js",
    "fizik-momentum-aile46.js",
    "fizik-tork-aile46.js",
    "fizik-enerji-aile46.js",
    "fizik-elektrostatik-aile49.js",
    "fizik-kuvvet-aile49.js",
    "fizik-momentum-aile49.js",
    "fizik-tork-aile49.js",
    "fizik-atis-aile50.js",
    "fizik-manyetizma-aile50.js",
    "fizik-vektor-aile50.js",
    "fizik-tork-aile50.js",
    "fizik-kuvvet-aile50.js",
    "fizik-atis-aile51.js",
    "fizik-elektrostatik-aile51.js",
    "fizik-elektrostatik-k1011.js",
    "fizik-enerji-aile51.js",
    "fizik-hareket-aile52.js",
    "fizik-momentum-aile52.js",
    "fizik-tork-aile52.js",
    "fizik-kaldirma-aile101.js",
    "fizik-vektor-aile101.js",
    "fizik-basinc-aile101.js",
    "fizik-manyetizma-aile101.js",
    "fizik-elektrik-aile101.js",
    "fizik-bilim-ht2.js",
    "fizik-hareket-ht2.js",
    "fizik-isi-ht2.js",
    "fizik-kaldirma-ht2.js",
    "fizik-atom-aile46-12.js",
    "fizik-bhh-aile46-12.js",
    "fizik-cembersel-aile46-12.js",
    "fizik-dalga-aile46-12.js",
    "fizik-kutlecekim-aile46-12.js",
    "fizik-momentum-aile46-12.js",
    "fizik-modern-aile46-12.js",
    "fizik-tork-aile46-12.js",
    "fizik-bhh-aile45-12.js",
    "fizik-modern-aile45-12.js",
    "fizik-tork-aile45-12.js",
    "fizik-cembersel-aile45-12.js",
    "fizik-kutlecekim-aile45-12.js",
    "fizik-momentum-aile45-12.js",
    "fizik-atom-aile45-12.js",
    "fizik-atom-aile44-12.js",
    "fizik-dalga-aile44-12.js",
    "fizik-momentum-aile44-12.js",
    "fizik-kutlecekim-aile44-12.js",
    "fizik-bhh-aile44-12.js",
    "fizik-cembersel-aile43-12.js",
    "fizik-tork-aile43-12.js",
    "fizik-kutlecekim-aile43-12.js",
    "fizik-bhh-aile42-12.js",
    "fizik-dalga-aile42-12.js",
    "fizik-modern-aile42-12.js",
    "fizik-momentum-aile42-12.js",
    "fizik-atom-aile41-12.js",
    "fizik-bhh-aile41-12.js",
    "fizik-modern-aile41-12.js",
    "fizik-tork-aile41-12.js",
    "fizik-momentum-aile41-12.js",
    "fizik-atom-aile40-12.js",
    "fizik-bhh-aile40-12.js",
    "fizik-cembersel-aile40-12.js",
    "fizik-kutlecekim-aile40-12.js",
    "fizik-momentum-aile40-12.js",
    "fizik-momentum-aile34.js",
    "fizik-cembersel-aile34.js",
    "fizik-dalga-aile34.js",
    "fizik-cembersel-aile35.js",
    "fizik-kutlecekim-aile35.js",
    "fizik-momentum-aile35.js",
    "fizik-tork-aile35.js",
    "fizik-9-k9p3.js",
    "fizik-bilim-k1011.js",
    "fizik-bilim-ht1.js",
    "fizik-vektor-ht1.js",
    "fizik-elektrostatik-ht1.js",
    "fizik-hareket-ht1.js",
    "fizik-basinc-ht1.js",
    "matematik-sayilar.js",
    "matematik-rasyonel.js",
    "matematik-problemler.js",
    "matematik-sayilar2.js",
    "matematik-problemler2.js",
    "matematik-kumeler.js",
    "matematik-fonksiyon.js",
    "matematik-rasyonel2.js",
    "matematik-cebir.js",
    "matematik-polinom.js",
    "matematik-veri.js",
    "matematik-uslu-koklu.js",
    "matematik-problemler3.js",
    "matematik-sayilar3.js",
    "matematik-kumeler2.js",
    "matematik-fonksiyon2.js",
    "matematik-geometri.js",
    "matematik-mantik.js",
    "matematik-analitik.js",
    "matematik-trigonometri.js",
    "matematik-logaritma.js",
    "matematik-diziler.js",
    "matematik-parabol.js",
    "matematik-geometri2.js",
    "matematik-geometri3.js",
    "matematik-kati.js",
    "matematik-sayma.js",
    "matematik-analiz.js",
    "matematik-sayilar4.js",
    "matematik-problemler4.js",
    "matematik-11-fonksiyon.js",
    "matematik-11-trig-ustel.js",
    "matematik-11-dortgen.js",
    "matematik-11-istatistik.js",
    "matematik-trigonometri2.js",
    "matematik-logaritma2.js",
    "matematik-analiz2.js",
    "matematik-cebir2.js",
    "matematik-trigonometri3.js",
    "matematik-analitik2.js",
    "matematik-fonksiyon3.js",
    "matematik-analiz3.js",
    "matematik-sayma2.js",
    "matematik-fonksiyon4.js",
    "matematik-geometri5.js",
    "matematik-geometri6.js",
    "matematik-diziler2.js",
    "matematik-problemler5.js",
    "matematik-yazili9.js",
    "matematik-yazili10.js",
    "matematik-yazili11.js",
    "matematik-12-cember.js",
    "matematik-12-polinom.js",
    "matematik-10-fonksiyon.js",
    "matematik-10-istatistik.js",
    "matematik-10-analitik.js",
    "matematik-kumeler3.js",
    "matematik-9-ucgen.js",
    "matematik-9-veri.js",
    "matematik-9-fonksiyon.js",
    "matematik-10-donusum.js",
    "matematik-9-sayilar.js",
    "matematik-11-olasilik.js",
    "matematik-12-grafik.js",
    "matematik-12-kati.js",
    "matematik-11-grafik.js",
    "matematik-10-koordinat.js",
    "matematik-yazili12.js",
    "matematik-9-grafik-okuma.js",
    "matematik-10-parabol-model.js",
    "matematik-12-kiris.js",
    "matematik-10-trig-uygulama.js",
    "matematik-9-algoritma.js",
    "matematik-10-cebir-model.js",
    "matematik-9-sekil-problem.js",
    "matematik-9-grafik-yon.js",
    "matematik-9-kati-yol.js",
    "matematik-9-uygulama-geometri.js",
    "fizik-12-atom.js",
    "fizik-12-dalga.js",
    "fizik-12-modern.js",
    "fizik-12-bhh.js",
    "fizik-12-cembersel.js",
    "fizik-12-vektor.js",
    "fizik-12-kutlecekim.js",
    "matematik-11-sekil.js",
    "matematik-12-sekil2.js",
    "matematik-10-kosinus-sekil.js",
    "matematik-12-turev-sekil.js",
    "matematik-10-tablo-grafik.js",
    "matematik-9-sayi-model.js",
    "matematik-9-terazi-parabol.js",
    "matematik-10-veri-olasilik.js",
    "matematik-11-bileske-boyama.js",
    "matematik-9-koklu-bolge.js",
    "matematik-9-kup-serit.js",
    "matematik-10-pascal-dizilim.js",
    "matematik-12-hiz-teget.js",
    "matematik-10-prizma-egim.js",
    "matematik-9-izgara-ebob.js",
    "matematik-11-cember-teget.js",
    "matematik-12-integral-goruntu.js",
    "matematik-9-olcek-disli.js",
    "matematik-10-benzer-mutlak.js",
    "matematik-10-pist-agirlik.js",
    "matematik-9-abakus-nokta.js",
    "matematik-10-trig-dik.js",
  ];
  g.QB_LISTE = LISTE;
  // Sınıfa göre yükleme (data-sinif) yoksa her şey yüklüdür: bu yardımcılar hemen çalışır.
  g.qbSinifYukle = (gs, fn) => fn();
  g.qbSinifHazir = () => true;
  g.qbGrupVar = (gr) => g.QB.poolFor(gr).length > 0;
  g.qbKalipVar = () => g.QB.active().length > 0;
  // qbHazir(fn): soru dosyalarının hepsi çalışınca fn'i çağırır (yüklendilerse hemen).
  g.QB_HAZIR = true;
  g.qbHazir = (fn) => (g.QB_HAZIR ? fn() : g.addEventListener("qb-hazir", fn, { once: true }));
  const sc = typeof document !== "undefined" ? document.currentScript : null;
  if (sc && sc.hasAttribute("data-sonra") && document.readyState === "loading") {
    // Sayfayı bekletmeden (ana sayfa): dosyalar yine bu sırayla çalışır (async = false) ama sayfa
    // ayrıştırılıp etkileşime açılırken arka planda iner. Bitince "qb-hazir" olayı; kullanan betik
    // qbHazir() ile bekler. Sayfanın load olayı yine dosyalar bitince gelir.
    g.QB_HAZIR = false;
    let kalan = LISTE.length;
    const bitti = () => { if (--kalan === 0) { g.QB_HAZIR = true; g.dispatchEvent(new Event("qb-hazir")); } };
    for (const f of LISTE) {
      const s = document.createElement("script");
      s.src = "questions/" + f;
      s.async = false;
      s.onload = s.onerror = bitti;
      document.head.appendChild(s);
    }
  } else if (sc && sc.hasAttribute("data-sinif") && g.QB_SINIF && g.QB && document.readyState === "loading") {
    sinifaGore(g.QB_SINIF, sc.getAttribute("data-sinif") || "qb-grade");
  } else if (typeof document !== "undefined" && document.readyState === "loading") {
    // Tarayıcıda, sayfa ayrıştırılırken: eşzamanlı <script> satırları yaz. Böylece dosyalar bu sırayla ve
    // bu dosyadan sonraki betiklerden (ui.js, app.js…) ÖNCE çalışır, eskiden HTML'de yazılı satırlar gibi.
    document.write(LISTE.map((f) => '<script src="questions/' + f + '"><\/script>').join(""));
  }
  // Sorular ve öğretmen sayfası (data-sinif[=son sınıfın saklandığı anahtar]): yalnız gereken sınıfın/sınavın dosyaları iner. Hangi dosyanın hangi
  // gruba kalıp verdiği kökteki siniflar.js'te (QB_SINIF) yazılı; haritada olmayan dosya her zaman iner.
  // Açılışta bağlantıdaki ?sinif=…, bu tarayıcıda son seçilen sınıf ve yarım kalan sınavın sınıfı yüklenir;
  // sınıfsız konu/tekrar/ad+kod bağlantısında ya da grupsuz kayıtta hepsi. Sonra seçilen sınıf
  // qbSinifYukle([g], fn) ile arka planda gelir. Sıra: kalıplar her zaman listedeki sırasına dizilir
  // (QB.templates yerinde sıralanır), böylece havuz ve sınavlar hepsi yüklenmiş gibi birebir aynıdır
  // (denetim: node tools/siniflar.js).
  function sinifaGore(MAP, gradeKey) {
    const QB = g.QB, GR = QB.GROUPS;
    const sira = new Map(LISTE.map((f, i) => [f, i]));
    const anahtar = new WeakMap();
    let say = 0;
    const add0 = QB.add;
    QB.add = function (tpl) {
      const cs = document.currentScript;
      const f = cs && cs.src ? decodeURIComponent(cs.src.split("/questions/").pop().split("?")[0]) : "";
      if (tpl && typeof tpl === "object") anahtar.set(tpl, (sira.has(f) ? sira.get(f) : LISTE.length) * 1e6 + say++);
      return add0.apply(this, arguments);
    };
    const gruplar = (f) => (Object.prototype.hasOwnProperty.call(MAP, f) ? MAP[f] : null);
    const gerek = (f, gs) => { const m = gruplar(f); return m === null || m === "*" || m.split(" ").some((x) => gs.has(x)); };
    const dosya = new Map();      // dosya → Promise (çalıştı ya da hata verdi)
    const hazirGrup = new Set();  // dosyaları çalışmış gruplar
    let hepsi = false;

    // Açılışta gerekenler
    const p = new URLSearchParams(location.search);
    const ilk = new Set();
    const urlG = p.get("sinif");
    if (GR.includes(urlG)) ilk.add(urlG);
    if (p.get("tekrar") || (!GR.includes(urlG) && (p.get("konu") || (p.get("ad") && p.get("kod"))))) hepsi = true;
    try {
      const sg = localStorage.getItem(gradeKey);
      if (GR.includes(sg)) ilk.add(sg);
      // Yarım kalan sınav yalnız sorular sayfasında (öğretmen sayfası data-sinif="qb-t-grade",
      // Hesabım data-sinif="-" verir: açılışta yalnız yardımcı dosyalar, gerekeni sayfa ister)
      const d = gradeKey === "qb-grade" ? JSON.parse(localStorage.getItem("qb-exam") || "null") : null;
      if (d && Array.isArray(d.ids) && d.ids.length) { if (GR.includes(d.group)) ilk.add(d.group); else hepsi = true; }
    } catch (e) { /* bozuk kayıt: app.js de yok sayar */ }
    const ilkDosya = LISTE.filter((f) => hepsi || gerek(f, ilk));
    // Eşzamanlı satırlar: bu dosyadan sonraki betiklerden (app.js…) önce çalışırlar
    ilkDosya.forEach((f) => dosya.set(f, Promise.resolve()));
    (hepsi ? GR : [...ilk]).forEach((x) => hazirGrup.add(x));
    document.write(ilkDosya.map((f) => '<script src="questions/' + f + '"><\/script>').join(""));

    const sirala = () => {
      const k = (t) => (anahtar.has(t) ? anahtar.get(t) : Infinity);
      QB.templates.sort((a, b) => k(a) - k(b));
    };
    // Dosyalar eklendikleri sırayla çalışır (async = false); her dosyanın sözü bir kez verilir
    const indir = (f) => {
      if (!dosya.has(f)) {
        dosya.set(f, new Promise((res) => {
          const s = document.createElement("script");
          s.src = "questions/" + f;
          s.async = false;
          s.onload = s.onerror = () => res();
          document.head.appendChild(s);
        }));
      }
      return dosya.get(f);
    };
    g.qbSinifHazir = (gr) => hazirGrup.has(gr);
    g.qbSinifYukle = (gs, fn) => {
      const ist = gs === "hepsi" ? GR.slice() : gs.filter((x) => GR.includes(x));
      if (ist.every((x) => hazirGrup.has(x))) return fn();
      const set = new Set(ist);
      const gerekli = LISTE.filter((f) => gs === "hepsi" || gerek(f, set));
      Promise.all(gerekli.map(indir)).then(() => {
        sirala();
        ist.forEach((x) => hazirGrup.add(x));
        fn();
      });
    };
    // Grubun seçili derste sorusu var mı (inmemiş dosyalar için haritadan; matematik dosyaları "matematik-" ile başlar)
    const dersOf = (f) => (/^matematik-/.test(f) ? "matematik" : "fizik");
    g.qbGrupVar = (gr) => QB.poolFor(gr).length > 0 || LISTE.some((f) => { const m = gruplar(f); return m && m !== "*" && m.split(" ").includes(gr) && dersOf(f) === QB.subject(); });
    g.qbKalipVar = () => QB.active().length > 0 || GR.some(g.qbGrupVar);
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
