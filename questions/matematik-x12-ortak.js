// MATEMATİK · 12. sınıf x12 dizisi (matematik-x12-*.js) için ortak kurucular ve şekil parçaları. Kalıp kaydetmez;
// yalnız QB.X12 tanımlar (siniflar.js'te "*": her zaman yüklenir, soru dosyalarından önce gelir).
(function () {
  "use strict";
  // ---------- metin ve kalıp kurucuları ----------
  // yazı: üç dilde ortak dize ya da [tr, en, de]
  const uc = (t) => (Array.isArray(t) ? { tr: t[0], en: t[1], de: t[2] } : { tr: t, en: t, de: t });
  const adim = (a) => { const b = a.map(uc); return { tr: b.map((s) => s.tr), en: b.map((s) => s.en), de: b.map((s) => s.de) }; };
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  // çeldirici cevaba %4'ten yakın olmaz (ekranda ayırt edilsin)
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  // e sayısının k ondalıktan fazlası yok
  const TAM = (e, k = 0) => `abs((${e}) * ${10 ** k} - round((${e}) * ${10 ** k})) < 0.000001`;
  // sayısal kurgu. ek: { unit, decimals, figure, kesir, eksi: true (negatif değer olabilir) }
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { eksi, unit, ...o } = ek;
    return { vars: y === "y" ? vars : { ...vars, y }, where: [...where, ...(eksi ? [] : ["y > 0", ...ds.map((d) => `(${d}) > 0`)]), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: unit === undefined ? "" : Array.isArray(unit) ? uc(unit) : unit, decimals: ek.kesir ? 6 : 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade: 12, level, ...kurgular[0], scenarios: kurgular });
  // I, II, III kurgusu: yargilar = [[tr, en, de, doğruluk], …]; s1, s2, s3 bayrakları kendiliğinden eklenir (1 → doğru sayı yazılır)
  const Y = (vars, where, text, yargilar, steps, ek = {}) => ({ vars: { ...vars, s1: v(0, 1), s2: v(0, 1), s3: v(0, 1) }, where, text: uc(text), statements: yargilar.map((g) => ({ text: uc(g), truth: g[3] })), steps: adim(steps), figure: undefined, ...ek });
  const kalipY = (id, topic, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade: 12, level, type: "statements", ...kurgular[0], scenarios: kurgular });
  // açık uçlu madde: sayı, seçme, açıklama
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit: Array.isArray(unit) ? uc(unit) : unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade: 12, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });

  // ---------- şekil: temel ----------
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  // yazı: dize, sayı (dile göre) ya da [tr, en, de]
  const yz = (f, t) => (Array.isArray(t) ? dil(f, ...t) : typeof t === "number" ? (t < 0 ? "−" + f.n(-t) : f.n(t)) : t);
  const gen = (s, z = 12) => String(s).replace(/<[^>]+>/g, "").length * z * 0.6;
  // tablo: satırlar hücre dizisi; sütun genişliği en uzun yazıya göre. o: { w (en çok), h, enaz }
  const tablo = (f, rows, o = {}) => {
    const R = rows.map((r) => r.map((c) => yz(f, c))), n = R[0].length;
    const W = [...Array(n).keys()].map((i) => Math.max(o.enaz || 30, ...R.map((r) => gen(r[i], 13) + 14))), h = o.h || 27, top = W.reduce((a, b) => a + b, 0);
    const s = f.svg(top + 10, R.length * h + 10);
    s.add(f.table(5, 5, W, h, R));
    return s;
  };
  // koordinat düzlemi. { x: [a, b], y: [c, d], w, h, ax, ay, sol } → { s, X, Y, … }; ızgara: izgara(dx, dy)
  const eksen = (f, { x: [a, b], y: [c, d], w = 300, h = 200, ax = "x", ay = "y", sol = 34, sade }) => {
    const u = yz(f, ax), alt = u.length > 2 && c >= 0 ? 42 : 26; // sözcüklü x ekseni adı sayıların altına yazılır
    const s = f.svg(w, h), X = (t) => sol + ((t - a) / (b - a)) * (w - sol - 34), Y = (t) => h - alt - ((t - c) / (d - c)) * (h - alt - 30);
    const y0 = Y(Math.max(c, 0)), x0 = X(Math.max(a, 0));
    const E = {
      s, X, Y, y0, x0,
      cerceve: () => { s.add(f.arrow(X(a), y0, X(b) + 14, y0, "thin", 7), f.arrow(x0, Y(c), x0, Y(d) - 14, "thin", 7)); s.add(u.length > 2 ? f.text(w - 6, c < 0 ? y0 - 12 : h - 10, u, { size: 12, cls: "mut", a: "end", halo: true }) : f.text(X(b) + 20, y0 - 10, u, { size: 12, cls: "mut" }), f.text(x0 + 8, Y(d) - 16, yz(f, ay), { size: 12, cls: "mut", a: "start" })); return E; },
      izgara: (dx, dy) => { for (let t = Math.ceil(a / dx) * dx; t <= b + 1e-9; t += dx) s.add(f.line(X(t), Y(c), X(t), Y(d), "grid")); for (let t = Math.ceil(c / dy) * dy; t <= d + 1e-9; t += dy) s.add(f.line(X(a), Y(t), X(b), Y(t), "grid")); return E; },
      fn: (g, p = a, q = b, cls = "plot", n = 110) => { let l = []; const bas = () => { if (l.length > 1) s.add(f.polyline(l, cls)); l = []; }; for (let i = 0; i <= n; i++) { const t = p + ((q - p) * i) / n, u = g(t); if (Number.isFinite(u) && u >= c - 1e-9 && u <= d + 1e-9) l.push([X(t), Y(u)]); else bas(); } bas(); return E; },
      kirik: (l, cls = "plot") => { s.add(f.polyline(l.map(([p, q]) => [X(p), Y(q)]), cls)); return E; },
      nk: (p, q, r = 3.4) => { s.add(f.dot(X(p), Y(q), r)); return E; },
      bos: (p, q) => { s.add(f.circle(X(p), Y(q), 3.8, "obj")); return E; },
      xt: (t, et, dy = 13, dx = 0) => { s.add(f.line(X(t), y0 - 3, X(t), y0 + 3, "thin"), f.text(X(t) + dx, y0 + dy, yz(f, et === undefined ? t : et), { size: 12, halo: true })); return E; },
      yt: (t, et, dx = -7, dy = 0) => { s.add(f.line(x0 - 3, Y(t), x0 + 3, Y(t), "thin"), f.text(x0 + dx, Y(t) + dy, yz(f, et === undefined ? t : et), { size: 12, halo: true, a: dx < 0 ? "end" : "start" })); return E; },
      iz: (p, q) => { s.add(f.line(X(p), Y(q), X(p), y0, "dash"), f.line(X(p), Y(q), x0, Y(q), "dash")); return E; },
      dus: (p) => { s.add(f.line(X(p), Y(c), X(p), Y(d), "dash")); return E; },
      yat: (q, p = a, r = b) => { s.add(f.line(X(p), Y(q), X(r), Y(q), "dash")); return E; },
      yaz: (p, q, et, dx = 0, dy = 0, o = {}) => { s.add(f.text(X(p) + dx, Y(q) + dy, yz(f, et), { size: 12, halo: true, ...o })); return E; },
    };
    return sade ? E : E.cerceve();
  };
  const adimSec = (n, kac = 6) => { for (const k of [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000]) if (n / k <= kac) return k; return n; };

  // ---------- şekil: veri ----------
  // sayı ekseni: x0..x1 pikselde a..b; adım yazıları
  const sayiEks = (f, s, x0, x1, y, a, b, ad, dk) => { const X = (t) => x0 + ((t - a) / (b - a)) * (x1 - x0), k = dk || adimSec(b - a, 7); s.add(f.line(x0 - 6, y, x1 + 6, y, "ln")); for (let t = Math.ceil(a / k) * k; t <= b + 1e-9; t += k) s.add(f.line(X(t), y - 3, X(t), y + 4, "thin"), f.text(X(t), y + 14, yz(f, Math.round(t * 100) / 100), { size: 11 })); if (ad) s.add(f.text((x0 + x1) / 2, y + 31, yz(f, ad), { size: 12, cls: "mut" })); return X; };
  // kutu grafiği: seri = [{ ad, b: [enk, Ç1, ortanca, Ç3, enb] }]
  const kutuG = (f, seri, a, b, ad, o = {}) => {
    const R = seri.map((q) => yz(f, q.ad || "")), sol = Math.max(16, ...R.map((q) => gen(q) + 14)), w = o.w || 330, h = 22 + seri.length * 42 + 42, s = f.svg(w, h);
    const X = sayiEks(f, s, sol, w - 18, h - 42, a, b, ad, o.dk);
    seri.forEach((q, i) => { const y = 32 + i * 42, [m, q1, q2, q3, n] = q.b.map(X); s.add(f.line(m, y, q1, y), f.line(q3, y, n, y), f.line(m, y - 7, m, y + 7), f.line(n, y - 7, n, y + 7), f.rect(q1, y - 11, q3 - q1, 22, "obj"), f.line(q2, y - 11, q2, y + 11, "ln thick")); if (R[i]) s.add(f.text(sol - 10, y, R[i], { size: 12, a: "end" })); });
    return s;
  };
  // nokta grafiği: { değer: adet }
  const noktaG = (f, say, a, b, ad, o = {}) => { const enb = Math.max(...Object.values(say)), w = o.w || 310, h = enb * 13 + 62, s = f.svg(w, h), X = sayiEks(f, s, 22, w - 22, h - 42, a, b, ad, o.dk || 1); for (const k in say) for (let i = 0; i < say[k]; i++) s.add(f.dot(X(+k), h - 51 - i * 13, 4.6)); return s; };
  // histogram: eşit genişlikte gruplar, başlangıç a, genişlik g; o.yaz: sütun üstünde sıklık
  const histo = (f, a, g, say, ad, o = {}) => { const enb = Math.max(...say), w = o.w || 310, H = 118, h = H + 70, s = f.svg(w, h), x0 = 36, gen1 = (w - x0 - 22) / say.length, yb = h - 42; const k = adimSec(enb, 5); for (let t = 0; t <= enb; t += k) s.add(f.line(x0, yb - (t / enb) * H, w - 20, yb - (t / enb) * H, "grid"), f.text(x0 - 6, yb - (t / enb) * H, String(t), { size: 11, a: "end" })); say.forEach((n, i) => { if (n) s.add(f.rect(x0 + i * gen1, yb - (n / enb) * H, gen1, (n / enb) * H, "obj")); }); for (let i = 0; i <= say.length; i++) s.add(f.text(x0 + i * gen1, yb + 13, yz(f, a + i * g), { size: 11 })); s.add(f.line(x0, yb, w - 18, yb), f.text(w / 2, yb + 31, yz(f, ad), { size: 12, cls: "mut" }), f.text(x0 - 4, 14, yz(f, o.ay || ["sıklık", "frequency", "Häufigkeit"]), { size: 12, cls: "mut", a: "start" })); return s; };
  // serpme: noktalar [[x, y]]; o.dogru: [eğim, sabit]
  const serpme = (f, nk, x, y, ax, ay, o = {}) => { const E = eksen(f, { x, y, w: 310, h: 220, sol: 44, ax, ay }); const dx = adimSec(x[1] - x[0], 6), dy = adimSec(y[1] - y[0], 5); E.izgara(dx, dy); for (let t = Math.ceil((x[0] + 0.01) / dx) * dx; t <= x[1]; t += dx) E.xt(t, undefined, 12); for (let t = Math.ceil((y[0] + 0.01) / dy) * dy; t <= y[1]; t += dy) E.yt(t); if (o.dogru) E.fn((t) => o.dogru[0] * t + o.dogru[1], o.p || x[0], o.q || x[1]); nk.forEach(([p, q]) => E.nk(p, q, 4)); return E; };

  // ---------- şekil: çember ----------
  // çember(f, { w, h, cx, cy, R }) → { s, P(derece, uzaklık = R), nk(ad, derece), kiris(a, b), yari(a), teget(a, u1, u2), aci(…), yaz(…) }
  const cember = (f, { w = 260, h = 230, cx = w / 2, cy = h / 2, R = 80, cls = "obj", merkez = "O" } = {}) => {
    const s = f.svg(w, h), P = (a, r = R) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
    const C = {
      s, P, cx, cy, R,
      ln: (p, q, c = "ln") => { s.add(f.line(p[0], p[1], q[0], q[1], c)); return C; },
      kiris: (a, b, c = "ln") => C.ln(P(a), P(b), c),
      yari: (a, c = "ln") => C.ln([cx, cy], P(a), c),
      teget: (a, u1, u2, c = "ln") => { const t = ((a + 90) * Math.PI) / 180, [x, y] = P(a); return C.ln([x - u1 * Math.cos(t), y + u1 * Math.sin(t)], [x + u2 * Math.cos(t), y - u2 * Math.sin(t)], c); },
      nk: (ad, a, r = R, d = 13) => { const p = P(a, r), q = P(a, r + d); s.add(f.dot(p[0], p[1], 2.8)); if (ad) s.add(f.text(q[0], q[1], ad, { size: 13, cls: "b", halo: true })); return C; },
      nokta: (ad, p, dx = 0, dy = -12) => { s.add(f.dot(p[0], p[1], 2.8)); if (ad) s.add(f.text(p[0] + dx, p[1] + dy, ad, { size: 13, cls: "b", halo: true })); return C; },
      // V köşesinde p ve q yönleri arasındaki açı yayı ve yazısı
      aci: (V, p, q, et, r = 18, o = {}) => { const g = (z) => Math.atan2(V[1] - z[1], z[0] - V[0]); let a = g(p), b = g(q); if (b < a) [a, b] = [b, a]; if (b - a > Math.PI) [a, b] = [b, a + 2 * Math.PI]; const l = []; for (let i = 0; i <= 14; i++) { const t = a + ((b - a) * i) / 14; l.push([V[0] + r * Math.cos(t), V[1] - r * Math.sin(t)]); } s.add(f.polyline(l, "thin")); const m = (a + b) / 2, u = r + (o.d || 13); if (et) s.add(f.text(V[0] + u * Math.cos(m), V[1] - u * Math.sin(m), yz(f, et), { size: 12, halo: true })); return C; },
      dik: (V, p, q, k = 8) => { const u = (z) => { const n = Math.hypot(z[0] - V[0], z[1] - V[1]); return [(k * (z[0] - V[0])) / n, (k * (z[1] - V[1])) / n]; }, a = u(p), b = u(q); s.add(f.polyline([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], "thin")); return C; },
      yaz: (p, et, dx = 0, dy = 0, o = {}) => { s.add(f.text(p[0] + dx, p[1] + dy, yz(f, et), { size: 12, halo: true, ...o })); return C; },
      // iki nokta ortasına, dışa doğru kaydırılmış uzunluk yazısı
      uz: (p, q, et, d = 11, o = {}) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], n = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return C.yaz([m[0] - (d * (q[1] - p[1])) / n, m[1] + (d * (q[0] - p[0])) / n], et, 0, 0, o); },
      yay: (a, b, c = "plot", r = R) => { const l = []; for (let i = 0; i <= 40; i++) l.push(P(a + ((b - a) * i) / 40, r)); s.add(f.polyline(l, c)); return C; },
      dilim: (a, b, c = "liq", r = R) => { const l = [[cx, cy]]; for (let i = 0; i <= 40; i++) l.push(P(a + ((b - a) * i) / 40, r)); s.add(f.poly(l, c)); return C; },
    };
    if (cls) s.add(f.circle(cx, cy, R, cls));
    if (merkez) C.merkez = (dx = -9, dy = 9) => C.nokta(merkez, [cx, cy], dx, dy);
    return C;
  };

  // ---------- şekil: cisimler (cx taban ortası, yb taban düzeyi, piksel) ----------
  const EL = 0.26;
  const yarim = (f, cx, cy, R, ust, cls) => f.path(`M${cx - R},${cy} A${R},${R * EL} 0 0 ${ust ? 1 : 0} ${cx + R},${cy}`, cls);
  const silindir = (f, s, cx, yb, R, h, cls = "obj", kapak = true) => { s.add(f.path(`M${cx - R},${yb - h} L${cx - R},${yb} A${R},${R * EL} 0 0 0 ${cx + R},${yb} L${cx + R},${yb - h} A${R},${R * EL} 0 0 0 ${cx - R},${yb - h} Z`, cls), yarim(f, cx, yb, R, true, "dash"), yarim(f, cx, yb - h, R, false, "ln")); if (kapak) s.add(yarim(f, cx, yb - h, R, true, "ln")); };
  const koni = (f, s, cx, yb, R, h, cls = "obj") => s.add(f.path(`M${cx - R},${yb} L${cx},${yb - h} L${cx + R},${yb} A${R},${R * EL} 0 0 1 ${cx - R},${yb} Z`, cls), yarim(f, cx, yb, R, true, "dash"));
  const kure = (f, s, cx, cy, R, cls = "obj") => s.add(f.circle(cx, cy, R, cls), yarim(f, cx, cy, R, true, "dash"), yarim(f, cx, cy, R, false, "thin"));
  const yariKure = (f, s, cx, y, R, ust, cls = "obj") => s.add(f.path(`M${cx - R},${y} A${R},${R} 0 0 ${ust ? 1 : 0} ${cx + R},${y} A${R},${R * EL} 0 0 ${ust ? 1 : 0} ${cx - R},${y} Z`, cls), yarim(f, cx, y, R, true, ust ? "dash" : "thin"));
  // dikdörtgenler prizması: sol alt ön köşe (x, yb), genişlik a, derinlik b, yükseklik c; et: { a, b, c }
  const kutu = (f, s, x, yb, a, b, c, et = {}) => { const dx = b * 0.6, dy = b * 0.36; s.add(f.poly([[x, yb], [x + a, yb], [x + a, yb - c], [x, yb - c]], "obj"), f.poly([[x + a, yb], [x + a + dx, yb - dy], [x + a + dx, yb - c - dy], [x + a, yb - c]], "obj"), f.poly([[x, yb - c], [x + a, yb - c], [x + a + dx, yb - c - dy], [x + dx, yb - c - dy]], "obj")); if (et.a) s.add(f.text(x + a / 2, yb + 13, et.a, { size: 12 })); if (et.b) s.add(f.text(x + a + dx / 2 + 8, yb - dy / 2 + 9, et.b, { size: 12, a: "start" })); if (et.c) s.add(f.text(x - 7, yb - c / 2, et.c, { size: 12, a: "end" })); return { on: [[x, yb], [x + a, yb], [x + a, yb - c], [x, yb - c]], ar: [[x + dx, yb - dy], [x + a + dx, yb - dy], [x + a + dx, yb - c - dy], [x + dx, yb - c - dy]] }; };
  // kare dik piramit: taban ön kenarı a, yükseklik h; döner: tepe, taban köşeleri, taban merkezi, ön kenar ortası
  const piramit = (f, s, x, yb, a, h, cls = "obj") => { const dx = a * 0.42, dy = a * 0.26, A = [x, yb], B = [x + a, yb], C = [x + a + dx, yb - dy], D = [x + dx, yb - dy], O = [x + (a + dx) / 2, yb - dy / 2], T = [O[0], O[1] - h]; s.add(f.poly([A, B, T], cls), f.poly([B, C, T], cls), f.line(...A, ...D, "dash"), f.line(...D, ...C, "dash"), f.line(...D, ...T, "dash")); return { T, A, B, C, D, O, N: [x + a / 2, yb] }; };
  const olcuV = (f, s, x, y1, y2, et, sol) => s.add(f.line(x, y1, x, y2, "thin"), f.line(x - 4, y1, x + 4, y1, "thin"), f.line(x - 4, y2, x + 4, y2, "thin"), f.text(x + (sol ? -7 : 7), (y1 + y2) / 2, et, { size: 12, a: sol ? "end" : "start" }));
  const olcuH = (f, s, x1, x2, y, et, alt = true) => s.add(f.line(x1, y, x2, y, "thin"), f.line(x1, y - 4, x1, y + 4, "thin"), f.line(x2, y - 4, x2, y + 4, "thin"), f.text((x1 + x2) / 2, y + (alt ? 12 : -10), et, { size: 12 }));

  QB.X12 = { uc, adim, v, ar, TAM, K, kalip, Y, kalipY, M, yazili, dil, yz, gen, tablo, eksen, adimSec, sayiEks, kutuG, noktaG, histo, serpme, cember, silindir, koni, kure, yariKure, kutu, piramit, olcuV, olcuH };
})();
