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
})();
