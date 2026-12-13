// FİZİK · atış hareketleri (11. sınıf, orta ×3, ters soru) — K14 aile-42 (#72), YAZAR A.
//   tepe-menzil     : eğik atış; tepe yüksekliği / menzil / tepedeki hız verilir → ilk hız, açı, yatay hız, yükseklik (ters)
//   yatay-ters      : yatay atış; sonuçtan (çarpma hızı, düşüş, uzaklık) başlangıca: yükseklik, hız, g
//   hareketli-hedef : hareketli araçtan atış ya da hareketli hedefe atış; yer gözlemcisine göre yatay hızlar
// Yörüngeler ölçeklidir (yatay ve düşey aynı ölçek). Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42.js, YAZAR A bölümü) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  // ölçekli yörünge parçası: (x0, y0)'dan yatay hız vx, düşey hız vy (yukarı +) ile t1..t2 arası, k px/m
  const yol = (f, x0, y0, vx, vy, t1, t2, k, cls = "plot") => {
    const p = []; for (let i = 0; i <= 40; i++) { const t = t1 + (t2 - t1) * i / 40; p.push([x0 + k * vx * t, y0 - k * (vy * t - 5 * t * t)]); }
    return f.polyline(p, cls);
  };
  const lg = (f, x, y, s, a = "start") => f.text(x, y, s, { a, cls: "mut", halo: true });


  // ---------- ISKELET fiz11-atis-hareketli-hedef-orta (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz11-atis-hareketli-hedef-orta", subject: "fizik", topic: "atis", grade: 11, level: 2,
      aile: "atis-hareketli-hedef",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }
  // ================= 1) atis-tepe-menzil (11 orta, ters) =================
  // Eğik atış (yerden yere): tepe yüksekliği, menzil, tepedeki hız gibi SONUÇLAR verilir; ilk hız, açı, yatay hız, yükseklik istenir.
  const tmFig = (kind) => (v, f) => {
    if (kind === "kale" || kind === "fiskiye" || kind === "tas") { // yerden yere tam yörünge; R px, açı gerçek tan değerinden (ölçekli)
      const tq = kind === "fiskiye" ? 4 * v.H / v.R : v.vy / v.vx, Rp = Math.min(180, 440 / tq), Hp = Rp * tq / 4, yb = 50 + Hp;
      const s = f.svg(340, yb + 46), x0 = 110, o = { x0, yb, R: Rp, aci: Math.atan(tq) * 180 / Math.PI };
      if (kind === "kale") Object.assign(o, { vek: [{ t: 0, tur: "v", et: "v₀ = ?" }], olcuR: "R = " + f.$("R") + " m", olcuH: "H" });
      if (kind === "fiskiye") Object.assign(o, { olcuR: "R = " + f.$("R") + " m", olcuH: "H", adAci: "α" });
      if (kind === "tas") Object.assign(o, { vek: [{ t: 0, tur: "v", et: "v₀ = ?" }, { t: 0.5, tur: "v", et: "v = " + f.$("vt") + " m/s" }] });
      s.add(f.atisYorungesi(o));
      if (kind !== "tas") s.add(lg(f, 12, 18, "H = " + f.$("H") + " m"));
      if (kind === "fiskiye") s.add(f.rect(x0 - 6, yb - 6, 12, 6, "obj", 2), lg(f, 330, 18, "tan α = ?", "end"));
      if (kind === "tas") s.add(lg(f, 12, 18, FC(f, "tepeye çıkış süresi: ", "time to the top: ", "Steigzeit: ") + f.$("t") + " s"));
      return s;
    }
    if (kind === "pota") { // atış noktasından tepe noktasındaki pencereye (yarım yörünge, 50 px/m)
      const k = 50, t = Math.sqrt(v.dh / 5), vy = 10 * t, vx = v.d / t, yb = 196, Hk = 1.9 * k, x0 = 80, y0 = yb - 0.68 * Hk, s = f.svg(340, yb + 40), xh = x0 + k * v.d, yh = y0 - k * v.dh;
      s.add(f.zemin("plain", 8, 332, yb), f.kisi(x0 - 0.35 * Hk, yb, Hk, 1), yol(f, x0, y0, vx, vy, 0, t, k), f.dot(x0, y0, 3));
      s.add(f.rect(xh, 10, 14, yh - 14 - 10, "obj"), f.rect(xh, yh + 14, 14, yb - yh - 14, "obj"), f.line(xh - 6, yh + 14, xh + 20, yh + 14, "ln thick"));
      s.add(f.dashed(x0, y0, xh - 4, y0), f.dimV(xh + 30, yh, y0, "Δh = " + f.$("dh") + " m", false, true), f.dimH(x0, xh, yb + 18, "d = " + f.$("d") + " m", true, true));
      return s;
    }
    // yunus: su yüzeyinden su yüzeyine tam yörünge
    const tq = v.tq, Rp = 200, Hp = Rp * tq / 4, yb = 56 + Hp, x0 = 70, s = f.svg(340, yb + 48), vx = 1, vy = tq, T = 2 * vy / 10, k = Rp / (vx * T);
    s.add(f.su(8, 320, yb), yol(f, x0, yb, vx, vy, 0, T, k));
    s.add(f.dashed(x0, yb, x0 + 50, yb), f.path(`M ${x0 + 34} ${yb} A 34 34 0 0 0 ${x0 + 34 * Math.cos(Math.atan(tq))} ${yb - 34 * Math.sin(Math.atan(tq))}`, "thin"), f.text(x0 + 42, yb - 10, "α", { a: "start", cls: "mut", halo: true }));
    s.add(f.dimH(x0, x0 + Rp, yb + 22, "R = " + f.$("R") + " m", true, true), f.dashed(x0 + Rp / 2 - 30, yb - Hp, x0 + Rp / 2 + 30, yb - Hp), f.text(x0 + Rp / 2 + 36, yb - Hp, "H = ?", { a: "start", cls: "b", halo: true }));
    s.add(lg(f, 12, 18, "α = " + f.$("ang") + "°"));
    return s;
  };
  QB.add({
    id: "fiz11-atis-tepe-menzil-orta", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "atis-tepe-menzil", outcome: "FİZ.11.1.3", celdiriciIsaret: true,
    unit: "m/s",
    scenarios: [
      { // k1 futbol topu: H ve R → ilk hız
        vars: { c: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, vx: "pick(c, 8, 6, 16, 12, 9, 8, 15, 15, 20)", vy: "pick(c, 6, 8, 12, 16, 12, 15, 8, 20, 15)",
          H: "vy^2 / 20", R: "vx * vy / 5", T: "vy / 5", v0: "sqrt(vx^2 + vy^2)" },
        answer: "v0", decimals: 0, unit: "m/s",
        distractors: ["vy", "vx + vy", "sqrt(4 * vx^2 + vy^2)", "vx"],
        figure: tmFig("kale"),
        text: X((w) => w("Bir futbolcunun yerden vurduğu top, yerden en çok H = {H} m yükseğe çıkıp vurulduğu noktadan R = {R} m ötede yere düşüyor. Hava direnci önemsiz olduğuna göre topun ilk hızının büyüklüğü kaç m/s'dir? (g = 10 m/s²)",
          "A ball kicked from the ground by a footballer rises to a maximum height H = {H} m and lands R = {R} m from where it was kicked. Neglecting air resistance, what is the magnitude of the ball's initial velocity, in m/s? (g = 10 m/s²)",
          "Ein Ball, den ein Fußballspieler vom Boden aus schießt, steigt höchstens H = {H} m hoch und landet R = {R} m vom Abschusspunkt entfernt. Wie groß ist die Anfangsgeschwindigkeit des Balls, in m/s, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşey: tepede v<sub>y</sub> = 0, v<sub>0y</sub>² = 2·g·H → v<sub>0y</sub> = √(20·{H}) = {vy} m/s; uçuş süresi T = 2·v<sub>0y</sub>/g = {=T:2} s.",
            "Vertical: v<sub>y</sub> = 0 at the top, v<sub>0y</sub>² = 2·g·H → v<sub>0y</sub> = √(20·{H}) = {vy} m/s; time of flight T = 2·v<sub>0y</sub>/g = {=T:2} s.",
            "Senkrecht: im Scheitel v<sub>y</sub> = 0, v<sub>0y</sub>² = 2·g·H → v<sub>0y</sub> = √(20·{H}) = {vy} m/s; Flugzeit T = 2·v<sub>0y</sub>/g = {=T:2} s."),
          w("Yatay: v<sub>0x</sub> = R/T = {R}/{=T:2} = {vx} m/s. İlk hız: v<sub>0</sub> = √(v<sub>0x</sub>² + v<sub>0y</sub>²) = {=v0} m/s.",
            "Horizontal: v<sub>0x</sub> = R/T = {R}/{=T:2} = {vx} m/s. Initial speed: v<sub>0</sub> = √(v<sub>0x</sub>² + v<sub>0y</sub>²) = {=v0} m/s.",
            "Waagerecht: v<sub>0x</sub> = R/T = {R}/{=T:2} = {vx} m/s. Anfangsgeschwindigkeit: v<sub>0</sub> = √(v<sub>0x</sub>² + v<sub>0y</sub>²) = {=v0} m/s.")]),
      },
      { // k2 yere gömülü fıskiye: H ve R → çıkış açısının tanjantı
        vars: { H: { values: [0.6, 0.8, 1, 1.2, 1.5, 1.8, 2] }, R: { values: [1.2, 1.6, 2, 2.4, 3, 3.2, 4, 4.8, 6] }, tq: "4 * H / R" },
        where: ["tq >= 0.6", "tq <= 3", ex("tq", 2)],
        answer: "tq", decimals: 2, unit: "",
        distractors: ["2 * H / R", "H / R", "R / (4 * H)", "8 * H / R"],
        figure: tmFig("fiskiye"),
        text: X((w) => w("Bir parktaki zemine gömülü fıskiyeden eğik olarak fışkıran su, yerden en çok H = {H} m yükseğe çıkıyor ve fıskiyeden R = {R} m uzaktaki zemine düşüyor. Suyun fıskiyeden çıkış doğrultusunun yatayla yaptığı açı α ise tan α kaçtır? (Hava direnci önemsiz.)",
          "Water spurts obliquely from a fountain nozzle set into the ground in a park; it rises at most H = {H} m above the ground and lands R = {R} m from the nozzle. If the water leaves the nozzle at an angle α to the horizontal, what is tan α? (Neglect air resistance.)",
          "Aus einer im Boden eines Parks eingelassenen Fontänendüse spritzt Wasser schräg heraus; es steigt höchstens H = {H} m hoch und trifft R = {R} m von der Düse entfernt auf den Boden. Das Wasser verlässt die Düse unter dem Winkel α zur Waagerechten. Wie groß ist tan α? (Luftwiderstand vernachlässigbar.)")),
        steps: X((w) => [
          w("Tepeye çıkış süresi t₁ olsun. Düşeyde H = v<sub>0y</sub>·t₁/2 (ortalama hız), yatayda tepeye kadar R/2 = v<sub>0x</sub>·t₁.",
            "Let t₁ be the time to the top. Vertically H = v<sub>0y</sub>·t₁/2 (average velocity), horizontally up to the top R/2 = v<sub>0x</sub>·t₁.",
            "Sei t₁ die Steigzeit. Senkrecht H = v<sub>0y</sub>·t₁/2 (mittlere Geschwindigkeit), waagerecht bis zum Scheitel R/2 = v<sub>0x</sub>·t₁."),
          w("tan α = v<sub>0y</sub>/v<sub>0x</sub> = (2H/t₁)/(R/(2t₁)) = 4H/R = 4·{H}/{R} = {=tq:2}.",
            "tan α = v<sub>0y</sub>/v<sub>0x</sub> = (2H/t₁)/(R/(2t₁)) = 4H/R = 4·{H}/{R} = {=tq:2}.",
            "tan α = v<sub>0y</sub>/v<sub>0x</sub> = (2H/t₁)/(R/(2t₁)) = 4H/R = 4·{H}/{R} = {=tq:2}.")]),
      },
      { // k3 pencere: top pencereden yörüngenin tepesinde geçer → oradaki hız
        vars: { dh: { values: [0.45, 0.8, 1.25, 1.8] }, d: { values: [1.2, 1.6, 1.8, 2, 2.4, 2.8, 3, 3.2, 3.6] }, t: "sqrt(dh / 5)", vt: "d / t" },
        where: ["vt >= 3", "vt <= 12", ex("vt", 2)],
        answer: "vt", decimals: 2, unit: "m/s",
        distractors: ["d / (2 * t)", "sqrt(vt^2 + 100 * t^2)", "10 * t", "2 * d / t"],
        figure: tmFig("pota"),
        text: X((w) => w("Bir çocuk, elindeki topu evin duvarındaki açık pencereye yatayda d = {d} m uzaklıktan eğik olarak atıyor. Top, atıldığı noktanın Δh = {dh} m yukarısındaki pencere açıklığından tam yörüngesinin tepe noktasında geçiyor. Hava direnci önemsiz olduğuna göre top pencereden geçerken sürati kaç m/s'dir? (g = 10 m/s²)",
          "A child throws a ball obliquely towards an open window in the wall of a house from a horizontal distance d = {d} m. The ball passes through the window opening, Δh = {dh} m above the release point, exactly at the top of its path. Neglecting air resistance, what is the ball's speed, in m/s, as it passes through the window? (g = 10 m/s²)",
          "Ein Kind wirft einen Ball aus dem waagerechten Abstand d = {d} m schräg auf ein offenes Fenster in einer Hauswand. Der Ball fliegt Δh = {dh} m über dem Abwurfpunkt genau im Scheitel seiner Bahn durch die Fensteröffnung. Wie groß ist die Geschwindigkeit des Balls, in m/s, beim Durchgang durch das Fenster, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Tepede düşey hız sıfırdır; hareketi tersten düşünürsek top tepeden serbest düşer: Δh = ½·g·t² → t = √(2·{dh}/10) = {=t:2} s.",
            "At the top the vertical velocity is zero; run backwards, the motion is a free fall from the top: Δh = ½·g·t² → t = √(2·{dh}/10) = {=t:2} s.",
            "Im Scheitel ist die senkrechte Geschwindigkeit null; rückwärts betrachtet fällt der Ball frei vom Scheitel: Δh = ½·g·t² → t = √(2·{dh}/10) = {=t:2} s."),
          w("Tepede hız yalnız yataydır ve yatay hız sabittir: v = d/t = {d}/{=t:2} = {=vt:2} m/s.",
            "At the top the velocity is purely horizontal and the horizontal velocity is constant: v = d/t = {d}/{=t:2} = {=vt:2} m/s.",
            "Im Scheitel ist die Geschwindigkeit rein waagerecht, und die waagerechte Geschwindigkeit ist konstant: v = d/t = {d}/{=t:2} = {=vt:2} m/s.")]),
      },
      { // k4 yunus sıçraması: R ve açı → en büyük yükseklik
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 45)", tq: "pick(s, 0.75, 1)", R: { values: [2, 2.4, 3, 3.2, 4, 4.8, 5, 6] }, H: "R * tq / 4" },
        where: [ex("H", 2)],
        answer: "H", decimals: 2, unit: "m",
        distractors: ["R * tq / 2", "R * tq", "R / (4 * tq)", "R * tq / 8"],
        figure: tmFig("yunus"),
        text: X((w) => w("Bir yunus su yüzeyinden, yatayla α = {ang}° açı yapan doğrultuda sıçrayıp sıçradığı noktadan R = {R} m ötede yeniden suya giriyor. Yunusu noktasal cisim kabul edip hava direncini önemsemezsek yunus su yüzeyinden en çok kaç m yükselir? (tan {ang}° = {tq})",
          "A dolphin leaps from the water surface in a direction making an angle α = {ang}° with the horizontal and re-enters the water R = {R} m from where it left. Treating the dolphin as a point object and neglecting air resistance, what is its maximum height above the water surface, in m? (tan {ang}° = {tq})",
          "Ein Delfin springt von der Wasseroberfläche unter dem Winkel α = {ang}° zur Waagerechten ab und taucht R = {R} m vom Absprungpunkt entfernt wieder ein. Wie hoch steigt der Delfin höchstens über die Wasseroberfläche, in m, wenn man ihn als Massenpunkt betrachtet und den Luftwiderstand vernachlässigt? (tan {ang}° = {tq})")),
        steps: X((w) => [
          w("Uçuş süresi T = 2·v<sub>0y</sub>/g olduğundan R = v<sub>0x</sub>·T = 2·v<sub>0x</sub>·v<sub>0y</sub>/g; en büyük yükseklik H = v<sub>0y</sub>²/(2g).",
            "Since the time of flight is T = 2·v<sub>0y</sub>/g, R = v<sub>0x</sub>·T = 2·v<sub>0x</sub>·v<sub>0y</sub>/g; maximum height H = v<sub>0y</sub>²/(2g).",
            "Da die Flugzeit T = 2·v<sub>0y</sub>/g ist, gilt R = v<sub>0x</sub>·T = 2·v<sub>0x</sub>·v<sub>0y</sub>/g; Gipfelhöhe H = v<sub>0y</sub>²/(2g)."),
          w("Oranlarsak H/R = v<sub>0y</sub>/(4·v<sub>0x</sub>) = tan α/4 → H = {R}·{tq}/4 = {=H:2} m.",
            "Taking the ratio, H/R = v<sub>0y</sub>/(4·v<sub>0x</sub>) = tan α/4 → H = {R}·{tq}/4 = {=H:2} m.",
            "Das Verhältnis ergibt H/R = v<sub>0y</sub>/(4·v<sub>0x</sub>) = tan α/4 → H = {R}·{tq}/4 = {=H:2} m.")]),
      },
      { // k5 taş: tepeye çıkış süresi ve tepedeki sürat → atılma sürati
        vars: { c: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] }, vt: "pick(c, 3, 5, 6, 7.5, 7.5, 8, 8, 9, 12, 12, 12, 15, 16)", t: "pick(c, 0.4, 1.2, 0.8, 0.4, 1, 0.6, 1.5, 1.2, 0.5, 0.9, 1.6, 0.8, 1.2)",
          vx: "vt", vy: "10 * t", v0: "sqrt(vt^2 + 100 * t^2)" },
        answer: "v0", decimals: 1, unit: "m/s",
        distractors: ["vt + 10 * t", "10 * t", "sqrt(vt^2 + 400 * t^2)", "vt"],
        figure: tmFig("tas"),
        text: X((w) => w("Bir çocuğun yerden eğik olarak attığı taş, atıldıktan t = {t} s sonra yörüngesinin tepe noktasına ulaşıyor ve bu noktadaki sürati v = {vt} m/s oluyor. Hava direnci önemsiz olduğuna göre taşın atılma sürati kaç m/s'dir? (g = 10 m/s²)",
          "A stone thrown obliquely from the ground by a child reaches the top of its path t = {t} s after being thrown, and its speed there is v = {vt} m/s. Neglecting air resistance, with what speed, in m/s, was the stone thrown? (g = 10 m/s²)",
          "Ein Stein, den ein Kind schräg vom Boden aus wirft, erreicht t = {t} s nach dem Abwurf den Scheitel seiner Bahn und hat dort den Betrag v = {vt} m/s. Mit welcher Geschwindigkeit, in m/s, wurde der Stein geworfen, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Tepede düşey hız sıfır, hız yalnız yataydır: v<sub>0x</sub> = {vt} m/s. Düşeyde 0 = v<sub>0y</sub> − g·t → v<sub>0y</sub> = 10·{t} = {=vy:1} m/s.",
            "At the top the vertical velocity is zero and the velocity is purely horizontal: v<sub>0x</sub> = {vt} m/s. Vertically 0 = v<sub>0y</sub> − g·t → v<sub>0y</sub> = 10·{t} = {=vy:1} m/s.",
            "Im Scheitel ist die senkrechte Geschwindigkeit null, die Geschwindigkeit rein waagerecht: v<sub>0x</sub> = {vt} m/s. Senkrecht 0 = v<sub>0y</sub> − g·t → v<sub>0y</sub> = 10·{t} = {=vy:1} m/s."),
          w("v<sub>0</sub> = √(v<sub>0x</sub>² + v<sub>0y</sub>²) = √({vt}² + {=vy:1}²) = {=v0:1} m/s.",
            "v<sub>0</sub> = √(v<sub>0x</sub>² + v<sub>0y</sub>²) = √({vt}² + {=vy:1}²) = {=v0:1} m/s.",
            "v<sub>0</sub> = √(v<sub>0x</sub>² + v<sub>0y</sub>²) = √({vt}² + {=vy:1}²) = {=v0:1} m/s.")]),
      },
    ],
  });

  // ================= 2) atis-yatay-ters (11 orta, ters) =================
  // Yatay atış: çarpma hızı, belli andaki hız, çarpma açısı, düşüş ve uzaklık verilir → yükseklik, ilk hız, g (ters).
  const ytFig = (kind) => (v, f) => {
    if (kind === "masa" || kind === "gezegen") { // atisYorungesi ile ölçekli yatay atış (masa / kayalık)
      const xm = kind === "masa" ? v.v0 * Math.sqrt(v.h / 5) : v.x, k = Math.min(170 / xm, 120 / v.h), x0 = 120, yb = 36 + k * v.h, s = f.svg(340, yb + 50);
      const o = { x0, yb, R: k * xm, aci: 0, h0: k * v.h };
      if (kind === "masa") Object.assign(o, { masa: true, olcuH0: "h = ?", vek: [{ t: 0, tur: "v", et: "v₀ = " + f.$("v0") + " m/s" }], nokta: [{ t: 1, et: "v = " + f.$("v") + " m/s" }] });
      else Object.assign(o, { olcuH0: "h = " + f.$("h") + " m", olcuR: "x = " + f.$("x") + " m", vek: [{ t: 0, tur: "v", et: "v₀ = " + f.$("v0") + " m/s" }] });
      s.add(f.atisYorungesi(o));
      if (kind === "gezegen") s.add(lg(f, 330, 18, "g = ?", "end"));
      return s;
    }
    if (kind === "marti") { // martının bıraktığı kabuk: 0..t arası yörünge, t anındaki hız
      const vy = 10 * v.t, k = Math.min(190 / (v.vx * v.t), 110 / (5 * v.t * v.t)), x0 = 70, y0 = 46, s = f.svg(340, y0 + k * 5 * v.t * v.t + 80);
      const xp = x0 + k * v.vx * v.t, yp = y0 + k * 5 * v.t * v.t, L = 46 / Math.hypot(v.vx, vy);
      s.add(f.path(`M ${x0 - 14} ${y0 - 14} Q ${x0 - 7} ${y0 - 22} ${x0} ${y0 - 12} Q ${x0 + 7} ${y0 - 22} ${x0 + 14} ${y0 - 14}`, "ln"), f.arrow(x0 + 20, y0 - 16, x0 + 60, y0 - 16, "ln", 8), f.text(x0 + 66, y0 - 16, "?", { a: "start", cls: "b", halo: true }));
      s.add(yol(f, x0, y0, v.vx, 0, 0, v.t, k), f.dot(x0, y0, 3), f.dot(xp, yp, 3.5), f.arrow(xp, yp, xp + L * v.vx, yp + L * vy, "ln", 8), f.text(xp + L * v.vx + 6, yp + L * vy + 4, "v = " + f.$("v") + " m/s", { a: "start", cls: "b", halo: true }));
      s.add(f.text(xp - 8, yp + 4, "t = " + f.$("t") + " s", { a: "end", halo: true }), f.zemin("plain", 8, 332, yp + 64));
      return s;
    }
    if (kind === "hortum") { // duvar üstüne sabit hortum; su yere θ açısıyla çarpar
      const xm = 2 * v.h / v.tq, k = Math.min(190 / xm, 110 / v.h), x0 = 90, yb = 40 + k * v.h, y0 = yb - k * v.h, s = f.svg(340, yb + 46), vy = Math.sqrt(20 * v.h), v0 = vy / v.tq;
      const xe = x0 + k * xm, th = Math.atan(v.tq);
      s.add(f.zemin("plain", 8, 332, yb), f.duvar(x0, y0, yb, -1), f.rect(x0, y0 - 4, 12, 6, "obj", 2), yol(f, x0 + 12, y0 - 1, v0, 0, 0, vy / 10, k));
      s.add(f.arrow(x0 + 14, y0 - 16, x0 + 52, y0 - 16, "ln", 8), f.text(x0 + 58, y0 - 16, "v₀ = ?", { a: "start", cls: "b", halo: true }));
      s.add(f.path(`M ${xe + 12 - 30} ${yb} A 30 30 0 0 1 ${xe + 12 - 30 * Math.cos(th)} ${yb - 30 * Math.sin(th)}`, "thin"), f.text(xe + 12 - 40, yb - 10, "θ", { a: "end", cls: "mut", halo: true }));
      s.add(f.dimV(x0 - 30, y0, yb, "h = " + f.$("h") + " m", true, true), lg(f, 330, 18, "tan θ = " + f.$("tq"), "end"));
      return s;
    }
    // kayakçı: rampa ucundan yatay ayrılış, aşağıdaki düz piste iniş
    const k = Math.min(180 / v.x, 110 / v.h), x0 = 110, yb = 40 + k * v.h, y0 = yb - k * v.h, s = f.svg(340, yb + 46);
    s.add(f.zemin("kar", 8, 332, yb), f.poly([[20, yb], [20, y0 - 40], [x0 - 50, y0], [x0, y0], [x0, yb]], "obj"), yol(f, x0, y0, v.x / v.t, 0, 0, v.t, k), f.dot(x0, y0, 3));
    s.add(f.arrow(x0 + 4, y0 - 16, x0 + 44, y0 - 16, "ln", 8), f.text(x0 + 50, y0 - 16, "v₀ = ?", { a: "start", cls: "b", halo: true }));
    s.add(f.dimV(x0 + 14, y0, yb, "h = " + f.$("h") + " m", false, true), f.dimH(x0, x0 + k * v.x, yb + 20, "x = " + f.$("x") + " m", true, true));
    return s;
  };
  QB.add({
    id: "fiz11-atis-yatay-ters-orta", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "atis-yatay-ters", outcome: "FİZ.11.1.3", celdiriciIsaret: true,
    unit: "m/s",
    scenarios: [
      { // k1 masadan yuvarlanan bilye: v0 ve çarpma sürati → masa yüksekliği
        vars: { v0: { values: [1, 1.5, 2, 2.5, 3] }, v: { values: [4, 4.5, 5, 5.5] }, vy: "sqrt(v^2 - v0^2)", h: "(v^2 - v0^2) / 20" },
        where: ["h >= 0.6", "h <= 1.25", ex("h", 2)],
        answer: "h", decimals: 2, unit: "m",
        distractors: ["v^2 / 20", "(v - v0)^2 / 20", "(v^2 + v0^2) / 20", "(v^2 - v0^2) / 10"],
        figure: ytFig("masa"),
        text: X((w) => w("Yatay bir masanın üzerinde yuvarlanan bir bilye, masanın kenarından v₀ = {v0} m/s hızla yatay olarak ayrılıyor ve yere v = {v} m/s süratle çarpıyor. Hava direnci önemsiz olduğuna göre masanın yüksekliği kaç m'dir? (g = 10 m/s²)",
          "A marble rolling on a horizontal table leaves the edge horizontally with speed v₀ = {v0} m/s and hits the floor with speed v = {v} m/s. Neglecting air resistance, how high is the table, in m? (g = 10 m/s²)",
          "Eine Murmel rollt auf einem waagerechten Tisch, verlässt die Tischkante waagerecht mit v₀ = {v0} m/s und trifft mit dem Betrag v = {v} m/s auf den Boden. Wie hoch ist der Tisch, in m, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Yatay hız değişmez: v<sub>x</sub> = {v0} m/s. Çarpmada v² = v<sub>x</sub>² + v<sub>y</sub>² → v<sub>y</sub> = √({v}² − {v0}²) = {=vy:2} m/s.",
            "The horizontal velocity does not change: v<sub>x</sub> = {v0} m/s. At impact v² = v<sub>x</sub>² + v<sub>y</sub>² → v<sub>y</sub> = √({v}² − {v0}²) = {=vy:2} m/s.",
            "Die waagerechte Geschwindigkeit bleibt gleich: v<sub>x</sub> = {v0} m/s. Beim Aufprall v² = v<sub>x</sub>² + v<sub>y</sub>² → v<sub>y</sub> = √({v}² − {v0}²) = {=vy:2} m/s."),
          w("Düşeyde serbest düşme: v<sub>y</sub>² = 2·g·h → h = v<sub>y</sub>²/20 = {=h:2} m.",
            "Vertically it is free fall: v<sub>y</sub>² = 2·g·h → h = v<sub>y</sub>²/20 = {=h:2} m.",
            "Senkrecht freier Fall: v<sub>y</sub>² = 2·g·h → h = v<sub>y</sub>²/20 = {=h:2} m.")]),
      },
      { // k2 martının bıraktığı kabuk: t anındaki sürat → martının hızı
        vars: { c: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }, t: "pick(c, 0.6, 0.6, 0.8, 0.8, 0.9, 1, 1.2, 1.2, 1.2, 1.5, 2)", vx: "pick(c, 8, 4.5, 6, 15, 12, 7.5, 5, 9, 16, 8, 15)",
          v: "sqrt(vx^2 + 100 * t^2)", vy: "10 * t" },
        answer: "vx", decimals: 1, unit: "m/s",
        distractors: ["v - 10 * t", "sqrt(v^2 + 100 * t^2)", "10 * t", "sqrt(v^2 - 25 * t^2)"],
        figure: ytFig("marti"),
        text: X((w) => w("Yatay doğrultuda sabit hızla uçan bir martı, gagasındaki midye kabuğunu bırakıyor. Kabuk, bırakıldıktan t = {t} s sonra (henüz yere çarpmadan) yere göre v = {v} m/s süratle hareket ediyor. Hava direnci önemsiz olduğuna göre martının hızı kaç m/s'dir? (g = 10 m/s²)",
          "A seagull flying horizontally at constant speed drops the mussel shell held in its beak. t = {t} s after release (before hitting the ground), the shell moves at v = {v} m/s relative to the ground. Neglecting air resistance, what is the seagull's speed, in m/s? (g = 10 m/s²)",
          "Eine Möwe fliegt waagerecht mit konstanter Geschwindigkeit und lässt die Muschelschale in ihrem Schnabel fallen. t = {t} s nach dem Loslassen (noch vor dem Aufprall) bewegt sich die Schale mit v = {v} m/s relativ zum Boden. Wie schnell fliegt die Möwe, in m/s, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Kabuk bırakıldığı anda martının yatay hızına sahiptir ve bu hız değişmez. Düşey hız ise sıfırdan artar: v<sub>y</sub> = g·t = 10·{t} = {=vy:1} m/s.",
            "At release the shell has the seagull's horizontal velocity, which then stays constant. The vertical velocity grows from zero: v<sub>y</sub> = g·t = 10·{t} = {=vy:1} m/s.",
            "Beim Loslassen hat die Schale die waagerechte Geschwindigkeit der Möwe, die konstant bleibt. Die senkrechte Geschwindigkeit wächst von null an: v<sub>y</sub> = g·t = 10·{t} = {=vy:1} m/s."),
          w("v² = v<sub>x</sub>² + v<sub>y</sub>² → v<sub>x</sub> = √({v}² − {=vy:1}²) = {=vx:1} m/s (martının hızı).",
            "v² = v<sub>x</sub>² + v<sub>y</sub>² → v<sub>x</sub> = √({v}² − {=vy:1}²) = {=vx:1} m/s (the seagull's speed).",
            "v² = v<sub>x</sub>² + v<sub>y</sub>² → v<sub>x</sub> = √({v}² − {=vy:1}²) = {=vx:1} m/s (Geschwindigkeit der Möwe).")]),
      },
      { // k3 duvar üstündeki hortum: yükseklik ve çarpma açısı → çıkış hızı
        vars: { tq: { values: [0.5, 0.75, 1.25, 1.5, 2] }, h: { values: [0.45, 0.8, 1.25, 1.8] }, vy: "sqrt(20 * h)", v0: "vy / tq" },
        where: ["v0 >= 1.5", "v0 <= 12", ex("v0", 2)],
        answer: "v0", decimals: 2, unit: "m/s",
        distractors: ["vy * tq", "vy", "sqrt(10 * h) / tq", "sqrt(vy^2 + (vy / tq)^2)"],
        figure: ytFig("hortum"),
        text: X((w) => w("Yüksekliği h = {h} m olan bir bahçe duvarının üstüne yatay olarak sabitlenmiş hortumdan çıkan su, yere yatayla θ açısı yapacak biçimde çarpıyor (tan θ = {tq}). Hava direnci önemsiz olduğuna göre su hortumdan kaç m/s hızla çıkmaktadır? (g = 10 m/s²)",
          "Water from a hose fixed horizontally on top of a garden wall of height h = {h} m hits the ground at an angle θ to the horizontal (tan θ = {tq}). Neglecting air resistance, at what speed, in m/s, does the water leave the hose? (g = 10 m/s²)",
          "Aus einem Schlauch, der waagerecht auf einer h = {h} m hohen Gartenmauer befestigt ist, trifft das Wasser unter dem Winkel θ zur Waagerechten auf den Boden (tan θ = {tq}). Mit welcher Geschwindigkeit, in m/s, tritt das Wasser aus dem Schlauch aus, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşeyde serbest düşme: yere çarpmada v<sub>y</sub> = √(2·g·h) = √(20·{h}) = {=vy:2} m/s.",
            "Vertically it is free fall: at impact v<sub>y</sub> = √(2·g·h) = √(20·{h}) = {=vy:2} m/s.",
            "Senkrecht freier Fall: beim Aufprall v<sub>y</sub> = √(2·g·h) = √(20·{h}) = {=vy:2} m/s."),
          w("Çarpma açısı: tan θ = v<sub>y</sub>/v<sub>x</sub> ve v<sub>x</sub> = v<sub>0</sub> → v<sub>0</sub> = {=vy:2}/{tq} = {=v0:2} m/s.",
            "Impact angle: tan θ = v<sub>y</sub>/v<sub>x</sub> with v<sub>x</sub> = v<sub>0</sub> → v<sub>0</sub> = {=vy:2}/{tq} = {=v0:2} m/s.",
            "Aufprallwinkel: tan θ = v<sub>y</sub>/v<sub>x</sub> mit v<sub>x</sub> = v<sub>0</sub> → v<sub>0</sub> = {=vy:2}/{tq} = {=v0:2} m/s.")]),
      },
      { // k4 başka gezegende kayalıktan yatay atış: h, v0, x → g
        vars: { h: { values: [1.5, 2, 2.5, 3] }, v0: { values: [3, 4, 5, 6] }, x: { values: [2, 3, 4, 5, 6, 8] }, tt: "x / v0", gg: "2 * h * v0^2 / x^2" },
        where: ["gg >= 1", "gg <= 25", "abs(gg - 10) > 0.01", ex("gg", 2)],
        answer: "gg", decimals: 2, unit: "m/s²",
        distractors: ["h * v0^2 / x^2", "2 * h * v0 / x", "4 * h * v0^2 / x^2", "2 * h * v0^2 / x"],
        figure: ytFig("gezegen"),
        text: X((w) => w("Atmosferi olmayan bir gezegende bir astronot, h = {h} m yüksekliğindeki bir kayalığın kenarından bir taşı v₀ = {v0} m/s hızla yatay olarak atıyor. Taş, kayalığın dibinden yatayda x = {x} m uzağa düşüyor. Bu gezegendeki çekim ivmesi kaç m/s²'dir?",
          "On a planet without an atmosphere, an astronaut throws a stone horizontally with speed v₀ = {v0} m/s from the edge of a rock ledge of height h = {h} m. The stone lands a horizontal distance x = {x} m from the foot of the ledge. What is the gravitational acceleration on this planet, in m/s²?",
          "Auf einem Planeten ohne Atmosphäre wirft ein Astronaut einen Stein mit v₀ = {v0} m/s waagerecht von der Kante eines h = {h} m hohen Felsens. Der Stein landet im waagerechten Abstand x = {x} m vom Fuß des Felsens. Wie groß ist die Fallbeschleunigung auf diesem Planeten, in m/s²?")),
        steps: X((w) => [
          w("Yatayda sabit hız: uçuş süresi t = x/v<sub>0</sub> = {x}/{v0} = {=tt:2} s.",
            "Horizontally constant speed: time of flight t = x/v<sub>0</sub> = {x}/{v0} = {=tt:2} s.",
            "Waagerecht konstante Geschwindigkeit: Flugzeit t = x/v<sub>0</sub> = {x}/{v0} = {=tt:2} s."),
          w("Düşeyde h = ½·g·t² → g = 2h/t² = 2·{h}/{=tt:2}² = {=gg:2} m/s².",
            "Vertically h = ½·g·t² → g = 2h/t² = 2·{h}/{=tt:2}² = {=gg:2} m/s².",
            "Senkrecht h = ½·g·t² → g = 2h/t² = 2·{h}/{=tt:2}² = {=gg:2} m/s².")]),
      },
      { // k5 kayakçı rampadan yatay ayrılır: h ve x → ayrılma hızı
        vars: { t: { values: [1, 1.5, 2] }, x: { values: [12, 15, 18, 20, 24, 25, 30, 36, 40] }, h: "5 * t^2", v0: "x / t" },
        where: ["v0 >= 10", "v0 <= 30", "abs(x - 10 * t^2) > 0.1", ex("v0", 1)],
        answer: "v0", decimals: 1, unit: "m/s",
        distractors: ["x / (2 * t)", "x / sqrt(h / 10)", "sqrt(20 * h)", "x / sqrt(2 * h)"],
        figure: ytFig("kayak"),
        text: X((w) => w("Bir kayakçı, atlama rampasının ucundan yatay olarak ayrılıyor ve rampa ucunun h = {h} m aşağısındaki düz pistte, rampa ucundan yatayda x = {x} m ötede yere iniyor. Hava direnci önemsiz olduğuna göre kayakçının rampadan ayrılma hızı kaç m/s'dir? (g = 10 m/s²)",
          "A skier leaves the end of a jump ramp horizontally and lands on a flat slope h = {h} m below the ramp end, a horizontal distance x = {x} m from it. Neglecting air resistance, at what speed, in m/s, does the skier leave the ramp? (g = 10 m/s²)",
          "Ein Skifahrer verlässt das Ende einer Sprungschanze waagerecht und landet auf einer ebenen Piste h = {h} m unterhalb des Schanzenendes, im waagerechten Abstand x = {x} m davon. Mit welcher Geschwindigkeit, in m/s, verlässt er die Schanze, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşeyde serbest düşme: h = ½·g·t² → t = √(2·{h}/10) = {t} s.",
            "Vertically it is free fall: h = ½·g·t² → t = √(2·{h}/10) = {t} s.",
            "Senkrecht freier Fall: h = ½·g·t² → t = √(2·{h}/10) = {t} s."),
          w("Yatayda sabit hız: v<sub>0</sub> = x/t = {x}/{t} = {=v0:1} m/s.",
            "Horizontally constant speed: v<sub>0</sub> = x/t = {x}/{t} = {=v0:1} m/s.",
            "Waagerecht konstante Geschwindigkeit: v<sub>0</sub> = x/t = {x}/{t} = {=v0:1} m/s.")]),
      },
    ],
  });

  //@@KALIPLAR@@
})();
