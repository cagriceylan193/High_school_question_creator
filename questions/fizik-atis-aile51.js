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
})();
