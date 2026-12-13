// FİZİK · vektör (11. sınıf, Maarif 9 · FİZ.9.2.4) — K14 aile-37 (#63): 3 zor kalıp.
//   eğik vektörleri bileşenlerine ayırıp bileşkeyi bulma · bileşke ve bir vektör bilinirken eksik vektörü bulma ·
//   iki hareketlinin yer değiştirmelerinden aralarındaki uzaklık
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37.js) yeniden hesaplar. sin 37° = 0,6; cos 37° = 0,8.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const D2R = Math.PI / 180;

  // vekFig: fiziksel koordinatlarda (x doğu/sağ, y kuzey/yukarı) verilen vektörleri ölçekli çizer; çizim çerçeveye sığdırılır.
  //   o: {vek: [{x0, y0, dx, dy, et, yan (±1: etiket okun ortasında, hangi yanında), ustte (etiket ucun üstünde); ikisi de yoksa etiket ucun ötesinde}], ref: [[x0, y0, x1, y1]] (kesikli doğrultu),
  //       yay: [{x, y, a0, a1, et}] (açı yayı; derece, saat yönünün tersi), nokta: [{x, y, et, a}] (adlı nokta),
  //       pusula (true: sol üstte kuzey oku), ust (sağ üstte not), zeminY (fiziksel y: altta kıyı/zemin çizgisi), W, H}
  function vekFig(f, o) {
    const W = o.W || 340, H = o.H || 210, padX = 70, padY = 26, top = o.pusula || o.ust ? 30 : 0;
    const P = [];
    o.vek.forEach((q) => P.push([q.x0, q.y0], [q.x0 + q.dx, q.y0 + q.dy]));
    (o.ref || []).forEach((q) => P.push([q[0], q[1]], [q[2], q[3]]));
    if (o.zeminY !== undefined) P.push([P[0][0], o.zeminY]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 2 * padX) / Math.max(x1 - x0, 1e-9), (H - 2 * padY - top) / Math.max(y1 - y0, 1e-9));
    const ox = (W - (x1 - x0) * k) / 2, oy = top + (H - top - (y1 - y0) * k) / 2;
    const Xp = (x) => ox + (x - x0) * k, Yp = (y) => oy + (y1 - y) * k;
    const s = f.svg(W, H);
    if (o.zeminY !== undefined) s.add(f.ground(16, W - 16, Yp(o.zeminY)));
    (o.ref || []).forEach((q) => s.add(f.dashed(Xp(q[0]), Yp(q[1]), Xp(q[2]), Yp(q[3]))));
    (o.yay || []).forEach((y) => {
      const cx = Xp(y.x), cy = Yp(y.y), p = [];
      const kisa = Math.min(...o.vek.filter((q) => q.x0 === y.x && q.y0 === y.y).map((q) => Math.hypot(q.dx, q.dy) * k), 999), r = Math.max(12, Math.min(y.r || 26, 0.7 * kisa));
      for (let i = 0; i <= 16; i++) { const a = (y.a0 + ((y.a1 - y.a0) * i) / 16) * D2R; p.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
      const am = ((y.a0 + y.a1) / 2) * D2R;
      s.add(f.polyline(p, "thin"), f.text(cx + (r + 15) * Math.cos(am), cy - (r + 15) * Math.sin(am), y.et, { cls: "mut", halo: true, size: 11 }));
    });
    o.vek.forEach((q) => {
      const sx = Xp(q.x0), sy = Yp(q.y0), ex = Xp(q.x0 + q.dx), ey = Yp(q.y0 + q.dy), L = Math.hypot(ex - sx, ey - sy) || 1;
      const ux = (ex - sx) / L, uy = (ey - sy) / L;
      s.add(f.arrow(sx, sy, ex, ey, "acc", 8));
      if (q.yan) { // etiket okun ortasında, bir yanında
        const nx = uy * q.yan, ny = -ux * q.yan, mx = (sx + ex) / 2 + nx * 12, my = (sy + ey) / 2 + ny * 12;
        s.add(f.text(mx, my + (Math.abs(nx) < 0.35 ? ny * 6 : 0), q.et, { a: nx > 0.35 ? "start" : nx < -0.35 ? "end" : "middle", cls: "b", halo: true }));
      } else if (q.ustte) s.add(f.text(ex, ey - 14, q.et, { a: ux > 0.35 ? "start" : ux < -0.35 ? "end" : "middle", cls: "b", halo: true })); // ucun üstünde
      else s.add(f.text(ex + ux * 8, ey + uy * 8 + (Math.abs(ux) < 0.35 ? uy * 6 : 0), q.et, { a: ux > 0.35 ? "start" : ux < -0.35 ? "end" : "middle", cls: "b", halo: true })); // ucun ötesinde
    });
    (o.nokta || []).forEach((n) => s.add(f.dot(Xp(n.x), Yp(n.y), 3.5), n.et ? f.text(Xp(n.x) + (n.dx || 0), Yp(n.y) + (n.dy === undefined ? 14 : n.dy), n.et, { a: n.a || "middle", cls: "mut", halo: true }) : ""));
    if (o.pusula) s.add(f.arrow(18, 28, 18, 6, "ln", 6), f.text(28, 12, FC(f, "K", "N", "N"), { a: "start", cls: "mut" }));
    if (o.ust) s.add(f.text(W - 8, 12, o.ust, { a: "end", cls: "mut", halo: true }));
    return s;
  }
  const KUS = (f) => FC(f, "kuşbakışı", "top view", "Draufsicht");
  const S37 = (w) => w("(sin 37° = {=0.6}; cos 37° = {=0.8})", "(sin 37° = {=0.6}; cos 37° = {=0.8})", "(sin 37° = {=0.6}; cos 37° = {=0.8})");

  // ================= 1) vektor-egik-bilesen-bileske (11 zor): eğik vektörleri bileşenlerine ayır (1. adım), bileşenleri topla ve büyüklüğü bul (2. adım) =================
  QB.add({
    id: "fiz11-vektor-egik-bilesen-bileske-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "vektor-egik-bilesen-bileske", outcome: "FİZ.9.2.4",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 kızak köpekleri: iki kuvvet ileri doğrultunun iki yanında 37° (yatay düzlem)
        vars: { i: { values: [0, 1, 2, 3] }, a: "pick(i + 1, 2, 7, 7, 13)", b: "pick(i + 1, 7, 2, 13, 7)", s: { values: [2, 3, 4] }, F1: "5 * a * s", F2: "5 * b * s" },
        answer: "sqrt((0.8 * F1 + 0.8 * F2) ^ 2 + (0.6 * F1 - 0.6 * F2) ^ 2)", unit: "N", decimals: 0,
        distractors: ["F1 + F2", "sqrt(F1 ^ 2 + F2 ^ 2)", "sqrt((0.6 * F1 + 0.6 * F2) ^ 2 + (0.8 * F1 - 0.8 * F2) ^ 2)", "0.8 * F1 + 0.8 * F2 + abs(0.6 * F1 - 0.6 * F2)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: 0.8 * v.F1, dy: 0.6 * v.F1, et: "F₁ = " + f.n(v.F1) + " N" }, { x0: 0, y0: 0, dx: 0.8 * v.F2, dy: -0.6 * v.F2, et: "F₂ = " + f.n(v.F2) + " N" }],
          ref: [[0, 0, 0.95 * Math.max(v.F1, v.F2), 0]],
          yay: [{ x: 0, y: 0, a0: 0, a1: 37, et: "37°" }, { x: 0, y: 0, a0: -37, a1: 0, et: "37°" }],
          nokta: [{ x: 0, y: 0, et: FC(f, "kızak", "sled", "Schlitten"), dx: -8, dy: 0, a: "end" }], ust: KUS(f),
        }),
        text: X((w) => w("Karla kaplı düz bir yolda bir kızak iki köpekle çekiliyor. Köpeklerin halatları yatay olup kızağın ilerleme doğrultusunun iki yanında bu doğrultuyla 37°'lik açı yapıyor. Halatların kızağa uyguladığı kuvvetler F<sub>1</sub> = {F1} N ve F<sub>2</sub> = {F2} N'dur. Halat kuvvetlerinin bileşkesinin büyüklüğü kaç N'dur? " + S37(w),
          "A sled is pulled along a flat snowy track by two dogs. The dogs' ropes are horizontal and make an angle of 37° with the sled's direction of travel, one on each side. The rope forces on the sled are F<sub>1</sub> = {F1} N and F<sub>2</sub> = {F2} N. What is the magnitude of the resultant of the rope forces, in N? " + S37(w),
          "Ein Schlitten wird auf einer ebenen, verschneiten Strecke von zwei Hunden gezogen. Die Leinen sind waagerecht und schließen mit der Fahrtrichtung des Schlittens auf beiden Seiten je 37° ein. Die Leinenkräfte auf den Schlitten betragen F<sub>1</sub> = {F1} N und F<sub>2</sub> = {F2} N. Wie groß ist der Betrag der Resultierenden der Leinenkräfte, in N? " + S37(w))),
        steps: X((w) => [
          w("1. adım (bileşenlere ayırma): İlerleme doğrultusu x, ona dik doğrultu y olsun. R<sub>x</sub> = F<sub>1</sub>·cos 37° + F<sub>2</sub>·cos 37° = {=0.8*F1:1} + {=0.8*F2:1} = {=0.8*(F1+F2):1} N; R<sub>y</sub> = F<sub>1</sub>·sin 37° − F<sub>2</sub>·sin 37° = {=0.6*F1:1} − {=0.6*F2:1} = {=0.6*(F1-F2):1} N.",
            "Step 1 (resolve into components): let x be the direction of travel and y the perpendicular direction. R<sub>x</sub> = F<sub>1</sub>·cos 37° + F<sub>2</sub>·cos 37° = {=0.8*F1:1} + {=0.8*F2:1} = {=0.8*(F1+F2):1} N; R<sub>y</sub> = F<sub>1</sub>·sin 37° − F<sub>2</sub>·sin 37° = {=0.6*F1:1} − {=0.6*F2:1} = {=0.6*(F1-F2):1} N.",
            "Schritt 1 (Zerlegung in Komponenten): x sei die Fahrtrichtung, y die Richtung senkrecht dazu. R<sub>x</sub> = F<sub>1</sub>·cos 37° + F<sub>2</sub>·cos 37° = {=0.8*F1:1} + {=0.8*F2:1} = {=0.8*(F1+F2):1} N; R<sub>y</sub> = F<sub>1</sub>·sin 37° − F<sub>2</sub>·sin 37° = {=0.6*F1:1} − {=0.6*F2:1} = {=0.6*(F1-F2):1} N."),
          w("2. adım (bileşke): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=0.8*(F1+F2):1}² + {=0.6*(F1-F2):1}²) = {=sqrt((0.8*(F1+F2))^2+(0.6*(F1-F2))^2):1} N. Kuvvetler aynı doğrultuda olmadığından büyüklükler doğrudan toplanmaz.",
            "Step 2 (resultant): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=0.8*(F1+F2):1}² + {=0.6*(F1-F2):1}²) = {=sqrt((0.8*(F1+F2))^2+(0.6*(F1-F2))^2):1} N. The forces are not along the same line, so their magnitudes cannot simply be added.",
            "Schritt 2 (Resultierende): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=0.8*(F1+F2):1}² + {=0.6*(F1-F2):1}²) = {=sqrt((0.8*(F1+F2))^2+(0.6*(F1-F2))^2):1} N. Die Kräfte liegen nicht auf einer Geraden, ihre Beträge dürfen daher nicht einfach addiert werden.")]),
      },
      { // k2 uçak + rüzgâr: hız vektörleri; uçak doğuyla 37° (kuzeydoğu), rüzgâr batıya
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6] }, v: "pick(i + 1, 160, 240, 200, 175, 210, 180, 160)", u: "pick(i + 1, 18, 27, 70, 40, 48, 63, 56)" },
        answer: "sqrt((0.8 * v - u) ^ 2 + (0.6 * v) ^ 2)", unit: "km/h", decimals: 0,
        distractors: ["v - u", "sqrt(v ^ 2 + u ^ 2)", "sqrt((0.6 * v - u) ^ 2 + (0.8 * v) ^ 2)", "v + u"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: 0.8 * v.v, dy: 0.6 * v.v, et: "v = " + f.n(v.v) + " km/h" }, { x0: 0, y0: 0, dx: -v.u, dy: 0, et: "u = " + f.n(v.u) + " km/h", ustte: true }],
          ref: [[0, 0, 0.95 * v.v, 0]],
          yay: [{ x: 0, y: 0, a0: 0, a1: 37, et: "37°", r: 34 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "uçak", "plane", "Flugzeug"), dy: 16 }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("Küçük bir uçağın havaya göre hızı v = {v} km/h olup doğu doğrultusuyla 37° açı yapacak biçimde kuzeydoğuya yöneliktir. Bu sırada rüzgâr yere göre u = {u} km/h hızla batıya doğru esiyor. Uçağın yere göre sürati kaç km/h'tir? " + S37(w),
          "A small aircraft has a velocity v = {v} km/h relative to the air, pointing north-east at 37° to the east direction. Meanwhile the wind blows towards the west at u = {u} km/h relative to the ground. What is the aircraft's speed relative to the ground, in km/h? " + S37(w),
          "Ein Kleinflugzeug hat relativ zur Luft die Geschwindigkeit v = {v} km/h; sie zeigt nach Nordosten und schließt mit der Ostrichtung 37° ein. Gleichzeitig weht der Wind relativ zum Boden mit u = {u} km/h nach Westen. Wie groß ist die Geschwindigkeit des Flugzeugs relativ zum Boden, in km/h? " + S37(w))),
        steps: X((w) => [
          w("1. adım (bileşenler): Yere göre hız = havaya göre hız + rüzgâr hızı. Doğu bileşeni: v·cos 37° − u = {=0.8*v:1} − {u} = {=0.8*v-u:1} km/h; kuzey bileşeni: v·sin 37° = {=0.6*v:1} km/h (rüzgârın kuzey bileşeni yoktur).",
            "Step 1 (components): velocity relative to the ground = velocity relative to the air + wind velocity. East component: v·cos 37° − u = {=0.8*v:1} − {u} = {=0.8*v-u:1} km/h; north component: v·sin 37° = {=0.6*v:1} km/h (the wind has no north component).",
            "Schritt 1 (Komponenten): Geschwindigkeit relativ zum Boden = Geschwindigkeit relativ zur Luft + Windgeschwindigkeit. Ostkomponente: v·cos 37° − u = {=0.8*v:1} − {u} = {=0.8*v-u:1} km/h; Nordkomponente: v·sin 37° = {=0.6*v:1} km/h (der Wind hat keine Nordkomponente)."),
          w("2. adım (büyüklük): v<sub>yer</sub> = √({=0.8*v-u:1}² + {=0.6*v:1}²) = {=sqrt((0.8*v-u)^2+(0.6*v)^2):1} km/h.",
            "Step 2 (magnitude): v<sub>ground</sub> = √({=0.8*v-u:1}² + {=0.6*v:1}²) = {=sqrt((0.8*v-u)^2+(0.6*v)^2):1} km/h.",
            "Schritt 2 (Betrag): v<sub>Boden</sub> = √({=0.8*v-u:1}² + {=0.6*v:1}²) = {=sqrt((0.8*v-u)^2+(0.6*v)^2):1} km/h.")]),
      },
      { // k3 yelkenli: iki etap uç uca (yer değiştirme); 1. etap kuzeyle 37° (kuzeydoğu), 2. etap kuzey
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, L1: "pick(i + 1, 20, 25, 40, 15, 55, 35)", L2: "pick(i + 1, 19, 16, 13, 28, 12, 44)" },
        answer: "sqrt((0.6 * L1) ^ 2 + (0.8 * L1 + L2) ^ 2)", unit: "km", decimals: 0,
        distractors: ["L1 + L2", "sqrt(L1 ^ 2 + L2 ^ 2)", "sqrt((0.8 * L1) ^ 2 + (0.6 * L1 + L2) ^ 2)", "0.6 * L1 + 0.8 * L1 + L2"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: 0.6 * v.L1, dy: 0.8 * v.L1, et: f.n(v.L1) + " km", yan: -1 }, { x0: 0.6 * v.L1, y0: 0.8 * v.L1, dx: 0, dy: v.L2, et: f.n(v.L2) + " km", yan: -1 }],
          ref: [[0, 0, 0, 0.6 * v.L1]],
          yay: [{ x: 0, y: 0, a0: 53, a1: 90, et: "37°", r: 30 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "liman", "harbour", "Hafen"), dy: 14 }, { x: 0.6 * v.L1, y: 0.8 * v.L1 + v.L2, et: FC(f, "ada", "island", "Insel"), dx: -8, dy: 0, a: "end" }], pusula: true,
        }),
        text: X((w) => w("Bir yelkenli limandan çıkıp önce kuzey doğrultusuyla 37° açı yapacak biçimde kuzeydoğuya doğru {L1} km, ardından tam kuzeye doğru {L2} km düz rotalarla giderek bir adaya varıyor. Adanın limana olan uzaklığı (yelkenlinin yer değiştirmesinin büyüklüğü) kaç km'dir? " + S37(w),
          "A sailing boat leaves the harbour and travels in straight lines, first {L1} km north-east at 37° to the north direction, then {L2} km due north, reaching an island. How far is the island from the harbour (magnitude of the boat's displacement), in km? " + S37(w),
          "Ein Segelboot verlässt den Hafen und fährt auf geraden Kursen zuerst {L1} km nach Nordosten, unter 37° zur Nordrichtung, danach {L2} km genau nach Norden und erreicht eine Insel. Wie weit ist die Insel vom Hafen entfernt (Betrag der Verschiebung des Bootes), in km? " + S37(w))),
        steps: X((w) => [
          w("1. adım (bileşenler): 1. etap kuzeyle 37° yaptığından doğu bileşeni {L1}·sin 37° = {=0.6*L1:1} km, kuzey bileşeni {L1}·cos 37° = {=0.8*L1:1} km'dir. 2. etap yalnız kuzeye: toplam kuzey bileşeni {=0.8*L1:1} + {L2} = {=0.8*L1+L2:1} km, toplam doğu bileşeni {=0.6*L1:1} km.",
            "Step 1 (components): the first leg makes 37° with north, so its east component is {L1}·sin 37° = {=0.6*L1:1} km and its north component {L1}·cos 37° = {=0.8*L1:1} km. The second leg is due north: total north component {=0.8*L1:1} + {L2} = {=0.8*L1+L2:1} km, total east component {=0.6*L1:1} km.",
            "Schritt 1 (Komponenten): Die erste Etappe schließt mit Norden 37° ein, ihre Ostkomponente ist also {L1}·sin 37° = {=0.6*L1:1} km, ihre Nordkomponente {L1}·cos 37° = {=0.8*L1:1} km. Die zweite Etappe führt genau nach Norden: Nordkomponente gesamt {=0.8*L1:1} + {L2} = {=0.8*L1+L2:1} km, Ostkomponente gesamt {=0.6*L1:1} km."),
          w("2. adım (yer değiştirme): d = √({=0.6*L1:1}² + {=0.8*L1+L2:1}²) = {=sqrt((0.6*L1)^2+(0.8*L1+L2)^2):1} km. Bu, alınan yol olan {=L1+L2} km'den kısadır.",
            "Step 2 (displacement): d = √({=0.6*L1:1}² + {=0.8*L1+L2:1}²) = {=sqrt((0.6*L1)^2+(0.8*L1+L2)^2):1} km. This is shorter than the distance travelled, {=L1+L2} km.",
            "Schritt 2 (Verschiebung): d = √({=0.6*L1:1}² + {=0.8*L1+L2:1}²) = {=sqrt((0.6*L1)^2+(0.8*L1+L2)^2):1} km. Das ist kürzer als der zurückgelegte Weg von {=L1+L2} km.")]),
      },
      { // k4 masadaki halka, üç dinamometre: doğu, kuzeybatı (batıyla 37°), güney
        vars: { i: { values: [0, 1, 2, 3, 4] }, F1: "pick(i + 1, 80, 80, 60, 20, 40)", F2: "pick(i + 1, 25, 50, 25, 75, 100)", F3: "pick(i + 1, 60, 60, 90, 120, 30)" },
        answer: "sqrt((F1 - 0.8 * F2) ^ 2 + (0.6 * F2 - F3) ^ 2)", unit: "N", decimals: 0,
        distractors: ["F1 + F2 + F3", "sqrt(F1 ^ 2 + F3 ^ 2)", "sqrt((F1 - 0.6 * F2) ^ 2 + (0.8 * F2 - F3) ^ 2)", "abs(F1 - 0.8 * F2) + abs(0.6 * F2 - F3)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.F1, dy: 0, et: "F₁ = " + f.n(v.F1) + " N" }, { x0: 0, y0: 0, dx: -0.8 * v.F2, dy: 0.6 * v.F2, et: "F₂ = " + f.n(v.F2) + " N" }, { x0: 0, y0: 0, dx: 0, dy: -v.F3, et: "F₃ = " + f.n(v.F3) + " N" }],
          ref: [[0, 0, -0.95 * Math.max(0.8 * v.F2, 20), 0]],
          yay: [{ x: 0, y: 0, a0: 143, a1: 180, et: "37°", r: 30 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "halka", "ring", "Ring"), dx: -8, dy: 14, a: "end" }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("Yatay ve sürtünmesiz bir masa üzerindeki küçük bir halkaya üç dinamometreyle yatay kuvvetler uygulanıyor: doğuya F<sub>1</sub> = {F1} N, batı doğrultusuyla 37° açı yapacak biçimde kuzeybatıya F<sub>2</sub> = {F2} N ve güneye F<sub>3</sub> = {F3} N. Halkaya etki eden bileşke kuvvetin büyüklüğü kaç N'dur? " + S37(w),
          "Three spring balances exert horizontal forces on a small ring on a horizontal, frictionless table: F<sub>1</sub> = {F1} N towards the east, F<sub>2</sub> = {F2} N towards the north-west at 37° to the west direction, and F<sub>3</sub> = {F3} N towards the south. What is the magnitude of the resultant force on the ring, in N? " + S37(w),
          "Drei Federkraftmesser üben auf einen kleinen Ring auf einem waagerechten, reibungsfreien Tisch waagerechte Kräfte aus: F<sub>1</sub> = {F1} N nach Osten, F<sub>2</sub> = {F2} N nach Nordwesten unter 37° zur Westrichtung und F<sub>3</sub> = {F3} N nach Süden. Wie groß ist die resultierende Kraft auf den Ring, in N? " + S37(w))),
        steps: X((w) => [
          w("1. adım (bileşenler): F<sub>2</sub>'nin batı bileşeni {F2}·cos 37° = {=0.8*F2:1} N, kuzey bileşeni {F2}·sin 37° = {=0.6*F2:1} N. Doğu–batı: R<sub>x</sub> = {F1} − {=0.8*F2:1} = {=F1-0.8*F2:1} N; kuzey–güney: R<sub>y</sub> = {=0.6*F2:1} − {F3} = {=0.6*F2-F3:1} N (+ doğu ve kuzey).",
            "Step 1 (components): F<sub>2</sub> has a west component {F2}·cos 37° = {=0.8*F2:1} N and a north component {F2}·sin 37° = {=0.6*F2:1} N. East–west: R<sub>x</sub> = {F1} − {=0.8*F2:1} = {=F1-0.8*F2:1} N; north–south: R<sub>y</sub> = {=0.6*F2:1} − {F3} = {=0.6*F2-F3:1} N (east and north positive).",
            "Schritt 1 (Komponenten): F<sub>2</sub> hat die Westkomponente {F2}·cos 37° = {=0.8*F2:1} N und die Nordkomponente {F2}·sin 37° = {=0.6*F2:1} N. Ost–West: R<sub>x</sub> = {F1} − {=0.8*F2:1} = {=F1-0.8*F2:1} N; Nord–Süd: R<sub>y</sub> = {=0.6*F2:1} − {F3} = {=0.6*F2-F3:1} N (Osten und Norden positiv)."),
          w("2. adım (bileşke): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=F1-0.8*F2:1}² + {=0.6*F2-F3:1}²) = {=sqrt((F1-0.8*F2)^2+(0.6*F2-F3)^2):1} N.",
            "Step 2 (resultant): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=F1-0.8*F2:1}² + {=0.6*F2-F3:1}²) = {=sqrt((F1-0.8*F2)^2+(0.6*F2-F3)^2):1} N.",
            "Schritt 2 (Resultierende): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=F1-0.8*F2:1}² + {=0.6*F2-F3:1}²) = {=sqrt((F1-0.8*F2)^2+(0.6*F2-F3)^2):1} N.")]),
      },
      { // k5 akıntıya karşı eğik giden motorlu kayık: kıyıya göre (yere göre) hız
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6] }, al: "pick(i + 1, 53, 53, 53, 37, 37, 37, 37)", u: "pick(i + 1, 4, 8, 11, 7, 8, 11, 12)", v: "pick(i + 1, 15, 30, 30, 20, 35, 20, 25)",
          c: "if(al == 37, 0.8, 0.6)", sn: "if(al == 37, 0.6, 0.8)" },
        answer: "sqrt((u - c * v) ^ 2 + (sn * v) ^ 2)", unit: "km/h", decimals: 0,
        distractors: ["v - u", "sqrt(v ^ 2 + u ^ 2)", "sqrt((u - sn * v) ^ 2 + (c * v) ^ 2)", "v + u"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.u, dy: 0, et: "u = " + f.n(v.u) + " km/h" }, { x0: 0, y0: 0, dx: -v.c * v.v, dy: v.sn * v.v, et: "v = " + f.n(v.v) + " km/h" }],
          ref: [[0, 0, -0.9 * v.c * v.v, 0]], zeminY: -0.18 * v.v,
          yay: [{ x: 0, y: 0, a0: 180 - v.al, a1: 180, et: v.al + "°", r: 30 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "kayık", "boat", "Boot"), dx: 6, dy: 12, a: "start" }], ust: KUS(f),
        }),
        text: X((w) => w("Düz bir kıyı boyunca akan nehirde akıntının yere göre hızı u = {u} km/h'tir. Bir motorlu kayığın suya göre hızı v = {v} km/h olup akıntıya karşı yönde kıyıyla {al}° açı yapacak biçimde yöneltilmiştir. Kayığın kıyıya göre sürati kaç km/h'tir? " + S37(w),
          "In a river flowing along a straight bank the current has a velocity u = {u} km/h relative to the ground. A motorboat has a velocity v = {v} km/h relative to the water, directed against the current at {al}° to the bank. What is the boat's speed relative to the bank, in km/h? " + S37(w),
          "In einem Fluss mit geradem Ufer hat die Strömung relativ zum Boden die Geschwindigkeit u = {u} km/h. Ein Motorboot hat relativ zum Wasser die Geschwindigkeit v = {v} km/h; sie ist gegen die Strömung gerichtet und schließt mit dem Ufer {al}° ein. Wie groß ist die Geschwindigkeit des Bootes relativ zum Ufer, in km/h? " + S37(w))),
        steps: X((w) => [
          w("1. adım (bileşenler): Kayığın suya göre hızının kıyıya paralel bileşeni v·cos {al}° = {=c*v:1} km/h (akıntıya karşı), kıyıya dik bileşeni v·sin {al}° = {=sn*v:1} km/h. Akıntı yönü + alınırsa kıyıya paralel toplam: {u} − {=c*v:1} = {=u-c*v:1} km/h; dik bileşen {=sn*v:1} km/h.",
            "Step 1 (components): the boat's velocity relative to the water has a component parallel to the bank v·cos {al}° = {=c*v:1} km/h (against the current) and a component perpendicular to the bank v·sin {al}° = {=sn*v:1} km/h. Taking the current direction as positive, the total parallel component is {u} − {=c*v:1} = {=u-c*v:1} km/h; the perpendicular component is {=sn*v:1} km/h.",
            "Schritt 1 (Komponenten): Die Geschwindigkeit des Bootes relativ zum Wasser hat die uferparallele Komponente v·cos {al}° = {=c*v:1} km/h (gegen die Strömung) und die Komponente senkrecht zum Ufer v·sin {al}° = {=sn*v:1} km/h. Mit der Strömungsrichtung als positiv ist die parallele Gesamtkomponente {u} − {=c*v:1} = {=u-c*v:1} km/h, die senkrechte {=sn*v:1} km/h."),
          w("2. adım (büyüklük): v<sub>kıyı</sub> = √({=u-c*v:1}² + {=sn*v:1}²) = {=sqrt((u-c*v)^2+(sn*v)^2):1} km/h.",
            "Step 2 (magnitude): v<sub>bank</sub> = √({=u-c*v:1}² + {=sn*v:1}²) = {=sqrt((u-c*v)^2+(sn*v)^2):1} km/h.",
            "Schritt 2 (Betrag): v<sub>Ufer</sub> = √({=u-c*v:1}² + {=sn*v:1}²) = {=sqrt((u-c*v)^2+(sn*v)^2):1} km/h.")]),
      },
    ],
  });

  // ---------- ISKELET fiz11-vektor-eksik-vektor-zor (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz11-vektor-eksik-vektor-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-eksik-vektor",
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

  // ---------- ISKELET fiz11-vektor-iki-hareketli-uzaklik-zor (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz11-vektor-iki-hareketli-uzaklik-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-iki-hareketli-uzaklik",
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

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
