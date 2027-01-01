#!/usr/bin/env node
// Tarayıcıda uçtan uca deneme (isteğe bağlı; CI'da çalışmaz, Playwright gerektirir):
//   npm install -g playwright && npx playwright install chromium
//   node tools/e2e.js
// Siteyi kendi küçük sunucusuyla açar ve şunları dener:
//   1) Her sayfa masaüstü (1280 px) ve telefonda (iPhone SE 320 px, iPhone 13 390 px) konsol hatası
//      vermeden açılıyor, yatay kaydırma yok.
//   1a) 9 sayfa × 3 dil × açık/koyu tema: konsol hatası yok, kırık bağlantı yok, hiçbir sayfada
//       laboratuvar.html bağlantısı yok (laboratuvar ayrı klasöre taşındı).
//   1b) Laboratuvar (laboratuvar-uygulama/) kendi sunucusunda, klasör kök olarak açılır: 3 dil × 2 tema,
//       her deney 320 px'te taşmadan açılır, bir deney çalışır ve PDF raporu iner.
//   2) Öğrenci: sınıf seç → ad + kod → soruları çöz → kontrol et → PDF indir.
//   2b) Çalışma kutusu: kalemi aç, fareyle çiz, yenileyince çizim duruyor, boyutlandır, geri al/temizle,
//       çizimli sınavın PDF'i daha büyük; avuç reddi (kalemden hemen sonra parmak çizmez, 5 sn sonra çizer);
//       320 px'te taşma yok.
//   2c) Otomatik kayıt  2d) İlerleme şeridi + boş soru uyarısı  2e) Cevap tuş şeridi  2f) Süre tutucu
//   2g) "Sonra dön" işareti + sonuçtan tekrar  2h) Tek soru modu
//   2i) Erişilebilirlik: rubrikte tek kart, şık grubu adı, sekmeler, 44 px hedefler, hareket azaltma
//   2j) Okunabilirlik: düz yazı tipi + büyük boy.
//   3) Öğretmen: cevap anahtarı + öğrenci bağlantısı; siteyi daha önce kullanmış bir öğrenci
//      bağlantıyla açınca soruları anahtarla aynı mı?
//   3a) Soru sayısı: tek kalıplı konuda istenen sayı + açıklama, anahtar tutarlılığı, boş seçim mesajı,
//       birimli / binlik ayırıcılı açık uçlu cevap.
//   3c) Yazılı sınavda kısmi puan: doğru + işaret hatalı madde → 0 < puan < 100, açıklama görünür.
//   4) Tüm şablonlar 320 px genişlikte kart dışına taşmıyor.
// Dış ağ (Google yazı tipleri, Firebase) gerekmez; bu istekler yok sayılır.
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");

let pw;
try { pw = require("playwright"); } catch {
  console.log("Playwright bulunamadı; bu deneme atlandı (npm install -g playwright).");
  process.exit(0);
}
const { chromium, devices } = pw;
const ROOT = path.join(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ttf": "font/ttf", ".woff2": "font/woff2" };

const LAB_ROOT = path.join(ROOT, "laboratuvar-uygulama");
// root dışındaki dosyalar 404 verir: laboratuvar sunucusu "../" ile siteye uzanamaz
const makeServer = (root, index) => http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = path.join(root, p === "/" ? index : p);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
const server = makeServer(ROOT, "index.html");
const labServer = makeServer(LAB_ROOT, "laboratuvar.html");
const status = (url) => new Promise((resolve) => {
  http.get(url, (r) => { r.resume(); resolve(r.statusCode); }).on("error", () => resolve(0));
});

// Sayfadaki yerel bağlantı ve kaynaklar: kırık olanları ve (sitede) laboratuvar bağlantılarını bul.
// Laboratuvar uygulamasında (lab: true) kendi sayfasına bağlantı serbesttir; #deney bağlantıları
// sayfa içi öğe değil deney kimliğidir (QBL.find).
async function linkAudit(page, base, label, cache, lab) {
  const refs = await page.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll("a[href], link[href], script[src], img[src], iframe[src], form[action]")) {
      const raw = e.getAttribute("href") || e.getAttribute("src") || e.getAttribute("action");
      out.push({ raw, abs: new URL(raw, location.href).href, hashOk: raw.startsWith("#") ? raw === "#" || !!document.getElementById(decodeURIComponent(raw.slice(1))) || !!(window.QBL && QBL.find(decodeURIComponent(raw.slice(1)))) : true });
    }
    return out;
  });
  const bad = [];
  for (const r of refs) {
    if (!lab && /laboratuvar/i.test(r.raw)) bad.push(`laboratuvar bağlantısı: ${r.raw}`);
    if (!r.hashOk) bad.push(`kırık iç bağlantı: ${r.raw}`);
    if (!r.abs.startsWith(base)) continue; // dış bağlantılar (GitHub vb.) çevrim dışı denenmez
    const u = r.abs.split("#")[0].split("?")[0];
    if (!cache.has(u)) cache.set(u, await status(u));
    if (cache.get(u) !== 200) bad.push(`kırık bağlantı (${cache.get(u)}): ${r.raw}`);
  }
  if (bad.length) fail(`${label}: ${[...new Set(bad)].join(" | ")}`);
  return refs.length;
}

const failures = [];
const fail = (m) => { failures.push(m); console.log("HATA:  " + m); };
const ok = (m) => console.log("tamam: " + m);
// "Kontrol et": boş soru varsa çıkan onay penceresinde "Yine de kontrol et"e basar
async function checkExam(pg) {
  await pg.click("#checkBtn");
  const d = await pg.waitForSelector("dialog.qb-dialog[open]", { timeout: 1500 }).catch(() => null);
  if (d) await pg.click("dialog.qb-dialog [data-act=ok]");
  await pg.waitForSelector("#checkBtn[hidden]", { timeout: 5000 }).catch(() => {});
}
const IGNORE = /fonts\.(googleapis|gstatic)|apis\.google|googleapis\.com|firebase|gstatic|ERR_TUNNEL|ERR_NAME|ERR_INTERNET|net::ERR/;

function watch(page, errs) {
  page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !IGNORE.test(m.text())) errs.push("console: " + m.text()); });
}

const listen = (srv) => new Promise((resolve) => srv.listen(0, "127.0.0.1", () => resolve(`http://127.0.0.1:${srv.address().port}/`)));

(async () => {
  const BASE = await listen(server);
  const LAB = await listen(labServer);
  const browser = await chromium.launch();
  // İnternete çıkan istekleri kes (çevrim dışı okul ağı gibi)
  const block = (ctx) => ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  try {
    // 1) Sayfalar
    const PAGES = ["index", "sorular", "ogretmen", "sss", "hesap", "gizlilik", "ders", "ogretmen-bul", "istekler"];
    for (const [name, opt] of [["1280", { viewport: { width: 1280, height: 900 } }], ["320", devices["iPhone SE"]], ["390", devices["iPhone 13"]]]) {
      const ctx = await browser.newContext(opt);
      await block(ctx);
      for (const pg of PAGES) {
        const page = await ctx.newPage();
        const errs = [];
        watch(page, errs);
        await page.goto(BASE + pg + ".html");
        await page.waitForTimeout(400);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (errs.length) fail(`${pg}.html (${name} px): ${errs.join(" | ")}`);
        if (sw > 0) fail(`${pg}.html (${name} px): yatay kaydırma var (${sw} px)`);
        await page.close();
      }
      await ctx.close();
    }
    ok("sayfalar açıldı (3 ekran genişliği)");

    // 1a) 9 sayfa × 3 dil × açık/koyu tema: konsol hatası, kırık bağlantı, laboratuvar bağlantısı
    {
      const cache = new Map();
      let n = 0, links = 0;
      for (const theme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
        await block(ctx);
        await ctx.addInitScript((t) => { try { localStorage.setItem("qb-theme", t); } catch (e) {} }, theme);
        for (const pg of PAGES) for (const lang of ["tr", "en", "de"]) {
          const page = await ctx.newPage();
          const errs = [];
          watch(page, errs);
          await page.goto(BASE + pg + ".html?dil=" + lang);
          await page.waitForTimeout(300);
          const label = `${pg}.html (${lang}, ${theme})`;
          const st = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, lang: document.documentElement.lang }));
          if (st.theme !== theme || st.lang !== lang) fail(`${label}: tema/dil uygulanmadı (${JSON.stringify(st)})`);
          if (errs.length) fail(`${label}: ${errs.join(" | ")}`);
          links += await linkAudit(page, BASE, label, cache);
          n++;
          await page.close();
        }
        await ctx.close();
      }
      ok(`${n} sayfa görünümü (${PAGES.length} sayfa × 3 dil × 2 tema): konsol hatası yok, ${links} bağlantı denetlendi, laboratuvar bağlantısı yok`);
    }

    // 1b) Laboratuvar: laboratuvar-uygulama/ kendi sunucusunda (klasör kök) açılır
    {
      const cache = new Map();
      let n = 0;
      for (const theme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
        await block(ctx);
        await ctx.addInitScript((t) => { try { localStorage.setItem("qb-theme", t); } catch (e) {} }, theme);
        for (const lang of ["tr", "en", "de"]) {
          const page = await ctx.newPage();
          const errs = [];
          watch(page, errs);
          await page.goto(LAB + "laboratuvar.html?dil=" + lang);
          await page.waitForTimeout(300);
          const label = `laboratuvar-uygulama (${lang}, ${theme})`;
          const st = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, lang: document.documentElement.lang, cards: document.querySelectorAll(".lab-card").length }));
          if (st.theme !== theme || st.lang !== lang) fail(`${label}: tema/dil uygulanmadı`);
          if (st.cards !== 14) fail(`${label}: 14 deney kartı bekleniyordu, ${st.cards} var`);
          if (errs.length) fail(`${label}: ${errs.join(" | ")}`);
          await linkAudit(page, LAB, label, cache, true);
          n++;
          await page.close();
        }
        await ctx.close();
      }
      ok(`laboratuvar kendi başına açıldı (${n} görünüm: 3 dil × 2 tema, 14 deney)`);
    }
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(LAB + "laboratuvar.html");
      const links = await page.$$eval('main a[href^="#"]', (a) => a.map((x) => x.getAttribute("href")));
      for (const h of links) {
        await page.goto(LAB + "laboratuvar.html" + h);
        await page.waitForTimeout(300);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (sw > 0) fail(`laboratuvar ${h} (320 px): yatay kaydırma (${sw} px)`);
      }
      if (errs.length) fail("laboratuvar: " + errs.join(" | "));
      ok(`laboratuvar: ${links.length} deney 320 px'te açıldı`);
      await ctx.close();
    }
    // 1c) Laboratuvarda bir deney çalışır ve PDF raporu iner (Hooke yasası: k = F / Δx)
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(LAB + "laboratuvar.html?dil=tr#yay");
      await page.waitForSelector(".lab-table input.lab-in");
      await page.click("main button:has-text('+50 g')"); // düzenekte kütle ekle (sahne çalışıyor)
      await page.waitForTimeout(300);
      // Tablo: m (g) ve x (cm); her 50 g için 2,45 cm uzama → k = 0,05·9,81 / 0,0245 ≈ 20,02 N/m
      const ins = await page.$$(".lab-table >> nth=0 >> input.lab-in");
      for (let i = 0; i < 6; i++) {
        await ins[2 * i].fill(String(50 * i));
        await ins[2 * i + 1].fill((20 + 2.45 * i).toFixed(2).replace(".", ","));
      }
      await page.keyboard.press("Tab");
      await page.waitForTimeout(500);
      const res = await page.$eval(".lab-res-val", (e) => e.textContent).catch(() => "");
      const k = parseFloat((res.match(/[\d.,]+/) || [""])[0].replace(",", "."));
      const kWant = (0.05 * 9.81) / 0.0245;
      if (!(Math.abs(k - kWant) / kWant < 0.01)) fail(`laboratuvar deneyi: k = ${k} (beklenen ≈ ${kWant.toFixed(2)}), sonuç: "${res}"`);
      await page.fill("#labStudent", "Deneme Öğrenci");
      const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 30000 }), page.click("main button:has-text('Raporu PDF indir')")]);
      const file = await dl.path();
      const size = fs.statSync(file).size;
      const head = fs.readFileSync(file).subarray(0, 5).toString();
      if (head !== "%PDF-" || size < 5000) fail(`laboratuvar PDF raporu oluşmadı (${size} bayt, ${head})`);
      if (errs.length) fail("laboratuvar deneyi: " + errs.join(" | "));
      ok(`laboratuvar deneyi çalıştı (k = ${k} N/m), PDF raporu indi (${dl.suggestedFilename()}, ${size} bayt)`);
      await ctx.close();
    }
    // 2) Öğrenci akışı
    {
      const ctx = await browser.newContext({ ...devices["iPhone 13"], acceptDownloads: true });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html");
      await page.fill("#student", "Deneme Öğrenci");
      await page.click("#startForm button[type=submit]");
      if (!(await page.isVisible("#gradeErr"))) fail("öğrenci: sınıf seçilmeden başlatınca uyarı görünmedi");
      await page.click("label[for=sinif-11]");
      await page.fill("#code", "E2E-1");
      await page.fill("#count", "10");
      await page.click("#startForm button[type=submit]");
      await page.waitForSelector("#exam:not([hidden])");
      const n = await page.$$eval("#questions > li", (a) => a.length);
      if (n !== 10) fail(`öğrenci: 10 soru bekleniyordu, ${n} geldi`);
      for (const li of await page.$$("#questions > li")) {
        const c = await li.$("label.choice");
        if (c) { await c.click(); continue; }
        for (const i of await li.$$("input[type=text]")) await i.fill("1");
      }
      await checkExam(page);
      const score = await page.textContent("#score");
      if (!/\d/.test(score)) fail("öğrenci: kontrol sonrası puan görünmedi");
      const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 30000 }), page.click("#pdfBtn")]);
      const size = fs.statSync(await dl.path()).size;
      if (size < 5000) fail(`öğrenci: PDF çok küçük (${size} bayt)`);
      if (errs.length) fail("öğrenci akışı: " + errs.join(" | "));
      ok(`öğrenci akışı (${score.trim()}, PDF ${size} bayt)`);
      await ctx.close();
    }

    // 2b) Çalışma kutusu (pad.js)
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      const URL1 = BASE + "sorular.html?ad=Kalem%20Deneme&kod=KALEM-E2E&sinif=11&n=3";
      const ink = (sel) => page.$eval(sel, (c) => {
        const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
        let n = 0;
        for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
        return n;
      });
      const pdfSize = async () => {
        const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 30000 }), page.click("#pdfBtn")]);
        return fs.statSync(await dl.path()).size;
      };
      await page.goto(URL1);
      await page.waitForSelector("#exam:not([hidden]) .qpad");
      const nq = await page.$$eval("#questions > li", (a) => a.length);
      const np = await page.$$eval("#questions > li .qpad", (a) => a.length);
      if (np !== nq) fail(`kalem: ${nq} soruda ${np} çalışma kutusu var`);
      if (await page.$(".qpad canvas")) fail("kalem: tuval etkinleştirmeden önce oluşturulmuş");
      const size0 = await pdfSize();
      const pad = "#questions > li:first-child .qpad";
      const cv = pad + " canvas";
      await page.click(pad + " .qpad-pen");
      if ((await page.getAttribute(pad + " .qpad-pen", "aria-pressed")) !== "true") fail("kalem: düğme aria-pressed=true olmadı");
      if ((await page.$eval(cv, (c) => getComputedStyle(c).touchAction)) !== "none") fail("kalem: etkin tuvalde touch-action none değil");
      const toView = () => page.$eval(pad, (e) => e.scrollIntoView({ block: "center" }));
      await toView();
      const b = await page.locator(cv).boundingBox();
      await page.mouse.move(b.x + 30, b.y + 40);
      await page.mouse.down();
      for (let i = 1; i <= 25; i++) await page.mouse.move(b.x + 30 + i * 8, b.y + 40 + Math.sin(i / 3) * 30);
      await page.mouse.up();
      const ink1 = await ink(cv);
      if (!(ink1 > 50)) fail(`kalem: çizim tuvale düşmedi (${ink1} piksel)`);
      await page.waitForTimeout(400);
      const stored = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("qb-pad:") && JSON.parse(localStorage.getItem(k)).s.length).length);
      if (stored !== 1) fail(`kalem: localStorage'da 1 çizimli kutu bekleniyordu, ${stored}`);
      // Şık seçme kutuyla birlikte çalışıyor
      const choice = await page.$("#questions > li:first-child label.choice");
      if (choice) {
        await choice.click();
        if (!(await page.$eval("#questions > li:first-child label.choice input", (i) => i.checked))) fail("kalem: şık seçilemedi");
      }
      // Yenile: çizim geri gelir (kutu pasif, tuval var)
      await page.reload();
      await page.waitForSelector("#exam:not([hidden]) .qpad");
      if (!(await page.$(cv))) fail("kalem: yenileyince çizimin tuvali yok");
      else {
        const ink2 = await ink(cv);
        if (!(ink2 > 50)) fail(`kalem: yenileyince çizim kayboldu (${ink2} piksel)`);
        if ((await page.getAttribute(pad + " .qpad-pen", "aria-pressed")) !== "false") fail("kalem: yenileyince kutu pasif gelmedi");
      }
      // Boyutlandır: sağ alt tutamaç
      await toView();
      const r0 = await page.locator(pad).boundingBox();
      const g = await page.locator(pad + " .qpad-grip").boundingBox();
      await page.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
      await page.mouse.down();
      await page.mouse.move(g.x + g.width / 2 + 60, g.y + g.height / 2 + 80, { steps: 6 });
      await page.mouse.up();
      await page.waitForTimeout(100);
      const r1 = await page.locator(pad).boundingBox();
      if (!(r1.height > r0.height + 50 && r1.width > r0.width + 30)) fail(`kalem: boyutlandırma çalışmadı (${Math.round(r0.width)}×${Math.round(r0.height)} → ${Math.round(r1.width)}×${Math.round(r1.height)})`);
      if (!((await ink(cv)) > 50)) fail("kalem: boyutlandırınca çizim kayboldu");
      // PDF: çizimli sınavın PDF'i daha büyük
      const size1 = await pdfSize();
      if (size0 < 5000) fail(`kalem: çizimsiz PDF çok küçük (${size0} bayt)`);
      if (!(size1 > size0 + 500)) fail(`kalem: çizimli PDF büyümedi (${size0} → ${size1} bayt)`);
      // Geri al ve temizle
      await page.click(pad + " .qpad-pen");
      const tools = pad + " .qpad-tool";
      await page.locator(tools).nth(3).click();
      if ((await ink(cv)) !== 0) fail("kalem: temizle çizimi silmedi");
      await page.locator(tools).nth(2).click();
      if (!((await ink(cv)) > 50)) fail("kalem: temizledikten sonra geri al çizimi getirmedi");
      await page.locator(tools).nth(3).click();
      await page.waitForTimeout(400);
      const left = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("qb-pad:") && JSON.parse(localStorage.getItem(k)).s.length).length);
      if (left !== 0) fail("kalem: temizledikten sonra localStorage'da çizim kaldı");
      if (await page.evaluate(() => Object.keys(localStorage).some((k) => k.startsWith("qb-pad:") && /Kalem|KALEM-E2E/.test(k)))) fail("kalem: anahtarda öğrenci adı / kod açık yazılı");
      // Avuç reddi: kalemden hemen sonra parmak çizmez, ~5 sn sonra çizer (yapay PointerEvent)
      const strokeVia = (type, id) => page.$eval(cv, (c, [type, id]) => {
        const r = c.getBoundingClientRect();
        const ev = (name, x, y) => c.dispatchEvent(new PointerEvent(name, { bubbles: true, cancelable: true, pointerId: id, pointerType: type, isPrimary: true, button: name === "pointermove" ? -1 : 0, buttons: name === "pointerup" ? 0 : 1, pressure: name === "pointerup" ? 0 : 0.5, clientX: r.left + x, clientY: r.top + y }));
        ev("pointerdown", 40, 60);
        for (let i = 1; i <= 10; i++) ev("pointermove", 40 + i * 10, 60 + i * 4);
        ev("pointerup", 140, 100);
      }, [type, id]);
      const strokes = async () => { await page.waitForTimeout(350); return page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("qb-pad:")).reduce((a, k) => a + JSON.parse(localStorage.getItem(k)).s.length, 0)); };
      await strokeVia("pen", 41);
      const sPen = await strokes();
      await strokeVia("touch", 42);
      const sPalm = await strokes();
      await page.waitForTimeout(5200);
      await strokeVia("touch", 43);
      const sTouch = await strokes();
      if (sPen !== 1) fail(`kalem: kalemle çizgi kaydedilmedi (${sPen})`);
      if (sPalm !== sPen) fail("kalem: kalemden hemen sonra parmak/avuç çizdi");
      if (sTouch !== sPen + 1) fail("kalem: kalemden 5 sn sonra parmakla çizilemedi");
      if (errs.length) fail("kalem: " + errs.join(" | "));
      ok(`çalışma kutusu: çizim, yenileme, boyutlandırma, geri al/temizle, avuç reddi; PDF ${size0} → ${size1} bayt`);
      await ctx.close();
      // 320 px: kutu etkinken taşma yok
      const pctx = await browser.newContext(devices["iPhone SE"]);
      await block(pctx);
      const pp = await pctx.newPage();
      const perrs = [];
      watch(pp, perrs);
      await pp.goto(URL1);
      await pp.waitForSelector("#exam:not([hidden]) .qpad");
      await pp.click("#questions > li:first-child .qpad-pen");
      const over = await pp.evaluate(() => {
        const W = document.documentElement.clientWidth;
        const bad = [...document.querySelectorAll(".qpad, .qpad *")].filter((e) => e.getBoundingClientRect().right > W + 1).length;
        return { sw: document.documentElement.scrollWidth - W, bad };
      });
      if (over.sw > 0 || over.bad) fail(`kalem (320 px): taşma (${over.sw} px, ${over.bad} öğe)`);
      if (perrs.length) fail("kalem (320 px): " + perrs.join(" | "));
      if (!(over.sw > 0 || over.bad)) ok("çalışma kutusu 320 px'te taşmıyor");
      await pctx.close();
    }

    // 2c) Otomatik kayıt: cevaplar yenilemeden sonra duruyor (bağlantıyla ve formla açılan sınav),
    //     "Başka sınav" cevap varken onay soruyor, onaylanınca kayıt siliniyor.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      const firstChoice = "#questions > li label.choice";
      // Bağlantıyla açılan sınav: yenileyince aynı sorular ve işaret geri gelir
      await page.goto(BASE + "sorular.html?ad=Kayit%20Deneme&kod=KAYIT-URL&sinif=11&n=4");
      await page.waitForSelector("#exam:not([hidden])");
      const ids0 = await page.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")).ids.join(","));
      await page.locator(firstChoice).first().click();
      const picked0 = await page.$eval(firstChoice + " input", (i) => i.id);
      await page.reload();
      await page.waitForSelector("#exam:not([hidden])");
      const after = await page.evaluate((id) => ({ on: document.getElementById(id) && document.getElementById(id).checked, ids: JSON.parse(localStorage.getItem("qb-exam")).ids.join(",") }), picked0);
      if (!after.on) fail("otomatik kayıt: bağlantıyla açılan sınavda yenileyince işaret kayboldu");
      if (after.ids !== ids0) fail("otomatik kayıt: yenileyince sorular değişti");
      // Aynı ad+kod, bağlantıda farklı n: kayıt kullanılmaz, istenen sayıda temiz sınav gelir
      await page.goto(BASE + "sorular.html?ad=Kayit%20Deneme&kod=KAYIT-URL&sinif=11&n=3");
      await page.waitForSelector("#exam:not([hidden])");
      const nDiff = await page.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")).ids.length);
      if (nDiff !== 3) fail("otomatik kayıt: bağlantıdaki n=3 yok sayıldı (" + nDiff + " soru)");
      // Kontrol edilmiş kayıt varken aynı bağlantıyla girince eski sonuç değil temiz sınav açılır
      await page.locator(firstChoice).first().click();
      await page.click("#checkBtn");
      await page.click("dialog.qb-dialog [data-act=ok]");
      await page.waitForSelector("#checkBtn[hidden]", { timeout: 5000 }).catch(() => {});
      const wasChecked = await page.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")).checked);
      if (wasChecked) {
        await page.goto(BASE + "sorular.html?ad=Kayit%20Deneme&kod=KAYIT-URL&sinif=11&n=3");
        await page.waitForSelector("#exam:not([hidden])");
        const st = await page.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")).checked);
        if (st) fail("otomatik kayıt: kontrol edilmiş kayıt bağlantıyla yeniden girince eski sonuç açıldı");
      } else fail("otomatik kayıt testi: Kontrol et sonrası kayıt checked olmadı");
      // Formla açılan sınav: yenileyince "Kaldığın yerden devam et" kutusu, basınca cevaplar geri
      await page.goto(BASE + "sorular.html");
      if (await page.isVisible("#resumeBox")) {
        // bağlantılı sınav da yarımdı: önce onu sil (onay penceresi)
        await page.click("#resumeDrop");
        await page.click("dialog.qb-dialog [data-act=ok]");
      }
      if (await page.isVisible("#resumeBox")) fail("otomatik kayıt: Sil'den sonra devam kutusu kapanmadı");
      await page.fill("#student", "Kayit Form");
      await page.click("label[for=sinif-9]");
      await page.fill("#code", "KAYIT-FORM");
      await page.fill("#count", "5");
      await page.click("#startForm button[type=submit]");
      await page.waitForSelector("#exam:not([hidden])");
      await page.locator(firstChoice).first().click();
      const picked1 = await page.$eval(firstChoice + " input", (i) => i.id);
      const txt = await page.$("#questions > li .open input[type=text]");
      if (txt) await txt.fill("2,5");
      await page.waitForTimeout(400);
      await page.reload();
      await page.waitForSelector("#resumeBox:not([hidden])");
      const rtext = await page.textContent("#resumeText");
      if (!/Kayit Form/.test(rtext) || !/KAYIT-FORM/.test(rtext)) fail(`otomatik kayıt: devam kutusu metni beklenmedik: "${rtext}"`);
      await page.click("#resumeBtn");
      await page.waitForSelector("#exam:not([hidden])");
      if (!(await page.$eval("#" + picked1, (i) => i.checked))) fail("otomatik kayıt: devam edince şık işareti yok");
      if (txt && (await page.inputValue("#questions > li .open input[type=text]")) !== "2,5") fail("otomatik kayıt: devam edince yazılı cevap yok");
      // "Başka sınav": önce onay; Vazgeç → sınav açık kalır; onay → kayıt silinir
      await page.click("#newExam");
      await page.waitForSelector("dialog.qb-dialog[open]");
      await page.keyboard.press("Escape");
      if (await page.isHidden("#exam")) fail("otomatik kayıt: 'Başka sınav' onayında Esc sınavı kapattı");
      await page.click("#newExam");
      await page.click("dialog.qb-dialog [data-act=ok]");
      await page.waitForSelector("#start:not([hidden])");
      if (await page.evaluate(() => localStorage.getItem("qb-exam"))) fail("otomatik kayıt: 'Başka sınav' onayından sonra kayıt silinmedi");
      if (await page.isVisible("#resumeBox")) fail("otomatik kayıt: silinen sınav için devam kutusu çıktı");
      if (errs.length) fail("otomatik kayıt: " + errs.join(" | "));
      else ok("otomatik kayıt: yenileme sonrası cevaplar (bağlantı + form), devam kutusu, 'Başka sınav' onayı");
      await ctx.close();
    }

    // 2d) İlerleme şeridi: sayaç cevapla artar, kutucuk soruya götürür, şerit yapışkan;
    //     boş soru varken "Kontrol et" önce sorar, "Boş soruya dön" ilk boş soruya odaklar.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Serit%20Deneme&kod=SERIT-E2E&sinif=10&n=6");
      await page.waitForSelector("#exam:not([hidden])");
      const c0 = await page.textContent("#epCount");
      if (!/^0\/6/.test(c0.trim())) fail(`ilerleme şeridi: başta "0/6" bekleniyordu, "${c0}"`);
      const boxes = await page.$$eval("#epList .ep-q", (a) => a.length);
      if (boxes !== 6) fail(`ilerleme şeridi: 6 kutucuk bekleniyordu, ${boxes}`);
      await page.locator("#questions > li:first-child label.choice, #questions > li:first-child input[type=text]").first().click();
      const first = await page.$("#questions > li:first-child input[type=text]");
      if (first) await first.fill("1");
      const c1 = await page.textContent("#epCount");
      if (!/^1\/6/.test(c1.trim())) fail(`ilerleme şeridi: bir cevaptan sonra "1/6" bekleniyordu, "${c1}"`);
      if (!(await page.$eval("#epList .ep-q", (b) => b.classList.contains("is-done")))) fail("ilerleme şeridi: cevaplanan kutucuk dolu görünmüyor");
      // 5. kutucuk → 5. soru görünür ve odakta, şerit başlığın altında yapışık
      await page.click("#epList li:nth-child(5) .ep-q");
      await page.waitForTimeout(900);
      const nav = await page.evaluate(() => {
        const li = document.querySelector("#questions > li:nth-child(5)");
        const r = li.getBoundingClientRect(), bar = document.getElementById("progress").getBoundingClientRect();
        return { inView: r.top >= bar.bottom - 2 && r.top < innerHeight, focusIn: li.contains(document.activeElement), barTop: Math.round(bar.top), hdr: document.getElementById("siteHeader").getBoundingClientRect().bottom, scrolled: scrollY > 100 };
      });
      if (!nav.inView || !nav.focusIn) fail(`ilerleme şeridi: kutucuk 5. soruya götürmedi (${JSON.stringify(nav)})`);
      if (nav.scrolled && Math.abs(nav.barTop - nav.hdr) > 3) fail(`ilerleme şeridi: şerit başlığın altına yapışmadı (${JSON.stringify(nav)})`);
      // Boş soru uyarısı
      await page.click("#checkBtn");
      await page.waitForSelector("dialog.qb-dialog[open]");
      const msg = await page.textContent("dialog.qb-dialog p");
      if (!/5/.test(msg)) fail(`boş soru uyarısı: 5 boş soru bekleniyordu, "${msg}"`);
      await page.click("dialog.qb-dialog [data-act=cancel]");
      await page.waitForTimeout(700);
      const back = await page.evaluate(() => ({ checked: document.getElementById("checkBtn").hidden, focusQ: [...document.querySelectorAll("#questions > li")].findIndex((li) => li.contains(document.activeElement)) }));
      if (back.checked) fail("boş soru uyarısı: Geri dön'e rağmen kontrol edildi");
      if (back.focusQ !== 1) fail(`boş soru uyarısı: ilk boş soruya (2.) odaklanmadı (${back.focusQ + 1}.)`);
      await checkExam(page);
      const bad = await page.$$eval("#epList .ep-q.is-ok, #epList .ep-q.is-bad", (a) => a.length);
      if (bad !== 6) fail(`ilerleme şeridi: kontrolden sonra 6 kutucuk doğru/yanlış renginde olmalı, ${bad}`);
      // Dar ekran: şerit taşmıyor, kutucuklar kapalı başlıyor ve açılabiliyor
      const m = await browser.newContext(devices["iPhone SE"]);
      await block(m);
      const mp = await m.newPage();
      watch(mp, errs);
      await mp.goto(BASE + "sorular.html?ad=Serit%20Deneme&kod=SERIT-E2E&sinif=10&n=20");
      await mp.waitForSelector("#exam:not([hidden])");
      if (await mp.isVisible("#epList")) fail("ilerleme şeridi (320 px): kutucuklar varsayılan olarak kapalı olmalı");
      await mp.click("#epToggle");
      if (!(await mp.isVisible("#epList"))) fail("ilerleme şeridi (320 px): aç düğmesi çalışmadı");
      const sw = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (sw > 0) fail(`ilerleme şeridi (320 px): yatay taşma ${sw} px`);
      await m.close();
      if (errs.length) fail("ilerleme şeridi: " + errs.join(" | "));
      else ok("ilerleme şeridi: sayaç, kutucukla gezinme, yapışkan şerit, boş soru uyarısı, 320 px");
      await ctx.close();
    }

    // 2e) Cevap tuş şeridi (Ö3): sayısal kutu odaktayken çıkar, tuş imlecin yerine yazar ve cevap
    //     sayılır (puanlama okur), odak kutuda kalır; klavyeyle (Tab + ok) kullanılır; 320 px'te taşma yok.
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Tus%20Deneme&kod=TUS-E2E&sinif=10&n=20");
      await page.waitForSelector("#exam:not([hidden])");
      const inp = page.locator("#questions input[inputmode=decimal]").first();
      if (!(await inp.count())) fail("tuş şeridi: sınavda sayısal cevap kutusu yok");
      else {
        if (await page.isVisible("#keystrip")) fail("tuş şeridi: odak yokken görünmemeli");
        await inp.tap();
        await inp.type("1,6");
        if (!(await page.isVisible("#keystrip"))) fail("tuş şeridi: kutu odaktayken görünmüyor");
        await page.tap("#keystrip [data-ins='×10^']");
        await inp.type("-19");
        const v = await inp.inputValue();
        if (v !== "1,6×10^-19") fail(`tuş şeridi: "1,6×10^-19" bekleniyordu, "${v}"`);
        const st = await page.evaluate(() => ({ focus: document.activeElement && document.activeElement.inputMode, n: QB.parseAnswer(document.activeElement.value) }));
        if (st.focus !== "decimal") fail("tuş şeridi: tuşa basınca odak kutudan çıktı");
        if (Math.abs(st.n - 1.6e-19) > 1e-30) fail(`tuş şeridi: puanlama değeri okuyamadı (${st.n})`);
        if (!/^1\//.test((await page.textContent("#epCount")).trim())) fail("tuş şeridi: tuşla yazılan cevap sayılmadı");
        await page.keyboard.press("Tab");
        await page.keyboard.press("ArrowRight");
        await page.keyboard.press("ArrowRight");
        const lab = await page.evaluate(() => document.activeElement.dataset.ins);
        await page.keyboard.press("Enter");
        if (lab !== "π" || !(await inp.inputValue()).endsWith("π")) fail(`tuş şeridi: klavyeyle π yazılamadı (${lab}, ${await inp.inputValue()})`);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (sw > 0) fail(`tuş şeridi (320 px): yatay taşma ${sw} px`);
        await page.tap("#examTitle");
        if (await page.isVisible("#keystrip")) fail("tuş şeridi: odak çıkınca gizlenmedi");
      }
      if (errs.length) fail("tuş şeridi: " + errs.join(" | "));
      else ok("cevap tuş şeridi: ×10^ ve π yazıldı (dokunma + klavye), odak kutuda, puanlama okudu, 320 px");
      await ctx.close();
    }

    // 2f) Süre tutucu (Ö4): varsayılan kapalı; ?sure=6 ile kalan süre görünür, son 5 dakikada uyarı
    //     ve duyuru, yenileme süreyi sıfırlamaz, süre bitince kontrol önerilir (sahte saat).
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Sure%20Deneme&kod=SURE-E2E0&sinif=9&n=3");
      await page.waitForSelector("#exam:not([hidden])");
      if (await page.isVisible("#epTimer")) fail("süre tutucu: süre verilmeden görünmemeli");
      await page.clock.install();
      await page.goto(BASE + "sorular.html?ad=Sure%20Deneme&kod=SURE-E2E&sinif=9&n=3&sure=6");
      await page.waitForSelector("#exam:not([hidden])");
      const t0 = (await page.textContent("#epTimer")).trim();
      if (!/6:00/.test(t0)) fail(`süre tutucu: başta 6:00 bekleniyordu, "${t0}"`);
      await page.clock.fastForward("01:05");
      await page.clock.runFor(200);
      const t1 = await page.evaluate(() => ({ t: document.getElementById("epTimer").textContent, low: document.getElementById("epTimer").classList.contains("is-low"), live: document.getElementById("examLive").textContent }));
      if (!/4:5\d/.test(t1.t) || !t1.low || !/5/.test(t1.live)) fail(`süre tutucu: 5 dakika uyarısı yok (${JSON.stringify(t1)})`);
      await page.reload();
      await page.waitForSelector("#exam:not([hidden])");
      const t2 = (await page.textContent("#epTimer")).trim();
      if (!/4:5\d/.test(t2)) fail(`süre tutucu: yenileme süreyi değiştirdi ("${t2}")`);
      await page.clock.fastForward("05:00");
      const d = await page.waitForSelector("dialog.qb-dialog[open]", { timeout: 3000 }).catch(() => null);
      if (!d) fail("süre tutucu: süre bitince kontrol önerilmedi");
      else {
        await page.click("dialog.qb-dialog [data-act=ok]");
        if (!(await page.isHidden("#checkBtn")) || !/\d/.test(await page.textContent("#score"))) fail("süre tutucu: 'Kontrol et' sınavı kontrol etmedi");
        if (await page.isVisible("#epTimer")) fail("süre tutucu: kontrolden sonra sayaç gizlenmeli");
      }
      if (errs.length) fail("süre tutucu: " + errs.join(" | "));
      else ok("süre tutucu: varsayılan kapalı, ?sure ile açık, 5 dk uyarısı, yenilemeye dayanıklı, bitişte kontrol");
      await ctx.close();
    }

    // 2g) "Sonra dön" işareti ve sonuçtan tekrar (Ö5): işaret şeritte görünür ve yenilemede kalır;
    //     kontrolden sonra hesapsız "Yanlışlarımı yeni sayılarla çöz" yalnız yanlış kalıplarla yeni sınav açar.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Bayrak%20Deneme&kod=BAYRAK-E2E&sinif=9&n=5");
      await page.waitForSelector("#exam:not([hidden])");
      await page.click("#questions > li:nth-child(3) .q-flag");
      const f1 = await page.evaluate(() => ({ pressed: document.querySelector("#questions > li:nth-child(3) .q-flag").getAttribute("aria-pressed"), box: document.querySelector("#epList li:nth-child(3) .ep-q").classList.contains("is-flagged"), count: document.getElementById("epCount").textContent }));
      if (f1.pressed !== "true" || !f1.box || !/1/.test(f1.count.split("·")[1] || "")) fail(`sonra dön: işaret şeritte görünmedi (${JSON.stringify(f1)})`);
      await page.reload();
      await page.waitForSelector("#exam:not([hidden])");
      if ((await page.getAttribute("#questions > li:nth-child(3) .q-flag", "aria-pressed")) !== "true") fail("sonra dön: işaret yenilemede kayboldu");
      if (await page.isVisible("#retryWrong")) fail("sonuçtan tekrar: düğme kontrol öncesi görünmemeli");
      // Hepsi boş: kontrolden sonra tüm kalıplar yanlış sayılır
      await checkExam(page);
      const ids0 = await page.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")).ids);
      const okArr = await page.$$eval("#questions > li", (lis) => lis.map((li) => li.classList.contains("is-ok")));
      const wrong = [...new Set(ids0.filter((id, i) => !okArr[i]))];
      if (await page.$(".q-flag")) fail("sonra dön: kontrolden sonra işaret düğmesi kalmamalı");
      if (!(await page.isVisible("#retryWrong"))) fail("sonuçtan tekrar: hesapsız kullanıcıda düğme görünmedi");
      else {
        await page.click("#retryWrong");
        await page.waitForSelector("#exam:not([hidden])");
        const d = await page.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")));
        if (!d.retry || !/^TEKRAR#/.test(d.seedCode) || d.ids.length !== wrong.length || !d.ids.every((id) => wrong.includes(id)))
          fail(`sonuçtan tekrar: yanlış kalıplar (${wrong.join(",")}) yerine ${d.ids.join(",")} (${d.seedCode})`);
        if ((await page.textContent("#epCount")).trim().indexOf("0/") !== 0) fail("sonuçtan tekrar: yeni sınav boş başlamadı");
      }
      if (errs.length) fail("sonra dön / tekrar: " + errs.join(" | "));
      else ok(`sonra dön işareti (şerit + yenileme) ve hesapsız sonuçtan tekrar (${wrong.length} kalıp)`);
      await ctx.close();
    }

    // 2h) Tek soru (odak) modu (Ö6): yalnız bir kart görünür ve doğru numarayı taşır; Önceki/Sonraki,
    //     şerit kutucuğu ve dokunmatik yatay kaydırma geçer; çalışma kutusu geniş; yenilemede mod ve soru
    //     korunur; kapatınca hepsi görünür; 320 px'te taşma yok.
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Odak%20Deneme&kod=ODAK-E2E&sinif=11&n=5");
      await page.waitForSelector("#exam:not([hidden])");
      const state = () => page.evaluate(() => {
        const lis = [...document.querySelectorAll("#questions > li")];
        const vis = lis.map((li, i) => (getComputedStyle(li).display !== "none" ? i : -1)).filter((i) => i >= 0);
        const cur = lis[vis[0]];
        const num = cur ? getComputedStyle(cur).counterSet : ""; // görünen numara (gizli kartlar sayılmaz)
        const pad = cur && cur.querySelector(".qpad");
        return { vis, num, pos: document.getElementById("focusPos").textContent, pad: pad ? [pad.getBoundingClientRect().width / cur.getBoundingClientRect().width, pad.getBoundingClientRect().height] : null, sw: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      await page.tap("#focusBtn");
      let s1 = await state();
      if (s1.vis.join() !== "0") fail(`tek soru: yalnız 1. soru görünmeliydi (${s1.vis})`);
      await page.tap("#focusNext");
      s1 = await state();
      if (s1.vis.join() !== "1" || !/2/.test(s1.num) || !/2/.test(s1.pos)) fail(`tek soru: Sonraki 2. soruya geçmedi (${JSON.stringify(s1)})`);
      if (s1.pad && (s1.pad[0] < 0.8 || s1.pad[1] < 200)) fail(`tek soru: çalışma kutusu geniş değil (${s1.pad})`);
      if (s1.sw > 0) fail(`tek soru (320 px): yatay taşma ${s1.sw} px`);
      // Dokunmatik kaydırma (soru metninde sola) → 3. soru
      await page.evaluate(() => {
        const t = document.querySelector("#questions > li.is-current .q-text"), r = t.getBoundingClientRect();
        const ev = (type, x) => t.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: "touch", isPrimary: true, pointerId: 9, clientX: x, clientY: r.top + 8 }));
        ev("pointerdown", r.left + r.width * 0.8); ev("pointerup", r.left + r.width * 0.8 - 120);
      });
      s1 = await state();
      if (s1.vis.join() !== "2") fail(`tek soru: kaydırma 3. soruya geçmedi (${s1.vis})`);
      // Şerit kutucuğu → 5. soru
      await page.tap("#epToggle");
      await page.tap("#epList li:nth-child(5) .ep-q");
      s1 = await state();
      if (s1.vis.join() !== "4" || !(await page.isDisabled("#focusNext"))) fail(`tek soru: kutucuk 5. soruya götürmedi (${s1.vis})`);
      await page.reload();
      await page.waitForSelector("#exam:not([hidden])");
      s1 = await state();
      if (s1.vis.join() !== "4" || (await page.getAttribute("#focusBtn", "aria-pressed")) !== "true") fail(`tek soru: yenilemede mod/soru korunmadı (${s1.vis})`);
      await page.tap("#focusBtn");
      s1 = await state();
      if (s1.vis.length !== 5 || !(await page.isHidden("#focusNav"))) fail("tek soru: kapatınca tüm sorular görünmedi");
      if (errs.length) fail("tek soru: " + errs.join(" | "));
      else ok("tek soru modu: Sonraki, kaydırma, kutucuk, geniş çalışma kutusu, yenileme, kapatma, 320 px");
      await ctx.close();
    }

    // 2i) Erişilebilirlik (G1): rubrik işaretlenince yalnız o kart yenilenir ve odak kutuda kalır;
    //     şık gruplarının adı var; sekmeler ok tuşuyla geçer (aria-controls, tabpanel, gezici tabindex);
    //     320 px dokunmatikte etkileşimli öğeler en az 44 px; hareket azaltmada yumuşak kaydırma yok.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Rubrik%20Deneme&kod=RUBRIK-E2E&n=3&sinif=11&bicim=acik");
      await page.waitForSelector("#exam:not([hidden])");
      await checkExam(page);
      const cb = await page.$(".rubric-list input[type=checkbox]:not([disabled])");
      if (!cb) fail("rubrik: işaretlenebilir ölçüt bulunamadı");
      else {
        const id = await cb.getAttribute("id");
        const qi = Number(/^q(\d+)/.exec(id)[1]);
        await page.evaluate(() => document.querySelectorAll("#questions > li").forEach((li) => { li.dataset.e2e = "eski"; }));
        await page.focus("#" + id);
        await page.keyboard.press("Space");
        const r = await page.evaluate(([id, qi]) => {
          const lis = [...document.querySelectorAll("#questions > li")];
          return { focus: document.activeElement.id, on: document.getElementById(id).checked, rebuilt: lis.map((li, i) => (li.dataset.e2e === "eski" ? -1 : i)).filter((i) => i >= 0), qi };
        }, [id, qi]);
        if (r.focus !== id || !r.on) fail(`rubrik: işaretten sonra odak/işaret kayboldu (${JSON.stringify(r)})`);
        if (r.rebuilt.join() !== String(qi)) fail(`rubrik: yalnız ${qi + 1}. kart yenilenmeliydi, yenilenen: ${r.rebuilt.map((i) => i + 1)}`);
      }
      // Şık grupları (çoktan seçmeli sınav)
      await page.goto(BASE + "sorular.html?ad=Sik%20Deneme&kod=SIK-E2E&n=4&sinif=9&bicim=test");
      await page.waitForSelector("#exam:not([hidden])");
      const groups = await page.$$eval("#questions [role=radiogroup]", (a) => a.map((g) => g.getAttribute("aria-label") || ""));
      if (!groups.length || groups.some((g, i) => !g.includes(String(i + 1)))) fail(`şık grupları: adsız grup (${JSON.stringify(groups)})`);
      // Sekmeler
      for (const [url, a, b, pb] of [["ogretmen.html", "tab-key", "tab-preview", "panel-preview"], ["hesap.html", "tabLogin", "tabRegister", "registerForm"]]) {
        await page.goto(BASE + url);
        await page.focus("#" + a);
        await page.keyboard.press("ArrowRight");
        const t = await page.evaluate(([a, b, pb]) => {
          const A = document.getElementById(a), B = document.getElementById(b), P = document.getElementById(pb);
          return { focus: document.activeElement.id, sel: B.getAttribute("aria-selected"), tab: [A.tabIndex, B.tabIndex], panel: !P.hidden, role: P.getAttribute("role"), lab: P.getAttribute("aria-labelledby"), ctl: B.getAttribute("aria-controls") };
        }, [a, b, pb]);
        if (t.focus !== b || t.sel !== "true" || t.tab.join() !== "-1,0" || !t.panel || t.role !== "tabpanel" || t.lab !== b || t.ctl !== pb) fail(`sekmeler (${url}): ${JSON.stringify(t)}`);
      }
      await ctx.close();
      // Dokunma hedefleri (320 px dokunmatik)
      const m = await browser.newContext({ ...devices["iPhone SE"], reducedMotion: "reduce" });
      await block(m);
      const mp = await m.newPage();
      watch(mp, errs);
      for (const url of ["sorular.html?ad=Hedef%20Deneme&kod=HEDEF-E2E&sinif=10&n=6", "index.html", "hesap.html", "ogretmen.html"]) {
        await mp.goto(BASE + url);
        await mp.waitForTimeout(300);
        const small = await mp.evaluate(() => {
          const out = [];
          for (const e of document.querySelectorAll("a[href], button, input, select, textarea, label.chip, label.choice, [role=tab], summary")) {
            const r = e.getBoundingClientRect();
            if (!r.width || !r.height || r.width < 2) continue; // görünmez / sr-only
            if (e.matches("input[type=radio], input[type=checkbox]") && e.closest("label")) continue; // hedef etiketin kendisi
            if (e.tagName === "A" && !e.closest(".nav, .site-header") && e.closest("p, .q-text, .footer-links, .account-note, li")) continue; // metin içi bağlantı (WCAG istisnası)
            if (r.height < 44 || r.width < 44) out.push(`${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""}.${String(e.className).split(" ")[0]} ${Math.round(r.width)}×${Math.round(r.height)}`);
          }
          return out;
        });
        if (small.length) fail(`dokunma hedefi < 44 px (${url.split("?")[0]}): ${[...new Set(small)].slice(0, 8).join(", ")}`);
      }
      if ((await mp.evaluate(() => UI.scrollBehavior())) !== "auto") fail("hareket azaltma: yumuşak kaydırma kapanmadı");
      await m.close();
      if (errs.length) fail("erişilebilirlik: " + errs.join(" | "));
      else ok("erişilebilirlik: rubrikte tek kart + odak, şık grubu adları, sekmeler (ok tuşu), 44 px hedefler, hareket azaltma");
    }

    // 2k) Başlık: tek "Görünüm" düğmesi (tema + yazı + boyut + dil) ve dar ekranda ☰ menü. Kayıtlı tercihler aynen,
    //     dil değişince kutu açık kalır, dışarı tıklayınca / Esc ile kapanır, site adı hiçbir genişlikte kırpılmaz.
    {
      const ctx = await browser.newContext({ viewport: { width: 414, height: 800 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "index.html?dil=tr");
      await page.click("#viewToggle");
      await page.click("label[for=view-theme-dark]");
      await page.click("label[for=view-lang-de]");
      const a = await page.evaluate(() => ({ theme: document.documentElement.dataset.theme, lang: document.documentElement.lang, saved: [localStorage.getItem("qb-theme"), localStorage.getItem("qb-lang")], open: document.getElementById("viewToggle").getAttribute("aria-expanded"), vis: !document.getElementById("viewPanel").hidden, checked: document.querySelector("input[name=view-lang]:checked").value }));
      if (a.theme !== "dark" || a.lang !== "de" || a.saved.join() !== "dark,de" || a.open !== "true" || !a.vis || a.checked !== "de") fail(`görünüm: tema/dil ${JSON.stringify(a)}`);
      await page.mouse.click(8, 780);
      if ((await page.getAttribute("#viewToggle", "aria-expanded")) !== "false") fail("görünüm: dışarı tıklayınca kapanmadı");
      await page.click("#menuToggle");
      if ((await page.getAttribute("#menuToggle", "aria-expanded")) !== "true" || !(await page.isVisible("#siteNav a >> nth=4"))) fail("menü: ☰ ile açılmadı");
      await page.click("#viewToggle");
      if ((await page.getAttribute("#menuToggle", "aria-expanded")) !== "false") fail("menü: Görünüm açılınca kapanmadı");
      await page.keyboard.press("Escape");
      if ((await page.evaluate(() => document.activeElement.id)) !== "viewToggle" || !(await page.evaluate(() => document.getElementById("viewPanel").hidden))) fail("görünüm: Esc kapatmadı / odak düğmeye dönmedi");
      if (errs.length) fail(`görünüm: ${errs.join(" | ")}`);
      await ctx.close();
      // Tüm sayfalarda, 3 dilde, farklı genişliklerde: site adı tam, taşma yok, başlık tek satır
      for (const w of [320, 414, 641, 768, 1024, 1280]) {
        const c2 = await browser.newContext({ viewport: { width: w, height: 800 } });
        await block(c2);
        for (const pg of PAGES) for (const lang of ["tr", "en", "de"]) {
          const p = await c2.newPage();
          await p.goto(BASE + pg + ".html?dil=" + lang);
          const m = await p.evaluate(() => {
            const h = document.getElementById("siteHeader"), n = h.querySelector(".brand-name").getBoundingClientRect(), v = h.querySelector(".view-toggle").getBoundingClientRect(), bn = h.querySelector(".brand-name");
            const mt = h.querySelector(".menu-toggle"), menuBox = mt.offsetParent ? mt.getBoundingClientRect() : null;
            return { trunc: bn.scrollWidth > bn.clientWidth + 1, hit: n.right > (menuBox ? menuBox.left : v.left) + 0.5, sw: document.documentElement.scrollWidth - innerWidth, hh: h.getBoundingClientRect().height, nav: h.querySelector(".nav").offsetParent !== null };
          });
          if (m.trunc || m.hit || m.sw > 0 || m.hh > 90) fail(`başlık ${pg}.html (${lang}, ${w} px): ${JSON.stringify(m)}`);
          await p.close();
        }
        await c2.close();
      }
      ok(`başlık: Görünüm düğmesi + ☰ menü; site adı tam, taşma yok (${PAGES.length} sayfa × 3 dil × 6 genişlik)`);
    }

    // 2j) Okunabilirlik (G2): "Aa" kutusundan düz yazı tipi + büyük boy; Esc kapatır ve odak düğmeye döner;
    //     seçim yenilemede boyamadan önce uygulanır; şekiller el yazısında kalır; 320 px'te başlık ve tüm
    //     şablonlar taşmaz. Varsayılan düz yazı tipi; El yazısı isteğe bağlı.
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Yazi%20Deneme&kod=YAZI-E2E&sinif=10&n=4");
      await page.waitForSelector("#exam:not([hidden])");
      if ((await page.evaluate(() => document.documentElement.dataset.font || "")) !== "") fail("yazı seçeneği: varsayılan düz olmalı (data-font yok)");
      const figFont = () => page.evaluate(() => { const f = document.querySelector(".fig"); return f ? getComputedStyle(f).fontFamily : ""; });
      const fig0 = await figFont();
      {
        const d = await page.evaluate(() => ({ q: getComputedStyle(document.querySelector(".q-text")).fontFamily, h: getComputedStyle(document.querySelector("#examTitle")).fontFamily }));
        if (/Kalam|Caveat/.test(d.q + d.h) || /Kalam|Caveat/.test(fig0)) fail(`yazı seçeneği: varsayılanda soru, başlık ve şekil düz yazı tipinde olmalı (${JSON.stringify({ ...d, fig: fig0 })})`);
      }
      await page.tap("#viewToggle");
      if ((await page.getAttribute("#viewToggle", "aria-expanded")) !== "true" || !(await page.isVisible("#viewPanel"))) fail("yazı seçeneği: kutu açılmadı");
      await page.tap("label[for=view-font-plain]");
      await page.tap("label[for=view-size-lg]");
      await page.keyboard.press("Escape");
      const st = await page.evaluate(() => ({ font: document.documentElement.dataset.font, size: document.documentElement.dataset.size, hidden: document.getElementById("viewPanel").hidden, focus: document.activeElement.id }));
      if (st.font !== "plain" || st.size !== "lg" || !st.hidden || st.focus !== "viewToggle") fail(`yazı seçeneği: ${JSON.stringify(st)}`);
      await page.reload();
      await page.waitForSelector("#exam:not([hidden])");
      const r = await page.evaluate(() => {
        const q = getComputedStyle(document.querySelector(".q-text")), f = document.querySelector(".fig");
        return { font: q.fontFamily, fs: parseFloat(q.fontSize), fig: f ? getComputedStyle(f).fontFamily : "Kalam", sw: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      if (/Kalam/.test(r.font) || r.fs < 19 || (fig0 && r.fig !== fig0 && r.fig !== "Kalam")) fail(`yazı seçeneği: yenilemeden sonra uygulanmadı ya da şekil etkilendi (${JSON.stringify(r)})`);
      if (r.sw > 0) fail(`yazı seçeneği (320 px): yatay taşma ${r.sw} px`);
      // Tüm şablonlar düz + büyük yazıyla 320 px'te
      for (const lang of ["tr"]) {
        await page.goto(BASE + "sorular.html?dil=" + lang);
        // Sayfa yalnız seçilen ders ve sınıfın dosyalarını indirir: denetim için hepsini getir
        await page.evaluate(() => new Promise((r) => qbSinifYukle("hepsi", r)));
        const bad = await page.evaluate(() => {
          document.getElementById("start").hidden = true;
          document.getElementById("exam").hidden = false;
          const list = document.getElementById("questions");
          list.innerHTML = "";
          QB.active().forEach((t, qi) => { for (const checked of [false, true]) list.append(UI.questionCard(QB.generate(t, "e2e" + qi), qi, UI.lang, { checked, resp: null })); });
          const W = document.documentElement.clientWidth, out = new Set();
          list.querySelectorAll("li.q").forEach((li, i) => { for (const el of li.querySelectorAll("*")) { const r = el.getBoundingClientRect(); if (r.width && r.right > W + 1) { out.add(QB.active()[Math.floor(i / 2)].id); break; } } });
          return [...out];
        });
        if (bad.length) fail(`yazı seçeneği 320 px: taşan şablonlar (düz + büyük): ${bad.join(", ")}`);
      }
      if (errs.length) fail("yazı seçeneği: " + errs.join(" | "));
      else ok("okunabilirlik: düz yazı tipi + büyük boy, Esc/odak, yenilemede kalıcı, şekiller etkilenmez, 320 px şablonlar");
      await ctx.close();
    }

    // 3) Öğretmen anahtarı = öğrencinin soruları
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
      await block(ctx);
      const page = await ctx.newPage();
      await page.goto(BASE + "ogretmen.html");
      await page.click("label[for=sinif-11]");
      await page.fill("#code", "SINIF-E2E");
      await page.fill("#count", "8");
      await page.fill("#students", "Ali Veli\nAyşe Kaya");
      await page.click("#keyForm button[type=submit]");
      await page.waitForSelector("#shareBox:not([hidden])");
      const key = await page.$$eval("#keyOut tbody tr:first-child td", (tds) => tds.slice(1).map((td) => td.textContent.trim()));
      const link = await page.inputValue("#shareLink");
      const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 30000 }), page.click("#pdfSheets")]);
      if (fs.statSync(await dl.path()).size < 5000) fail("öğretmen: sınıf PDF'i oluşmadı");
      const sctx = await browser.newContext(devices["iPhone 13"]);
      await block(sctx);
      await sctx.addInitScript(() => { try { localStorage.setItem("qb-seen", JSON.stringify({ "fiz11-atwood": 2 })); } catch (e) {} });
      const sp = await sctx.newPage();
      await sp.goto(link + "&ad=" + encodeURIComponent("Ali Veli"));
      await sp.waitForSelector("#exam:not([hidden])");
      await checkExam(sp);
      const shown = await sp.$$eval("#questions > li", (lis) => lis.map((li) => { const r = li.querySelector(".choice.is-right .letter"); return r ? r.textContent.replace(")", "").trim() : "rubrik"; }));
      const same = key.every((k, i) => k.length > 1 || k === shown[i]);
      if (!same) fail(`öğretmen anahtarı (${key.join(",")}) öğrencinin sorularıyla (${shown.join(",")}) uyuşmuyor`);
      else ok("öğretmen anahtarı öğrenci bağlantısıyla aynı");
      // İçerik sürümü: yeni bağlantı ?surum=2 taşır, öğrencinin otomatik kaydı sv: 2
      const sv = await sp.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")).sv);
      if (!/[?&]surum=2(&|$)/.test(link)) fail(`içerik sürümü: öğretmen bağlantısında surum=2 yok (${link})`);
      if (sv !== 2) fail(`içerik sürümü: yeni bağlantının otomatik kaydında sv=2 bekleniyordu, ${sv} var`);
      await ctx.close();
      await sctx.close();
    }

    // 3b) İçerik sürümü: sürümsüz (eski) bağlantı, öğretmenin v1 anahtarı, eski otomatik kayıt ve
    //     Hesabım'daki eski kayıt canlı sitenin 4 Aralık 2026 (ad6e2be) sorularını verir
    //     (dondurulmuş referans: tools/uyum-v1.json, ilk iki sınav ayarı); v2 Hesabım kaydı v2 sorularıyla açılır.
    {
      const REF = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "uyum-v1.json"), "utf8"));
      const refOf = (c) => ({ ids: c.ids.map((i) => REF.ids[i]), letters: [...c.letters] });
      const same = (shown, letters) => shown.length === letters.length && shown.every((s, i) => (letters[i] === "-" ? s === "rubrik" : s === letters[i]));
      const shownLetters = (pg, sel) => pg.$$eval(sel, (lis) => lis.map((li) => { const r = li.querySelector(".choice.is-right .letter"); return r ? r.textContent.replace(")", "").trim() : "rubrik"; }));
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      // a) Sürümsüz öğrenci bağlantısı = eski sorular
      for (const c of REF.combos.slice(0, 2)) {
        const want = refOf(c);
        await page.goto(BASE + `sorular.html?ad=${encodeURIComponent(c.o.student)}&kod=${encodeURIComponent(c.o.code)}&sinif=${c.o.group}&n=${c.o.count}`);
        await page.waitForSelector("#exam:not([hidden])");
        const d = await page.evaluate(() => JSON.parse(localStorage.getItem("qb-exam")));
        await checkExam(page);
        const shown = await shownLetters(page, "#questions > li");
        if (d.ids.join() !== want.ids.join() || !same(shown, want.letters) || d.sv !== 1) fail(`içerik sürümü: eski bağlantı (${c.o.code}) canlı sitedeki sorulardan farklı (kalıplar ${d.ids.join() === want.ids.join() ? "aynı" : "farklı"}, anahtar ${shown.join("")} ≠ ${want.letters.join("")}, sv=${d.sv})`);
        else ok(`içerik sürümü: eski bağlantı ${c.o.code} (${want.ids.length} soru) ad6e2be ile aynı`);
        await page.evaluate(() => localStorage.removeItem("qb-exam"));
      }
      const c0 = REF.combos[0], want0 = refOf(c0);
      // b) Eski otomatik kayıt (sv alanı yok) "Devam et" ile eski sorularla açılır
      await page.evaluate(([c, ids]) => localStorage.setItem("qb-exam", JSON.stringify({
        v: 1, student: c.o.student, code: c.o.code, seedCode: c.o.code, count: c.o.count, topics: [], levels: [], formats: [], group: c.o.group,
        retry: false, ids, info: { requested: ids.length, distinct: ids.length, repeated: false }, responses: ids.map(() => null), checked: false, savedId: null, at: Date.now(),
      })), [c0, want0.ids]);
      await page.goto(BASE + "sorular.html");
      await page.click("#resumeBtn");
      await page.waitForSelector("#exam:not([hidden])");
      await checkExam(page);
      const resumed = await shownLetters(page, "#questions > li");
      if (!same(resumed, want0.letters)) fail(`içerik sürümü: eski otomatik kayıt farklı sorularla açıldı (${resumed.join("")} ≠ ${want0.letters.join("")})`);
      else ok("içerik sürümü: eski otomatik kayıt eski sorularla açıldı");
      await page.evaluate(() => localStorage.removeItem("qb-exam"));
      // c) Öğretmen v1 seçince anahtar eski anahtarla aynı, bağlantı sürümsüz
      await page.goto(BASE + "ogretmen.html");
      await page.click(`label[for=sinif-${c0.o.group}]`);
      await page.fill("#code", c0.o.code);
      await page.fill("#count", String(c0.o.count));
      await page.selectOption("#ver", "1");
      await page.fill("#students", c0.o.student);
      await page.click("#keyForm button[type=submit]");
      await page.waitForSelector("#shareBox:not([hidden])");
      const key = await page.$$eval("#keyOut tbody tr:first-child td", (tds) => tds.slice(1).map((td) => td.textContent.trim()));
      const link1 = await page.inputValue("#shareLink");
      if (/surum=/.test(link1)) fail(`içerik sürümü: v1 bağlantısı sürüm taşımamalı (${link1})`);
      if (key.length !== want0.letters.length || !key.every((k, i) => (want0.letters[i] === "-" ? k.length > 1 || k === "" || !/^[A-E]$/.test(k) : k === want0.letters[i]))) fail(`içerik sürümü: öğretmen v1 anahtarı (${key.join(",")}) eski anahtarla (${want0.letters.join("")}) aynı değil`);
      else ok("içerik sürümü: öğretmen v1 anahtarı eski anahtarla aynı");
      // d) Hesabım: eski (etiketsiz tohum) kayıt eski sorularla, "V2:" etiketli kayıt v2 sorularıyla incelenir
      const v2 = await page.evaluate(([c]) => {
        const items = QB.buildExam({ student: c.o.student, code: c.o.code, count: c.o.count, group: c.o.group, ver: 2 });
        return { ids: items.map((i) => i.tpl.id), letters: items.map((i) => (i.choices ? QB.LETTERS[i.choices.findIndex((x) => x.correct)] : "-")) };
      }, [c0]);
      await page.evaluate(([c, ids, ids2]) => {
        const seed = QB.examSeed(c.o.student, c.o.code);
        const att = (id, s, list) => ({ id, at: id === "a2" ? "2026-12-05T10:00:00.000Z" : "2026-12-01T10:00:00.000Z", code: c.o.code, student: c.o.student, lang: "tr", count: list.length, topics: [], levels: [], seed: s, ids: list, resp: list.map(() => null), ok: list.map(() => false), score: 0, total: list.length });
        localStorage.setItem("qb-accounts-v1", JSON.stringify({ v: 1, users: { u1: { id: "u1", name: c.o.student, cls: "", created: new Date().toISOString(), pin: "", history: [att("a2", QB.tagSeed(seed, 2), ids2), att("a1", seed, ids)] } } }));
        localStorage.setItem("qb-current", "u1");
      }, [c0, want0.ids, v2.ids]);
      await page.goto(BASE + "hesap.html");
      await page.waitForSelector(".hist-item");
      for (let k = 0; k < 2; k++) await page.click(`.hist-item:nth-child(${k + 1}) .actions button:first-child`);
      await page.waitForSelector(".hist-item:nth-child(2) .hist-review:not([hidden]) li");
      const h2 = await shownLetters(page, ".hist-item:nth-child(1) .hist-review ol.questions > li");
      const h1 = await shownLetters(page, ".hist-item:nth-child(2) .hist-review ol.questions > li");
      const codes = await page.$$eval(".hist-code", (a) => a.map((x) => x.textContent));
      if (!same(h1, want0.letters)) fail(`içerik sürümü: Hesabım'daki eski kayıt farklı sorularla açıldı (${h1.join("")} ≠ ${want0.letters.join("")})`);
      else ok("içerik sürümü: Hesabım'daki eski kayıt eski sorularla incelendi");
      if (!same(h2, v2.letters)) fail(`içerik sürümü: Hesabım'daki v2 kaydı v2 sorularıyla açılmadı (${h2.join("")} ≠ ${v2.letters.join("")})`);
      if (!/· v2$/.test(codes[0] || "") || /· v/.test(codes[1] || "")) fail(`içerik sürümü: Hesabım kod etiketi beklenmedik (${codes.join(" | ")})`);
      if (errs.length) fail("içerik sürümü: " + errs.join("; "));
      await ctx.close();
    }

    // 3a) Soru sayısı: tek kalıplı konu (9. sınıf Hareket) → istenen 10 soru + açıklama; öğretmen
    //     anahtarı öğrenci bağlantısıyla yine aynı; seçime uyan soru yoksa boş sınav yerine mesaj.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "ogretmen.html");
      await page.click("label[for=sinif-9]");
      // Öğretmen sayfası seçilen sınıfın sorularını o an indirir; konu düğmeleri inince çıkar
      await page.waitForSelector("#filters:not([hidden]) #topics input");
      await page.$$eval("#topics input", (a) => a.forEach((x) => { x.checked = x.value === "hareket"; }));
      await page.fill("#code", "AZ-KALIP");
      // 12 ve altı soruluk testte aynı kalıp tekrar edilmez (sayim.js denetler); tekrar yolu, konudaki kalıp
      // sayısından fazla (40) soruyla denenir; kalıp eklendikçe test bozulmasın
      await page.fill("#count", "40");
      await page.fill("#students", "Ali Veli");
      await page.click("#keyForm button[type=submit]");
      await page.waitForSelector("#shareBox:not([hidden])");
      const key = await page.$$eval("#keyOut tbody tr:first-child td", (tds) => tds.slice(1).map((td) => td.textContent.trim()));
      const link = await page.inputValue("#shareLink");
      if (key.length !== 40) fail(`az kalıp: öğretmen anahtarında 40 soru bekleniyordu, ${key.length} var`);
      const sp = await ctx.newPage();
      watch(sp, errs);
      await sp.goto(link + "&ad=" + encodeURIComponent("Ali Veli"));
      await sp.waitForSelector("#exam:not([hidden])");
      const n = await sp.$$eval("#questions > li", (a) => a.length);
      const note = await sp.$eval("#countNote", (e) => (e.hidden ? "" : e.textContent)).catch(() => "");
      if (n !== 40) fail(`az kalıp: öğrenciye 40 soru bekleniyordu, ${n} geldi`);
      if (!note) fail("az kalıp: kalıp tekrarı açıklaması görünmedi");
      await checkExam(sp);
      const shown = await sp.$$eval("#questions > li", (lis) => lis.map((li) => { const r = li.querySelector(".choice.is-right .letter"); return r ? r.textContent.replace(")", "").trim() : "rubrik"; }));
      if (!key.every((k, i) => k.length > 1 || k === shown[i])) fail(`az kalıp: anahtar (${key.join(",")}) öğrenciyle (${shown.join(",")}) uyuşmuyor`);
      // Boş seçim: sınav açılmamalı, mesaj görünmeli
      await sp.goto(BASE + "sorular.html?ad=Ali&kod=BOS&n=10&sinif=9&konu=hareket&zorluk=3");
      await sp.waitForTimeout(300);
      const emptyOk = await sp.evaluate(() => document.getElementById("exam").hidden && !!document.getElementById("noMatchNote") && !document.getElementById("noMatchNote").hidden);
      if (!emptyOk) fail("boş seçim: mesaj yerine boş sınav açıldı");
      // v1 (etiketsiz) ve v2 (&surum=2) bağlantıda ayrı ayrı koşar
      for (const sv of ["", "&surum=2"]) {
      // Açık uçlu cevap: birimli ve binlik ayırıcılı yazım doğru sayılmalı
      // Kalıp havuzu değişince kodun seçtiği ilk soru açık uçlu olabilir; düz çoktan seçmeli (mc) çıkan ilk kodu kullan.
      // Sayfa sınavı bağlantıdaki sürümle (v1/v2) kurar; burada da aynı sürüm verilir, yoksa iki taraf farklı soru seçer.
      await sp.goto(BASE + "sorular.html?ad=Ali&kod=BIRIM&n=1&sinif=9&konu=hareket" + sv);
      const birimKod = await sp.evaluate(() => { for (let i = 0; i < 50; i++) { const c = i ? "BIRIM" + i : "BIRIM"; const q = QB.buildExam({ student: "Ali", code: c, count: 1, topics: ["hareket"], group: "9", ver: QB.verOf(new URLSearchParams(location.search).get("surum")) })[0]; if (q && q.choices && QB.kindOf(q.tpl) === "mc") return c; } return "BIRIM"; });
      await sp.goto(BASE + "sorular.html?ad=Ali&kod=" + birimKod + "&n=1&sinif=9&konu=hareket" + sv);
      await sp.waitForSelector("#exam:not([hidden])");
      const typed = await sp.evaluate((birimKod) => {
        const inst = QB.buildExam({ student: "Ali", code: birimKod, count: 1, topics: ["hareket"], group: "9", ver: QB.verOf(new URLSearchParams(location.search).get("surum")) })[0];
        const c = inst.choices.findIndex((x) => x.correct);
        const r = document.querySelector(`#q0c${c}`);
        r.checked = true; r.dispatchEvent(new Event("change"));
        // kısa cevaplı soru: beklenen birim km/sa (80) ve J (6300); doğru çevrilmiş birim de doğru sayılır
        const open = (unit, answer) => ({ ...inst, choices: null, tpl: { ...inst.tpl, unit }, answer, d: 0 });
        return ["80 km/sa", QB.formatNum(80, 0, "tr") + " km/h", "80"].map((s) => QB.isCorrect(open("km/sa", 80), s))
          .concat(["6.300 J", "6,3 kJ"].map((s) => QB.isCorrect(open("J", 6300), s)))
          .concat(!QB.isCorrect(open("J", 6300), "6300 N"));
      }, birimKod);
      if (typed.some((x) => !x)) fail(`açık uçlu cevap okuma (birim/binlik${sv ? ", v2" : ", v1"}): ${JSON.stringify(typed)}`);
      await checkExam(sp);
      if (!/1 \/ 1/.test(await sp.textContent("#score"))) fail("az kalıp: doğru cevapla 1/1 alınamadı" + (sv ? " (v2)" : " (v1)"));
      }
      if (errs.length) fail("soru sayısı: " + errs.join(" | "));
      else ok("istenen soru sayısı (tek kalıplı konu), anahtar tutarlılığı, boş seçim mesajı");
      await ctx.close();
    }

    // 3c) Yazılı sınavda kısmi puan: 1. sayısal madde doğru, 2. sayısal madde işaret hatalı
    //     (ya da 10 kat), seçmeli madde doğru, açıklamalar boş → 0 < puan < 100, yarım puan
    //     açıklaması görünür; ekrandaki puan motorun score100 sonucuyla aynı.
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "sorular.html?ad=Ali&kod=YAZILI-KISMI&n=3&sinif=11&bicim=acik");
      await page.waitForSelector("#exam:not([hidden])");
      const plan = await page.evaluate(() => {
        const sv = (JSON.parse(localStorage.getItem("qb-exam") || "{}") || {}).sv; // sayfanın içerik sürümüyle aynı sınav
        const items = QB.buildExam({ student: "Ali", code: "YAZILI-KISMI", count: 3, formats: ["acik"], group: "11", ver: sv });
        let k = 0;
        const resp = items.map((inst) => ({
          p: inst.parts.map((p) => {
            if (p.kind === "select") return p.answer;
            if (p.kind !== "number") return "";
            const wrong = k++ % 2 === 1; // sırayla: doğru, hatalı, doğru, …
            return QB.formatNum(wrong ? (p.answer ? -p.answer : 10) : p.answer, p.d, "tr");
          }),
          s: {},
        }));
        return { ids: items.map((i) => i.tpl.id), resp, want: QB.score100(items, resp).total, halves: k >> 1 };
      });
      const shownIds = await page.evaluate(() => [...document.querySelectorAll("#questions > li")].length);
      if (shownIds !== plan.ids.length) fail(`yazılı kısmi puan: ${plan.ids.length} soru bekleniyordu, ${shownIds} var`);
      for (let qi = 0; qi < plan.resp.length; qi++) {
        for (let i = 0; i < plan.resp[qi].p.length; i++) {
          const v = plan.resp[qi].p[i], sel = `#q${qi}p${i}`;
          if (!(await page.$(sel))) continue;
          const tag = await page.$eval(sel, (e) => e.tagName);
          if (tag === "INPUT" && v !== "") await page.fill(sel, String(v));
          if (tag === "SELECT") await page.selectOption(sel, String(v));
        }
      }
      await checkExam(page);
      const txt = await page.textContent("#score");
      const got = Number((/(\d+)\s*\/\s*100/.exec(txt) || [])[1]);
      const whys = await page.$$eval(".meb-why", (a) => a.map((e) => e.textContent));
      if (!(got > 0 && got < 100)) fail(`yazılı kısmi puan: 0 < puan < 100 bekleniyordu, "${txt.trim()}"`);
      if (got !== plan.want) fail(`yazılı kısmi puan: ekranda ${got}, motor ${plan.want}`);
      if (plan.halves && !whys.some((w) => /yarısı/.test(w))) fail(`yazılı kısmi puan: yarım puan açıklaması görünmedi (${whys.join(" | ")})`);
      if (!(await page.$(".q.is-mid, li.is-mid"))) fail("yazılı kısmi puan: kısmi puanlı soru işaretlenmedi");
      if (errs.length) fail("yazılı kısmi puan: " + errs.join(" | "));
      else ok(`yazılı sınavda kısmi puan (${txt.trim()}, ${whys.length} açıklama)`);
      await ctx.close();
    }

    // 3b) Öğretmen sayfası telefonda: uzun cevap anahtarı sayfayı yana kaydırmamalı
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      await page.goto(BASE + "ogretmen.html");
      await page.click("label[for=sinif-10]");
      await page.fill("#count", "20");
      await page.fill("#students", "Ali Yılmaz\nVeli Demir");
      await page.click("#keyForm button[type=submit]");
      await page.waitForSelector("#shareBox:not([hidden])");
      const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (sw > 0) fail(`öğretmen (320 px): cevap anahtarı sayfayı ${sw} px yana kaydırıyor`);
      await page.click("#tab-preview");
      await page.waitForTimeout(1500);
      const sw2 = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (sw2 > 0) fail(`öğretmen (320 px): şablon önizlemesi sayfayı ${sw2} px yana kaydırıyor`);
      if (!(sw > 0) && !(sw2 > 0)) ok("öğretmen cevap anahtarı ve şablon önizlemesi telefonda taşmıyor");
      await ctx.close();
    }

    // 5) "Öğretmen bul": kapalı form, açık form (doğrulama, gönderim gövdesi, hata, tuzak alan), sonuç bağlantısı
    {
      const COMMIT = /^https:\/\/firestore\.googleapis\.com\/.*documents:commit/;
      const errs = [];
      const openPage = async (live, opt, mode = "form", contact = "iletişim deneme") => {
        const ctx = await browser.newContext(opt || devices["iPhone 13"]);
        await block(ctx);
        const sent = [];
        const reply = { status: 200, abort: false };
        await ctx.route(COMMIT, (r) => {
          sent.push({ url: r.request().url(), body: r.request().postDataJSON() });
          if (reply.abort) return r.abort();
          return r.fulfill({ status: reply.status, headers: { "Access-Control-Allow-Origin": "*" }, contentType: "application/json", body: "{}" });
        });
        await ctx.route(/\/config\.js$/, (r) => r.fulfill({ contentType: "text/javascript", body: fs.readFileSync(path.join(ROOT, "config.js"), "utf8")
          + `\nQB_CONFIG.teacherFinder.mode = "${mode}"; QB_CONFIG.teacherFinder.live = ${live}; QB_CONFIG.teacherFinder.whatsapp = "${live && mode === "contact" ? contact : ""}";`
          + `QB_CONFIG.privacyOwner = "${live ? "Deneme Okulu" : ""}"; QB_CONFIG.privacyContact = "${live && mode === "form" ? contact : ""}";\n` }));
        const page = await ctx.newPage();
        page.on("pageerror", (e) => errs.push(e.message));
        return { ctx, page, sent, reply };
      };
      const before = failures.length;

      // WhatsApp sürümü: kapalıyken boş yerler görünür ve menüde yok; numarasız ya da örnek numarayla açılmaz; açıkken hazır mesajlı WhatsApp bağlantısı; form hep kapalı
      for (const [live, no] of [[false, ""], [true, "0555"], [true, "+90 500 000 00 00"], [true, "+90 500 000 00 01"]]) {
        const on = no.endsWith("01"); // canlı ama numara geçersiz ya da örnek: kapalı kalmalı
        const { ctx, page, sent } = await openPage(live, undefined, "contact", no);
        await page.goto(BASE + "ogretmen-bul.html?ders=fizik&sinif=12");
        const st = await page.evaluate(() => ({
          box: !!document.getElementById("contactBox").offsetParent, form: !!document.getElementById("finderForm").offsetParent,
          off: document.getElementById("finderSet").disabled, note: !document.getElementById("closedNote").hidden,
          empty: document.querySelectorAll("#contactBox .is-empty").length, copy: !!document.getElementById("tcCopy").offsetParent,
          menu: document.querySelectorAll('#siteNav a[href="ogretmen-bul.html"]').length, wa: document.getElementById("tcWa").hasAttribute("href") ? decodeURIComponent(document.getElementById("tcWa").href) : "",
        }));
        const good = st.box && !st.form && st.off && (on
          ? !st.note && !st.empty && st.copy && st.menu === 1 && st.wa.startsWith("https://wa.me/905000000001?text=Merhaba") && st.wa.includes("\nDers: Fizik\nSınıf: 12. sınıf\n")
          : st.note && st.empty === (live ? 1 : 2) && !st.copy && !st.menu && !st.wa);
        if (!good) fail(`öğretmen bul (WhatsApp, ${live}, "${no}"): ${JSON.stringify(st)}`);
        await page.evaluate(() => document.getElementById("finderForm").requestSubmit());
        await page.goto(BASE + "gizlilik.html");
        const secs = await page.evaluate(() => ["ogretmen-iletisim", "ogretmen-bul"].map((i) => !!document.getElementById(i)).join());
        if (secs !== `${on},false`) fail(`gizlilik (WhatsApp, ${live}, "${no}"): bölümler ${secs}`);
        if (on && !(await page.textContent("#ogretmen-iletisim")).includes("WhatsApp +905000000001")) fail("gizlilik (WhatsApp): başvuru numarası yok");
        if (sent.length) fail("öğretmen bul (WhatsApp): istek gönderildi");
        await ctx.close();
      }

      // Form, kapalı
      {
        const { ctx, page, sent } = await openPage(false);
        await page.goto(BASE + "ogretmen-bul.html");
        const st = await page.evaluate(() => ({
          off: [...document.querySelectorAll("#finderForm input, #finderForm textarea, #finderForm button")].every((e) => e.matches(":disabled")),
          note: !document.getElementById("closedNote").hidden, noindex: !!document.querySelector('meta[name=robots][content=noindex]'),
          menu: document.querySelectorAll('#siteNav a[href="ogretmen-bul.html"]').length,
        }));
        if (!st.off || !st.note || !st.noindex || st.menu) fail(`öğretmen bul (kapalı): ${JSON.stringify(st)}`);
        await page.evaluate(() => document.getElementById("finderForm").requestSubmit());
        await page.waitForTimeout(300);
        if (sent.length) fail("öğretmen bul (kapalı): istek gönderildi");
        await ctx.close();
      }

      // Açık
      {
        const { ctx, page, sent, reply } = await openPage(true);
        await page.goto(BASE + "ogretmen-bul.html?ders=fizik&sinif=10");
        if (!(await page.$('#siteNav a[href="ogretmen-bul.html"]'))) fail("öğretmen bul: menüde yok");
        if (!(await page.isChecked('input[value=fizik]')) || !(await page.isChecked('input[name=grade][value="10"]'))) fail("öğretmen bul: bağlantıdan ön doldurma olmadı");
        if (await page.$$eval("#finderForm .consents input", (a) => a.some((i) => i.checked))) fail("öğretmen bul: onay önceden işaretli");
        await page.uncheck("input[value=fizik]");
        await page.click("#sendBtn");
        const bad = await page.$$eval(".field-err:not([hidden])", (a) => a.map((e) => e.id.slice(4)));
        if (bad.join() !== "subjects,mode,name,phone,consentGuardian,consentShare,consentAbroad") fail("öğretmen bul: eksik alan hataları: " + bad.join());
        if ((await page.evaluate(() => document.activeElement.value)) !== "fizik") fail("öğretmen bul: odak ilk hatalı alanda değil");
        await page.check("input[value=matematik]");
        await page.check("input[value=yuzyuze]");
        await page.click("#sendBtn");
        if (!(await page.isVisible("#err-city")) || (await page.getAttribute("#city", "aria-invalid")) !== "true") fail("öğretmen bul: yüz yüzede şehir zorunlu olmalı");
        await page.fill("#city", "Kadıköy");
        await page.check("input[value=online]");
        if (await page.isVisible("#city")) fail("öğretmen bul: online'da şehir gizlenmeli");
        await page.fill("#name", "Deneme Veli");
        for (const i of ["consentGuardian", "consentShare", "consentAbroad"]) await page.check("#" + i);
        for (const [raw, ok_] of [["123", false], ["0532 111 22", false], ["+90 532 111", false], ["532 111 22 33 4", false]]) {
          await page.fill("#phone", raw);
          await page.click("#sendBtn");
          if ((await page.isVisible("#err-phone")) === ok_) fail(`öğretmen bul: telefon "${raw}" kabul edildi`);
        }
        await page.fill("#budget", "12,5");
        await page.fill("#phone", "0532 111 22 33");
        await page.click("#sendBtn");
        if (!(await page.isVisible("#err-budget"))) fail("öğretmen bul: ondalık bütçe kabul edildi");
        if (sent.length) fail("öğretmen bul: hatalı formda istek gitti");
        await page.fill("#budget", "500");
        // Dil değişince yazılanlar durur
        await page.evaluate(() => UI.setLang("de"));
        if ((await page.inputValue("#name")) !== "Deneme Veli") fail("öğretmen bul: dil değişince yazılanlar kayboldu");
        reply.status = 403;
        await page.click("#sendBtn");
        await page.waitForSelector("#sendErr:not([hidden])");
        if ((await page.inputValue("#phone")) !== "0532 111 22 33" || !(await page.isChecked("#consentShare"))) fail("öğretmen bul: 403'te girilenler kayboldu");
        const body = sent[0].body.writes[0];
        const f = body.update.fields;
        const want = "budget,city,consentAbroad,consentGuardian,consentShare,grade,lang,mode,name,note,notice,phone,status,subjects";
        if (Object.keys(f).sort().join() !== want) fail("öğretmen bul: alan listesi: " + Object.keys(f).sort().join());
        if (f.phone.stringValue !== "+905321112233" || f.city.stringValue !== "" || f.budget.integerValue !== "500" || f.status.stringValue !== "yeni"
          || f.grade.stringValue !== "10" || f.notice.stringValue !== "2027-01-01" || f.subjects.arrayValue.values.map((v) => v.stringValue).join() !== "matematik") fail("öğretmen bul: alan değerleri: " + JSON.stringify(f));
        if (!/\/teacherRequests\/[A-Za-z0-9]{20}$/.test(body.update.name) || body.currentDocument.exists !== false
          || body.updateTransforms[0].fieldPath !== "created" || body.updateTransforms[0].setToServerValue !== "REQUEST_TIME") fail("öğretmen bul: commit gövdesi: " + JSON.stringify(body));
        // Ağ hatası → aynı kimlikle tekrar; 409 başarı sayılır
        reply.abort = true;
        await page.click("#sendBtn");
        await page.waitForFunction(() => document.getElementById("sendErr").dataset.key === "tfSendNetwork" && !document.getElementById("sendBtn").hasAttribute("aria-disabled"));
        reply.abort = false; reply.status = 409;
        await page.click("#sendBtn");
        await page.waitForSelector("#done:not([hidden])");
        if (new Set(sent.map((s) => s.body.writes[0].update.name)).size !== 1) fail("öğretmen bul: tekrar denemede kimlik değişti");
        if ((await page.evaluate(() => document.activeElement.id)) !== "done") fail("öğretmen bul: teşekkür mesajı odaklanmadı");
        const stored = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]) + location.href);
        if (/Deneme|5321112233/.test(stored)) fail("öğretmen bul: kişisel bilgi depolamada ya da adreste");
        // Tuzak alan
        const n = sent.length;
        await page.goto(BASE + "ogretmen-bul.html");
        await page.$eval("input[name=website]", (i) => (i.value = "x"));
        await page.click("#sendBtn");
        await page.waitForSelector("#done:not([hidden])");
        if (sent.length !== n) fail("öğretmen bul: tuzak alan doluyken istek gitti");

        // Sınav sonucunun altındaki bağlantı
        await page.goto(BASE + "sorular.html?ad=Baglanti%20Deneme&kod=OB-E2E&sinif=10&n=3");
        await page.waitForSelector("#exam:not([hidden])");
        await checkExam(page);
        const href = await page.getAttribute("#finderCta a", "href").catch(() => "");
        if (!(await page.isVisible("#finderCta")) || !/^ogretmen-bul\.html\?ders=(fizik|matematik)&sinif=10$/.test(href)) fail("öğretmen bul: sonuç altındaki bağlantı: " + href);
        await ctx.close();
      }
      if (errs.length) fail("öğretmen bul: " + errs.join(" | "));
      if (failures.length === before) ok("öğretmen bul: kapalı form, doğrulama, telefon, commit gövdesi, hata/tekrar, tuzak alan, sonuç bağlantısı");
    }

    // 4) Tüm şablonlar dar ekranda taşmıyor
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      for (const lang of ["tr", "en", "de"]) {
        await page.goto(BASE + "sorular.html?dil=" + lang);
        // Sayfa yalnız seçilen ders ve sınıfın dosyalarını indirir: denetim için hepsini getir
        await page.evaluate(() => new Promise((r) => qbSinifYukle("hepsi", r)));
        const bad = await page.evaluate(() => {
          document.getElementById("start").hidden = true;
          document.getElementById("exam").hidden = false;
          const list = document.getElementById("questions");
          list.innerHTML = "";
          // her kurgu ayrı çizilir (kurgulu kalıplarda şekil kurguya göre değişir)
          const all = [];
          QB.active().forEach((t, qi) => { for (let k = 0; k < QB.kurguCount(t); k++) all.push([t, qi, k]); });
          all.forEach(([t, qi, k]) => { for (const checked of [false, true]) list.append(UI.questionCard(QB.generate(t, "e2e" + qi, t.scenarios ? k : undefined), qi, UI.lang, { checked, resp: null })); });
          const W = document.documentElement.clientWidth, out = new Set();
          list.querySelectorAll("li.q").forEach((li, i) => { for (const el of li.querySelectorAll("*")) { const r = el.getBoundingClientRect(); if (r.width && r.right > W + 1) { const [t, , k] = all[Math.floor(i / 2)]; out.add(t.id + (t.scenarios ? " kurgu " + (k + 1) : "")); break; } } });
          return [...out];
        });
        if (bad.length) fail(`320 px (${lang}): taşan şablonlar: ${bad.join(", ")}`);
      }
      if (errs.length) fail("şablon çizimi: " + errs.join(" | "));
      ok("tüm şablonlar 320 px'te (3 dil) çizildi");
      await ctx.close();
    }
  } catch (e) {
    fail("beklenmeyen hata: " + e.message);
  } finally {
    await browser.close();
    server.close();
    labServer.close();
  }
  console.log(failures.length ? `\n${failures.length} hata.` : "\nUçtan uca denemeler geçti.");
  process.exit(failures.length ? 1 : 0);
})();
