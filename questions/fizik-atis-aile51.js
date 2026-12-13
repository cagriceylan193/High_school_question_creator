// FİZİK · atış hareketleri (11. sınıf, açık uçlu ×4) — K14 (#116), aile51.
//   yazili-atis-yatay-hedef-hizi : yatay atışta ters soru — düşüş yüksekliği ve yatay uzaklıktan uçuş süresi, atış hızı, çarpma hızı
// Şekiller ölçeklidir (yatay ve düşey aynı px/m). Cevaplar kodla hesaplanır; tools/solvers-aile51.js zaman adımlarıyla bağımsız doğrular.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);
  const lg = (f, x, y, s, a = "start") => f.text(x, y, s, { a, cls: "mut", halo: true });
  // yatay atış yolu: (x0, ys)'den (x0 + R, ys + H)'e parabol (düşüş yatay uzaklığın karesiyle orantılı)
  const parab = (f, x0, ys, R, H) => { const p = []; for (let i = 0; i <= 60; i++) { const u = i / 60; p.push([x0 + R * u, ys + H * u * u]); } return f.polyline(p, "plot"); };
  const v0ok = (f, x, y) => f.arrow(x, y, x + 34, y, "acc", 8) + f.text(x + 40, y, "v₀", { a: "start", cls: "b", halo: true });

  // ================= 1) yatay atış: hedefe göre atış hızı =================
  const TT = "sqrt(2 * h / g)";
  QB.add({
    id: "yazili-atis-yatay-hedef-hizi", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "aile51-atis-yatay-hedef", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "s", answer: TT, decimals: 2,
        text: L3("Hareketlinin yatay çıktığı noktadan çarptığı noktaya kadar havada geçen süreyi bulunuz.", "Find the time spent in the air from the point where it leaves horizontally to the point of impact.", "Bestimme die Flugzeit vom waagerechten Abflugpunkt bis zum Auftreffpunkt."),
        partial: [{ points: 1, text: L3("Düşey hareketin serbest düşme olduğunu yazar: h = ½·g·t².", "States that the vertical motion is free fall: h = ½·g·t².", "Schreibt, dass die vertikale Bewegung ein freier Fall ist: h = ½·g·t².") }],
        solution: L3("Düşeyde ilk hız sıfır: {=h:2} = ½·{g}·t² → t = √(2·{=h:2} / {g}) = {=" + TT + ":2} s.", "No initial vertical velocity: {=h:2} = ½·{g}·t² → t = √(2·{=h:2} / {g}) = {=" + TT + ":2} s.", "Keine vertikale Anfangsgeschwindigkeit: {=h:2} = ½·{g}·t² → t = √(2·{=h:2} / {g}) = {=" + TT + ":2} s.") },
      { kind: "number", points: 3, unit: "m/s", answer: "x / " + TT, decimals: 2,
        text: L3("Hareketlinin yatay çıkış (atış) hızının büyüklüğünü bulunuz.", "Find the magnitude of the horizontal launch velocity.", "Bestimme den Betrag der waagerechten Abwurfgeschwindigkeit."),
        partial: [{ points: 1, text: L3("Yatayda hızın sabit olduğunu kullanır: x = v₀·t.", "Uses that the horizontal velocity is constant: x = v₀·t.", "Nutzt, dass die horizontale Geschwindigkeit konstant ist: x = v₀·t.") }],
        solution: L3("Yatayda ivme yok: v₀ = x / t = {x} / {=" + TT + ":2} = {=x/" + TT + ":2} m/s.", "No horizontal acceleration: v₀ = x / t = {x} / {=" + TT + ":2} = {=x/" + TT + ":2} m/s.", "Horizontal keine Beschleunigung: v₀ = x / t = {x} / {=" + TT + ":2} = {=x/" + TT + ":2} m/s.") },
      { kind: "number", points: 3, unit: "m/s", answer: "sqrt(x ^ 2 * g / (2 * h) + 2 * g * h)", decimals: 2,
        text: L3("Hareketlinin çarpma anındaki hızının büyüklüğünü bulunuz.", "Find the magnitude of its velocity at the moment of impact.", "Bestimme den Betrag der Geschwindigkeit im Moment des Auftreffens."),
        partial: [{ points: 1, text: L3("Çarpma anındaki düşey hızı bulur: v_y = g·t.", "Finds the vertical velocity at impact: v_y = g·t.", "Bestimmt die vertikale Geschwindigkeit beim Auftreffen: v_y = g·t.") }, { points: 1, text: L3("Bileşenleri birleştirir: v = √(v₀² + v_y²).", "Combines the components: v = √(v₀² + v_y²).", "Fasst die Komponenten zusammen: v = √(v₀² + v_y²).") }],
        solution: L3("v_y = g·t = {g}·{=" + TT + ":2} = {=g*" + TT + ":2} m/s; v = √(v₀² + v_y²) = √({=x/" + TT + ":2}² + {=g*" + TT + ":2}²) = {=sqrt(x^2*g/(2*h)+2*g*h):2} m/s.", "v_y = g·t = {g}·{=" + TT + ":2} = {=g*" + TT + ":2} m/s; v = √(v₀² + v_y²) = √({=x/" + TT + ":2}² + {=g*" + TT + ":2}²) = {=sqrt(x^2*g/(2*h)+2*g*h):2} m/s.", "v_y = g·t = {g}·{=" + TT + ":2} = {=g*" + TT + ":2} m/s; v = √(v₀² + v_y²) = √({=x/" + TT + ":2}² + {=g*" + TT + ":2}²) = {=sqrt(x^2*g/(2*h)+2*g*h):2} m/s.") },
      { kind: "text",
        text: L3("Düşüş yüksekliği aynı kalıp yatay uzaklık iki katına çıksaydı atış hızı ne olmalıydı? Yatay uzaklık aynı kalıp düşüş yüksekliği dört katına çıksaydı atış hızı nasıl değişirdi? Her iki durumu uçuş süresiyle ilişkilendirerek gerekçelendiriniz.", "What would the launch speed have to be if the drop height stayed the same but the horizontal distance doubled? How would the launch speed change if the horizontal distance stayed the same but the drop height became four times larger? Justify both cases using the flight time.", "Wie groß müsste die Abwurfgeschwindigkeit sein, wenn die Fallhöhe gleich bliebe, die horizontale Entfernung aber doppelt so groß wäre? Wie änderte sich die Abwurfgeschwindigkeit, wenn die horizontale Entfernung gleich bliebe, die Fallhöhe aber viermal so groß wäre? Begründe beide Fälle mit der Flugzeit."),
        model: L3("Uçuş süresi yalnız düşüş yüksekliğine bağlıdır: t = √(2h/g). Yükseklik aynıysa t = {=" + TT + ":2} s değişmez; iki kat yatay yolu aynı sürede almak için hız iki katına, 2·{=x/" + TT + ":2} = {=2*x/" + TT + ":2} m/s'ye çıkmalıdır. Yükseklik dört katına çıkarsa t, √4 = 2 katına ({=2*" + TT + ":2} s) çıkar; aynı yatay yolu iki kat sürede almak için hız yarıya, {=x/(2*" + TT + "):2} m/s'ye iner.", "The flight time depends only on the drop height: t = √(2h/g). If the height is unchanged, t = {=" + TT + ":2} s stays the same; to cover twice the horizontal distance in the same time the speed must double to 2·{=x/" + TT + ":2} = {=2*x/" + TT + ":2} m/s. If the height becomes four times larger, t becomes √4 = 2 times larger ({=2*" + TT + ":2} s); covering the same horizontal distance in twice the time needs half the speed, {=x/(2*" + TT + "):2} m/s.", "Die Flugzeit hängt nur von der Fallhöhe ab: t = √(2h/g). Bei gleicher Höhe bleibt t = {=" + TT + ":2} s; für die doppelte horizontale Strecke in gleicher Zeit muss die Geschwindigkeit doppelt so groß sein: 2·{=x/" + TT + ":2} = {=2*x/" + TT + ":2} m/s. Bei vierfacher Höhe wird t √4 = 2-mal so groß ({=2*" + TT + ":2} s); dieselbe Strecke in doppelter Zeit erfordert die halbe Geschwindigkeit, {=x/(2*" + TT + "):2} m/s."),
        rubric: [
          { points: 1, text: L3("Uçuş süresinin yalnız düşüş yüksekliğine bağlı olduğunu belirtir.", "States that the flight time depends only on the drop height.", "Nennt, dass die Flugzeit nur von der Fallhöhe abhängt.") },
          { points: 1, text: L3("İlk durumda hızın iki katına çıkması gerektiğini sayısıyla yazar.", "States with the number that the speed must double in the first case.", "Gibt mit Zahl an, dass sich die Geschwindigkeit im ersten Fall verdoppeln muss.") },
          { points: 1, text: L3("İkinci durumda sürenin 2 katına çıkıp hızın yarıya indiğini gerekçesiyle yazar.", "Explains that in the second case the time doubles and the speed halves.", "Erklärt, dass sich im zweiten Fall die Zeit verdoppelt und die Geschwindigkeit halbiert.") },
        ] },
    ],
    scenarios: [
      { // k1 bahçe hortumu: kişi hortumu yatay tutuyor, su çimene değiyor
        vars: { h: 1.25, g: 10, x: { values: [3, 3.5, 4, 4.5] } },
        figure: (v, f) => {
          const yb = 168, s = Math.min(180 / v.x, 110 / v.h), x0 = 130, ys = yb - s * v.h, R = s * v.x, H = s * v.h / 0.68, cx = x0 - 0.35 * H;
          const fig = f.svg(340, 206);
          fig.add(f.zemin("cimen", 14, 330, yb), f.kisi(cx, yb, H, 1),
            f.rect(x0 - 8, ys - 2.5, 10, 5, "obj"), parab(f, x0 + 2, ys, R - 2, s * v.h), v0ok(f, x0 + 2, ys - 16),
            f.dimV(cx - 36, ys, yb, nf(f, v.h) + " m", true, true), f.dashed(x0, ys + 4, x0, yb), f.dimH(x0, x0 + R, yb + 20, nf(f, v.x) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Bahçede bir kişi, su hortumunun ucunu yerden {h} m yükseklikte yatay doğrultuda tutuyor. Hortumdan yatay çıkan su, hortum ucunun tam altındaki noktadan yatay olarak {x} m uzakta çimene değiyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "In a garden a person holds the end of a hose horizontally {h} m above the ground. The water leaving the hose horizontally hits the grass {x} m horizontally from the point directly below the end of the hose. Ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Im Garten hält eine Person das Ende eines Wasserschlauchs {h} m über dem Boden waagerecht. Das waagerecht austretende Wasser trifft {x} m horizontal vom Punkt direkt unter dem Schlauchende entfernt auf den Rasen. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k2 laboratuvar: masadan yuvarlanan bilye, yerdeki karbon kâğıdında iz
        vars: { tt: { values: [0.3, 0.4] }, g: 10, h: "g * tt ^ 2 / 2", x: { values: [0.36, 0.48, 0.6] } },
        figure: (v, f) => {
          const yb = 170, s = Math.min(170 / v.x, 120 / v.h), x0 = 140, ys = yb - s * v.h, R = s * v.x;
          const fig = f.svg(340, 208);
          fig.add(f.zemin("parke", 14, 330, yb), f.rect(62, ys, x0 - 62, 6, "obj"), f.line(72, ys + 6, 72, yb, "ln thick"), f.line(x0 - 10, ys + 6, x0 - 10, yb, "ln thick"),
            f.circle(x0 - 6, ys - 6, 6), parab(f, x0, ys - 6, R, s * v.h + 6), v0ok(f, x0 + 4, ys - 24),
            f.rect(x0 + R - 16, yb - 2, 32, 2, "obj"),
            f.dimV(48, ys, yb, nf(f, v.h) + " m", true, true), f.dashed(x0, ys + 6, x0, yb), f.dimH(x0, x0 + R, yb + 22, nf(f, v.x) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Bir laboratuvar deneyinde, yüksekliği {h} m olan masanın üstünde yuvarlanan bir bilye masanın kenarından yatay olarak çıkıyor. Bilye, masa kenarının tam altındaki noktadan {x} m uzağa yerleştirilmiş karbon kâğıdının üzerine düşerek iz bırakıyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "In a laboratory experiment a marble rolling on a table of height {h} m leaves the edge of the table horizontally. It lands on a sheet of carbon paper placed {x} m from the point directly below the table edge and leaves a mark. Ignoring air resistance and taking g = {g} m/s², answer the following questions.", "In einem Laborversuch rollt eine Murmel auf einem {h} m hohen Tisch und verlässt die Tischkante waagerecht. Sie landet auf einem Kohlepapier, das {x} m vom Punkt direkt unter der Tischkante entfernt liegt, und hinterlässt eine Spur. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k3 tenis topu makinesi: top karşıdaki duvara, çıkış hizasının altında çarpıyor
        vars: { tt: { values: [0.4, 0.5] }, g: 10, h: "g * tt ^ 2 / 2", dc: "100 * h", x: { values: [8, 10, 12] } },
        figure: (v, f) => {
          const yb = 120, s = 186 / v.x, x0 = 80, ys = yb - s * 1.6, R = s * v.x, xw = x0 + R;
          const fig = f.svg(340, 150);
          fig.add(f.zemin("plain", 14, xw, yb), f.rect(x0 - 30, ys - 8, 30, 16, "obj", 3), f.line(x0 - 22, ys + 8, x0 - 22, yb, "ln thick"), f.line(x0 - 8, ys + 8, x0 - 8, yb, "ln thick"),
            f.duvar(xw, 14, yb, 1), parab(f, x0, ys, R, s * v.h), f.circle(xw - 4, ys + s * v.h, 4), v0ok(f, x0 + 2, ys - 14),
            f.dashed(x0, ys, xw + 26, ys), f.dimV(xw + 22, ys, ys + s * v.h, "", false, true), f.text(xw + 30, ys + s * v.h / 2, nf(f, v.dc) + " cm", { a: "start", cls: "mut", halo: true }), f.dimV(x0 - 44, ys, yb, "", true, true), f.text(x0 - 62, (ys + yb) / 2, nf(f, 1.6) + " m", { a: "end", cls: "mut", halo: true }),
            f.dimH(x0, xw, yb + 16, nf(f, v.x) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Bir tenis topu fırlatma makinesinin ağzı yerden 1,6 m yüksekliktedir. Makine topu yatay doğrultuda fırlatıyor; top, makinenin ağzından yatay olarak {x} m uzaktaki düşey duvara, çıkış noktasının {dc} cm altında çarpıyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "The mouth of a tennis-ball launching machine is 1.6 m above the ground. The machine launches a ball horizontally; the ball hits a vertical wall {x} m horizontally from the mouth, {dc} cm below the launch point. Ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Die Öffnung einer Tennisball-Wurfmaschine liegt 1,6 m über dem Boden. Die Maschine schießt einen Ball waagerecht ab; der Ball trifft eine senkrechte Wand, die horizontal {x} m von der Öffnung entfernt ist, {dc} cm unterhalb des Abwurfpunkts. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k4 kayakçı: yatay sıçrama ucundan çıkıp aşağıdaki düz alana iniyor
        vars: { tt: { values: [0.8, 1] }, g: 10, h: "g * tt ^ 2 / 2", x: { values: [12, 14, 16] } },
        figure: (v, f) => {
          const yb = 150, s = Math.min(200 / v.x, 120 / v.h), x0 = 104, ys = yb - s * v.h, R = s * v.x;
          const fig = f.svg(340, 200);
          fig.add(f.poly([[14, ys - 40], [x0, ys], [x0, yb], [14, yb]], "liq"), f.line(14, ys - 40, x0, ys, "liq-edge"), f.zemin("kar", x0, 330, yb),
            f.kisi(x0 - 8, ys - 1, 1.7 * s, 1), parab(f, x0, ys - 2, R, s * v.h + 2), v0ok(f, x0 + 4, ys - 34),
            f.dimV(x0 + 14, ys, yb, nf(f, v.h) + " m", false, true), f.dimH(x0, x0 + R, yb + 24, nf(f, v.x) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Bir kayakçı, kayak pistindeki atlama rampasının yatay ucundan yatay hızla havalanıyor ve rampa ucundan {h} m aşağıdaki düz alana, rampa ucunun tam altındaki noktadan yatay olarak {x} m ileride iniyor. Kayakçıyı noktasal kabul edip hava direncini önemsemeyerek ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "A skier takes off with a horizontal velocity from the horizontal lip of a jump on a ski slope and lands on a flat area {h} m below the lip, {x} m horizontally beyond the point directly below the lip. Treating the skier as a point, ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Ein Skifahrer hebt von der waagerechten Kante einer Sprungschanze mit waagerechter Geschwindigkeit ab und landet auf einer ebenen Fläche {h} m unter der Kante, horizontal {x} m hinter dem Punkt direkt unter der Kante. Betrachte den Skifahrer als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k5 şelale: dere suyu kaya kenarından yatay akarak havuza düşüyor
        vars: { tt: { values: [1.2, 1.5] }, g: 10, h: "g * tt ^ 2 / 2", x: { values: [3, 3.6, 4.5] } },
        figure: (v, f) => {
          const yb = 176, s = Math.min(160 / v.x, 140 / v.h), x0 = 150, ys = yb - s * v.h, R = s * v.x;
          const fig = f.svg(340, 234);
          fig.add(f.poly([[20, ys], [x0, ys], [x0 - 6, ys + 40], [x0 + 2, ys + 90], [x0 - 10, yb + 16], [20, yb + 16]], "obj"), f.su(24, x0 - 4, ys - 3),
            f.rect(x0 - 4, yb, 180, 16, "liq"), f.line(x0 - 4, yb, x0 + 176, yb, "liq-edge"),
            parab(f, x0, ys - 2, R, s * v.h + 2), v0ok(f, x0 + 4, ys - 18),
            f.dimV(x0 + R + 40, ys, yb, nf(f, v.h) + " m", false, true), f.dashed(x0 + 6, ys, x0 + R + 46, ys),
            f.dimH(x0, x0 + R, yb + 30, nf(f, v.x) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Bir derenin suyu, kayalık bir yamacın kenarından yatay doğrultuda akarak aşağıdaki havuza dökülüyor. Kaya kenarı havuzun su yüzeyinden {h} m yüksektedir ve su, kaya kenarının tam altındaki noktadan yatay olarak {x} m uzakta havuza çarpıyor. Hava direncini önemsemeyip g = {g} m/s² alarak suyun bir damlası için aşağıdaki soruları cevaplayınız.", "The water of a stream flows horizontally over the edge of a rocky slope and pours into a pool below. The rock edge is {h} m above the water surface of the pool, and the water hits the pool {x} m horizontally from the point directly below the edge. Ignoring air resistance and taking g = {g} m/s², answer the following questions for a drop of the water.", "Das Wasser eines Baches fließt waagerecht über die Kante eines felsigen Hangs und stürzt in ein Becken darunter. Die Felskante liegt {h} m über der Wasseroberfläche des Beckens, und das Wasser trifft horizontal {x} m vom Punkt direkt unter der Kante entfernt auf das Becken. Beantworte die folgenden Fragen für einen Wassertropfen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
    ],
  });

  // ================= 2) eğik atış: ölçülen menzil / uçuş süresi / tepe yüksekliğinden ilk hız =================
  // düz zeminde eğik atış yolu (yatay ve düşey aynı ölçek): R px menzil, a derece; açı yayı + v₀ oku
  const egikYol = (f, x0, yb, R, a, et) => {
    const ta = Math.tan(a * Math.PI / 180), p = [];
    for (let i = 0; i <= 60; i++) { const u = i / 60; p.push([x0 + R * u, yb - R * ta * u * (1 - u)]); }
    const c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180);
    return f.polyline(p, "plot") + f.dot(x0, yb, 3) + f.path(`M ${x0 + 24} ${yb} A 24 24 0 0 0 ${(x0 + 24 * c).toFixed(1)} ${(yb - 24 * sn).toFixed(1)}`, "thin") +
      f.text(x0 + 30, yb - 9, et, { a: "start", cls: "mut", halo: true }) +
      f.arrow(x0 - 16 * sn - 6 * c, yb - 16 * c + 6 * sn, x0 - 16 * sn + 34 * c, yb - 16 * c - 34 * sn, "acc", 8) +
      f.text(x0 - 26 * sn + 22 * c, yb - 26 * c - 22 * sn, "v₀", { a: "end", cls: "b", halo: true });
  };
  const VY = "vy", V0 = "vy / sn", VT = "vy * c / sn";
  const vyCoz = (tr) => tr ? "{if:mode == 0|R = 2·v₀ₓ·v₀ᵧ / g ve v₀ₓ = v₀ᵧ·cos {th}° / sin {th}° → v₀ᵧ = √(g·R·sin {th}° / (2·cos {th}°)) = √({g}·{R}·{sn} / (2·{c})) = {=vy:2} m/s|}{if:mode == 1|Çıkış ve iniş süreleri eşittir: T = 2·v₀ᵧ / g → v₀ᵧ = g·T / 2 = {g}·{T} / 2 = {=vy:2} m/s|}{if:mode == 2|Tepe noktasında düşey hız sıfırdır: v₀ᵧ² = 2·g·H → v₀ᵧ = √(2·{g}·{H}) = {=vy:2} m/s|}" : "";
  QB.add({
    id: "yazili-atis-egik-olcumden-hiz", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "aile51-atis-egik-olcum", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 3, unit: "m/s", answer: VY, decimals: 2,
        text: L3("Verilen ölçümü kullanarak ilk hızın düşey bileşeninin büyüklüğünü (v₀ᵧ) bulunuz.", "Using the given measurement, find the magnitude of the vertical component of the initial velocity (v₀ᵧ).", "Bestimme mithilfe der angegebenen Messung den Betrag der vertikalen Komponente der Anfangsgeschwindigkeit (v₀ᵧ)."),
        partial: [{ points: 1, text: L3("Ölçülen nicelikle v₀ᵧ arasındaki bağıntıyı doğru kurar (menzil, uçuş süresi ya da tepe yüksekliği).", "Sets up the correct relation between the measured quantity and v₀ᵧ (range, flight time or maximum height).", "Stellt die richtige Beziehung zwischen der Messgröße und v₀ᵧ auf (Weite, Flugzeit oder Gipfelhöhe).") }],
        solution: L3(vyCoz(1),
          "{if:mode == 0|R = 2·v₀ₓ·v₀ᵧ / g and v₀ₓ = v₀ᵧ·cos {th}° / sin {th}° → v₀ᵧ = √(g·R·sin {th}° / (2·cos {th}°)) = √({g}·{R}·{sn} / (2·{c})) = {=vy:2} m/s|}{if:mode == 1|Rise and fall times are equal: T = 2·v₀ᵧ / g → v₀ᵧ = g·T / 2 = {g}·{T} / 2 = {=vy:2} m/s|}{if:mode == 2|At the top the vertical velocity is zero: v₀ᵧ² = 2·g·H → v₀ᵧ = √(2·{g}·{H}) = {=vy:2} m/s|}",
          "{if:mode == 0|R = 2·v₀ₓ·v₀ᵧ / g und v₀ₓ = v₀ᵧ·cos {th}° / sin {th}° → v₀ᵧ = √(g·R·sin {th}° / (2·cos {th}°)) = √({g}·{R}·{sn} / (2·{c})) = {=vy:2} m/s|}{if:mode == 1|Steig- und Fallzeit sind gleich: T = 2·v₀ᵧ / g → v₀ᵧ = g·T / 2 = {g}·{T} / 2 = {=vy:2} m/s|}{if:mode == 2|Im Gipfelpunkt ist die vertikale Geschwindigkeit null: v₀ᵧ² = 2·g·H → v₀ᵧ = √(2·{g}·{H}) = {=vy:2} m/s|}") },
      { kind: "number", points: 2, unit: "m/s", answer: V0, decimals: 2,
        text: L3("İlk hızın büyüklüğünü (v₀) bulunuz.", "Find the magnitude of the initial velocity (v₀).", "Bestimme den Betrag der Anfangsgeschwindigkeit (v₀)."),
        partial: [{ points: 1, text: L3("v₀ᵧ = v₀·sin θ bağıntısını kullanır.", "Uses v₀ᵧ = v₀·sin θ.", "Nutzt v₀ᵧ = v₀·sin θ.") }],
        solution: L3("v₀ = v₀ᵧ / sin {th}° = {=vy:2} / sin {th}° = {=" + V0 + ":2} m/s", "v₀ = v₀ᵧ / sin {th}° = {=vy:2} / sin {th}° = {=" + V0 + ":2} m/s", "v₀ = v₀ᵧ / sin {th}° = {=vy:2} / sin {th}° = {=" + V0 + ":2} m/s") },
      { kind: "number", points: 2, unit: "m/s", answer: VT, decimals: 2,
        text: L3("Cismin yörüngesinin tepe noktasındaki hızının büyüklüğünü bulunuz.", "Find the speed of the object at the top of its trajectory.", "Bestimme den Betrag der Geschwindigkeit des Körpers im Gipfelpunkt der Bahn."),
        partial: [{ points: 1, text: L3("Tepe noktasında düşey bileşenin sıfır, yatay bileşenin değişmediğini belirtir.", "States that at the top the vertical component is zero and the horizontal component is unchanged.", "Nennt, dass im Gipfelpunkt die vertikale Komponente null und die horizontale unverändert ist.") }],
        solution: L3("Tepede v_y = 0, yatay bileşen sabit: v = v₀·cos {th}° = {=" + V0 + ":2}·cos {th}° = {=" + VT + ":2} m/s", "At the top v_y = 0 and the horizontal component is constant: v = v₀·cos {th}° = {=" + V0 + ":2}·cos {th}° = {=" + VT + ":2} m/s", "Im Gipfel ist v_y = 0, die horizontale Komponente konstant: v = v₀·cos {th}° = {=" + V0 + ":2}·cos {th}° = {=" + VT + ":2} m/s") },
      { kind: "text",
        text: L3("Bulduğunuz ilk hız büyüklüğü değişmeden atış açısı değiştirilirse, aynı yatay düzleme düşen cismin menzili en büyük hangi açıda olur ve bu en büyük menzil kaç metredir? Bu kurgudaki açının tümleri olan açıyla atılsaydı menzil ne olurdu? Gerekçelendiriniz.", "If the launch angle were changed while keeping the initial speed you found, at which angle would the range on the same horizontal level be largest, and how many metres would this maximum range be? What would the range be for the complementary angle of the angle in this situation? Justify.", "Wenn der Abwurfwinkel bei gleichem Anfangsbetrag der Geschwindigkeit geändert würde, bei welchem Winkel wäre die Weite auf derselben Höhe am größten und wie viele Meter betrüge sie? Wie groß wäre die Weite beim Komplementärwinkel des Winkels dieser Situation? Begründe."),
        model: L3("Aynı düzleme dönen atışta R = v₀²·sin 2θ / g'dir. sin 2θ en büyük (1) değerini θ = 45°'de alır; R<sub>max</sub> = v₀² / g = {=" + V0 + ":2}² / {g} = {=(" + V0 + ")^2/g:2} m. Bu atışta menzil {=2*vy*vy*c/(sn*g):2} m'dir. {if:th == 45|Açı zaten 45° olduğundan tümleri de 45°'dir ve menzil zaten en büyük değerdedir.|Tümler açı (90° − {th}°) için sin 2θ aynı kaldığından (sin(180° − 2θ) = sin 2θ) menzil yine {=2*vy*vy*c/(sn*g):2} m olur; yalnız tepe yüksekliği ve uçuş süresi değişir.}",
          "For a launch returning to the same level R = v₀²·sin 2θ / g. sin 2θ is largest (1) at θ = 45°: R<sub>max</sub> = v₀² / g = {=" + V0 + ":2}² / {g} = {=(" + V0 + ")^2/g:2} m. The range of this launch is {=2*vy*vy*c/(sn*g):2} m. {if:th == 45|The angle is already 45°, so its complement is also 45° and the range is already the maximum.|For the complementary angle (90° − {th}°) sin 2θ is the same (sin(180° − 2θ) = sin 2θ), so the range is again {=2*vy*vy*c/(sn*g):2} m; only the maximum height and the flight time change.}",
          "Bei Rückkehr auf dieselbe Höhe gilt R = v₀²·sin 2θ / g. sin 2θ ist bei θ = 45° am größten (1): R<sub>max</sub> = v₀² / g = {=" + V0 + ":2}² / {g} = {=(" + V0 + ")^2/g:2} m. Die Weite dieses Wurfs beträgt {=2*vy*vy*c/(sn*g):2} m. {if:th == 45|Der Winkel ist bereits 45°, also ist auch der Komplementärwinkel 45° und die Weite schon maximal.|Für den Komplementärwinkel (90° − {th}°) bleibt sin 2θ gleich (sin(180° − 2θ) = sin 2θ), die Weite ist wieder {=2*vy*vy*c/(sn*g):2} m; nur Gipfelhöhe und Flugzeit ändern sich.}"),
        rubric: [
          { points: 1, text: L3("Menzil bağıntısını (R = v₀²·sin 2θ / g) yazar ve 45°'yi gerekçesiyle seçer.", "Writes the range formula (R = v₀²·sin 2θ / g) and justifies 45°.", "Schreibt die Weitenformel (R = v₀²·sin 2θ / g) und begründet 45°.") },
          { points: 1, text: L3("En büyük menzili kendi v₀ değeriyle doğru hesaplar.", "Computes the maximum range correctly with his/her own v₀.", "Berechnet die größte Weite mit dem eigenen v₀ richtig.") },
          { points: 1, text: L3("Tümler açılarda menzilin eşit olduğunu sin 2θ ile açıklar.", "Explains with sin 2θ that complementary angles give the same range.", "Erklärt mit sin 2θ, dass Komplementärwinkel dieselbe Weite ergeben.") },
        ] },
    ],
    scenarios: [
      { // k1 gülle atıcı: menzil ölçülüyor (37°)
        vars: { mode: 0, th: 37, sn: 0.6, c: 0.8, g: 10, u: { values: [2, 2.5, 3] }, vy: "3 * u", R: "2.4 * u ^ 2" },
        figure: (v, f) => {
          const s = 240 / v.R, x0 = 80, Rp = s * v.R, yb = Rp * 0.75 / 4 + 70;
          const fig = f.svg(340, yb + 42);
          fig.add(f.zemin("plain", 14, 330, yb), f.kisi(x0 - 44, yb, 1.8 * s, 1), egikYol(f, x0, yb, Rp, 37, "37°"),
            f.circle(x0 + Rp, yb - 4, 4), f.dimH(x0, x0 + Rp, yb + 22, nf(f, v.R) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Bir atlet, gülleyi yatayla 37° açı yapacak biçimde atıyor; gülle {R} m ötede yere düşüyor. Güllenin atıldığı nokta ile düştüğü noktayı aynı yatay düzlemde kabul edip hava direncini önemsemeyerek, g = {g} m/s², sin 37° = 0,6 ve cos 37° = 0,8 alarak aşağıdaki soruları cevaplayınız.", "An athlete throws a shot at 37° to the horizontal; it lands {R} m away. Taking the launch and landing points on the same horizontal level, ignoring air resistance and taking g = {g} m/s², sin 37° = 0.6 and cos 37° = 0.8, answer the following questions.", "Eine Athletin stößt die Kugel unter 37° zur Waagerechten; die Kugel landet {R} m entfernt. Nimm Abwurf- und Landepunkt auf derselben Höhe an und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s², sin 37° = 0,6 und cos 37° = 0,8."))
      },
      { // k2 yunus: suda kalma dışındaki uçuş süresi ölçülüyor (53°)
        vars: { mode: 1, th: 53, sn: 0.8, c: 0.6, g: 10, u: { values: [1.5, 2] }, vy: "4 * u", T: "0.8 * u" },
        figure: (v, f) => {
          const Rm = 2 * 3 * v.u * v.vy / 10, s = 220 / Rm, x0 = 70, Rp = s * Rm, yb = Rp / 3 + 50;
          const fig = f.svg(340, yb + 30);
          fig.add(f.rect(14, yb, 316, 22, "liq"), f.su(14, 330, yb), egikYol(f, x0, yb, Rp, 53, "53°"),
            f.text(x0 + Rp / 2, yb - Rp * 4 / 3 / 4 - 16, "T = " + nf(f, v.T) + " s", { cls: "mut", halo: true }));
          return fig;
        },
        text: X((w) => w("Bir yunus su yüzeyinden yatayla 53° açı yapacak biçimde sıçrıyor ve T = {T} s sonra yeniden su yüzeyine giriyor. Yunusu noktasal kabul edip hava direncini önemsemeyerek, g = {g} m/s², sin 53° = 0,8 ve cos 53° = 0,6 alarak aşağıdaki soruları cevaplayınız.", "A dolphin leaps out of the water surface at 53° to the horizontal and enters the water surface again T = {T} s later. Treating the dolphin as a point, ignoring air resistance and taking g = {g} m/s², sin 53° = 0.8 and cos 53° = 0.6, answer the following questions.", "Ein Delfin springt unter 53° zur Waagerechten aus der Wasseroberfläche und taucht T = {T} s später wieder ein. Betrachte den Delfin als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s², sin 53° = 0,8 und cos 53° = 0,6."))
      },
      { // k3 kanguru: sıçramanın tepe yüksekliği ölçülüyor (45°)
        vars: { mode: 2, th: 45, sn: "sqrt(2) / 2", c: "sqrt(2) / 2", g: 10, vy: { values: [5, 6] }, H: "vy ^ 2 / 20" },
        figure: (v, f) => {
          const Rm = 2 * v.vy * v.vy / 10, s = 220 / Rm, x0 = 70, Rp = s * Rm, Hp = s * v.H, yb = Hp + 50;
          const fig = f.svg(340, yb + 22);
          fig.add(f.zemin("cimen", 14, 330, yb), egikYol(f, x0, yb, Rp, 45, "45°"),
            f.dashed(x0 + Rp / 2, yb - Hp, x0 + Rp + 30, yb - Hp), f.dimV(x0 + Rp + 24, yb - Hp, yb, nf(f, v.H) + " m", false, true));
          return fig;
        },
        text: X((w) => w("Bir kanguru düz bir çayırda yatayla 45° açı yapacak biçimde sıçrıyor. Kanguruyu noktasal kabul edersek, sıçrama sırasında yerden en fazla {H} m yükseliyor. Hava direncini önemsemeyip g = {g} m/s² ve sin 45° = cos 45° = √2/2 alarak aşağıdaki soruları cevaplayınız.", "A kangaroo leaps at 45° to the horizontal on a flat meadow. Treated as a point, it rises at most {H} m above the ground during the leap. Ignoring air resistance and taking g = {g} m/s² and sin 45° = cos 45° = √2/2, answer the following questions.", "Ein Känguru springt auf einer ebenen Wiese unter 45° zur Waagerechten. Als punktförmig betrachtet steigt es beim Sprung höchstens {H} m über den Boden. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s² und sin 45° = cos 45° = √2/2."))
      },
      { // k4 Ay'da golf: menzil ölçülüyor, g = 1,6
        vars: { mode: 0, th: 37, sn: 0.6, c: 0.8, g: 1.6, u: { values: [4, 5] }, vy: "3 * u", R: "2 * 4 * u * vy / g" },
        figure: (v, f) => {
          const s = 240 / v.R, x0 = 80, Rp = s * v.R, yb = Rp * 0.75 / 4 + 74;
          const fig = f.svg(340, yb + 42);
          fig.add(f.zemin("plain", 14, 330, yb), f.simgeBuyuk("person", x0 - 48, yb - 13, 1), egikYol(f, x0, yb, Rp, 37, "37°"),
            f.circle(x0 + Rp, yb - 3, 3), f.dimH(x0, x0 + Rp, yb + 22, nf(f, v.R) + " m", true, true),
            f.text(326, 16, "g = 1,6 m/s²".replace("1,6", nf(f, 1.6)), { a: "end", cls: "mut", halo: true }));
          return fig;
        },
        text: X((w) => w("Ay yüzeyinde bir astronot, golf topuna yatayla 37° açı yapacak biçimde vuruyor; top {R} m ötede yüzeye düşüyor. Atış ve düşme noktalarını aynı yatay düzlemde kabul edip havasız ortamda Ay'daki çekim ivmesini g = {g} m/s², sin 37° = 0,6 ve cos 37° = 0,8 alarak aşağıdaki soruları cevaplayınız.", "On the surface of the Moon an astronaut hits a golf ball at 37° to the horizontal; the ball lands {R} m away. Taking the launch and landing points on the same horizontal level, in the airless environment with the lunar gravitational acceleration g = {g} m/s², sin 37° = 0.6 and cos 37° = 0.8, answer the following questions.", "Auf der Mondoberfläche schlägt ein Astronaut einen Golfball unter 37° zur Waagerechten; der Ball landet {R} m entfernt. Nimm Abschlag- und Landepunkt auf derselben Höhe an und beantworte die folgenden Fragen in der luftleeren Umgebung mit der Mondfallbeschleunigung g = {g} m/s², sin 37° = 0,6 und cos 37° = 0,8."))
      },
      { // k5 süs havuzu fıskiyesi: eğik memeden çıkan suyun tepe yüksekliği ölçülüyor (53°)
        vars: { mode: 2, th: 53, sn: 0.8, c: 0.6, g: 10, vy: { values: [4, 5, 6] }, H: "vy ^ 2 / 20" },
        figure: (v, f) => {
          const Rm = 2 * 0.75 * v.vy * v.vy / 10, s = Math.min(160 / Rm, 100 / v.H), x0 = 64, Rp = s * Rm, Hp = s * v.H, yb = Hp + 52;
          const fig = f.svg(340, yb + 32);
          fig.add(f.rect(30, yb, 280, 18, "liq"), f.line(30, yb, 310, yb, "liq-edge"), f.line(26, yb - 6, 26, yb + 22), f.line(314, yb - 6, 314, yb + 22), f.line(26, yb + 22, 314, yb + 22),
            f.rect(x0 - 5, yb - 2, 10, 6, "obj"), egikYol(f, x0, yb - 2, Rp, 53, "53°"),
            f.dashed(x0 + Rp / 2, yb - 2 - Hp, x0 + Rp + 24, yb - 2 - Hp), f.dimV(x0 + Rp + 18, yb - 2 - Hp, yb - 2, nf(f, v.H) + " m", false, true));
          return fig;
        },
        text: X((w) => w("Bir süs havuzundaki fıskiyenin memesi suyu yatayla 53° açı yapacak biçimde püskürtüyor. Su, memenin hizasından en fazla {H} m yükseliyor ve yeniden meme hizasındaki havuz yüzeyine düşüyor. Hava direncini önemsemeyip g = {g} m/s², sin 53° = 0,8 ve cos 53° = 0,6 alarak suyun bir damlası için aşağıdaki soruları cevaplayınız.", "The nozzle of a fountain in an ornamental pool sprays water at 53° to the horizontal. The water rises at most {H} m above the nozzle and falls back onto the pool surface at the level of the nozzle. Ignoring air resistance and taking g = {g} m/s², sin 53° = 0.8 and cos 53° = 0.6, answer the following questions for a drop of the water.", "Die Düse eines Springbrunnens in einem Zierbecken spritzt Wasser unter 53° zur Waagerechten. Das Wasser steigt höchstens {H} m über die Düse und fällt auf die Beckenoberfläche in Höhe der Düse zurück. Beantworte die folgenden Fragen für einen Wassertropfen ohne Luftwiderstand und mit g = {g} m/s², sin 53° = 0,8 und cos 53° = 0,6."))
      },
    ],
  });

  // ================= 3) engelin üstünden geçen atış (zor: yatay adım + düşey adım + iniş) =================
  // genel atış yolu ölçekli: (x0, yb) zemin, s px/m; o {y0, vx, vy, g}; döndürür {g: svg parçası, xL (m)}
  const yolGenel = (f, x0, yb, s, o) => {
    const T = (o.vy + Math.sqrt(o.vy * o.vy + 2 * o.g * o.y0)) / o.g, p = [];
    for (let i = 0; i <= 80; i++) { const t = T * i / 80; p.push([x0 + s * o.vx * t, yb - s * (o.y0 + o.vy * t - o.g * t * t / 2)]); }
    return { g: f.polyline(p, "plot") + f.dot(x0, yb - s * o.y0, 3), xL: o.vx * T };
  };
  const T1 = "d / vx", DY = "y0 + vy * d / vx - g / 2 * (d / vx) ^ 2 - H", XB = "vx * (vy + sqrt(vy ^ 2 + 2 * g * y0)) / g - d";
  function engelFig(f, v, tur) {
    const T = (v.vy + Math.sqrt(v.vy * v.vy + 2 * v.g * v.y0)) / v.g, xL = v.vx * T, ym = v.y0 + v.vy * v.vy / (2 * v.g);
    const s = Math.min(236 / xL, 118 / ym), x0 = tur === "sur" ? 84 : 70, yb = s * ym + 40, ys = yb - s * v.y0, xo = x0 + s * v.d, Hp = s * v.H;
    const fig = f.svg(340, yb + 40), yol = yolGenel(f, x0, yb, s, v);
    fig.add(f.zemin(tur === "golf" || tur === "futbol" ? "cimen" : "plain", 14, 330, yb));
    if (tur === "futbol") fig.add(f.kisi(xo - 6, yb, Hp, -1), f.kisi(xo + 2, yb, Hp, -1), f.circle(x0, yb - 4, 4));
    if (tur === "tenis") fig.add(f.kisi(x0 - 0.35 * s * v.y0 / 0.68, yb, s * v.y0 / 0.68, 1), f.kisi(xo + 0.35 * 1.8 * s, yb, 1.8 * s, -1), f.line(xo, yb - 0.68 * 1.8 * s, xo, yb - Hp + 12, "ln thick"), f.circle(xo, yb - Hp + 6, 6, "obj"));
    if (tur === "golf") fig.add(f.line(xo, yb, xo, yb - Hp * 0.5, "ln thick"), f.circle(xo, yb - Hp * 0.72, Hp * 0.28, "obj"));
    if (tur === "itfaiye") fig.add(f.line(x0 - 4, yb, x0 - 4, ys + 4, "ln thick"), f.rect(x0 - 9, ys - 3, 12, 6, "obj"), f.rect(xo, yb - Hp, 0.4 * s, Hp, "obj"));
    if (tur === "sur") fig.add(f.rect(x0 - 40, ys, 40, s * v.y0, "obj"), f.rect(x0 - 40, ys - 8, 10, 8, "obj"), f.rect(x0 - 20, ys - 8, 10, 8, "obj"), f.rect(xo, yb - Hp, 1.5 * s, Hp, "obj"));
    fig.add(yol.g);
    // ilk hız oku (yola teğet, biraz üstünde) ve açı
    const a = Math.atan2(v.vy, v.vx), c = Math.cos(a), sn = Math.sin(a);
    fig.add(f.arrow(x0 - 16 * sn - 6 * c, ys - 16 * c + 6 * sn, x0 - 16 * sn + 34 * c, ys - 16 * c - 34 * sn, "acc", 8),
      f.text(x0 - 26 * sn + 22 * c, ys - 26 * c - 22 * sn - (v.vy ? 0 : 4), "v₀", { a: v.vy ? "end" : "middle", cls: "b", halo: true }));
    if (v.vy) fig.add(f.path(`M ${x0 + 24} ${ys} A 24 24 0 0 0 ${(x0 + 24 * c).toFixed(1)} ${(ys - 24 * sn).toFixed(1)}`, "thin"), f.text(x0 + 30, ys - 9, v.th + "°", { a: "start", cls: "mut", halo: true }));
    const xr = xo + (tur === "tenis" ? 0.49 * 1.8 * s : tur === "sur" ? 1.5 * s : tur === "itfaiye" ? 0.4 * s : tur === "golf" ? Hp * 0.28 : 0);
    fig.add(f.dimV(xr + 14, yb - Hp, yb, nf(f, v.H) + " m", false, true), f.dimH(x0, xo, yb + 20, nf(f, v.d) + " m", true, true));
    if (v.y0 > 0) fig.add(f.dimV(x0 - (tur === "sur" ? 52 : 26), ys, yb, nf(f, v.y0) + " m", true, true));
    return fig;
  }
  QB.add({
    id: "yazili-atis-engel-ustunden", subject: "fizik", topic: "atis", grade: 11, level: 3,
    aile: "aile51-atis-engel", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "s", answer: T1, decimals: 2,
        text: L3("Cismin, atıldığı andan engelin bulunduğu düşey hizaya gelinceye kadar geçen süreyi bulunuz.", "Find the time from the launch until the object reaches the vertical line of the obstacle.", "Bestimme die Zeit vom Abwurf, bis der Körper die senkrechte Linie des Hindernisses erreicht."),
        partial: [{ points: 1, text: L3("Yatay hareketin düzgün olduğunu kullanır: d = v₀ₓ·t.", "Uses uniform horizontal motion: d = v₀ₓ·t.", "Nutzt die gleichförmige horizontale Bewegung: d = v₀ₓ·t.") }],
        solution: L3("1. adım (yatay): v₀ₓ = {=vx:2} m/s sabit; t₁ = d / v₀ₓ = {d} / {=vx:2} = {=" + T1 + ":3} s", "Step 1 (horizontal): v₀ₓ = {=vx:2} m/s is constant; t₁ = d / v₀ₓ = {d} / {=vx:2} = {=" + T1 + ":3} s", "Schritt 1 (horizontal): v₀ₓ = {=vx:2} m/s ist konstant; t₁ = d / v₀ₓ = {d} / {=vx:2} = {=" + T1 + ":3} s") },
      { kind: "number", points: 3, unit: "m", answer: DY, decimals: 2,
        text: L3("Cisim engelin üst ucunun kaç metre üstünden geçer?", "How many metres above the top of the obstacle does the object pass?", "Wie viele Meter über der Oberkante des Hindernisses fliegt der Körper vorbei?"),
        partial: [{ points: 1, text: L3("t₁ anındaki yüksekliği düşey konum denklemiyle bulur: y = y₀ + v₀ᵧ·t − ½·g·t².", "Finds the height at t₁ with the vertical position equation: y = y₀ + v₀ᵧ·t − ½·g·t².", "Bestimmt die Höhe zur Zeit t₁ mit der Gleichung y = y₀ + v₀ᵧ·t − ½·g·t².") }, { points: 1, text: L3("Engelin yüksekliğini çıkarır.", "Subtracts the height of the obstacle.", "Zieht die Höhe des Hindernisses ab.") }],
        solution: L3("2. adım (düşey): y = y₀ + v₀ᵧ·t₁ − ½·g·t₁² = {y0} + {=vy:2}·{=" + T1 + ":3} − ½·{g}·{=" + T1 + ":3}² = {=" + DY + "+H:2} m; Δy = y − H = {=" + DY + "+H:2} − {H} = {=" + DY + ":2} m", "Step 2 (vertical): y = y₀ + v₀ᵧ·t₁ − ½·g·t₁² = {y0} + {=vy:2}·{=" + T1 + ":3} − ½·{g}·{=" + T1 + ":3}² = {=" + DY + "+H:2} m; Δy = y − H = {=" + DY + "+H:2} − {H} = {=" + DY + ":2} m", "Schritt 2 (vertikal): y = y₀ + v₀ᵧ·t₁ − ½·g·t₁² = {y0} + {=vy:2}·{=" + T1 + ":3} − ½·{g}·{=" + T1 + ":3}² = {=" + DY + "+H:2} m; Δy = y − H = {=" + DY + "+H:2} − {H} = {=" + DY + ":2} m") },
      { kind: "number", points: 3, unit: "m", answer: XB, decimals: 2,
        text: L3("Cisim yere, engelin bulunduğu hizadan yatay olarak kaç metre ileride çarpar?", "How many metres horizontally beyond the line of the obstacle does the object hit the ground?", "Wie viele Meter horizontal hinter der Linie des Hindernisses schlägt der Körper auf dem Boden auf?"),
        partial: [{ points: 1, text: L3("Uçuş süresini 0 = y₀ + v₀ᵧ·T − ½·g·T² denkleminden bulur.", "Finds the flight time from 0 = y₀ + v₀ᵧ·T − ½·g·T².", "Bestimmt die Flugzeit aus 0 = y₀ + v₀ᵧ·T − ½·g·T².") }, { points: 1, text: L3("Toplam yatay yoldan d'yi çıkarır.", "Subtracts d from the total horizontal distance.", "Zieht d von der gesamten horizontalen Strecke ab.") }],
        solution: L3("T = [v₀ᵧ + √(v₀ᵧ² + 2·g·y₀)] / g = {=(vy+sqrt(vy^2+2*g*y0))/g:3} s; x = v₀ₓ·T = {=vx*(vy+sqrt(vy^2+2*g*y0))/g:2} m; engelden uzaklık = x − d = {=" + XB + ":2} m", "T = [v₀ᵧ + √(v₀ᵧ² + 2·g·y₀)] / g = {=(vy+sqrt(vy^2+2*g*y0))/g:3} s; x = v₀ₓ·T = {=vx*(vy+sqrt(vy^2+2*g*y0))/g:2} m; distance beyond the obstacle = x − d = {=" + XB + ":2} m", "T = [v₀ᵧ + √(v₀ᵧ² + 2·g·y₀)] / g = {=(vy+sqrt(vy^2+2*g*y0))/g:3} s; x = v₀ₓ·T = {=vx*(vy+sqrt(vy^2+2*g*y0))/g:2} m; Abstand hinter dem Hindernis = x − d = {=" + XB + ":2} m") },
      { kind: "text",
        text: L3("Cisim engelin üstünden geçerken yükselmekte midir, alçalmakta mıdır? Engele varış süresini tepe noktasına çıkış süresiyle karşılaştırarak gerekçelendiriniz.", "Is the object rising or falling as it passes over the obstacle? Justify by comparing the time to reach the obstacle with the time to reach the top of the trajectory.", "Steigt oder fällt der Körper, wenn er über das Hindernis fliegt? Begründe, indem du die Zeit bis zum Hindernis mit der Steigzeit bis zum Gipfelpunkt vergleichst."),
        model: L3("Tepe noktasına çıkış süresi t<sub>tepe</sub> = v₀ᵧ / g = {=vy/g:3} s'dir. Engele varış süresi t₁ = {=" + T1 + ":3} s{if:d / vx < vy / g| bundan küçük olduğundan cisim henüz tepe noktasına ulaşmamıştır; engelin üstünden geçerken yükselmektedir (düşey hızı yukarı yönde, {=vy-g*d/vx:2} m/s).| bundan büyük olduğundan cisim tepe noktasını geçmiştir; engelin üstünden geçerken alçalmaktadır (düşey hızı aşağı yönde, {=g*d/vx-vy:2} m/s).}",
          "The time to reach the top is t<sub>top</sub> = v₀ᵧ / g = {=vy/g:3} s. The time to reach the obstacle is t₁ = {=" + T1 + ":3} s{if:d / vx < vy / g|, which is smaller, so the object has not yet reached the top; it is rising as it passes over the obstacle (vertical velocity upwards, {=vy-g*d/vx:2} m/s).|, which is larger, so the object has passed the top; it is falling as it passes over the obstacle (vertical velocity downwards, {=g*d/vx-vy:2} m/s).}",
          "Die Steigzeit bis zum Gipfel beträgt t<sub>Gipfel</sub> = v₀ᵧ / g = {=vy/g:3} s. Die Zeit bis zum Hindernis ist t₁ = {=" + T1 + ":3} s{if:d / vx < vy / g|, also kleiner; der Körper hat den Gipfel noch nicht erreicht und steigt über dem Hindernis (vertikale Geschwindigkeit nach oben, {=vy-g*d/vx:2} m/s).|, also größer; der Körper hat den Gipfel überschritten und fällt über dem Hindernis (vertikale Geschwindigkeit nach unten, {=g*d/vx-vy:2} m/s).}"),
        rubric: [
          { points: 1, text: L3("Tepe noktasına çıkış süresini (v₀ᵧ / g) doğru hesaplar.", "Computes the rise time (v₀ᵧ / g) correctly.", "Berechnet die Steigzeit (v₀ᵧ / g) richtig.") },
          { points: 1, text: L3("t₁ ile karşılaştırarak yükselme ya da alçalmayı doğru belirler.", "Compares with t₁ and correctly states rising or falling.", "Vergleicht mit t₁ und gibt Steigen oder Fallen richtig an.") },
          { points: 1, text: L3("Düşey hızın yönünü ya da işaretini gerekçe olarak kullanır.", "Uses the direction or sign of the vertical velocity as justification.", "Nutzt Richtung oder Vorzeichen der vertikalen Geschwindigkeit als Begründung.") },
        ] },
    ],
    scenarios: [
      { // k1 futbol serbest vuruşu: yerden 37°, oyuncu barajının üstünden
        vars: { th: 37, g: 10, y0: 0, v0: { values: [15, 20] }, vx: "0.8 * v0", vy: "0.6 * v0", d: { values: [9, 10] }, H: 1.8 },
        figure: (v, f) => engelFig(f, v, "futbol"),
        text: X((w) => w("Serbest vuruşta futbolcu, yerdeki topa yatayla 37° açı yapan {v0} m/s büyüklüğünde hız kazandırıyor. Toptan yatay olarak {d} m uzakta, boyları {H} m olan oyunculardan oluşan bir baraj vardır. Topu noktasal kabul edip hava direncini önemsemeyerek, g = {g} m/s², sin 37° = 0,6 ve cos 37° = 0,8 alarak aşağıdaki soruları cevaplayınız.", "At a free kick a footballer gives the ball on the ground a velocity of {v0} m/s at 37° to the horizontal. A wall of players {H} m tall stands {d} m horizontally from the ball. Treating the ball as a point, ignoring air resistance and taking g = {g} m/s², sin 37° = 0.6 and cos 37° = 0.8, answer the following questions.", "Beim Freistoß gibt ein Fußballer dem am Boden liegenden Ball eine Geschwindigkeit von {v0} m/s unter 37° zur Waagerechten. {d} m horizontal vom Ball entfernt steht eine Mauer aus {H} m großen Spielern. Betrachte den Ball als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s², sin 37° = 0,6 und cos 37° = 0,8."))
      },
      { // k2 tenis lobu: raket yerden 1 m yüksekte, 53°, file önündeki rakibin raketinin üstünden
        vars: { th: 53, g: 10, y0: 1, v0: { values: [10, 12.5] }, vx: "0.6 * v0", vy: "0.8 * v0", d: { values: [4, 5] }, H: 2.8 },
        figure: (v, f) => engelFig(f, v, "tenis"),
        text: X((w) => w("Bir tenisçi, topa yerden {y0} m yükseklikte vurarak yatayla 53° açı yapan {v0} m/s büyüklüğünde hız kazandırıyor (lob vuruşu). Yatay olarak {d} m ileride, raketini yukarı uzatmış rakibin raketinin üst ucu yerden {H} m yüksektedir. Topu noktasal kabul edip hava direncini önemsemeyerek, g = {g} m/s², sin 53° = 0,8 ve cos 53° = 0,6 alarak aşağıdaki soruları cevaplayınız.", "A tennis player hits the ball {y0} m above the ground, giving it a velocity of {v0} m/s at 53° to the horizontal (a lob). {d} m ahead horizontally, the top of the raised racket of the opponent is {H} m above the ground. Treating the ball as a point, ignoring air resistance and taking g = {g} m/s², sin 53° = 0.8 and cos 53° = 0.6, answer the following questions.", "Eine Tennisspielerin trifft den Ball {y0} m über dem Boden und gibt ihm eine Geschwindigkeit von {v0} m/s unter 53° zur Waagerechten (Lob). {d} m horizontal entfernt ist die Oberkante des hochgestreckten Schlägers der Gegnerin {H} m über dem Boden. Betrachte den Ball als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s², sin 53° = 0,8 und cos 53° = 0,6."))
      },
      { // k3 golf: yerden 37°, ağacın tepesinin üstünden
        vars: { th: 37, g: 10, y0: 0, v0: { values: [25, 30] }, vx: "0.8 * v0", vy: "0.6 * v0", d: { values: [35, 45] }, H: 8 },
        figure: (v, f) => engelFig(f, v, "golf"),
        text: X((w) => w("Bir golfçü, çimdeki topa yatayla 37° açı yapan {v0} m/s büyüklüğünde hız kazandırıyor. Yatay olarak {d} m ileride boyu {H} m olan bir ağaç vardır (ağacın tepesi bu hizadadır). Topu noktasal kabul edip hava direncini önemsemeyerek, g = {g} m/s², sin 37° = 0,6 ve cos 37° = 0,8 alarak aşağıdaki soruları cevaplayınız.", "A golfer gives the ball on the grass a velocity of {v0} m/s at 37° to the horizontal. {d} m ahead horizontally there is a tree {H} m tall (its top is on this line). Treating the ball as a point, ignoring air resistance and taking g = {g} m/s², sin 37° = 0.6 and cos 37° = 0.8, answer the following questions.", "Ein Golfer gibt dem Ball auf dem Rasen eine Geschwindigkeit von {v0} m/s unter 37° zur Waagerechten. {d} m horizontal entfernt steht ein {H} m hoher Baum (seine Spitze liegt auf dieser Linie). Betrachte den Ball als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s², sin 37° = 0,6 und cos 37° = 0,8."))
      },
      { // k4 itfaiye: yerden 1,5 m'deki hortum ucundan 53°, bahçe duvarının üstünden
        vars: { th: 53, g: 10, y0: 1.5, v0: { values: [15, 20] }, vx: "0.6 * v0", vy: "0.8 * v0", d: { values: [6, 9] }, H: 4 },
        figure: (v, f) => engelFig(f, v, "itfaiye"),
        text: X((w) => w("Bir itfaiyeci, yerden {y0} m yükseklikte tuttuğu hortumun ucundan suyu yatayla 53° açı yapan {v0} m/s büyüklüğünde hızla püskürtüyor. Hortum ucundan yatay olarak {d} m ileride yüksekliği {H} m olan ince bir duvar vardır. Hava direncini önemsemeyip g = {g} m/s², sin 53° = 0,8 ve cos 53° = 0,6 alarak suyun bir damlası için aşağıdaki soruları cevaplayınız (duvarın arkasındaki zemin de aynı seviyededir).", "A firefighter sprays water from the end of a hose held {y0} m above the ground with a velocity of {v0} m/s at 53° to the horizontal. {d} m ahead of the hose end horizontally there is a thin wall {H} m high. Ignoring air resistance and taking g = {g} m/s², sin 53° = 0.8 and cos 53° = 0.6, answer the following questions for a drop of water (the ground behind the wall is at the same level).", "Ein Feuerwehrmann spritzt Wasser aus einem Schlauchende, das er {y0} m über dem Boden hält, mit {v0} m/s unter 53° zur Waagerechten. {d} m horizontal vor dem Schlauchende steht eine dünne, {H} m hohe Mauer. Beantworte die folgenden Fragen für einen Wassertropfen ohne Luftwiderstand und mit g = {g} m/s², sin 53° = 0,8 und cos 53° = 0,6 (der Boden hinter der Mauer liegt auf derselben Höhe)."))
      },
      { // k5 kale burcundan yatay atış: dış surun üstünden hendeğin ötesine
        vars: { th: 0, g: 10, y0: 20, v0: { values: [12, 15] }, vx: "v0", vy: 0, d: 12, H: 6 },
        figure: (v, f) => engelFig(f, v, "sur"),
        text: X((w) => w("Bir kale burcunun yerden {y0} m yükseklikteki tepesinden bir taş yatay doğrultuda {v0} m/s hızla atılıyor. Burcun önünde, ondan yatay olarak {d} m uzakta yüksekliği {H} m olan dış sur vardır; surun ötesindeki zemin de aynı seviyededir. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız (sur kalınlığını önemsemeyiniz).", "A stone is thrown horizontally at {v0} m/s from the top of a castle tower {y0} m above the ground. In front of the tower, {d} m away horizontally, stands the outer wall, {H} m high; the ground beyond the wall is at the same level. Ignoring air resistance and taking g = {g} m/s², answer the following questions (neglect the thickness of the wall).", "Von der Spitze eines Burgturms {y0} m über dem Boden wird ein Stein mit {v0} m/s waagerecht geworfen. Vor dem Turm steht horizontal {d} m entfernt die {H} m hohe Außenmauer; der Boden hinter der Mauer liegt auf derselben Höhe. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s² (die Dicke der Mauer wird vernachlässigt)."))
      },
    ],
  });

  // ================= 4) iki cismin havada karşılaşması (zor: bağıl hareketle süre + konum/hız) =================
  // ortak değişkenler (kurgu vars): D (B atıldığı anda aradaki uzaklık), vrel (yaklaşma hızı), tb, hm, vbx, vby, vb
  const topEt = (f, x, y, et, a = "end") => f.circle(x, y, 6, "obj") + f.text(x + (a === "end" ? -10 : 10), y, et, { a, cls: "b", halo: true });
  const okY = (f, x, y, dy, et) => f.arrow(x, y, x, y + dy, "acc", 8) + f.text(x + 8, y + dy / 2, et, { a: "start", cls: "b", halo: true });
  QB.add({
    id: "yazili-atis-karsilasma-bagil", subject: "fizik", topic: "atis", grade: 11, level: 3,
    aile: "aile51-atis-karsilasma", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 3, unit: "s", answer: "tb", decimals: 2,
        text: L3("B cismi atıldıktan kaç saniye sonra A ile B karşılaşır?", "How many seconds after B is launched do A and B meet?", "Wie viele Sekunden nach dem Abwurf von B treffen sich A und B?"),
        partial: [{ points: 1, text: L3("İki cismin ivmesi aynı (g) olduğundan bağıl ivmenin sıfır olduğunu, bağıl hareketin düzgün olduğunu belirtir.", "States that both have the same acceleration g, so the relative acceleration is zero and the relative motion is uniform.", "Nennt, dass beide dieselbe Beschleunigung g haben, die Relativbeschleunigung also null und die Relativbewegung gleichförmig ist.") }, { points: 1, text: L3("B atıldığı andaki uzaklığı ve yaklaşma hızını doğru bulur.", "Finds the separation and the closing speed at the moment B is launched.", "Bestimmt Abstand und Annäherungsgeschwindigkeit beim Abwurf von B.") }],
        solution: L3("1. adım (bağıl hareket): bağıl ivme sıfır. B atıldığı anda aradaki uzaklık D = {=D:2} m, birbirine yaklaşma hızı v<sub>bağıl</sub> = {=vrel:2} m/s → t = D / v<sub>bağıl</sub> = {=D:2} / {=vrel:2} = {=tb:3} s", "Step 1 (relative motion): the relative acceleration is zero. When B is launched the separation is D = {=D:2} m and the closing speed is v<sub>rel</sub> = {=vrel:2} m/s → t = D / v<sub>rel</sub> = {=D:2} / {=vrel:2} = {=tb:3} s", "Schritt 1 (Relativbewegung): Relativbeschleunigung null. Beim Abwurf von B ist der Abstand D = {=D:2} m, die Annäherungsgeschwindigkeit v<sub>rel</sub> = {=vrel:2} m/s → t = D / v<sub>rel</sub> = {=D:2} / {=vrel:2} = {=tb:3} s") },
      { kind: "number", points: 2, unit: "m", answer: "hm", decimals: 2,
        text: L3("Karşılaşma noktası, B'nin atıldığı noktadan kaç metre yukarıdadır?", "How many metres above the launch point of B is the meeting point?", "Wie viele Meter über dem Abwurfpunkt von B liegt der Treffpunkt?"),
        partial: [{ points: 1, text: L3("B'nin düşey konum denklemini kurar: y = v<sub>By</sub>·t − ½·g·t².", "Sets up the vertical position of B: y = v<sub>By</sub>·t − ½·g·t².", "Stellt die vertikale Lage von B auf: y = v<sub>By</sub>·t − ½·g·t².") }],
        solution: L3("2. adım (yere göre): y = v<sub>By</sub>·t − ½·g·t² = {=vby:2}·{=tb:3} − ½·{g}·{=tb:3}² = {=hm:2} m", "Step 2 (relative to the ground): y = v<sub>By</sub>·t − ½·g·t² = {=vby:2}·{=tb:3} − ½·{g}·{=tb:3}² = {=hm:2} m", "Schritt 2 (gegenüber dem Boden): y = v<sub>By</sub>·t − ½·g·t² = {=vby:2}·{=tb:3} − ½·{g}·{=tb:3}² = {=hm:2} m") },
      { kind: "number", points: 3, unit: "m/s", answer: "vb", decimals: 2,
        text: L3("Karşılaşma anında B cisminin yere göre hızının büyüklüğünü bulunuz.", "Find the magnitude of the velocity of B relative to the ground at the moment they meet.", "Bestimme den Betrag der Geschwindigkeit von B gegenüber dem Boden im Moment des Treffens."),
        partial: [{ points: 1, text: L3("Düşey hızı bulur: v<sub>y</sub> = v<sub>By</sub> − g·t.", "Finds the vertical velocity: v<sub>y</sub> = v<sub>By</sub> − g·t.", "Bestimmt die vertikale Geschwindigkeit: v<sub>y</sub> = v<sub>By</sub> − g·t.") }],
        solution: L3("v<sub>y</sub> = v<sub>By</sub> − g·t = {=vby:2} − {g}·{=tb:3} = {=vby-g*tb:2} m/s{if:vbx > 0|; yatay bileşen v<sub>Bx</sub> = {=vbx:2} m/s sabit, v = √({=vbx:2}² + {=vby-g*tb:2}²) = {=vb:2} m/s| → v = {=vb:2} m/s}", "v<sub>y</sub> = v<sub>By</sub> − g·t = {=vby:2} − {g}·{=tb:3} = {=vby-g*tb:2} m/s{if:vbx > 0|; the horizontal component v<sub>Bx</sub> = {=vbx:2} m/s is constant, v = √({=vbx:2}² + {=vby-g*tb:2}²) = {=vb:2} m/s| → v = {=vb:2} m/s}", "v<sub>y</sub> = v<sub>By</sub> − g·t = {=vby:2} − {g}·{=tb:3} = {=vby-g*tb:2} m/s{if:vbx > 0|; die horizontale Komponente v<sub>Bx</sub> = {=vbx:2} m/s ist konstant, v = √({=vbx:2}² + {=vby-g*tb:2}²) = {=vb:2} m/s| → v = {=vb:2} m/s}") },
      { kind: "text",
        text: L3("Karşılaşma anında A ile B'nin birbirine göre hızının büyüklüğü nedir? Yer çekiminin, iki cismin birbirine yaklaşmasını neden hızlandırmadığını ya da yavaşlatmadığını açıklayınız.", "What is the magnitude of the velocity of A relative to B at the moment they meet? Explain why gravity neither speeds up nor slows down the approach of the two objects.", "Wie groß ist der Betrag der Geschwindigkeit von A relativ zu B im Moment des Treffens? Erkläre, warum die Schwerkraft die Annäherung der beiden Körper weder beschleunigt noch verlangsamt."),
        model: L3("İki cisim de aynı g ivmesiyle hareket eder; birinin hızındaki değişim (g·t) diğerininkiyle aynıdır, bu yüzden bağıl ivme sıfırdır. Bağıl hız, B'nin atıldığı andaki değerinde kalır: v<sub>bağıl</sub> = {=vrel:2} m/s. Karşılaşma anında da birbirlerine göre hızları {=vrel:2} m/s'dir; yer çekimi her ikisini aynı biçimde etkilediğinden yaklaşma ne hızlanır ne yavaşlar.", "Both objects move with the same acceleration g; the change in velocity (g·t) is the same for both, so the relative acceleration is zero. The relative velocity keeps its value from the moment B is launched: v<sub>rel</sub> = {=vrel:2} m/s. At the meeting point their relative speed is still {=vrel:2} m/s; gravity affects both equally, so the approach neither speeds up nor slows down.", "Beide Körper bewegen sich mit derselben Beschleunigung g; die Geschwindigkeitsänderung (g·t) ist für beide gleich, also ist die Relativbeschleunigung null. Die Relativgeschwindigkeit behält ihren Wert vom Abwurf von B: v<sub>rel</sub> = {=vrel:2} m/s. Auch beim Treffen beträgt sie {=vrel:2} m/s; die Schwerkraft wirkt auf beide gleich, die Annäherung wird weder schneller noch langsamer."),
        rubric: [
          { points: 1, text: L3("Bağıl hızın büyüklüğünü sayısıyla doğru verir.", "Gives the magnitude of the relative velocity correctly with the number.", "Gibt den Betrag der Relativgeschwindigkeit mit Zahl richtig an.") },
          { points: 1, text: L3("İki cismin ivmesinin aynı olduğunu belirtir.", "States that both objects have the same acceleration.", "Nennt, dass beide Körper dieselbe Beschleunigung haben.") },
          { points: 1, text: L3("Bu yüzden bağıl ivmenin sıfır, bağıl hızın sabit olduğunu açıklar.", "Explains that therefore the relative acceleration is zero and the relative velocity constant.", "Erklärt, dass deshalb die Relativbeschleunigung null und die Relativgeschwindigkeit konstant ist.") },
        ] },
    ],
    scenarios: [
      { // k1 balkondan serbest bırakılan top + altındaki yerden aynı anda yukarı atılan top
        vars: { g: 10, h: { values: [20, 30] }, v0: { values: [20, 25] }, D: "h", vrel: "v0", tb: "D / vrel", vbx: 0, vby: "v0", hm: "vby * tb - g * tb ^ 2 / 2", vb: "abs(vby - g * tb)" },
        figure: (v, f) => {
          const s = 130 / v.h, yb = 170, x0 = 160, ya = yb - s * v.h, fig = f.svg(340, 206);
          fig.add(f.zemin("plain", 14, 330, yb), f.rect(40, ya - 30, 80, yb - ya + 30, "obj"), f.line(40, ya, x0 + 14, ya, "ln thick"), f.rect(56, ya - 22, 16, 14, "thin"), f.rect(88, ya - 22, 16, 14, "thin"),
            f.dashed(x0, ya + 8, x0, yb - 8), topEt(f, x0, ya - 6, "A", "start"), topEt(f, x0, yb - 6, "B", "end"),
            okY(f, x0 + 18, yb - 10, -40, nf(f, v.v0) + " m/s"), f.dimV(x0 + 100, ya, yb, nf(f, v.h) + " m", false, true), f.dashed(x0 + 26, ya, x0 + 104, ya));
          return fig;
        },
        text: X((w) => w("Yerden {h} m yükseklikteki bir balkondan A topu serbest bırakılıyor. Aynı anda, balkonun tam altındaki yerden B topu düşey yukarı {v0} m/s hızla atılıyor. Topları noktasal kabul edip hava direncini önemsemeyerek ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "Ball A is released from a balcony {h} m above the ground. At the same moment ball B is thrown vertically upwards at {v0} m/s from the ground directly below the balcony. Treating the balls as points, ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Von einem Balkon {h} m über dem Boden wird Ball A losgelassen. Im selben Moment wird Ball B vom Boden direkt unter dem Balkon mit {v0} m/s senkrecht nach oben geworfen. Betrachte die Bälle als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k2 pencereden aşağı atılan top + bahçeden yukarı atılan top (ikisi de ilk hızlı)
        vars: { g: 10, h: { values: [15, 25] }, vA: 5, v0: { values: [15, 20] }, D: "h", vrel: "vA + v0", tb: "D / vrel", vbx: 0, vby: "v0", hm: "vby * tb - g * tb ^ 2 / 2", vb: "abs(vby - g * tb)" },
        figure: (v, f) => {
          const s = 130 / v.h, yb = 170, x0 = 150, ya = yb - s * v.h, fig = f.svg(340, 206);
          fig.add(f.zemin("cimen", 14, 330, yb), f.rect(30, ya - 34, 100, yb - ya + 34, "obj"), f.rect(70, ya - 14, 26, 22, "thin"),
            f.dashed(x0, ya + 8, x0, yb - 8), topEt(f, x0, ya, "A", "end"), okY(f, x0 + 18, ya + 6, 34, nf(f, v.vA) + " m/s"), topEt(f, x0, yb - 6, "B", "end"),
            okY(f, x0 + 18, yb - 10, -40, nf(f, v.v0) + " m/s"), f.dimV(x0 + 110, ya, yb, nf(f, v.h) + " m", false, true), f.dashed(x0 + 8, ya, x0 + 114, ya));
          return fig;
        },
        text: X((w) => w("Yerden {h} m yükseklikteki bir pencereden bir çocuk A topunu düşey aşağı {vA} m/s hızla atıyor. Aynı anda pencerenin tam altındaki bahçede arkadaşı B topunu düşey yukarı {v0} m/s hızla atıyor. Topları noktasal kabul edip hava direncini önemsemeyerek ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "From a window {h} m above the ground a child throws ball A vertically downwards at {vA} m/s. At the same moment a friend in the garden directly below the window throws ball B vertically upwards at {v0} m/s. Treating the balls as points, ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Aus einem Fenster {h} m über dem Boden wirft ein Kind Ball A mit {vA} m/s senkrecht nach unten. Im selben Moment wirft eine Freundin im Garten direkt unter dem Fenster Ball B mit {v0} m/s senkrecht nach oben. Betrachte die Bälle als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k3 nişan alıp atış: hedef top serbest bırakıldığı anda ona doğru eğik atılan mantar mermi
        vars: { g: 10, k: { values: [1, 1.5] }, L: "8 * k", h: "6 * k", v0: { values: [15, 20] }, D: "10 * k", vrel: "v0", tb: "D / vrel", vbx: "0.8 * v0", vby: "0.6 * v0", hm: "vby * tb - g * tb ^ 2 / 2", vb: "sqrt(vbx ^ 2 + (vby - g * tb) ^ 2)" },
        figure: (v, f) => {
          const s = 200 / v.L, yb = 30 + s * v.h, x0 = 60, xa = x0 + s * v.L, ya = yb - s * v.h, fig = f.svg(340, yb + 40);
          fig.add(f.zemin("plain", 14, 330, yb), f.line(xa + 20, yb, xa + 20, ya - 8, "ln thick"), f.line(xa + 20, ya - 8, xa + 4, ya - 8), f.line(xa + 4, ya - 8, xa + 4, ya - 4, "thin"),
            f.dashed(x0, yb, xa, ya), topEt(f, xa, ya + 2, "A", "end"), f.dot(x0, yb, 3), f.text(x0 - 8, yb - 10, "B", { a: "end", cls: "b", halo: true }),
            f.arrow(x0 + 6, yb - 14, x0 + 6 + 32, yb - 14 - 24, "acc", 8), f.text(x0 + 24, yb - 44, nf(f, v.v0) + " m/s", { a: "end", cls: "b", halo: true }),
            f.dimH(x0, xa, yb + 20, nf(f, v.L) + " m", true, true), f.dimV(xa + 36, ya, yb, nf(f, v.h) + " m", false, true));
          return fig;
        },
        text: X((w) => w("Bir sirk gösterisinde, yerdeki yaylı tüfekten {L} m yatay uzaklıkta ve yerden {h} m yükseklikte tutulan A hedef topu serbest bırakıldığı anda, tüfekten doğrudan A'ya nişan alınarak B mantar mermisi {v0} m/s hızla fırlatılıyor (namlu yer seviyesinde kabul edilecek). Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "In a circus act, at the moment target ball A, held {L} m horizontally from a spring gun on the ground and {h} m above the ground, is released, cork bullet B is fired from the gun aimed directly at A with a speed of {v0} m/s (take the muzzle at ground level). Ignoring air resistance and taking g = {g} m/s², answer the following questions.", "In einer Zirkusvorstellung wird in dem Moment, in dem der Zielball A ({L} m horizontal von einem Federgewehr am Boden entfernt und {h} m über dem Boden gehalten) losgelassen wird, das Korkgeschoss B direkt auf A gezielt mit {v0} m/s abgefeuert (die Mündung liegt auf Bodenhöhe). Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k4 jonglör: aynı elden aynı hızla Δt arayla yukarı atılan iki top
        vars: { g: 10, v0: { values: [5, 6] }, dt: { values: [0.4, 0.6] }, D: "v0 * dt - g * dt ^ 2 / 2", vrel: "g * dt", tb: "D / vrel", vbx: 0, vby: "v0", hm: "vby * tb - g * tb ^ 2 / 2", vb: "abs(vby - g * tb)" },
        figure: (v, f) => {
          const s = 70, yb = 186, xh = 170, yh = yb - 1.1 * s, fig = f.svg(340, 220), y1 = yh - s * v.D;
          fig.add(f.zemin("plain", 14, 330, yb), f.kisi(xh - 0.35 * 1.6 * s, yb, 1.6 * s, 1), f.dashed(xh, yh - 8, xh, y1 + 8), topEt(f, xh, y1, "A", "end"),
            topEt(f, xh, yh - 6, "B", "end"), okY(f, xh + 18, yh - 10, -40, nf(f, v.v0) + " m/s"),
            f.text(326, 18, "Δt = " + nf(f, v.dt) + " s", { a: "end", cls: "mut", halo: true }));
          return fig;
        },
        text: X((w) => w("Bir jonglör A topunu elinden düşey yukarı {v0} m/s hızla atıyor; Δt = {dt} s sonra B topunu da aynı noktadan aynı hızla (düşey yukarı {v0} m/s) atıyor. Şekil, B'nin atıldığı anı gösteriyor. Topları noktasal kabul edip hava direncini önemsemeyerek ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "A juggler throws ball A vertically upwards from the hand at {v0} m/s; Δt = {dt} s later the juggler throws ball B from the same point with the same velocity (vertically upwards at {v0} m/s). The figure shows the moment B is thrown. Treating the balls as points, ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Eine Jongleurin wirft Ball A mit {v0} m/s senkrecht nach oben; Δt = {dt} s später wirft sie Ball B vom selben Punkt mit derselben Geschwindigkeit ({v0} m/s senkrecht nach oben). Die Abbildung zeigt den Moment, in dem B geworfen wird. Betrachte die Bälle als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k5 su balonu oyunu: çatıdan bırakılan balon + Δt sonra yerden atılan top
        vars: { g: 10, h: 20, dt: { values: [0.5, 1] }, v0: { values: [15, 20] }, D: "h - g * dt ^ 2 / 2", vrel: "v0 + g * dt", tb: "D / vrel", vbx: 0, vby: "v0", hm: "vby * tb - g * tb ^ 2 / 2", vb: "abs(vby - g * tb)" },
        figure: (v, f) => {
          const s = 130 / v.h, yb = 172, x0 = 170, ya = yb - s * v.h, fig = f.svg(340, 208);
          fig.add(f.zemin("plain", 14, 330, yb), f.rect(40, ya, 110, yb - ya, "obj"), f.poly([[34, ya], [95, ya - 26], [156, ya]], "obj"),
            f.dashed(x0, ya + 8, x0, yb - 8), topEt(f, x0, ya, "A", "start"), topEt(f, x0, yb - 6, "B", "end"), okY(f, x0 + 18, yb - 10, -40, nf(f, v.v0) + " m/s"),
            f.dimV(x0 + 110, ya, yb, nf(f, v.h) + " m", false, true), f.dashed(x0 + 26, ya, x0 + 114, ya), f.text(326, 18, "Δt = " + nf(f, v.dt) + " s", { a: "end", cls: "mut", halo: true }));
          return fig;
        },
        text: X((w) => w("Su balonu oyununda, yerden {h} m yükseklikteki çatının kenarında duran çocuk A balonunu serbest bırakıyor. Δt = {dt} s sonra, çatı kenarının tam altındaki arkadaşı B topunu yerden düşey yukarı {v0} m/s hızla atıyor. Balonu ve topu noktasal kabul edip hava direncini önemsemeyerek ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "In a water-balloon game a child at the edge of a roof {h} m above the ground releases balloon A. Δt = {dt} s later a friend directly below the roof edge throws ball B vertically upwards from the ground at {v0} m/s. Treating the balloon and the ball as points, ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Bei einem Wasserbombenspiel lässt ein Kind am Rand eines Daches {h} m über dem Boden den Ballon A los. Δt = {dt} s später wirft eine Freundin direkt unter der Dachkante Ball B mit {v0} m/s vom Boden senkrecht nach oben. Betrachte Ballon und Ball als punktförmig und beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
    ],
  });
})();
