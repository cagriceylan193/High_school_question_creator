// MATEMATİK · 9. sınıf, zor: iki bilinmeyen, eşitsizlikle karar, mantık bağlaçları, algoritma döngüsü (şekilli) (#303).
// Maarif eşlemesi _mufredat-matematik.js'te. Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler
// bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-denklem-karar-dongu.js değerleri tarayarak, bütün durumları listeleyerek ve
// algoritmaları adım adım çalıştırarak bağımsız olarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const nf = (f, v) => { const a = String(Math.round(v * 100) / 100).replace("-", "−"); return L(f, a.replace(".", ","), a, a.replace(".", ",")); };
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 11, ...(o || {}) });
  // düşey ölçü: dışa uzanan kesikli yardımcı çizgiler çağıranda
  const olcuV = (s, f, x, y1, y2) => s.add(f.line(x, y1, x, y2, "thin"), f.line(x - 4, y1, x + 4, y1, "thin"), f.line(x - 4, y2, x + 4, y2, "thin"));

  // devre: ["S", …] seri, ["P", …] paralel, harf = anahtar
  const DEVRE = [
    ["P", ["S", "A", "B"], ["S", "C", "D"], "E"],
    ["S", ["P", "A", "B"], ["P", "C", "D"], "E"],
    ["S", "A", ["P", ["S", "B", "C"], "D", "E"]],
    ["S", ["P", "A", ["S", "B", "C"]], ["P", "D", "E"]],
  ];
  const boyut = (d) => {
    if (typeof d === "string") return [46, 34];
    const c = d.slice(1).map(boyut);
    return d[0] === "S" ? [c.reduce((t, b) => t + b[0], 0), Math.max(...c.map((b) => b[1]))] : [Math.max(...c.map((b) => b[0])) + 16, c.reduce((t, b) => t + b[1], 0)];
  };
  // (x, y) giriş ucu; çıkış (x + genişlik, y)
  const devreCiz = (s, f, d, x, y, bilinen) => {
    const [w] = boyut(d);
    if (typeof d === "string") {
      s.add(f.line(x, y, x + 10, y, "ln"), f.line(x + 36, y, x + 46, y, "ln"));
      if (d === bilinen.ad) {
        s.add(f.circle(x + 10, y, 2.5, "dot"), f.circle(x + 36, y, 2.5, "dot"), bilinen.kapali ? f.line(x + 10, y, x + 36, y, "ln thick") : f.line(x + 10, y, x + 32, y - 13, "ln thick"), f.text(x + 23, y + 11, d, { size: 11, cls: "b" }));
      } else s.add(f.rect(x + 10, y - 10, 26, 20, "liq3"), f.rect(x + 10, y - 10, 26, 20, "ln"), f.text(x + 23, y, d, { size: 11, cls: "b" }));
      return;
    }
    if (d[0] === "S") { let xx = x; d.slice(1).forEach((c) => { devreCiz(s, f, c, xx, y, bilinen); xx += boyut(c)[0]; }); return; }
    let yy = y, son = y;
    d.slice(1).forEach((c) => {
      const [cw, ch] = boyut(c);
      devreCiz(s, f, c, x + 8, yy, bilinen);
      s.add(f.line(x + 8 + cw, yy, x + w - 8, yy, "ln"), f.line(x, yy, x + 8, yy, "ln"), f.line(x + w - 8, yy, x + w, yy, "ln"));
      son = yy; yy += ch;
    });
    s.add(f.line(x, y, x, son, "ln"), f.line(x + w, y, x + w, son, "ln"));
  };

  const SEKIL = {
    "mat-9-iki-denklem-sekil": [
      (v, f) => {
        const s = f.svg(320, 170);
        const terazi = (cx, nk, nt, W) => {
          s.add(f.poly([[cx, 118], [cx - 14, 146], [cx + 14, 146]], "obj"), f.line(cx - 46, 118, cx + 46, 118, "ln thick"), f.circle(cx, 118, 3, "dot"));
          [-46, 46].forEach((dx) => s.add(f.line(cx + dx - 28, 104, cx + dx + 28, 104, "ln thick"), f.line(cx + dx, 104, cx + dx, 118, "ln")));
          for (let i = 0; i < nk; i++) s.add(f.rect(cx - 70 + i * 17, 88, 15, 15, "liq2"), f.rect(cx - 70 + i * 17, 88, 15, 15, "ln"));
          for (let i = 0; i < nt; i++) s.add(f.circle(cx - 62 + i * 17, 79, 7.5, "liq"), f.circle(cx - 62 + i * 17, 79, 7.5, "ln"));
          s.add(f.rect(cx + 22, 76, 48, 27, "obj", 3), yaz(f, cx + 46, 90, W + " g", { cls: "b" }));
        };
        terazi(80, v.a1, v.b1, v.W1); terazi(240, v.a2, v.b2, v.W2);
        s.add(f.rect(62, 14, 14, 14, "liq2"), f.rect(62, 14, 14, 14, "ln"), yaz(f, 82, 21, L(f, "küp", "cube", "Würfel"), { a: "start" }), f.circle(206, 21, 7.5, "liq"), f.circle(206, 21, 7.5, "ln"), yaz(f, 220, 21, L(f, "top", "ball", "Kugel"), { a: "start" }));
        s.add(yaz(f, 80, 162, L(f, "1. tartım", "weighing 1", "1. Wägung"), { cls: "mut" }), yaz(f, 240, 162, L(f, "2. tartım", "weighing 2", "2. Wägung"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 196), zemin = 168, k = 1;
        const sahne = (x0, ust, yer, hu, hy, fark) => {
          const T = zemin - k * v.x;
          s.add(f.line(x0 + 4, zemin, x0 + 150, zemin, "ln"), f.line(x0 + 14, T, x0 + 74, T, "ln thick"), f.line(x0 + 20, T, x0 + 20, zemin, "ln"), f.line(x0 + 68, T, x0 + 68, zemin, "ln"));
          const u1 = T - hu, u2 = zemin - hy;
          s.add(f.rect(x0 + 30, u1, 28, hu, ust === "A" ? "liq" : "liq2"), f.rect(x0 + 30, u1, 28, hu, "ln"), yaz(f, x0 + 44, u1 + hu / 2, ust, { cls: "b" }));
          s.add(f.rect(x0 + 100, u2, 28, hy, yer === "A" ? "liq" : "liq2"), f.rect(x0 + 100, u2, 28, hy, "ln"), yaz(f, x0 + 114, u2 + hy / 2, yer, { cls: "b" }));
          s.add(f.dashed(x0 + 58, u1, x0 + 90, u1), f.dashed(x0 + 90, u2, x0 + 100, u2));
          olcuV(s, f, x0 + 90, u1, u2);
          s.add(et(f, x0 + 94, (u1 + u2) / 2, fark + " cm", { a: "start" }));
        };
        sahne(0, "A", "B", v.u, v.w, v.P); sahne(160, "B", "A", v.w, v.u, v.Q);
        s.add(yaz(f, 80, 186, L(f, "1. durum", "case 1", "Fall 1"), { cls: "mut" }), yaz(f, 240, 186, L(f, "2. durum", "case 2", "Fall 2"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 160);
        const fis = (x, ad, a, b, T) => {
          s.add(f.path(`M${x},10 L${x + 130},10 L${x + 130},146 L${x + 117},138 L${x + 104},146 L${x + 91},138 L${x + 78},146 L${x + 65},138 L${x + 52},146 L${x + 39},138 L${x + 26},146 L${x + 13},138 L${x},146 Z`, "obj"));
          s.add(yaz(f, x + 65, 26, ad, { cls: "b" }), f.line(x + 10, 40, x + 120, 40, "dash"), yaz(f, x + 14, 58, L(f, "simit", "simit", "Simit"), { a: "start" }), yaz(f, x + 116, 58, "× " + a, { a: "end" }), yaz(f, x + 14, 80, L(f, "ayran", "ayran", "Ayran"), { a: "start" }), yaz(f, x + 116, 80, "× " + b, { a: "end" }), f.line(x + 10, 94, x + 120, 94, "dash"), yaz(f, x + 14, 114, L(f, "toplam", "total", "Summe"), { a: "start", cls: "b" }), yaz(f, x + 116, 114, T + " TL", { a: "end", cls: "b" }));
        };
        fis(16, L(f, "1. fiş", "receipt 1", "Bon 1"), v.a1, v.b1, v.T1); fis(174, L(f, "2. fiş", "receipt 2", "Bon 2"), v.a2, v.b2, v.T2);
        return s;
      },
      (v, f) => {
        const X = v.n * v.k, Y = v.m * v.k, W = v.m * X, H = X + Y, k = Math.min(230 / W, 120 / H), x0 = 180 - (k * W) / 2, y0 = 20;
        const s = f.svg(320, 180);
        for (let i = 0; i < v.m; i++) s.add(f.rect(x0 + i * k * X, y0, k * X, k * Y, "liq"), f.rect(x0 + i * k * X, y0, k * X, k * Y, "ln"));
        for (let i = 0; i < v.n; i++) s.add(f.rect(x0 + i * k * Y, y0 + k * Y, k * Y, k * X, "liq2"), f.rect(x0 + i * k * Y, y0 + k * Y, k * Y, k * X, "ln"));
        olcuV(s, f, x0 - 12, y0, y0 + k * H);
        s.add(et(f, x0 - 18, y0 + (k * H) / 2, v.H + " cm", { a: "end" }), yaz(f, 160, y0 + k * H + 20, L(f, "bütün karolar eştir", "all tiles are congruent", "alle Fliesen sind kongruent"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 196), c = 15;
        const kare = (x, y, cls) => s.add(f.rect(x, y, c - 3, c - 3, cls));
        const dizi = (y, n) => { for (let i = 0; i < n; i++) { kare(10 + i * c, y, "liq"); kare(10 + i * c, y, "ln"); } };
        s.add(yaz(f, 10, 14, L(f, "1. diziliş: her sırada " + v.p + " sandalye", "layout 1: " + v.p + " chairs per row", "Aufstellung 1: " + v.p + " Stühle je Reihe"), { a: "start", cls: "b" }));
        dizi(26, v.p); s.add(yaz(f, 14, 48, "⋮", { size: 13 })); dizi(58, v.p);
        for (let i = 0; i < v.r; i++) { kare(10 + i * c, 80, "liq2"); kare(10 + i * c, 80, "ln"); }
        s.add(yaz(f, 16 + v.r * c, 86, L(f, "artan: " + v.r, "left over: " + v.r, "übrig: " + v.r), { a: "start" }));
        s.add(f.line(8, 102, 312, 102, "thin"), yaz(f, 10, 116, L(f, "2. diziliş: her sırada " + v.q + " yer", "layout 2: " + v.q + " places per row", "Aufstellung 2: " + v.q + " Plätze je Reihe"), { a: "start", cls: "b" }));
        dizi(128, v.q); s.add(yaz(f, 14, 150, "⋮", { size: 13 }));
        dizi(160, v.q - v.s);
        for (let i = v.q - v.s; i < v.q; i++) kare(10 + i * c, 160, "ghost");
        s.add(yaz(f, 10, 188, L(f, "son sırada boş yer: " + v.s, "empty places in last row: " + v.s, "freie Plätze in letzter Reihe: " + v.s), { a: "start" }));
        return s;
      },
    ],
    "mat-9-esitsizlik-karar": [
      (v, f) => {
        const s = f.svg(320, 140);
        const pano = (x, bas, a, b) => s.add(f.rect(x, 12, 140, 110, "obj", 8), f.rect(x, 12, 140, 30, "thead", 8), yaz(f, x + 70, 27, bas, { cls: "b", size: 12 }), yaz(f, x + 70, 68, a), yaz(f, x + 70, 98, b));
        pano(10, L(f, "Üyelik", "Membership", "Mitgliedschaft"), L(f, "aidat: " + v.U + " TL", "fee: " + v.U + " TL", "Beitrag: " + v.U + " TL"), L(f, "her giriş: " + v.g + " TL", "each visit: " + v.g + " TL", "je Besuch: " + v.g + " TL"));
        pano(170, L(f, "Üyeliksiz", "No membership", "Ohne Beitritt"), L(f, "aidat: yok", "fee: none", "Beitrag: keiner"), L(f, "her giriş: " + v.t + " TL", "each visit: " + v.t + " TL", "je Besuch: " + v.t + " TL"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 190);
        s.add(f.rect(48, 34, 154, 140, "obj"), f.line(125, 8, 125, 34, "ln thick"));
        s.add(f.circle(90, 98, 10, "liq3"), f.circle(90, 98, 10, "ln"), f.line(90, 108, 90, 142, "ln"), f.line(90, 142, 80, 172, "ln"), f.line(90, 142, 100, 172, "ln"), f.line(76, 122, 104, 122, "ln"));
        [[122, 142], [154, 142], [138, 110]].forEach(([x, y]) => s.add(f.rect(x, y, 30, 30, "liq2"), f.rect(x, y, 30, 30, "ln")));
        s.add(yaz(f, 90, 74, v.K + " kg", { cls: "b" }), yaz(f, 150, 80, L(f, "koli: " + v.m + " kg", "box: " + v.m + " kg", "Kiste: " + v.m + " kg"), { cls: "b" }));
        s.add(f.rect(212, 60, 100, 54, "liq", 6), f.rect(212, 60, 100, 54, "ln", 6), yaz(f, 262, 76, L(f, "en çok yük", "maximum load", "Höchstlast")), yaz(f, 262, 98, v.C + " kg", { cls: "b", size: 14 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 170);
        s.add(f.poly([[20, 36], [130, 36], [140, 58], [10, 58]], "liq2"), f.polyline([[20, 36], [130, 36], [140, 58], [10, 58], [20, 36]], "ln"), f.line(24, 58, 24, 140, "ln"), f.line(126, 58, 126, 140, "ln"), f.rect(16, 104, 118, 36, "obj"));
        s.add(f.poly([[62, 80], [88, 80], [83, 104], [67, 104]], "liq"), f.polyline([[62, 80], [88, 80], [83, 104], [67, 104], [62, 80]], "ln"), yaz(f, 75, 122, L(f, "limonata", "lemonade", "Limonade"), { cls: "b" }));
        [[L(f, "tezgâh kirası", "stall rent", "Standmiete"), v.F], [L(f, "bardak maliyeti", "cost per cup", "Kosten je Becher"), v.c], [L(f, "bardak satışı", "price per cup", "Preis je Becher"), v.p]].forEach(([a, b], i) => {
          const y = 40 + i * 34;
          s.add(f.rect(156, y, 154, 34, "ln"), yaz(f, 162, y + 17, a, { a: "start" }), yaz(f, 304, y + 17, b + " TL", { a: "end", cls: "b" }));
        });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.poly([[60, 30], [86, 72], [72, 72], [96, 108], [24, 108], [48, 72], [34, 72]], "liq3"), f.polyline([[60, 30], [86, 72], [72, 72], [96, 108], [24, 108], [48, 72], [34, 72], [60, 30]], "ln"), f.line(60, 108, 60, 126, "ln thick"));
        s.add(f.circle(250, 66, 36, "liq2"), f.circle(250, 66, 36, "ln"), f.line(250, 102, 250, 126, "ln thick"), f.line(20, 126, 310, 126, "ln"));
        s.add(yaz(f, 60, 142, L(f, "çam: " + v.p1 + " TL", "pine: " + v.p1 + " TL", "Kiefer: " + v.p1 + " TL"), { cls: "b" }), yaz(f, 250, 142, L(f, "çınar: " + v.p2 + " TL", "plane tree: " + v.p2 + " TL", "Platane: " + v.p2 + " TL"), { cls: "b" }));
        s.add(yaz(f, 160, 14, L(f, "toplam " + v.N + " fidan", v.N + " saplings in total", "insgesamt " + v.N + " Setzlinge"), { cls: "b", size: 12 }), yaz(f, 160, 168, L(f, "bütçe: " + v.B + " TL", "budget: " + v.B + " TL", "Budget: " + v.B + " TL"), { cls: "b", size: 12 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.rect(16, 10, 130, 160, "obj", 4));
        for (let i = 0; i < 6; i++) {
          const y = 34 + i * 24;
          s.add(yaz(f, 34, y, i + 1 + ".", { a: "end" }));
          for (let j = 0; j < 4; j++) s.add(f.circle(52 + j * 26, y, 8, (i * 3 + 1) % 4 === j ? "dot" : "obj"));
        }
        [L(f, v.N + " soru", v.N + " questions", v.N + " Aufgaben"), L(f, "doğru: +" + v.a, "correct: +" + v.a, "richtig: +" + v.a), L(f, "yanlış: −" + v.b, "wrong: −" + v.b, "falsch: −" + v.b), L(f, "hedef: en az " + v.P, "goal: at least " + v.P, "Ziel: mindestens " + v.P)].forEach((t, i) => s.add(yaz(f, 234, 42 + i * 32, t, { cls: "b", size: 12 })));
        return s;
      },
    ],
    "mat-9-mantik-kosul": [
      (v, f) => {
        const d = DEVRE[v.t - 1], [w, h] = boyut(d), alt = 40 + h + 18, s = f.svg(320, alt + 32), x0 = 160 - w / 2, y0 = 30;
        devreCiz(s, f, d, x0, y0, { ad: "ABCDE"[v.k - 1], kapali: v.z === 1 });
        const sol = 26, sag = 294;
        s.add(f.line(sol, y0, x0, y0, "ln"), f.line(x0 + w, y0, sag, y0, "ln"), f.line(sol, y0, sol, alt, "ln"), f.line(sag, y0, sag, alt, "ln"));
        s.add(f.line(sol, alt, 96, alt, "ln"), f.line(96, alt - 12, 96, alt + 12, "ln"), f.line(106, alt - 6, 106, alt + 6, "ln thick"), f.line(106, alt, 214, alt, "ln"));
        s.add(f.circle(224, alt, 10, "lamp"), f.line(217, alt - 7, 231, alt + 7, "thin"), f.line(231, alt - 7, 217, alt + 7, "thin"), f.line(234, alt, sag, alt, "ln"));
        s.add(yaz(f, 101, alt + 20, L(f, "pil", "battery", "Batterie"), { cls: "mut" }), yaz(f, 224, alt + 20, L(f, "lamba", "lamp", "Lampe"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), sut = [16, 70, 156, 214, 304];
        const bas = [L(f, "kart", "card", "Karte"), L(f, "parmak izi", "fingerprint", "Finger"), L(f, "şifre", "code", "Code"), L(f, "kişi", "people", "Personen")];
        s.add(f.rect(16, 8, 288, 26, "thead"), f.line(16, 8, 304, 8, "thin"));
        bas.forEach((b, i) => s.add(yaz(f, (sut[i] + sut[i + 1]) / 2, 21, b, { cls: "b" })));
        const SAT = ["111", "110", "101", "100", "011", "010", "001"];
        SAT.forEach((r, i) => {
          const y = 34 + i * 24;
          s.add(f.line(16, y, 304, y, "thin"));
          [...r].forEach((c, j) => s.add(yaz(f, (sut[j] + sut[j + 1]) / 2, y + 12, c === "1" ? "✓" : "✗", { size: 12 })));
          s.add(yaz(f, (sut[3] + sut[4]) / 2, y + 12, String(v["n" + (i + 1)]), { cls: "b" }));
        });
        s.add(f.line(16, 202, 304, 202, "thin"));
        sut.forEach((x) => s.add(f.line(x, 8, x, 202, "thin")));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 190), O = ["∧", "∨", "⇒"];
        const dugum = (x, y, t, r, cls) => s.add(f.circle(x, y, r, cls), f.circle(x, y, r, "ln"), yaz(f, x, y, t, { size: 14, cls: "b" }));
        const kol = (x1, y1, x2, y2) => { const u = Math.hypot(x2 - x1, y2 - y1), ex = (x2 - x1) / u, ey = (y2 - y1) / u; s.add(f.line(x1 + 17 * ex, y1 + 17 * ey, x2 - 18 * ex, y2 - 18 * ey, "ln")); };
        kol(40, 160, 90, 98); kol(120, 160, 90, 98); kol(200, 160, 230, 98); kol(280, 160, 230, 98); // gövdeye giden kollar: "değil" varsa kol, ¬ kutusunun iki yanında kesilir
        const ust = (x, g) => { if (!g) return kol(x, 98, 160, 30); const mx = x < 160 ? 118 : 202, t = (mx - x) / (160 - x), my = 98 - 68 * t, u = Math.hypot(160 - x, 68), ex = (160 - x) / u, ey = -68 / u;
          s.add(f.line(x + 17 * ex, 98 + 17 * ey, mx - 15 * ex, my - 15 * ey, "ln"), f.line(mx + 15 * ex, my + 15 * ey, 160 - 18 * ex, 30 - 18 * ey, "ln")); };
        ust(90, v.g1); ust(230, v.g2);
        ["p", "q", "r", "s"].forEach((t, i) => dugum(40 + i * 80, 160, t, 15, "obj"));
        dugum(90, 98, O[v.i1 - 1], 16, "liq"); dugum(230, 98, O[v.i3 - 1], 16, "liq"); dugum(160, 30, O[v.i2 - 1], 16, "liq2");
        const degil = (x, y) => s.add(f.rect(x - 11, y - 11, 22, 22, "obj", 3), yaz(f, x, y, "¬", { size: 14, cls: "b" }));
        if (v.g1) degil(118, 70.8); if (v.g2) degil(202, 70.8);
        return s;
      },
      (v, f) => {
        const C = ["4", "8", "2", "6"], T = ["7", "3", "9", "5"], Sv = ["A", "E", "U", "O"], Z = ["K", "M", "T", "R"];
        const hepsi = [...C.slice(0, v.ce), ...T.slice(0, v.co), ...Sv.slice(0, v.cv), ...Z.slice(0, v.cc)], n = hepsi.length, adim = [5, 7, 11, 13, 17, 19][v.o - 1];
        let ad = adim; const ebob = (a, b) => (b ? ebob(b, a % b) : a); while (ebob(ad, n) !== 1) ad++;
        const dizi = hepsi.map((_, i) => hepsi[(i * ad + v.o) % n]), sat = Math.ceil(n / 6), s = f.svg(320, 24 + sat * 66);
        dizi.forEach((t, i) => {
          const r = Math.floor(i / 6), m = Math.min(6, n - r * 6), x = 160 - m * 25 + (i % 6) * 50 + 4, y = 10 + r * 66;
          s.add(f.rect(x, y, 42, 56, "liq3", 5), f.rect(x, y, 42, 56, "ln", 5), yaz(f, x + 21, y + 28, t, { size: 18, cls: "b" }));
        });
        s.add(yaz(f, 160, sat * 66 + 12, L(f, "kartların görünen yüzleri", "visible faces of the cards", "sichtbare Kartenseiten"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const list = [];
        [["k", 1, v.kb], ["k", 0, v.ky], ["d", 1, v.db], ["d", 0, v.dy], ["u", 1, v.ub], ["u", 0, v.uy]].forEach(([t, d, n]) => { for (let i = 0; i < n; i++) list.push([t, d]); });
        const n = list.length; let ad = 7; const ebob = (a, b) => (b ? ebob(b, a % b) : a); while (ebob(ad, n) !== 1) ad++;
        const sat = Math.ceil(n / 6), s = f.svg(320, 24 + sat * 46);
        for (let i = 0; i < n; i++) {
          const [t, d] = list[(i * ad + 3) % n], r = Math.floor(i / 6), m = Math.min(6, n - r * 6), x = 160 - m * 24 + (i % 6) * 48 + 24, y = 28 + r * 46, cls = d ? "dot" : "obj";
          if (t === "k") s.add(f.rect(x - 14, y - 14, 28, 28, cls));
          else if (t === "d") s.add(f.circle(x, y, 16, cls));
          else s.add(f.poly([[x, y - 17], [x + 17, y + 13], [x - 17, y + 13]], cls));
        }
        s.add(yaz(f, 160, sat * 46 + 14, L(f, "koyu şekiller boyalı, içi boş olanlar boyasızdır", "dark shapes are painted, hollow ones are not", "dunkle Figuren sind bemalt, hohle nicht"), { cls: "mut" }));
        return s;
      },
    ],
    "mat-9-algoritma-dongu": [
      (v, f) => {
        const s = f.svg(320, 198), c = 9.6, x0 = 22, y0 = 34, cx = x0 + 72, cy = y0 + 72;
        for (let i = 0; i <= 15; i++) s.add(f.line(x0 + i * c, y0, x0 + i * c, y0 + 144, "thin"), f.line(x0, y0 + i * c, x0 + 144, y0 + i * c, "thin"));
        const yon = [[0, -1], [1, 0], [0, 1], [-1, 0]][v.d], ad = [L(f, "K", "N", "N"), L(f, "D", "E", "O"), L(f, "G", "S", "S"), L(f, "B", "W", "W")];
        s.add(f.circle(cx, cy, 5, "liq2"), f.circle(cx, cy, 5, "ln"), f.arrow(cx + 5 * yon[0], cy + 5 * yon[1], cx + 30 * yon[0], cy + 30 * yon[1], "acc"));
        s.add(yaz(f, cx, y0 - 14, ad[0], { cls: "b" }), yaz(f, x0 + 156, cy, ad[1], { cls: "b" }), yaz(f, cx, y0 + 156, ad[2], { cls: "b" }), yaz(f, x0 - 11, cy, ad[3], { cls: "b" }));
        s.add(f.rect(192, 34, 126, 148, "obj", 6), yaz(f, 255, 50, L(f, v.n + " kez tekrarla:", "repeat " + v.n + " times:", v.n + "-mal:"), { cls: "b" }));
        [v.a, v.b, v.c].forEach((m, i) => s.add(yaz(f, 202, 74 + i * 34, L(f, "ileri " + m, "forward " + m, "vor " + m), { a: "start" }), yaz(f, 202, 90 + i * 34, L(f, "sağa dön", "turn right", "rechts drehen"), { a: "start" })));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 236);
        const kutu = (x, y, w, h, t1, t2, cls) => { s.add(f.rect(x, y, w, h, cls || "obj", 6)); if (cls) s.add(f.rect(x, y, w, h, "ln", 6)); s.add(yaz(f, x + w / 2, y + (t2 ? h / 2 - 8 : h / 2), t1, { cls: "b" })); if (t2) s.add(yaz(f, x + w / 2, y + h / 2 + 9, t2)); };
        kutu(70, 6, 180, 30, "N = " + v.N + ",  T = " + v.bas, "", "liq");
        s.add(f.arrow(160, 36, 160, 52, "ln"));
        kutu(46, 52, 228, 30, L(f, "r ← N'nin birler basamağı", "r ← last digit of N", "r ← letzte Ziffer von N"));
        s.add(f.arrow(100, 82, 84, 104, "ln"), f.arrow(220, 82, 236, 104, "ln"));
        kutu(14, 104, 140, 42, L(f, "r tek ise", "if r is odd", "r ungerade:"), "T ← T + r");
        kutu(166, 104, 140, 42, L(f, "r çift ise", "if r is even", "r gerade:"), "T ← 2 · T");
        s.add(f.arrow(84, 146, 110, 166, "ln"), f.arrow(236, 146, 210, 166, "ln"));
        kutu(46, 166, 228, 30, L(f, "N'den birler basamağını sil", "delete that digit from N", "diese Ziffer aus N streichen"));
        s.add(f.arrow(160, 196, 160, 210, "ln"), yaz(f, 160, 222, L(f, "N bitmediyse başa dön, bittiyse T'yi yaz", "repeat until no digit is left, then print T", "bis keine Ziffer bleibt, dann T ausgeben"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 140), d = [v.v1, v.v2, v.v3, v.v4, v.v5];
        d.forEach((n, i) => { const x = 26 + i * 56; s.add(f.rect(x, 34, 44, 44, "liq"), f.rect(x, 34, 44, 44, "ln"), yaz(f, x + 22, 56, String(n), { size: 15, cls: "b" }), yaz(f, x + 22, 92, String(i + 1), { cls: "mut" })); });
        s.add(yaz(f, 160, 16, L(f, "yan yana iki sayı: soldaki büyükse yer değiştir", "neighbours: swap if the left one is larger", "Nachbarn: tauschen, wenn links größer ist")), yaz(f, 160, 118, L(f, "liste sıralanana kadar baştan yinele", "repeat from the start until sorted", "von vorn wiederholen, bis sortiert"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 200);
        const kutu = (x, y, w, h, t1, t2, cls) => { s.add(f.rect(x, y, w, h, cls || "obj", 6)); if (cls) s.add(f.rect(x, y, w, h, "ln", 6)); s.add(yaz(f, x + w / 2, y + (t2 ? h / 2 - 8 : h / 2), t1, { cls: "b" })); if (t2) s.add(yaz(f, x + w / 2, y + h / 2 + 9, t2)); };
        kutu(90, 8, 140, 30, "n = " + v.N, "", "liq");
        s.add(f.arrow(160, 38, 160, 56, "ln"));
        kutu(90, 56, 140, 30, L(f, "n = 1 ise dur", "stop if n = 1", "Stopp, wenn n = 1"));
        s.add(f.arrow(112, 86, 84, 110, "ln"), f.arrow(208, 86, 236, 110, "ln"));
        kutu(14, 110, 140, 46, L(f, "n çift ise", "if n is even", "n gerade:"), "n ← n ÷ 2");
        kutu(166, 110, 140, 46, L(f, "n tek ise", "if n is odd", "n ungerade:"), "n ← n + 1");
        s.add(yaz(f, 160, 178, L(f, "her değişiklik 1 adımdır; sonra n = 1 mi diye bak", "each change is 1 step; then test n = 1 again", "jede Änderung ist 1 Schritt; dann erneut prüfen"), { cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180), u = [v.a, v.a + v.d, v.a + 2 * v.d], k = Math.min(128 / u[2], 100 / u[1]);
        const x0 = 34 + k * (u[2] - u[0]), y0 = 46, P = [[x0, y0], [x0 + k * u[0], y0], [x0 + k * u[0], y0 + k * u[1]], [x0 + k * u[0] - k * u[2], y0 + k * u[1]]];
        s.add(f.polyline(P, "ln thick"), f.circle(x0, y0, 4, "dot"), f.arrow(P[3][0], P[3][1], P[3][0] - 16, P[3][1], "ln"));
        s.add(et(f, (P[0][0] + P[1][0]) / 2, y0 - 12, String(u[0])), et(f, P[1][0] + 8, (P[1][1] + P[2][1]) / 2, String(u[1]), { a: "start" }), et(f, (P[2][0] + P[3][0]) / 2, P[2][1] + 14, String(u[2])));
        s.add(yaz(f, x0, y0 - 30, L(f, "başlangıç", "start", "Start"), { cls: "mut" }));
        s.add(f.rect(190, 30, 124, 126, "obj", 6), yaz(f, 252, 46, "u = " + v.a, { cls: "b" }), yaz(f, 252, 68, L(f, "u ≤ " + v.M + " oldukça:", "while u ≤ " + v.M + ":", "solange u ≤ " + v.M + ":"), { cls: "b" }), yaz(f, 204, 92, L(f, "u kadar ilerle", "go u forward", "u vorwärts"), { a: "start" }), yaz(f, 204, 112, L(f, "sağa dön", "turn right", "rechts drehen"), { a: "start" }), yaz(f, 204, 132, "u ← u + " + v.d, { a: "start" }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, level: 3, ...t }));

  // ---------- 12) İki bilinmeyen: iki adım ----------
  add({
    id: "mat-9-iki-denklem-sekil", topic: "mat-problemler",
    ...K({ a1: { min: 1, max: 3 }, b1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, b2: { min: 1, max: 3 }, k: { min: 100, max: 300, step: 10 }, t: { min: 50, max: 250, step: 10 }, W1: "a1 * k + b1 * t", W2: "a2 * k + b2 * t", D: "a2 * b1 - a1 * b2", x: "k", d1: "t", d2: "k + t", d3: "round(W1 / (a1 + b1))", d4: "abs(W1 - W2)" }, ["D > 0", "a1 != a2", "abs(k - t) >= 20"],
      T("Özdeş küpler ve özdeş toplar iki teraziyle tartılıyor; terazilerin ikisi de dengededir (şekil). Buna göre bir küpün kütlesi kaç gramdır?",
        "Identical cubes and identical balls are weighed on two balances, both of which are level (figure). What is the mass of one cube in grams?",
        "Gleiche Würfel und gleiche Kugeln werden auf zwei Waagen gewogen, beide sind im Gleichgewicht (Abbildung). Wie viel Gramm wiegt ein Würfel?"),
      S(["Küp k, top t gram olsun: {if:a1==1||{a1}}k + {if:b1==1||{b1}}t = {W1} ve {if:a2==1||{a2}}k + {if:b2==1||{b2}}t = {W2}.", "Birinci denklem {a2}, ikincisi {a1} ile çarpılıp çıkarılır: {if:D==1||{D}}t = {=a2*W1} − {=a1*W2}, t = {t}.", "İlk denklemde yerine yazılırsa k = {x} g."],
        ["Let a cube be k and a ball t grams: {if:a1==1||{a1}}k + {if:b1==1||{b1}}t = {W1} and {if:a2==1||{a2}}k + {if:b2==1||{b2}}t = {W2}.", "Multiply the first by {a2}, the second by {a1} and subtract: {if:D==1||{D}}t = {=a2*W1} − {=a1*W2}, t = {t}.", "Substituting into the first gives k = {x} g."],
        ["Würfel k, Kugel t Gramm: {if:a1==1||{a1}}k + {if:b1==1||{b1}}t = {W1} und {if:a2==1||{a2}}k + {if:b2==1||{b2}}t = {W2}.", "Erste Gleichung mal {a2}, zweite mal {a1}, subtrahieren: {if:D==1||{D}}t = {=a2*W1} − {=a1*W2}, t = {t}.", "In die erste einsetzen: k = {x} g."]), { unit: "g" }),
    // Kurgular: masa ve iki kutu, iki fiş, eş karolar, iki sandalye dizilişi
    scenarios: [
      {},
      K({ x0: { min: 62, max: 88 }, u: { min: 28, max: 46 }, w: { min: 16, max: 34 }, P: "x0 + u - w", Q: "x0 + w - u", x: "x0", d1: "P - Q", d2: "(P - Q) / 2", d3: "P + Q", d4: "P" }, ["u - w >= 8"],
        T("A ve B kutuları bir masayla iki farklı biçimde yerleştiriliyor (şekil). A masanın üstünde, B yerdeyken kutuların üst yüzleri arasındaki yükseklik farkı {P} cm; B masanın üstünde, A yerdeyken {Q} cm'dir. Masanın yüksekliği kaç cm'dir?",
          "Boxes A and B are placed with a table in two ways (figure). With A on the table and B on the floor, the difference in height of their tops is {P} cm; with B on the table and A on the floor it is {Q} cm. How high is the table in cm?",
          "Die Kisten A und B werden auf zwei Arten an einem Tisch aufgestellt (Abbildung). Steht A auf dem Tisch und B am Boden, unterscheiden sich die Höhen der Oberseiten um {P} cm; steht B auf dem Tisch und A am Boden, um {Q} cm. Wie hoch ist der Tisch in cm?"),
        S(["Masa h, kutular a ve b yüksekliğinde: h + a − b = {P}.", "Yer değiştirince h + b − a = {Q}.", "Toplanırsa 2h = {=P+Q}, h = {x} cm."],
          ["Table height h, box heights a and b: h + a − b = {P}.", "After swapping: h + b − a = {Q}.", "Adding: 2h = {=P+Q}, so h = {x} cm."],
          ["Tischhöhe h, Kistenhöhen a und b: h + a − b = {P}.", "Nach dem Tausch: h + b − a = {Q}.", "Addieren: 2h = {=P+Q}, also h = {x} cm."]), { unit: "cm" }),
      K({ a1: { min: 1, max: 4 }, b1: { min: 1, max: 4 }, a2: { min: 1, max: 4 }, b2: { min: 1, max: 4 }, m: { min: 10, max: 20 }, n: { min: 12, max: 30 }, c: { min: 2, max: 3 }, T1: "a1 * m + b1 * n", T2: "a2 * m + b2 * n", D: "a2 * b1 - a1 * b2", x: "c * m + n", d1: "c * n + m", d2: "m + n", d3: "T1 + T2", d4: "c * (m + n)" }, ["D > 0", "a1 != a2", "m != n", "a1 != c * b1", "a2 != c * b2"],
        T("Bir büfeden alınan simit ve ayranlara ait iki fiş şekilde verilmiştir. Fiyatlar iki fişte de aynı olduğuna göre {c} simit ve 1 ayran kaç TL tutar?",
          "The figure shows two receipts for simit rings and ayran drinks from the same kiosk. Prices are the same on both. How much do {c} simit and 1 ayran cost, in TL?",
          "Die Abbildung zeigt zwei Kassenbons für Simit-Ringe und Ayran vom selben Kiosk. Die Preise sind gleich. Wie viel TL kosten {c} Simit und 1 Ayran?"),
        S(["Simit s, ayran a TL: {if:a1==1||{a1}}s + {if:b1==1||{b1}}a = {T1} ve {if:a2==1||{a2}}s + {if:b2==1||{b2}}a = {T2}.", "Yok etme yöntemiyle: {if:D==1||{D}}a = {=a2*T1} − {=a1*T2}, a = {n}; sonra s = {m}.", "{c} · {m} + {n} = {x} TL."],
          ["Simit s, ayran a TL: {if:a1==1||{a1}}s + {if:b1==1||{b1}}a = {T1} and {if:a2==1||{a2}}s + {if:b2==1||{b2}}a = {T2}.", "By elimination: {if:D==1||{D}}a = {=a2*T1} − {=a1*T2}, a = {n}; then s = {m}.", "{c} · {m} + {n} = {x} TL."],
          ["Simit s, Ayran a TL: {if:a1==1||{a1}}s + {if:b1==1||{b1}}a = {T1} und {if:a2==1||{a2}}s + {if:b2==1||{b2}}a = {T2}.", "Eliminieren: {if:D==1||{D}}a = {=a2*T1} − {=a1*T2}, a = {n}; dann s = {m}.", "{c} · {m} + {n} = {x} TL."]), { unit: "TL" }),
      K({ j: { min: 1, max: 6 }, k: { min: 2, max: 9 }, m: "pick(j, 2, 3, 3, 4, 4, 5)", n: "pick(j, 3, 4, 5, 5, 7, 7)", H: "(m + n) * k", x: "m * n * k * k", d1: "H * m * n * k", d2: "2 * H", d3: "n * k", d4: "round(H * H / 4)" }, [],
        T("Eş dikdörtgen karolar bir dikdörtgen panoyu boşluk kalmadan şekildeki gibi kaplıyor: üst sırada {m} karo yatay, alt sırada {n} karo dik duruyor. Panonun yüksekliği {H} cm olduğuna göre bir karonun alanı kaç cm²'dir?",
          "Congruent rectangular tiles cover a rectangular panel without gaps as shown: {m} tiles lie flat in the top row and {n} stand upright in the bottom row. The panel is {H} cm high. What is the area of one tile in cm²?",
          "Kongruente rechteckige Fliesen bedecken eine rechteckige Tafel lückenlos wie abgebildet: oben liegen {m} Fliesen quer, unten stehen {n} hochkant. Die Tafel ist {H} cm hoch. Wie groß ist eine Fliese in cm²?"),
        S(["Karonun uzun kenarı a, kısa kenarı b olsun: iki sıranın genişliği eşittir, {m}a = {n}b.", "Yükseklik: a + b = {H}. Buradan a = {=n*k} cm, b = {=m*k} cm.", "Alan = {=n*k} · {=m*k} = {x} cm²."],
          ["Let the tile have long side a and short side b: both rows are equally wide, {m}a = {n}b.", "Height: a + b = {H}, so a = {=n*k} cm and b = {=m*k} cm.", "Area = {=n*k} · {=m*k} = {x} cm²."],
          ["Fliese mit langer Seite a und kurzer Seite b: beide Reihen sind gleich breit, {m}a = {n}b.", "Höhe: a + b = {H}, also a = {=n*k} cm und b = {=m*k} cm.", "Fläche = {=n*k} · {=m*k} = {x} cm²."]), { unit: "cm²" }),
      K({ p: { min: 6, max: 12 }, e: { min: 1, max: 3 }, g: { min: 3, max: 9 }, r: { min: 1, max: 9 }, q: "p + e", s: "e * g - r", x: "p * g + r", d1: "p * g", d2: "q * g", d3: "p * g - s", d4: "q * g + r" }, ["r < p", "s >= 1", "s < q"],
        T("Bir salona konacak sandalyeler her sırada {p} sandalye olacak biçimde dizilince {r} sandalye artıyor. Aynı sayıda sırada {q} sandalyelik yer açılırsa son sırada {s} yer boş kalıyor, diğer sıralar doluyor (şekil). Kaç sandalye vardır?",
          "When chairs for a hall are set out with {p} per row, {r} chairs are left over. With the same number of rows of {q} places, all rows are full except the last, which has {s} empty places (figure). How many chairs are there?",
          "Stellt man die Stühle eines Saals zu je {p} pro Reihe auf, bleiben {r} übrig. Bei gleich vielen Reihen mit je {q} Plätzen sind alle voll bis auf die letzte, in der {s} Plätze frei sind (Abbildung). Wie viele Stühle sind es?"),
        S(["Sıra sayısı n olsun: {p}n + {r} = {q}n − {s}.", "({q} − {p})n = {r} + {s}, buradan n = {g}.", "Sandalye sayısı = {p} · {g} + {r} = {x}."],
          ["Let there be n rows: {p}n + {r} = {q}n − {s}.", "({q} − {p})n = {r} + {s}, so n = {g}.", "Chairs = {p} · {g} + {r} = {x}."],
          ["Bei n Reihen: {p}n + {r} = {q}n − {s}.", "({q} − {p})n = {r} + {s}, also n = {g}.", "Stühle = {p} · {g} + {r} = {x}."])),
    ],
  });

  // ---------- 13) Eşitsizlikle karar ----------
  add({
    id: "mat-9-esitsizlik-karar", topic: "mat-problemler",
    ...K({ U: { min: 200, max: 600, step: 10 }, g: { min: 15, max: 40, step: 5 }, F: { min: 12, max: 45 }, t: "g + F", x: "floor(U / F) + 1", d1: "floor(U / F)", d2: "x + 1", d3: "ceil(U / t)", d4: "floor(U / g) + 1" }, ["U % F != 0", "x <= 40"],
      T("Bir spor salonunun iki ödeme seçeneği şekildeki panolarda verilmiştir. Üyeliğin toplam tutarının üyeliksiz girişten daha az olması için salona en az kaç kez gidilmelidir?",
        "The boards in the figure show a sports centre's two payment options. What is the smallest number of visits for which membership costs less in total than paying without it?",
        "Die Tafeln zeigen zwei Tarife eines Sportzentrums. Wie oft muss man mindestens kommen, damit die Mitgliedschaft insgesamt billiger ist?"),
      S(["n giriş için eşitsizlik: {U} + {g}n < {t}n.", "{U} < {F}n, yani n > {=U/F:2}.", "n tam sayı olduğundan en az {x} giriş gerekir."],
        ["For n visits: {U} + {g}n < {t}n.", "{U} < {F}n, so n > {=U/F:2}.", "Since n is a whole number, at least {x} visits."],
        ["Bei n Besuchen: {U} + {g}n < {t}n.", "{U} < {F}n, also n > {=U/F:2}.", "n ist ganzzahlig: mindestens {x} Besuche."])),
    // Kurgular: asansör yükü, limonata tezgâhında kâr, fidan bütçesi, doğru-yanlış puanı
    scenarios: [
      {},
      K({ C: { values: [320, 400, 450, 480, 630] }, K: { min: 60, max: 95 }, m: { min: 14, max: 45 }, x: "floor((C - K) / m)", d1: "x + 1", d2: "floor(C / m) + 2", d3: "x - 1", d4: "floor(C / (m + K))" }, ["(C - K) % m != 0"],
        T("En çok {C} kg taşıyabilen bir yük asansörüne, kütlesi {K} kg olan görevli ile her biri {m} kg olan koliler binecektir (şekil). Sınır aşılmadan asansöre en çok kaç koli alınabilir?",
          "A goods lift carries at most {C} kg. An attendant of mass {K} kg rides with boxes of {m} kg each (figure). What is the largest number of boxes that can be loaded without exceeding the limit?",
          "Ein Lastenaufzug trägt höchstens {C} kg. Eine {K} kg schwere Person fährt mit Kisten zu je {m} kg (Abbildung). Wie viele Kisten dürfen höchstens mitfahren?"),
        S(["n koli için: {K} + {m}n ≤ {C}.", "n ≤ {=C-K} ÷ {m} = {=(C-K)/m:2}.", "Koli sayısı tam sayı olduğundan en çok {x}."],
          ["For n boxes: {K} + {m}n ≤ {C}.", "n ≤ {=C-K} ÷ {m} = {=(C-K)/m:2}.", "A whole number of boxes: at most {x}."],
          ["Für n Kisten: {K} + {m}n ≤ {C}.", "n ≤ {=C-K} ÷ {m} = {=(C-K)/m:2}.", "Ganze Kisten: höchstens {x}."])),
      K({ F: { min: 200, max: 900, step: 10 }, c: { min: 5, max: 20 }, E: { min: 6, max: 25 }, p: "c + E", x: "floor(F / E) + 1", d1: "floor(F / E)", d2: "ceil(F / p)", d3: "ceil(F / c)", d4: "x + 1" }, ["F % E != 0", "x <= 80", "x >= 8"],
        T("Bir limonata tezgâhının kirası, bir bardağın maliyeti ve satış fiyatı şekildeki tabloda verilmiştir. Gelirin toplam gideri geçmesi için en az kaç bardak satılmalıdır?",
          "The table in the figure gives the stall rent, the cost and the selling price of a cup of lemonade. What is the smallest number of cups that must be sold for revenue to exceed total cost?",
          "Die Tabelle zeigt Standmiete, Herstellungskosten und Verkaufspreis je Becher Limonade. Wie viele Becher müssen mindestens verkauft werden, damit die Einnahmen die Gesamtkosten übersteigen?"),
        S(["n bardak için: {p}n > {F} + {c}n.", "{E}n > {F}, yani n > {=F/E:2}.", "En az {x} bardak satılmalıdır."],
          ["For n cups: {p}n > {F} + {c}n.", "{E}n > {F}, so n > {=F/E:2}.", "At least {x} cups."],
          ["Für n Becher: {p}n > {F} + {c}n.", "{E}n > {F}, also n > {=F/E:2}.", "Mindestens {x} Becher."])),
      K({ N: { min: 20, max: 60, step: 5 }, p1: { min: 40, max: 80, step: 5 }, E: { min: 20, max: 60, step: 5 }, h: { min: 6, max: 24 }, z: { values: [5, 10, 15] }, p2: "p1 + E", B: "N * p1 + E * h + z", x: "h", d1: "h + 1", d2: "floor(B / p2)", d3: "N - h", d4: "floor(B / (p1 + p2))" }, ["z < E", "h <= N - 5"],
        T("Bir okul bahçesine çam ve çınar türünden toplam {N} fidan dikilecektir. Fidan fiyatları ve bütçe şekilde verilmiştir. Bütçe aşılmadan en çok kaç çınar fidanı alınabilir?",
          "A school yard is to be planted with {N} saplings in total, pines and plane trees. Prices and budget are shown in the figure. What is the largest number of plane saplings that can be bought within the budget?",
          "Auf einem Schulhof sollen insgesamt {N} Setzlinge gepflanzt werden, Kiefern und Platanen. Preise und Budget zeigt die Abbildung. Wie viele Platanen können höchstens gekauft werden?"),
        S(["n çınar, {N} − n çam: {p2}n + {p1}({N} − n) ≤ {B}.", "{E}n ≤ {=B-N*p1}, yani n ≤ {=(B-N*p1)/E:2}.", "En çok {x} çınar alınabilir."],
          ["n plane trees, {N} − n pines: {p2}n + {p1}({N} − n) ≤ {B}.", "{E}n ≤ {=B-N*p1}, so n ≤ {=(B-N*p1)/E:2}.", "At most {x} plane saplings."],
          ["n Platanen, {N} − n Kiefern: {p2}n + {p1}({N} − n) ≤ {B}.", "{E}n ≤ {=B-N*p1}, also n ≤ {=(B-N*p1)/E:2}.", "Höchstens {x} Platanen."])),
      K({ N: { min: 20, max: 40, step: 5 }, a: { values: [4, 5] }, b: { values: [1, 2] }, P: { min: 40, max: 120, step: 5 }, x: "ceil((P + b * N) / (a + b))", d1: "x - 1", d2: "ceil(P / a)", d3: "ceil(P / (a - b))", d4: "N - x" }, ["(P + b * N) % (a + b) != 0", "x < N"],
        T("Bütün soruların yanıtlandığı bir sınavın puanlama kuralı şekilde verilmiştir. Hedefe ulaşmak için en az kaç soru doğru yanıtlanmalıdır?",
          "Every question of a test is answered; the scoring rule is shown in the figure. What is the smallest number of correct answers that reaches the goal?",
          "In einem Test werden alle Aufgaben beantwortet; die Punkteregel zeigt die Abbildung. Wie viele richtige Antworten sind mindestens nötig, um das Ziel zu erreichen?"),
        S(["d doğru, {N} − d yanlış: {a}d − {if:b==1||{b}}({N} − d) ≥ {P}.", "{=a+b}d ≥ {=P+b*N}, yani d ≥ {=(P+b*N)/(a+b):2}.", "En az {x} doğru gerekir."],
          ["d correct, {N} − d wrong: {a}d − {if:b==1||{b}}({N} − d) ≥ {P}.", "{=a+b}d ≥ {=P+b*N}, so d ≥ {=(P+b*N)/(a+b):2}.", "At least {x} correct answers."],
          ["d richtig, {N} − d falsch: {a}d − {if:b==1||{b}}({N} − d) ≥ {P}.", "{=a+b}d ≥ {=P+b*N}, also d ≥ {=(P+b*N)/(a+b):2}.", "Mindestens {x} richtige Antworten."])),
    ],
  });

  // ---------- 14) Mantık bağlaçları ----------
  // bağımsız anahtar/önerme için doğruluk oranları: ve = çarpım, veya = 1 − (1 − a)(1 − b)
  const VE = (a, b) => `((${a}) * (${b}))`, YA = (a, b) => `(1 - (1 - (${a})) * (1 - (${b})))`;
  const lamba = (ve, ya) => `pick(t, ${ya(ya(ve("A", "B"), ve("C", "D")), "E")}, ${ve(ve(ya("A", "B"), ya("C", "D")), "E")}, ${ve("A", ya(ya(ve("B", "C"), "D"), "E"))}, ${ve(ya("A", ve("B", "C")), ya("D", "E"))})`;
  const anahtar = {}; ["A", "B", "C", "D", "E"].forEach((h, i) => { anahtar[h] = `if(k == ${i + 1}, z, 0.5)`; });
  // o: 1 = ve, 2 = veya, 3 = ise; a, b doğruluk oranları
  const bag = (o, a, b) => `pick(${o}, (${a}) * (${b}), (${a}) + (${b}) - (${a}) * (${b}), 1 - (${a}) + (${a}) * (${b}))`;
  const dal = (o, g) => `abs(${g} - ${bag(o, "0.5", "0.5")})`;
  const ISARET = (o) => `{if:${o}==1|∧|{if:${o}==2|∨|⇒}}`;
  const HARF = "{if:k==1|A|{if:k==2|B|{if:k==3|C|{if:k==4|D|E}}}}";
  add({
    id: "mat-9-mantik-kosul", topic: "mat-mantik",
    ...K({ t: { min: 1, max: 4 }, k: { min: 1, max: 5 }, z: { min: 0, max: 1 }, ...anahtar, x: `16 * ${lamba(VE, YA)}`, d1: "16 - x", d2: `16 * ${lamba(YA, VE)}`, d3: `min(15, 32 * pick(t, ${YA(YA(VE(0.5, 0.5), VE(0.5, 0.5)), 0.5)}, ${VE(VE(YA(0.5, 0.5), YA(0.5, 0.5)), 0.5)}, ${VE(0.5, YA(YA(VE(0.5, 0.5), 0.5), 0.5))}, ${VE(YA(0.5, VE(0.5, 0.5)), YA(0.5, 0.5))}))`, d4: "if(x > 13, x - 2, x + 2)" }, [],
      T(`Şekildeki devrede ${HARF} anahtarı {if:z==1|kapalıdır|açıktır}. Öteki dört anahtarın her biri açık ya da kapalı olabiliyor. Bu 16 farklı durumun kaçında lamba yanar?`,
        `In the circuit shown, switch ${HARF} is {if:z==1|closed|open}. Each of the other four switches may be open or closed. In how many of these 16 cases is the lamp on?`,
        `In der abgebildeten Schaltung ist Schalter ${HARF} {if:z==1|geschlossen|offen}. Jeder der vier anderen Schalter kann offen oder geschlossen sein. In wie vielen der 16 Fälle leuchtet die Lampe?`),
      S([`Seri bağlı parçalar "ve", paralel kollar "veya" demektir; ${HARF} anahtarının durumu yerine yazılır.`, "Devre koşulu {if:t==1|(A ∧ B) ∨ (C ∧ D) ∨ E|{if:t==2|(A ∨ B) ∧ (C ∨ D) ∧ E|{if:t==3|A ∧ ((B ∧ C) ∨ D ∨ E)|(A ∨ (B ∧ C)) ∧ (D ∨ E)}}} olur.", "Kalan dört anahtarın durumlarından koşulu sağlayanlar sayılır: {x}."],
        [`Parts in series mean "and", parallel branches mean "or"; put in the state of switch ${HARF}.`, "The condition is {if:t==1|(A ∧ B) ∨ (C ∧ D) ∨ E|{if:t==2|(A ∨ B) ∧ (C ∨ D) ∧ E|{if:t==3|A ∧ ((B ∧ C) ∨ D ∨ E)|(A ∨ (B ∧ C)) ∧ (D ∨ E)}}}.", "Counting the states of the other four switches that satisfy it gives {x}."],
        [`Reihenschaltung bedeutet "und", Parallelzweige "oder"; den Zustand von Schalter ${HARF} einsetzen.`, "Die Bedingung ist {if:t==1|(A ∧ B) ∨ (C ∧ D) ∨ E|{if:t==2|(A ∨ B) ∧ (C ∨ D) ∧ E|{if:t==3|A ∧ ((B ∧ C) ∨ D ∨ E)|(A ∨ (B ∧ C)) ∧ (D ∨ E)}}}.", "Die Zustände der anderen vier Schalter, die sie erfüllen, zählen: {x}."])),
    // Kurgular: giriş koşulu tablosu, dört önermeli ifade, kart sınaması, niceleyiciler
    scenarios: [
      {},
      K({ i: { min: 1, max: 3 }, n1: { min: 2, max: 9 }, n2: { min: 2, max: 9 }, n3: { min: 2, max: 9 }, n4: { min: 2, max: 9 }, n5: { min: 2, max: 9 }, n6: { min: 2, max: 9 }, n7: { min: 2, max: 9 }, b1: "n1 + n2 + n3", b2: "n1 + n2 + n3 + n5 + n7", b3: "n1 + n2 + n3 + n4 + n5", x: "pick(i, b1, b2, b3)", d1: "pick(i, b2, b3, b1)", d2: "pick(i, b3, b1, b2)", d3: "pick(i, n1 + n2 + n3 + n4, n1 + n2, n1 + n2 + n3 + n4)", d4: "n1" }, [],
        T("Bir iş yerinde çalışanların hangi giriş araçlarına sahip olduğu tabloda verilmiştir (şekil). Kapı, {if:i==1|kartı olan ve ayrıca parmak izi ya da şifresi tanımlı|{if:i==2|hem kartı hem parmak izi olan ya da şifresi tanımlı|kartı olan ya da hem parmak izi hem şifresi tanımlı}} kişilere açılıyor. Kapıyı kaç çalışan açabilir?",
          "The table shows which means of entry the employees of a firm have (figure). The door opens for people who {if:i==1|have a card and also a fingerprint or a code|{if:i==2|have both a card and a fingerprint, or have a code|have a card, or have both a fingerprint and a code}}. How many employees can open it?",
          "Die Tabelle zeigt, welche Zugangsmittel die Beschäftigten haben (Abbildung). Die Tür öffnet sich für Personen, die {if:i==1|eine Karte und außerdem Fingerabdruck oder Code haben|{if:i==2|Karte und Fingerabdruck haben oder einen Code haben|eine Karte haben oder sowohl Fingerabdruck als auch Code}}. Wie viele Beschäftigte können sie öffnen?"),
        S(["Koşul (K: kart, P: parmak izi, Ş: şifre): {if:i==1|K ∧ (P ∨ Ş)|{if:i==2|(K ∧ P) ∨ Ş|K ∨ (P ∧ Ş)}}.", "Tablonun koşulu sağlayan satırları işaretlenir.", "Bu satırlardaki kişiler toplanır: {x}."],
          ["Condition (C: card, F: fingerprint, K: code): {if:i==1|C ∧ (F ∨ K)|{if:i==2|(C ∧ F) ∨ K|C ∨ (F ∧ K)}}.", "Mark the rows of the table that satisfy it.", "Add the people in those rows: {x}."],
          ["Bedingung (K: Karte, F: Finger, C: Code): {if:i==1|K ∧ (F ∨ C)|{if:i==2|(K ∧ F) ∨ C|K ∨ (F ∧ C)}}.", "Die Tabellenzeilen markieren, die sie erfüllen.", "Die Personen dieser Zeilen addieren: {x}."])),
      K({ i1: { min: 1, max: 3 }, i2: { min: 1, max: 3 }, i3: { min: 1, max: 3 }, g1: { min: 0, max: 1 }, g2: { min: 0, max: 1 }, l: dal("i1", "g1"), r: dal("i3", "g2"), x: `16 * ${bag("i2", "l", "r")}`, d1: "16 - x", d2: `16 * ${bag("i2", "1 - l", "1 - r")}`, d3: "if(x > 13, x - 2, x + 2)", d4: "abs(x - 3)" }, [],
        T(`p, q, r, s birer önermedir ve ¬ işareti değil anlamındadır. {if:g1==1|¬|}(p ${ISARET("i1")} q) ${ISARET("i2")} {if:g2==1|¬|}(r ${ISARET("i3")} s) bileşik önermesinin yapısı şekilde verilmiştir. Doğruluk tablosunun 16 satırının kaçında bu önerme doğrudur?`,
          `p, q, r, s are propositions and ¬ means not. The figure shows the structure of {if:g1==1|¬|}(p ${ISARET("i1")} q) ${ISARET("i2")} {if:g2==1|¬|}(r ${ISARET("i3")} s). In how many of the 16 rows of its truth table is it true?`,
          `p, q, r, s sind Aussagen, ¬ bedeutet nicht. Die Abbildung zeigt den Aufbau von {if:g1==1|¬|}(p ${ISARET("i1")} q) ${ISARET("i2")} {if:g2==1|¬|}(r ${ISARET("i3")} s). In wie vielen der 16 Zeilen der Wahrheitstafel ist sie wahr?`),
        S(["Sol parantez p, q için 4 durumun {=4*l} tanesinde, sağ parantez r, s için 4 durumun {=4*r} tanesinde doğrudur (değil işareti hesaba katılır).", "Dıştaki bağlaç bu doğru ve yanlış sayılarına uygulanır.", "Doğru olan satır sayısı {x}."],
          ["The left bracket is true in {=4*l} of the 4 cases for p, q, the right one in {=4*r} of the 4 cases for r, s (negations included).", "Apply the outer connective to these numbers of true and false cases.", "Number of true rows: {x}."],
          ["Die linke Klammer ist in {=4*l} der 4 Fälle für p, q wahr, die rechte in {=4*r} der 4 Fälle für r, s (mit Verneinung).", "Den äußeren Junktor auf diese Anzahlen anwenden.", "Wahre Zeilen: {x}."])),
      K({ ce: { min: 1, max: 4 }, co: { min: 1, max: 4 }, cv: { min: 1, max: 4 }, cc: { min: 1, max: 4 }, o: { min: 1, max: 6 }, x: "ce + cc", d1: "ce + cv", d2: "ce", d3: "ce + co + cv + cc", d4: "co + cc" }, ["ce + co + cv + cc <= 10"],
        T("Her kartın bir yüzünde bir sayı, öteki yüzünde bir harf vardır (şekil). \"Bir yüzünde çift sayı olan kartın öteki yüzünde sesli harf vardır.\" kuralının bu kartlarda doğru olup olmadığını kesin anlamak için en az kaç kart çevrilmelidir?",
          "Every card has a number on one side and a letter on the other (figure). What is the smallest number of cards that must be turned over to be sure whether the rule \"if one side shows an even number, the other side shows a vowel\" holds for these cards?",
          "Jede Karte trägt auf einer Seite eine Zahl, auf der anderen einen Buchstaben (Abbildung). Wie viele Karten muss man mindestens umdrehen, um sicher zu prüfen, ob die Regel \"Steht auf einer Seite eine gerade Zahl, so steht auf der anderen ein Vokal\" für diese Karten gilt?"),
        S(["Kural p ⇒ q biçimindedir; yalnız p doğru ve q yanlış olan kart kuralı bozar.", "Çift sayı görünen {ce} kart ile sessiz harf görünen {cc} kart çevrilmelidir.", "Toplam {x} kart."],
          ["The rule has the form p ⇒ q; only a card with p true and q false breaks it.", "Turn every card showing an even number ({ce}) and every card showing a consonant ({cc}).", "Total: {x} cards."],
          ["Die Regel hat die Form p ⇒ q; nur eine Karte mit p wahr und q falsch verletzt sie.", "Umzudrehen sind alle Karten mit gerader Zahl ({ce}) und alle mit Konsonant ({cc}).", "Zusammen {x} Karten."])),
      K({ i: { min: 1, max: 3 }, kb: { min: 1, max: 3 }, ky: { min: 1, max: 3 }, db: { min: 1, max: 3 }, dy: { min: 1, max: 3 }, ub: { min: 1, max: 3 }, uy: { min: 1, max: 3 }, y1: "pick(i, ky, uy, dy)", b1: "pick(i, kb, ub, db)", b2: "pick(i, db, kb, ub)", y2: "pick(i, dy, ky, uy)", x: "y1 + b2", d1: "y1", d2: "b2", d3: "y1 + b1 + y2 + b2", d4: "b1 + y2" }, [],
        T("Şekildeki kare, daire ve üçgenler için \"(Her {if:i==1|kare|{if:i==2|üçgen|daire}} boyalıdır) ∧ (Her {if:i==1|daire|{if:i==2|kare|üçgen}} boyasızdır)\" önermesi veriliyor. Önermenin doğru olması için en az kaç şeklin boyanma durumu değiştirilmelidir?",
          "For the squares, circles and triangles shown, consider \"(every {if:i==1|square|{if:i==2|triangle|circle}} is painted) ∧ (every {if:i==1|circle|{if:i==2|square|triangle}} is unpainted)\". What is the smallest number of shapes whose painting must be changed to make it true?",
          "Zu den abgebildeten Quadraten, Kreisen und Dreiecken wird folgende Aussage gemacht: \"(Jedes {if:i==1|Quadrat|{if:i==2|Dreieck|Kreisfeld}} ist bemalt) ∧ (Jedes {if:i==1|Kreisfeld|{if:i==2|Quadrat|Dreieck}} ist unbemalt)\". Bei wie vielen Figuren muss man mindestens die Bemalung ändern, damit sie wahr ist?"),
        S(["\"Ve\" önermesinin doğru olması için iki \"her\" önermesi de doğru olmalıdır.", "Birinci için boyasız kalan {y1} şekil boyanır; ikinci için boyalı olan {b2} şeklin boyası kaldırılır.", "En az {y1} + {b2} = {x} şekil."],
          ["For an \"and\" statement both \"every\" statements must be true.", "For the first, paint every unpainted shape of that kind ({y1}); for the second, unpaint every painted one ({b2}).", "At least {y1} + {b2} = {x} shapes."],
          ["Bei \"und\" müssen beide Allaussagen wahr sein.", "Für die erste alle unbemalten Figuren dieser Form bemalen ({y1}), für die zweite alle bemalten entfärben ({b2}).", "Mindestens {y1} + {b2} = {x} Figuren."])),
    ],
  });

  // ---------- 15) Algoritma: döngü ----------
  // robotun yatay (yon 0) ya da düşey (yon 1) yer değiştirmesi: en çok 9 hamle, her hamleden sonra sağa dönülür
  const yol = (dizi) => Array.from({ length: 9 }, (_, j) => `(${j} < 3 * n) * pick(${(j % 3) + 1}, a, b, c) * pick((d + ${j}) % 4 + 1, ${dizi})`).join(" + ");
  // n'nin adımları: m0 = N, sonra çift ise yarısı, tek ise bir fazlası (1'de durur)
  const ZINCIR = { m0: "N" };
  for (let j = 1; j <= 14; j++) ZINCIR["m" + j] = `if(m${j - 1} == 1, 1, if(m${j - 1} % 2 == 0, m${j - 1} / 2, m${j - 1} + 1))`;
  const ADIM = Array.from({ length: 14 }, (_, j) => `(m${j} != 1)`).join(" + ");
  const YARI = Array.from({ length: 14 }, (_, j) => `(m${j} != 1) * (m${j} % 2 == 0)`).join(" + ");
  // basamak döngüsü: tek ise ekle, çift ise iki katı
  const isle = (T, r) => `if((${r}) % 2 == 1, ${T} + ${r}, 2 * ${T})`;
  add({
    id: "mat-9-algoritma-dongu", topic: "mat-mantik",
    ...K({ a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, c: { min: 1, max: 4 }, n: { min: 2, max: 3 }, d: { min: 0, max: 3 }, dx: yol("0, 1, 0, -1"), dy: yol("1, 0, -1, 0"), x: "abs(dx) + abs(dy)", d1: "n * (a + b + c)", d2: "a + b + c", d3: "x + 2", d4: "x + 1" }, ["dx != 0", "dy != 0", "a != b"],
      T("Bir robot karelere bölünmüş zeminde yüzü {if:d==0|kuzeye|{if:d==1|doğuya|{if:d==2|güneye|batıya}}} dönük duruyor ve şekildeki komutları uyguluyor (\"ileri 2\" iki kare ilerler). Program bitince robot başlangıç karesine yalnız yatay ve düşey adımlarla en az kaç kare uzaklıktadır?",
        "A robot on a squared floor faces {if:d==0|north|{if:d==1|east|{if:d==2|south|west}}} and runs the commands in the figure (\"forward 2\" moves two squares). When it finishes, how many squares is it from its start, counting only horizontal and vertical steps?",
        "Ein Roboter auf einem Karoboden blickt nach {if:d==0|Norden|{if:d==1|Osten|{if:d==2|Süden|Westen}}} und führt die abgebildeten Befehle aus (\"vor 2\" heißt zwei Felder). Wie viele Felder ist er am Ende vom Start entfernt, wenn man nur waagerechte und senkrechte Schritte zählt?"),
      S(["Komutlar sırayla izlenir; her \"sağa dön\" yönü saat yönünde 90° çevirir.", "Döngü bitince net yer değiştirme yatayda {=abs(dx)}, düşeyde {=abs(dy)} kare olur.", "Uzaklık {=abs(dx)} + {=abs(dy)} = {x} kare."],
        ["Follow the commands; each \"turn right\" rotates the heading 90° clockwise.", "After the loop the net displacement in squares is {=abs(dx)} horizontally and {=abs(dy)} vertically.", "Distance {=abs(dx)} + {=abs(dy)} = {x} squares."],
        ["Die Befehle der Reihe nach ausführen; jedes \"rechts drehen\" dreht um 90° im Uhrzeigersinn.", "Am Ende beträgt die Verschiebung in Feldern waagerecht {=abs(dx)} und senkrecht {=abs(dy)}.", "Entfernung {=abs(dx)} + {=abs(dy)} = {x} Felder."])),
    // Kurgular: basamak döngüsü, kabarcık sıralaması, tek-çift adımları, sarmal çizen kaplumbağa
    scenarios: [
      {},
      K({ e1: { min: 1, max: 9 }, e2: { min: 1, max: 9 }, e3: { min: 1, max: 9 }, e4: { min: 1, max: 9 }, bas: { min: 1, max: 3 }, N: "1000 * e4 + 100 * e3 + 10 * e2 + e1", T1: isle("bas", "e1"), T2: isle("T1", "e2"), T3: isle("T2", "e3"), x: isle("T3", "e4"), U1: isle("bas", "e4"), U2: isle("U1", "e3"), U3: isle("U2", "e2"), d1: isle("U3", "e1"), d2: "bas + e1 + e2 + e3 + e4", d3: "T3", d4: "x + 2" }, ["x <= 80"],
        T("Şekildeki algoritma N = {N} ve T = {bas} değerleriyle çalıştırılıyor. Algoritma sonunda yazılan T sayısı kaçtır?",
          "The algorithm in the figure is run with N = {N} and T = {bas}. What value of T is printed at the end?",
          "Der abgebildete Algorithmus wird mit N = {N} und T = {bas} ausgeführt. Welcher Wert T wird am Ende ausgegeben?"),
        S(["Basamaklar sağdan sola işlenir: {e1}, {e2}, {e3}, {e4}.", "T sırayla {T1}, {T2}, {T3} değerlerini alır.", "Son adımda T = {x}."],
          ["The digits are processed from right to left: {e1}, {e2}, {e3}, {e4}.", "T becomes {T1}, {T2}, {T3} in turn.", "After the last step T = {x}."],
          ["Die Ziffern werden von rechts nach links bearbeitet: {e1}, {e2}, {e3}, {e4}.", "T wird nacheinander {T1}, {T2}, {T3}.", "Nach dem letzten Schritt ist T = {x}."])),
      K({ v1: { min: 11, max: 99 }, v2: { min: 11, max: 99 }, v3: { min: 11, max: 99 }, v4: { min: 11, max: 99 }, v5: { min: 11, max: 99 }, x: "(v1 > v2) + (v1 > v3) + (v1 > v4) + (v1 > v5) + (v2 > v3) + (v2 > v4) + (v2 > v5) + (v3 > v4) + (v3 > v5) + (v4 > v5)", M2: "max(v1, v2)", M3: "max(M2, v3)", M4: "max(M3, v4)", ilk: "(v2 < v1) + (v3 < M2) + (v4 < M3) + (v5 < M4)", d1: "ilk", d2: "x + 1", d3: "x - 1", d4: "10" }, ["v1 != v2", "v1 != v3", "v1 != v4", "v1 != v5", "v2 != v3", "v2 != v4", "v2 != v5", "v3 != v4", "v3 != v5", "v4 != v5", "x >= 4", "x <= 8", "ilk < x - 1"],
        T("Şekildeki sayı listesi kabarcık sıralamasıyla küçükten büyüğe sıralanıyor: soldan sağa yan yana iki sayı karşılaştırılıyor, soldaki büyükse yer değiştiriliyor ve liste sıralanana kadar baştan yineleniyor. Toplam kaç yer değiştirme yapılır?",
          "The list in the figure is put in increasing order by bubble sort: neighbouring numbers are compared from left to right and swapped if the left one is larger, repeating from the start until the list is sorted. How many swaps are made in total?",
          "Die abgebildete Liste wird mit Bubblesort aufsteigend sortiert: Benachbarte Zahlen werden von links nach rechts verglichen und getauscht, wenn die linke größer ist; das wird wiederholt, bis die Liste sortiert ist. Wie viele Vertauschungen sind es insgesamt?"),
        S(["Birinci geçişte {ilk} yer değiştirme yapılır; liste henüz sıralı değildir.", "Geçişler sıralanana dek sürer; her yer değiştirme yanlış sıradaki bir çifti düzeltir.", "Yanlış sıradaki çiftlerin, dolayısıyla yer değiştirmelerin sayısı {x}."],
          ["The first pass makes {ilk} swaps; the list is not yet sorted.", "Passes continue until sorted; each swap repairs one pair that is in the wrong order.", "Number of wrongly ordered pairs, hence of swaps: {x}."],
          ["Im ersten Durchgang gibt es {ilk} Vertauschungen; die Liste ist noch nicht sortiert.", "Es folgen Durchgänge bis zur Sortierung; jeder Tausch behebt ein falsch geordnetes Paar.", "Anzahl falsch geordneter Paare und damit der Vertauschungen: {x}."])),
      K({ N: { min: 19, max: 99 }, ...ZINCIR, x: ADIM, h: YARI, d1: "x - 1", d2: "x + 1", d3: "h", d4: "x - h" }, ["m14 == 1", "x >= 7", "x <= 12", "x - h >= 2"],
        T("Şekildeki algoritmaya n = {N} giriliyor. n sayısı 1 olana dek kaç adım yapılır?",
          "The number n = {N} is fed into the algorithm in the figure. How many steps are made until n equals 1?",
          "In den abgebildeten Algorithmus wird n = {N} eingegeben. Wie viele Schritte werden ausgeführt, bis n = 1 ist?"),
        S(["n her adımda çiftse yarıya iner, tekse 1 artar.", "Sıra: {m0}, {m1}, {m2}, {m3}, {m4}, {m5}, {m6}{if:x>6|, {m7}|}{if:x>7|, {m8}|}{if:x>8|, {m9}|}{if:x>9|, {m10}|}{if:x>10|, {m11}|}{if:x>11|, {m12}|}.", "1'e ulaşana dek {x} adım yapılır."],
          ["At each step n is halved if even and increased by 1 if odd.", "Sequence: {m0}, {m1}, {m2}, {m3}, {m4}, {m5}, {m6}{if:x>6|, {m7}|}{if:x>7|, {m8}|}{if:x>8|, {m9}|}{if:x>9|, {m10}|}{if:x>10|, {m11}|}{if:x>11|, {m12}|}.", "It takes {x} steps to reach 1."],
          ["In jedem Schritt wird n halbiert, wenn gerade, sonst um 1 erhöht.", "Folge: {m0}, {m1}, {m2}, {m3}, {m4}, {m5}, {m6}{if:x>6|, {m7}|}{if:x>7|, {m8}|}{if:x>8|, {m9}|}{if:x>9|, {m10}|}{if:x>10|, {m11}|}{if:x>11|, {m12}|}.", "Bis 1 sind es {x} Schritte."])),
      K({ a: { min: 2, max: 6 }, d: { min: 1, max: 4 }, M: { min: 12, max: 40 }, n: "floor((M - a) / d) + 1", son: "a + (n - 1) * d", x: "n * (a + son) / 2", d1: "x - son", d2: "x + son + d", d3: "son", d4: "n * M" }, ["n >= 5", "n <= 10", "2 * a >= d"],
        T("Bir çizim programında imleç şekildeki komutları uyguluyor; u ilerlenen uzunluktur (birim). Döngü bittiğinde çizilen yolun toplam uzunluğu kaç birim olur?",
          "A drawing program runs the commands in the figure; u is the length drawn (units). When the loop ends, what is the total length of the path?",
          "Ein Zeichenprogramm führt die abgebildeten Befehle aus; u ist die gezeichnete Länge (Einheiten). Wie lang ist der gesamte Weg, wenn die Schleife endet?"),
        S(["Uzunluklar {a}, {=a+d}, {=a+2*d}, … diye artar ve {M} değerini geçmez.", "Son uzunluk {son}; döngü {n} kez çalışır.", "Toplam = {n} · ({a} + {son}) ÷ 2 = {x} birim."],
          ["The lengths grow {a}, {=a+d}, {=a+2*d}, … and do not exceed {M}.", "The last length is {son}; the loop runs {n} times.", "Total = {n} · ({a} + {son}) ÷ 2 = {x} units."],
          ["Die Längen wachsen {a}, {=a+d}, {=a+2*d}, … und übersteigen {M} nicht.", "Die letzte Länge ist {son}; die Schleife läuft {n}-mal.", "Summe = {n} · ({a} + {son}) ÷ 2 = {x} Einheiten."])),
    ],
  });
})();
