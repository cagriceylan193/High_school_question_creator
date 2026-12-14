// FİZİK · cembersel (12. sınıf) — açık uçlu kalıplar (#79, aile40-12).
//   Konik sarkaç (yazılı, FİZ.11.1.10): lunapark zincirli salıncağı, dönen avize, çekiç atma antrenmanı, tavana asılı oyuncak uçak,
//   direk topu; sürtünmesiz eğimli viraj (yazılı, FİZ.11.1.10): otoyol virajı, velodrom, demiryolu deveri, bob kızağı duvarı, test pisti.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---- dosyaya özel çizim yardımcıları (figures.js parçalarıyla) ----
  // elips: kesikli yörünge (polyline, açık/koyu temada aynı); aciYay: (cx, cy) çevresinde a1 → a2 derece (SVG açısı, saat yönü +)
  const elips = (f, cx, cy, a, b, cls = "dash") => { const p = []; for (let i = 0; i <= 56; i++) { const t = (i / 56) * 2 * Math.PI; p.push([cx + a * Math.cos(t), cy + b * Math.sin(t)]); } return f.polyline(p, cls); };
  const aciYay = (f, cx, cy, rr, a1, a2) => { const p = []; for (let i = 0; i <= 18; i++) { const t = ((a1 + ((a2 - a1) * i) / 18) * Math.PI) / 180; p.push([cx + rr * Math.cos(t), cy + rr * Math.sin(t)]); } return f.polyline(p, "thin"); };
  const kutup = (cx, cy, rr, aDeg) => [cx + rr * Math.cos((aDeg * Math.PI) / 180), cy + rr * Math.sin((aDeg * Math.PI) / 180)];

  // ---------- fiz12-cembersel-konik-sarkac-acik: konik sarkaç — gerilme / yarıçap / sürat / periyot; durum değişince yeni değer ----------
  { // aile cembersel-konik-sarkac
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
    const TRIG = ["(g = 10 m/s²; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)", "(g = 10 m/s²; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)", "(g = 10 m/s²; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)"];
    // ip (askı noktası px, py; boy Lp piksel; düşeyle th derece; yon +1 sağ): düşey kesikli eksen + açı yayı + θ etiketi; dönüş uç noktası
    const ip = (f, s, px, py, Lp, th, yon, thEt) => {
      const t = (th * Math.PI) / 180, bx = px + yon * Lp * Math.sin(t), by = py + Lp * Math.cos(t);
      s.add(f.dashed(px, py, px, by + 16), aciYay(f, px, py, 22, 90 - yon * th, 90));
      if (thEt) { const [lx, ly] = kutup(px, py, 40, 90 - (yon * th) / 2); s.add(f.text(lx, ly + 2, thEt, { halo: true, size: 12 })); }
      return [bx, by];
    };
    const ipEt = (f, px, py, bx, by, et) => { // ipin ortasında, dış yanda boy etiketi
      const L = Math.hypot(bx - px, by - py), nx = (by - py) / L, ny = -(bx - px) / L, sg = bx >= px ? 1 : -1;
      return f.text((px + bx) / 2 + sg * nx * 14, (py + by) / 2 + sg * ny * 14, et, { a: sg > 0 ? "start" : "end", halo: true, size: 12 });
    };
    const figs = {
      1: (v, f) => { // zincirli salıncak: askı noktası eksenden d uzakta; ölçek 12 px/m
        const s = f.svg(340, 236), cx = 170, ya = 50, yg = 224, k = 12, dx = v.d * k, ax = cx + dx;
        s.add(f.ground(20, 320, yg), f.rect(cx - 5, ya, 10, yg - ya, "obj"), f.poly([[cx - dx - 8, ya], [cx, ya - 28], [cx + dx + 8, ya]], "obj"));
        const t = (v.ang * Math.PI) / 180, lx = cx - dx - v.L * k * Math.sin(t), ly = ya + v.L * k * Math.cos(t);
        const [bx, by] = ip(f, s, ax, ya, v.L * k, v.ang, 1, "θ");
        s.add(elips(f, cx, by, bx - cx, 0.15 * (bx - cx)), f.line(cx - dx, ya, lx, ly), f.rect(lx - 10, ly, 20, 9, "obj", 2), f.line(ax, ya, bx, by), f.rect(bx - 10, by, 20, 9, "obj", 2),
          f.dashed(cx - dx, ya, cx - dx, by + 0.15 * (bx - cx) + 24), f.dimH(cx - dx, cx, by + 0.15 * (bx - cx) + 20, "d = " + f.n(v.d) + " m", true), ipEt(f, ax, ya, bx, by, "L = " + f.n(v.L) + " m"),
          f.text(bx, by + 22, FC(f, "koltuk", "seat", "Sitz"), { cls: "mut", size: 11, halo: true }));
        return s;
      },
      2: (v, f) => { // tavandan kabloyla asılı avize; çember yarıçapı ölçülmüş; ölçek 55 px/m
        const s = f.svg(300, 232), px = 150, py = 20, k = 55, Lp = v.L * k, rp = v.r * k, bx = px + rp, by = py + Math.sqrt(Lp * Lp - rp * rp);
        s.add(f.tavan(70, 230, py), f.dashed(px, py, px, by + 24), elips(f, px, by, rp, Math.max(7, 0.2 * rp)), f.line(px, py, bx, by),
          f.poly([[bx - 9, by], [bx + 9, by], [bx + 15, by + 11], [bx - 15, by + 11]], "obj"), f.circle(bx, by + 15, 4, "lamp"),
          f.dimH(px, bx, by + 34, "r = " + f.n(v.r, 2) + " m", true), ipEt(f, px, py, bx, by, "L = " + f.n(v.L) + " m"));
        return s;
      },
      3: (v, f) => { // çekiç atma: eller dönme ekseninde; tel yatayla α (gerçek açı); ölçek 50 px/m
        const s = f.svg(340, 210), cx = 104, yb = 196, h = 90, hx = cx + 0.35 * h, hy = yb - 0.68 * h, k = 50;
        const bx = hx + v.r * k, by = hy + v.r * k * (10 * v.r) / (v.v * v.v), b = 0.24 * v.r * k;
        s.add(f.ground(20, 320, yb), elips(f, hx, by, v.r * k, b), f.dashed(hx, hy - 30, hx, by + b + 4), f.kisi(cx, yb, h, 1),
          f.line(hx, hy, bx, by), f.circle(bx, by, 7, "obj"), f.dashed(hx, hy, hx + 60, hy), aciYay(f, hx, hy, 34, 0, (Math.atan2(by - hy, bx - hx) * 180) / Math.PI),
          f.text(hx + 48, hy + 9, "α", { halo: true, size: 12 }), f.arrow(hx + 18, by + b, hx - 14, by + b, "acc", 7),
          f.dimH(hx, bx, hy - 26, "r = " + f.n(v.r) + " m", false), f.text(bx + 11, by - 4, "v = " + f.n(v.v) + " m/s", { a: "start", halo: true, size: 12 }),
          f.text(bx + 11, by + 12, "m = " + f.n(v.m) + " kg", { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // tavana asılı pervaneli oyuncak uçak; ilk açı a1 (sürekli), yeni açı a2 (kesikli); ölçek 100 px/m
        const s = f.svg(330, 210), px = 140, py = 22, k = 100;
        s.add(f.tavan(70, 250, py));
        const [bx, by] = ip(f, s, px, py, v.L * k, v.a1, 1, "θ");
        const t2 = (v.a2 * Math.PI) / 180, gx = px - v.L * k * Math.sin(t2), gy = py + v.L * k * Math.cos(t2);
        s.add(elips(f, px, by, bx - px, 0.2 * (bx - px)), f.line(px, py, bx, by), f.line(px, py, gx, gy, "ghost"), f.circle(gx, gy, 4, "ghost"),
          aciYay(f, px, py, 30, 90, 90 + v.a2), f.text(...kutup(px, py, 44, 90 + v.a2 / 2), "θ'", { halo: true, size: 12, cls: "mut" }),
          f.poly([[bx - 16, by - 2], [bx + 14, by - 3], [bx + 18, by], [bx + 14, by + 3], [bx - 16, by + 2]], "obj"), f.poly([[bx - 2, by - 1], [bx + 4, by - 1], [bx - 4, by + 12], [bx - 9, by + 12]], "obj"),
          f.poly([[bx - 16, by - 2], [bx - 20, by - 9], [bx - 13, by - 2]], "obj"), f.line(bx + 19, by - 6, bx + 19, by + 6, "thick"),
          ipEt(f, px, py, bx, by, "L = " + f.n(v.L) + " m"), f.text(gx - 8, gy + 16, FC(f, "yeni durum", "new state", "neuer Zustand"), { cls: "mut", size: 11, halo: true }));
        return s;
      },
      5: (v, f) => { // direk topu: direk 3 m, ip L, gerçek açı (cosθ = g/(ω²L)); ölçek 50 px/m
        const s = f.svg(300, 226), px = 112, yg = 212, k = 50, py = yg - 3 * k, w = 6 / v.Tp, c = 10 / (w * w * v.L), t = Math.acos(c);
        const bx = px + v.L * k * Math.sin(t), by = py + v.L * k * c;
        s.add(f.ground(30, 280, yg), elips(f, px, by, bx - px, 0.16 * (bx - px)), f.rect(px - 4, py, 8, yg - py, "obj"), f.dashed(px, py, px, py - 10),
          f.line(px, py, bx, by), f.circle(bx, by, 9, "obj"), f.arrow(px + 20, by + 0.16 * (bx - px), px - 14, by + 0.16 * (bx - px), "acc", 7),
          ipEt(f, px, py, bx, by, "L = " + f.n(v.L) + " m"), f.text(bx, by + 22, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }),
          f.text(px + 10, yg - 14, FC(f, "direk", "pole", "Mast"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-konik-sarkac-acik", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-konik-sarkac", outcome: "FİZ.11.1.10",
      type: "yazili",
      parts: [P("N", "T", 0, ["Zincirdeki gerilme kuvveti kaç N'dur?", "What is the tension in the chain, in N?", "Wie groß ist die Zugkraft in der Kette in N?"], ["T·cosθ = m·g", "T·cosθ = m·g", "T·cosθ = m·g"]),
        P("m/s", "v", 1, ["Koltuğun sürati kaç m/s'dir?", "What is the speed of the seat, in m/s?", "Wie groß ist die Geschwindigkeit des Sitzes in m/s?"], ["tanθ = v²/(r·g)", "tanθ = v²/(r·g)", "tanθ = v²/(r·g)"])],
      scenarios: [
        { // k1: zincirli salıncak — askı noktası eksenden d uzakta (r = d + L·sinθ): gerilme, sonra koltuğun sürati
          vars: { m: { values: [50, 55, 60, 70, 80] }, L: { values: [4, 5, 6] }, d: { values: [3, 4, 5] }, s: { values: [1, 2] },
            ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", T: "m * 10 / cs", r: "d + L * sn", v: "sqrt(r * 10 * sn / cs)" },
          figure: figs[1],
          text: X((w) => w("Bir lunaparktaki zincirli salıncakta koltuklar, dönen tepe halkasına L = {L} m uzunluğundaki hafif zincirlerle asılıdır; zincirlerin bağlandığı noktalar dönme ekseninden d = {d} m uzaktadır. Salıncak sabit hızla dönerken zincirler düşeyle θ = {ang}° açı yapıyor ve her koltuk yatay bir çember üzerinde düzgün dönüyor. Bir koltuk ile içindeki çocuğun toplam kütlesi {m} kg'dır. " + TRIG[0] + " " + SON[0],
            "On a chair-swing ride at a fair, the seats hang from the rotating top ring by light chains of length L = {L} m; the chains are fixed at points d = {d} m from the axis of rotation. While the ride turns at a constant rate, the chains make an angle θ = {ang}° with the vertical and each seat moves uniformly on a horizontal circle. A seat together with the child in it has a total mass of {m} kg. " + TRIG[1] + " " + SON[1],
            "Bei einem Kettenkarussell hängen die Sitze an leichten Ketten der Länge L = {L} m am rotierenden oberen Ring; die Ketten sind in d = {d} m Abstand von der Drehachse befestigt. Während sich das Karussell gleichmäßig dreht, bilden die Ketten mit der Senkrechten den Winkel θ = {ang}° und jeder Sitz bewegt sich gleichförmig auf einem waagerechten Kreis. Ein Sitz hat zusammen mit dem Kind darin die Masse {m} kg. " + TRIG[2] + " " + SON[2])),
          parts: [
            P("N", "T", 0, ["Zincirdeki gerilme kuvveti kaç N'dur?", "What is the tension in the chain, in N?", "Wie groß ist die Zugkraft in der Kette in N?"],
              ["Koltuk düşey doğrultuda hızlanmadığından zincir kuvvetinin düşey bileşeni ağırlığı dengeler: T·cosθ = m·g ⇒ T = m·g / cosθ = {m}·10 / {cs} ≈ {T:0} N.",
                "The seat has no vertical acceleration, so the vertical component of the chain force balances the weight: T·cosθ = m·g ⇒ T = m·g / cosθ = {m}·10 / {cs} ≈ {T:0} N.",
                "Der Sitz wird senkrecht nicht beschleunigt, also gleicht die senkrechte Komponente der Kettenkraft die Gewichtskraft aus: T·cosθ = m·g ⇒ T = m·g / cosθ = {m}·10 / {cs} ≈ {T:0} N."]),
            P("m/s", "v", 1, ["Koltuğun sürati kaç m/s'dir?", "What is the speed of the seat, in m/s?", "Wie groß ist die Geschwindigkeit des Sitzes in m/s?"],
              ["Koltuğun döndüğü çemberin yarıçapı r = d + L·sinθ = {d} + {L}·{sn} = {r:2} m. Yatayda T·sinθ = m·v²/r, düşeyde T·cosθ = m·g; oranlanırsa tanθ = v²/(r·g) ⇒ v = √(r·g·tanθ) = √({r:2}·10·{sn}/{cs}) ≈ {v:1} m/s.",
                "The radius of the seat's circle is r = d + L·sinθ = {d} + {L}·{sn} = {r:2} m. Horizontally T·sinθ = m·v²/r, vertically T·cosθ = m·g; dividing gives tanθ = v²/(r·g) ⇒ v = √(r·g·tanθ) = √({r:2}·10·{sn}/{cs}) ≈ {v:1} m/s.",
                "Der Radius des Sitzkreises ist r = d + L·sinθ = {d} + {L}·{sn} = {r:2} m. Waagerecht T·sinθ = m·v²/r, senkrecht T·cosθ = m·g; geteilt ergibt sich tanθ = v²/(r·g) ⇒ v = √(r·g·tanθ) = √({r:2}·10·{sn}/{cs}) ≈ {v:1} m/s."])],
        },
        { // k2: avize — açı verilmez, ölçülen çember yarıçapından (L, r → h); gerilme, sonra dönme periyodu
          vars: { s: { values: [1, 2] }, sn: "pick(s, 0.6, 0.28)", cs: "pick(s, 0.8, 0.96)", L: { values: [1.5, 2, 2.5, 3] }, m: { values: [4, 5, 6, 8] },
            r: "L * sn", h: "L * cs", T: "m * 10 / cs", Tp: "6 * sqrt(h / 10)" },
          figure: figs[2],
          text: X((w) => w("Bir restoranda tavana L = {L} m uzunluğundaki hafif bir kabloyla asılı {m} kg kütleli bir avize, temizlik sırasında itildikten sonra yatay bir çember üzerinde düzgün dönmeye başlıyor. Avizenin döndüğü çemberin yarıçapı r = {r:2} m olarak ölçülüyor. Avizeyi noktasal cisim kabul ediniz. (g = 10 m/s², π = 3) " + SON[0],
            "In a restaurant, a chandelier of mass {m} kg hangs from the ceiling on a light cable of length L = {L} m. After being pushed during cleaning, it starts moving uniformly on a horizontal circle. The radius of this circle is measured as r = {r:2} m. Treat the chandelier as a point mass. (g = 10 m/s², π = 3) " + SON[1],
            "In einem Restaurant hängt ein Kronleuchter der Masse {m} kg an einem leichten Kabel der Länge L = {L} m an der Decke. Nachdem er beim Putzen angestoßen wurde, bewegt er sich gleichförmig auf einem waagerechten Kreis. Der Radius dieses Kreises wird zu r = {r:2} m gemessen. Betrachte den Kronleuchter als Massenpunkt. (g = 10 m/s², π = 3) " + SON[2])),
          parts: [
            P("N", "T", 1, ["Kablodaki gerilme kuvveti kaç N'dur?", "What is the tension in the cable, in N?", "Wie groß ist die Zugkraft im Kabel in N?"],
              ["Askı noktası çember düzleminin h = √(L² − r²) = √({L}² − {r:2}²) = {h:2} m yukarısındadır; cosθ = h / L = {cs}. Düşeyde denge: T·cosθ = m·g ⇒ T = m·g·L / h = {m}·10·{L} / {h:2} ≈ {T:1} N.",
                "The suspension point is h = √(L² − r²) = √({L}² − {r:2}²) = {h:2} m above the plane of the circle; cosθ = h / L = {cs}. Vertical balance: T·cosθ = m·g ⇒ T = m·g·L / h = {m}·10·{L} / {h:2} ≈ {T:1} N.",
                "Der Aufhängepunkt liegt h = √(L² − r²) = √({L}² − {r:2}²) = {h:2} m über der Kreisebene; cosθ = h / L = {cs}. Senkrechtes Gleichgewicht: T·cosθ = m·g ⇒ T = m·g·L / h = {m}·10·{L} / {h:2} ≈ {T:1} N."]),
            P("s", "Tp", 2, ["Avizenin bir tam dönüşü kaç saniye sürer?", "How many seconds does one full revolution of the chandelier take?", "Wie viele Sekunden dauert ein voller Umlauf des Kronleuchters?"],
              ["tanθ = v²/(r·g) ve v = 2π·r / P birleştirilirse (tanθ = r / h): P = 2π·√(h / g) = 2·3·√({h:2} / 10) ≈ {Tp:2} s. Periyot yalnız askı noktasının çember düzleminden yüksekliğine bağlıdır.",
                "Combining tanθ = v²/(r·g) with v = 2π·r / P (tanθ = r / h): P = 2π·√(h / g) = 2·3·√({h:2} / 10) ≈ {Tp:2} s. The period depends only on the height of the suspension point above the plane of the circle.",
                "Aus tanθ = v²/(r·g) und v = 2π·r / P (tanθ = r / h) folgt P = 2π·√(h / g) = 2·3·√({h:2} / 10) ≈ {Tp:2} s. Die Umlaufdauer hängt nur von der Höhe des Aufhängepunkts über der Kreisebene ab."])],
        },
        { // k3: çekiç atma antrenmanı — sürat ve yarıçap verilir; tel gerilmesi (√(a² + g²)), sonra telin yatayla açısı
          vars: { m: { values: [4, 5, 6, 7.26] }, v: { values: [7, 8, 9, 10] }, r: { values: [1.5, 1.6, 1.8] },
            a: "v * v / r", T: "m * sqrt(a * a + 100)", ta: "10 / a" },
          figure: figs[3],
          text: X((w) => w("Çekiç atma antrenmanında bir sporcu {m} kg kütleli çekici yavaşça döndürüyor. Sporcunun elleri dönme ekseni üzerinde sabit kabul ediliyor; çekicin başı ellerin biraz altında, yarıçapı r = {r} m olan yatay bir çember üzerinde v = {v} m/s süratle düzgün dönüyor. Tel ve tutamağın kütlesi önemsizdir; tel yatay değildir, yatayla α açısı yapar. Hava direncini önemsemeyiniz. (g = 10 m/s²) " + SON[0],
            "In hammer-throw training an athlete slowly swings a hammer of mass {m} kg. The athlete's hands are taken as a fixed point on the axis of rotation; the hammer head moves uniformly at v = {v} m/s on a horizontal circle of radius r = {r} m slightly below the hands. The wire and handle are massless; the wire is not horizontal but makes an angle α with the horizontal. Ignore air resistance. (g = 10 m/s²) " + SON[1],
            "Im Hammerwurf-Training schwingt eine Athletin langsam einen Hammer der Masse {m} kg. Ihre Hände gelten als fester Punkt auf der Drehachse; der Hammerkopf bewegt sich etwas unterhalb der Hände gleichförmig mit v = {v} m/s auf einem waagerechten Kreis mit dem Radius r = {r} m. Draht und Griff sind masselos; der Draht ist nicht waagerecht, sondern bildet mit der Waagerechten den Winkel α. Vernachlässige den Luftwiderstand. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("N", "T", 0, ["Teldeki gerilme kuvveti kaç N'dur?", "What is the tension in the wire, in N?", "Wie groß ist die Zugkraft im Draht in N?"],
              ["Merkezcil ivme a = v²/r = {v}² / {r} ≈ {a:2} m/s². Tel kuvvetinin yatay bileşeni m·a'yı, düşey bileşeni m·g'yi sağlar: T = √((m·a)² + (m·g)²) = m·√(a² + g²) = {m}·√({a:2}² + 10²) ≈ {T:0} N.",
                "Centripetal acceleration a = v²/r = {v}² / {r} ≈ {a:2} m/s². The horizontal component of the wire force supplies m·a and the vertical component m·g: T = √((m·a)² + (m·g)²) = m·√(a² + g²) = {m}·√({a:2}² + 10²) ≈ {T:0} N.",
                "Zentripetalbeschleunigung a = v²/r = {v}² / {r} ≈ {a:2} m/s². Die waagerechte Komponente der Drahtkraft liefert m·a, die senkrechte m·g: T = √((m·a)² + (m·g)²) = m·√(a² + g²) = {m}·√({a:2}² + 10²) ≈ {T:0} N."]),
            P("", "ta", 2, ["Telin yatayla yaptığı α açısının tanjantı (tanα) kaçtır?", "What is the tangent of the angle α between the wire and the horizontal (tanα)?", "Wie groß ist der Tangens des Winkels α zwischen Draht und Waagerechter (tanα)?"],
              ["tanα = (düşey bileşen) / (yatay bileşen) = m·g / (m·v²/r) = g·r / v² = 10·{r} / {v}² ≈ {ta:2}. Sürat arttıkça tel yataya yaklaşır ama hiçbir zaman tam yatay olmaz.",
                "tanα = (vertical component) / (horizontal component) = m·g / (m·v²/r) = g·r / v² = 10·{r} / {v}² ≈ {ta:2}. The faster the hammer, the closer the wire gets to horizontal, but it is never exactly horizontal.",
                "tanα = (senkrechte Komponente) / (waagerechte Komponente) = m·g / (m·v²/r) = g·r / v² = 10·{r} / {v}² ≈ {ta:2}. Je schneller der Hammer, desto flacher der Draht, aber nie genau waagerecht."])],
        },
        { // k4: tavana asılı pervaneli oyuncak uçak — açı a1'de sürat; pervane ayarlanınca açı a2 olur, yeni sürat
          vars: { L: { values: [0.8, 1, 1.2, 1.5] }, s: { values: [1, 2] }, a1: "pick(s, 53, 37)", a2: "pick(s, 37, 53)",
            sn1: "pick(s, 0.8, 0.6)", cs1: "pick(s, 0.6, 0.8)", sn2: "pick(s, 0.6, 0.8)", cs2: "pick(s, 0.8, 0.6)",
            v1: "sqrt(10 * L * sn1 * sn1 / cs1)", v2: "sqrt(10 * L * sn2 * sn2 / cs2)" },
          figure: figs[4],
          text: X((w) => w("Tavandaki bir kancaya L = {L} m uzunluğunda hafif bir iple bağlı pervaneli oyuncak bir uçak, pervanesi çalışırken yatay bir çember üzerinde düzgün dönüyor; ip düşeyle θ = {a1}° açı yapıyor. Pervanenin itmesi yalnız hava direncini karşılıyor; uçağın kanatlarındaki kaldırma kuvvetini önemsemeyiniz ve uçağı noktasal cisim kabul ediniz. " + TRIG[0] + " " + SON[0],
            "A toy aeroplane with a propeller, tied to a hook in the ceiling by a light string of length L = {L} m, moves uniformly on a horizontal circle while its propeller runs; the string makes an angle θ = {a1}° with the vertical. The propeller's thrust only balances air resistance; ignore the lift on the wings and treat the aeroplane as a point mass. " + TRIG[1] + " " + SON[1],
            "Ein Spielzeugflugzeug mit Propeller hängt an einer leichten Schnur der Länge L = {L} m an einem Deckenhaken und bewegt sich bei laufendem Propeller gleichförmig auf einem waagerechten Kreis; die Schnur bildet mit der Senkrechten den Winkel θ = {a1}°. Der Propellerschub gleicht nur den Luftwiderstand aus; vernachlässige den Auftrieb an den Flügeln und betrachte das Flugzeug als Massenpunkt. " + TRIG[2] + " " + SON[2])),
          parts: [
            P("m/s", "v1", 2, ["Uçağın sürati kaç m/s'dir?", "What is the speed of the aeroplane, in m/s?", "Wie groß ist die Geschwindigkeit des Flugzeugs in m/s?"],
              ["r = L·sinθ = {L}·{sn1} = {=L*sn1:2} m. tanθ = v²/(r·g) ⇒ v = √(r·g·tanθ) = √({=L*sn1:2}·10·{sn1}/{cs1}) ≈ {v1:2} m/s.",
                "r = L·sinθ = {L}·{sn1} = {=L*sn1:2} m. tanθ = v²/(r·g) ⇒ v = √(r·g·tanθ) = √({=L*sn1:2}·10·{sn1}/{cs1}) ≈ {v1:2} m/s.",
                "r = L·sinθ = {L}·{sn1} = {=L*sn1:2} m. tanθ = v²/(r·g) ⇒ v = √(r·g·tanθ) = √({=L*sn1:2}·10·{sn1}/{cs1}) ≈ {v1:2} m/s."]),
            P("m/s", "v2", 2, ["Pervanenin dönme hızı ayarlanınca uçak yeni bir yatay çember üzerinde düzgün dönmeye başlıyor ve ip düşeyle θ' = {a2}° açı yapıyor. Uçağın yeni sürati kaç m/s olur?", "After the propeller speed is adjusted, the aeroplane moves uniformly on a new horizontal circle and the string makes θ' = {a2}° with the vertical. What is the new speed of the aeroplane, in m/s?", "Nachdem die Propellerdrehzahl verstellt wurde, bewegt sich das Flugzeug gleichförmig auf einem neuen waagerechten Kreis und die Schnur bildet θ' = {a2}° mit der Senkrechten. Wie groß ist die neue Geschwindigkeit des Flugzeugs in m/s?"],
              ["İp boyu değişmez, çemberin yarıçapı değişir: r' = L·sin{a2}° = {=L*sn2:2} m. v' = √(r'·g·tan{a2}°) = √({=L*sn2:2}·10·{sn2}/{cs2}) ≈ {v2:2} m/s ({if:a2 > a1|açı büyüdüğü için sürat artar|açı küçüldüğü için sürat azalır}).",
                "The string length is unchanged, the radius changes: r' = L·sin{a2}° = {=L*sn2:2} m. v' = √(r'·g·tan{a2}°) = √({=L*sn2:2}·10·{sn2}/{cs2}) ≈ {v2:2} m/s ({if:a2 > a1|a larger angle means a higher speed|a smaller angle means a lower speed}).",
                "Die Schnurlänge bleibt gleich, der Radius ändert sich: r' = L·sin{a2}° = {=L*sn2:2} m. v' = √(r'·g·tan{a2}°) = √({=L*sn2:2}·10·{sn2}/{cs2}) ≈ {v2:2} m/s ({if:a2 > a1|größerer Winkel, größere Geschwindigkeit|kleinerer Winkel, kleinere Geschwindigkeit})."])],
        },
        { // k5: direk topu — tur sayısı ve süreden ω; çember düzleminin askı noktasına uzaklığı (ters), sonra ip gerilmesi
          vars: { m: { values: [0.3, 0.4, 0.5] }, L: { values: [1.5, 1.8, 2.1] }, Tp: { values: [1, 1.2, 1.5] }, n: { values: [4, 5, 6] },
            t: "n * Tp", w: "6 / Tp", h: "10 / (w * w)", T: "m * w * w * L" },
          figure: figs[5],
          text: X((w) => w("Bir okul bahçesindeki direk topu oyununda {m} kg kütleli top, 3 m yüksekliğindeki direğin tepesine bağlı L = {L} m uzunluğundaki hafif bir ipin ucundadır. Topa vurulduktan sonra ip direğe sarılmadan top yatay bir çember üzerinde düzgün dönüyor; bir öğrenci topun {n} tam turu {t:1} s'de attığını ölçüyor. Hava direncini önemsemeyiniz. (g = 10 m/s², π = 3) " + SON[0],
            "In a tetherball game in a schoolyard, a ball of mass {m} kg is on the end of a light rope of length L = {L} m tied to the top of a 3 m high pole. After being hit, the ball moves uniformly on a horizontal circle without the rope winding around the pole; a student measures that the ball makes {n} full turns in {t:1} s. Ignore air resistance. (g = 10 m/s², π = 3) " + SON[1],
            "Beim Mastball auf dem Schulhof hängt ein Ball der Masse {m} kg am Ende eines leichten Seils der Länge L = {L} m, das an der Spitze eines 3 m hohen Mastes befestigt ist. Nach einem Schlag bewegt sich der Ball gleichförmig auf einem waagerechten Kreis, ohne dass sich das Seil um den Mast wickelt; eine Schülerin misst {n} volle Umläufe in {t:1} s. Vernachlässige den Luftwiderstand. (g = 10 m/s², π = 3) " + SON[2])),
          parts: [
            P("m", "h", 2, ["Topun döndüğü yatay çember, ipin direğe bağlandığı noktanın kaç m altındadır?", "How many metres below the point where the rope is tied to the pole is the ball's horizontal circle?", "Wie viele Meter unterhalb des Befestigungspunkts des Seils am Mast liegt der waagerechte Kreis des Balls?"],
              ["Periyot P = {t:1} / {n} = {Tp} s, açısal hız ω = 2π / P = 2·3 / {Tp} = {w:2} rad/s. r = L·sinθ ve T·sinθ = m·ω²·r, T·cosθ = m·g ⇒ L·cosθ = g / ω². Çember düzlemi askı noktasının h = g / ω² = 10 / {w:2}² ≈ {h:2} m altındadır (ipin boyundan bağımsız).",
                "Period P = {t:1} / {n} = {Tp} s, angular speed ω = 2π / P = 2·3 / {Tp} = {w:2} rad/s. With r = L·sinθ, T·sinθ = m·ω²·r and T·cosθ = m·g ⇒ L·cosθ = g / ω². The plane of the circle is h = g / ω² = 10 / {w:2}² ≈ {h:2} m below the tie point (independent of the rope length).",
                "Umlaufdauer P = {t:1} / {n} = {Tp} s, Winkelgeschwindigkeit ω = 2π / P = 2·3 / {Tp} = {w:2} rad/s. Mit r = L·sinθ, T·sinθ = m·ω²·r und T·cosθ = m·g ⇒ L·cosθ = g / ω². Die Kreisebene liegt h = g / ω² = 10 / {w:2}² ≈ {h:2} m unter dem Befestigungspunkt (unabhängig von der Seillänge)."]),
            P("N", "T", 1, ["İpteki gerilme kuvveti kaç N'dur?", "What is the tension in the rope, in N?", "Wie groß ist die Zugkraft im Seil in N?"],
              ["Yatayda T·sinθ = m·ω²·r = m·ω²·L·sinθ ⇒ T = m·ω²·L = {m}·{w:2}²·{L} ≈ {T:1} N.",
                "Horizontally T·sinθ = m·ω²·r = m·ω²·L·sinθ ⇒ T = m·ω²·L = {m}·{w:2}²·{L} ≈ {T:1} N.",
                "Waagerecht T·sinθ = m·ω²·r = m·ω²·L·sinθ ⇒ T = m·ω²·L = {m}·{w:2}²·{L} ≈ {T:1} N."])],
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-viraj-egim-acik: sürtünmesiz eğimli viraj — tanθ = v²/(r·g); yarıçap/sürat değişince yeni değer ----------
  { // aile cembersel-viraj-egim
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
    // yüzeye oturan yerel koordinat: (x0, y0) temas noktası, a yüzey eğimi (radyan, sağa doğru yükselir); p yüzey boyunca, q yüzeye dik (yukarı)
    const yerel = (x0, y0, a) => (p, q) => [x0 + p * Math.cos(a) - q * Math.sin(a), y0 - p * Math.sin(a) - q * Math.cos(a)];
    const dortgen = (f, T, p1, p2, q1, q2, cls = "obj") => f.poly([T(p1, q1), T(p2, q1), T(p2, q2), T(p1, q2)], cls);
    const arkadan = { // arkadan görünüş (kesit): otomobil, bisikletçi, kızak
      car: (f, T) => dortgen(f, T, -22, -14, 0, 9) + dortgen(f, T, 14, 22, 0, 9) + dortgen(f, T, -23, 23, 6, 20) + dortgen(f, T, -15, 15, 20, 30) + dortgen(f, T, -11, 11, 22, 28, "ghost"),
      bike: (f, T) => dortgen(f, T, -2, 2, 0, 22) + f.line(...T(-10, 28), ...T(10, 28)) + dortgen(f, T, -7, 7, 22, 40) + f.circle(...T(0, 46), 5, "obj"),
      sled: (f, T) => dortgen(f, T, -16, -11, 0, 3) + dortgen(f, T, 11, 16, 0, 3) + dortgen(f, T, -18, 18, 3, 16) + f.circle(...T(-7, 21), 5, "obj") + f.circle(...T(7, 21), 5, "obj"),
    };
    // eğimli yol kesiti: L0 (sol alt köşe) = (40, 184); temas noktası yüzey boyunca pc uzakta; θ yayı L0'da; merkeze ok
    const kesit = (f, o) => {
      const s = f.svg(400, 206), a = (o.aci * Math.PI) / 180, x0 = 120, y0 = 184, pc = o.aci > 25 ? 110 : 160, pe = pc + 80;
      const L = yerel(x0, y0, a), [cx, cy] = L(pc, 0), [ex, ey] = L(pe, 0), T = yerel(cx, cy, a);
      s.add(f.poly([[x0, y0], [ex, ey], [ex, 196], [x0, 196]], "obj"), f.dashed(x0, y0, x0 + 90, y0), aciYay(f, x0, y0, 46, -o.aci, 0),
        f.text(...kutup(x0, y0, 60, -o.aci / 2 - (o.aci < 15 ? 6 : 0)), o.aciEt, { a: "start", halo: true, size: 12 }), arkadan[o.cisim](f, T));
      const [mx, my] = T(0, o.cisim === "bike" ? 30 : 16);
      s.add(f.arrow(mx - 28, my, 12, my, "acc", 8), f.text(12, my - 12, o.merkezEt, { a: "start", halo: true, size: 11, cls: "mut" }));
      return s;
    };
    const MERKEZ = (f, r) => FC(f, "merkeze, r = ", "to centre, r = ", "zur Mitte, r = ") + f.n(r) + " m";
    const figs = {
      1: (v, f) => kesit(f, { aci: (Math.atan(v.tn) * 180) / Math.PI, aciEt: "θ", cisim: "car", merkezEt: MERKEZ(f, v.r) }),
      2: (v, f) => kesit(f, { aci: 37, aciEt: "37°", cisim: "bike", merkezEt: MERKEZ(f, v.r) }),
      3: (v, f) => { // demiryolu kesiti: travers, iki ray (iç ray solda), vagon; s ölçüsü, h = ?
        const s = f.svg(400, 226), a = Math.atan(v.tn), x0 = 250, y0 = 186, T = yerel(x0, y0, a), g = 80;
        s.add(f.poly([[146, 212], [354, 212], [326, 192], [174, 192]], "ghost"), dortgen(f, T, -104, 104, -8, 0), dortgen(f, T, -g - 4, -g + 4, 0, 10), dortgen(f, T, g - 4, g + 4, 0, 10),
          f.circle(...T(-g, 18), 8, "obj"), f.circle(...T(g, 18), 8, "obj"), dortgen(f, T, -96, 96, 28, 112), dortgen(f, T, -54, 54, 112, 120));
        const A = T(-g, 10), B = T(g, 10), C = T(-g, -14), D = T(g, -14);
        s.add(f.dashed(A[0], A[1], B[0] + 22, A[1]), f.dimV(B[0] + 18, B[1], A[1], "h = ?"), f.line(...C, ...D, "thin"), f.line(...A, ...C, "thin"), f.line(...B, ...D, "thin"),
          f.text((C[0] + D[0]) / 2, (C[1] + D[1]) / 2 + 12, "s = 1435 mm", { halo: true, size: 11, cls: "mut" }));
        const [mx, my] = T(-96, 70);
        s.add(f.arrow(mx - 4, my, 12, my, "acc", 8), f.text(12, my - 12, MERKEZ(f, v.r), { a: "start", halo: true, size: 11, cls: "mut" }),
          f.text(...T(0, 70), FC(f, "vagon", "carriage", "Wagen"), { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // bob pisti: içbükey buz duvarı (dairesel profil), kızak duvarın θ eğimli yerinde
        const s = f.svg(340, 216), ox = 70, oy = 26, R = 170, pr = [];
        for (let i = 0; i <= 40; i++) { const p = ((i / 40) * 72 * Math.PI) / 180; pr.push([ox + R * Math.sin(p), oy + R * Math.cos(p)]); }
        const t = (v.ang * Math.PI) / 180, px = ox + R * Math.sin(t), py = oy + R * Math.cos(t), T = yerel(px, py, t);
        const dis = pr.map(([x, y]) => [x + 16 * Math.sin(Math.atan2(x - ox, y - oy)), y + 16 * Math.cos(Math.atan2(x - ox, y - oy))]);
        s.add(f.poly(pr.concat(dis.reverse()), "ghost"), f.polyline(pr, "track"), f.line(ox - 50, oy + R, ox, oy + R, "track"),
          f.dashed(px, py, px + 70, py), f.line(...T(-34, 0), ...T(52, 0), "dash"), aciYay(f, px, py, 34, -v.ang, 0),
          f.text(...kutup(px, py, 48, -v.ang / 2), v.ang + "°", { a: "start", halo: true, size: 12 }), arkadan.sled(f, T));
        const [mx, my] = T(0, 10);
        s.add(f.arrow(mx - 24, my, 14, my, "acc", 8), f.text((mx - 10) / 2, my - 12, FC(f, "merkeze", "to centre", "zur Mitte"), { halo: true, size: 11, cls: "mut" }),
          f.text(ox - 20, oy + R - 12, FC(f, "buz", "ice", "Eis"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => kesit(f, { aci: (Math.atan(v.tn) * 180) / Math.PI, aciEt: "tanθ = " + f.n(v.tn), cisim: "car", merkezEt: MERKEZ(f, v.r) }),
    };
    QB.add({
      id: "fiz12-cembersel-viraj-egim-acik", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-viraj-egim", outcome: "FİZ.11.1.10",
      type: "yazili",
      parts: [P("", "tn", 3, ["Yolun eğim açısının tanjantı kaç olmalıdır?", "What must the tangent of the banking angle be?", "Wie groß muss der Tangens des Neigungswinkels sein?"], ["tanθ = v²/(r·g)", "tanθ = v²/(r·g)", "tanθ = v²/(r·g)"]),
        P("km/h", "v2k", 0, ["Yeni güvenli sürat kaç km/h olur?", "What is the new safe speed, in km/h?", "Wie groß ist die neue sichere Geschwindigkeit in km/h?"], ["v = √(r·g·tanθ)", "v = √(r·g·tanθ)", "v = √(r·g·tanθ)"])],
      scenarios: [
        { // k1: otoyol virajı (km/h) — sürtünmeye güvenmeden tasarım: tanθ; aynı eğimli dar bağlantı rampasında güvenli sürat
          vars: { r: { values: [300, 400, 500, 600] }, vk: { values: [54, 72] }, r2: { values: [80, 100, 120, 150] },
            v: "vk / 3.6", tn: "v * v / (10 * r)", v2: "sqrt(10 * r2 * tn)", v2k: "3.6 * v2" },
          figure: figs[1],
          text: X((w) => w("Bir otoyolda yarıçapı r = {r} m olan yatay bir viraj, buzlu havada lastiklerle yol arasındaki sürtünmeye hiç güvenmeden {vk} km/h süratle güvenle dönülebilecek biçimde eğimli (dış kenarı iç kenarından yüksek) yapılacaktır. Sürtünmeyi önemsemeyiniz. (g = 10 m/s²) " + SON[0],
            "On a motorway, a horizontal bend of radius r = {r} m is to be banked (outer edge higher than inner edge) so that it can be taken safely at {vk} km/h in icy weather without relying at all on friction between the tyres and the road. Ignore friction. (g = 10 m/s²) " + SON[1],
            "Auf einer Autobahn soll eine waagerechte Kurve mit dem Radius r = {r} m so geneigt gebaut werden (Außenrand höher als Innenrand), dass sie bei Glatteis ohne jede Haftreibung zwischen Reifen und Straße sicher mit {vk} km/h durchfahren werden kann. Vernachlässige die Reibung. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("", "tn", 3, ["Yolun yatayla yaptığı θ açısının tanjantı (tanθ) kaç olmalıdır?", "What must the tangent of the road's angle θ with the horizontal (tanθ) be?", "Wie groß muss der Tangens des Winkels θ der Fahrbahn gegen die Waagerechte (tanθ) sein?"],
              ["v = {vk} km/h = {v:1} m/s. Sürtünme yokken yolun tepki kuvvetinin yatay bileşeni merkezcil kuvveti sağlar, düşey bileşeni ağırlığı dengeler: N·sinθ = m·v²/r, N·cosθ = m·g ⇒ tanθ = v²/(r·g) = {v:1}² / ({r}·10) ≈ {tn:3}.",
                "v = {vk} km/h = {v:1} m/s. Without friction the horizontal component of the normal force supplies the centripetal force and the vertical component balances the weight: N·sinθ = m·v²/r, N·cosθ = m·g ⇒ tanθ = v²/(r·g) = {v:1}² / ({r}·10) ≈ {tn:3}.",
                "v = {vk} km/h = {v:1} m/s. Ohne Reibung liefert die waagerechte Komponente der Normalkraft die Zentripetalkraft, die senkrechte gleicht die Gewichtskraft aus: N·sinθ = m·v²/r, N·cosθ = m·g ⇒ tanθ = v²/(r·g) = {v:1}² / ({r}·10) ≈ {tn:3}."]),
            P("km/h", "v2k", 0, ["Aynı eğimle yapılan ve yarıçapı r' = {r2} m olan bir bağlantı rampası, sürtünme olmadan en çok kaç km/h süratle güvenle dönülebilir? (Bu süratte araç ne içe ne dışa kayar.)", "A slip-road bend with the same banking but radius r' = {r2} m is built. At what speed, in km/h, can it be taken safely without friction? (At this speed the car slides neither inwards nor outwards.)", "Eine Ausfahrtskurve mit derselben Neigung, aber dem Radius r' = {r2} m wird gebaut. Mit welcher Geschwindigkeit in km/h kann sie ohne Reibung sicher durchfahren werden? (Bei dieser Geschwindigkeit rutscht das Auto weder nach innen noch nach außen.)"],
              ["tanθ aynı kaldığından v'² = r'·g·tanθ ⇒ v' = v·√(r' / r) = {v:1}·√({r2} / {r}) ≈ {v2:2} m/s ≈ {v2k:0} km/h. Yarıçap küçüldükçe güvenli sürat azalır.",
                "tanθ is the same, so v'² = r'·g·tanθ ⇒ v' = v·√(r' / r) = {v:1}·√({r2} / {r}) ≈ {v2:2} m/s ≈ {v2k:0} km/h. A smaller radius means a lower safe speed.",
                "tanθ bleibt gleich, also v'² = r'·g·tanθ ⇒ v' = v·√(r' / r) = {v:1}·√({r2} / {r}) ≈ {v2:2} m/s ≈ {v2k:0} km/h. Kleinerer Radius, kleinere sichere Geschwindigkeit."])],
        },
        { // k2: velodrom (37°) — sürtünmesiz sürat; daha hızlı sürüşte gereken sürtünme kuvveti (yüzey boyunca içe)
          vars: { r: { values: [20, 22, 25, 28] }, m: { values: [70, 75, 80, 85] }, v2: { values: [16, 17, 18] },
            v: "sqrt(r * 10 * 0.75)", f: "m * (0.8 * v2 * v2 / r - 6)" },
          where: ["v2 > v + 1"],
          figure: figs[2],
          text: X((w) => w("Kapalı bir velodromda pistin virajı, yarıçapı r = {r} m olan yatay bir çember yayıdır ve pist yüzeyi yatayla 37° açı yapacak biçimde eğimlidir. Bisikletçi ile bisikletin toplam kütlesi {m} kg'dır; bisikletçiyi noktasal cisim kabul ediniz. (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8) " + SON[0],
            "In an indoor velodrome, the bend of the track is an arc of a horizontal circle of radius r = {r} m and the track surface is banked at 37° to the horizontal. The cyclist and the bicycle have a total mass of {m} kg; treat the cyclist as a point mass. (g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8) " + SON[1],
            "In einer Hallenradrennbahn ist die Kurve ein Bogen eines waagerechten Kreises mit dem Radius r = {r} m, und die Bahn ist um 37° gegen die Waagerechte geneigt. Radfahrerin und Rad haben zusammen die Masse {m} kg; betrachte sie als Massenpunkt. (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8) " + SON[2])),
          parts: [
            P("m/s", "v", 1, ["Bisikletçinin virajı sürtünmeye hiç ihtiyaç duymadan dönebileceği sürat kaç m/s'dir?", "At what speed, in m/s, can the cyclist take the bend without needing any friction?", "Mit welcher Geschwindigkeit in m/s kann die Radfahrerin die Kurve ganz ohne Reibung durchfahren?"],
              ["tan 37° = v²/(r·g) ⇒ v = √(r·g·tan 37°) = √({r}·10·0,75) ≈ {v:1} m/s.", "tan 37° = v²/(r·g) ⇒ v = √(r·g·tan 37°) = √({r}·10·0.75) ≈ {v:1} m/s.", "tan 37° = v²/(r·g) ⇒ v = √(r·g·tan 37°) = √({r}·10·0,75) ≈ {v:1} m/s."]),
            P("N", "f", 0, ["Bisikletçi aynı çember üzerinde {v2} m/s süratle dönerse, dışa kaymaması için pistin tekerleklere yüzey boyunca uygulaması gereken sürtünme kuvveti kaç N olur?", "If the cyclist rides round the same circle at {v2} m/s, what friction force, in N, must the track exert on the wheels along the surface so that the bicycle does not slide outwards?", "Fährt die Radfahrerin mit {v2} m/s auf demselben Kreis, welche Reibungskraft in N muss die Bahn entlang der Oberfläche auf die Räder ausüben, damit das Rad nicht nach außen rutscht?"],
              ["Sürat sürtünmesiz süratten büyük olduğundan sürtünme yüzey boyunca aşağı (içe) yönelir. Yüzeye paralel doğrultuda merkezcil kuvvetin bileşeni: m·(v²/r)·cos37° = m·g·sin37° + f ⇒ f = m·(v²·cos37° / r − g·sin37°) = {m}·({v2}²·0,8 / {r} − 10·0,6) ≈ {f:0} N.",
                "The speed is above the friction-free speed, so friction acts down the slope (inwards). Along the surface, the component of the centripetal force: m·(v²/r)·cos37° = m·g·sin37° + f ⇒ f = m·(v²·cos37° / r − g·sin37°) = {m}·({v2}²·0.8 / {r} − 10·0.6) ≈ {f:0} N.",
                "Die Geschwindigkeit ist größer als die reibungsfreie, also wirkt die Reibung hangabwärts (nach innen). Entlang der Oberfläche gilt für die Komponente der Zentripetalkraft: m·(v²/r)·cos37° = m·g·sin37° + f ⇒ f = m·(v²·cos37° / r − g·sin37°) = {m}·({v2}²·0,8 / {r} − 10·0,6) ≈ {f:0} N."])],
        },
        { // k3: demiryolu deveri (dış ray yükseltilir; küçük açı sinθ ≈ tanθ) — dever (mm); hız artırılınca en küçük yarıçap
          vars: { vk: { values: [90, 108, 126] }, r: { values: [800, 1000, 1200, 1500] }, v2k: { values: [144, 162, 180] },
            v: "vk / 3.6", v2: "v2k / 3.6", tn: "v * v / (10 * r)", h: "1435 * tn", r2: "1435 * v2 * v2 / (10 * 150)" },
          where: ["h <= 160", "h >= 40"],
          figure: figs[3],
          text: X((w) => w("Standart bir demiryolu hattında iki rayın üst yüzeyleri arasındaki uzaklık s = 1435 mm'dir. Yarıçapı r = {r} m olan bir viraj, trenlerin {vk} km/h süratle tekerlek flanşları raylara yanal kuvvet uygulamadan (sürtünmesiz) dönebileceği biçimde, dış ray iç raydan h kadar yükseltilerek (dever) yapılacaktır. Ray düzleminin eğim açısı küçük olduğundan sinθ ≈ tanθ alınız. (g = 10 m/s²) " + SON[0],
            "On a standard railway line the distance between the top surfaces of the two rails is s = 1435 mm. A bend of radius r = {r} m is to be built with the outer rail raised by h above the inner rail (cant) so that trains can take it at {vk} km/h without the wheel flanges pushing sideways on the rails (no friction). The angle of the rail plane is small, so take sinθ ≈ tanθ. (g = 10 m/s²) " + SON[1],
            "Auf einer Normalspurstrecke beträgt der Abstand zwischen den Oberkanten der beiden Schienen s = 1435 mm. Eine Kurve mit dem Radius r = {r} m soll so gebaut werden, dass die äußere Schiene um h höher liegt als die innere (Überhöhung) und Züge sie mit {vk} km/h befahren können, ohne dass die Spurkränze seitlich gegen die Schienen drücken (ohne Reibung). Der Neigungswinkel der Gleisebene ist klein, nimm also sinθ ≈ tanθ. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("mm", "h", 0, ["Dever h kaç mm olmalıdır?", "What must the cant h be, in mm?", "Wie groß muss die Überhöhung h in mm sein?"],
              ["v = {vk} km/h = {v} m/s. Sürtünmesiz dönüş için tanθ = v²/(r·g) = {v}² / ({r}·10) ≈ {tn:4}. Raylar arasındaki eğimden sinθ = h / s ≈ tanθ ⇒ h ≈ s·tanθ = 1435·{tn:4} ≈ {h:0} mm.",
                "v = {vk} km/h = {v} m/s. For a friction-free bend tanθ = v²/(r·g) = {v}² / ({r}·10) ≈ {tn:4}. From the slope between the rails sinθ = h / s ≈ tanθ ⇒ h ≈ s·tanθ = 1435·{tn:4} ≈ {h:0} mm.",
                "v = {vk} km/h = {v} m/s. Für eine reibungsfreie Kurve gilt tanθ = v²/(r·g) = {v}² / ({r}·10) ≈ {tn:4}. Aus der Neigung zwischen den Schienen sinθ = h / s ≈ tanθ ⇒ h ≈ s·tanθ = 1435·{tn:4} ≈ {h:0} mm."]),
            P("m", "r2", 0, ["Hat yenilenip trenlerin bu virajı {v2k} km/h süratle sürtünmesiz dönmesi istenmektedir. Dever en çok 150 mm olabildiğine göre virajın yarıçapı en az kaç m olmalıdır?", "The line is upgraded and trains should take the bend at {v2k} km/h without friction. The cant can be at most 150 mm; what must the minimum radius of the bend be, in m?", "Die Strecke wird ausgebaut, und Züge sollen die Kurve mit {v2k} km/h reibungsfrei befahren. Die Überhöhung darf höchstens 150 mm betragen; wie groß muss der Kurvenradius mindestens sein (in m)?"],
              ["v' = {v2k} km/h = {v2} m/s. h = s·v'² / (r'·g) ≤ 150 mm ⇒ r' ≥ s·v'² / (g·150 mm) = 1435·{v2}² / (10·150) ≈ {r2:0} m.",
                "v' = {v2k} km/h = {v2} m/s. h = s·v'² / (r'·g) ≤ 150 mm ⇒ r' ≥ s·v'² / (g·150 mm) = 1435·{v2}² / (10·150) ≈ {r2:0} m.",
                "v' = {v2k} km/h = {v2} m/s. h = s·v'² / (r'·g) ≤ 150 mm ⇒ r' ≥ s·v'² / (g·150 mm) = 1435·{v2}² / (10·150) ≈ {r2:0} m."])],
        },
        { // k4: bob kızağı — içbükey buz duvarında sürat ve eğimden yarıçap; yavaşlayınca daha az eğimli yere iner (yeni tanθ)
          vars: { v: { values: [28, 30, 32, 35] }, s: { values: [1, 2] }, ang: "pick(s, 53, 45)", tn: "pick(s, 4 / 3, 1)", v2: { values: [18, 20, 22, 24] },
            r: "v * v / (10 * tn)", tn2: "v2 * v2 / (10 * r)" },
          figure: figs[4],
          text: X((w) => w("Bir bob pistinin virajında buz sürtünmesizdir; virajın dış yüzeyi, alttan yukarıya doğru giderek dikleşen içbükey bir buz duvarıdır. Kızak virajın en hızlı bölümünde v = {v} m/s süratle, duvar yüzeyinin yatayla {ang}° açı yaptığı yükseklikte yatay bir çember üzerinde düzgün dönüyor. Kızağı ve içindekileri noktasal cisim kabul ediniz. (g = 10 m/s²{if:s==1|, sin 53° = 0,8, cos 53° = 0,6|, tan 45° = 1}) " + SON[0],
            "In a bobsleigh bend the ice is frictionless; the outer surface of the bend is a concave ice wall that gets steeper from the bottom upwards. In the fastest part of the bend the sled moves uniformly at v = {v} m/s on a horizontal circle, at the height where the wall surface makes {ang}° with the horizontal. Treat the sled and crew as a point mass. (g = 10 m/s²{if:s==1|, sin 53° = 0.8, cos 53° = 0.6|, tan 45° = 1}) " + SON[1],
            "In einer Bobbahnkurve ist das Eis reibungsfrei; die Außenwand der Kurve ist eine nach oben immer steiler werdende, nach innen gewölbte Eiswand. Im schnellsten Teil der Kurve fährt der Bob gleichförmig mit v = {v} m/s auf einem waagerechten Kreis, in der Höhe, in der die Wandoberfläche {ang}° mit der Waagerechten bildet. Betrachte Bob und Besatzung als Massenpunkt. (g = 10 m/s²{if:s==1|, sin 53° = 0,8, cos 53° = 0,6|, tan 45° = 1}) " + SON[2])),
          parts: [
            P("m", "r", 1, ["Kızağın bu bölümde döndüğü çemberin yarıçapı kaç m'dir?", "What is the radius of the circle the sled follows in this part, in m?", "Wie groß ist der Radius des Kreises, den der Bob in diesem Teil fährt, in m?"],
              ["Sürtünme yokken yalnız ağırlık ve duvarın dik tepkisi etki eder: tanθ = v²/(r·g) ⇒ r = v² / (g·tanθ) = {v}² / (10·{if:s==1|4/3|1}) ≈ {r:1} m.",
                "Without friction only the weight and the normal force of the wall act: tanθ = v²/(r·g) ⇒ r = v² / (g·tanθ) = {v}² / (10·{if:s==1|4/3|1}) ≈ {r:1} m.",
                "Ohne Reibung wirken nur die Gewichtskraft und die Normalkraft der Wand: tanθ = v²/(r·g) ⇒ r = v² / (g·tanθ) = {v}² / (10·{if:s==1|4/3|1}) ≈ {r:1} m."]),
            P("", "tn2", 2, ["Kızak yavaşlayıp {v2} m/s süratle dönerken duvarın daha alçak bir yerine iner. Çemberin yarıçapının değişmediğini kabul ederek kızağın bulunduğu yerde duvar yüzeyinin yatayla yaptığı açının tanjantını bulunuz.", "When the sled slows down to {v2} m/s it moves lower down the wall. Assuming the radius of the circle stays the same, find the tangent of the angle between the wall surface and the horizontal where the sled now is.", "Wird der Bob auf {v2} m/s langsamer, fährt er weiter unten an der Wand. Nimm an, dass der Kreisradius gleich bleibt, und bestimme den Tangens des Winkels zwischen Wandoberfläche und Waagerechter an der neuen Stelle."],
              ["Kızak, duvarın tanθ' = v'²/(r·g) olan yerinde dengede döner: tanθ' = {v2}² / ({r:1}·10) ≈ {tn2:2}. Sürat azaldığından gereken eğim de azalır, kızak duvarda aşağı iner.",
                "The sled circles steadily where the wall has tanθ' = v'²/(r·g): tanθ' = {v2}² / ({r:1}·10) ≈ {tn2:2}. A lower speed needs a smaller slope, so the sled moves down the wall.",
                "Der Bob fährt dort gleichmäßig, wo die Wand tanθ' = v'²/(r·g) hat: tanθ' = {v2}² / ({r:1}·10) ≈ {tn2:2}. Kleinere Geschwindigkeit erfordert kleinere Neigung, der Bob fährt tiefer."])],
        },
        { // k5: test pisti (tanθ verilir) — sürtünmesiz dönüş sürati; pistin tepki kuvveti (kN)
          vars: { r: { values: [150, 200, 250] }, tn: { values: [0.3, 0.4, 0.5] }, m: { values: [1000, 1200, 1400, 1600] },
            v: "sqrt(r * 10 * tn)", Nk: "m * 10 * sqrt(1 + tn * tn) / 1000" },
          figure: figs[5],
          text: X((w) => w("Bir otomobil test pistinin virajı, yarıçapı r = {r} m olan yatay bir çember yayıdır; pist yüzeyi yatayla yaptığı θ açısı için tanθ = {tn} olacak biçimde eğimlidir. Yağmur nedeniyle pist sürtünmesiz kabul ediliyor. Kütlesi {m} kg olan bir test otomobili virajı yana kaymadan, yatay çember üzerinde düzgün dönüyor. (g = 10 m/s²) " + SON[0],
            "The bend of a car test track is an arc of a horizontal circle of radius r = {r} m; the track surface is banked so that its angle θ with the horizontal satisfies tanθ = {tn}. Because of rain the track is taken as frictionless. A test car of mass {m} kg goes round the bend uniformly on the horizontal circle without sliding sideways. (g = 10 m/s²) " + SON[1],
            "Die Kurve einer Autoteststrecke ist ein Bogen eines waagerechten Kreises mit dem Radius r = {r} m; die Fahrbahn ist so geneigt, dass für ihren Winkel θ gegen die Waagerechte tanθ = {tn} gilt. Wegen Regen gilt die Strecke als reibungsfrei. Ein Testwagen der Masse {m} kg fährt gleichförmig auf dem waagerechten Kreis durch die Kurve, ohne seitlich zu rutschen. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("m/s", "v", 1, ["Otomobilin sürati kaç m/s'dir?", "What is the speed of the car, in m/s?", "Wie groß ist die Geschwindigkeit des Wagens in m/s?"],
              ["N·sinθ = m·v²/r ve N·cosθ = m·g ⇒ v = √(r·g·tanθ) = √({r}·10·{tn}) ≈ {v:1} m/s.", "N·sinθ = m·v²/r and N·cosθ = m·g ⇒ v = √(r·g·tanθ) = √({r}·10·{tn}) ≈ {v:1} m/s.", "N·sinθ = m·v²/r und N·cosθ = m·g ⇒ v = √(r·g·tanθ) = √({r}·10·{tn}) ≈ {v:1} m/s."]),
            P("kN", "Nk", 2, ["Pistin otomobile uyguladığı tepki kuvveti kaç kN'dur?", "What is the normal force the track exerts on the car, in kN?", "Wie groß ist die Normalkraft der Fahrbahn auf den Wagen in kN?"],
              ["Tepki kuvvetinin düşey bileşeni m·g = {=m*10} N, yatay bileşeni m·v²/r = m·g·tanθ = {=m*10*tn} N'dur. N = √((m·g)² + (m·v²/r)²) = m·g·√(1 + tan²θ) ≈ {=Nk*1000:0} N ≈ {Nk:2} kN; tepki kuvveti ağırlıktan büyüktür.",
                "The vertical component of the normal force is m·g = {=m*10} N and the horizontal one m·v²/r = m·g·tanθ = {=m*10*tn} N. N = √((m·g)² + (m·v²/r)²) = m·g·√(1 + tan²θ) ≈ {=Nk*1000:0} N ≈ {Nk:2} kN; the normal force is larger than the weight.",
                "Die senkrechte Komponente der Normalkraft ist m·g = {=m*10} N, die waagerechte m·v²/r = m·g·tanθ = {=m*10*tn} N. N = √((m·g)² + (m·v²/r)²) = m·g·√(1 + tan²θ) ≈ {=Nk*1000:0} N ≈ {Nk:2} kN; die Normalkraft ist größer als die Gewichtskraft."])],
        },
      ],
    });
  }
})();
