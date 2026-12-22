// MATEMATİK · 10. sınıf (Maarif MAT.10 Üçgenler, İkinci Dereceden Denklemler): üçgende iç açıortay teoremi; dik
// üçgende yüksekliğe ilişkin Öklid bağıntıları; dikdörtgen bahçe ve çevresindeki yol problemlerinde ikinci dereceden
// denklem (şekilli) (#282). Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi
// ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-10-aciortay-oklid-bahce.js üçgeni koordinatla kurup açıortayı açıdan çizerek,
// dik üçgeni koordinatla kurup uzunlukları ölçerek, bahçe kenarını tam sayılarda deneyerek bağımsız olarak hesaplar.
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
  // üçgen: kenarlar a = BC, b = CA, c = AB; D, BC üzerinde |BD| = bd
  const aciortay = (f, a, b, c, bd, et) => {
    const s = f.svg(320, 210), ax = (c * c - b * b + a * a) / (2 * a), ay = Math.sqrt(Math.max(1, c * c - ax * ax));
    const sc = Math.min(240 / Math.max(a, ax, a - ax), 140 / ay), ox = 40 - Math.min(0, ax) * sc, oy = 176, P = (x, y) => [ox + x * sc, oy - y * sc];
    const B = P(0, 0), C = P(a, 0), A = P(ax, ay), D = P(bd, 0);
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln"), f.line(A[0], A[1], D[0], D[1], "acc"), f.dot(D[0], D[1]));
    s.add(f.text(A[0], A[1] - 10, "A", { size: 12, cls: "b" }), f.text(B[0] - 8, B[1] + 4, "B", { size: 12, cls: "b", a: "end" }), f.text(C[0] + 8, C[1] + 4, "C", { size: 12, cls: "b", a: "start" }), f.text(D[0], D[1] + 26, "D", { size: 12, cls: "b" }));
    const kn = (U, V, t, d) => { const mx = (U[0] + V[0]) / 2, my = (U[1] + V[1]) / 2, nx = -(V[1] - U[1]), ny = V[0] - U[0], l = Math.hypot(nx, ny); return [mx + (nx / l) * d, my + (ny / l) * d, t]; };
    [kn(A, B, et.c, 14), kn(C, A, et.b, 14), kn(B, D, et.bd, -12), kn(D, C, et.dc, -12)].forEach(([x, y, t]) => { if (t) s.add(f.text(x, y, t, { size: 12, cls: "b", halo: true })); });
    if (et.alt) s.add(f.text(308, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // dik üçgen: hipotenüs BC yatay, A tepede, H yükseklik ayağı; |BH| = p, |HC| = k, |AH| = h
  const oklid = (f, p, k, h, et) => {
    const s = f.svg(320, 210), a = p + k, sc = Math.min(260 / a, 130 / h), ox = 30, oy = 166, P = (x, y) => [ox + x * sc, oy - y * sc];
    const B = P(0, 0), C = P(a, 0), A = P(p, h), H = P(p, 0);
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln"), f.line(A[0], A[1], H[0], H[1], "dash"), f.rect(H[0], H[1] - 8, 8, 8, "thin"));
    s.add(f.text(A[0], A[1] - 10, "A", { size: 12, cls: "b" }), f.text(B[0] - 6, B[1] + 4, "B", { size: 12, cls: "b", a: "end" }), f.text(C[0] + 6, C[1] + 4, "C", { size: 12, cls: "b", a: "start" }), f.text(H[0], H[1] + 16, "H", { size: 12, cls: "b" }));
    if (et.bh) s.add(f.text((B[0] + H[0]) / 2, oy + 16, et.bh, { size: 12, cls: "b" }));
    if (et.hc) s.add(f.text((H[0] + C[0]) / 2, oy + 16, et.hc, { size: 12, cls: "b" }));
    if (et.bc) s.add(f.line(B[0], oy + 24, C[0], oy + 24, "thin"), f.text((B[0] + C[0]) / 2, oy + 28, et.bc, { size: 12, cls: "b", halo: true }));
    if (et.ah) s.add(f.text(H[0] + 6, (A[1] + H[1]) / 2, et.ah, { size: 12, cls: "b", a: "start", halo: true }));
    if (et.ab) s.add(f.text((A[0] + B[0]) / 2 - 8, (A[1] + B[1]) / 2 - 6, et.ab, { size: 12, cls: "b", a: "end", halo: true }));
    if (et.ac) s.add(f.text((A[0] + C[0]) / 2 + 8, (A[1] + C[1]) / 2 - 6, et.ac, { size: 12, cls: "b", a: "start", halo: true }));
    if (et.alt) s.add(f.text(308, 20, et.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // bahçe: dikdörtgen W × H (birim), etiketler; yol: dış çerçeve; kosegen
  const bahce = (f, W, H, et) => {
    const s = f.svg(320, 214), pad = et.yol ? et.yol : 0, bu = et.buyu || 0, sc = Math.min(220 / (W + 2 * pad + bu), 136 / (H + 2 * pad + bu)), w = W * sc, h = H * sc, e0 = bu * sc, x = 160 - (w + e0) / 2, y = 100 - (h - e0) / 2;
    if (pad) { const p = pad * sc; s.add(f.rect(x - p, y - p, w + 2 * p, h + 2 * p, "liq3"), f.rect(x - p, y - p, w + 2 * p, h + 2 * p, "ln")); }
    s.add(f.rect(x, y, w, h, "liq"), f.rect(x, y, w, h, "ln"));
    if (et.buyu) { const e = et.buyu * sc; s.add(f.rect(x, y - e, w + e, h + e, "dash")); }
    if (et.kos) s.add(f.line(x, y + h, x + w, y, "acc"), f.text(x + w / 2 - 10, y + h / 2 - 10, et.kos, { size: 12, cls: "b", a: "end", halo: true }));
    if (et.alan) s.add(f.text(x + w / 2, y + h / 2 + (et.kos ? 16 : 0), et.alan, { size: 12, cls: "b", halo: true }));
    const dp = pad * sc;
    if (et.alt1) s.add(f.text(x + (w + e0) / 2, y + h + dp + 16, et.alt1, { size: 12, cls: "b" }));
    if (et.yan) s.add(f.text(x - pad * sc - 8, y + h / 2, et.yan, { size: 12, cls: "b", a: "end" }));
    if (et.alt) s.add(f.text(160, 208, et.alt, { size: 11, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-aci-ortay": [
      (v, f) => aciortay(f, v.a, v.b, v.c, v.bd, { c: String(v.c), b: String(v.b), bd: "?", alt: "|BC| = " + v.a }),
      (v, f) => aciortay(f, v.a, v.b, v.c, v.bd, { c: String(v.c), b: String(v.b), bd: String(v.bd), dc: "?" }),
      (v, f) => aciortay(f, v.a, v.b, v.c, v.bd, { c: String(v.c), b: "?", bd: String(v.bd), dc: String(v.dc) }),
      (v, f) => aciortay(f, v.a, v.b, v.c, v.bd, { c: String(v.c), b: String(v.b), bd: String(v.bd), alt: L(f, "çevre = ?", "perimeter = ?", "Umfang = ?") }),
      (v, f) => aciortay(f, v.a, v.b, v.c, v.bd, { c: String(v.c), b: String(v.b), alt: "A(ABD) : A(ADC) = ?" }),
    ],
    "mat-10-oklid": [
      (v, f) => oklid(f, v.p, v.k, v.h, { bh: String(v.p), hc: String(v.k), ah: "?" }),
      (v, f) => oklid(f, v.p, v.k, v.h, { bh: String(v.p), hc: "?", ah: String(v.h) }),
      (v, f) => oklid(f, v.p, v.k, v.h, { bh: String(v.p), bc: String(v.a), ab: "?" }),
      (v, f) => oklid(f, v.p, v.k, v.h, { bh: String(v.p), hc: String(v.k), alt: L(f, "alan = ?", "area = ?", "Fläche = ?") }),
      (v, f) => oklid(f, v.p, v.k, v.h, { ab: String(v.AB), ac: String(v.AC), ah: "?" }),
    ],
    "mat-10-bahce-denklem": [
      (v, f) => bahce(f, v.w + v.d, v.w, { alt1: "x + " + v.d, yan: "x", alan: v.A + " m²" }),
      (v, f) => bahce(f, v.a, v.b, { yol: v.xw, alt1: v.a + " m", yan: v.b + " m", alt: L(f, "yol ile toplam " + v.TT + " m²", "total with path " + v.TT + " m²", "mit Weg insgesamt " + v.TT + " m²") }),
      (v, f) => bahce(f, v.s, v.s, { buyu: v.e, alt1: "x + " + v.e, yan: "x", alt: L(f, "alan " + v.D + " m² arttı", "area grew by " + v.D + " m²", "Fläche um " + v.D + " m² größer") }),
      (v, f) => bahce(f, v.l, v.w, { alan: v.A + " m²", alt: L(f, "çevre " + v.P + " m", "perimeter " + v.P + " m", "Umfang " + v.P + " m") }),
      (v, f) => bahce(f, v.l, v.w, { kos: v.dg + " m", alt1: "x + " + v.dd, yan: "x" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Açıortay teoremi ----------
  const AO = { k: { min: 1, max: 4 }, pp: { min: 2, max: 7 }, qq: { min: 2, max: 7 }, m: { min: 1, max: 4 }, c: "k * pp", b: "k * qq", bd: "m * pp", dc: "m * qq", a: "bd + dc" };
  const AOW = ["pp < qq", "gcd(pp, qq) == 1", "a < b + c", "b < a + c", "k != m", "a <= 40", "b <= 40"];
  add({
    id: "mat-10-aci-ortay", topic: "mat-geometri", level: 2,
    ...K({ ...AO, x: "bd", d1: "dc", d2: "a / 2", d3: "bd + 1", d4: "c * a / (b + c) + 2" }, AOW,
      T("Şekildeki ABC üçgeninde [AD], A açısının açıortayıdır. |AB| = {c}, |AC| = {b} ve |BC| = {a} olduğuna göre |BD| kaçtır?",
        "In triangle ABC, [AD] bisects angle A. |AB| = {c}, |AC| = {b} and |BC| = {a}. What is |BD|?",
        "Im Dreieck ABC halbiert [AD] den Winkel A. |AB| = {c}, |AC| = {b} und |BC| = {a}. Wie groß ist |BD|?"),
      S(["Açıortay teoremi: |BD| / |DC| = |AB| / |AC| = {c} / {b}.", "|BC| = {a}, {c} + {b} = {=b+c} parçaya bölünür.", "|BD| = {a} · {c} / {=b+c} = {x}."],
        ["Angle bisector theorem: |BD| / |DC| = |AB| / |AC| = {c} / {b}.", "|BC| = {a} is split into {c} + {b} = {=b+c} parts.", "|BD| = {a} · {c} / {=b+c} = {x}."],
        ["Winkelhalbierendensatz: |BD| / |DC| = |AB| / |AC| = {c} / {b}.", "|BC| = {a} wird in {c} + {b} = {=b+c} Teile geteilt.", "|BD| = {a} · {c} / {=b+c} = {x}."])),
    // Kurgular: BD, DC, eksik kenar AC, çevre, alanlar oranı
    scenarios: [
      {},
      K({ ...AO, x: "dc", d1: "bd", d2: "a", d3: "dc + 1", d4: "bd * c / b" }, AOW,
        T("ABC üçgeninde [AD] açıortaydır (şekil). |AB| = {c}, |AC| = {b} ve |BD| = {bd} ise |DC| kaçtır?",
          "In triangle ABC, [AD] is the angle bisector (figure). If |AB| = {c}, |AC| = {b} and |BD| = {bd}, what is |DC|?",
          "Im Dreieck ABC ist [AD] Winkelhalbierende (Abbildung). Mit |AB| = {c}, |AC| = {b} und |BD| = {bd}: Wie groß ist |DC|?"),
        S(["|BD| / |DC| = |AB| / |AC|.", "{bd} / |DC| = {c} / {b}.", "|DC| = {bd} · {b} / {c} = {x}."],
          ["|BD| / |DC| = |AB| / |AC|.", "{bd} / |DC| = {c} / {b}.", "|DC| = {bd} · {b} / {c} = {x}."],
          ["|BD| / |DC| = |AB| / |AC|.", "{bd} / |DC| = {c} / {b}.", "|DC| = {bd} · {b} / {c} = {x}."])),
      K({ ...AO, x: "b", d1: "c", d2: "dc", d3: "c + dc", d4: "b + k" }, AOW,
        T("Şekildeki ABC üçgeninde A köşesinden çizilen açıortay BC kenarını D noktasında kesiyor. |AB| = {c}, |BD| = {bd} ve |DC| = {dc} olduğuna göre |AC| kaçtır?",
          "In triangle ABC the bisector from vertex A meets BC at D. |AB| = {c}, |BD| = {bd} and |DC| = {dc}. What is |AC|?",
          "Im Dreieck ABC trifft die Winkelhalbierende aus A die Seite BC in D. |AB| = {c}, |BD| = {bd} und |DC| = {dc}. Wie groß ist |AC|?"),
        S(["Açıortay teoremi: |AB| / |AC| = |BD| / |DC|.", "{c} / |AC| = {bd} / {dc}.", "|AC| = {c} · {dc} / {bd} = {x}."],
          ["Angle bisector theorem: |AB| / |AC| = |BD| / |DC|.", "{c} / |AC| = {bd} / {dc}.", "|AC| = {c} · {dc} / {bd} = {x}."],
          ["Winkelhalbierendensatz: |AB| / |AC| = |BD| / |DC|.", "{c} / |AC| = {bd} / {dc}.", "|AC| = {c} · {dc} / {bd} = {x}."])),
      K({ ...AO, x: "a + b + c", d1: "a", d2: "b + c", d3: "b + c + bd", d4: "a + b + c + dc" }, AOW,
        T("ABC üçgeninde [AD] açıortaydır ve |AB| = {c}, |AC| = {b}, |BD| = {bd} olarak veriliyor (şekil). ABC üçgeninin çevresi kaçtır?",
          "In triangle ABC, [AD] is the angle bisector with |AB| = {c}, |AC| = {b} and |BD| = {bd} (figure). What is the perimeter of triangle ABC?",
          "Im Dreieck ABC ist [AD] Winkelhalbierende mit |AB| = {c}, |AC| = {b} und |BD| = {bd} (Abbildung). Wie groß ist der Umfang des Dreiecks ABC?"),
        S(["|DC| = |BD| · |AC| / |AB| = {bd} · {b} / {c} = {dc}.", "|BC| = {bd} + {dc} = {a}.", "Çevre = {c} + {b} + {a} = {x}."],
          ["|DC| = |BD| · |AC| / |AB| = {bd} · {b} / {c} = {dc}.", "|BC| = {bd} + {dc} = {a}.", "Perimeter = {c} + {b} + {a} = {x}."],
          ["|DC| = |BD| · |AC| / |AB| = {bd} · {b} / {c} = {dc}.", "|BC| = {bd} + {dc} = {a}.", "Umfang = {c} + {b} + {a} = {x}."])),
      K({ ...AO, x: "pp / qq", d1: "qq / pp", d2: "pp / (pp + qq)", d3: "(pp + qq) / qq", d4: "pp * pp / (qq * qq)" }, AOW,
        T("Şekildeki ABC üçgeninde [AD], A açısının açıortayıdır. |AB| = {c} ve |AC| = {b} olduğuna göre ABD üçgeninin alanının ADC üçgeninin alanına oranı kaçtır?",
          "In triangle ABC, [AD] bisects angle A. |AB| = {c} and |AC| = {b}. What is the ratio of the area of triangle ABD to the area of triangle ADC?",
          "Im Dreieck ABC halbiert [AD] den Winkel A. |AB| = {c} und |AC| = {b}. In welchem Verhältnis steht die Fläche von ABD zur Fläche von ADC?"),
        S(["İki üçgenin A'dan BC'ye inen yüksekliği ortaktır; alanlar oranı tabanlar oranıdır.", "|BD| / |DC| = |AB| / |AC| = {c} / {b}.", "Oran = {=x:k}."],
          ["Both triangles share the height from A to BC, so the area ratio is the base ratio.", "|BD| / |DC| = |AB| / |AC| = {c} / {b}.", "Ratio = {=x:k}."],
          ["Beide Dreiecke haben dieselbe Höhe von A auf BC; das Flächenverhältnis ist das Grundseitenverhältnis.", "|BD| / |DC| = |AB| / |AC| = {c} / {b}.", "Verhältnis = {=x:k}."]), { kesir: true }),
    ],
  });

  // ---------- 2) Öklid bağıntıları ----------
  const OK = { i: { min: 1, max: 5 }, u: "pick(i, 1, 1, 2, 3, 1)", v: "pick(i, 2, 3, 3, 4, 4)", s: { min: 1, max: 4 }, p: "s * u * u", k: "s * v * v", h: "s * u * v", a: "p + k" };
  add({
    id: "mat-10-oklid", topic: "mat-geometri", level: 2,
    ...K({ ...OK, x: "h", d1: "(p + k) / 2", d2: "p * k", d3: "h + 1", d4: "k - p" }, [],
      T("Şekildeki ABC dik üçgeninde A açısı diktir ve [AH], hipotenüse çizilen yüksekliktir. |BH| = {p} ve |HC| = {k} olduğuna göre |AH| kaçtır?",
        "In right triangle ABC the right angle is at A and [AH] is the altitude to the hypotenuse. |BH| = {p} and |HC| = {k}. What is |AH|?",
        "Im rechtwinkligen Dreieck ABC liegt der rechte Winkel bei A, [AH] ist die Höhe auf die Hypotenuse. |BH| = {p} und |HC| = {k}. Wie groß ist |AH|?"),
      S(["Öklid bağıntısı: |AH|² = |BH| · |HC|.", "|AH|² = {p} · {k} = {=p*k}.", "|AH| = {x}."],
        ["Euclid's relation: |AH|² = |BH| · |HC|.", "|AH|² = {p} · {k} = {=p*k}.", "|AH| = {x}."],
        ["Höhensatz: |AH|² = |BH| · |HC|.", "|AH|² = {p} · {k} = {=p*k}.", "|AH| = {x}."])),
    // Kurgular: yükseklik, eksik parça, dik kenar, alan, dik kenarlardan yükseklik
    scenarios: [
      {},
      K({ ...OK, x: "k", d1: "h", d2: "h * h", d3: "p + h", d4: "k + p" }, [],
        T("A açısı dik olan ABC üçgeninde [AH] ⊥ [BC] çizilmiştir (şekil). |AH| = {h} ve |BH| = {p} ise |HC| kaçtır?",
          "In triangle ABC with a right angle at A, [AH] ⊥ [BC] (figure). If |AH| = {h} and |BH| = {p}, what is |HC|?",
          "Im bei A rechtwinkligen Dreieck ABC ist [AH] ⊥ [BC] (Abbildung). Mit |AH| = {h} und |BH| = {p}: Wie groß ist |HC|?"),
        S(["|AH|² = |BH| · |HC|.", "{=h*h} = {p} · |HC|.", "|HC| = {=h*h} / {p} = {x}."],
          ["|AH|² = |BH| · |HC|.", "{=h*h} = {p} · |HC|.", "|HC| = {=h*h} / {p} = {x}."],
          ["|AH|² = |BH| · |HC|.", "{=h*h} = {p} · |HC|.", "|HC| = {=h*h} / {p} = {x}."])),
      K({ i: { min: 1, max: 2 }, u: "pick(i, 3, 4)", v: "pick(i, 4, 3)", s: { min: 1, max: 4 }, p: "s * u * u", k: "s * v * v", h: "s * u * v", a: "p + k", x: "5 * s * u", d1: "a - p", d2: "p + h", d3: "5 * s * v", d4: "a / 2" }, [],
        T("Şekildeki ABC üçgeninde A açısı diktir ve [AH] yüksekliktir. |BH| = {p} ve |BC| = {a} olduğuna göre |AB| kaçtır?",
          "In triangle ABC the angle at A is right and [AH] is the altitude. |BH| = {p} and |BC| = {a}. What is |AB|?",
          "Im Dreieck ABC ist der Winkel bei A ein rechter, [AH] ist die Höhe. |BH| = {p} und |BC| = {a}. Wie groß ist |AB|?"),
        S(["Öklid bağıntısı: |AB|² = |BH| · |BC|.", "|AB|² = {p} · {a} = {=p*a}.", "|AB| = {x}."],
          ["Euclid's relation: |AB|² = |BH| · |BC|.", "|AB|² = {p} · {a} = {=p*a}.", "|AB| = {x}."],
          ["Kathetensatz: |AB|² = |BH| · |BC|.", "|AB|² = {p} · {a} = {=p*a}.", "|AB| = {x}."])),
      K({ ...OK, x: "a * h / 2", d1: "a * h", d2: "p * h / 2", d3: "k * h / 2", d4: "p + k + h" }, ["round(a * h / 2) == a * h / 2"],
        T("A açısı dik olan ABC üçgeninde hipotenüse ait yükseklik [AH]'dir. |BH| = {p} ve |HC| = {k} olduğuna göre ABC üçgeninin alanı kaç birimkaredir?",
          "In triangle ABC with a right angle at A, [AH] is the altitude to the hypotenuse. |BH| = {p} and |HC| = {k}. What is the area of triangle ABC, in square units?",
          "Im bei A rechtwinkligen Dreieck ABC ist [AH] die Höhe auf die Hypotenuse. |BH| = {p} und |HC| = {k}. Wie groß ist die Fläche des Dreiecks ABC, in Flächeneinheiten?"),
        S(["|AH|² = {p} · {k} = {=p*k} ⇒ |AH| = {h}.", "|BC| = {p} + {k} = {a}.", "Alan = {a} · {h} / 2 = {x}."],
          ["|AH|² = {p} · {k} = {=p*k} ⇒ |AH| = {h}.", "|BC| = {p} + {k} = {a}.", "Area = {a} · {h} / 2 = {x}."],
          ["|AH|² = {p} · {k} = {=p*k} ⇒ |AH| = {h}.", "|BC| = {p} + {k} = {a}.", "Fläche = {a} · {h} / 2 = {x}."]), { level: 1 }),
      K({ r: { min: 1, max: 4 }, AB: "15 * r", AC: "20 * r", p: "9 * r", k: "16 * r", h: "12 * r", a: "25 * r", x: "12 * r", d1: "25 * r", d2: "9 * r", d3: "16 * r", d4: "14 * r" }, [],
        T("Şekildeki ABC üçgeninde A açısı diktir; dik kenarlar |AB| = {AB} ve |AC| = {AC} olarak veriliyor. A köşesinden hipotenüse çizilen yükseklik |AH| kaçtır?",
          "In triangle ABC the angle at A is right, |AB| = {AB} and |AC| = {AC}. What is the altitude |AH| from A to the hypotenuse?",
          "Im Dreieck ABC ist der Winkel bei A ein rechter, |AB| = {AB} und |AC| = {AC}. Wie lang ist die Höhe |AH| von A auf die Hypotenuse?"),
        S(["Pisagor: |BC| = √({AB}² + {AC}²) = {a}.", "Alanın iki yazılışı: |AB| · |AC| = |BC| · |AH|.", "|AH| = {AB} · {AC} / {a} = {x}."],
          ["Pythagoras: |BC| = √({AB}² + {AC}²) = {a}.", "Two ways to write the area: |AB| · |AC| = |BC| · |AH|.", "|AH| = {AB} · {AC} / {a} = {x}."],
          ["Pythagoras: |BC| = √({AB}² + {AC}²) = {a}.", "Zwei Schreibweisen der Fläche: |AB| · |AC| = |BC| · |AH|.", "|AH| = {AB} · {AC} / {a} = {x}."])),
    ],
  });

  // ---------- 3) Bahçe ve ikinci dereceden denklem ----------
  add({
    id: "mat-10-bahce-denklem", topic: "mat-cebir", level: 2,
    ...K({ w: { min: 3, max: 20 }, d: { min: 2, max: 10 }, A: "w * (w + d)", x: "w", d1: "w + d", d2: "w - 1", d3: "w + 1", d4: "d" }, ["w > 2"],
      T("Alanı {A} m² olan dikdörtgen biçimli bir bahçenin bir kenarı x m, diğer kenarı (x + {d}) m'dir (şekil). x kaçtır?",
        "A rectangular garden with an area of {A} m² has sides x m and (x + {d}) m (figure). What is x?",
        "Ein rechteckiger Garten mit {A} m² Fläche hat die Seiten x m und (x + {d}) m (Abbildung). Wie groß ist x?"),
      S(["Kısa kenar x olsun: x(x + {d}) = {A}.", "x² + {d}x − {A} = 0 ⇒ (x − {w})(x + {=w+d}) = 0.", "Uzunluk pozitif olduğundan x = {x} m."],
        ["Let the short side be x: x(x + {d}) = {A}.", "x² + {d}x − {A} = 0 ⇒ (x − {w})(x + {=w+d}) = 0.", "A length is positive, so x = {x} m."],
        ["Die kurze Seite sei x: x(x + {d}) = {A}.", "x² + {d}x − {A} = 0 ⇒ (x − {w})(x + {=w+d}) = 0.", "Eine Länge ist positiv, also x = {x} m."]), { unit: "m" }),
    // Kurgular: kenar farkı ve alan, çevresindeki yolun genişliği, büyütülen kare bahçe, çevre ve alandan kısa kenar, köşegenden kenar
    scenarios: [
      {},
      K({ a: { min: 6, max: 20 }, b: { min: 4, max: 15 }, xw: { min: 1, max: 4 }, TT: "(a + 2 * xw) * (b + 2 * xw)", x: "xw", d1: "xw + 1", d2: "2 * xw + 1", d3: "xw + 3", d4: "(TT - a * b) / (a + b)" }, ["a > b"],
        T("{a} m × {b} m boyutlarındaki dikdörtgen bahçenin çevresine her yerde aynı genişlikte bir yürüyüş yolu yapılıyor. Bahçe ile yolun toplam alanı {TT} m² olduğuna göre yolun genişliği kaç m'dir?",
          "A path of the same width all round is built around the {a} m × {b} m garden. The garden and path together cover {TT} m². How wide is the path, in m?",
          "Um den Garten von {a} m × {b} m wird ein überall gleich breiter Weg angelegt. Garten und Weg bedecken zusammen {TT} m². Wie breit ist der Weg, in m?"),
        S(["Yol genişliği x ise dış ölçüler ({a} + 2x) ve ({b} + 2x).", "({a} + 2x)({b} + 2x) = {TT} ⇒ 4x² + {=2*(a+b)}x + {=a*b} = {TT}.", "Pozitif kök: x = {x} m."],
          ["With path width x, the outer sides are ({a} + 2x) and ({b} + 2x).", "({a} + 2x)({b} + 2x) = {TT} ⇒ 4x² + {=2*(a+b)}x + {=a*b} = {TT}.", "Positive root: x = {x} m."],
          ["Mit Wegbreite x sind die Außenmaße ({a} + 2x) und ({b} + 2x).", "({a} + 2x)({b} + 2x) = {TT} ⇒ 4x² + {=2*(a+b)}x + {=a*b} = {TT}.", "Positive Lösung: x = {x} m."]), { unit: "m", level: 3 }),
      K({ s: { min: 5, max: 30 }, e: { min: 1, max: 6 }, D: "2 * s * e + e * e", x: "s", d1: "D / e", d2: "s + e", d3: "s - 1", d4: "D / (2 * e)" }, [],
        T("Kare biçimindeki bir bahçenin her kenarı {e} m uzatılınca bahçenin alanı {D} m² artıyor (şekil). Bahçenin ilk kenar uzunluğu kaç m'dir?",
          "When each side of a square garden is lengthened by {e} m, its area grows by {D} m² (figure). How long was a side at first, in m?",
          "Wird jede Seite eines quadratischen Gartens um {e} m verlängert, wächst die Fläche um {D} m² (Abbildung). Wie lang war eine Seite anfangs, in m?"),
        S(["İlk kenar x: (x + {e})² − x² = {D}.", "x² + {=2*e}x + {=e*e} − x² = {D} ⇒ {=2*e}x = {=D-e*e}.", "x = {x} m."],
          ["First side x: (x + {e})² − x² = {D}.", "x² + {=2*e}x + {=e*e} − x² = {D} ⇒ {=2*e}x = {=D-e*e}.", "x = {x} m."],
          ["Anfangsseite x: (x + {e})² − x² = {D}.", "x² + {=2*e}x + {=e*e} − x² = {D} ⇒ {=2*e}x = {=D-e*e}.", "x = {x} m."]), { unit: "m" }),
      K({ w: { min: 3, max: 15 }, g: { min: 1, max: 10 }, l: "w + g", P: "2 * (w + l)", A: "w * l", x: "w", d1: "l", d2: "P / 4", d3: "g", d4: "w + 1" }, [],
        T("Şekildeki dikdörtgen bahçenin çevresi {P} m, alanı {A} m²'dir. Bahçenin kısa kenarı kaç m'dir?",
          "The rectangular garden has a perimeter of {P} m and an area of {A} m². How long is the short side, in m?",
          "Der rechteckige Garten hat einen Umfang von {P} m und eine Fläche von {A} m². Wie lang ist die kurze Seite, in m?"),
        S(["Kenarlar x ve y: x + y = {=P/2}, x · y = {A}.", "x ve y, t² − {=P/2}t + {A} = 0 denkleminin kökleridir.", "Kökler {w} ve {l}; kısa kenar {x} m."],
          ["Sides x and y: x + y = {=P/2}, x · y = {A}.", "x and y are the roots of t² − {=P/2}t + {A} = 0.", "The roots are {w} and {l}; the short side is {x} m."],
          ["Seiten x und y: x + y = {=P/2}, x · y = {A}.", "x und y sind die Lösungen von t² − {=P/2}t + {A} = 0.", "Die Lösungen sind {w} und {l}; die kurze Seite ist {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 7 }, z: { min: 1, max: 3 }, w: "z * pick(i, 3, 5, 6, 8, 9, 20, 7)", l: "z * pick(i, 4, 12, 8, 15, 12, 21, 24)", dg: "z * pick(i, 5, 13, 10, 17, 15, 29, 25)", dd: "l - w", x: "w", d1: "l", d2: "dg - w", d3: "w + 1", d4: "dg - dd" }, ["dg <= 60"],
        T("Şekildeki dikdörtgen bahçenin uzun kenarı kısa kenarından {dd} m fazladır ve bahçenin köşegeni {dg} m'dir. Bahçenin kısa kenarı kaç m'dir?",
          "The long side of the rectangular garden is {dd} m more than the short side, and the diagonal is {dg} m. How long is the short side, in m?",
          "Die lange Seite des rechteckigen Gartens ist {dd} m länger als die kurze, die Diagonale misst {dg} m. Wie lang ist die kurze Seite, in m?"),
        S(["Kısa kenar x: x² + (x + {dd})² = {dg}².", "2x² + {=2*dd}x + {=dd*dd} − {=dg*dg} = 0.", "Pozitif kök: x = {x} m."],
          ["Short side x: x² + (x + {dd})² = {dg}².", "2x² + {=2*dd}x + {=dd*dd} − {=dg*dg} = 0.", "Positive root: x = {x} m."],
          ["Kurze Seite x: x² + (x + {dd})² = {dg}².", "2x² + {=2*dd}x + {=dd*dd} − {=dg*dg} = 0.", "Positive Lösung: x = {x} m."]), { unit: "m", level: 3 }),
    ],
  });
})();
