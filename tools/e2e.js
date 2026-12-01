#!/usr/bin/env node
// Tarayıcıda uçtan uca deneme (isteğe bağlı; CI'da çalışmaz, Playwright gerektirir):
//   npm install -g playwright && npx playwright install chromium
//   node tools/e2e.js
// Siteyi kendi küçük sunucusuyla açar ve şunları dener:
//   1) Her sayfa masaüstü (1280 px) ve telefonda (iPhone SE 320 px, iPhone 13 390 px) konsol hatası
//      vermeden açılıyor, yatay kaydırma yok.
//   2) Öğrenci: sınıf seç → ad + kod → soruları çöz → kontrol et → PDF indir.
//   3) Öğretmen: cevap anahtarı + öğrenci bağlantısı; siteyi daha önce kullanmış bir öğrenci
//      bağlantıyla açınca soruları anahtarla aynı mı?
//   3a) Soru sayısı: tek kalıplı konuda istenen sayı + açıklama, anahtar tutarlılığı, boş seçim mesajı,
//       birimli / binlik ayırıcılı açık uçlu cevap.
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

const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = path.join(ROOT, p === "/" ? "index.html" : p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

const failures = [];
const fail = (m) => { failures.push(m); console.log("HATA:  " + m); };
const ok = (m) => console.log("tamam: " + m);
const IGNORE = /fonts\.(googleapis|gstatic)|apis\.google|googleapis\.com|firebase|gstatic|ERR_TUNNEL|ERR_NAME|ERR_INTERNET|net::ERR/;

function watch(page, errs) {
  page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !IGNORE.test(m.text())) errs.push("console: " + m.text()); });
}

server.listen(0, "127.0.0.1", async () => {
  const BASE = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  // İnternete çıkan istekleri kes (çevrim dışı okul ağı gibi)
  const block = (ctx) => ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  try {
    // 1) Sayfalar
    const PAGES = ["index", "sorular", "ogretmen", "sss", "hesap", "laboratuvar", "gizlilik", "ders"];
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

    // 1b) Laboratuvar deneyleri dar telefonda
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      await page.goto(BASE + "laboratuvar.html");
      const links = await page.$$eval('main a[href^="#"]', (a) => a.map((x) => x.getAttribute("href")));
      for (const h of links) {
        await page.goto(BASE + "laboratuvar.html" + h);
        await page.waitForTimeout(300);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (sw > 0) fail(`laboratuvar ${h} (320 px): yatay kaydırma (${sw} px)`);
      }
      if (errs.length) fail("laboratuvar: " + errs.join(" | "));
      ok(`laboratuvar: ${links.length} deney 320 px'te açıldı`);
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
      await page.click("#checkBtn");
      const score = await page.textContent("#score");
      if (!/\d/.test(score)) fail("öğrenci: kontrol sonrası puan görünmedi");
      const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 30000 }), page.click("#pdfBtn")]);
      const size = fs.statSync(await dl.path()).size;
      if (size < 5000) fail(`öğrenci: PDF çok küçük (${size} bayt)`);
      if (errs.length) fail("öğrenci akışı: " + errs.join(" | "));
      ok(`öğrenci akışı (${score.trim()}, PDF ${size} bayt)`);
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
      await sp.click("#checkBtn");
      const shown = await sp.$$eval("#questions > li", (lis) => lis.map((li) => { const r = li.querySelector(".choice.is-right .letter"); return r ? r.textContent.replace(")", "").trim() : "rubrik"; }));
      const same = key.every((k, i) => k.length > 1 || k === shown[i]);
      if (!same) fail(`öğretmen anahtarı (${key.join(",")}) öğrencinin sorularıyla (${shown.join(",")}) uyuşmuyor`);
      else ok("öğretmen anahtarı öğrenci bağlantısıyla aynı");
      await ctx.close();
      await sctx.close();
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
      await page.$$eval("#topics input", (a) => a.forEach((x) => { x.checked = x.value === "hareket"; }));
      await page.fill("#code", "AZ-KALIP");
      await page.fill("#count", "10");
      await page.fill("#students", "Ali Veli");
      await page.click("#keyForm button[type=submit]");
      await page.waitForSelector("#shareBox:not([hidden])");
      const key = await page.$$eval("#keyOut tbody tr:first-child td", (tds) => tds.slice(1).map((td) => td.textContent.trim()));
      const link = await page.inputValue("#shareLink");
      if (key.length !== 10) fail(`az kalıp: öğretmen anahtarında 10 soru bekleniyordu, ${key.length} var`);
      const sp = await ctx.newPage();
      watch(sp, errs);
      await sp.goto(link + "&ad=" + encodeURIComponent("Ali Veli"));
      await sp.waitForSelector("#exam:not([hidden])");
      const n = await sp.$$eval("#questions > li", (a) => a.length);
      const note = await sp.$eval("#countNote", (e) => (e.hidden ? "" : e.textContent)).catch(() => "");
      if (n !== 10) fail(`az kalıp: öğrenciye 10 soru bekleniyordu, ${n} geldi`);
      if (!note) fail("az kalıp: kalıp tekrarı açıklaması görünmedi");
      await sp.click("#checkBtn");
      const shown = await sp.$$eval("#questions > li", (lis) => lis.map((li) => { const r = li.querySelector(".choice.is-right .letter"); return r ? r.textContent.replace(")", "").trim() : "rubrik"; }));
      if (!key.every((k, i) => k.length > 1 || k === shown[i])) fail(`az kalıp: anahtar (${key.join(",")}) öğrenciyle (${shown.join(",")}) uyuşmuyor`);
      // Boş seçim: sınav açılmamalı, mesaj görünmeli
      await sp.goto(BASE + "sorular.html?ad=Ali&kod=BOS&n=10&sinif=9&konu=hareket&zorluk=3");
      await sp.waitForTimeout(300);
      const emptyOk = await sp.evaluate(() => document.getElementById("exam").hidden && !!document.getElementById("noMatchNote") && !document.getElementById("noMatchNote").hidden);
      if (!emptyOk) fail("boş seçim: mesaj yerine boş sınav açıldı");
      // Açık uçlu cevap: birimli ve binlik ayırıcılı yazım doğru sayılmalı
      await sp.goto(BASE + "sorular.html?ad=Ali&kod=BIRIM&n=1&sinif=9&konu=hareket");
      await sp.waitForSelector("#exam:not([hidden])");
      const typed = await sp.evaluate(() => {
        const inst = QB.buildExam({ student: "Ali", code: "BIRIM", count: 1, topics: ["hareket"], group: "9" })[0];
        const c = inst.choices.findIndex((x) => x.correct);
        const r = document.querySelector(`#q0c${c}`);
        r.checked = true; r.dispatchEvent(new Event("change"));
        const open = { ...inst, choices: null };
        return ["80 km", QB.formatNum(80, 0, "tr") + " km/sa"].map((s) => QB.isCorrect({ ...open, answer: 80, d: 0 }, s)).concat(QB.isCorrect({ ...open, answer: 6300, d: 0 }, "6.300 J"));
      });
      if (typed.some((x) => !x)) fail(`açık uçlu cevap okuma (birim/binlik): ${JSON.stringify(typed)}`);
      await sp.click("#checkBtn");
      if (!/1 \/ 1/.test(await sp.textContent("#score"))) fail("az kalıp: doğru cevapla 1/1 alınamadı");
      if (errs.length) fail("soru sayısı: " + errs.join(" | "));
      else ok("istenen soru sayısı (tek kalıplı konu), anahtar tutarlılığı, boş seçim mesajı");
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

    // 4) Tüm şablonlar dar ekranda taşmıyor
    {
      const ctx = await browser.newContext(devices["iPhone SE"]);
      await block(ctx);
      const page = await ctx.newPage();
      const errs = [];
      watch(page, errs);
      for (const lang of ["tr", "en", "de"]) {
        await page.goto(BASE + "sorular.html?dil=" + lang);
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
  }
  console.log(failures.length ? `\n${failures.length} hata.` : "\nUçtan uca denemeler geçti.");
  process.exit(failures.length ? 1 : 0);
});
