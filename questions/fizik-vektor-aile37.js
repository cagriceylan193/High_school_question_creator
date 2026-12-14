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
  //   o: {vek: [{x0, y0, dx, dy, et, yan (±1: etiket okun ortasında, hangi yanında), ustte (etiket ucun üstünde), cls (ok sınıfı; "ln": istenen vektör, ince); ikisi de yoksa etiket ucun ötesinde}], ref: [[x0, y0, x1, y1]] (kesikli doğrultu),
  //       yay: [{x, y, a0, a1, et}] (açı yayı; derece, saat yönünün tersi), nokta: [{x, y, et, a}] (adlı nokta),
  //       kesik: [{x0, y0, x1, y1, et, yan}] (adlı kesikli parça), olcu: [{x0, x1, y, et}] (yatay ölçü), pusula (true: sol üstte kuzey oku), ust (sağ üstte not), zeminY (fiziksel y: altta kıyı/zemin çizgisi), W, H}
  function vekFig(f, o) {
    const W = o.W || 340, H = o.H || 210, padX = 70, padY = 26, top = o.pusula || o.ust ? 30 : 0;
    const P = [];
    o.vek.forEach((q) => P.push([q.x0, q.y0], [q.x0 + q.dx, q.y0 + q.dy]));
    (o.ref || []).forEach((q) => P.push([q[0], q[1]], [q[2], q[3]]));
    (o.kesik || []).forEach((q) => P.push([q.x0, q.y0], [q.x1, q.y1]));
    if (o.zeminY !== undefined) P.push([P[0][0], o.zeminY]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 2 * padX) / Math.max(x1 - x0, 1e-9), (H - 2 * padY - top) / Math.max(y1 - y0, 1e-9));
    const ox = (W - (x1 - x0) * k) / 2, oy = top + (H - top - (y1 - y0) * k) / 2;
    const Xp = (x) => ox + (x - x0) * k, Yp = (y) => oy + (y1 - y) * k;
    const s = f.svg(W, H);
    if (o.zeminY !== undefined) s.add(f.ground(16, W - 16, Yp(o.zeminY)));
    (o.ref || []).forEach((q) => s.add(f.dashed(Xp(q[0]), Yp(q[1]), Xp(q[2]), Yp(q[3]))));
    (o.kesik || []).forEach((q) => { // adlı kesikli doğru parçası (ör. iki cisim arası uzaklık); etiket ortada, yan tarafta
      const sx = Xp(q.x0), sy = Yp(q.y0), ex = Xp(q.x1), ey = Yp(q.y1), L = Math.hypot(ex - sx, ey - sy) || 1, nx = ((ey - sy) / L) * (q.yan || 1), ny = (-(ex - sx) / L) * (q.yan || 1);
      s.add(f.dashed(sx, sy, ex, ey), f.text((sx + ex) / 2 + nx * 12, (sy + ey) / 2 + ny * 12, q.et, { a: nx > 0.35 ? "start" : nx < -0.35 ? "end" : "middle", halo: true }));
    });
    (o.olcu || []).forEach((q) => s.add(f.dimH(Xp(q.x0), Xp(q.x1), Yp(q.y) + 18, q.et, true, true))); // yatay ölçü (altında)
    (o.yay || []).forEach((y) => {
      const cx = Xp(y.x), cy = Yp(y.y), p = [];
      const kisa = Math.min(...o.vek.filter((q) => q.x0 === y.x && q.y0 === y.y).map((q) => Math.hypot(q.dx, q.dy) * k), 999), r = Math.max(12, Math.min(y.r || 26, 0.7 * kisa));
      for (let i = 0; i <= 16; i++) { const a = (y.a0 + ((y.a1 - y.a0) * i) / 16) * D2R; p.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
      const am = (y.etA != null ? y.etA : (y.a0 + y.a1) / 2) * D2R;   // etA: dar açıda etiket yayın dışına (yalnız yazı)
      s.add(f.polyline(p, "thin"), f.text(cx + (r + 15) * Math.cos(am), cy - (r + 15) * Math.sin(am), y.et, { cls: "mut", halo: true, size: 11 }));
    });
    o.vek.forEach((q) => {
      const sx = Xp(q.x0), sy = Yp(q.y0), ex = Xp(q.x0 + q.dx), ey = Yp(q.y0 + q.dy), L = Math.hypot(ex - sx, ey - sy) || 1;
      const ux = (ex - sx) / L, uy = (ey - sy) / L;
      s.add(f.arrow(sx, sy, ex, ey, q.cls || "acc", 8));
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

  // ================= 2) vektor-eksik-vektor (11 zor): bileşke (R) ve bir vektör (A) bilinirken eksik vektör B = R − A =================
  // 1. adım: R ve A'yı bileşenlerine ayır, B'nin bileşenleri = R'ninki − A'nınki; 2. adım: |B| = √(Bx² + By²). Şekilde B ince okla, "?" ile.
  const S53 = (w) => w("(sin 53° = {=0.8}; cos 53° = {=0.6})", "(sin 53° = {=0.8}; cos 53° = {=0.6})", "(sin 53° = {=0.8}; cos 53° = {=0.6})");
  const eksikSteps = (o) => X((w) => [
    w("1. adım (bileşenler): " + o.tr1, "Step 1 (components): " + o.en1, "Schritt 1 (Komponenten): " + o.de1),
    w("2. adım (büyüklük): " + o.ad + " = √(" + o.bx + "² + " + o.by + "²) = " + o.son + " " + o.u + ". Büyüklükler doğrudan çıkarılmaz; çıkarma bileşenlerle yapılır.",
      "Step 2 (magnitude): " + o.ad + " = √(" + o.bx + "² + " + o.by + "²) = " + o.son + " " + o.u + ". The magnitudes cannot simply be subtracted; the subtraction is done component by component.",
      "Schritt 2 (Betrag): " + o.ad + " = √(" + o.bx + "² + " + o.by + "²) = " + o.son + " " + o.u + ". Die Beträge dürfen nicht einfach subtrahiert werden; man subtrahiert komponentenweise."),
  ]);
  QB.add({
    id: "fiz11-vektor-eksik-vektor-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "vektor-eksik-vektor", outcome: "FİZ.9.2.4",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 dron: 1. uçuş doğuya, toplam yer değiştirme doğuyla 37° (kuzeydoğu); 2. uçuşun yer değiştirmesi
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, R: "pick(i + 1, 100, 100, 100, 125, 125, 60, 55, 40)", A: "pick(i + 1, 35, 55, 105, 60, 140, 125, 100, 50)" },
        answer: "sqrt((0.8 * R - A) ^ 2 + (0.6 * R) ^ 2)", unit: "m", decimals: 0,
        distractors: ["abs(R - A)", "R + A", "sqrt(R ^ 2 + A ^ 2)", "sqrt((0.6 * R - A) ^ 2 + (0.8 * R) ^ 2)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.A, dy: 0, et: f.n(v.A) + " m", yan: -1 }, { x0: 0, y0: 0, dx: 0.8 * v.R, dy: 0.6 * v.R, et: f.n(v.R) + " m", yan: 1 },
            { x0: v.A, y0: 0, dx: 0.8 * v.R - v.A, dy: 0.6 * v.R, et: "?", cls: "ln", yan: -1 }],
          yay: [{ x: 0, y: 0, a0: 0, a1: 37, et: "37°", r: 30 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "kalkış", "take-off", "Start"), dx: -8, dy: 0, a: "end" }, { x: 0.8 * v.R, y: 0.6 * v.R, et: FC(f, "iniş", "landing", "Landung"), dx: 0, dy: -14 }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("Bir dron kalkış noktasından önce doğuya doğru {A} m uçuyor, ardından yönünü değiştirip düz bir çizgi boyunca ikinci bir uçuş yaparak iniş noktasına konuyor. İniş noktası, kalkış noktasından {R} m uzakta ve kalkış noktasına göre doğu doğrultusuyla 37° açı yapan kuzeydoğu doğrultusundadır. Dronun ikinci uçuştaki yer değiştirmesinin büyüklüğü kaç m'dir? " + S37(w),
          "A drone first flies {A} m due east from its take-off point, then changes direction and makes a second straight flight to its landing point. The landing point is {R} m from the take-off point, in the north-east direction at 37° to the east direction. What is the magnitude of the drone's displacement during the second flight, in m? " + S37(w),
          "Eine Drohne fliegt vom Startpunkt zuerst {A} m nach Osten, ändert dann die Richtung und fliegt auf einer zweiten geraden Strecke zum Landepunkt. Der Landepunkt liegt {R} m vom Startpunkt entfernt in nordöstlicher Richtung, unter 37° zur Ostrichtung. Wie groß ist der Betrag der Verschiebung der Drohne beim zweiten Flug, in m? " + S37(w))),
        steps: eksikSteps({ ad: "|d<sub>2</sub>|", u: "m", bx: "{=0.8*R-A:1}", by: "{=0.6*R:1}", son: "{=sqrt((0.8*R-A)^2+(0.6*R)^2):1}",
          tr1: "Toplam yer değiştirme d = d<sub>1</sub> + d<sub>2</sub> → d<sub>2</sub> = d − d<sub>1</sub>. d'nin bileşenleri: doğu {R}·cos 37° = {=0.8*R:1} m, kuzey {R}·sin 37° = {=0.6*R:1} m. d<sub>1</sub> yalnız doğuya {A} m. d<sub>2</sub>: doğu {=0.8*R:1} − {A} = {=0.8*R-A:1} m, kuzey {=0.6*R:1} m.",
          en1: "Total displacement d = d<sub>1</sub> + d<sub>2</sub> → d<sub>2</sub> = d − d<sub>1</sub>. Components of d: east {R}·cos 37° = {=0.8*R:1} m, north {R}·sin 37° = {=0.6*R:1} m. d<sub>1</sub> is {A} m due east. d<sub>2</sub>: east {=0.8*R:1} − {A} = {=0.8*R-A:1} m, north {=0.6*R:1} m.",
          de1: "Gesamtverschiebung d = d<sub>1</sub> + d<sub>2</sub> → d<sub>2</sub> = d − d<sub>1</sub>. Komponenten von d: Osten {R}·cos 37° = {=0.8*R:1} m, Norden {R}·sin 37° = {=0.6*R:1} m. d<sub>1</sub> sind {A} m genau nach Osten. d<sub>2</sub>: Osten {=0.8*R:1} − {A} = {=0.8*R-A:1} m, Norden {=0.6*R:1} m." }),
      },
      { // k2 taşıma bandı üzerinde robot: yere göre hız ve bant hızı bilinir; robotun banda göre hızı
        vars: { i: { values: [0, 1, 2, 3] }, al: "pick(i + 1, 37, 53, 37, 53)", R: "pick(i + 1, 2, 1.5, 2.5, 3)", A: "pick(i + 1, 0.7, 0.4, 1.2, 1.1)", c: "if(al == 37, 0.8, 0.6)", sn: "if(al == 37, 0.6, 0.8)" },
        answer: "sqrt((c * R - A) ^ 2 + (sn * R) ^ 2)", unit: "m/s", decimals: 1,
        distractors: ["abs(R - A)", "R + A", "sqrt(R ^ 2 + A ^ 2)", "sqrt((sn * R - A) ^ 2 + (c * R) ^ 2)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.A, dy: 0, et: "u = " + f.n(v.A) + " m/s", yan: -1 }, { x0: 0, y0: 0, dx: v.c * v.R, dy: v.sn * v.R, et: "v = " + f.n(v.R) + " m/s", yan: 1 },
            { x0: v.A, y0: 0, dx: v.c * v.R - v.A, dy: v.sn * v.R, et: "?", cls: "ln", yan: -1 }],
          ref: [[v.A, 0, 1.0 * v.R, 0]],
          yay: [{ x: 0, y: 0, a0: 0, a1: v.al, et: v.al + "°", r: 30 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "robot", "robot", "Roboter"), dx: -8, dy: 0, a: "end" }], ust: KUS(f),
        }),
        text: X((w) => w("Bir fabrikada yatay bir taşıma bandı, yere göre u = {A} m/s hızla doğrusal hareket ediyor. Bandın üzerinde giden küçük bir robotun yere göre hızı v = {R} m/s olup bandın hareket yönüyle {al}° açı yapıyor. Robotun banda göre hızının büyüklüğü kaç m/s'dir? " + "{if:al == 37|(sin 37° = {=0.6}; cos 37° = {=0.8})|(sin 53° = {=0.8}; cos 53° = {=0.6})}",
          "In a factory a horizontal conveyor belt moves in a straight line at u = {A} m/s relative to the ground. A small robot moving on the belt has a velocity v = {R} m/s relative to the ground, at {al}° to the direction of motion of the belt. What is the magnitude of the robot's velocity relative to the belt, in m/s? " + "{if:al == 37|(sin 37° = {=0.6}; cos 37° = {=0.8})|(sin 53° = {=0.8}; cos 53° = {=0.6})}",
          "In einer Fabrik bewegt sich ein waagerechtes Förderband geradlinig mit u = {A} m/s relativ zum Boden. Ein kleiner Roboter auf dem Band hat relativ zum Boden die Geschwindigkeit v = {R} m/s, unter {al}° zur Bewegungsrichtung des Bandes. Wie groß ist die Geschwindigkeit des Roboters relativ zum Band, in m/s? " + "{if:al == 37|(sin 37° = {=0.6}; cos 37° = {=0.8})|(sin 53° = {=0.8}; cos 53° = {=0.6})}")),
        steps: eksikSteps({ ad: "|v<sub>bant</sub>|", u: "m/s", bx: "{=c*R-A:2}", by: "{=sn*R:2}", son: "{=sqrt((c*R-A)^2+(sn*R)^2):2}",
          tr1: "Yere göre hız = banda göre hız + bant hızı → banda göre hız = v − u. v'nin bileşenleri: bant yönünde {R}·cos {al}° = {=c*R:2} m/s, banda dik {R}·sin {al}° = {=sn*R:2} m/s. Banda göre hız: bant yönünde {=c*R:2} − {A} = {=c*R-A:2} m/s, dik bileşen {=sn*R:2} m/s.",
          en1: "Velocity relative to the ground = velocity relative to the belt + belt velocity → velocity relative to the belt = v − u. Components of v: along the belt {R}·cos {al}° = {=c*R:2} m/s, across the belt {R}·sin {al}° = {=sn*R:2} m/s. Relative to the belt: along {=c*R:2} − {A} = {=c*R-A:2} m/s, across {=sn*R:2} m/s.",
          de1: "Geschwindigkeit relativ zum Boden = Geschwindigkeit relativ zum Band + Bandgeschwindigkeit → relativ zum Band: v − u. Komponenten von v: in Bandrichtung {R}·cos {al}° = {=c*R:2} m/s, quer zum Band {R}·sin {al}° = {=sn*R:2} m/s. Relativ zum Band: längs {=c*R:2} − {A} = {=c*R-A:2} m/s, quer {=sn*R:2} m/s." }),
      },
      { // k3 iki römorkör: bileşke tam kuzeye, 1. römorkör kuzeyle 37° (kuzeydoğu); 2. römorkörün kuvveti
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, R: "pick(i + 1, 100, 100, 125, 150, 100, 125, 175, 75)", A: "pick(i + 1, 35, 80, 100, 120, 105, 60, 140, 60)" },
        answer: "sqrt((0.6 * A) ^ 2 + (R - 0.8 * A) ^ 2)", unit: "kN", decimals: 0,
        distractors: ["abs(R - A)", "R + A", "sqrt(R ^ 2 + A ^ 2)", "sqrt((0.8 * A) ^ 2 + (R - 0.6 * A) ^ 2)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: 0, dy: v.R, et: "R = " + f.n(v.R) + " kN", yan: 1 }, { x0: 0, y0: 0, dx: 0.6 * v.A, dy: 0.8 * v.A, et: "F₁ = " + f.n(v.A) + " kN" },
            { x0: 0.6 * v.A, y0: 0.8 * v.A, dx: -0.6 * v.A, dy: v.R - 0.8 * v.A, et: "F₂ = ?", cls: "ln", yan: -1 }],
          yay: [{ x: 0, y: 0, a0: 53, a1: 90, et: "37°", r: 30, etA: 106 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "gemi", "ship", "Schiff"), dy: 14 }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("Limana yanaşan bir gemiyi iki römorkör yatay halatlarla çekiyor. Birinci römorkörün kuvveti F<sub>1</sub> = {A} kN olup kuzey doğrultusuyla 37° açı yapacak biçimde kuzeydoğuya yöneliktir. İki römorkörün gemiye uyguladığı bileşke kuvvet tam kuzeye doğru ve büyüklüğü R = {R} kN'dur. İkinci römorkörün uyguladığı F<sub>2</sub> kuvvetinin büyüklüğü kaç kN'dur? " + S37(w),
          "Two tugboats pull a ship towards the harbour with horizontal ropes. The force of the first tug is F<sub>1</sub> = {A} kN, pointing north-east at 37° to the north direction. The resultant force of the two tugs on the ship points due north and has magnitude R = {R} kN. What is the magnitude of the force F<sub>2</sub> of the second tug, in kN? " + S37(w),
          "Zwei Schlepper ziehen ein Schiff mit waagerechten Seilen in den Hafen. Die Kraft des ersten Schleppers beträgt F<sub>1</sub> = {A} kN und zeigt nach Nordosten, unter 37° zur Nordrichtung. Die resultierende Kraft beider Schlepper auf das Schiff zeigt genau nach Norden und hat den Betrag R = {R} kN. Wie groß ist die Kraft F<sub>2</sub> des zweiten Schleppers, in kN? " + S37(w))),
        steps: eksikSteps({ ad: "F<sub>2</sub>", u: "kN", bx: "{=0.6*A:1}", by: "{=R-0.8*A:1}", son: "{=sqrt((0.6*A)^2+(R-0.8*A)^2):1}",
          tr1: "F<sub>2</sub> = R − F<sub>1</sub>. F<sub>1</sub>'in bileşenleri: doğu {A}·sin 37° = {=0.6*A:1} kN, kuzey {A}·cos 37° = {=0.8*A:1} kN. R yalnız kuzeye. F<sub>2</sub>: batıya {=0.6*A:1} kN (doğu bileşenini sıfırlamalı), kuzeye {R} − {=0.8*A:1} = {=R-0.8*A:1} kN.",
          en1: "F<sub>2</sub> = R − F<sub>1</sub>. Components of F<sub>1</sub>: east {A}·sin 37° = {=0.6*A:1} kN, north {A}·cos 37° = {=0.8*A:1} kN. R points due north. F<sub>2</sub>: {=0.6*A:1} kN west (it must cancel the east component) and {R} − {=0.8*A:1} = {=R-0.8*A:1} kN north.",
          de1: "F<sub>2</sub> = R − F<sub>1</sub>. Komponenten von F<sub>1</sub>: Osten {A}·sin 37° = {=0.6*A:1} kN, Norden {A}·cos 37° = {=0.8*A:1} kN. R zeigt genau nach Norden. F<sub>2</sub>: {=0.6*A:1} kN nach Westen (die Ostkomponente muss aufgehoben werden) und {R} − {=0.8*A:1} = {=R-0.8*A:1} kN nach Norden." }),
      },
      { // k4 buz üzerindeki sandık: 1. ip doğuya, bileşke doğuyla 53°; 2. ipin kuvveti
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, R: "pick(i + 1, 50, 60, 75, 90, 105, 45, 30, 70)", A: "pick(i + 1, 105, 100, 125, 150, 50, 75, 50, 75)" },
        answer: "sqrt((0.6 * R - A) ^ 2 + (0.8 * R) ^ 2)", unit: "N", decimals: 0,
        distractors: ["abs(R - A)", "R + A", "sqrt(R ^ 2 + A ^ 2)", "sqrt((0.8 * R - A) ^ 2 + (0.6 * R) ^ 2)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.A, dy: 0, et: "F₁ = " + f.n(v.A) + " N", yan: -1 }, { x0: 0, y0: 0, dx: 0.6 * v.R, dy: 0.8 * v.R, et: "R = " + f.n(v.R) + " N" },
            { x0: v.A, y0: 0, dx: 0.6 * v.R - v.A, dy: 0.8 * v.R, et: "F₂ = ?", cls: "ln", yan: -1 }],
          yay: [{ x: 0, y: 0, a0: 0, a1: 53, et: "53°", r: 26 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "sandık", "crate", "Kiste"), dx: -8, dy: 0, a: "end" }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("Donmuş bir göl üzerindeki sandık, iki ip ile yatay olarak çekiliyor. Birinci ip sandığı doğuya doğru F<sub>1</sub> = {A} N'luk kuvvetle çekiyor. Sandığın hareketinden, iki ipin uyguladığı bileşke kuvvetin büyüklüğünün R = {R} N olduğu ve doğu doğrultusuyla 53° açı yapacak biçimde kuzeydoğuya yöneldiği bulunuyor. İkinci ipin uyguladığı F<sub>2</sub> kuvvetinin büyüklüğü kaç N'dur? " + S53(w),
          "A crate on a frozen lake is pulled horizontally with two ropes. The first rope pulls the crate towards the east with a force F<sub>1</sub> = {A} N. From the motion of the crate it is found that the resultant force of the two ropes has magnitude R = {R} N and points north-east at 53° to the east direction. What is the magnitude of the force F<sub>2</sub> of the second rope, in N? " + S53(w),
          "Eine Kiste auf einem zugefrorenen See wird mit zwei Seilen waagerecht gezogen. Das erste Seil zieht die Kiste mit F<sub>1</sub> = {A} N nach Osten. Aus der Bewegung der Kiste ergibt sich, dass die resultierende Kraft der beiden Seile den Betrag R = {R} N hat und nach Nordosten zeigt, unter 53° zur Ostrichtung. Wie groß ist die Kraft F<sub>2</sub> des zweiten Seils, in N? " + S53(w))),
        steps: eksikSteps({ ad: "F<sub>2</sub>", u: "N", bx: "{=0.6*R-A:1}", by: "{=0.8*R:1}", son: "{=sqrt((0.6*R-A)^2+(0.8*R)^2):1}",
          tr1: "F<sub>2</sub> = R − F<sub>1</sub>. R'nin bileşenleri: doğu {R}·cos 53° = {=0.6*R:1} N, kuzey {R}·sin 53° = {=0.8*R:1} N. F<sub>1</sub> yalnız doğuya {A} N. F<sub>2</sub>: doğu {=0.6*R:1} − {A} = {=0.6*R-A:1} N (eksi: batıya), kuzey {=0.8*R:1} N.",
          en1: "F<sub>2</sub> = R − F<sub>1</sub>. Components of R: east {R}·cos 53° = {=0.6*R:1} N, north {R}·sin 53° = {=0.8*R:1} N. F<sub>1</sub> is {A} N due east. F<sub>2</sub>: east {=0.6*R:1} − {A} = {=0.6*R-A:1} N (negative: towards the west), north {=0.8*R:1} N.",
          de1: "F<sub>2</sub> = R − F<sub>1</sub>. Komponenten von R: Osten {R}·cos 53° = {=0.6*R:1} N, Norden {R}·sin 53° = {=0.8*R:1} N. F<sub>1</sub> sind {A} N genau nach Osten. F<sub>2</sub>: Osten {=0.6*R:1} − {A} = {=0.6*R-A:1} N (negativ: nach Westen), Norden {=0.8*R:1} N." }),
      },
      { // k5 kros kayakçısı: 1. bölüm güneydoğuya (doğuyla 37°), varış tam doğuda; 2. bölümün yer değiştirmesi
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, A: "pick(i + 1, 55, 80, 105, 110, 120, 125, 160, 175)", R: "pick(i + 1, 100, 100, 100, 200, 150, 140, 200, 240)" },
        answer: "sqrt((R - 0.8 * A) ^ 2 + (0.6 * A) ^ 2)", unit: "m", decimals: 0,
        distractors: ["abs(R - A)", "R + A", "sqrt(R ^ 2 + A ^ 2)", "sqrt((R - 0.6 * A) ^ 2 + (0.8 * A) ^ 2)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: 0.8 * v.A, dy: -0.6 * v.A, et: f.n(v.A) + " m", yan: -1 }, { x0: 0, y0: 0, dx: v.R, dy: 0, et: f.n(v.R) + " m", yan: 1 },
            { x0: 0.8 * v.A, y0: -0.6 * v.A, dx: v.R - 0.8 * v.A, dy: 0.6 * v.A, et: "?", cls: "ln", yan: -1 }],
          yay: [{ x: 0, y: 0, a0: -37, a1: 0, et: "37°", r: 30 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "başlangıç", "start", "Start"), dx: -8, dy: 0, a: "end" }, { x: v.R, y: 0, et: FC(f, "kulübe", "hut", "Hütte"), dx: 0, dy: -14 }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("Bir kros kayakçısı başlangıç noktasından önce doğu doğrultusuyla 37° açı yapacak biçimde güneydoğuya doğru {A} m düz bir iz boyunca kayıyor. Ardından yönünü değiştirip ikinci bir düz iz boyunca kayarak başlangıç noktasının {R} m tam doğusundaki kulübeye varıyor. Kayakçının ikinci izdeki yer değiştirmesinin büyüklüğü kaç m'dir? " + S37(w),
          "A cross-country skier first skis {A} m along a straight track towards the south-east, at 37° to the east direction. Then the skier changes direction and skis along a second straight track to a hut {R} m due east of the starting point. What is the magnitude of the skier's displacement on the second track, in m? " + S37(w),
          "Ein Langläufer fährt vom Startpunkt zuerst {A} m auf einer geraden Spur nach Südosten, unter 37° zur Ostrichtung. Danach ändert er die Richtung und fährt auf einer zweiten geraden Spur zu einer Hütte, die {R} m genau östlich des Startpunkts liegt. Wie groß ist der Betrag der Verschiebung auf der zweiten Spur, in m? " + S37(w))),
        steps: eksikSteps({ ad: "|d<sub>2</sub>|", u: "m", bx: "{=R-0.8*A:1}", by: "{=0.6*A:1}", son: "{=sqrt((R-0.8*A)^2+(0.6*A)^2):1}",
          tr1: "d<sub>2</sub> = d − d<sub>1</sub>. d<sub>1</sub>'in bileşenleri: doğu {A}·cos 37° = {=0.8*A:1} m, güney {A}·sin 37° = {=0.6*A:1} m. d yalnız doğuya {R} m. d<sub>2</sub>: doğu {R} − {=0.8*A:1} = {=R-0.8*A:1} m, kuzey {=0.6*A:1} m (güneye gidileni geri almalı).",
          en1: "d<sub>2</sub> = d − d<sub>1</sub>. Components of d<sub>1</sub>: east {A}·cos 37° = {=0.8*A:1} m, south {A}·sin 37° = {=0.6*A:1} m. d is {R} m due east. d<sub>2</sub>: east {R} − {=0.8*A:1} = {=R-0.8*A:1} m, north {=0.6*A:1} m (it must undo the southward part).",
          de1: "d<sub>2</sub> = d − d<sub>1</sub>. Komponenten von d<sub>1</sub>: Osten {A}·cos 37° = {=0.8*A:1} m, Süden {A}·sin 37° = {=0.6*A:1} m. d sind {R} m genau nach Osten. d<sub>2</sub>: Osten {R} − {=0.8*A:1} = {=R-0.8*A:1} m, Norden {=0.6*A:1} m (der Weg nach Süden muss ausgeglichen werden)." }),
      },
    ],
  });

  // ================= 3) vektor-iki-hareketli-uzaklik (11 zor): iki hareketlinin yer değiştirmeleri (1. adım) → aralarındaki uzaklık = fark vektörünün büyüklüğü (2. adım) =================
  const uzSteps = (tr1, en1, de1, tr2, en2, de2) => X((w) => [w("1. adım (yer değiştirmeler): " + tr1, "Step 1 (displacements): " + en1, "Schritt 1 (Verschiebungen): " + de1), w("2. adım (uzaklık): " + tr2, "Step 2 (distance): " + en2, "Schritt 2 (Abstand): " + de2)]);
  QB.add({
    id: "fiz11-vektor-iki-hareketli-uzaklik-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "vektor-iki-hareketli-uzaklik", outcome: "FİZ.9.2.4",
    unit: "km", decimals: 0,
    scenarios: [
      { // k1 aynı limandan aynı anda: biri doğuya, biri kuzeye
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6] }, vA: "pick(i + 1, 24, 32, 36, 20, 12, 40, 30)", vB: "pick(i + 1, 18, 24, 15, 21, 16, 9, 16)", t: { values: [1.5, 2, 3] } },
        answer: "t * sqrt(vA ^ 2 + vB ^ 2)", unit: "km", decimals: 0,
        distractors: ["t * (vA + vB)", "t * abs(vA - vB)", "sqrt(vA ^ 2 + vB ^ 2)", "t * max(vA, vB)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.vA, dy: 0, et: "A: " + f.n(v.vA) + " km/h", yan: -1 }, { x0: 0, y0: 0, dx: 0, dy: v.vB, et: "B: " + f.n(v.vB) + " km/h" }],
          nokta: [{ x: 0, y: 0, et: FC(f, "liman", "harbour", "Hafen"), dx: -8, dy: 0, a: "end" }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("A ve B gemileri aynı anda aynı limandan ayrılıyor. A gemisi doğuya doğru {vA} km/h, B gemisi kuzeye doğru {vB} km/h sabit hızla gidiyor. Limandan ayrıldıktan {t} saat sonra iki gemi arasındaki uzaklık kaç km olur?",
          "Ships A and B leave the same harbour at the same time. Ship A sails east at a constant {vA} km/h, ship B sails north at a constant {vB} km/h. How far apart are the two ships {t} hours after leaving the harbour, in km?",
          "Die Schiffe A und B verlassen gleichzeitig denselben Hafen. Schiff A fährt mit konstant {vA} km/h nach Osten, Schiff B mit konstant {vB} km/h nach Norden. Wie weit sind die beiden Schiffe {t} Stunden nach dem Auslaufen voneinander entfernt, in km?")),
        steps: uzSteps("A doğuya {vA}·{t} = {=vA*t:1} km, B kuzeye {vB}·{t} = {=vB*t:1} km yer değiştirir. Gemiler arasındaki konum vektörü d = d<sub>B</sub> − d<sub>A</sub>; iki yer değiştirme birbirine diktir.",
          "A is displaced {vA}·{t} = {=vA*t:1} km east, B {vB}·{t} = {=vB*t:1} km north. The vector from A to B is d = d<sub>B</sub> − d<sub>A</sub>; the two displacements are perpendicular.",
          "A wird um {vA}·{t} = {=vA*t:1} km nach Osten, B um {vB}·{t} = {=vB*t:1} km nach Norden verschoben. Der Vektor von A nach B ist d = d<sub>B</sub> − d<sub>A</sub>; die beiden Verschiebungen stehen senkrecht aufeinander.",
          "|d| = √({=vA*t:1}² + {=vB*t:1}²) = {=t*sqrt(vA^2+vB^2):1} km. Uzaklık, sürat farkı ya da toplamıyla değil, fark vektörünün büyüklüğüyle bulunur.",
          "|d| = √({=vA*t:1}² + {=vB*t:1}²) = {=t*sqrt(vA^2+vB^2):1} km. The distance is found from the magnitude of the difference vector, not from the difference or the sum of the speeds.",
          "|d| = √({=vA*t:1}² + {=vB*t:1}²) = {=t*sqrt(vA^2+vB^2):1} km. Der Abstand ergibt sich aus dem Betrag des Differenzvektors, nicht aus Differenz oder Summe der Geschwindigkeiten."),
      },
      { // k2 kavşak: A batıdan kavşağa yaklaşıyor (başlangıçta d0 uzakta), B kavşaktan kuzeye çıkıyor
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, d0: "pick(i + 1, 100, 100, 80, 100, 100, 80, 60, 100)", vA: "pick(i + 1, 20, 16, 16, 15, 20, 25, 20, 12)", vB: "pick(i + 1, 12, 12, 8, 12, 10, 12, 15, 16)", t: "pick(i + 1, 4, 4, 8, 5, 3, 5, 5, 3)" },
        answer: "sqrt((d0 - vA * t) ^ 2 + (vB * t) ^ 2)", unit: "m", decimals: 0,
        distractors: ["t * sqrt(vA ^ 2 + vB ^ 2)", "sqrt(d0 ^ 2 + (vB * t) ^ 2)", "abs(d0 - vA * t) + vB * t", "sqrt((d0 + vA * t) ^ 2 + (vB * t) ^ 2)"],
        figure: (v, f) => {
          const L = (0.45 * v.d0) / Math.max(v.vA, v.vB);
          return vekFig(f, {
            vek: [{ x0: -v.d0, y0: 0, dx: v.vA * L, dy: 0, et: f.n(v.vA) + " m/s", ustte: true }, { x0: 0, y0: 0, dx: 0, dy: v.vB * L, et: f.n(v.vB) + " m/s", yan: -1 }],
            ref: [[-1.15 * v.d0, 0, 0.3 * v.d0, 0], [0, -0.3 * v.d0, 0, 0.6 * v.d0]], olcu: [{ x0: -v.d0, x1: 0, y: 0, et: f.n(v.d0) + " m" }],
            nokta: [{ x: -v.d0, y: 0, et: "A", dx: 0, dy: -12 }, { x: 0, y: 0, et: "B", dx: 10, dy: 12, a: "start" }], pusula: true, ust: KUS(f), // B sağ altta: hız etiketine binmez
          });
        },
        text: X((w) => w("Batıdan doğuya giden A otomobili, bir kavşağa {d0} m uzaklıkta iken B otomobili kavşaktan kuzeye doğru hareket etmeye başlıyor. A, {vA} m/s; B, {vB} m/s sabit süratle düz yollarda gidiyor. Bu andan {t} s sonra iki otomobil arasındaki uzaklık kaç m olur? (Otomobiller nokta cisim kabul edilir.)",
          "Car A, travelling from west to east, is {d0} m from a junction when car B starts moving north from the junction. A moves at a constant {vA} m/s and B at a constant {vB} m/s on straight roads. How far apart are the two cars {t} s later, in m? (Treat the cars as point objects.)",
          "Das Auto A, das von Westen nach Osten fährt, ist {d0} m von einer Kreuzung entfernt, als Auto B an der Kreuzung losfährt, nach Norden. A fährt mit konstant {vA} m/s, B mit konstant {vB} m/s auf geraden Straßen. Wie weit sind die beiden Autos {t} s später voneinander entfernt, in m? (Die Autos gelten als Punktkörper.)")),
        steps: uzSteps("Kavşak başlangıç noktası olsun (doğu ve kuzey +). A'nın konumu: −{d0} + {vA}·{t} = {=vA*t-d0:1} m (doğu ekseninde); B'nin konumu: {vB}·{t} = {=vB*t:1} m (kuzey ekseninde).",
          "Take the junction as the origin (east and north positive). Position of A: −{d0} + {vA}·{t} = {=vA*t-d0:1} m (on the east axis); position of B: {vB}·{t} = {=vB*t:1} m (on the north axis).",
          "Die Kreuzung sei der Ursprung (Osten und Norden positiv). Ort von A: −{d0} + {vA}·{t} = {=vA*t-d0:1} m (auf der Ostachse); Ort von B: {vB}·{t} = {=vB*t:1} m (auf der Nordachse).",
          "A'dan B'ye vektörün bileşenleri {=d0-vA*t:1} m ve {=vB*t:1} m: d = √({=d0-vA*t:1}² + {=vB*t:1}²) = {=sqrt((d0-vA*t)^2+(vB*t)^2):1} m. A'nın başlangıç uzaklığı hesaba katılmalıdır.",
          "The vector from A to B has components {=d0-vA*t:1} m and {=vB*t:1} m: d = √({=d0-vA*t:1}² + {=vB*t:1}²) = {=sqrt((d0-vA*t)^2+(vB*t)^2):1} m. A's initial distance must be taken into account.",
          "Der Vektor von A nach B hat die Komponenten {=d0-vA*t:1} m und {=vB*t:1} m: d = √({=d0-vA*t:1}² + {=vB*t:1}²) = {=sqrt((d0-vA*t)^2+(vB*t)^2):1} m. Der Anfangsabstand von A muss berücksichtigt werden."),
      },
      { // k3 iki uçak aynı havalimanından, B gecikmeli kalkıyor: A doğuya, B güneye
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, vA: "pick(i + 1, 600, 400, 500, 800, 750, 600, 750, 400)", vB: "pick(i + 1, 500, 450, 750, 500, 600, 900, 800, 600)", T: "pick(i + 1, 2, 3, 2, 1.5, 1.5, 1, 1, 2)", dt: "pick(i + 1, 1, 1, 1, 0.5, 0.5, 0.5, 0.5, 1)" },
        answer: "sqrt((vA * T) ^ 2 + (vB * (T - dt)) ^ 2)", unit: "km", decimals: 0,
        distractors: ["T * sqrt(vA ^ 2 + vB ^ 2)", "vA * T + vB * (T - dt)", "sqrt((vA * (T - dt)) ^ 2 + (vB * T) ^ 2)", "(T - dt) * sqrt(vA ^ 2 + vB ^ 2)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.vA, dy: 0, et: "A: " + f.n(v.vA) + " km/h", yan: 1 }, { x0: 0, y0: 0, dx: 0, dy: -v.vB, et: "B: " + f.n(v.vB) + " km/h" }],
          nokta: [{ x: 0, y: 0, et: FC(f, "havalimanı", "airport", "Flughafen"), dx: -8, dy: 0, a: "end" }], pusula: true, ust: KUS(f),
        }),
        text: X((w) => w("A uçağı bir havalimanından kalkıp doğuya doğru {vA} km/h sabit hızla uçuyor. B uçağı aynı havalimanından A'dan {dt} saat sonra kalkıp güneye doğru {vB} km/h sabit hızla uçuyor. A'nın kalkışından {T} saat sonra iki uçak arasındaki yatay uzaklık kaç km olur? (Kalkış ve tırmanma süreleri önemsizdir.)",
          "Plane A takes off from an airport and flies east at a constant {vA} km/h. Plane B takes off from the same airport {dt} h after A and flies south at a constant {vB} km/h. What is the horizontal distance between the two planes {T} h after A took off, in km? (Take-off and climb times are negligible.)",
          "Flugzeug A startet von einem Flughafen und fliegt mit konstant {vA} km/h nach Osten. Flugzeug B startet {dt} h nach A vom selben Flughafen und fliegt mit konstant {vB} km/h nach Süden. Wie groß ist der waagerechte Abstand der beiden Flugzeuge {T} h nach dem Start von A, in km? (Start- und Steigzeiten sind vernachlässigbar.)")),
        steps: uzSteps("A {T} saat uçar: doğuya {vA}·{T} = {=vA*T:1} km. B yalnız {T} − {dt} = {=T-dt:1} saat uçar: güneye {vB}·{=T-dt:1} = {=vB*(T-dt):1} km.",
          "A flies for {T} h: {vA}·{T} = {=vA*T:1} km east. B flies for only {T} − {dt} = {=T-dt:1} h: {vB}·{=T-dt:1} = {=vB*(T-dt):1} km south.",
          "A fliegt {T} h: {vA}·{T} = {=vA*T:1} km nach Osten. B fliegt nur {T} − {dt} = {=T-dt:1} h: {vB}·{=T-dt:1} = {=vB*(T-dt):1} km nach Süden.",
          "Yer değiştirmeler dik olduğundan d = √({=vA*T:1}² + {=vB*(T-dt):1}²) = {=sqrt((vA*T)^2+(vB*(T-dt))^2):1} km.",
          "The displacements are perpendicular, so d = √({=vA*T:1}² + {=vB*(T-dt):1}²) = {=sqrt((vA*T)^2+(vB*(T-dt))^2):1} km.",
          "Die Verschiebungen stehen senkrecht aufeinander, also d = √({=vA*T:1}² + {=vB*(T-dt):1}²) = {=sqrt((vA*T)^2+(vB*(T-dt))^2):1} km."),
      },
      { // k4 iki bisikletli aynı noktadan, yolları arasında 120°
        vars: { i: { values: [0, 1, 2, 3, 4] }, a: "pick(i + 1, 15, 14, 10, 21, 25)", b: "pick(i + 1, 25, 16, 6, 24, 15)", t: { values: [0.5, 1, 1.5, 2] } },
        where: ["t * a <= 40", "t * b <= 40"],
        answer: "t * sqrt(a ^ 2 + b ^ 2 + a * b)", unit: "km", decimals: 0,
        distractors: ["t * (a + b)", "t * sqrt(a ^ 2 + b ^ 2)", "t * sqrt(a ^ 2 + b ^ 2 - a * b)", "t * abs(a - b)"],
        figure: (v, f) => vekFig(f, {
          vek: [{ x0: 0, y0: 0, dx: v.a, dy: 0, et: "A: " + f.n(v.a) + " km/h", yan: -1 }, { x0: 0, y0: 0, dx: -0.5 * v.b, dy: (Math.sqrt(3) / 2) * v.b, et: "B: " + f.n(v.b) + " km/h" }],
          yay: [{ x: 0, y: 0, a0: 0, a1: 120, et: "120°", r: 24 }],
          nokta: [{ x: 0, y: 0, et: FC(f, "çıkış", "start", "Start"), dx: -6, dy: 14, a: "end" }], ust: KUS(f), // sol altta: A etiketine binmez
        }),
        text: X((w) => w("İki bisikletli, düz bir arazide aynı noktadan aynı anda ayrılıp aralarında 120° açı bulunan iki düz yol boyunca gidiyor. A bisikletlisinin sabit sürati {a} km/h, B'ninki {b} km/h'tir. {t} saat sonra iki bisikletli arasındaki uzaklık kaç km olur? (cos 120° = −{=0.5})",
          "Two cyclists leave the same point at the same time on flat land and ride along two straight roads with an angle of 120° between them. Cyclist A rides at a constant {a} km/h, cyclist B at {b} km/h. How far apart are the two cyclists after {t} h, in km? (cos 120° = −{=0.5})",
          "Zwei Radfahrer starten gleichzeitig am selben Punkt in ebenem Gelände und fahren auf zwei geraden Wegen, die einen Winkel von 120° einschließen. A fährt mit konstant {a} km/h, B mit {b} km/h. Wie weit sind die beiden nach {t} h voneinander entfernt, in km? (cos 120° = −{=0.5})")),
        steps: uzSteps("A {a}·{t} = {=a*t:1} km, B {b}·{t} = {=b*t:1} km yol alır; iki yer değiştirme vektörü arasındaki açı 120°'dir.",
          "A covers {a}·{t} = {=a*t:1} km and B {b}·{t} = {=b*t:1} km; the angle between the two displacement vectors is 120°.",
          "A legt {a}·{t} = {=a*t:1} km und B {b}·{t} = {=b*t:1} km zurück; die beiden Verschiebungsvektoren schließen 120° ein.",
          "Fark vektörü için kosinüs teoremi: d² = {=a*t:1}² + {=b*t:1}² − 2·{=a*t:1}·{=b*t:1}·cos 120° = {=(a*t)^2+(b*t)^2+a*b*t*t:1} → d = {=t*sqrt(a^2+b^2+a*b):1} km.",
          "Law of cosines for the difference vector: d² = {=a*t:1}² + {=b*t:1}² − 2·{=a*t:1}·{=b*t:1}·cos 120° = {=(a*t)^2+(b*t)^2+a*b*t*t:1} → d = {=t*sqrt(a^2+b^2+a*b):1} km.",
          "Kosinussatz für den Differenzvektor: d² = {=a*t:1}² + {=b*t:1}² − 2·{=a*t:1}·{=b*t:1}·cos 120° = {=(a*t)^2+(b*t)^2+a*b*t*t:1} → d = {=t*sqrt(a^2+b^2+a*b):1} km."),
      },
      { // k5 ters soru (yandan görünüş): robot yerde yatay, dron düşey yükseliyor; uzaklık biliniyor → dronun sürati
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, vR: "pick(i + 1, 3, 4, 6, 4, 3, 1.5)", t: "pick(i + 1, 10, 5, 5, 10, 8, 10)", D: "pick(i + 1, 50, 25, 50, 50, 40, 25)" },
        answer: "sqrt(D ^ 2 - (vR * t) ^ 2) / t", unit: "m/s", decimals: 1,
        distractors: ["D / t", "D / t - vR", "sqrt(D ^ 2 + (vR * t) ^ 2) / t", "(D - vR * t) / t"],
        figure: (v, f) => {
          const h = Math.sqrt(v.D * v.D - Math.pow(v.vR * v.t, 2));
          return vekFig(f, {
            vek: [{ x0: 0, y0: 0, dx: v.vR * v.t, dy: 0, et: f.n(v.vR) + " m/s", yan: 1 }, { x0: 0, y0: 0, dx: 0, dy: h, et: "v = ?", yan: 1 }],
            kesik: [{ x0: v.vR * v.t, y0: 0, x1: 0, y1: h, et: "D = " + f.n(v.D) + " m", yan: -1 }], zeminY: -0.08 * v.D,
            nokta: [{ x: v.vR * v.t, y: 0, et: FC(f, "robot", "robot", "Roboter"), dx: 8, dy: -10, a: "start" }, { x: 0, y: h, et: FC(f, "dron", "drone", "Drohne"), dx: 10, dy: -6, a: "start" }],
            ust: "t = " + f.n(v.t) + " s",
          });
        },
        text: X((w) => w("Düz bir sahada aynı noktadan aynı anda harekete geçen bir dron düşey yukarı doğru sabit süratle yükselirken, yerdeki bir robot yatay doğrultuda {vR} m/s sabit süratle ilerliyor. {t} s sonra dron ile robot arasındaki uzaklık D = {D} m ölçülüyor. Dronun yükselme sürati kaç m/s'dir?",
          "On a flat field a drone and a robot start moving from the same point at the same time: the drone rises vertically at constant speed while the robot moves horizontally along the ground at a constant {vR} m/s. After {t} s the distance between the drone and the robot is measured as D = {D} m. What is the drone's rising speed, in m/s?",
          "Auf einem ebenen Platz starten eine Drohne und ein Roboter gleichzeitig am selben Punkt: Die Drohne steigt mit konstanter Geschwindigkeit senkrecht auf, der Roboter fährt mit konstant {vR} m/s waagerecht über den Boden. Nach {t} s wird der Abstand zwischen Drohne und Roboter zu D = {D} m gemessen. Wie groß ist die Steiggeschwindigkeit der Drohne, in m/s?")),
        steps: uzSteps("Robotun yer değiştirmesi {vR}·{t} = {=vR*t:1} m (yatay), dronunki h (düşey); ikisi diktir ve aralarındaki uzaklık bu dik üçgenin hipotenüsüdür: D² = {=vR*t:1}² + h².",
          "The robot's displacement is {vR}·{t} = {=vR*t:1} m (horizontal), the drone's is h (vertical); they are perpendicular, and the distance between them is the hypotenuse: D² = {=vR*t:1}² + h².",
          "Die Verschiebung des Roboters beträgt {vR}·{t} = {=vR*t:1} m (waagerecht), die der Drohne h (senkrecht); sie stehen senkrecht aufeinander, ihr Abstand ist die Hypotenuse: D² = {=vR*t:1}² + h².",
          "h = √({D}² − {=vR*t:1}²) = {=sqrt(D^2-(vR*t)^2):1} m → v = h / t = {=sqrt(D^2-(vR*t)^2):1} / {t} = {=sqrt(D^2-(vR*t)^2)/t:2} m/s.",
          "h = √({D}² − {=vR*t:1}²) = {=sqrt(D^2-(vR*t)^2):1} m → v = h / t = {=sqrt(D^2-(vR*t)^2):1} / {t} = {=sqrt(D^2-(vR*t)^2)/t:2} m/s.",
          "h = √({D}² − {=vR*t:1}²) = {=sqrt(D^2-(vR*t)^2):1} m → v = h / t = {=sqrt(D^2-(vR*t)^2):1} / {t} = {=sqrt(D^2-(vR*t)^2)/t:2} m/s."),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
