// FİZİK · atış hareketleri (11. sınıf, kolay) — K14 aile-50 (#108).
//   anlik-yukseklik : atış hareketinde verilen bir t anında cismin konumu (yüksekliği); düşey konum y = y₀ + v₀ᵧ·t − ½·g·t²
// Yörüngeler ölçeklidir (yatay ve düşey aynı ölçek). Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile50.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";

  // ================= fiz11-atis-anlik-yukseklik-kolay =================
  {
    const { X, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    // ölçekli yörünge: (x0, y0)'dan yatay hız vx, düşey hız vy (yukarı +) ile t1..t2 arası, k px/m
    const yol = (f, x0, y0, vx, vy, t1, t2, k, cls = "plot") => {
      const p = []; for (let i = 0; i <= 40; i++) { const t = t1 + (t2 - t1) * i / 40; p.push([x0 + k * vx * t, y0 - k * (vy * t - 5 * t * t)]); }
      return f.polyline(p, cls);
    };
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    // aynı ölçekte: cismin t anındaki noktası + o noktadan referans çizgisine kesikli düşey çizgi ve "? " etiketi
    const anNokta = (f, s, x, y, yRef, et, etSag, hSag) => {
      s.add(f.dot(x, y, 4), f.dashed(x, y + 5, x, yRef), lg(f, x + (etSag ? 9 : -9), y - 11, et, etSag ? "start" : "end", "b"));
      s.add(f.text(x + (hSag ? 8 : -8), (y + yRef) / 2, "h = ?", { a: hSag ? "start" : "end", cls: "b", halo: true }));
    };
    const aciYay = (f, x, y, rad, a1, a2) => { // a1 → a2 (derece; 0 = sağ, + yukarı) yay
      const P = (a) => [x + rad * Math.cos(a * Math.PI / 180), y - rad * Math.sin(a * Math.PI / 180)], [p1, p2] = [P(a1), P(a2)];
      return f.path(`M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${rad} ${rad} 0 0 ${a2 > a1 ? 0 : 1} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`, "thin");
    };
    const fig = (kind) => (v, f) => {
      if (kind === "golf") { // yerden eğik atış; tam yörünge, t anındaki nokta
        const T = v.vy / 5, R = v.vx * T, k = 230 / R, H = v.vy * v.vy / 20, x0 = 60, yb = 40 + k * H, s = f.svg(340, yb + 30);
        s.add(f.zemin("plain", 20, 320, yb), yol(f, x0, yb, v.vx, v.vy, 0, T, k), f.dot(x0, yb, 3));
        const ux = v.vx / v.v0, uy = v.vy / v.v0;
        s.add(f.arrow(x0, yb, x0 + 42 * ux, yb - 42 * uy, "acc", 8), lg(f, x0 - 6, yb - 46 * uy - 6, "v₀ = " + f.$("v0") + " m/s", "end", "b"));
        s.add(f.dashed(x0, yb, x0 + 44, yb), aciYay(f, x0, yb, 26, 0, v.ang), lg(f, x0 + 34, yb - 9, v.ang + "°"));
        const ini = v.t > v.vy / 10; // tepe noktasından sonra: etiket sağ üstte, "h = ?" solda
        anNokta(f, s, x0 + k * v.vx * v.t, yb - k * v.y, yb, "t = " + f.$("t") + " s", ini, !ini);
        return s;
      }
      if (kind === "kopru") { // köprüden yatay atış, su yüzeyine iniş
        const T = Math.sqrt(v.h / 5), D = v.v0 * T, k = Math.min(140 / v.h, 150 / D), xb = 150, ys = 28, yw = ys + k * v.h, s = f.svg(340, yw + 26);
        s.add(f.su(14, 326, yw), f.rect(78, ys, xb - 78, 8, "obj"), f.rect(100, ys + 8, 18, yw - ys - 8, "obj"));
        s.add(yol(f, xb, ys, v.v0, 0, 0, T, k), f.dot(xb, ys, 3), f.arrow(xb, ys, xb + 40, ys, "acc", 8), lg(f, xb + 46, ys, "v₀ = " + f.$("v0") + " m/s", "start", "b"));
        s.add(f.dimV(68, ys, yw, "h = " + f.$("h") + " m", true, true));
        const xp = xb + k * v.v0 * v.t, yp = ys + 5 * k * v.t * v.t;
        anNokta(f, s, xp, yp, yw, "t = " + f.$("t") + " s", true, false);
        return s;
      }
      if (kind === "dusey") { // düşey yukarı atış; iniş sırasında t anı (atış noktası referans)
        const H = v.v0 * v.v0 / 20, k = 110 / H, yb = 186, yh = yb - 58, s = f.svg(340, yb + 12), xc = 150;
        s.add(f.zemin("plain", 14, 326, yb), f.kisi(xc - 0.35 * 80, yb, 80, 1));
        s.add(f.dashed(xc, yh - k * H, xc, yh - 4), f.line(16, yh, xc + 110, yh, "thin"), lg(f, 16, yh - 10, FC(f, "atış noktası", "release point", "Abwurfpunkt")));
        s.add(f.arrow(xc - 14, yh - 6, xc - 14, yh - 46, "acc", 8), lg(f, xc - 20, yh - 34, "v₀ = " + f.$("v0") + " m/s", "end", "b"));
        const yp = yh - k * v.y;
        s.add(f.dot(xc, yp, 4.5), f.arrow(xc + 14, yp - 10, xc + 14, yp + 14, "ln", 7), lg(f, xc + 24, yp - 6, "t = " + f.$("t") + " s", "start", "b"));
        s.add(f.dimV(xc + 110, yp, yh, "h = ?", false, true));
        return s;
      }
      if (kind === "kule") { // kuleden yatayın altına eğik atış
        const vx = v.v0 * 0.8, T = (-v.vy + Math.sqrt(v.vy * v.vy + 20 * v.h)) / 10, D = vx * T, k = Math.min(150 / v.h, 190 / D), x0 = 124, ys = 26, yb = ys + k * v.h, s = f.svg(340, yb + 26);
        s.add(f.zemin("plain", 20, 330, yb), f.rect(x0 - 34, ys, 34, yb - ys, "obj"), f.dimV(x0 - 46, ys, yb, "h = " + f.$("h") + " m", true, true));
        const p = []; for (let i = 0; i <= 40; i++) { const t = T * i / 40; p.push([x0 + k * vx * t, ys + k * (v.vy * t + 5 * t * t)]); }
        s.add(f.polyline(p, "plot"), f.dot(x0, ys, 3), f.dashed(x0, ys, x0 + 56, ys));
        s.add(f.arrow(x0, ys, x0 + 42 * 0.8, ys + 42 * 0.6, "acc", 8), aciYay(f, x0, ys, 30, 0, -37), lg(f, x0 + 40, ys + 8, "37°"), lg(f, x0 + 62, ys - 2, "v₀ = " + f.$("v0") + " m/s", "start", "b"));
        anNokta(f, s, x0 + k * vx * v.t, ys + k * (v.vy * v.t + 5 * v.t * v.t), yb, "t = " + f.$("t") + " s", true, false);
        return s;
      }
      // kaykay: yerden h₀ yükseklikteki rampa ucundan 37° ile sıçrama (ölçek: rampa + menzil 222 px'e sığar)
      const vx = v.v0 * 0.8, T = (v.vy + Math.sqrt(v.vy * v.vy + 20 * v.h0)) / 10, D = vx * T, Hm = v.h0 + v.vy * v.vy / 20;
      const k = Math.min(110 / Hm, 222 / (D + v.h0 / 0.75)), rw = k * v.h0 / 0.75, x0 = 100 + rw, yb = 30 + k * Hm, ys = yb - k * v.h0, s = f.svg(340, yb + 28);
      s.add(f.zemin("plain", 14, 330, yb), f.poly([[x0 - rw, yb], [x0, ys], [x0, yb]], "obj"), f.dashed(x0 - rw - 18, ys, x0 - 4, ys), f.dimV(x0 - rw - 12, ys, yb, "h₀ = " + f.$("h0") + " m", true, true));
      s.add(yol(f, x0, ys, vx, v.vy, 0, T, k), f.dot(x0, ys, 3), f.arrow(x0, ys, x0 + 30 * 0.8, ys - 30 * 0.6, "acc", 8));
      // 37° etiketi: atış yönü ile yatay arasındaki dilimde, tepeye en yakın ve ≥26 px yüksekliğindeki yerde (kesikli düşey çizgiden uzak);
      // dilim bu kadar açılmıyorsa rampanın tepesindeki ters açıya (rampa yüzeyi ile yatay arası) yazılır.
      const xp = k * vx * v.t, kv = k * vx * vx, dilim = (X) => 0.75 * X - 5 * X * X / kv, disk = 0.5625 - 520 / kv;
      let Xa = null;
      if (disk >= 0) {
        Xa = Math.max(40, (0.75 - Math.sqrt(disk)) * kv / 10);
        if (Xa !== null && dilim(Xa) < 25.5) Xa = null;
        if (Xa !== null && Math.abs(Xa - xp) < 14) Xa = xp - 13 >= 38 && dilim(xp - 13) >= 25.5 ? xp - 13 : (dilim(xp + 14) >= 25.5 ? xp + 14 : null);
      }
      s.add(lg(f, x0 - 12, ys - 16, "v₀ = " + f.$("v0") + " m/s", "end", "b"));
      const L = Xa === null ? 0 : Math.min(Math.max(34, Xa - 12), xp - 3); // sağdaki kesikli yatay referans: yayı geçer, etiketten ve kesikli düşeyden önce biter
      if (Xa !== null) s.add(f.dashed(x0, ys, x0 + L, ys), aciYay(f, x0, ys, 22, 0, 37), f.text(x0 + Xa, ys - dilim(Xa) / 2, "37°", { a: "middle", cls: "mut", halo: true, size: 11 }));
      else s.add(aciYay(f, x0, ys, 18, 180, 217), f.text(x0 - 34, ys + 11, "37°", { a: "middle", cls: "mut", halo: true, size: 11 }));
      const ini = v.t > v.vy / 10, yp = ys - k * (v.vy * v.t - 5 * v.t * v.t);
      s.add(f.dot(x0 + xp, yp, 4), f.dashed(x0 + xp, yp + 5, x0 + xp, yb), lg(f, x0 + xp + (ini ? 9 : -9), yp - 11, "t = " + f.$("t") + " s", ini ? "start" : "end", "b"));
      // "h = ?": rampa üstü ile yer arasındaki boş alanda, kesikli düşeyin yanında; kesikli yataya ve eğriye değmeyecek taraf/yükseklik
      const sol = xp - 48 > L + 3, sagBos = 0.15 * kv - xp - 50 > 0, hy = sol || xp + 6 > L + 3 ? (ys + yb) / 2 : Math.max((ys + yb) / 2, yb - 9);
      s.add(f.text(x0 + xp + (sol || !sagBos ? -7 : 7), hy, "h = ?", { a: sol || !sagBos ? "end" : "start", cls: "b", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-atis-anlik-yukseklik-kolay", subject: "fizik", topic: "atis", grade: 11, level: 1,
      aile: "atis-anlik-yukseklik", outcome: "FİZ.11.1.3", celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1 golf topu: yerden eğik atış, yükselirken ya da inerken t anındaki yükseklik
          vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", v0: { values: [30, 35, 40, 45, 50] }, t: { values: [1, 2, 3, 4, 5] },
            vy: "v0 * sn", vx: "v0 * (1.4 - sn)", y: "vy * t - 5 * t^2" },
          where: ["y >= 5", "vx * t - 5 * t^2 >= 3", "abs(vx - vy) * t > 0.5", "t >= vy / 20"],
          answer: "y", decimals: 0,
          distractors: ["vy * t + 5 * t^2", "v0 * t - 5 * t^2", "vy * t", "vx * t - 5 * t^2"],
          figure: fig("golf"),
          text: X((w) => w("Bir golfçü yerdeki topa vuruyor ve top yerden yatayla {ang}° açı yapacak biçimde v₀ = {v0} m/s süratle havalanıyor. Hava direnci önemsiz olduğuna göre top, vuruştan t = {t} s sonra yerden kaç m yüksektedir? (g = 10 m/s², sin {ang}° = {sn})",
            "A golfer strikes a ball resting on the ground, and the ball leaves the ground at an angle of {ang}° to the horizontal with speed v₀ = {v0} m/s. Neglecting air resistance, how high above the ground, in m, is the ball t = {t} s after the strike? (g = 10 m/s², sin {ang}° = {sn})",
            "Ein Golfspieler schlägt einen am Boden liegenden Ball; der Ball hebt unter dem Winkel {ang}° zur Waagerechten mit dem Betrag v₀ = {v0} m/s ab. Wie hoch über dem Boden ist der Ball t = {t} s nach dem Schlag, in m, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s², sin {ang}° = {sn})")),
          steps: X((w) => [
            w("Düşey ilk hız bileşeni v<sub>0y</sub> = v₀·sin {ang}° = {v0}·{sn} = {vy} m/s; yatay hareket yüksekliği etkilemez.",
              "Vertical component of the initial velocity v<sub>0y</sub> = v₀·sin {ang}° = {v0}·{sn} = {vy} m/s; the horizontal motion does not affect the height.",
              "Senkrechte Komponente der Anfangsgeschwindigkeit v<sub>0y</sub> = v₀·sin {ang}° = {v0}·{sn} = {vy} m/s; die waagerechte Bewegung beeinflusst die Höhe nicht."),
            w("y = v<sub>0y</sub>·t − ½·g·t² = {vy}·{t} − 5·{t}² = {=y} m.",
              "y = v<sub>0y</sub>·t − ½·g·t² = {vy}·{t} − 5·{t}² = {=y} m.",
              "y = v<sub>0y</sub>·t − ½·g·t² = {vy}·{t} − 5·{t}² = {=y} m.")]),
        },
        { // k2 köprüden yatay atılan taş: t anında su yüzeyinden yükseklik
          vars: { h: { values: [30, 40, 45, 50, 60, 80] }, v0: { values: [4, 6, 8, 10, 12] }, t: { values: [1.2, 1.6, 2, 2.4, 2.8, 3] },
            d: "5 * t^2", y: "h - d" },
          where: ["y >= 4", "h - 10 * t^2 >= 2", "abs(10 * t - d) > 0.5", "abs(v0 * t - d) > 0.5", "h - v0 * t >= 2", "abs(y - d) > 0.5", "5 * t^2 >= 0.18 * h"],
          answer: "y", decimals: 1,
          distractors: ["d", "h - 10 * t^2", "h - 10 * t", "h - v0 * t"],
          figure: fig("kopru"),
          text: X((w) => w("Nehir üzerindeki bir köprünün korkuluğundan, su yüzeyinden h = {h} m yükseklikte, bir taş yatay doğrultuda v₀ = {v0} m/s süratle atılıyor. Hava direnci önemsiz olduğuna göre taş, atıldıktan t = {t} s sonra su yüzeyinden kaç m yüksektedir? (g = 10 m/s²)",
            "From the railing of a bridge over a river, h = {h} m above the water surface, a stone is thrown horizontally with speed v₀ = {v0} m/s. Neglecting air resistance, how high above the water surface, in m, is the stone t = {t} s after being thrown? (g = 10 m/s²)",
            "Vom Geländer einer Brücke über einem Fluss, h = {h} m über der Wasseroberfläche, wird ein Stein waagerecht mit dem Betrag v₀ = {v0} m/s geworfen. Wie hoch über der Wasseroberfläche ist der Stein t = {t} s nach dem Wurf, in m, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yatay atışta düşey ilk hız sıfırdır; v₀ yalnız yatay konumu belirler. t sürede düşülen yükseklik ½·g·t² = 5·{t}² = {=d:1} m.",
              "In a horizontal throw the initial vertical velocity is zero; v₀ only sets the horizontal position. Height fallen in time t: ½·g·t² = 5·{t}² = {=d:1} m.",
              "Beim waagerechten Wurf ist die senkrechte Anfangsgeschwindigkeit null; v₀ bestimmt nur die waagerechte Lage. In der Zeit t gefallene Höhe: ½·g·t² = 5·{t}² = {=d:1} m."),
            w("Su yüzeyinden yükseklik: {h} − {=d:1} = {=y:1} m.",
              "Height above the water: {h} − {=d:1} = {=y:1} m.",
              "Höhe über dem Wasser: {h} − {=d:1} = {=y:1} m.")]),
        },
        { // k3 voleybol topu düşey yukarı atılıyor; tepe noktasını geçtikten sonra iniş sırasında
          vars: { v0: { values: [8, 10, 12, 14] }, t: { values: [1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.4] },
            y: "v0 * t - 5 * t^2", Hm: "v0^2 / 20", dn: "5 * (t - v0 / 10)^2" },
          where: ["t > v0 / 10 + 0.1", "y >= 0.5", "abs(y - dn) > 0.3", "abs(y - 5 * t^2) > 0.3"],
          answer: "y", decimals: 2,
          distractors: ["Hm", "v0 * t + 5 * t^2", "dn", "Hm + dn"],
          figure: fig("dusey"),
          text: X((w) => w("Bir voleybolcu servisten önce topu elinden düşey yukarı doğru v₀ = {v0} m/s süratle fırlatıyor. Top tepe noktasına çıkıp geri inmeye başlıyor. Hava direnci önemsiz olduğuna göre top, fırlatıldıktan t = {t} s sonra atıldığı noktanın kaç m yukarısındadır? (g = 10 m/s²)",
            "Before serving, a volleyball player tosses the ball vertically upwards with speed v₀ = {v0} m/s. The ball reaches its highest point and starts to come back down. Neglecting air resistance, how far above the release point, in m, is the ball t = {t} s after the toss? (g = 10 m/s²)",
            "Vor dem Aufschlag wirft ein Volleyballspieler den Ball mit dem Betrag v₀ = {v0} m/s senkrecht nach oben. Der Ball erreicht seinen höchsten Punkt und beginnt wieder zu fallen. Wie weit über dem Abwurfpunkt ist der Ball t = {t} s nach dem Wurf, in m, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Konum–zaman bağıntısı hem çıkışta hem inişte geçerlidir: y = v₀·t − ½·g·t² (yukarı +).",
              "The position–time relation holds both on the way up and on the way down: y = v₀·t − ½·g·t² (upwards +).",
              "Die Orts-Zeit-Beziehung gilt beim Steigen und beim Fallen: y = v₀·t − ½·g·t² (nach oben +)."),
            w("y = {v0}·{t} − 5·{t}² = {=y:2} m (tepe noktası {=Hm:2} m'de, top bundan {=dn:2} m inmiş).",
              "y = {v0}·{t} − 5·{t}² = {=y:2} m (the top is at {=Hm:2} m; the ball has dropped {=dn:2} m from it).",
              "y = {v0}·{t} − 5·{t}² = {=y:2} m (der Scheitel liegt bei {=Hm:2} m; der Ball ist {=dn:2} m davon gefallen).")]),
        },
        { // k4 gözlem kulesinden yatayın 37° altına eğik (aşağı) atış
          vars: { h: { values: [40, 45, 60, 80] }, v0: { values: [10, 15, 20, 25] }, t: { values: [1, 2] },
            vy: "v0 * 0.6", y: "h - vy * t - 5 * t^2" },
          where: ["y >= 3", "h - v0 * t - 5 * t^2 >= 2", "abs(y - (h - 5 * t^2)) > 0.5", "0.8 * v0 * t * min(150 / h, 1900 / (0.8 * v0 * (sqrt(0.36 * v0^2 + 20 * h) - 0.6 * v0))) >= 50"],
          answer: "y", decimals: 0,
          distractors: ["h - vy * t + 5 * t^2", "h - v0 * t - 5 * t^2", "h - 5 * t^2", "h + vy * t - 5 * t^2"],
          figure: fig("kule"),
          text: X((w) => w("Yerden h = {h} m yükseklikteki bir gözlem kulesinin tepesinden bir taş, yatayın 37° altına doğru v₀ = {v0} m/s süratle atılıyor. Hava direnci önemsiz olduğuna göre taş, atıldıktan t = {t} s sonra yerden kaç m yüksektedir? (g = 10 m/s², sin 37° = 0,6)",
            "From the top of an observation tower h = {h} m above the ground, a stone is thrown at 37° below the horizontal with speed v₀ = {v0} m/s. Neglecting air resistance, how high above the ground, in m, is the stone t = {t} s after being thrown? (g = 10 m/s², sin 37° = 0.6)",
            "Von der Spitze eines Aussichtsturms h = {h} m über dem Boden wird ein Stein unter 37° unter der Waagerechten mit dem Betrag v₀ = {v0} m/s geworfen. Wie hoch über dem Boden ist der Stein t = {t} s nach dem Wurf, in m, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s², sin 37° = 0,6)")),
          steps: X((w) => [
            w("Düşey ilk hız aşağı yönlüdür: v<sub>0y</sub> = v₀·sin 37° = {=vy:1} m/s. t sürede düşey yer değiştirme (aşağı) v<sub>0y</sub>·t + ½·g·t² = {=vy*t:1} + {=5*t^2} = {=h-y:1} m.",
              "The initial vertical velocity points downwards: v<sub>0y</sub> = v₀·sin 37° = {=vy:1} m/s. Vertical displacement (down) in time t: v<sub>0y</sub>·t + ½·g·t² = {=vy*t:1} + {=5*t^2} = {=h-y:1} m.",
              "Die senkrechte Anfangsgeschwindigkeit zeigt nach unten: v<sub>0y</sub> = v₀·sin 37° = {=vy:1} m/s. Senkrechte Verschiebung (nach unten) in der Zeit t: v<sub>0y</sub>·t + ½·g·t² = {=vy*t:1} + {=5*t^2} = {=h-y:1} m."),
            w("Yerden yükseklik: {h} − {=h-y:1} = {=y} m.",
              "Height above the ground: {h} − {=h-y:1} = {=y} m.",
              "Höhe über dem Boden: {h} − {=h-y:1} = {=y} m.")]),
        },
        { // k5 kaykaycı, yerden h₀ yüksekteki rampa ucundan 37° ile sıçrıyor
          vars: { h0: { values: [0.8, 1, 1.2, 1.5] }, v0: { values: [5, 6, 8, 10] }, t: { values: [0.4, 0.6, 0.8, 1] },
            vy: "v0 * 0.6", y: "h0 + vy * t - 5 * t^2" },
          where: ["y >= 0.2", "vy * t - 5 * t^2 >= 0.1", "abs(y - (h0 + vy * t)) > 0.05", ex("y", 2)],
          answer: "y", decimals: 2,
          distractors: ["vy * t - 5 * t^2", "h0 + vy * t + 5 * t^2", "h0 + v0 * t - 5 * t^2", "h0 + vy * t"],
          figure: fig("kaykay"),
          text: X((w) => w("Bir kaykaycı, ucu yerden h₀ = {h0} m yüksekte olan bir rampanın ucundan yatayla 37° açı yapacak biçimde v₀ = {v0} m/s süratle havalanıyor. Kaykaycıyı noktasal cisim kabul edip hava direncini önemsemezsek kaykaycı, rampadan ayrıldıktan t = {t} s sonra yerden kaç m yüksektedir? (g = 10 m/s², sin 37° = 0,6)",
            "A skateboarder leaves the end of a ramp, which is h₀ = {h0} m above the ground, at an angle of 37° to the horizontal with speed v₀ = {v0} m/s. Treating the skateboarder as a point object and neglecting air resistance, how high above the ground, in m, is the skateboarder t = {t} s after leaving the ramp? (g = 10 m/s², sin 37° = 0.6)",
            "Ein Skateboarder verlässt das Ende einer Rampe, das h₀ = {h0} m über dem Boden liegt, unter 37° zur Waagerechten mit dem Betrag v₀ = {v0} m/s. Wie hoch über dem Boden ist der Skateboarder t = {t} s nach dem Verlassen der Rampe, in m, wenn man ihn als Massenpunkt betrachtet und den Luftwiderstand vernachlässigt? (g = 10 m/s², sin 37° = 0,6)")),
          steps: X((w) => [
            w("v<sub>0y</sub> = v₀·sin 37° = {=vy:1} m/s. Rampa ucuna göre t anındaki düşey konum v<sub>0y</sub>·t − ½·g·t² = {=vy*t:2} − {=5*t^2:2} = {=y-h0:2} m.",
              "v<sub>0y</sub> = v₀·sin 37° = {=vy:1} m/s. Vertical position relative to the ramp end at time t: v<sub>0y</sub>·t − ½·g·t² = {=vy*t:2} − {=5*t^2:2} = {=y-h0:2} m.",
              "v<sub>0y</sub> = v₀·sin 37° = {=vy:1} m/s. Senkrechte Lage relativ zum Rampenende zur Zeit t: v<sub>0y</sub>·t − ½·g·t² = {=vy*t:2} − {=5*t^2:2} = {=y-h0:2} m."),
            w("Yerden yükseklik: h₀ + {=y-h0:2} = {h0} + {=y-h0:2} = {=y:2} m.",
              "Height above the ground: h₀ + {=y-h0:2} = {h0} + {=y-h0:2} = {=y:2} m.",
              "Höhe über dem Boden: h₀ + {=y-h0:2} = {h0} + {=y-h0:2} = {=y:2} m.")]),
        },
      ],
    });
  }
})();
