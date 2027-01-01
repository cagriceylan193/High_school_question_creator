// MATEMATİK · 10. sınıf (Maarif Geometrik Şekiller: dik üçgende trigonometrik oranlar, sinüs ve kosinüs teoremi,
// sinüslü alan bağıntısı): kolay ve zor test kalıpları (#306, 9-10 test payı). Her kalıpta 5 kurgu, her kurgunun
// kendi ölçekli şekli vardır. Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-10-trig-zor.js koordinatla ve sayısal taramayla bağımsız bulur.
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
  const tuval = (f, W = 300, H = 220) => {
    const s = f.svg(W, H), T = {
      s,
      nk: (c, r, a) => [c[0] + r * Math.cos((a * Math.PI) / 180), c[1] - r * Math.sin((a * Math.PI) / 180)],
      cem: (c, r, cls = "ln") => { s.add(f.circle(c[0], c[1], r, cls)); return T; },
      dol: (c, r, cls = "liq") => { s.add(f.circle(c[0], c[1], r, cls)); return T; },
      cz: (p, q, cls = "ln") => { s.add(f.line(p[0], p[1], q[0], q[1], cls)); return T; },
      nok: (p, ad, dx = 0, dy = -8, o = {}) => { s.add(f.dot(p[0], p[1], 2.8)); if (ad) s.add(et(f, p[0] + dx, p[1] + dy, ad, { size: 12, cls: "b", ...o })); return T; },
      yaz: (p, t, o = {}) => { s.add(et(f, p[0], p[1], t, { size: 12, halo: true, ...o })); return T; },
      orta: (p, q, t, u = 10, o = {}) => { const n = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / n, ny = (q[0] - p[0]) / n; s.add(et(f, (p[0] + q[0]) / 2 + nx * u, (p[1] + q[1]) / 2 + ny * u + 4, t, { size: 12, cls: "b", halo: true, ...o })); return T; },
      dilim: (c, r, a1, a2, cls = "liq") => { const p = T.nk(c, r, a1), q = T.nk(c, r, a2), d = (((a2 - a1) % 360) + 360) % 360; s.add(f.path(`M${c[0]},${c[1]} L${p[0]},${p[1]} A${r},${r} 0 ${d > 180 ? 1 : 0} 0 ${q[0]},${q[1]} Z`, cls)); return T; },
      yay: (c, r, a1, a2, cls = "plot") => { const p = T.nk(c, r, a1), q = T.nk(c, r, a2), d = (((a2 - a1) % 360) + 360) % 360; s.add(f.path(`M${p[0]},${p[1]} A${r},${r} 0 ${d > 180 ? 1 : 0} 0 ${q[0]},${q[1]}`, cls)); return T; },
      dik: (V, A, B, k = 8) => { const u = (P) => { const n = Math.hypot(P[0] - V[0], P[1] - V[1]); return [((P[0] - V[0]) / n) * k, ((P[1] - V[1]) / n) * k]; }, a = u(A), b = u(B); s.add(f.polyline([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], "thin")); return T; },
    };
    return T;
  };

  // ---------- üçgen şekilleri ----------
  const od = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const ayak = (P, A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy); return [A[0] + t * dx, A[1] + t * dy]; };
  const ic = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  // ucgen: dolgulu üçgen, köşe adları ağırlık merkezinden dışarı doğru yazılır
  const ucgen = (f, A, B, C, { ad = ["A", "B", "C"], W = 300, H = 220, cls = "liq" } = {}) => {
    const T = tuval(f, W, H), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    if (cls) T.s.add(f.poly([A, B, C], cls));
    T.cz(A, B).cz(B, C).cz(C, A);
    [A, B, C].forEach((P, i) => { if (!ad[i]) return; const dx = P[0] - G[0], dy = P[1] - G[1], n = Math.hypot(dx, dy); T.nok(P, ad[i], (dx / n) * 13, (dy / n) * 13 + 4); });
    return T;
  };
  // tik: [PQ] parçasının ortasına eşlik çentiği
  const tik = (T, f, P, Q, n = 1) => { const M = od(P, Q), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / L, uy = (Q[1] - P[1]) / L; for (let i = 0; i < n; i++) { const c = [M[0] + ux * (i - (n - 1) / 2) * 4, M[1] + uy * (i - (n - 1) / 2) * 4]; T.s.add(f.line(c[0] - uy * 5, c[1] + ux * 5, c[0] + uy * 5, c[1] - ux * 5, "ln")); } return T; };
  const cm = (x) => x + " cm";

  // aci: V köşesinde VP ile VQ arasındaki açının yayı ve adı
  const aci = (T, V, P, Q, r, ad) => { const g = (X) => (Math.atan2(V[1] - X[1], X[0] - V[0]) * 180) / Math.PI; let a1 = g(P), a2 = g(Q), d = (((a2 - a1) % 360) + 360) % 360; if (d > 180) { [a1, a2] = [a2, a1]; d = 360 - d; } T.yay(V, r, a1, a2, "ln"); if (ad) T.yaz(T.nk(V, r + 14, a1 + d / 2), ad, { size: 11, a: "middle" }); return T; };
  // dikU: C dik açı (sol alt), A sağ alt, B sol üst; a = |BC| (dikey), b = |AC| (yatay)
  const dikU = (f, a, b, { karsi, komsu, hip, ad = ["A", "B", "C"], aciAd, not } = {}) => {
    const k = Math.min(190 / b, 140 / a), C = [70, 180], A = [70 + b * k, 180], B = [70, 180 - a * k], T = ucgen(f, A, B, C, { ad });
    T.dik(C, A, B, 10);
    if (karsi) T.orta(B, C, karsi, 14);
    if (komsu) T.orta(C, A, komsu, 12);
    if (hip) T.orta(A, B, hip, 20);
    if (aciAd) aci(T, A, B, C, 26, aciAd);
    if (not) T.yaz([150, 212], not, { size: 11, cls: "mut", a: "middle" });
    return T.s;
  };
  // ucAci: A solda, |AB| = c taban, A açısı aA (derece), |AC| = b; ölçekli
  const ucAci = (f, c, b, aA, { adAB, adAC, adBC, aciA, aciB, aciC } = {}) => {
    const r = (aA * Math.PI) / 180, P = [[0, 0], [c, 0], [b * Math.cos(r), b * Math.sin(r)]], xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y1 = Math.max(...ys), k = Math.min(220 / (x1 - x0), 140 / y1), M = (p) => [40 + (p[0] - x0) * k, 185 - p[1] * k];
    const [A, B, C] = P.map(M), T = ucgen(f, A, B, C);
    if (adAB) T.orta(A, B, adAB, 14);
    if (adAC) T.orta(C, A, adAC, 14);
    if (adBC) T.orta(B, C, adBC, 14);
    if (aciA) aci(T, A, B, C, 24, aciA);
    if (aciB) aci(T, B, C, A, 24, aciB);
    if (aciC) aci(T, C, A, B, 22, aciC);
    return T.s;
  };
  const ucu = (x, y, z) => { const a = Math.acos((x * x + y * y - z * z) / (2 * x * y)) * 180 / Math.PI; return a; };

  kalip("mat-10-trig-kenar-kolay", "mat-trigonometri", 10, 1, [
    // 1: sinüsle karşı kenar
    K({ i: ar(1, 4), k: ar(1, 3) }, "k * pick(i, 3, 5, 8, 7)", ["k * pick(i, 4, 12, 15, 24)", "k * pick(i, 5, 13, 17, 25)", "k * pick(i, 3, 5, 8, 7) + k", "k * pick(i, 3, 5, 8, 7) + 2 * k"], [],
      ["C açısı dik olan ABC üçgeninde sin A = {=pick(i,3,5,8,7)}/{=pick(i,5,13,17,25)} ve |AB| = {=k*pick(i,5,13,17,25)} cm dir (şekil). |BC| kaç cm dir?", "In triangle ABC with a right angle at C, sin A = {=pick(i,3,5,8,7)}/{=pick(i,5,13,17,25)} and |AB| = {=k*pick(i,5,13,17,25)} cm (figure). How long is |BC|, in cm?", "Im Dreieck ABC mit rechtem Winkel bei C ist sin A = {=pick(i,3,5,8,7)}/{=pick(i,5,13,17,25)} und |AB| = {=k*pick(i,5,13,17,25)} cm (Abbildung). Wie lang ist |BC|, in cm?"],
      [["sin A = karşı dik kenar / hipotenüs = |BC| / |AB|", "sin A = opposite leg / hypotenuse = |BC| / |AB|", "sin A = Gegenkathete / Hypotenuse = |BC| / |AB|"], ["|BC| = {=k*pick(i,5,13,17,25)} · {=pick(i,3,5,8,7)}/{=pick(i,5,13,17,25)} = {y}", "|BC| = {=k*pick(i,5,13,17,25)} · {=pick(i,3,5,8,7)}/{=pick(i,5,13,17,25)} = {y}", "|BC| = {=k*pick(i,5,13,17,25)} · {=pick(i,3,5,8,7)}/{=pick(i,5,13,17,25)} = {y}"]],
      { figure: (u, f) => dikU(f, [3, 5, 8, 7][u.i - 1], [4, 12, 15, 24][u.i - 1], { karsi: "?", hip: cm(u.k * [5, 13, 17, 25][u.i - 1]), aciAd: "A", not: dil(f, "sin A = karşı / hipotenüs", "sin A = opposite / hypotenuse", "sin A = Gegenkathete / Hypotenuse") }) }),
    // 2: cos 60° ile merdiven
    K({ L: ar(4, 20, 4) }, "L / 2", ["L", "L / 4", "3 * L / 4", "L / 2 + 1"], [],
      ["{L} m uzunluğundaki bir merdiven dik bir duvara dayanmıştır ve yerle 60° lik açı yapar (şekil). Merdivenin alt ucu duvardan kaç m uzaktadır? (cos 60° = 1/2)", "A {L} m ladder leans against a vertical wall and makes a 60° angle with the ground (figure). How far is its foot from the wall, in m? (cos 60° = 1/2)", "Eine {L} m lange Leiter lehnt an einer senkrechten Wand und bildet mit dem Boden einen Winkel von 60° (Abbildung). Wie weit ist ihr Fuß von der Wand entfernt, in m? (cos 60° = 1/2)"],
      [["cos 60° = duvara uzaklık / merdiven boyu", "cos 60° = distance from the wall / ladder length", "cos 60° = Abstand zur Wand / Leiterlänge"], ["Uzaklık = {L} · 1/2 = {y}", "Distance = {L} · 1/2 = {y}", "Abstand = {L} · 1/2 = {y}"]],
      { figure: (u, f) => dikU(f, Math.sqrt(3), 1, { hip: u.L + " m", komsu: "?", aciAd: "60°", ad: ["", "", ""] }) }),
    // 3: tanjantla karşı kenar
    K({ i: ar(1, 4), k: ar(1, 3) }, "k * pick(i, 3, 5, 8, 7)", ["k * pick(i, 5, 13, 17, 25)", "k * pick(i, 4, 12, 15, 24)", "k * pick(i, 3, 5, 8, 7) + k", "k * pick(i, 3, 5, 8, 7) + 1"], ["k * pick(i, 3, 5, 8, 7) + 1 != k * pick(i, 4, 12, 15, 24)"],
      ["C açısı dik olan ABC üçgeninde tan A = {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)} ve |AC| = {=k*pick(i,4,12,15,24)} cm dir (şekil). |BC| kaç cm dir?", "In triangle ABC with a right angle at C, tan A = {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)} and |AC| = {=k*pick(i,4,12,15,24)} cm (figure). How long is |BC|, in cm?", "Im Dreieck ABC mit rechtem Winkel bei C ist tan A = {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)} und |AC| = {=k*pick(i,4,12,15,24)} cm (Abbildung). Wie lang ist |BC|, in cm?"],
      [["tan A = karşı dik kenar / komşu dik kenar = |BC| / |AC|", "tan A = opposite leg / adjacent leg = |BC| / |AC|", "tan A = Gegenkathete / Ankathete = |BC| / |AC|"], ["|BC| = {=k*pick(i,4,12,15,24)} · {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)} = {y}", "|BC| = {=k*pick(i,4,12,15,24)} · {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)} = {y}", "|BC| = {=k*pick(i,4,12,15,24)} · {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)} = {y}"]],
      { figure: (u, f) => dikU(f, [3, 5, 8, 7][u.i - 1], [4, 12, 15, 24][u.i - 1], { karsi: "?", komsu: cm(u.k * [4, 12, 15, 24][u.i - 1]), aciAd: "A", not: dil(f, "tan A = karşı / komşu", "tan A = opposite / adjacent", "tan A = Gegenkathete / Ankathete") }) }),
    // 4: 30° lik açıyla alan
    K({ a: ar(2, 12), b: ar(2, 12) }, "a * b / 4", ["a * b / 2", "a * b", "a + b", "a * b / 4 + a"], ["(a * b) % 4 == 0", "a != b"],
      ["ABC üçgeninde |AB| = {a} cm, |AC| = {b} cm ve A açısı 30° dir (şekil). Üçgenin alanı kaç cm² dir? (sin 30° = 1/2)", "In triangle ABC, |AB| = {a} cm, |AC| = {b} cm and angle A is 30° (figure). What is the area in cm²? (sin 30° = 1/2)", "Im Dreieck ABC ist |AB| = {a} cm, |AC| = {b} cm und der Winkel A beträgt 30° (Abbildung). Wie groß ist die Fläche in cm²? (sin 30° = 1/2)"],
      [["Alan = (1/2) · |AB| · |AC| · sin A", "Area = (1/2) · |AB| · |AC| · sin A", "Fläche = (1/2) · |AB| · |AC| · sin A"], ["(1/2) · {a} · {b} · (1/2) = {y}", "(1/2) · {a} · {b} · (1/2) = {y}", "(1/2) · {a} · {b} · (1/2) = {y}"]],
      { figure: (u, f) => ucAci(f, u.a, u.b, 30, { adAB: cm(u.a), adAC: cm(u.b), aciA: "30°" }) }),
    // 5: kosinüs teoremi, 60° lik açı
    K({ i: ar(1, 6) }, "pick(i, 7, 7, 13, 13, 19, 19)", ["pick(i, 8, 8, 15, 15, 21, 21)", "pick(i, 7, 7, 13, 13, 19, 19) + 1", "pick(i, 7, 7, 13, 13, 19, 19) - 1", "pick(i, 10, 12, 21, 22, 25, 36)"], [],
      ["ABC üçgeninde |AB| = {=pick(i,3,5,7,8,5,16)} cm, |AC| = {=pick(i,8,8,15,15,21,21)} cm ve A açısı 60° dir (şekil). |BC| kaç cm dir? (cos 60° = 1/2)", "In triangle ABC, |AB| = {=pick(i,3,5,7,8,5,16)} cm, |AC| = {=pick(i,8,8,15,15,21,21)} cm and angle A is 60° (figure). How long is |BC|, in cm? (cos 60° = 1/2)", "Im Dreieck ABC ist |AB| = {=pick(i,3,5,7,8,5,16)} cm, |AC| = {=pick(i,8,8,15,15,21,21)} cm und der Winkel A beträgt 60° (Abbildung). Wie lang ist |BC|, in cm? (cos 60° = 1/2)"],
      [["Kosinüs teoremi: |BC|² = |AB|² + |AC|² − 2 · |AB| · |AC| · cos A", "Law of cosines: |BC|² = |AB|² + |AC|² − 2 · |AB| · |AC| · cos A", "Kosinussatz: |BC|² = |AB|² + |AC|² − 2 · |AB| · |AC| · cos A"], ["{=pick(i,3,5,7,8,5,16)}² + {=pick(i,8,8,15,15,21,21)}² − {=pick(i,3,5,7,8,5,16)*pick(i,8,8,15,15,21,21)} = {=pick(i,49,49,169,169,361,361)} ⇒ |BC| = {y}", "{=pick(i,3,5,7,8,5,16)}² + {=pick(i,8,8,15,15,21,21)}² − {=pick(i,3,5,7,8,5,16)*pick(i,8,8,15,15,21,21)} = {=pick(i,49,49,169,169,361,361)} ⇒ |BC| = {y}", "{=pick(i,3,5,7,8,5,16)}² + {=pick(i,8,8,15,15,21,21)}² − {=pick(i,3,5,7,8,5,16)*pick(i,8,8,15,15,21,21)} = {=pick(i,49,49,169,169,361,361)} ⇒ |BC| = {y}"]],
      { figure: (u, f) => ucAci(f, [3, 5, 7, 8, 5, 16][u.i - 1], [8, 8, 15, 15, 21, 21][u.i - 1], 60, { adAB: cm([3, 5, 7, 8, 5, 16][u.i - 1]), adAC: cm([8, 8, 15, 15, 21, 21][u.i - 1]), adBC: "?", aciA: "60°" }) }),
  ]);

  kalip("mat-10-trig-karma-zor", "mat-trigonometri", 10, 3, [
    // 1: ortak dik kenarlı iki dik üçgen
    K({ p: v(2, 3, 5), q: ar(2, 6), r: ar(3, 12), k: ar(2, 5) }, "k * p", ["k * q", "k * r", "k * (r - q)", "k * p + k"], ["r > q", "p == 1 || q % p != 0", "p == 1 || r % p != 0", "4 * p >= r"],
      ["Şekilde [AB] ⟂ [BC] ve D noktası [BC] üzerindedir. tan(ADB) = {p}/{q}, tan(ACB) = {p}/{r} ve |DC| = {=k*(r-q)} cm dir. |AB| kaç cm dir?", "In the figure [AB] ⟂ [BC] and D lies on [BC]. tan(ADB) = {p}/{q}, tan(ACB) = {p}/{r} and |DC| = {=k*(r-q)} cm. How long is |AB|, in cm?", "In der Abbildung ist [AB] ⟂ [BC] und D liegt auf [BC]. tan(ADB) = {p}/{q}, tan(ACB) = {p}/{r} und |DC| = {=k*(r-q)} cm. Wie lang ist |AB|, in cm?"],
      [["|AB| = h olsun: |BD| = h · {q}/{p}, |BC| = h · {r}/{p}", "Let |AB| = h: |BD| = h · {q}/{p}, |BC| = h · {r}/{p}", "Sei |AB| = h: |BD| = h · {q}/{p}, |BC| = h · {r}/{p}"], ["|DC| = h · {=r-q}/{p} = {=k*(r-q)} ⇒ h = {y}", "|DC| = h · {=r-q}/{p} = {=k*(r-q)} ⇒ h = {y}", "|DC| = h · {=r-q}/{p} = {=k*(r-q)} ⇒ h = {y}"]],
      { figure: (u, f) => { const h = u.k * u.p, d = u.k * u.q, c = u.k * u.r, s = Math.min(220 / c, 150 / h), B = [50, 190], A = [50, 190 - h * s], D = [50 + d * s, 190], C = [50 + c * s, 190], T = tuval(f, 300, 220); T.s.add(f.poly([A, B, C], "liq")); T.cz(A, B).cz(B, C).cz(C, A).cz(A, D).dik(B, C, A, 9).nok(A, "A", -12, 4).nok(B, "B", -12, 8).nok(D, "D", 0, 16).nok(C, "C", 8, 14); T.orta(D, C, cm(u.k * (u.r - u.q)), 12); return T.s; } }),
    // 2: sinüs teoremiyle kenar oranı
    K({ i: ar(1, 5), t: ar(1, 4) }, "t * pick(i, 3, 5, 8, 5, 20)", ["t * pick(i, 4, 6, 5, 12, 13)", "t * pick(i, 3, 5, 8, 5, 20) + t", "2 * t * pick(i, 3, 5, 8, 5, 20)", "t * (pick(i, 3, 5, 8, 5, 20) + pick(i, 4, 6, 5, 12, 13))"], [],
      ["ABC üçgeninde sin A = {=pick(i,3,1,4,5,12)}/{=pick(i,5,2,5,13,13)}, sin B = {=pick(i,4,3,1,12,3)}/{=pick(i,5,5,2,13,5)} ve |AC| = {=t*pick(i,4,6,5,12,13)} cm dir (şekil). |BC| kaç cm dir?", "In triangle ABC, sin A = {=pick(i,3,1,4,5,12)}/{=pick(i,5,2,5,13,13)}, sin B = {=pick(i,4,3,1,12,3)}/{=pick(i,5,5,2,13,5)} and |AC| = {=t*pick(i,4,6,5,12,13)} cm (figure). How long is |BC|, in cm?", "Im Dreieck ABC ist sin A = {=pick(i,3,1,4,5,12)}/{=pick(i,5,2,5,13,13)}, sin B = {=pick(i,4,3,1,12,3)}/{=pick(i,5,5,2,13,5)} und |AC| = {=t*pick(i,4,6,5,12,13)} cm (Abbildung). Wie lang ist |BC|, in cm?"],
      [["Sinüs teoremi: |BC| / sin A = |AC| / sin B", "Law of sines: |BC| / sin A = |AC| / sin B", "Sinussatz: |BC| / sin A = |AC| / sin B"], ["|BC| = {=t*pick(i,4,6,5,12,13)} · ({=pick(i,3,1,4,5,12)}/{=pick(i,5,2,5,13,13)}) / ({=pick(i,4,3,1,12,3)}/{=pick(i,5,5,2,13,5)}) = {y}", "|BC| = {=t*pick(i,4,6,5,12,13)} · ({=pick(i,3,1,4,5,12)}/{=pick(i,5,2,5,13,13)}) / ({=pick(i,4,3,1,12,3)}/{=pick(i,5,5,2,13,5)}) = {y}", "|BC| = {=t*pick(i,4,6,5,12,13)} · ({=pick(i,3,1,4,5,12)}/{=pick(i,5,2,5,13,13)}) / ({=pick(i,4,3,1,12,3)}/{=pick(i,5,5,2,13,5)}) = {y}"]],
      { figure: (u, f) => { const sA = [3 / 5, 1 / 2, 4 / 5, 5 / 13, 12 / 13][u.i - 1], sB = [4 / 5, 3 / 5, 1 / 2, 12 / 13, 3 / 5][u.i - 1], A = (Math.asin(sA) * 180) / Math.PI, B = (Math.asin(sB) * 180) / Math.PI, b = u.t * [4, 6, 5, 12, 13][u.i - 1], c = (b * Math.sin(((A + B) * Math.PI) / 180)) / sB; return ucAci(f, c, b, A, { adAC: cm(b), adBC: "?", aciA: "A", aciB: "B" }); } }),
    // 3: üç kenardan açı
    K({ i: ar(1, 6), k: ar(1, 3) }, "pick(i, 60, 60, 60, 120, 120, 120)", ["pick(i, 30, 30, 30, 150, 150, 150)", "45", "90", "180 - pick(i, 60, 60, 60, 120, 120, 120)"], [],
      ["Kenar uzunlukları {=k*pick(i,5,3,7,3,7,5)} cm, {=k*pick(i,8,8,15,5,8,16)} cm ve {=k*pick(i,7,7,13,7,13,19)} cm olan bir üçgende {=k*pick(i,7,7,13,7,13,19)} cm lik kenarın karşısındaki açı kaç derecedir (şekil)?", "A triangle has sides {=k*pick(i,5,3,7,3,7,5)} cm, {=k*pick(i,8,8,15,5,8,16)} cm and {=k*pick(i,7,7,13,7,13,19)} cm. How many degrees is the angle opposite the {=k*pick(i,7,7,13,7,13,19)} cm side (figure)?", "Ein Dreieck hat die Seiten {=k*pick(i,5,3,7,3,7,5)} cm, {=k*pick(i,8,8,15,5,8,16)} cm und {=k*pick(i,7,7,13,7,13,19)} cm. Wie viel Grad misst der Winkel gegenüber der Seite von {=k*pick(i,7,7,13,7,13,19)} cm (Abbildung)?"],
      [["cos α = ({=k*pick(i,5,3,7,3,7,5)}² + {=k*pick(i,8,8,15,5,8,16)}² − {=k*pick(i,7,7,13,7,13,19)}²) / (2 · {=k*pick(i,5,3,7,3,7,5)} · {=k*pick(i,8,8,15,5,8,16)})", "cos α = ({=k*pick(i,5,3,7,3,7,5)}² + {=k*pick(i,8,8,15,5,8,16)}² − {=k*pick(i,7,7,13,7,13,19)}²) / (2 · {=k*pick(i,5,3,7,3,7,5)} · {=k*pick(i,8,8,15,5,8,16)})", "cos α = ({=k*pick(i,5,3,7,3,7,5)}² + {=k*pick(i,8,8,15,5,8,16)}² − {=k*pick(i,7,7,13,7,13,19)}²) / (2 · {=k*pick(i,5,3,7,3,7,5)} · {=k*pick(i,8,8,15,5,8,16)})"], ["cos α = {if:i <= 3|1/2|−1/2} ⇒ α = {y}°", "cos α = {if:i <= 3|1/2|−1/2} ⇒ α = {y}°", "cos α = {if:i <= 3|1/2|−1/2} ⇒ α = {y}°"]],
      { figure: (u, f) => { const x = [5, 3, 7, 3, 7, 5][u.i - 1] * u.k, y = [8, 8, 15, 5, 8, 16][u.i - 1] * u.k, z = [7, 7, 13, 7, 13, 19][u.i - 1] * u.k; return ucAci(f, y, x, ucu(x, y, z), { adAB: cm(y), adAC: cm(x), adBC: cm(z), aciA: "?" }); } }),
    // 4: alandan kenar
    K({ i: ar(1, 3), a: ar(2, 10), t: ar(1, 4) }, "t * pick(i, 4, 10, 5)", ["2 * a * t * pick(i, 1, 3, 2) / a", "a * t * pick(i, 1, 3, 2) / a", "t * pick(i, 4, 10, 5) + t", "a + t * pick(i, 4, 10, 5)"], [],
      ["ABC üçgeninde |AB| = {a} cm, sin A = {=pick(i,1,3,4)}/{=pick(i,2,5,5)} ve alan {=a*t*pick(i,1,3,2)} cm² dir (şekil). |AC| kaç cm dir?", "In triangle ABC, |AB| = {a} cm, sin A = {=pick(i,1,3,4)}/{=pick(i,2,5,5)} and the area is {=a*t*pick(i,1,3,2)} cm² (figure). How long is |AC|, in cm?", "Im Dreieck ABC ist |AB| = {a} cm, sin A = {=pick(i,1,3,4)}/{=pick(i,2,5,5)} und die Fläche beträgt {=a*t*pick(i,1,3,2)} cm² (Abbildung). Wie lang ist |AC|, in cm?"],
      [["Alan = (1/2) · |AB| · |AC| · sin A", "Area = (1/2) · |AB| · |AC| · sin A", "Fläche = (1/2) · |AB| · |AC| · sin A"], ["{=a*t*pick(i,1,3,2)} = (1/2) · {a} · |AC| · {=pick(i,1,3,4)}/{=pick(i,2,5,5)} ⇒ |AC| = {y}", "{=a*t*pick(i,1,3,2)} = (1/2) · {a} · |AC| · {=pick(i,1,3,4)}/{=pick(i,2,5,5)} ⇒ |AC| = {y}", "{=a*t*pick(i,1,3,2)} = (1/2) · {a} · |AC| · {=pick(i,1,3,4)}/{=pick(i,2,5,5)} ⇒ |AC| = {y}"]],
      { figure: (u, f) => ucAci(f, u.a, u.t * [4, 10, 5][u.i - 1], (Math.asin([1 / 2, 3 / 5, 4 / 5][u.i - 1]) * 180) / Math.PI, { adAB: cm(u.a), adAC: "?", aciA: "A" }) }),
    // 5: dik üçgende hipotenüse ait yükseklik
    K({ j: ar(1, 2), t: ar(1, 4) }, "12 * t", ["5 * t * pick(j, 4, 3)", "9 * t", "16 * t", "13 * t"], [],
      ["A açısı dik olan ABC üçgeninde [AH] ⟂ [BC], sin B = {=pick(j,3,4)}/5 ve |BC| = {=25*t} cm dir (şekil). |AH| kaç cm dir?", "In triangle ABC with a right angle at A, [AH] ⟂ [BC], sin B = {=pick(j,3,4)}/5 and |BC| = {=25*t} cm (figure). How long is |AH|, in cm?", "Im Dreieck ABC mit rechtem Winkel bei A ist [AH] ⟂ [BC], sin B = {=pick(j,3,4)}/5 und |BC| = {=25*t} cm (Abbildung). Wie lang ist |AH|, in cm?"],
      [["cos B = {=pick(j,4,3)}/5; |AB| = |BC| · cos B = {=5*t*pick(j,4,3)}", "cos B = {=pick(j,4,3)}/5; |AB| = |BC| · cos B = {=5*t*pick(j,4,3)}", "cos B = {=pick(j,4,3)}/5; |AB| = |BC| · cos B = {=5*t*pick(j,4,3)}"], ["|AH| = |AB| · sin B = {=5*t*pick(j,4,3)} · {=pick(j,3,4)}/5 = {y}", "|AH| = |AB| · sin B = {=5*t*pick(j,4,3)} · {=pick(j,3,4)}/5 = {y}", "|AH| = |AB| · sin B = {=5*t*pick(j,4,3)} · {=pick(j,3,4)}/5 = {y}"]],
      { figure: (u, f) => { const c = u.j === 1 ? 0.8 : 0.6, L = 230, B = [35, 180], C = [35 + L, 180], bh = L * c * c, A = [35 + bh, 180 - L * c * Math.sqrt(1 - c * c)], H = [35 + bh, 180], T = ucgen(f, A, B, C, { H: 220 }); T.cz(A, H).dik(H, C, A, 8).dik(A, B, C, 9).nok(H, "H", 0, 16); T.orta(B, C, cm(25 * u.t), 30); aci(T, B, C, A, 22, "B"); return T.s; } }),
  ]);

  kalip("mat-10-trig-model-zor", "mat-trigonometri", 10, 3, [
    // 1: eğimi bilinen rampa
    K({ i: ar(1, 4), k: ar(1, 4) }, "k * pick(i, 3, 5, 8, 7)", ["k * pick(i, 4, 12, 15, 24)", "k * pick(i, 5, 13, 17, 25)", "k * pick(i, 3, 5, 8, 7) + 3 * k", "3 * k * pick(i, 3, 5, 8, 7)"], [],
      ["Bir rampanın yerle yaptığı α açısı için tan α = {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)} tür. Rampanın uzunluğu {=k*pick(i,5,13,17,25)} m ise üst ucu yerden kaç m yüksektedir (şekil)?", "For the angle α a ramp makes with the ground, tan α = {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)}. If the ramp is {=k*pick(i,5,13,17,25)} m long, how high is its top end, in m (figure)?", "Für den Winkel α einer Rampe mit dem Boden gilt tan α = {=pick(i,3,5,8,7)}/{=pick(i,4,12,15,24)}. Wie hoch liegt das obere Ende, in m, wenn die Rampe {=k*pick(i,5,13,17,25)} m lang ist (Abbildung)?"],
      [["Yükseklik {=pick(i,3,5,8,7)}u, yatay {=pick(i,4,12,15,24)}u alınırsa rampa √({=pick(i,3,5,8,7)}² + {=pick(i,4,12,15,24)}²) · u = {=pick(i,5,13,17,25)}u olur", "With height {=pick(i,3,5,8,7)}u and run {=pick(i,4,12,15,24)}u the ramp is √({=pick(i,3,5,8,7)}² + {=pick(i,4,12,15,24)}²) · u = {=pick(i,5,13,17,25)}u", "Mit Höhe {=pick(i,3,5,8,7)}u und Länge {=pick(i,4,12,15,24)}u ist die Rampe √({=pick(i,3,5,8,7)}² + {=pick(i,4,12,15,24)}²) · u = {=pick(i,5,13,17,25)}u"], ["{=pick(i,5,13,17,25)}u = {=k*pick(i,5,13,17,25)} ⇒ u = {k}; yükseklik {y}", "{=pick(i,5,13,17,25)}u = {=k*pick(i,5,13,17,25)} ⇒ u = {k}; height {y}", "{=pick(i,5,13,17,25)}u = {=k*pick(i,5,13,17,25)} ⇒ u = {k}; Höhe {y}"]],
      { figure: (u, f) => dikU(f, [3, 5, 8, 7][u.i - 1], [4, 12, 15, 24][u.i - 1], { karsi: "?", hip: u.k * [5, 13, 17, 25][u.i - 1] + " m", aciAd: "α", ad: ["", "", ""] }) }),
    // 2: rota değiştiren gemi
    K({ i: ar(1, 4), k: ar(1, 3) }, "k * pick(i, 7, 13, 19, 31)", ["k * (pick(i, 3, 7, 5, 11) + pick(i, 5, 8, 16, 24))", "k * pick(i, 7, 13, 19, 31) + k", "k * pick(i, 7, 13, 19, 31) - k", "k * pick(i, 5, 8, 16, 24)"], [],
      ["Bir gemi limandan doğuya doğru {=k*pick(i,3,7,5,11)} km gidiyor, sonra rotasını kuzeye doğru 60° döndürüp {=k*pick(i,5,8,16,24)} km daha gidiyor (şekil). Gemi limandan kaç km uzaktadır? (cos 120° = −1/2)", "A ship sails {=k*pick(i,3,7,5,11)} km east from the harbour, then turns 60° towards the north and sails {=k*pick(i,5,8,16,24)} km more (figure). How far is it from the harbour, in km? (cos 120° = −1/2)", "Ein Schiff fährt vom Hafen {=k*pick(i,3,7,5,11)} km nach Osten, dreht dann um 60° nach Norden und fährt weitere {=k*pick(i,5,8,16,24)} km (Abbildung). Wie weit ist es vom Hafen entfernt, in km? (cos 120° = −1/2)"],
      [["Dönüş noktasındaki iç açı 180° − 60° = 120°", "The interior angle at the turn is 180° − 60° = 120°", "Der Innenwinkel an der Wende ist 180° − 60° = 120°"], ["d² = {=k*pick(i,3,7,5,11)}² + {=k*pick(i,5,8,16,24)}² + {=k*pick(i,3,7,5,11)} · {=k*pick(i,5,8,16,24)} = {=(k*pick(i,7,13,19,31))*(k*pick(i,7,13,19,31))} ⇒ d = {y}", "d² = {=k*pick(i,3,7,5,11)}² + {=k*pick(i,5,8,16,24)}² + {=k*pick(i,3,7,5,11)} · {=k*pick(i,5,8,16,24)} = {=(k*pick(i,7,13,19,31))*(k*pick(i,7,13,19,31))} ⇒ d = {y}", "d² = {=k*pick(i,3,7,5,11)}² + {=k*pick(i,5,8,16,24)}² + {=k*pick(i,3,7,5,11)} · {=k*pick(i,5,8,16,24)} = {=(k*pick(i,7,13,19,31))*(k*pick(i,7,13,19,31))} ⇒ d = {y}"]],
      { figure: (u, f) => { const a = [3, 7, 5, 11][u.i - 1], b = [5, 8, 16, 24][u.i - 1], P = [[0, 0], [a, 0], [a + b / 2, (b * Math.sqrt(3)) / 2]], x1 = a + b / 2, y1 = (b * Math.sqrt(3)) / 2, s = Math.min(200 / x1, 150 / y1), M = (p) => [80 + p[0] * s, 190 - p[1] * s], [L, D, G] = P.map(M), T = tuval(f, 300, 220); T.cz(L, D, "plot").cz(D, G, "plot").cz(L, G, "dash").nok(L, dil(f, "liman", "harbour", "Hafen"), -8, 4, { a: "end" }).nok(D).nok(G); T.s.add(f.line(D[0], D[1], D[0] + 40, D[1], "dash")); aci(T, D, [D[0] + 40, D[1]], G, 20, "60°"); T.orta(L, D, u.k * a + " km", 12); T.orta(D, G, u.k * b + " km", 12); T.orta(G, L, "d", 12); return T.s; } }),
    // 3: çevrel çember yarıçapıyla kenar
    K({ j: ar(1, 3), t: ar(1, 4) }, "t * pick(j, 6, 8, 10)", ["t * pick(j, 5, 5, 13)", "t * pick(j, 3, 4, 5)", "t * pick(j, 12, 16, 20)", "t * pick(j, 6, 8, 10) + t"], [],
      ["Çevrel çemberinin yarıçapı {=t*pick(j,5,5,13)} cm olan ABC üçgeninde sin A = {=pick(j,3,4,5)}/{=pick(j,5,5,13)} tür (şekil). |BC| kaç cm dir?", "In triangle ABC whose circumcircle has radius {=t*pick(j,5,5,13)} cm, sin A = {=pick(j,3,4,5)}/{=pick(j,5,5,13)} (figure). How long is |BC|, in cm?", "Im Dreieck ABC mit Umkreisradius {=t*pick(j,5,5,13)} cm ist sin A = {=pick(j,3,4,5)}/{=pick(j,5,5,13)} (Abbildung). Wie lang ist |BC|, in cm?"],
      [["Sinüs teoremi: |BC| / sin A = 2R", "Law of sines: |BC| / sin A = 2R", "Sinussatz: |BC| / sin A = 2R"], ["|BC| = 2 · {=t*pick(j,5,5,13)} · {=pick(j,3,4,5)}/{=pick(j,5,5,13)} = {y}", "|BC| = 2 · {=t*pick(j,5,5,13)} · {=pick(j,3,4,5)}/{=pick(j,5,5,13)} = {y}", "|BC| = 2 · {=t*pick(j,5,5,13)} · {=pick(j,3,4,5)}/{=pick(j,5,5,13)} = {y}"]],
      { figure: (u, f) => { const T = tuval(f, 300, 220), O = [150, 112], r = 90, sA = [3 / 5, 4 / 5, 5 / 13][u.j - 1], half = (Math.asin(sA) * 180) / Math.PI, B = T.nk(O, r, 270 - 2 * half + 0), C = T.nk(O, r, 270 + 2 * half), A = T.nk(O, r, 90 + 20); T.cem(O, r).cz(A, B).cz(B, C).cz(C, A).cz(O, B, "dash").nok(O, "O", 8, 4).nok(A, "A", 0, -8).nok(B, "B", -10, 12).nok(C, "C", 10, 12); T.orta(O, B, "R", 10); T.orta(B, C, "?", -14); return T.s; } }),
    // 4: paralelkenarın kısa köşegeni
    K({ i: ar(1, 5), k: ar(1, 2) }, "k * pick(i, 7, 7, 13, 13, 19)", ["k * pick(i, 8, 8, 15, 15, 21)", "k * pick(i, 7, 7, 13, 13, 19) - k", "k * (pick(i, 5, 3, 7, 8, 5) + pick(i, 8, 8, 15, 15, 21))", "2 * k * pick(i, 7, 7, 13, 13, 19)"], [],
      ["Kenarları {=k*pick(i,5,3,7,8,5)} m ve {=k*pick(i,8,8,15,15,21)} m olan paralelkenar biçimli bir bahçenin dar açısı 60° dir (şekil). Bahçenin kısa köşegeni kaç m dir? (cos 60° = 1/2)", "A garden shaped like a parallelogram has sides {=k*pick(i,5,3,7,8,5)} m and {=k*pick(i,8,8,15,15,21)} m and an acute angle of 60° (figure). How long is its shorter diagonal, in m? (cos 60° = 1/2)", "Ein Garten in Form eines Parallelogramms hat die Seiten {=k*pick(i,5,3,7,8,5)} m und {=k*pick(i,8,8,15,15,21)} m und einen spitzen Winkel von 60° (Abbildung). Wie lang ist die kürzere Diagonale, in m? (cos 60° = 1/2)"],
      [["Kısa köşegen 60° lik açının karşısındadır: d² = a² + b² − 2ab · cos 60° = a² + b² − ab", "The shorter diagonal is opposite the 60° angle: d² = a² + b² − 2ab · cos 60° = a² + b² − ab", "Die kürzere Diagonale liegt dem 60°-Winkel gegenüber: d² = a² + b² − 2ab · cos 60° = a² + b² − ab"], ["d² = {=(k*pick(i,7,7,13,13,19))*(k*pick(i,7,7,13,13,19))} ⇒ d = {y}", "d² = {=(k*pick(i,7,7,13,13,19))*(k*pick(i,7,7,13,13,19))} ⇒ d = {y}", "d² = {=(k*pick(i,7,7,13,13,19))*(k*pick(i,7,7,13,13,19))} ⇒ d = {y}"]],
      { figure: (u, f) => { const a = [5, 3, 7, 8, 5][u.i - 1], b = [8, 8, 15, 15, 21][u.i - 1], s = Math.min(240 / (b + a / 2), 140 / ((a * Math.sqrt(3)) / 2)), A = [30, 180], B = [30 + b * s, 180], D = [30 + (a / 2) * s, 180 - ((a * Math.sqrt(3)) / 2) * s], C = [B[0] + (D[0] - A[0]), D[1]], T = tuval(f, 300, 220); T.s.add(f.poly([A, B, C, D], "liq")); T.cz(A, B).cz(B, C).cz(C, D).cz(D, A).cz(D, B, "plot"); aci(T, A, B, D, 22, "60°"); T.orta(A, B, u.k * b + " m", 14); T.orta(D, A, u.k * a + " m", 12); T.orta(D, B, "d", -12); return T.s; } }),
    // 5: geniş açılı üçgen parkın alanı
    K({ a: ar(4, 24, 2), b: ar(4, 24, 2) }, "a * b / 4", ["a * b / 2", "a * b / 4 + a", "a * b", "a * b / 8"], ["a != b", "(a * b) % 8 == 0"],
      ["Üçgen biçimli bir parkın iki kenarı {a} m ve {b} m, bu kenarlar arasındaki açı 150° dir (şekil). Parkın alanı kaç m² dir? (sin 30° = 1/2)", "Two sides of a triangular park are {a} m and {b} m, and the angle between them is 150° (figure). What is the area of the park in m²? (sin 30° = 1/2)", "Zwei Seiten eines dreieckigen Parks sind {a} m und {b} m lang, der Winkel zwischen ihnen beträgt 150° (Abbildung). Wie groß ist die Fläche in m²? (sin 30° = 1/2)"],
      [["sin 150° = sin (180° − 30°) = sin 30° = 1/2", "sin 150° = sin (180° − 30°) = sin 30° = 1/2", "sin 150° = sin (180° − 30°) = sin 30° = 1/2"], ["Alan = (1/2) · {a} · {b} · (1/2) = {y}", "Area = (1/2) · {a} · {b} · (1/2) = {y}", "Fläche = (1/2) · {a} · {b} · (1/2) = {y}"]],
      { figure: (u, f) => ucAci(f, u.a, u.b, 150, { adAB: u.a + " m", adAC: u.b + " m", aciA: "150°" }) }),
  ]);
})();
