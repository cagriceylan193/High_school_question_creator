/*
 * PDF yardımcıları (laboratuvar raporu için)
 * -----------------------------------------
 * Sitenin pdf.js dosyasından yalnız laboratuvarın kullandığı parçalar alındı:
 *   QBPDF.ensureLib()  pdfmake kütüphanesini (vendor/pdfmake) ilk indirmede yükler
 *   QBPDF.slug(s)      dosya adı için güvenli parça
 * Raporun kendisi lab/core.js içinde hazırlanır.
 */
(function () {
  "use strict";
  const here = document.currentScript ? document.currentScript.src : location.href;
  const BASE = new URL("vendor/pdfmake/", here).href;

  let loading = null;
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("Yüklenemedi: " + src));
      document.head.append(s);
    });
  }
  function ensureLib() {
    if (window.pdfMake && window.pdfMake.vfs && window.pdfMake.vfs["Roboto-Regular.ttf"]) return Promise.resolve();
    if (!loading) {
      loading = loadScript(BASE + "pdfmake.min.js").then(() => loadScript(BASE + "vfs_fonts.js"));
      loading.catch(() => { loading = null; });
    }
    return loading;
  }

  // Dosya adı için güvenli parça: "Ayşe Yılmaz" → "ayse-yilmaz"
  function slug(s) {
    const map = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", ä: "a", ß: "ss" };
    return String(s || "").toLocaleLowerCase("tr-TR").replace(/[çğıöşüäß]/g, (c) => map[c] || c)
      .normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "sinav";
  }

  window.QBPDF = { slug, ensureLib };
})();
