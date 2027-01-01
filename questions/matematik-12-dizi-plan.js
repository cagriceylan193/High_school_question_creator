// MATEMATİK · 12. sınıf (Maarif MAT.12 Nicelikler ve Değişimler: aritmetik ve geometrik diziler, sonlu toplamlar): dizi
// planları. Çit direkleri, yarıya inen buz kalıbı, ayın salı günleri, ağacın büyüyen gövdesi, ileri geri sıçrayan kurbağa;
// grafikteki iki terimden toplam, kuyudaki salyangoz, iki dizinin ortak terimleri, son terimden geometrik toplam, köşegen
// numaralı tablo; açık uçlu etaplar, yarısı kullanılan depo, büyütülen fotoğraf, ev numaraları, hızlanan koşu bandı ve
// toplam sembolüyle yazılmış sonlu toplamlar (#305). Sonsuz toplam kullanılmaz. Metinler ve şekiller bu proje için
// özgündür. Cevapları tools/solvers-matematik-12-dizi-plan.js terimleri tek tek üretip döngüyle sayarak bağımsız bulur.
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

  // ---------- dizi planı şekilleri ----------
  // çit: n direk; 1. ile k. direk arasında "L m" ayracı, son direkte "?"
  const cit = (f, n, k, L) => {
    const W = 330, H = 152, s = f.svg(W, H), x0 = 20, x1 = W - 20, y = 96, X = (i) => x0 + ((i - 1) / (n - 1)) * (x1 - x0);
    s.add(f.line(x0 - 10, y, W - 6, y, "ln"), f.line(x0, y - 30, x1, y - 30, "thin"), f.line(x0, y - 16, x1, y - 16, "thin"));
    for (let i = 1; i <= n; i++) s.add(f.rect(X(i) - 3, y - 40, 6, 40, "obj"), et(f, X(i), y + 14, String(i), { size: 9, cls: "mut" }));
    s.add(f.polyline([[X(1), y - 48], [X(1), y - 56], [X(k), y - 56], [X(k), y - 48]], "ln"), et(f, (X(1) + X(k)) / 2, y - 62, L + " m", { size: 12, cls: "b", halo: true }));
    s.add(f.polyline([[X(1), y + 22], [X(1), y + 30], [X(n), y + 30], [X(n), y + 22]], "dash"), et(f, (X(1) + X(n)) / 2, y + 42, "? m", { size: 12, cls: "b", halo: true }));
    return s;
  };
  // takvim: yalnız ilk haftanın günleri yazılı, salı sütunu vurgulu, ilk salı halkalı
  const takvim = (f, p) => {
    const W = 300, H = 200, s = f.svg(W, H), x0 = 12, y0 = 30, w = 39, h = 30, ilk = (((1 - (p - 1)) % 7) + 7) % 7;
    const gun = f.t({ tr: "Pzt Sal Çar Per Cum Cmt Paz", en: "Mon Tue Wed Thu Fri Sat Sun", de: "Mo Di Mi Do Fr Sa So" }).split(" ");
    gun.forEach((g, j) => s.add(f.rect(x0 + j * w, y0 - 22, w, 22, j === 1 ? "liq" : "thin"), et(f, x0 + j * w + w / 2, y0 - 7, g, { size: 11, cls: "b" })));
    for (let r = 0; r < 5; r++) for (let j = 0; j < 7; j++) s.add(f.rect(x0 + j * w, y0 + r * h, w, h, j === 1 ? "liq" : "thin"));
    for (let d = 1; d <= 7; d++) { const c = (ilk + d - 1) % 7, r = Math.floor((ilk + d - 1) / 7), cx = x0 + c * w + w / 2, cy = y0 + r * h + h / 2; if (d === p) s.add(f.circle(cx, cy, 12, "ln")); s.add(et(f, cx, cy + 4, String(d), { size: 12, cls: d === p ? "b" : undefined })); }
    return s;
  };
  // ağaç halkaları: üç halka, yarıçap yazıları
  const halkalar = (f, r1, d) => {
    const W = 320, H = 200, s = f.svg(W, H), cx = 100, cy = 100, k = 60 / (r1 + 2 * d);
    [2, 1, 0].forEach((i) => s.add(f.circle(cx, cy, (r1 + i * d) * k + 14, i === 0 ? "liq" : "thin")));
    s.add(f.dot(cx, cy, 2.5));
    [0, 1, 2].forEach((i) => { const r = (r1 + i * d) * k + 14; s.add(f.line(cx, cy, cx + r * Math.cos(-0.5 + i * 0.5), cy + r * Math.sin(-0.5 + i * 0.5), "thin")); s.add(et(f, 186, 56 + i * 44, dil(f, i + 1 + ". yıl: " + (r1 + i * d) + " mm", "year " + (i + 1) + ": " + (r1 + i * d) + " mm", (i + 1) + ". Jahr: " + (r1 + i * d) + " mm"), { size: 11, a: "start", cls: i === 0 ? "b" : undefined })); });
    s.add(et(f, 186, 36, dil(f, "yarıçap", "radius", "Radius"), { size: 11, cls: "mut", a: "start" }));
    return s;
  };
  // ileri geri sıçrayan kurbağa: ilk dört sıçrama
  const ileriGeri = (f) => {
    const W = 330, H = 170, s = f.svg(W, H), y = 140, X = (t) => 165 + t * 38;
    s.add(f.arrow(12, y, W - 6, y, "ln", 7));
    for (let t = -3; t <= 3; t++) s.add(f.line(X(t), y - 5, X(t), y + 5, "ln"), et(f, X(t), y + 20, t < 0 ? "−" + -t : String(t), { size: 11 }));
    let x = 0; [1, -2, 3, -4].forEach((u, i) => { const x2 = x + u, h = 18 + i * 20; s.add(f.path(`M${X(x)},${y} Q${(X(x) + X(x2)) / 2},${y - 2 * h} ${X(x2)},${y}`, i % 2 ? "dash" : "ln"), et(f, (X(x) + X(x2)) / 2, y - h - 6, (i + 1) + ".", { size: 11, cls: "b", halo: true })); x = x2; });
    s.add(f.dot(X(0), y, 3.5));
    return s;
  };
  // koordinat düzleminde iki nokta: (3, a3), (8, a8)
  const ikiNokta = (f, p, q) => {
    const W = 300, H = 220, s = f.svg(W, H), x0 = 36, y0 = H - 28, xm = 10, ym = Math.max(p[1], q[1]) * 1.2, X = (t) => x0 + (t / xm) * (W - x0 - 20), Y = (t) => y0 - (t / ym) * (y0 - 20);
    s.add(f.arrow(x0, y0, W - 6, y0, "ln", 7), f.arrow(x0, y0, x0, 10, "ln", 7), et(f, W - 10, y0 - 8, "n", { size: 12, cls: "mut" }), et(f, x0 + 14, 18, "aₙ", { size: 12, cls: "mut" }));
    for (let t = 1; t <= 9; t++) s.add(f.line(X(t), y0 - 3, X(t), y0 + 3, "ln"), et(f, X(t), y0 + 16, String(t), { size: 10, cls: "mut" }));
    [p, q].forEach((P) => s.add(f.line(X(P[0]), y0, X(P[0]), Y(P[1]), "dash"), f.line(x0, Y(P[1]), X(P[0]), Y(P[1]), "dash"), f.dot(X(P[0]), Y(P[1]), 4), et(f, x0 - 6, Y(P[1]) + 4, f.n(P[1]), { size: 11, a: "end", cls: "b" })));
    return s;
  };
  // kuyu: derinlik H, gündüz +a, gece −b
  const kuyu = (f, H, a, b) => {
    const W = 300, Hs = 220, s = f.svg(W, Hs), x = 80, w = 70, yt = 30, yb = Hs - 20;
    s.add(f.rect(x, yt, w, yb - yt, "liq"), f.line(x, yt, x, yb, "ln"), f.line(x + w, yt, x + w, yb, "ln"), f.line(x, yb, x + w, yb, "ln"), f.line(x - 40, yt, x, yt, "ln"), f.line(x + w, yt, x + w + 40, yt, "ln"));
    s.add(f.arrow(x - 18, yb, x - 18, yt, "ln", 6), et(f, x - 24, (yt + yb) / 2, H + " dm", { size: 12, cls: "b", a: "end" }));
    s.add(f.circle(x + w / 2, yb - 10, 7, "obj"));
    s.add(f.arrow(x + w + 24, yb - 20, x + w + 24, yb - 80, "ln", 6), et(f, x + w + 32, yb - 50, dil(f, "gündüz +" + a + " dm", "day +" + a + " dm", "Tag +" + a + " dm"), { size: 11, a: "start" }));
    s.add(f.arrow(x + w + 24, yb - 130, x + w + 24, yb - 100, "dash", 6), et(f, x + w + 32, yb - 112, dil(f, "gece −" + b + " dm", "night −" + b + " dm", "Nacht −" + b + " dm"), { size: 11, a: "start" }));
    return s;
  };
  // iki dizinin ilk terimleri, ortaklar halkalı
  const ortak = (f, c, d) => {
    const W = 330, H = 120, s = f.svg(W, H), A = Array.from({ length: 8 }, (_, i) => c + i * d), B = Array.from({ length: 8 }, (_, i) => 2 ** i), w = 36;
    [[A, 36, "A"], [B, 84, "B"]].forEach(([L, y, ad]) => { s.add(et(f, 16, y + 4, ad, { size: 12, cls: "b" })); L.forEach((t, i) => { const x = 44 + i * w; if ((ad === "A" ? B : A).includes(t)) s.add(f.circle(x, y, 14, "liq")); s.add(et(f, x, y + 4, String(t), { size: 11 })); }); s.add(et(f, 44 + 8 * w - 6, y + 4, "…", { size: 14, cls: "b" })); });
    return s;
  };
  // köşegenlerle numaralanan tablo (ilk dört köşegen)
  const kosegen = (f) => {
    const W = 300, H = 226, s = f.svg(W, H), x0 = 66, y0 = 34, w = 40;
    for (let i = 1; i <= 4; i++) { s.add(et(f, x0 - 14, y0 + (i - 0.5) * w + 4, i + ".", { size: 10, cls: "mut" }), et(f, x0 + (i - 0.5) * w, y0 - 8, i + ".", { size: 10, cls: "mut" })); for (let j = 1; j <= 4; j++) { const t = i + j - 1, n = ((t - 1) * t) / 2 + i; s.add(f.rect(x0 + (j - 1) * w, y0 + (i - 1) * w, w, w, t % 2 ? "thin" : "liq")); if (t <= 4) s.add(et(f, x0 + (j - 0.5) * w, y0 + (i - 0.5) * w + 4, String(n), { size: 12, cls: "b" })); } }
    s.add(et(f, W / 2, H - 8, dil(f, "satır: soldaki sayı, sütun: üstteki sayı", "row: number on the left, column: number on top", "Zeile: Zahl links, Spalte: Zahl oben"), { size: 10, cls: "mut" }));
    return s;
  };
  // terim kutuları: toplam sembolünün açılımı
  const acilim = (f, baslik, terimler) => {
    const W = 330, H = 104, s = f.svg(W, H), n = terimler.length, w = (W - 24) / n;
    s.add(et(f, W / 2, 24, baslik, { size: 13, cls: "b" }));
    terimler.forEach((t, i) => { const x = 12 + i * w; s.add(f.rect(x + 2, 44, w - 4, 34, t[1] ? "liq" : "thin"), et(f, x + w / 2, 58, t[0], { size: 10, cls: "mut" }), et(f, x + w / 2, 73, t[1] !== undefined ? t[1] : "", { size: 12, cls: "b" })); if (i < n - 1) s.add(et(f, x + w, 66, "+", { size: 12 })); });
    return s;
  };
  // iç içe kareler: (k + 1)² − k² şeridi, k = 1, 2, 3
  const lSekil = (f) => {
    const W = 340, H = 160, s = f.svg(W, H), b = 18;
    [1, 2, 3].forEach((k, j) => {
      const x0 = [28, 118, 226][j], y0 = 112;
      for (let i = 0; i <= k; i++) for (let t = 0; t <= k; t++) { if (i === k || t === k) s.add(f.rect(x0 + t * b, y0 - (i + 1) * b, b, b, "liq")); s.add(f.rect(x0 + t * b, y0 - (i + 1) * b, b, b, "thin")); }
      s.add(et(f, x0 + ((k + 1) * b) / 2, y0 + 18, "k = " + k, { size: 11, cls: "b" }), et(f, x0 + ((k + 1) * b) / 2, y0 + 34, dil(f, (2 * k + 1) + " kare", (2 * k + 1) + " squares", (2 * k + 1) + " Quadrate"), { size: 11 }));
    });
    return s;
  };
  // sayı doğrusunda p'den q'ya tam sayılar
  const aralik = (f, p, q) => {
    const W = 330, H = 100, s = f.svg(W, H), y = 56, x0 = 30, x1 = W - 30;
    s.add(f.arrow(8, y, W - 6, y, "ln", 7));
    [x0, x0 + 30, x0 + 60].forEach((x, i) => s.add(f.line(x, y - 6, x, y + 6, "ln"), f.dot(x, y, 3.4), et(f, x, y + 22, String(p + i), { size: 11 })));
    s.add(et(f, (x0 + 60 + x1) / 2, y - 6, "…", { size: 16, cls: "b" }), f.line(x1, y - 6, x1, y + 6, "ln"), f.dot(x1, y, 3.4), et(f, x1, y + 22, String(q), { size: 11 }));
    s.add(f.polyline([[x0, y - 14], [x0, y - 24], [x1, y - 24], [x1, y - 14]], "ln"), et(f, (x0 + x1) / 2, y - 30, "T = " + p + " + " + (p + 1) + " + … + " + q, { size: 12, cls: "b", halo: true }));
    return s;
  };
  // büyütülen fotoğraf: üç dikdörtgen
  const buyut = (f, e) => {
    const W = 320, H = 200, s = f.svg(W, H), k = [1, 1.5, 2.25];
    k.forEach((c, i) => { const w = 44 * c, h = 30 * c, x = 16 + [0, 60, 150][i], y = H - 30 - h; s.add(f.rect(x, y, w, h, i === 2 ? "liq" : "thin"), f.rect(x, y, w, h, "ln"), et(f, x + w / 2, H - 14, i === 0 ? e + " cm" : "× 1,5", { size: 11, cls: "b" })); });
    return s;
  };
  // sokak: bir yanda tek, öbür yanda çift numaralı evler
  const sokak = (f) => {
    const W = 330, H = 150, s = f.svg(W, H);
    s.add(f.rect(0, 62, W, 26, "liq"));
    for (let i = 0; i < 6; i++) { const x = 20 + i * 52; s.add(f.rect(x, 20, 34, 30, "thin"), f.poly([[x - 3, 20], [x + 17, 6], [x + 37, 20]], "obj"), et(f, x + 17, 41, String(2 * i + 1), { size: 12, cls: "b" }), f.rect(x, 100, 34, 30, "thin"), et(f, x + 17, 121, String(2 * i + 2), { size: 12 })); }
    s.add(et(f, W - 8, 80, "…", { size: 14, cls: "b", a: "end" }));
    return s;
  };

  // ---------- 1) kolay ----------
  kalip("mat-12-dizi-plan-kolay", "mat-diziler", 12, 1, [
    // 1: eşit aralıklı çit direkleri
    K({ g: ar(2, 5), k: ar(4, 6), L: "(k - 1) * g", n: ar(9, 15) }, "(n - 1) * g", ["n * g", "(n - 2) * g", "(n + 1) * g", "(n - 1) * (g + 1)"], [],
      ["Düz bir çitin direkleri eşit aralıklarla dikiliyor. Şekilde 1. direk ile {k}. direk arası {L} m'dir. 1. direk ile {n}. direk arası kaç m'dir?", "The posts of a straight fence are set at equal spacing. In the figure the distance from post 1 to post {k} is {L} m. How far is post 1 from post {n}, in m?", "Die Pfosten eines geraden Zauns stehen in gleichen Abständen. In der Abbildung sind Pfosten 1 und Pfosten {k} genau {L} m voneinander entfernt. Wie viele m liegen zwischen Pfosten 1 und Pfosten {n}?"],
      [["1. ile {k}. direk arasında {=k-1} aralık var: bir aralık {L} / {=k-1} = {g} m", "There are {=k-1} gaps between posts 1 and {k}: one gap is {L} / {=k-1} = {g} m", "Zwischen Pfosten 1 und {k} liegen {=k-1} Abstände: ein Abstand ist {L} / {=k-1} = {g} m"], ["1. ile {n}. direk arasında {=n-1} aralık: {=n-1} · {g} = {y} m", "Between posts 1 and {n} there are {=n-1} gaps: {=n-1} · {g} = {y} m", "Zwischen Pfosten 1 und {n} liegen {=n-1} Abstände: {=n-1} · {g} = {y} m"]],
      { unit: "m", figure: (u, f) => cit(f, u.n, u.k, u.L) }),
    // 2: her saat yarıya inen buz kalıbı
    K({ n: ar(3, 5), q: ar(3, 9), M: "q * pow(2, n)" }, "q", ["2 * q", "4 * q", "M / (2 * n)", "q / 2"], [],
      ["Güneşte bırakılan bir buz kalıbının kütlesi her saatin sonunda, o saatin başındaki kütlenin yarısı oluyor (şekilde ilk iki saat). Başta {M} g olan buz kalıbının kütlesi {n}. saatin sonunda kaç g olur?", "A block of ice left in the sun has, at the end of every hour, half the mass it had at the start of that hour (the figure shows the first two hours). It starts with {M} g. What is its mass at the end of hour {n}, in g?", "Ein Eisblock in der Sonne hat am Ende jeder Stunde die Hälfte der Masse vom Stundenbeginn (Abbildung: die ersten zwei Stunden). Er hat anfangs {M} g. Wie viel g hat er am Ende der {n}. Stunde?"],
      [["Kütleler ortak çarpanı 1/2 olan bir geometrik dizidir.", "The masses form a geometric sequence with ratio 1/2.", "Die Massen bilden eine geometrische Folge mit dem Faktor 1/2."], "{n} saat sonra: {M} · (1/2)<sup>{n}</sup> = {M} / {=pow(2,n)} = {y} g"],
      { unit: "g", figure: (u, f) => sutun(f, [dil(f, "başta", "start", "Beginn"), dil(f, "1. saat", "hour 1", "1. Std."), dil(f, "2. saat", "hour 2", "2. Std.")], [u.M, u.M / 2, u.M / 4], { birim: dil(f, "kütle (g)", "mass (g)", "Masse (g)") }) }),
    // 3: bir ayın salı günleri
    K({ p: ar(1, 7), k: ar(3, 5) }, "p + 7 * (k - 1)", ["p + 7 * k", "p + 7 * (k - 2)", "7 * k", "p + 6 * (k - 1)"], ["p + 7 * (k - 1) <= 31"],
      ["Şekilde bir ayın takviminin ilk haftası verilmiştir; bu ayın ilk salı günü ayın {p}. günüdür. Bu ayın {k}. salı günü ayın kaçıncı günüdür?", "The figure shows the first week of a month's calendar; the first Tuesday of this month is day {p}. Which day of the month is its Tuesday number {k}?", "Die Abbildung zeigt die erste Woche eines Monatskalenders; der erste Dienstag ist der {p}. Tag. Der wievielte Tag des Monats ist der {k}. Dienstag?"],
      [["Salı günleri 7 gün arayla gelir: {p}, {=p+7}, {=p+14}, … (d = 7)", "Tuesdays come every 7 days: {p}, {=p+7}, {=p+14}, … (d = 7)", "Dienstage kommen alle 7 Tage: {p}, {=p+7}, {=p+14}, … (d = 7)"], "a{k} = {p} + ({k} − 1) · 7 = {y}"],
      { figure: (u, f) => takvim(f, u.p) }),
    // 4: her yıl kalınlaşan ağaç gövdesi
    K({ r1: ar(4, 10), d: ar(3, 6), n: ar(8, 15) }, "2 * (r1 + (n - 1) * d)", ["r1 + (n - 1) * d", "2 * (r1 + n * d)", "2 * r1 + (n - 1) * d", "2 * (r1 + (n - 2) * d)"], [],
      ["Bir ağacın gövdesinin yarıçapı 1. yılın sonunda {r1} mm'dir ve her yıl {d} mm artıyor (şekil). {n}. yılın sonunda gövdenin çapı kaç mm olur?", "The radius of a tree trunk is {r1} mm at the end of year 1 and grows by {d} mm every year (figure). What is the trunk's diameter at the end of year {n}, in mm?", "Der Radius eines Baumstamms ist am Ende des 1. Jahres {r1} mm und wächst jedes Jahr um {d} mm (Abbildung). Wie groß ist der Durchmesser am Ende des {n}. Jahres, in mm?"],
      ["r{n} = {r1} + ({n} − 1) · {d} = {=r1+(n-1)*d} mm", ["Çap = 2 · yarıçap = {y} mm", "Diameter = 2 · radius = {y} mm", "Durchmesser = 2 · Radius = {y} mm"]],
      { unit: "mm", figure: (u, f) => halkalar(f, u.r1, u.d) }),
    // 5: ileri geri sıçrayan kurbağa
    K({ n: ar(9, 25, 2) }, "(n + 1) / 2", ["n", "(n - 1) / 2", "n * (n + 1) / 2", "n + 1"], [],
      ["Sayı doğrusunda 0 noktasındaki bir kurbağa sırasıyla 1 birim sağa, 2 birim sola, 3 birim sağa, 4 birim sola, … sıçrıyor (şekilde ilk dört sıçrama). {n}. sıçramanın sonunda kurbağa hangi sayının üzerindedir?", "A frog at 0 on a number line jumps 1 unit right, 2 units left, 3 units right, 4 units left, and so on (the figure shows the first four jumps). On which number is the frog after jump {n}?", "Ein Frosch bei 0 auf dem Zahlenstrahl springt 1 Einheit nach rechts, 2 nach links, 3 nach rechts, 4 nach links usw. (Abbildung: die ersten vier Sprünge). Auf welcher Zahl sitzt er nach dem {n}. Sprung?"],
      [["Konum 1 − 2 + 3 − 4 + … + {n} toplamıdır.", "The position is the sum 1 − 2 + 3 − 4 + … + {n}.", "Die Position ist die Summe 1 − 2 + 3 − 4 + … + {n}."], ["(1 − 2) + (3 − 4) + … ikililerinin her biri −1'dir; {=(n-1)/2} ikili var.", "Each pair (1 − 2), (3 − 4), … equals −1; there are {=(n-1)/2} pairs.", "Jedes Paar (1 − 2), (3 − 4), … ist −1; es gibt {=(n-1)/2} Paare."], "−{=(n-1)/2} + {n} = {y}"],
      { figure: (u, f) => ileriGeri(f) }),
  ]);

  // ---------- 2) zor ----------
  kalip("mat-12-dizi-plan-zor", "mat-diziler", 12, 3, [
    // 1: grafikteki iki terimden ilk n terim toplamı
    K({ a1: ar(2, 9), d: ar(2, 5), n: ar(10, 20), p3: "a1 + 2 * d", p8: "a1 + 7 * d" }, "n * (2 * a1 + (n - 1) * d) / 2", ["n * (a1 + (n - 1) * d)", "(n - 1) * (2 * a1 + (n - 2) * d) / 2", "n * (2 * a1 + n * d) / 2", "n * (a1 + (n - 1) * d) / 2"], [],
      ["Grafikte bir aritmetik dizinin 3. ve 8. terimleri gösterilmiştir. Bu dizinin ilk {n} teriminin toplamı kaçtır?", "The graph shows terms 3 and 8 of an arithmetic sequence. What is the sum of its first {n} terms?", "Das Schaubild zeigt das 3. und das 8. Glied einer arithmetischen Folge. Wie groß ist die Summe ihrer ersten {n} Glieder?"],
      ["a₈ − a₃ = 5d ⇒ d = ({p8} − {p3}) / 5 = {d}", "a₁ = a₃ − 2d = {p3} − {=2*d} = {a1}", "S{n} = {n} · (2 · {a1} + {=n-1} · {d}) / 2 = {y}"],
      { figure: (u, f) => ikiNokta(f, [3, u.p3], [8, u.p8]) }),
    // 2: kuyudaki salyangoz
    K({ a: ar(4, 9), b: ar(1, 3), n: ar(6, 14), j: ar(1, 6), H: "(n - 2) * (a - b) + a + j" }, "n", ["n - 1", "n + 1", "ceil(H / a)", "n + 2"], ["a - b >= 2", "j <= a - b"],
      ["Derinliği {H} dm olan bir kuyunun dibindeki salyangoz her gündüz {a} dm yukarı tırmanıyor, her gece {b} dm aşağı kayıyor (şekil). Salyangoz kaçıncı günün gündüzünde kuyunun ağzına ulaşır?", "A snail at the bottom of a well {H} dm deep climbs {a} dm up every day and slides {b} dm down every night (figure). During which day does it reach the top of the well?", "Eine Schnecke am Grund eines {H} dm tiefen Brunnens klettert jeden Tag {a} dm hinauf und rutscht jede Nacht {b} dm hinab (Abbildung). An welchem Tag erreicht sie den Brunnenrand?"],
      [["Her tam gün (gündüz + gece) sonunda {=a-b} dm yükselir; n. günün gündüzünün sonunda yüksekliği ({=a-b})(n − 1) + {a} olur.", "After each full day (day + night) it is {=a-b} dm higher; at the end of day n's climb it is at ({=a-b})(n − 1) + {a}.", "Nach jedem vollen Tag (Tag + Nacht) ist sie {=a-b} dm höher; am Ende des Kletterns am Tag n ist sie bei ({=a-b})(n − 1) + {a}."], ["{=n-1}. gün: {=(n-2)*(a-b)+a} < {H}; {n}. gün: {=(n-1)*(a-b)+a} ≥ {H}", "Day {=n-1}: {=(n-2)*(a-b)+a} < {H}; day {n}: {=(n-1)*(a-b)+a} ≥ {H}", "Tag {=n-1}: {=(n-2)*(a-b)+a} < {H}; Tag {n}: {=(n-1)*(a-b)+a} ≥ {H}"], ["Cevap: {y}. gün", "Answer: day {y}", "Antwort: Tag {y}"]],
      { figure: (u, f) => kuyu(f, u.H, u.a, u.b) }),
    // 3: aritmetik dizi ile 2'nin kuvvetlerinin ortak terimleri
    K({ i: v(1, 2, 3), N: v(100, 300, 500, 1000, 2000, 5000), d: "pick(i, 3, 5, 7)", c: "pick(i, 2, 2, 1)", L: "floor(ln(N) / ln(2))" }, "pick(i, floor((L + 1) / 2), floor((L - 1) / 4) + 1, floor(L / 3) + 1)", ["y + 1", "y + 2", "L + 1", "L"], ["y >= 2"],
      ["Şekilde A: {c}, {=c+d}, {=c+2*d}, … aritmetik dizisi ile B: 1, 2, 4, 8, … geometrik dizisinin ilk terimleri verilmiş, ortak terimler halkalanmıştır. İki dizinin {N} sayısından küçük kaç ortak terimi vardır?", "The figure shows the first terms of the arithmetic sequence A: {c}, {=c+d}, {=c+2*d}, … and the geometric sequence B: 1, 2, 4, 8, …, with common terms circled. How many common terms less than {N} do the two sequences have?", "Die Abbildung zeigt die ersten Glieder der arithmetischen Folge A: {c}, {=c+d}, {=c+2*d}, … und der geometrischen Folge B: 1, 2, 4, 8, …; gemeinsame Glieder sind eingekreist. Wie viele gemeinsame Glieder kleiner als {N} haben die beiden Folgen?"],
      [["A'nın terimleri {d} ile bölününce {=c%d} kalanını verir.", "The terms of A leave remainder {=c%d} when divided by {d}.", "Die Glieder von A lassen beim Teilen durch {d} den Rest {=c%d}."], ["2'nin kuvvetlerinin {d} ile bölümünden kalanlar düzenli olarak tekrar eder; kalanı {=c%d} olanlar {if:i == 1|2¹, 2³, 2⁵, …|{if:i == 2|2¹, 2⁵, 2⁹, …|2⁰, 2³, 2⁶, …}} kuvvetleridir.", "The remainders of powers of 2 on division by {d} repeat in a cycle; those with remainder {=c%d} are {if:i == 1|2¹, 2³, 2⁵, …|{if:i == 2|2¹, 2⁵, 2⁹, …|2⁰, 2³, 2⁶, …}}.", "Die Reste der Zweierpotenzen beim Teilen durch {d} wiederholen sich; Rest {=c%d} haben {if:i == 1|2¹, 2³, 2⁵, …|{if:i == 2|2¹, 2⁵, 2⁹, …|2⁰, 2³, 2⁶, …}}."], ["{N} sayısından küçük en büyük kuvvet 2<sup>{L}</sup>; bu kuvvetlerden {y} tanesi uygundur.", "The largest power below {N} is 2<sup>{L}</sup>; {y} of these powers fit.", "Die größte Potenz unter {N} ist 2<sup>{L}</sup>; {y} dieser Potenzen passen."]],
      { figure: (u, f) => ortak(f, u.c, u.d) }),
    // 4: son terimden geometrik toplam
    K({ a: ar(2, 9), n: ar(5, 9), X: "a * pow(2, n - 1)" }, "2 * X - a", ["X + a", "n * X / 2", "3 * X / 2", "X * n"], [],
      ["Bir öğrenci kumbarasına 1. hafta {a} TL atıyor; sonraki her hafta bir önceki haftanın iki katı kadar para atıyor (şekil). Son haftada {X} TL attığına göre kumbarada toplam kaç TL birikmiştir?", "A student puts {a} TL into a money box in week 1 and in every later week twice as much as the week before (figure). In the last week they put in {X} TL. How many TL are in the box altogether?", "Eine Schülerin wirft in der 1. Woche {a} TL in ihre Spardose und in jeder weiteren Woche doppelt so viel wie in der Vorwoche (Abbildung). In der letzten Woche wirft sie {X} TL ein. Wie viele TL sind insgesamt in der Dose?"],
      [["{a} · 2ⁿ⁻¹ = {X} ⇒ 2ⁿ⁻¹ = {=pow(2,n-1)}, n = {n} hafta", "{a} · 2ⁿ⁻¹ = {X} ⇒ 2ⁿ⁻¹ = {=pow(2,n-1)}, n = {n} weeks", "{a} · 2ⁿ⁻¹ = {X} ⇒ 2ⁿ⁻¹ = {=pow(2,n-1)}, n = {n} Wochen"], "S{n} = {a} · (2<sup>{n}</sup> − 1) = {=a*pow(2,n)} − {a}", ["Kısaca: S = 2 · (son terim) − (ilk terim) = 2 · {X} − {a} = {y} TL", "In short: S = 2 · (last term) − (first term) = 2 · {X} − {a} = {y} TL", "Kurz: S = 2 · (letztes Glied) − (erstes Glied) = 2 · {X} − {a} = {y} TL"]],
      { unit: "TL", figure: (u, f) => sutun(f, ["1.", "2.", "3.", "…", dil(f, "son", "last", "letzte")], [u.a, 2 * u.a, 4 * u.a, 0, u.X], { birim: "TL", ust: [u.a, 2 * u.a, 4 * u.a, "…", u.X] }) }),
    // 5: köşegenlerle numaralanan tablo
    K({ i: ar(3, 9), j: ar(3, 9), s: "i + j - 1" }, "(s - 1) * s / 2 + i", ["(s - 1) * s / 2 + j", "s * (s + 1) / 2 + i", "s * (s + 1) / 2", "(s - 1) * s / 2"], ["i != j"],
      ["Sonsuz bir tablonun hücrelerine sayılar şekildeki gibi köşegenler boyunca yazılıyor: her köşegen sağ üstten sol alta doğru doldurulup bir sonrakine geçiliyor. {i}. satır ile {j}. sütundaki hücrede hangi sayı yazılıdır?", "Numbers are written into the cells of an endless table along diagonals as in the figure: each diagonal is filled from top right to bottom left, then the next one starts. Which number stands in row {i}, column {j}?", "In die Zellen einer unendlichen Tabelle werden wie in der Abbildung Zahlen entlang der Diagonalen geschrieben: jede Diagonale von rechts oben nach links unten, dann die nächste. Welche Zahl steht in Zeile {i}, Spalte {j}?"],
      [["Satır + sütun − 1 = t olan hücreler t. köşegendedir; t. köşegende t hücre vardır.", "Cells with row + column − 1 = t lie on diagonal t, which has t cells.", "Zellen mit Zeile + Spalte − 1 = t liegen auf der t-ten Diagonale, die t Zellen hat."], ["Hücre {s}. köşegende; önceki köşegenlerde 1 + 2 + … + {=s-1} = {=(s-1)*s/2} sayı var.", "The cell is on diagonal {s}; the earlier diagonals hold 1 + 2 + … + {=s-1} = {=(s-1)*s/2} numbers.", "Die Zelle liegt auf Diagonale {s}; davor stehen 1 + 2 + … + {=s-1} = {=(s-1)*s/2} Zahlen."], ["Köşegen yukarıdan başladığı için hücre bu köşegenin {i}. sayısıdır: {=(s-1)*s/2} + {i} = {y}", "The diagonal starts at the top, so the cell is its number {i}: {=(s-1)*s/2} + {i} = {y}", "Die Diagonale beginnt oben, die Zelle ist also ihre {i}. Zahl: {=(s-1)*s/2} + {i} = {y}"]],
      { figure: (u, f) => kosegen(f) }),
  ]);

  // ---------- 3) açık uçlu: dizi planları ----------
  yazili("yazili-mat-12-dizi-plan", "mat-diziler", 12, 2, [
    // 1: kısalan bisiklet etapları
    { vars: { a: ar(120, 200, 10), d: ar(5, 12), n: ar(6, 10) }, where: ["a - (n - 1) * d >= 40"],
      text: ["Bir bisiklet yarışı {n} etaptan oluşuyor. 1. etap {a} km'dir ve her etap bir öncekinden {d} km kısadır (şekilde ilk üç etap).", "A cycling race has {n} stages. Stage 1 is {a} km long and each stage is {d} km shorter than the one before (the figure shows the first three stages).", "Ein Radrennen hat {n} Etappen. Die 1. Etappe ist {a} km lang, jede weitere {d} km kürzer als die vorige (Abbildung: die ersten drei Etappen)."],
      figure: (u, f) => sutun(f, ["1.", "2.", "3."], [u.a, u.a - u.d, u.a - 2 * u.d], { birim: dil(f, "etap (km)", "stage (km)", "Etappe (km)") }),
      parts: [M(["km", "km", "km"], "a - (n - 1) * d", 0, ["Son etap kaç km'dir?", "How long is the last stage, in km?", "Wie lang ist die letzte Etappe, in km?"], ["a{n} = {a} − ({n} − 1) · {d} = {=a-(n-1)*d} km", "a{n} = {a} − ({n} − 1) · {d} = {=a-(n-1)*d} km", "a{n} = {a} − ({n} − 1) · {d} = {=a-(n-1)*d} km"]),
        M(["km", "km", "km"], "n * (2 * a - (n - 1) * d) / 2", 0, ["Yarışın toplam uzunluğu kaç km'dir?", "How long is the whole race, in km?", "Wie lang ist das ganze Rennen, in km?"], ["S{n} = {n} · ({a} + {=a-(n-1)*d}) / 2 = {=n*(2*a-(n-1)*d)/2} km", "S{n} = {n} · ({a} + {=a-(n-1)*d}) / 2 = {=n*(2*a-(n-1)*d)/2} km", "S{n} = {n} · ({a} + {=a-(n-1)*d}) / 2 = {=n*(2*a-(n-1)*d)/2} km"]),
        M(["km", "km", "km"], "(2 * a - (n - 1) * d) / 2", 1, ["Bir etabın ortalama uzunluğu kaç km'dir?", "What is the mean length of a stage, in km?", "Wie lang ist eine Etappe im Mittel, in km?"], ["Ortalama = toplam / {n} = (ilk + son) / 2 = ({a} + {=a-(n-1)*d}) / 2 = {=(2*a-(n-1)*d)/2:1} km", "Mean = total / {n} = (first + last) / 2 = ({a} + {=a-(n-1)*d}) / 2 = {=(2*a-(n-1)*d)/2:1} km", "Mittel = Summe / {n} = (erste + letzte) / 2 = ({a} + {=a-(n-1)*d}) / 2 = {=(2*a-(n-1)*d)/2:1} km"])] },
    // 2: her gün yarısı kullanılan, gece yağmurla dolan depo
    { vars: { k: ar(1, 3), m: ar(1, 4), A: "64 * k", c: "4 * m" }, where: [],
      text: ["Bir bahçe deposunda 1. günün başında {A} L su vardır. Her gün depodaki suyun yarısı kullanılıyor, her gece de depoya {c} L yağmur suyu ekleniyor. Bir gecenin sonundaki miktar, ertesi günün başındaki miktardır (şekil).", "A garden tank holds {A} L of water at the start of day 1. Every day half of the water in it is used, and every night {c} L of rainwater is added. The amount after a night is the amount at the start of the next day (figure).", "Ein Gartentank enthält zu Beginn des 1. Tages {A} L Wasser. Jeden Tag wird die Hälfte des Wassers verbraucht, jede Nacht kommen {c} L Regenwasser dazu. Die Menge nach einer Nacht ist die Menge zu Beginn des nächsten Tages (Abbildung)."],
      figure: (u, f) => tablo(f, [[dil(f, "gün başı", "start of day", "Tagesbeginn"), "1.", "2.", "3.", "4."], [dil(f, "su (L)", "water (L)", "Wasser (L)"), u.A, "?", "?", "?"]], { not: dil(f, "her gün: ÷ 2, sonra + " + u.c, "each day: ÷ 2, then + " + u.c, "jeden Tag: ÷ 2, dann + " + u.c) }),
      parts: [M(["L", "L", "L"], "32 * k + 4 * m", 0, ["2. günün başında depoda kaç L su vardır?", "How many litres are in the tank at the start of day 2?", "Wie viele Liter sind zu Beginn des 2. Tages im Tank?"], ["a₂ = {A} / 2 + {c} = {=32*k+4*m} L", "a₂ = {A} / 2 + {c} = {=32*k+4*m} L", "a₂ = {A} / 2 + {c} = {=32*k+4*m} L"]),
        M(["L", "L", "L"], "16 * k + 6 * m", 0, ["3. günün başında kaç L su vardır?", "How many litres are there at the start of day 3?", "Wie viele Liter sind es zu Beginn des 3. Tages?"], ["a₃ = {=32*k+4*m} / 2 + {c} = {=16*k+6*m} L", "a₃ = {=32*k+4*m} / 2 + {c} = {=16*k+6*m} L", "a₃ = {=32*k+4*m} / 2 + {c} = {=16*k+6*m} L"]),
        M(["L", "L", "L"], "8 * k + 7 * m", 0, ["4. günün başında kaç L su vardır?", "How many litres are there at the start of day 4?", "Wie viele Liter sind es zu Beginn des 4. Tages?"], ["a₄ = {=16*k+6*m} / 2 + {c} = {=8*k+7*m} L", "a₄ = {=16*k+6*m} / 2 + {c} = {=8*k+7*m} L", "a₄ = {=16*k+6*m} / 2 + {c} = {=8*k+7*m} L"])] },
    // 3: her seferinde 1,5 katına büyütülen fotoğraf
    { vars: { e: v(8, 16, 24), g: ar(4, 8), X: "floor(e * pow(1.5, g - 1)) + 1" }, where: ["X < e * pow(1.5, g)"],
      text: ["Eni {e} cm olan dikdörtgen bir fotoğraf her büyütmede, bütün uzunlukları bir önceki hâlinin 1,5 katı olacak biçimde büyütülüyor (şekil).", "A rectangular photo {e} cm wide is enlarged again and again; each time every length becomes 1.5 times its previous value (figure).", "Ein rechteckiges Foto mit {e} cm Breite wird mehrmals vergrößert; jedes Mal werden alle Längen das 1,5-Fache des vorigen Werts (Abbildung)."],
      figure: (u, f) => buyut(f, u.e),
      parts: [M(["cm", "cm", "cm"], "e * 27 / 8", 1, ["3 büyütmeden sonra fotoğrafın eni kaç cm olur?", "How wide is the photo after 3 enlargements, in cm?", "Wie breit ist das Foto nach 3 Vergrößerungen, in cm?"], ["{e} · 1,5³ = {e} · 3,375 = {=e*27/8:1} cm", "{e} · 1.5³ = {e} · 3.375 = {=e*27/8:1} cm", "{e} · 1,5³ = {e} · 3,375 = {=e*27/8:1} cm"]),
        M(["", "", ""], "pow(1.5, 6)", 2, ["3 büyütmeden sonra fotoğrafın alanı başlangıçtakinin kaç katı olur?", "After 3 enlargements, how many times the original area is the photo's area?", "Das Wievielfache der ursprünglichen Fläche ist die Fläche nach 3 Vergrößerungen?"], ["Her büyütmede alan 1,5² = 2,25 katına çıkar: 2,25³ = 1,5⁶ ≈ {=pow(1.5,6):2}", "Each enlargement multiplies the area by 1.5² = 2.25: 2.25³ = 1.5⁶ ≈ {=pow(1.5,6):2}", "Jede Vergrößerung multipliziert die Fläche mit 1,5² = 2,25: 2,25³ = 1,5⁶ ≈ {=pow(1.5,6):2}"]),
        M(["", "", ""], "g", 0, ["Fotoğrafın eni en az kaç büyütmeden sonra {X} cm'yi geçer?", "After at least how many enlargements is the photo wider than {X} cm?", "Nach mindestens wie vielen Vergrößerungen ist das Foto breiter als {X} cm?"], ["{=g-1} büyütme: {=e*pow(1.5,g-1):2} cm ≤ {X}; {g} büyütme: {=e*pow(1.5,g):2} cm > {X} ⇒ {g}", "{=g-1} enlargements: {=e*pow(1.5,g-1):2} cm ≤ {X}; {g}: {=e*pow(1.5,g):2} cm > {X} ⇒ {g}", "{=g-1} Vergrößerungen: {=e*pow(1.5,g-1):2} cm ≤ {X}; {g}: {=e*pow(1.5,g):2} cm > {X} ⇒ {g}"])] },
    // 4: sokağın tek numaralı evleri
    { vars: { k: ar(12, 30), n: ar(10, 25), N: ar(41, 99, 2) }, where: ["k != n"],
      text: ["Bir sokağın bir yanındaki evler 1, 3, 5, … diye tek sayılarla, karşı yanındakiler 2, 4, 6, … diye çift sayılarla numaralanmıştır (şekil).", "On one side of a street the houses are numbered with odd numbers 1, 3, 5, …, on the other side with even numbers 2, 4, 6, … (figure).", "Auf einer Straßenseite tragen die Häuser die ungeraden Nummern 1, 3, 5, …, auf der anderen die geraden Nummern 2, 4, 6, … (Abbildung)."],
      figure: (u, f) => sokak(f),
      parts: [M(["", "", ""], "2 * k - 1", 0, ["Tek numaralı yandaki {k}. evin numarası kaçtır?", "What is the number of house {k} on the odd side?", "Welche Nummer hat das {k}. Haus auf der ungeraden Seite?"], ["a{k} = 1 + ({k} − 1) · 2 = {=2*k-1}", "a{k} = 1 + ({k} − 1) · 2 = {=2*k-1}", "a{k} = 1 + ({k} − 1) · 2 = {=2*k-1}"]),
        M(["", "", ""], "n * n", 0, ["Tek numaralı yandaki ilk {n} evin numaralarının toplamı kaçtır?", "What is the sum of the numbers of the first {n} houses on the odd side?", "Wie groß ist die Summe der Nummern der ersten {n} Häuser auf der ungeraden Seite?"], ["1 + 3 + … + {=2*n-1} = {n} · (1 + {=2*n-1}) / 2 = {=n*n}", "1 + 3 + … + {=2*n-1} = {n} · (1 + {=2*n-1}) / 2 = {=n*n}", "1 + 3 + … + {=2*n-1} = {n} · (1 + {=2*n-1}) / 2 = {=n*n}"]),
        M(["", "", ""], "(N + 1) / 2", 0, ["Numarası {N} olan ev, tek numaralı yanda baştan kaçıncı evdir?", "Counting from the start, which house on the odd side has number {N}?", "Das wievielte Haus auf der ungeraden Seite trägt die Nummer {N}?"], ["2k − 1 = {N} ⇒ k = {=(N+1)/2}", "2k − 1 = {N} ⇒ k = {=(N+1)/2}", "2k − 1 = {N} ⇒ k = {=(N+1)/2}"])] },
    // 5: her dakika hızlanan koşu bandı
    { vars: { v1: v(5, 6, 7, 8), m: ar(8, 12), H: v(12, 13, 14) }, where: ["H > v1 + (m - 1) * 0.5"],
      text: ["Bir koşu bandının hızı 1. dakikada {v1} km/sa'tir ve her dakika 0,5 km/sa artırılıyor; her dakika boyunca hız sabit kalıyor (şekilde ilk dört dakika).", "A treadmill runs at {v1} km/h in minute 1 and is sped up by 0.5 km/h every minute; within each minute the speed stays constant (the figure shows the first four minutes).", "Ein Laufband läuft in der 1. Minute mit {v1} km/h und wird jede Minute um 0,5 km/h schneller; innerhalb einer Minute bleibt das Tempo gleich (Abbildung: die ersten vier Minuten)."],
      figure: (u, f) => cizgi(f, ["1.", "2.", "3.", "4."], [{ d: [u.v1, u.v1 + 0.5, u.v1 + 1, u.v1 + 1.5] }], { birim: dil(f, "hız (km/sa)", "speed (km/h)", "Tempo (km/h)") }),
      parts: [M(["km/sa", "km/h", "km/h"], "v1 + (m - 1) * 0.5", 1, ["{m}. dakikada bandın hızı kaç km/sa'tir?", "What is the speed in minute {m}, in km/h?", "Wie schnell läuft das Band in der {m}. Minute, in km/h?"], ["a{m} = {v1} + ({m} − 1) · 0,5 = {=v1+(m-1)*0.5:1} km/sa", "a{m} = {v1} + ({m} − 1) · 0.5 = {=v1+(m-1)*0.5:1} km/h", "a{m} = {v1} + ({m} − 1) · 0,5 = {=v1+(m-1)*0.5:1} km/h"]),
        M(["", "", ""], "(H - v1) / 0.5 + 1", 0, ["Bandın hızı kaçıncı dakikada {H} km/sa olur?", "In which minute does the speed reach {H} km/h?", "In welcher Minute erreicht das Band {H} km/h?"], ["{v1} + (n − 1) · 0,5 = {H} ⇒ n − 1 = {=(H-v1)/0.5} ⇒ n = {=(H-v1)/0.5+1}", "{v1} + (n − 1) · 0.5 = {H} ⇒ n − 1 = {=(H-v1)/0.5} ⇒ n = {=(H-v1)/0.5+1}", "{v1} + (n − 1) · 0,5 = {H} ⇒ n − 1 = {=(H-v1)/0.5} ⇒ n = {=(H-v1)/0.5+1}"]),
        M(["km", "km", "km"], "m * (2 * v1 + (m - 1) * 0.5) / 2 / 60", 2, ["İlk {m} dakikada kaç km koşulur?", "How many km are run in the first {m} minutes?", "Wie viele km werden in den ersten {m} Minuten gelaufen?"], ["Bir dakikada alınan yol = hız / 60 km. Hızların toplamı {m} · ({v1} + {=v1+(m-1)*0.5:1}) / 2 = {=m*(2*v1+(m-1)*0.5)/2:2}; yol {=m*(2*v1+(m-1)*0.5)/2:2} / 60 ≈ {=m*(2*v1+(m-1)*0.5)/120:2} km", "Distance in one minute = speed / 60 km. Sum of speeds {m} · ({v1} + {=v1+(m-1)*0.5:1}) / 2 = {=m*(2*v1+(m-1)*0.5)/2:2}; distance {=m*(2*v1+(m-1)*0.5)/2:2} / 60 ≈ {=m*(2*v1+(m-1)*0.5)/120:2} km", "Strecke pro Minute = Tempo / 60 km. Summe der Tempi {m} · ({v1} + {=v1+(m-1)*0.5:1}) / 2 = {=m*(2*v1+(m-1)*0.5)/2:2}; Strecke {=m*(2*v1+(m-1)*0.5)/2:2} / 60 ≈ {=m*(2*v1+(m-1)*0.5)/120:2} km"]) ] },
  ]);

  // ---------- 4) açık uçlu: toplam sembolü ----------
  const S = (alt, ust, ifade) => "∑<sub>" + alt + "</sub><sup>" + ust + "</sup> " + ifade;
  yazili("yazili-mat-12-dizi-sigma", "mat-diziler", 12, 2, [
    // 1: doğrusal terimli toplam
    { vars: { a: ar(2, 6), b: ar(1, 9), n: ar(10, 30) }, where: [],
      text: ["Bir öğrenci T = " + S("k=1", "{n}", "({a}k + {b})") + " toplamını hesaplamak istiyor. Toplamın ilk dört terimi şekildeki sütunlarla gösterilmiştir.", "A student wants to work out T = " + S("k=1", "{n}", "({a}k + {b})") + ". The first four terms of the sum are shown as bars in the figure.", "Ein Schüler will T = " + S("k=1", "{n}", "({a}k + {b})") + " berechnen. Die ersten vier Glieder sind in der Abbildung als Säulen dargestellt."],
      figure: (u, f) => sutun(f, ["k = 1", "k = 2", "k = 3", "k = 4"], [1, 2, 3, 4].map((k) => u.a * k + u.b), { birim: dil(f, "terim", "term", "Glied") }),
      parts: [M(["", "", ""], "a * n + b", 0, ["Toplamın son terimi kaçtır?", "What is the last term of the sum?", "Wie lautet das letzte Glied der Summe?"], ["k = {n}: {a} · {n} + {b} = {=a*n+b}", "k = {n}: {a} · {n} + {b} = {=a*n+b}", "k = {n}: {a} · {n} + {b} = {=a*n+b}"]),
        M(["", "", ""], "a", 0, ["Toplamın terimleri ortak farkı kaç olan bir aritmetik dizi oluşturur?", "The terms form an arithmetic sequence. What is its common difference?", "Die Glieder bilden eine arithmetische Folge. Wie groß ist ihre Differenz?"], ["({a}(k + 1) + {b}) − ({a}k + {b}) = {a}", "({a}(k + 1) + {b}) − ({a}k + {b}) = {a}", "({a}(k + 1) + {b}) − ({a}k + {b}) = {a}"]),
        M(["", "", ""], "a * n * (n + 1) / 2 + b * n", 0, ["T kaçtır?", "What is T?", "Wie groß ist T?"], ["T = {n} · (ilk + son) / 2 = {n} · ({=a+b} + {=a*n+b}) / 2 = {=a*n*(n+1)/2+b*n}", "T = {n} · (first + last) / 2 = {n} · ({=a+b} + {=a*n+b}) / 2 = {=a*n*(n+1)/2+b*n}", "T = {n} · (erstes + letztes) / 2 = {n} · ({=a+b} + {=a*n+b}) / 2 = {=a*n*(n+1)/2+b*n}"])] },
    // 2: 2'nin kuvvetleriyle toplam
    { vars: { c: ar(1, 5), n: ar(5, 9), m: ar(2, 4) }, where: [],
      text: ["Sınıf panosuna T = " + S("k=1", "{n}", "{c} · 2<sup>k</sup>") + " yazılmış, toplamın terimleri de şekildeki kutulara tek tek açılmıştır.", "The class board shows T = " + S("k=1", "{n}", "{c} · 2<sup>k</sup>") + ", and the terms of the sum are written out one by one in the boxes of the figure.", "An der Tafel steht T = " + S("k=1", "{n}", "{c} · 2<sup>k</sup>") + "; die Glieder sind in den Kästchen der Abbildung einzeln ausgeschrieben."],
      figure: (u, f) => acilim(f, "k = 1, 2, 3, …, " + u.n, [["k = 1", f.n(2 * u.c)], ["k = 2", f.n(4 * u.c)], ["k = 3", f.n(8 * u.c)], ["…", "…"], ["k = " + u.n, "?"]]),
      parts: [M(["", "", ""], "c * pow(2, n)", 0, ["Toplamın son terimi kaçtır?", "What is the last term of the sum?", "Wie lautet das letzte Glied der Summe?"], ["{c} · 2<sup>{n}</sup> = {=c*pow(2,n)}", "{c} · 2<sup>{n}</sup> = {=c*pow(2,n)}", "{c} · 2<sup>{n}</sup> = {=c*pow(2,n)}"]),
        M(["", "", ""], "c * (pow(2, n + 1) - 2)", 0, ["T kaçtır?", "What is T?", "Wie groß ist T?"], ["İlk terim {=2*c}, ortak çarpan 2, {n} terim: T = {=2*c} · (2<sup>{n}</sup> − 1) = {=c*(pow(2,n+1)-2)}", "First term {=2*c}, ratio 2, {n} terms: T = {=2*c} · (2<sup>{n}</sup> − 1) = {=c*(pow(2,n+1)-2)}", "Erstes Glied {=2*c}, Faktor 2, {n} Glieder: T = {=2*c} · (2<sup>{n}</sup> − 1) = {=c*(pow(2,n+1)-2)}"]),
        M(["", "", ""], "c * (pow(2, n + 1) - pow(2, m))", 0, [S("k={m}", "{n}", "{c} · 2<sup>k</sup>") + " kaçtır?", "What is " + S("k={m}", "{n}", "{c} · 2<sup>k</sup>") + "?", "Wie groß ist " + S("k={m}", "{n}", "{c} · 2<sup>k</sup>") + "?"], ["T'den k = 1, …, {=m-1} terimlerini çıkar: {=c*(pow(2,n+1)-2)} − {=c*(pow(2,m)-2)} = {=c*(pow(2,n+1)-pow(2,m))}", "Subtract the terms k = 1, …, {=m-1} from T: {=c*(pow(2,n+1)-2)} − {=c*(pow(2,m)-2)} = {=c*(pow(2,n+1)-pow(2,m))}", "Ziehe von T die Glieder k = 1, …, {=m-1} ab: {=c*(pow(2,n+1)-2)} − {=c*(pow(2,m)-2)} = {=c*(pow(2,n+1)-pow(2,m))}"])] },
    // 3: işareti değişen toplam
    { vars: { t: ar(6, 20), n2: ar(10, 30, 2), T: ar(8, 25) }, where: [],
      text: ["Her n pozitif tam sayısı için Sₙ = " + S("k=1", "n", "(−1)<sup>k+1</sup> · k") + " = 1 − 2 + 3 − 4 + … tanımlanıyor. Şekildeki tablo S₁, S₂, …, S₆ değerlerini veriyor.", "For every positive integer n let Sₙ = " + S("k=1", "n", "(−1)<sup>k+1</sup> · k") + " = 1 − 2 + 3 − 4 + …. The table in the figure gives S₁, S₂, …, S₆.", "Für jede positive ganze Zahl n sei Sₙ = " + S("k=1", "n", "(−1)<sup>k+1</sup> · k") + " = 1 − 2 + 3 − 4 + …. Die Tabelle der Abbildung gibt S₁, S₂, …, S₆ an."],
      figure: (u, f) => tablo(f, [["n", "1", "2", "3", "4", "5", "6"], ["Sₙ", "1", "−1", "2", "−2", "3", "−3"]], { ilk: 50, en: 40 }),
      parts: [M(["", "", ""], "t + 1", 0, ["S<sub>{=2*t+1}</sub> kaçtır?", "What is S<sub>{=2*t+1}</sub>?", "Wie groß ist S<sub>{=2*t+1}</sub>?"], ["{t} ikilinin her biri (1 − 2), (3 − 4), … = −1; son terim {=2*t+1}: −{t} + {=2*t+1} = {=t+1}", "Each of the {t} pairs (1 − 2), (3 − 4), … is −1; last term {=2*t+1}: −{t} + {=2*t+1} = {=t+1}", "Jedes der {t} Paare (1 − 2), (3 − 4), … ist −1; letztes Glied {=2*t+1}: −{t} + {=2*t+1} = {=t+1}"]),
        M(["", "", ""], "n2 / 2", 0, ["S<sub>{n2}</sub> toplamında kaç terim negatiftir?", "How many terms of S<sub>{n2}</sub> are negative?", "Wie viele Glieder von S<sub>{n2}</sub> sind negativ?"], ["Çift sıradaki terimler negatiftir: 2, 4, …, {n2} ⇒ {=n2/2} terim", "The even-numbered terms are negative: 2, 4, …, {n2} ⇒ {=n2/2} terms", "Die Glieder mit gerader Nummer sind negativ: 2, 4, …, {n2} ⇒ {=n2/2} Glieder"]),
        M(["", "", ""], "2 * T + 1", 0, ["Sₙ > {T} olan en küçük n kaçtır?", "What is the smallest n with Sₙ > {T}?", "Welches ist das kleinste n mit Sₙ > {T}?"], ["n çiftse Sₙ = −n / 2 < 0; n tekse Sₙ = (n + 1) / 2.", "If n is even, Sₙ = −n / 2 < 0; if n is odd, Sₙ = (n + 1) / 2.", "Für gerades n ist Sₙ = −n / 2 < 0; für ungerades n ist Sₙ = (n + 1) / 2."].map((x, i) => x + [" (n + 1) / 2 > {T} ⇒ n > {=2*T-1}; en küçük tek n = {=2*T+1}", " (n + 1) / 2 > {T} ⇒ n > {=2*T-1}; smallest odd n = {=2*T+1}", " (n + 1) / 2 > {T} ⇒ n > {=2*T-1}; kleinstes ungerades n = {=2*T+1}"][i]))] },
    // 4: ardışık karelerin farkı (sadeleşen toplam)
    { vars: { n: ar(8, 30), m: ar(3, 7) }, where: ["m < n"],
      text: ["T = " + S("k=1", "{n}", "((k + 1)² − k²)") + " toplamının her terimi, kenarı k + 1 olan kareden kenarı k olan kare çıkarılınca kalan L biçimli bölgedeki birim kare sayısıdır (şekil).", "Each term of T = " + S("k=1", "{n}", "((k + 1)² − k²)") + " counts the unit squares in the L-shaped strip left when a square of side k is removed from a square of side k + 1 (figure).", "Jedes Glied von T = " + S("k=1", "{n}", "((k + 1)² − k²)") + " zählt die Einheitsquadrate im L-förmigen Streifen, der bleibt, wenn man aus einem Quadrat der Seite k + 1 eines der Seite k entfernt (Abbildung)."],
      figure: (u, f) => lSekil(f),
      parts: [M(["", "", ""], "2 * 5 + 1", 0, ["Toplamın 5. terimi kaçtır?", "What is the 5th term of the sum?", "Wie lautet das 5. Glied der Summe?"], ["6² − 5² = 36 − 25 = 11", "6² − 5² = 36 − 25 = 11", "6² − 5² = 36 − 25 = 11"]),
        M(["", "", ""], "(n + 1) * (n + 1) - 1", 0, ["T kaçtır?", "What is T?", "Wie groß ist T?"], ["Ara kareler birbirini götürür: T = {=n+1}² − 1² = {=(n+1)*(n+1)-1}", "The inner squares cancel: T = {=n+1}² − 1² = {=(n+1)*(n+1)-1}", "Die inneren Quadrate heben sich auf: T = {=n+1}² − 1² = {=(n+1)*(n+1)-1}"]),
        M(["", "", ""], "(n + 1) * (n + 1) - m * m", 0, [S("k={m}", "{n}", "(2k + 1)") + " kaçtır?", "What is " + S("k={m}", "{n}", "(2k + 1)") + "?", "Wie groß ist " + S("k={m}", "{n}", "(2k + 1)") + "?"], ["(k + 1)² − k² = 2k + 1 olduğundan toplam {=n+1}² − {m}² = {=(n+1)*(n+1)-m*m}", "Since (k + 1)² − k² = 2k + 1, the sum is {=n+1}² − {m}² = {=(n+1)*(n+1)-m*m}", "Da (k + 1)² − k² = 2k + 1, ist die Summe {=n+1}² − {m}² = {=(n+1)*(n+1)-m*m}"])] },
    // 5: 1'den başlamayan toplam
    { vars: { p: ar(5, 20), q: ar(25, 60) }, where: [],
      text: ["Sayı doğrusunda {p} ile {q} arasındaki tam sayıların (ikisi de dahil) toplamı T = " + S("k={p}", "{q}", "k") + " ile gösteriliyor (şekil).", "The sum of the integers from {p} to {q} on the number line (both included) is written T = " + S("k={p}", "{q}", "k") + " (figure).", "Die Summe der ganzen Zahlen von {p} bis {q} auf dem Zahlenstrahl (beide eingeschlossen) wird T = " + S("k={p}", "{q}", "k") + " geschrieben (Abbildung)."],
      figure: (u, f) => aralik(f, u.p, u.q),
      parts: [M(["", "", ""], "q - p + 1", 0, ["Toplamda kaç terim vardır?", "How many terms does the sum have?", "Wie viele Glieder hat die Summe?"], ["{q} − {p} + 1 = {=q-p+1}", "{q} − {p} + 1 = {=q-p+1}", "{q} − {p} + 1 = {=q-p+1}"]),
        M(["", "", ""], "(p + q) * (q - p + 1) / 2", 0, ["T kaçtır?", "What is T?", "Wie groß ist T?"], ["T = {=q-p+1} · ({p} + {q}) / 2 = {=(p+q)*(q-p+1)/2}", "T = {=q-p+1} · ({p} + {q}) / 2 = {=(p+q)*(q-p+1)/2}", "T = {=q-p+1} · ({p} + {q}) / 2 = {=(p+q)*(q-p+1)/2}"]),
        M(["", "", ""], "(q - p) * (q - p + 1) / 2", 0, [S("k={p}", "{q}", "(k − {p})") + " kaçtır?", "What is " + S("k={p}", "{q}", "(k − {p})") + "?", "Wie groß ist " + S("k={p}", "{q}", "(k − {p})") + "?"], ["Terimler 0, 1, 2, …, {=q-p}: toplam {=q-p} · {=q-p+1} / 2 = {=(q-p)*(q-p+1)/2}", "The terms are 0, 1, 2, …, {=q-p}: sum {=q-p} · {=q-p+1} / 2 = {=(q-p)*(q-p+1)/2}", "Die Glieder sind 0, 1, 2, …, {=q-p}: Summe {=q-p} · {=q-p+1} / 2 = {=(q-p)*(q-p+1)/2}"])] },
  ]);
})();
