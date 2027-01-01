// MATEMATİK · 12. sınıf (Maarif MAT.12 Nicelikler ve Değişimler: aritmetik ve geometrik diziler, sonlu toplamlar): şekilli
// dizi durumları. Dağ yolunda sıcaklık, dallanan bitki, eriyen mum, sayı doğrusunda eşit aralıklar, iki katına çıkan
// sıçramalar; doğrusal ve iki katına çıkan büyümenin karşılaştırılması, doğrularla düzlemi bölme, yinelemeli üye sayısı,
// üçgen piramit yığını, iki toplamdan geometrik dizi; açık uçlu yürüyüş planı, kare tahtada tane, üçgen dizilişte top,
// yavaşlayan fidan ve azalan sızıntı (#305). Sonsuz toplam kullanılmaz. Metinler ve şekiller bu proje için özgündür.
// Cevapları tools/solvers-matematik-12-dizi-sekil.js terimleri tek tek üretip sayarak bağımsız bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekil yardımcıları ----------
  // tablo: ilk sütun başlık; "?" hücresi vurgusuz yazılır
  const tablo = (f, satirlar, { ilk = 104, en = 50, boy = 30, not, ust = 12 } = {}) => {
    const W = ilk + en * (satirlar[0].length - 1) + 10, s = f.svg(Math.max(W, 200), boy * satirlar.length + 14 + (not ? 22 : 0));
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 6 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 6 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: i === 0 && j ? ust : j ? 12 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (not) s.add(et(f, W / 2, boy * satirlar.length + 26, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği; ust: sütun üstü yazılar (yoksa değer), birim: y ekseni adı
  const sutun = (f, adlar, deger, { birim, not, ust } = {}) => {
    const W = 320, H = 230, s = f.svg(W, H), x0 = 40, y0 = H - (not ? 44 : 30), y1 = 34, vmax = Math.max(...deger) * 1.12, bw = (W - x0 - 16) / adlar.length;
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.18; s.add(f.rect(x, y0 - h, bw * 0.64, h, "liq"), f.rect(x, y0 - h, bw * 0.64, h, "ln"), et(f, x + bw * 0.32, y0 + 15, e, { size: 11 }), et(f, x + bw * 0.32, y0 - h - 8, ust ? ust[i] : f.n(deger[i]), { size: 11, halo: true })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: seriler [{d: değerler, ad, cls}], her noktanın değeri yazılır (deger: false ise yazılmaz)
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax } = {}) => {
    const lej = seriler.some((q) => q.ad), W = 320, H = 236 + (lej ? 20 : 0), s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30) - (lej ? 20 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 && Y(t) + 17 < y0 - 12 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) { const lx = 56 + k * 130, ly = H - (not ? 30 : 16); s.add(f.line(lx, ly, lx + 24, ly, q.cls || "plot"), et(f, lx + 30, ly + 4, q.ad, { size: 11, a: "start" })); }
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");

  // ---------- dizi şekilleri ----------
  // dağ yolu: istasyonlar yükselen bir yol üzerinde; ilk üçünün sıcaklığı ve son istasyonun "?" yazısı
  const dag = (f, n, T0, k) => {
    const W = 320, H = 210, s = f.svg(W, H), x0 = 24, y0 = H - 24, x1 = W - 40, y1 = 40;
    s.add(f.poly([[x0 - 8, y0], [x1 + 30, y1 - 18], [x1 + 30, y0]], "liq"), f.line(x0 - 8, y0, W - 6, y0, "ln"));
    for (let i = 1; i <= n; i++) {
      const t = (i - 1) / (n - 1), x = x0 + t * (x1 - x0), y = y0 - 10 - t * (y0 - y1 - 10);
      s.add(f.dot(x, y, 3.4), et(f, x - 6, y + 16, i + ".", { size: 10, cls: "mut" }));
      if (i <= 3) s.add(et(f, x, y - 10, f.n(T0 - (i - 1) * k) + " °C", { size: 11, halo: true, cls: "b" }));
      else if (i === n) s.add(et(f, x, y - 10, "? °C", { size: 12, halo: true, cls: "b" }));
    }
    s.add(et(f, W / 2, 18, dil(f, "istasyonlar arası 300 m yükseliş", "300 m of climb between stations", "300 m Anstieg zwischen den Stationen"), { size: 11, cls: "mut" }));
    return s;
  };
  // dallanan bitki: gövde, her uç r dala ayrılır (iki kademe çizilir)
  const agac = (f, r) => {
    const W = 300, H = 210, s = f.svg(W, H), kok = [W / 2, H - 14];
    const dal = (p, aci, boy, kad) => {
      const q = [p[0] + boy * Math.cos(aci), p[1] - boy * Math.sin(aci)];
      s.add(f.line(p[0], p[1], q[0], q[1], kad === 0 ? "ln" : "ln"));
      if (kad < 2) { for (let j = 0; j < r; j++) { const a = aci + (j - (r - 1) / 2) * (kad === 0 ? 0.95 : 0.42); dal(q, a, boy * 0.78, kad + 1); } }
      else s.add(f.dot(q[0], q[1], 3));
      if (kad === 1) s.add(et(f, q[0] + 8 * Math.cos(aci + 1.2), q[1] - 6, "", { size: 10 }));
    };
    dal(kok, Math.PI / 2, 64, 0);
    s.add(et(f, 56, 30, dil(f, "2. kademe", "level 2", "2. Stufe"), { size: 11, cls: "mut" }), et(f, W / 2 + 78, 108, dil(f, "1. kademe", "level 1", "1. Stufe"), { size: 11, cls: "mut", a: "start" }));
    return s;
  };
  // sayı doğrusu: n eşit aralıklı çentik; etiketler {sıra: yazı}
  const dogru = (f, n, etiket) => {
    const W = 330, H = 96, s = f.svg(W, H), x0 = 22, x1 = W - 22, y = 48, X = (i) => x0 + ((i - 1) / (n - 1)) * (x1 - x0);
    s.add(f.arrow(x0 - 14, y, W - 4, y, "ln", 7));
    for (let i = 1; i <= n; i++) { const e = etiket[i]; s.add(f.line(X(i), y - 6, X(i), y + 6, "ln"), et(f, X(i), y + 22, i + ".", { size: 10, cls: "mut" })); if (e !== undefined) s.add(f.dot(X(i), y, 3.4), et(f, X(i), y - 12, e, { size: 12, cls: "b", halo: true })); }
    return s;
  };
  // sıçramalar: ilk üç sıçrama yayla, sonrası üç nokta
  const sicrama = (f, a) => {
    const W = 330, H = 150, s = f.svg(W, H), y = 118, x0 = 20, b = 30;
    s.add(f.line(x0 - 8, y, W - 8, y, "ln"));
    let x = x0;
    [1, 2, 4].forEach((k, i) => { const w = b * k * 1.05, m = x + w / 2, h = 20 + 14 * k; s.add(f.path(`M${x},${y} Q${m},${y - 2 * h} ${x + w},${y}`, "ln"), et(f, m, y - h - 7, f.n(a * k) + " cm", { size: 11, halo: true, cls: "b" }), et(f, m, y + 16, (i + 1) + ".", { size: 10, cls: "mut" }), f.dot(x, y, 3)); x += w; });
    s.add(f.dot(x, y, 3), et(f, x + 22, y - 6, "…", { size: 16, cls: "b" }));
    return s;
  };
  // üç doğru: büyük bir üçgen çizer; bölge numaraları üçgenin içine, kenarların ve köşelerin dışına yazılır
  const dogrular = (f) => {
    const W = 320, H = 210, s = f.svg(W, H), A = [160, 40], B = [70, 160], C = [250, 160];
    const uzat = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
    [[A, B], [B, C], [C, A]].forEach(([P, Q]) => { const a = uzat(P, Q, -0.45), b = uzat(P, Q, 1.45); s.add(f.line(a[0], a[1], b[0], b[1], "ln")); });
    const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], dis = (P, k) => [G[0] + (P[0] - G[0]) * k, G[1] + (P[1] - G[1]) * k];
    const yer = [G, dis([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], 2.1), dis([(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], 1.75), dis([(C[0] + A[0]) / 2, (C[1] + A[1]) / 2], 2.1), dis(A, 1.45), dis(B, 1.35), dis(C, 1.35)];
    yer.forEach((p, i) => s.add(et(f, p[0], p[1] + 5, String(i + 1), { size: 13, cls: "b", halo: true })));
    return s;
  };
  // üçgen piramit katları: ilk üç kat üstten görünüş
  const katlar = (f) => {
    const W = 330, H = 150, s = f.svg(W, H), r = 9;
    [1, 2, 3].forEach((k, j) => {
      const cx = 50 + j * 110, taban = 110;
      for (let sira = 0; sira < k; sira++) for (let t = 0; t <= sira; t++) s.add(f.circle(cx + (t - sira / 2) * 2 * r, taban - (k - 1 - sira) * 1.75 * r - 20, r, "obj"));
      s.add(et(f, cx, taban + 10, dil(f, k + ". kat: " + (k * (k + 1)) / 2, "layer " + k + ": " + (k * (k + 1)) / 2, k + ". Schicht: " + (k * (k + 1)) / 2), { size: 11, cls: "b" }));
    });
    s.add(et(f, W / 2, H - 8, dil(f, "katlar üstten görünüş; en üstteki 1. kat", "layers seen from above; the top one is layer 1", "Schichten von oben; die oberste ist die 1."), { size: 10, cls: "mut" }));
    return s;
  };
  // terim kutuları: a1 … a6, iki ikiliye toplam ayracı
  const kutular = (f, X, Y) => {
    const W = 330, H = 120, s = f.svg(W, H), w = 44, g = 8, x0 = 16, y = 56;
    for (let i = 0; i < 6; i++) { const x = x0 + i * (w + g); s.add(f.rect(x, y, w, 32, i === 5 ? "liq" : "thin"), et(f, x + w / 2, y + 21, i === 5 ? "a₆ = ?" : "a" + "₁₂₃₄₅"[i], { size: 12, cls: "b" })); }
    const ayrac = (i, et1) => { const xa = x0 + i * (w + g), xb = xa + 2 * w + g; s.add(f.polyline([[xa + 4, y - 6], [xa + 4, y - 14], [xb - 4, y - 14], [xb - 4, y - 6]], "ln"), et(f, (xa + xb) / 2, y - 22, et1, { size: 12, cls: "b" })); };
    ayrac(1, dil(f, "toplam " + f.n(X), "sum " + f.n(X), "Summe " + f.n(X))); ayrac(3, dil(f, "toplam " + f.n(Y), "sum " + f.n(Y), "Summe " + f.n(Y)));
    return s;
  };
  // kare tahta: ilk üç kare değerli, sonrakiler boş, bir kare "?"
  const tahta = (f, a, r, k) => {
    const W = 320, H = 120, s = f.svg(W, H), w = 36;
    for (let i = 0; i < 8; i++) { const x = 16 + i * w, y = 40; s.add(f.rect(x, y, w, w, i % 2 ? "liq" : "thin"), et(f, x + w / 2, y + w + 14, String(i + 1), { size: 10, cls: "mut" })); if (i < 3) s.add(et(f, x + w / 2, y + w / 2 + 4, f.n(a * r ** i), { size: 11, cls: "b" })); }
    s.add(et(f, W / 2, 24, dil(f, "her kare bir öncekinin " + r + " katı", "each square holds " + r + " times the previous", "jedes Feld enthält das " + r + "-Fache des vorigen"), { size: 11, cls: "mut" }));
    return s;
  };
  // üçgen dizilişte toplar (4 sıra)
  const ucgenTop = (f) => {
    const W = 260, H = 150, s = f.svg(W, H), r = 12;
    for (let sira = 0; sira < 4; sira++) { for (let t = 0; t <= sira; t++) s.add(f.circle(W / 2 + (t - sira / 2) * 2 * r, 26 + sira * 1.75 * r, r, "obj")); s.add(et(f, W / 2 + 74, 30 + sira * 1.75 * r, sira + 1 + ".", { size: 10, cls: "mut", a: "start" })); }
    return s;
  };

  // ---------- 1) kolay ----------
  kalip("mat-12-dizi-sekil-kolay", "mat-diziler", 12, 1, [
    // 1: dağ yolunda istasyon sıcaklıkları (azalan aritmetik dizi)
    K({ T0: ar(18, 30), k: ar(2, 4), n: ar(5, 8) }, "T0 - (n - 1) * k", ["T0 - n * k", "T0 - (n - 2) * k", "(n - 1) * k", "T0 + (n - 1) * k"], ["T0 - n * k > 0"],
      ["Bir dağ yolunda eteğindeki 1. istasyondan başlayarak her 300 m yükselişte bir ölçüm istasyonu vardır. Aynı anda ölçülen sıcaklık 1. istasyonda {T0} °C'dir ve her istasyonda bir öncekinden {k} °C düşüktür (şekil). {n}. istasyonda sıcaklık kaç °C'dir?", "Along a mountain road there is a weather station every 300 m of climb, starting with station 1 at the foot. At the same moment station 1 reads {T0} °C, and each station reads {k} °C less than the one before (figure). What does station {n} read, in °C?", "An einer Bergstraße steht ab der Station 1 am Fuß alle 300 m Anstieg eine Messstation. Zur selben Zeit misst Station 1 genau {T0} °C, jede weitere {k} °C weniger als die vorige (Abbildung). Wie viel °C misst Station {n}?"],
      [["Sıcaklıklar ortak farkı −{k} olan bir aritmetik dizidir: a₁ = {T0}.", "The readings form an arithmetic sequence with common difference −{k}: a₁ = {T0}.", "Die Werte bilden eine arithmetische Folge mit der Differenz −{k}: a₁ = {T0}."], "aₙ = a₁ + (n − 1)d", "a{n} = {T0} + ({n} − 1)(−{k}) = {y}"],
      { unit: "°C", figure: (u, f) => dag(f, u.n, u.T0, u.k) }),
    // 2: dallanan bitki (geometrik dizi)
    K({ r: v(2, 3), n: ar(3, 6) }, "pow(r, n)", ["pow(r, n - 1)", "pow(r, n + 1)", "r * n", "pow(n, r)"], ["pow(r, n) <= 250"],
      ["Bir bitki modelinde gövde 1. kademede {r} dala ayrılıyor. Sonraki her kademede, bir önceki kademedeki her dal ucu yine {r} dala ayrılıyor (şekilde ilk iki kademe). {n}. kademede kaç dal ucu vardır?", "In a plant model the stem splits into {r} branches at level 1. At every later level, each branch tip of the previous level again splits into {r} branches (the figure shows the first two levels). How many branch tips are there at level {n}?", "In einem Pflanzenmodell teilt sich der Stamm auf Stufe 1 in {r} Äste. Auf jeder weiteren Stufe teilt sich jede Astspitze der vorigen Stufe wieder in {r} Äste (Abbildung: die ersten zwei Stufen). Wie viele Astspitzen gibt es auf Stufe {n}?"],
      [["Dal ucu sayıları {r}, {=r*r}, {=r*r*r}, … ortak çarpanı {r} olan bir geometrik dizidir.", "The numbers of tips {r}, {=r*r}, {=r*r*r}, … form a geometric sequence with ratio {r}.", "Die Anzahlen {r}, {=r*r}, {=r*r*r}, … bilden eine geometrische Folge mit dem Faktor {r}."], "aₙ = a₁ · rⁿ⁻¹ = {r} · {r}<sup>{=n-1}</sup>", "a{n} = {r}<sup>{n}</sup> = {y}"],
      { figure: (u, f) => agac(f, u.r) }),
    // 3: eriyen mum (aritmetik dizide sıfır terimi)
    K({ d: ar(2, 4), t: ar(6, 12), h0: "d * t" }, "t", ["t - 1", "t + 1", "t + 2", "2 * t"], [],
      ["Yanan bir mumun boyu her saat eşit miktarda kısalıyor. Şekildeki grafik mumun boyunu yakıldığı anda ve 1. ile 2. saatlerin sonunda gösteriyor. Mum aynı hızla yanarsa kaçıncı saatin sonunda tamamen tükenir?", "A burning candle gets shorter by the same amount every hour. The chart shows its length when it was lit and at the end of hours 1 and 2. If it keeps burning at the same rate, at the end of which hour is it used up?", "Eine brennende Kerze wird jede Stunde um denselben Betrag kürzer. Das Diagramm zeigt ihre Länge beim Anzünden und am Ende der 1. und 2. Stunde. Am Ende welcher Stunde ist sie bei gleichem Tempo ganz abgebrannt?"],
      [["Boy saatte {h0} − {=h0-d} = {d} cm azalıyor.", "The length drops by {h0} − {=h0-d} = {d} cm per hour.", "Die Länge nimmt um {h0} − {=h0-d} = {d} cm pro Stunde ab."], ["n. saatin sonunda boy {h0} − {d}n olur.", "At the end of hour n the length is {h0} − {d}n.", "Am Ende der n-ten Stunde ist die Länge {h0} − {d}n."], "{h0} − {d}n = 0 ⇒ n = {y}"],
      { figure: (u, f) => sutun(f, [dil(f, "başta", "start", "Beginn"), dil(f, "1. saat", "hour 1", "1. Std."), dil(f, "2. saat", "hour 2", "2. Std.")], [u.h0, u.h0 - u.d, u.h0 - 2 * u.d], { birim: dil(f, "boy (cm)", "length (cm)", "Länge (cm)") }) }),
    // 4: sayı doğrusunda eşit aralıklı noktalar
    K({ p: ar(1, 9), s: ar(2, 6), k: ar(4, 6), m: ar(7, 9), q: "p + (k - 1) * s" }, "p + (m - 1) * s", ["p + m * s", "p + (m - 2) * s", "m * s", "q + m * s"], [],
      ["Sayı doğrusunda eşit aralıklarla işaretlenen noktalar soldan sağa bir aritmetik dizi oluşturuyor. Şekilde 1. noktanın değeri {p}, {k}. noktanın değeri {q} olarak verilmiştir. {m}. noktanın değeri kaçtır?", "Points marked at equal spacing on a number line form an arithmetic sequence from left to right. The figure gives point 1 the value {p} and point {k} the value {q}. What is the value of point {m}?", "Auf einem Zahlenstrahl bilden in gleichen Abständen markierte Punkte von links nach rechts eine arithmetische Folge. In der Abbildung hat Punkt 1 den Wert {p} und Punkt {k} den Wert {q}. Welchen Wert hat Punkt {m}?"],
      [["1. ile {k}. nokta arasında {=k-1} aralık var: d = ({q} − {p}) / {=k-1} = {s}", "Between points 1 and {k} there are {=k-1} gaps: d = ({q} − {p}) / {=k-1} = {s}", "Zwischen Punkt 1 und {k} liegen {=k-1} Abstände: d = ({q} − {p}) / {=k-1} = {s}"], "a{m} = {p} + ({m} − 1) · {s} = {y}"],
      { figure: (u, f) => dogru(f, u.m + 1, { 1: f.n(u.p), [u.k]: f.n(u.q), [u.m]: "?" }) }),
    // 5: iki katına çıkan sıçramalar (geometrik toplam)
    K({ a: v(2, 3, 5), n: ar(5, 7) }, "a * (pow(2, n) - 1)", ["a * pow(2, n - 1)", "a * (pow(2, n + 1) - 1)", "2 * a * n", "a * (pow(2, n - 1) - 1)"], [],
      ["Bir oyuncak kurbağa düz bir yolda hep aynı yöne sıçrıyor. 1. sıçraması {a} cm'dir ve her sıçraması bir öncekinin iki katı uzunluğundadır (şekil). {n} sıçramanın sonunda başladığı yerden kaç cm uzaktadır?", "A toy frog jumps along a straight path, always in the same direction. Its first jump is {a} cm and each jump is twice as long as the one before (figure). How far from its start is it after {n} jumps, in cm?", "Ein Spielzeugfrosch springt auf einem geraden Weg immer in dieselbe Richtung. Sein 1. Sprung ist {a} cm lang, jeder weitere doppelt so lang wie der vorige (Abbildung). Wie viele cm ist er nach {n} Sprüngen vom Start entfernt?"],
      [["Sıçramalar a₁ = {a}, r = 2 olan geometrik dizidir.", "The jumps form a geometric sequence with a₁ = {a}, r = 2.", "Die Sprünge bilden eine geometrische Folge mit a₁ = {a}, r = 2."], "Sₙ = a₁ · (rⁿ − 1) / (r − 1)", "S{n} = {a} · (2<sup>{n}</sup> − 1) = {y} cm"],
      { unit: "cm", figure: (u, f) => sicrama(f, u.a) }),
  ]);

  // ---------- 2) zor ----------
  kalip("mat-12-dizi-sekil-zor", "mat-diziler", 12, 3, [
    // 1: doğrusal büyüyen ile iki katına çıkan boy
    K({ A0: ar(20, 60), d: ar(3, 8), b: v(1, 2, 3), n: ar(6, 9) }, "n", ["n - 1", "n + 1", "n + 2", "n - 2"], ["b * pow(2, n - 1) > A0 + (n - 1) * d", "b * pow(2, n - 2) <= A0 + (n - 2) * d"],
      ["Bir serada iki fide izleniyor. A fidesinin boyu 1. gün {A0} mm'dir ve her gün {d} mm uzuyor. B fidesinin boyu 1. gün {b} mm'dir ve her gün bir önceki günün iki katı oluyor (şekilde ilk üç gün). B fidesinin boyu ilk kez kaçıncı gün A fidesinin boyunu geçer?", "Two seedlings are observed in a greenhouse. Seedling A is {A0} mm tall on day 1 and grows {d} mm every day. Seedling B is {b} mm tall on day 1 and doubles its height every day (the figure shows the first three days). On which day is B taller than A for the first time?", "In einem Gewächshaus werden zwei Setzlinge beobachtet. Setzling A ist am 1. Tag {A0} mm hoch und wächst jeden Tag {d} mm. Setzling B ist am 1. Tag {b} mm hoch und verdoppelt jeden Tag seine Höhe (Abbildung: die ersten drei Tage). An welchem Tag ist B zum ersten Mal höher als A?"],
      [["n. gün: A = {A0} + {d}(n − 1), B = {b} · 2ⁿ⁻¹", "Day n: A = {A0} + {d}(n − 1), B = {b} · 2ⁿ⁻¹", "Tag n: A = {A0} + {d}(n − 1), B = {b} · 2ⁿ⁻¹"], ["{=n-1}. gün: A = {=A0+(n-2)*d}, B = {=b*pow(2,n-2)}; B henüz geçmedi.", "Day {=n-1}: A = {=A0+(n-2)*d}, B = {=b*pow(2,n-2)}; B is not ahead yet.", "Tag {=n-1}: A = {=A0+(n-2)*d}, B = {=b*pow(2,n-2)}; B liegt noch nicht vorn."], ["{n}. gün: A = {=A0+(n-1)*d}, B = {=b*pow(2,n-1)}; B ilk kez önde.", "Day {n}: A = {=A0+(n-1)*d}, B = {=b*pow(2,n-1)}; B is ahead for the first time.", "Tag {n}: A = {=A0+(n-1)*d}, B = {=b*pow(2,n-1)}; B liegt zum ersten Mal vorn."]],
      { figure: (u, f) => cizgi(f, ["1.", "2.", "3."], [{ d: [u.A0, u.A0 + u.d, u.A0 + 2 * u.d], ad: "A", cls: "plot" }, { d: [u.b, 2 * u.b, 4 * u.b], ad: "B", cls: "dash" }], { birim: dil(f, "boy (mm)", "height (mm)", "Höhe (mm)") }) }),
    // 2: doğrularla düzlemi en çok bölgeye ayırma
    K({ n: ar(6, 12), j: ar(1, 6), T: "1 + (n - 1) * n / 2 + j" }, "n", ["n - 1", "n + 1", "n + 2", "n - 2"], ["j <= n"],
      ["Düzlemde çizilen doğrulardan hiçbir ikisi paralel değilse ve hiçbir üçü aynı noktadan geçmiyorsa, düzlem en çok sayıda bölgeye ayrılır. Şekilde 3 doğru düzlemi 7 bölgeye ayırmıştır. Düzlemi en az {T} bölgeye ayırmak için en az kaç doğru gerekir?", "If no two of the lines drawn in a plane are parallel and no three pass through one point, they cut the plane into the largest possible number of regions. In the figure 3 lines cut the plane into 7 regions. What is the smallest number of lines needed to cut the plane into at least {T} regions?", "Sind von den Geraden in einer Ebene keine zwei parallel und gehen keine drei durch einen Punkt, zerlegen sie die Ebene in möglichst viele Gebiete. In der Abbildung zerlegen 3 Geraden die Ebene in 7 Gebiete. Wie viele Geraden braucht man mindestens, um die Ebene in mindestens {T} Gebiete zu zerlegen?"],
      [["n. doğru önceki n − 1 doğruyu keser ve n yeni bölge ekler: Bₙ = Bₙ₋₁ + n, B₀ = 1.", "The n-th line crosses the n − 1 earlier lines and adds n new regions: Bₙ = Bₙ₋₁ + n, B₀ = 1.", "Die n-te Gerade schneidet die n − 1 früheren und fügt n neue Gebiete hinzu: Bₙ = Bₙ₋₁ + n, B₀ = 1."], "Bₙ = 1 + 1 + 2 + … + n = 1 + n(n + 1) / 2", "B{=n-1} = {=1+(n-1)*n/2} < {T} ≤ B{n} = {=1+n*(n+1)/2} ⇒ {y}"],
      { figure: (u, f) => dogrular(f) }),
    // 3: her ay yarısı kadar katılım, sonra ayrılanlar (yinelemeli dizi)
    K({ k: ar(1, 4), m: ar(1, 3), A: "16 * k", c: "4 * m" }, "54 * k - 19 * m", ["54 * k - 15 * m", "36 * k - 10 * m", "54 * k", "54 * k - 12 * m"], [],
      ["Bir kitap kulübünün 1. ayın başında {A} üyesi vardır. Her ay önce o anki üye sayısının yarısı kadar yeni üye katılıyor, ay sonunda da {c} üye ayrılıyor. Bir ayın sonundaki üye sayısı, sonraki ayın başındaki üye sayısıdır (şekil). 4. ayın başında kulübün kaç üyesi vardır?", "A book club has {A} members at the start of month 1. Each month first half as many new members as it has join, then {c} members leave at the end of the month. The number at the end of a month is the number at the start of the next (figure). How many members does the club have at the start of month 4?", "Ein Buchklub hat zu Beginn des 1. Monats {A} Mitglieder. Jeden Monat kommen zuerst halb so viele neue hinzu, wie er gerade hat, am Monatsende treten {c} aus. Der Stand am Monatsende ist der Stand zu Beginn des nächsten Monats (Abbildung). Wie viele Mitglieder hat der Klub zu Beginn des 4. Monats?"],
      ["aₙ₊₁ = aₙ + aₙ / 2 − {c} = 1,5 · aₙ − {c}", "a₂ = 1,5 · {A} − {c} = {=24*k-c}", "a₃ = 1,5 · {=24*k-c} − {c} = {=36*k-10*m}", "a₄ = 1,5 · {=36*k-10*m} − {c} = {y}"],
      { figure: (u, f) => tablo(f, [[dil(f, "ay başı", "start of month", "Monatsbeginn"), "1.", "2.", "3.", "4."], [dil(f, "üye", "members", "Mitglieder"), u.A, "?", "?", "?"]], { not: dil(f, "her ay: × 1,5, sonra − " + u.c, "each month: × 1.5, then − " + u.c, "jeden Monat: × 1,5, dann − " + u.c) }) }),
    // 4: üçgen piramit yığını, artan top
    K({ n: ar(5, 10), j: ar(1, 20), N: "n * (n + 1) * (n + 2) / 6 + j" }, "j", ["j + n * (n + 1) / 2", "(n + 1) * (n + 2) / 2 - j", "N - n * (n + 1) / 2", "j + n"], ["j < (n + 1) * (n + 2) / 2"],
      ["Özdeş toplar üçgen piramit biçiminde yığılıyor: en üstteki 1. katta 1 top, 2. katta 3, 3. katta 6 top vardır ve her kat bir üçgen dizilişidir (şekil). Elde {N} top vardır. Bu toplarla katları tam olan en yüksek piramit yapılırsa kaç top artar?", "Identical balls are stacked as a triangular pyramid: the top layer 1 has 1 ball, layer 2 has 3, layer 3 has 6, and every layer is a triangle (figure). There are {N} balls. If the tallest pyramid with complete layers is built from them, how many balls are left over?", "Gleiche Kugeln werden als dreiseitige Pyramide gestapelt: die oberste 1. Schicht hat 1 Kugel, die 2. hat 3, die 3. hat 6, und jede Schicht ist ein Dreieck (Abbildung). Es gibt {N} Kugeln. Wie viele bleiben übrig, wenn die höchste Pyramide mit vollständigen Schichten gebaut wird?"],
      [["k. katta k(k + 1) / 2 top; k katlı piramitte toplam k(k + 1)(k + 2) / 6 top.", "Layer k has k(k + 1) / 2 balls; a pyramid of k layers has k(k + 1)(k + 2) / 6 balls.", "Schicht k hat k(k + 1) / 2 Kugeln; eine Pyramide mit k Schichten hat k(k + 1)(k + 2) / 6 Kugeln."], ["{n} kat: {=n*(n+1)*(n+2)/6} top; {=n+1} kat: {=(n+1)*(n+2)*(n+3)/6} top (yetmez)", "{n} layers: {=n*(n+1)*(n+2)/6} balls; {=n+1} layers: {=(n+1)*(n+2)*(n+3)/6} balls (too many)", "{n} Schichten: {=n*(n+1)*(n+2)/6} Kugeln; {=n+1} Schichten: {=(n+1)*(n+2)*(n+3)/6} Kugeln (zu viele)"], ["Artan: {N} − {=n*(n+1)*(n+2)/6} = {y}", "Left over: {N} − {=n*(n+1)*(n+2)/6} = {y}", "Übrig: {N} − {=n*(n+1)*(n+2)/6} = {y}"]],
      { figure: (u, f) => katlar(f) }),
    // 5: iki ardışık ikilinin toplamından geometrik dizi
    K({ a: ar(1, 5), r: v(2, 3), X: "a * r * (1 + r)", Y: "a * pow(r, 3) * (1 + r)" }, "a * pow(r, 5)", ["a * pow(r, 4)", "a * pow(r, 6)", "Y", "Y * r"], [],
      ["Terimleri pozitif olan bir geometrik dizide a₂ + a₃ = {X} ve a₄ + a₅ = {Y} olarak veriliyor (şekil). Buna göre a₆ kaçtır?", "In a geometric sequence with positive terms, a₂ + a₃ = {X} and a₄ + a₅ = {Y} (figure). What is a₆?", "In einer geometrischen Folge mit positiven Gliedern gilt a₂ + a₃ = {X} und a₄ + a₅ = {Y} (Abbildung). Wie groß ist a₆?"],
      [["a₄ + a₅ = r² · (a₂ + a₃) ⇒ r² = {Y} / {X} = {=r*r}, r = {r}", "a₄ + a₅ = r² · (a₂ + a₃) ⇒ r² = {Y} / {X} = {=r*r}, r = {r}", "a₄ + a₅ = r² · (a₂ + a₃) ⇒ r² = {Y} / {X} = {=r*r}, r = {r}"], "a₁ · {r} · (1 + {r}) = {X} ⇒ a₁ = {a}", "a₆ = {a} · {r}⁵ = {y}"],
      { figure: (u, f) => kutular(f, u.X, u.Y) }),
  ]);

  // ---------- 3) açık uçlu ----------
  yazili("yazili-mat-12-dizi-sekil", "mat-diziler", 12, 2, [
    // 1: her gün biraz daha uzun yürüyüş
    { vars: { a: ar(2, 5), d: ar(1, 2), n1: ar(7, 12), n2: ar(5, 8), g: ar(6, 10), j: ar(1, 5), T: "(g - 1) * (2 * a + (g - 2) * d) / 2 + j" }, where: ["n1 != n2"],
      text: ["Bir öğrenci yürüyüş programına başlıyor: 1. gün {a} km yürüyor ve her gün bir önceki günden {d} km fazla yürüyor (şekilde ilk üç gün).", "A student starts a walking plan: on day 1 they walk {a} km, and every day they walk {d} km more than the day before (the figure shows the first three days).", "Eine Schülerin beginnt ein Wanderprogramm: Am 1. Tag geht sie {a} km, jeden Tag {d} km mehr als am Vortag (Abbildung: die ersten drei Tage)."],
      figure: (u, f) => sutun(f, ["1.", "2.", "3."], [u.a, u.a + u.d, u.a + 2 * u.d], { birim: dil(f, "yol (km)", "distance (km)", "Strecke (km)") }),
      parts: [M(["km", "km", "km"], "a + (n1 - 1) * d", 0, ["{n1}. gün kaç km yürür?", "How many km does the student walk on day {n1}?", "Wie viele km geht sie am {n1}. Tag?"], ["a{n1} = {a} + ({n1} − 1) · {d} = {=a+(n1-1)*d} km", "a{n1} = {a} + ({n1} − 1) · {d} = {=a+(n1-1)*d} km", "a{n1} = {a} + ({n1} − 1) · {d} = {=a+(n1-1)*d} km"]),
        M(["km", "km", "km"], "n2 * (2 * a + (n2 - 1) * d) / 2", 0, ["İlk {n2} günde toplam kaç km yürür?", "How many km does the student walk in the first {n2} days altogether?", "Wie viele km geht sie in den ersten {n2} Tagen insgesamt?"], ["S{n2} = {n2} · (2 · {a} + {=n2-1} · {d}) / 2 = {=n2*(2*a+(n2-1)*d)/2} km", "S{n2} = {n2} · (2 · {a} + {=n2-1} · {d}) / 2 = {=n2*(2*a+(n2-1)*d)/2} km", "S{n2} = {n2} · (2 · {a} + {=n2-1} · {d}) / 2 = {=n2*(2*a+(n2-1)*d)/2} km"]),
        M(["", "", ""], "g", 0, ["Toplam yürüdüğü yol ilk kez kaçıncı gün {T} km'yi aşar?", "On which day does the total distance first exceed {T} km?", "An welchem Tag übersteigt die Gesamtstrecke zum ersten Mal {T} km?"], ["S{=g-1} = {=(g-1)*(2*a+(g-2)*d)/2} ≤ {T}, S{g} = {=g*(2*a+(g-1)*d)/2} > {T} ⇒ {g}. gün", "S{=g-1} = {=(g-1)*(2*a+(g-2)*d)/2} ≤ {T}, S{g} = {=g*(2*a+(g-1)*d)/2} > {T} ⇒ day {g}", "S{=g-1} = {=(g-1)*(2*a+(g-2)*d)/2} ≤ {T}, S{g} = {=g*(2*a+(g-1)*d)/2} > {T} ⇒ Tag {g}"])] },
    // 2: kare tahtada her karede katlanan tane
    { vars: { a: v(1, 2, 3), r: v(2, 3), k: ar(6, 9), g: ar(6, 10), N: "a * pow(r, g - 2) + ceil((a * pow(r, g - 1) - a * pow(r, g - 2)) / 2)" }, where: ["a * pow(r, k) <= 30000", "a * pow(r, g - 1) <= 60000"],
      text: ["Bir tahtanın karelerine tane konuyor: 1. kareye {a} tane konuyor ve her kareye bir öncekinin {r} katı tane konuyor (şekil).", "Grains are placed on the squares of a board: square 1 gets {a} grains, and each square gets {r} times as many as the one before (figure).", "Auf die Felder eines Bretts werden Körner gelegt: Feld 1 bekommt {a} Körner, jedes weitere das {r}-Fache des vorigen (Abbildung)."],
      figure: (u, f) => tahta(f, u.a, u.r, u.k),
      parts: [M(["", "", ""], "a * pow(r, k - 1)", 0, ["{k}. karede kaç tane vardır?", "How many grains are on square {k}?", "Wie viele Körner liegen auf Feld {k}?"], ["a{k} = {a} · {r}<sup>{=k-1}</sup> = {=a*pow(r,k-1)}", "a{k} = {a} · {r}<sup>{=k-1}</sup> = {=a*pow(r,k-1)}", "a{k} = {a} · {r}<sup>{=k-1}</sup> = {=a*pow(r,k-1)}"]),
        M(["", "", ""], "a * (pow(r, k) - 1) / (r - 1)", 0, ["İlk {k} karede toplam kaç tane vardır?", "How many grains are on the first {k} squares altogether?", "Wie viele Körner liegen auf den ersten {k} Feldern zusammen?"], ["S{k} = {a} · ({r}<sup>{k}</sup> − 1) / ({r} − 1) = {=a*(pow(r,k)-1)/(r-1)}", "S{k} = {a} · ({r}<sup>{k}</sup> − 1) / ({r} − 1) = {=a*(pow(r,k)-1)/(r-1)}", "S{k} = {a} · ({r}<sup>{k}</sup> − 1) / ({r} − 1) = {=a*(pow(r,k)-1)/(r-1)}"]),
        M(["", "", ""], "g", 0, ["Bir karedeki tane sayısı ilk kez kaçıncı karede {N} sayısını geçer?", "On which square is the number of grains greater than {N} for the first time?", "Auf welchem Feld liegen zum ersten Mal mehr als {N} Körner?"], ["a{=g-1} = {=a*pow(r,g-2)} ≤ {N}, a{g} = {=a*pow(r,g-1)} > {N} ⇒ {g}. kare", "a{=g-1} = {=a*pow(r,g-2)} ≤ {N}, a{g} = {=a*pow(r,g-1)} > {N} ⇒ square {g}", "a{=g-1} = {=a*pow(r,g-2)} ≤ {N}, a{g} = {=a*pow(r,g-1)} > {N} ⇒ Feld {g}"])] },
    // 3: üçgen dizilişte toplar
    { vars: { k: ar(6, 12), g: ar(9, 15), j: ar(0, 14), N: "g * (g + 1) / 2 + j" }, where: ["j <= g", "k != g"],
      text: ["Bilye oyununda toplar şekildeki gibi üçgen biçiminde diziliyor: 1. sırada 1, 2. sırada 2, … top vardır ve her sıra bir öncekinden 1 top fazladır.", "In a marble game the balls are set out in a triangle as in the figure: row 1 has 1 ball, row 2 has 2, …, and each row has 1 ball more than the one before.", "Bei einem Kugelspiel werden die Kugeln wie in der Abbildung als Dreieck gelegt: Reihe 1 hat 1 Kugel, Reihe 2 hat 2, …, jede Reihe eine Kugel mehr als die vorige."],
      figure: (u, f) => ucgenTop(f),
      parts: [M(["", "", ""], "k * (k + 1) / 2", 0, ["{k} sıralı bir üçgende kaç top vardır?", "How many balls are in a triangle with {k} rows?", "Wie viele Kugeln hat ein Dreieck mit {k} Reihen?"], ["1 + 2 + … + {k} = {k} · {=k+1} / 2 = {=k*(k+1)/2}", "1 + 2 + … + {k} = {k} · {=k+1} / 2 = {=k*(k+1)/2}", "1 + 2 + … + {k} = {k} · {=k+1} / 2 = {=k*(k+1)/2}"]),
        M(["", "", ""], "g", 0, ["Elde {N} top vardır. Sıraları tam olan en büyük üçgen kaç sıralı olur?", "There are {N} balls. How many rows does the largest triangle with complete rows have?", "Es gibt {N} Kugeln. Wie viele Reihen hat das größte Dreieck mit vollständigen Reihen?"], ["{g} sıra: {=g*(g+1)/2} ≤ {N}; {=g+1} sıra: {=(g+1)*(g+2)/2} > {N} ⇒ {g} sıra", "{g} rows: {=g*(g+1)/2} ≤ {N}; {=g+1} rows: {=(g+1)*(g+2)/2} > {N} ⇒ {g} rows", "{g} Reihen: {=g*(g+1)/2} ≤ {N}; {=g+1} Reihen: {=(g+1)*(g+2)/2} > {N} ⇒ {g} Reihen"]),
        M(["", "", ""], "(g + 1) * (g + 2) / 2 - N", 0, ["Bu üçgene bir sıra daha eklemek için kaç top eksiktir?", "How many balls are missing to add one more row to this triangle?", "Wie viele Kugeln fehlen, um dem Dreieck noch eine Reihe anzufügen?"], ["{=(g+1)*(g+2)/2} − {N} = {=(g+1)*(g+2)/2-N}", "{=(g+1)*(g+2)/2} − {N} = {=(g+1)*(g+2)/2-N}", "{=(g+1)*(g+2)/2} − {N} = {=(g+1)*(g+2)/2-N}"])] },
    // 4: her yıl bir öncekinin yarısı kadar uzayan fidan
    { vars: { m: ar(2, 6), a: "16 * m", h0: ar(40, 90), g: ar(6, 9) }, where: ["a / pow(2, g - 1) < 1", "a / pow(2, g - 2) >= 1"],
      text: ["Dikildiğinde boyu {h0} cm olan bir fidan 1. yıl {a} cm uzuyor. Sonraki her yıl, bir önceki yılın yarısı kadar uzuyor (şekilde ilk üç yılın uzaması).", "A sapling is {h0} cm tall when planted and grows {a} cm in year 1. Every later year it grows half as much as in the year before (the figure shows the growth in the first three years).", "Ein Setzling ist beim Pflanzen {h0} cm hoch und wächst im 1. Jahr {a} cm. In jedem weiteren Jahr wächst er halb so viel wie im Vorjahr (Abbildung: Zuwachs der ersten drei Jahre)."],
      figure: (u, f) => sutun(f, [dil(f, "1. yıl", "year 1", "1. Jahr"), dil(f, "2. yıl", "year 2", "2. Jahr"), dil(f, "3. yıl", "year 3", "3. Jahr")], [u.a, u.a / 2, u.a / 4], { birim: dil(f, "uzama (cm)", "growth (cm)", "Zuwachs (cm)") }),
      parts: [M(["cm", "cm", "cm"], "a / 8", 0, ["4. yıl kaç cm uzar?", "How many cm does it grow in year 4?", "Wie viele cm wächst er im 4. Jahr?"], ["a₄ = {a} · (1/2)³ = {=a/8} cm", "a₄ = {a} · (1/2)³ = {=a/8} cm", "a₄ = {a} · (1/2)³ = {=a/8} cm"]),
        M(["cm", "cm", "cm"], "h0 + 15 * a / 8", 0, ["4. yılın sonunda fidanın boyu kaç cm olur?", "How tall is the sapling at the end of year 4, in cm?", "Wie hoch ist der Setzling am Ende des 4. Jahres, in cm?"], ["S₄ = {a} · (1 − (1/2)⁴) / (1 − 1/2) = {=15*a/8}; boy {h0} + {=15*a/8} = {=h0+15*a/8} cm", "S₄ = {a} · (1 − (1/2)⁴) / (1 − 1/2) = {=15*a/8}; height {h0} + {=15*a/8} = {=h0+15*a/8} cm", "S₄ = {a} · (1 − (1/2)⁴) / (1 − 1/2) = {=15*a/8}; Höhe {h0} + {=15*a/8} = {=h0+15*a/8} cm"]),
        M(["", "", ""], "g", 0, ["Yıllık uzama ilk kez kaçıncı yıl 1 cm'nin altına düşer?", "In which year is the yearly growth below 1 cm for the first time?", "In welchem Jahr liegt der jährliche Zuwachs zum ersten Mal unter 1 cm?"], ["a{=g-1} = {a} / 2<sup>{=g-2}</sup> = {=a/pow(2,g-2):2} ≥ 1, a{g} = {=a/pow(2,g-1):2} < 1 ⇒ {g}. yıl", "a{=g-1} = {a} / 2<sup>{=g-2}</sup> = {=a/pow(2,g-2):2} ≥ 1, a{g} = {=a/pow(2,g-1):2} < 1 ⇒ year {g}", "a{=g-1} = {a} / 2<sup>{=g-2}</sup> = {=a/pow(2,g-2):2} ≥ 1, a{g} = {=a/pow(2,g-1):2} < 1 ⇒ Jahr {g}"])] },
    // 5: her saat azalan sızıntı
    { vars: { d: ar(1, 3), t: ar(6, 12), a: "d * t", k: ar(3, 5) }, where: ["k < t"],
      text: ["Bir depodaki çatlaktan 1. saatte {a} L su sızıyor. Çatlak kendiliğinden daraldığı için her saat sızan su bir önceki saattekinden {d} L azdır (şekilde ilk üç saat). Sızan su miktarı 0 olunca sızıntı durur.", "Water leaks from a crack in a tank: {a} L in hour 1. As the crack slowly closes, each hour {d} L less leaks than in the hour before (the figure shows the first three hours). The leak stops when the amount reaches 0.", "Aus einem Riss in einem Tank laufen in der 1. Stunde {a} L Wasser. Da sich der Riss langsam schließt, läuft jede Stunde {d} L weniger als in der vorigen (Abbildung: die ersten drei Stunden). Bei 0 L hört das Lecken auf."],
      figure: (u, f) => sutun(f, [dil(f, "1. saat", "hour 1", "1. Std."), dil(f, "2. saat", "hour 2", "2. Std."), dil(f, "3. saat", "hour 3", "3. Std.")], [u.a, u.a - u.d, u.a - 2 * u.d], { birim: dil(f, "sızan su (L)", "leak (L)", "Leck (L)") }),
      parts: [M(["L", "L", "L"], "k * (2 * a - (k - 1) * d) / 2", 0, ["İlk {k} saatte toplam kaç L su sızar?", "How many litres leak in the first {k} hours altogether?", "Wie viele Liter laufen in den ersten {k} Stunden zusammen aus?"], ["S{k} = {k} · (2 · {a} − {=k-1} · {d}) / 2 = {=k*(2*a-(k-1)*d)/2} L", "S{k} = {k} · (2 · {a} − {=k-1} · {d}) / 2 = {=k*(2*a-(k-1)*d)/2} L", "S{k} = {k} · (2 · {a} − {=k-1} · {d}) / 2 = {=k*(2*a-(k-1)*d)/2} L"]),
        M(["", "", ""], "t + 1", 0, ["Sızan su kaçıncı saatte 0 olur?", "In which hour does the amount that leaks reach 0?", "In welcher Stunde erreicht die ausgelaufene Menge 0?"], ["aₙ = {a} − {d}(n − 1) = 0 ⇒ n − 1 = {t} ⇒ n = {=t+1}", "aₙ = {a} − {d}(n − 1) = 0 ⇒ n − 1 = {t} ⇒ n = {=t+1}", "aₙ = {a} − {d}(n − 1) = 0 ⇒ n − 1 = {t} ⇒ n = {=t+1}"]),
        M(["L", "L", "L"], "t * (a + d) / 2", 0, ["Sızıntı durana kadar toplam kaç L su sızar?", "How many litres leak altogether before the leak stops?", "Wie viele Liter laufen insgesamt aus, bis das Lecken aufhört?"], ["Sızan saatler 1, 2, …, {t}: S{t} = {t} · ({a} + {d}) / 2 = {=t*(a+d)/2} L", "Hours with a leak 1, 2, …, {t}: S{t} = {t} · ({a} + {d}) / 2 = {=t*(a+d)/2} L", "Stunden mit Leck 1, 2, …, {t}: S{t} = {t} · ({a} + {d}) / 2 = {=t*(a+d)/2} L"])] },
  ]);
})();
