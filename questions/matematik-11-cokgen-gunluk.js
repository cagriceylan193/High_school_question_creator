// MATEMATİK · 11. sınıf çokgenlerle günlük hayat: şemsiye, çit direği, masa, oda planı, ışık ipi, robot, süs şeridi,
// fener dikişi, tabela, park yolu; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-cokgen-gunluk.js köşe koordinatları, sayma ve tarama ile bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek)
  const K = (vars, y, ds, where, text, steps, ek = {}) => ({ vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ds.map((d) => TAM(d)), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...ek });
  // test kalıbı: 5 kurgu ayrı düzenek
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  // açık uçlu: madde(cevap, soru, çözüm)
  const M = (answer, text, sol, unit = ["", "", ""]) => ({ kind: "number", points: 3, unit, answer, decimals: 0, text: uc(text), solution: uc(Array.isArray(sol) ? sol : [sol, sol, sol]) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const kutu = (f, s, x, y, w, h, t, cls = "ln") => { s.add(f.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], cls)); if (t !== undefined) s.add(f.text(x + w / 2, y + h / 2, t, { size: 12 })); };
  // düzgün n-genin köşeleri; donus = ilk köşenin açısı (derece)
  const ng = (n, cx, cy, R, donus = -90) => Array.from({ length: n }, (_, i) => { const a = ((donus + (360 * i) / n) * Math.PI) / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  // tabanı yatay duran düzgün n-gen
  const yatik = (n, cx, cy, R) => ng(n, cx, cy, R, 90 - 180 / n);
  const cizgi = (f, s, p, q, cls = "thin") => s.add(f.line(p[0], p[1], q[0], q[1], cls));
  const yaz = (f, s, x, y, t, o = {}) => s.add(f.text(x, y, t, Object.assign({ size: 13 }, o)));
  // iki kenar arasındaki açı yayı
  const yay = (f, s, o, p, q, r = 18) => { const a = Math.atan2(p[1] - o[1], p[0] - o[0]); let d = Math.atan2(q[1] - o[1], q[0] - o[0]) - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; s.add(f.polyline(Array.from({ length: 13 }, (_, i) => [o[0] + r * Math.cos(a + (d * i) / 12), o[1] + r * Math.sin(a + (d * i) / 12)]), "thin")); };
  // şemsiye: üstten görünüş, teller ve alt dilimin taban açısı
  const semsiye = (f, n, etiket, kenar) => {
    const s = f.svg(300, 212), p = yatik(n, 150, 100, 88), O = [150, 100];
    s.add(f.poly(p, "ln")); p.forEach((k) => cizgi(f, s, O, k)); s.add(f.dot(150, 100, 3));
    // alt kenar: y'si en büyük iki ardışık köşe
    let a = 0; for (let i = 0; i < n; i++) if (p[i][1] + p[(i + 1) % n][1] > p[a][1] + p[(a + 1) % n][1]) a = i;
    const A = p[a], B = p[(a + 1) % n], sol = A[0] < B[0] ? A : B, sag = A[0] < B[0] ? B : A;
    s.add(f.poly([O, sol, sag], "liq")); cizgi(f, s, O, sol); cizgi(f, s, O, sag); cizgi(f, s, sol, sag, "ln");
    if (etiket !== undefined) { yay(f, s, sag, sol, O, 13); cizgi(f, s, [sag[0] - 9, sag[1] - 5], [sag[0] + 24, sag[1] + 8]); yaz(f, s, sag[0] + 28, sag[1] + 10, etiket, { a: "start" }); }
    if (kenar !== undefined) yaz(f, s, 150, sol[1] + 14, kenar);
    return s;
  };

  // ---------- 1) kolay ----------
  kalip("mat-11-cokgen-gunluk-kolay", "mat-geometri", 11, 1, [
    // 1: şemsiye diliminin taban açısı
    K({ n: v(5, 9, 10, 12, 15, 18, 20), L: v(50, 55, 60, 65, 70) }, "90 - 180 / n", ["360 / n", "180 - 360 / n", "180 - 180 / n", "180 / n"], [],
      ["Açık bir şemsiyeye üstten bakılınca {n} köşeli düzgün bir çokgen görülüyor. Her biri {L} cm olan teller merkezden köşelere uzanıyor. İki komşu tel ile kumaşın kenarının oluşturduğu üçgende kenardaki açılardan biri kaç derecedir?", "Seen from above, an open umbrella is a regular polygon with {n} vertices. Ribs of {L} cm run from the centre to the vertices. In the triangle formed by two neighbouring ribs and the edge of the fabric, how many degrees is one of the angles at the edge?", "Von oben sieht ein offener Schirm wie ein regelmäßiges Vieleck mit {n} Ecken aus. Streben von je {L} cm laufen von der Mitte zu den Ecken. Wie viel Grad hat im Dreieck aus zwei benachbarten Streben und dem Stoffrand ein Winkel am Rand?"],
      [["Merkezdeki açı 360° / {n} = {=360/n}°", "The angle at the centre is 360° / {n} = {=360/n}°", "Der Winkel in der Mitte ist 360° / {n} = {=360/n}°"],
        ["Teller eşit olduğundan üçgen ikizkenardır", "The ribs are equal, so the triangle is isosceles", "Die Streben sind gleich lang, also ist das Dreieck gleichschenklig"],
        "(180° − {=360/n}°) / 2 = {y}°"],
      { figure: (u, f) => semsiye(f, u.n, "?") }),
    // 2: altıgen/beşgen/sekizgen bahçede çit direkleri
    K({ n: v(5, 6, 8), d: v(2, 3), k: ar(3, 7), a: "k * d" }, "n * k", ["n * (k + 1)", "n * (k - 1)", "n * k + 1", "n * k * d"], [],
      ["Kenar uzunluğu {a} m olan {n} kenarlı düzgün çokgen biçimindeki bir bahçenin çevresine, her köşede birer tane olmak üzere {d} m aralıkla direk dikiliyor. Kaç direk gerekir?", "A garden is a regular polygon with {n} sides of {a} m each. Posts are placed all around it, {d} m apart, with one at every corner. How many posts are needed?", "Ein Garten hat die Form eines regelmäßigen Vielecks mit {n} Seiten zu je {a} m. Ringsum werden im Abstand von {d} m Pfosten gesetzt, an jeder Ecke einer. Wie viele Pfosten braucht man?"],
      [["Bir kenar {a} / {d} = {k} aralığa bölünür", "One side is split into {a} / {d} = {k} intervals", "Eine Seite zerfällt in {a} / {d} = {k} Abschnitte"],
        ["Köşe direkleri iki kenarda ortak olduğundan her kenara {k} direk düşer", "Corner posts are shared by two sides, so each side accounts for {k} posts", "Eckpfosten gehören zu zwei Seiten, also zählt jede Seite {k} Pfosten"],
        "{n} · {k} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 180), p = yatik(u.n, 150, 88, 74); s.add(f.poly(p, "ln")); p.forEach((k) => s.add(f.dot(k[0], k[1], 4))); let a = 0; for (let i = 0; i < u.n; i++) if (p[i][1] + p[(i + 1) % u.n][1] > p[a][1] + p[(a + 1) % u.n][1]) a = i; const A = p[a], B = p[(a + 1) % u.n]; yaz(f, s, (A[0] + B[0]) / 2, A[1] + 15, u.a + " m"); return s; } }),
    // 3: çokgen masanın çevresine oturma
    K({ n: v(5, 6, 8), a: v(130, 140, 150, 160, 170, 180, 190, 200), w: v(60, 65, 70) }, "n * floor(a / w)", ["floor(n * a / w)", "y + n", "y - n", "y + 1"], [],
      ["Üst yüzü kenarı {a} cm olan {n} kenarlı düzgün çokgen biçiminde bir masa var. Her kişiye bir kenar boyunca en az {w} cm yer gerekiyor ve kimse köşeye oturamıyor. Bu masaya en çok kaç kişi oturabilir?", "A table top is a regular polygon with {n} sides of {a} cm. Each person needs at least {w} cm along one side, and nobody can sit across a corner. What is the greatest number of people at this table?", "Eine Tischplatte ist ein regelmäßiges Vieleck mit {n} Seiten zu je {a} cm. Jede Person braucht mindestens {w} cm an einer Seite, und niemand kann über Eck sitzen. Wie viele Personen passen höchstens an diesen Tisch?"],
      [["Bir kenara {a} / {w} oranının tam kısmı kadar, yani {=floor(a/w)} kişi sığar", "One side holds the integer part of {a} / {w}, that is {=floor(a/w)}", "An eine Seite passt der ganzzahlige Anteil von {a} / {w}, also {=floor(a/w)}"],
        ["Kenarlardaki artan boşluklar birleştirilemez", "Leftover space cannot be joined across corners", "Reststücke lassen sich nicht über die Ecken verbinden"],
        "{n} · {=floor(a/w)} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 180), p = yatik(u.n, 150, 88, 72); s.add(f.poly(p, "liq"), f.poly(p, "ln")); let a = 0; for (let i = 0; i < u.n; i++) if (p[i][1] + p[(i + 1) % u.n][1] > p[a][1] + p[(a + 1) % u.n][1]) a = i; yaz(f, s, (p[a][0] + p[(a + 1) % u.n][0]) / 2, p[a][1] + 15, u.a + " cm"); return s; } }),
    // 4: içbükey odada duvarı izleyen robotun toplam dönüşü
    K({ n: ar(8, 14), r: ar(1, 3), b: v(210, 225, 240, 270, 300) }, "360 + 2 * r * (b - 180)", ["360", "360 + r * (b - 180)", "2 * r * (b - 180)", "180 * (n - 2)"], [],
      ["Bir robot süpürge, {n} köşeli bir odanın duvar dibinden tam bir tur atıyor ve her köşede sağa ya da sola dönüyor. Odanın {r} köşesinde iç açı {b}°'dir, öbür iç açılar 180°'den küçüktür. Robotun döndüğü açıların (yönüne bakmadan) toplamı kaç derecedir (şekil temsilîdir)?", "A robot vacuum follows the walls of a room with {n} corners once around, turning right or left at each corner. The interior angle is {b}° at {r} {if:r == 1|corner|corners}; all other interior angles are less than 180°. What is the sum of all turning angles in degrees, ignoring direction (figure not to scale)?", "Ein Saugroboter fährt einmal an den Wänden eines Raums mit {n} Ecken entlang und dreht an jeder Ecke nach rechts oder links. An {r} {if:r == 1|Ecke|Ecken} beträgt der Innenwinkel {b}°, alle anderen Innenwinkel sind kleiner als 180°. Wie groß ist die Summe aller Drehwinkel in Grad ohne Beachtung der Richtung (Abbildung nicht maßstabsgetreu)?"],
      [["Yönlü dönüşlerin toplamı 360°'dir; içe giren köşede dönüş ters yönde {b}° − 180° = {=b-180}°", "The signed turns add up to 360°; at a reflex corner the turn is {b}° − 180° = {=b-180}° the other way", "Die gerichteten Drehungen ergeben 360°; an einer einspringenden Ecke dreht er {b}° − 180° = {=b-180}° in die Gegenrichtung"],
        ["Öbür köşelerdeki dönüşlerin toplamı 360° + {r} · {=b-180}°", "The turns at the other corners total 360° + {r} · {=b-180}°", "Die Drehungen an den anderen Ecken ergeben zusammen 360° + {r} · {=b-180}°"],
        "360° + {r} · {=b-180}° + {r} · {=b-180}° = {y}°"],
      { figure: (u, f) => { const s = f.svg(300, 160), p = [[40, 20], [260, 20], [260, 140], [180, 140], [180, 80], [120, 80], [120, 140], [40, 140]]; s.add(f.poly(p, "ln"), f.polyline([[52, 32], [248, 32], [248, 128], [192, 128], [192, 68], [108, 68], [108, 128], [52, 128], [52, 32]], "dash"), f.circle(80, 32, 8, "obj"), f.arrow(92, 32, 124, 32, "ln", 8)); return s; } }),
    // 5: giriş direklerine bağlanmayan ışık ipleri
    K({ n: ar(6, 20), r: v(1, 2) }, "n * (n - 3) / 2 - r * (n - 3)", ["n * (n - 3) / 2", "n * (n - 3) / 2 - r", "n * (n - 3) / 2 - r * (n - 1)", "(n - r) * (n - r - 1) / 2"], [],
      ["{n} direkli düzgün çokgen biçiminde bir çardakta, komşu olmayan her iki direk arasına bir ışık ipi gerilecek. Yalnız girişteki {if:r == 1|bir direğe|yan yana iki direğe} hiç ip bağlanmayacak. Kaç ip gerilir?", "A gazebo in the shape of a regular polygon has {n} posts. A string of lights is stretched between every two posts that are not neighbours, except that nothing is tied to {if:r == 1|one post|two neighbouring posts} at the entrance. How many strings are needed?", "Ein Pavillon in Form eines regelmäßigen Vielecks hat {n} Pfosten. Zwischen je zwei nicht benachbarte Pfosten wird eine Lichterkette gespannt, nur an {if:r == 1|einen Pfosten|zwei benachbarte Pfosten} am Eingang wird nichts gebunden. Wie viele Ketten braucht man?"],
      [["İplerin tümü bağlansaydı köşegen sayısı {n} · {=n-3} / 2 = {=n*(n-3)/2} olurdu", "With all strings there would be {n} · {=n-3} / 2 = {=n*(n-3)/2} diagonals", "Mit allen Ketten gäbe es {n} · {=n-3} / 2 = {=n*(n-3)/2} Diagonalen"],
        ["Girişteki her direkten {=n-3} köşegen çıkar{if:r == 2| ve iki komşu direk arasında köşegen yoktur|}", "Each entrance post has {=n-3} diagonals{if:r == 2| and there is no diagonal between two neighbours|}", "Von jedem Eingangspfosten gehen {=n-3} Diagonalen aus{if:r == 2| und zwischen zwei Nachbarn liegt keine|}"],
        "{=n*(n-3)/2} − {r} · {=n-3} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 190), p = yatik(u.n, 150, 88, 74); s.add(f.poly(p, "ln")); let a = 0; for (let i = 0; i < u.n; i++) if (p[i][1] + p[(i + 1) % u.n][1] > p[a][1] + p[(a + 1) % u.n][1]) a = i; p.forEach((k, i) => s.add(f.circle(k[0], k[1], 3, "ln"))); const g = u.r === 2 ? [a, (a + 1) % u.n] : [a]; g.forEach((i) => s.add(f.dot(p[i][0], p[i][1], 5))); yaz(f, s, 150, 180, dil(f, "giriş: dolu nokta", "entrance: filled dot", "Eingang: voller Punkt")); return s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-cokgen-gunluk-orta", "mat-geometri", 11, 2, [
    // 1: taban açısından kenar şeridinin uzunluğu
    K({ n: v(5, 9, 10, 12, 15, 18), h: ar(13, 22), s: "2 * h", q: "90 - 180 / n" }, "n * s", ["n * s / 2", "s * (n + 2)", "s * (n - 2)", "2 * n * s"], [],
      ["Düzgün çokgen biçimli bir güneş şemsiyesinde teller merkezden köşelere uzanıyor. Her kumaş dilimi ikizkenar üçgendir; kenardaki açıları {q}°, dış kenarı {s} cm'dir. Şemsiyenin çevresine dikilecek şerit kaç cm'dir?", "A sunshade in the shape of a regular polygon has ribs from the centre to the vertices. Each fabric slice is an isosceles triangle with base angles of {q}° and an outer edge of {s} cm. How many cm of trim go around the sunshade?", "Ein Sonnenschirm in Form eines regelmäßigen Vielecks hat Streben von der Mitte zu den Ecken. Jedes Stoffstück ist ein gleichschenkliges Dreieck mit Basiswinkeln von {q}° und einer Außenkante von {s} cm. Wie viele cm Borte kommen rings um den Schirm?"],
      [["Tepe açısı 180° − 2 · {q}° = {=180-2*q}°", "The apex angle is 180° − 2 · {q}° = {=180-2*q}°", "Der Winkel an der Spitze ist 180° − 2 · {q}° = {=180-2*q}°"],
        "360° / {=180-2*q}° = {n}",
        "{n} · {s} = {y} cm"],
      { figure: (u, f) => semsiye(f, u.n, u.q + "°", u.s + " cm") }),
    // 2: yıldız çizen robotun ilk dönüşü
    K({ t: v(80, 100, 140, 160, 135, 150, 144, 108, 96, 105), L: ar(2, 6), m: "360 / gcd(t, 360)", w: "t / gcd(t, 360)" }, "L * m", ["L * w", "2 * L * m", "L * (m - w)", "L * (m + w)"], [],
      ["Bir robot {L} m düz gidiyor, {t}° sola dönüyor ve bunu hep aynı biçimde yineliyor. Başladığı noktaya aynı yöne bakarak ilk kez döndüğünde toplam kaç m yol almış olur?", "A robot drives {L} m straight, turns {t}° to the left and keeps repeating this. How many metres has it driven when it first returns to the start facing the same direction?", "Ein Roboter fährt {L} m geradeaus, dreht sich um {t}° nach links und wiederholt das immer wieder. Wie viele Meter ist er gefahren, wenn er erstmals mit gleicher Blickrichtung am Start ankommt?"],
      [["k yinelemede toplam dönüş {t}k derecedir ve 360'ın katı olmalıdır", "After k steps the total turn is {t}k degrees and must be a multiple of 360", "Nach k Schritten ist die Gesamtdrehung {t}k Grad und muss ein Vielfaches von 360 sein"],
        ["En küçük k = {m}, çünkü {t} · {m} = {w} · 360", "The smallest k is {m}, since {t} · {m} = {w} · 360", "Das kleinste k ist {m}, denn {t} · {m} = {w} · 360"],
        "{m} · {L} = {y} m"],
      { figure: (u, f) => { const s = f.svg(300, 170); let x = 100, y = 120, a = 0; const p = [[x, y]]; for (let i = 0; i < 3; i++) { x += 80 * Math.cos(a); y -= 80 * Math.sin(a); p.push([x, y]); a += (u.t * Math.PI) / 180; } const dx = 150 - (Math.min(...p.map((k) => k[0])) + Math.max(...p.map((k) => k[0]))) / 2, dy = 85 - (Math.min(...p.map((k) => k[1])) + Math.max(...p.map((k) => k[1]))) / 2; const q = p.map((k) => [k[0] + dx, k[1] + dy]); s.add(f.polyline(q, "ln"), f.dot(q[0][0], q[0][1], 4), f.arrow(q[0][0], q[0][1], (q[0][0] + q[1][0]) / 2, q[0][1], "ln", 8)); const u1 = [q[1][0] + 30, q[1][1]]; cizgi(f, s, q[1], u1, "dash"); yay(f, s, q[1], u1, q[2], 13); yaz(f, s, q[1][0] + 26, q[1][1] + 14, u.t + "°", { a: "start" }); return s; } }),
    // 3: ip sayısından çardağın çevresi
    K({ n: ar(5, 14), a: ar(2, 5), D: "n * (n - 3) / 2" }, "n * a", ["a * (n - 3)", "a * (n + 3)", "a * (n - 1)", "2 * n * a"], [],
      ["Kenarı {a} m olan düzgün çokgen biçimli bir çardağın köşelerinde birer direk var. Komşu olmayan her iki direk arasına birer flama ipi gerilince toplam {D} ip kullanılıyor. Çardağın çevresi kaç m'dir?", "A gazebo in the shape of a regular polygon with sides of {a} m has a post at every corner. Stretching a bunting string between every two non-neighbouring posts takes {D} strings. What is the perimeter of the gazebo in metres?", "Ein Pavillon in Form eines regelmäßigen Vielecks mit der Seitenlänge {a} m hat an jeder Ecke einen Pfosten. Spannt man zwischen je zwei nicht benachbarte Pfosten eine Wimpelschnur, braucht man {D} Schnüre. Wie groß ist der Umfang des Pavillons in Metern?"],
      [["İp sayısı köşegen sayısıdır: n(n − 3) / 2 = {D}", "The strings are the diagonals: n(n − 3) / 2 = {D}", "Die Schnüre sind die Diagonalen: n(n − 3) / 2 = {D}"],
        "n(n − 3) = {=2*D} = {n} · {=n-3} ⇒ n = {n}",
        "{n} · {a} = {y} m"],
      { figure: (u, f) => { const s = f.svg(300, 150), p = [[30, 110], [56, 50], [116, 18], [186, 18], [246, 50], [272, 110]]; s.add(f.polyline(p, "ln")); p.forEach((k) => s.add(f.dot(k[0], k[1], 4))); cizgi(f, s, p[0], p[2], "dash"); cizgi(f, s, p[1], p[4], "dash"); cizgi(f, s, p[3], p[5], "dash"); yaz(f, s, 150, 128, "…", { size: 18 }); return s; } }),
    // 4: yan yana dizilen çokgen masaların kenar sayısı
    K({ n: v(4, 5, 6, 8), m: ar(3, 14), N: "m * (n - 2) + 2" }, "n", ["n - 2", "n - 1", "n + 1", "n + 2"], [],
      ["{m} eş düzgün çokgen masa, her biri bir sonrakiyle bir kenarı paylaşacak biçimde tek sıra diziliyor. Açıkta kalan her kenara bir kişi oturunca {N} kişi oturabiliyor. Bir masanın kaç kenarı vardır (şekil temsilîdir)?", "{m} identical tables shaped as regular polygons are put in a single row, each sharing one side with the next. With one person at every free side, {N} people can sit. How many sides does one table have (figure not to scale)?", "{m} gleiche Tische in Form regelmäßiger Vielecke werden in einer Reihe aufgestellt, jeder teilt eine Seite mit dem nächsten. Mit einer Person an jeder freien Seite finden {N} Personen Platz. Wie viele Seiten hat ein Tisch (Abbildung nicht maßstabsgetreu)?"],
      [["{m} masada toplam {m}n kenar vardır", "{m} tables have {m}n sides in total", "{m} Tische haben zusammen {m}n Seiten"],
        ["{=m-1} birleşme yerinin her biri 2 kenarı kapatır: {m}n − {=2*m-2} = {N}", "Each of the {=m-1} joints hides 2 sides: {m}n − {=2*m-2} = {N}", "Jede der {=m-1} Fugen verdeckt 2 Seiten: {m}n − {=2*m-2} = {N}"],
        "n = {=N+2*m-2} / {m} = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 92); let x = 40; for (let i = 0; i < 4; i++) { s.add(f.circle(x, 34, 24, "dash")); yaz(f, s, x, 34, "?"); x += 48; } yaz(f, s, x, 34, "…", { size: 16 }); yaz(f, s, 112, 76, u.m + " " + dil(f, "masa", "tables", "Tische"), { size: 12 }); return s; } }),
    // 5: dikiş sayısından altıgen parça sayısı
    K({ h: ar(8, 45), S: "30 + 3 * h" }, "h", ["(h - 10) / 2", "h + 10", "h / 2", "h + 12"], [TAM("h / 2")],
      ["Küre biçimli bir kumaş fener 12 beşgen ve bir miktar altıgen parçadan dikiliyor. Her dikiş, iki parçanın birer kenarını birleştiriyor ve açıkta kenar kalmıyor. Fenerde {S} dikiş olduğuna göre kaç altıgen parça vardır?", "A ball-shaped fabric lantern is sewn from 12 pentagons and some hexagons. Each seam joins one side of one piece to one side of another, and no side is left free. The lantern has {S} seams. How many hexagons are there?", "Eine kugelförmige Stofflaterne wird aus 12 Fünfecken und einigen Sechsecken genäht. Jede Naht verbindet je eine Seite zweier Stücke, keine Seite bleibt frei. Die Laterne hat {S} Nähte. Wie viele Sechsecke sind es?"],
      [["Parçaların toplam kenar sayısı 12 · 5 + 6h", "The pieces have 12 · 5 + 6h sides in total", "Die Stücke haben zusammen 12 · 5 + 6h Seiten"],
        ["Her dikiş 2 kenar kullanır: 60 + 6h = 2 · {S} = {=2*S}", "Each seam uses 2 sides: 60 + 6h = 2 · {S} = {=2*S}", "Jede Naht verbraucht 2 Seiten: 60 + 6h = 2 · {S} = {=2*S}"],
        "h = ({=2*S} − 60) / 6 = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 170), R = 28, c = [150, 85], p = ng(5, c[0], c[1], R); s.add(f.poly(p, "liq"), f.poly(p, "ln")); p.forEach((a, i) => { const b = p[(i + 1) % 5], e = Math.hypot(b[0] - a[0], b[1] - a[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(mx - c[0], my - c[1]), o = [mx + ((mx - c[0]) / l) * e * 0.866, my + ((my - c[1]) / l) * e * 0.866]; const ta = Math.atan2(a[1] - o[1], a[0] - o[0]), tb = Math.atan2(b[1] - o[1], b[0] - o[0]); let d = tb - ta; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const h = Array.from({ length: 6 }, (_, k) => [o[0] + e * Math.cos(ta - k * d), o[1] + e * Math.sin(ta - k * d)]); s.add(f.poly(h, "ln")); }); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-cokgen-gunluk-zor", "mat-geometri", 11, 3, [
    // 1: altıgen salonda duvardan uzak yürüyen güvenlik robotu
    K({ a: ar(9, 24), t: ar(1, 3), k: ar(2, 4) }, "6 * k * (a - 2 * t)", ["6 * k * a", "6 * k * (a - t)", "6 * k * (a + 2 * t)", "6 * (a - 2 * t)"], [],
      ["Kenarı {a} m olan düzgün altıgen biçimli bir sergi salonunda bir güvenlik robotu, her duvara {if:t == 1||{t}}√3 m uzaklıkta kalarak kenarları duvarlara paralel bir altıgen üzerinde dolaşıyor. Robot {k} tam turda kaç m yol alır?", "In an exhibition hall shaped as a regular hexagon with sides of {a} m, a security robot stays {if:t == 1||{t}}√3 m from every wall, moving on a hexagon whose sides are parallel to the walls. How many metres does it travel in {k} full rounds?", "In einer Ausstellungshalle in Form eines regelmäßigen Sechsecks mit der Seitenlänge {a} m hält ein Wachroboter zu jeder Wand {if:t == 1||{t}}√3 m Abstand und fährt auf einem Sechseck mit wandparallelen Seiten. Wie viele Meter legt er in {k} vollen Runden zurück?"],
      [["Merkezden duvara uzaklık {a}√3 / 2, robotun yoluna uzaklık {a}√3 / 2 − {if:t == 1||{t}}√3", "The centre is {a}√3 / 2 from a wall and {a}√3 / 2 − {if:t == 1||{t}}√3 from the robot's path", "Die Mitte liegt {a}√3 / 2 von der Wand und {a}√3 / 2 − {if:t == 1||{t}}√3 vom Weg des Roboters entfernt"],
        ["Yolun kenarı b ise b√3 / 2 = {a}√3 / 2 − {if:t == 1||{t}}√3 ⇒ b = {a} − {=2*t} = {=a-2*t}", "If the path has side b, then b√3 / 2 = {a}√3 / 2 − {if:t == 1||{t}}√3 ⇒ b = {a} − {=2*t} = {=a-2*t}", "Hat der Weg die Seite b, so gilt b√3 / 2 = {a}√3 / 2 − {if:t == 1||{t}}√3 ⇒ b = {a} − {=2*t} = {=a-2*t}"],
        "{k} · 6 · {=a-2*t} = {y} m"],
      { figure: (u, f) => { const s = f.svg(300, 200), R = 90, ic = R * (1 - (2 * u.t) / u.a), p = yatik(6, 150, 96, R), q = yatik(6, 150, 96, ic); s.add(f.poly(p, "ln"), f.polyline([...q, q[0]], "dash")); let i0 = 0; p.forEach((k, i) => { if (k[1] + p[(i + 1) % 6][1] > p[i0][1] + p[(i0 + 1) % 6][1]) i0 = i; }); yaz(f, s, 150, p[i0][1] + 14, u.a + " m"); const m = (p[i0][0] + p[(i0 + 1) % 6][0]) / 2, y2 = 96 + ic * 0.866; cizgi(f, s, [m, y2], [m, p[i0][1]], "thin"); yaz(f, s, 150, 96, dil(f, "uzaklık ", "distance ", "Abstand ") + (u.t === 1 ? "" : u.t) + "√3 m", { size: 12 }); return s; } }),
    // 2: aynı telle kare ya da üçgen bahçenin altıgene çevrilmesi
    K({ i: ar(1, 2), j: ar(2, 17), S: "pick(i, 9, 4) * j * j" }, "6 * j * j", ["9 * j * j", "4 * j * j", "12 * j * j", "3 * j * j"], [],
      ["{if:i == 1|Kare|Eşkenar üçgen} biçimindeki bir bahçenin alanı {if:i == 1|{S} m²|{S}√3 m²}'dir. Bu bahçeyi tam çevreleyen telin tamamıyla düzgün altıgen biçimli yeni bir bahçe çevriliyor. Yeni bahçenin alanı k√3 m² ise k kaçtır?", "A garden shaped as {if:i == 1|a square|an equilateral triangle} has an area of {if:i == 1|{S} m²|{S}√3 m²}. All of the wire that just surrounds it is used to fence a new garden shaped as a regular hexagon. If the new area is k√3 m², what is k?", "Ein Garten in Form eines {if:i == 1|Quadrats|gleichseitigen Dreiecks} hat den Flächeninhalt {if:i == 1|{S} m²|{S}√3 m²}. Mit dem gesamten Draht, der ihn genau umschließt, wird ein neuer Garten in Form eines regelmäßigen Sechsecks eingezäunt. Ist die neue Fläche k√3 m², wie groß ist k?"],
      [["{if:i == 1|Karenin kenarı {=3*j} m (kenarın karesi {S}); tel {=12*j} m|Üçgenin alanı a²√3 / 4 olduğundan kenar {=4*j} m; tel {=12*j} m}", "{if:i == 1|The side of the square is {=3*j} m (its square is {S}); the wire is {=12*j} m|The triangle has area a²√3 / 4, so its side is {=4*j} m; the wire is {=12*j} m}", "{if:i == 1|Die Quadratseite ist {=3*j} m (ihr Quadrat ist {S}); der Draht ist {=12*j} m lang|Das Dreieck hat die Fläche a²√3 / 4, also die Seite {=4*j} m; der Draht ist {=12*j} m lang}"],
        ["Altıgenin kenarı {=12*j} / 6 = {=2*j} m", "The side of the hexagon is {=12*j} / 6 = {=2*j} m", "Die Sechseckseite ist {=12*j} / 6 = {=2*j} m"],
        "6 · {=2*j}²√3 / 4 = {y}√3 ⇒ k = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 140); if (u.i === 1) s.add(f.poly([[30, 30], [110, 30], [110, 110], [30, 110]], "ln")); else s.add(f.poly([[20, 110], [127, 110], [73.5, 17]], "ln")); const p = yatik(6, 228, 70, 54); s.add(f.poly(p, "liq"), f.poly(p, "ln"), f.arrow(138, 70, 164, 70, "thin", 7)); yaz(f, s, 70, u.i === 1 ? 70 : 126, u.S + (u.i === 1 ? " m²" : "√3 m²"), { size: 12 }); yaz(f, s, 228, 70, "?"); return s; } }),
    // 3: altıgen tabelanın şerit uzunluğundan fire alanı
    K({ j: ar(4, 36), L: "12 * j" }, "3 * j * j", ["j * j", "9 * j * j", "6 * j * j", "12 * j * j"], [],
      ["Eşkenar üçgen biçimli bir levhanın üç köşesinden eş küçük eşkenar üçgenler kesilip atılarak düzgün altıgen bir tabela yapılıyor. Tabelanın çevresine tam {L} cm ışıklı şerit gidiyor. Atılan parçaların toplam alanı k√3 cm² ise k kaçtır?", "A regular hexagonal sign is made by cutting equal small equilateral triangles off the three corners of an equilateral triangular plate. Exactly {L} cm of light strip go around the sign. If the total area of the cut-off pieces is k√3 cm², what is k?", "Aus einer Platte in Form eines gleichseitigen Dreiecks entsteht ein Schild als regelmäßiges Sechseck, indem an den drei Ecken gleiche kleine gleichseitige Dreiecke abgeschnitten werden. Rings um das Schild passen genau {L} cm Leuchtband. Ist die Fläche der Abfallstücke zusammen k√3 cm², wie groß ist k?"],
      [["Altıgenin kenarı {L} / 6 = {=2*j} cm", "The side of the hexagon is {L} / 6 = {=2*j} cm", "Die Sechseckseite ist {L} / 6 = {=2*j} cm"],
        ["Kesilen her küçük üçgenin kenarı altıgenin kenarına eşittir: {=2*j} cm", "Each cut-off triangle has the same side as the hexagon: {=2*j} cm", "Jedes abgeschnittene Dreieck hat dieselbe Seite wie das Sechseck: {=2*j} cm"],
        "3 · {=2*j}²√3 / 4 = {y}√3 ⇒ k = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 190), A = [60, 166], B = [240, 166], C = [150, 10.1], ara = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; const h = [ara(A, B, 1 / 3), ara(A, B, 2 / 3), ara(B, C, 1 / 3), ara(B, C, 2 / 3), ara(C, A, 1 / 3), ara(C, A, 2 / 3)]; s.add(f.poly(h, "liq"), f.poly([A, B, C], "dash"), f.poly(h, "ln")); yaz(f, s, 150, 108, u.L + " cm", { size: 12 }); return s; } }),
    // 4: köşelerdeki toplam dönüşten kalan yol
    K({ n: v(8, 9, 10, 12, 15, 18, 20), m: ar(2, 6), a: ar(15, 40), q: "m * 360 / n" }, "(n - m) * a", ["n * a", "m * a", "(n - m - 1) * a", "(n - m + 1) * a"], ["m < n - 2"],
      ["Düzgün çokgen biçimli bir parkın bir kenarı {a} m'dir. Deniz bir köşeden yola çıkıp çevre boyunca yürüyor. {m}. dönüşünü yaptığı köşede yönü, başlangıca göre toplam {q}° değişmiş oluyor (şekil). Deniz'in başladığı köşeye varmak için bu köşeden sonra kaç m daha yürümesi gerekir?", "A park is a regular polygon with sides of {a} m. Deniz starts at one corner and walks along the boundary. After turning at {m} corners her direction has changed by {q}° in total. How many metres does she still have to walk from the last of these corners to get back to the start?", "Ein Park ist ein regelmäßiges Vieleck mit der Seitenlänge {a} m. Deniz startet an einer Ecke und geht am Rand entlang. Nach dem Abbiegen an {m} Ecken hat sich ihre Richtung um insgesamt {q}° geändert. Wie viele Meter muss sie von der {m}. dieser Ecken noch bis zum Start gehen?"],
      [["Bir köşedeki dönüş dış açıdır: {q}° / {m} = {=q/m}°", "The turn at one corner is the exterior angle: {q}° / {m} = {=q/m}°", "Die Drehung an einer Ecke ist der Außenwinkel: {q}° / {m} = {=q/m}°"],
        "n = 360° / {=q/m}° = {n}",
        ["Yürünen kenar sayısı {m}, kalan {n} − {m} = {=n-m}; yol {=n-m} · {a} = {y} m", "She has walked {m} sides; {n} − {m} = {=n-m} remain, that is {=n-m} · {a} = {y} m", "{m} Seiten sind gegangen, {n} − {m} = {=n-m} bleiben, also {=n-m} · {a} = {y} m"]],
      { figure: (u, f) => { const s = f.svg(300, 190), P = (k) => { const t = ((-90 - 180 / u.n + (k * 360) / u.n) * Math.PI) / 180; return [150 + 76 * Math.cos(t), 88 - 76 * Math.sin(t)]; }, p = []; for (let k = 0; k <= u.m; k++) p.push(P(k)); const son = P(u.m + 1), ok = [(p[0][0] + 2 * p[1][0]) / 3, p[0][1]]; s.add(f.polyline(p, "ln"), f.arrow(p[0][0], p[0][1], ok[0], ok[1], "ln", 8), f.dot(p[0][0], p[0][1], 4), f.dot(p[u.m][0], p[u.m][1], 4)); cizgi(f, s, p[u.m], [(p[u.m][0] + son[0]) / 2, (p[u.m][1] + son[1]) / 2], "dash"); yaz(f, s, 150, 178, u.a + " m"); yaz(f, s, 150, 88, dil(f, "toplam dönüş ", "total turn ", "Drehung gesamt ") + u.q + "°", { size: 12 }); return s; } }),
    // 5: köşegen yolu ile çevre yolunu karşılaştırma
    K({ h: v(1, 2), t: ar(8, 60), s: "5 * t" }, "6 * h * s", ["h * s", "2 * h * s", "3 * h * s", "12 * h * s"], [],
      ["Düzgün altıgen biçimli bir parkta Ali ile Ece aynı köşeden aynı anda, ikisi de saniyede {h} m hızla yola çıkıyor. Ali kenarlar boyunca yürüyerek karşı köşeye gidiyor; Ece merkezden geçen düz yoldan gidiyor. Ali, Ece'den {s} saniye sonra varıyor. Parkın çevresi kaç m'dir?", "In a park shaped as a regular hexagon, Ali and Ece set off from the same corner at the same time, both at {h} m per second. Ali walks along the sides to the opposite corner; Ece takes the straight path through the centre. Ali arrives {s} seconds after Ece. What is the perimeter of the park in metres?", "In einem Park in Form eines regelmäßigen Sechsecks starten Ali und Ece gleichzeitig an derselben Ecke, beide mit {h} m pro Sekunde. Ali geht an den Seiten entlang zur gegenüberliegenden Ecke, Ece nimmt den geraden Weg durch die Mitte. Ali kommt {s} Sekunden nach Ece an. Wie groß ist der Umfang des Parks in Metern?"],
      [["Kenar a ise karşılıklı köşeler arası uzaklık 2a, kenarlar boyunca yol 3a", "With side a, opposite corners are 2a apart; along the sides it is 3a", "Mit der Seite a liegen gegenüberliegende Ecken 2a auseinander; am Rand sind es 3a"],
        "3a − 2a = a = {h} · {s} = {=h*s} m",
        "6 · {=h*s} = {y} m"],
      { figure: (u, f) => { const s = f.svg(300, 180), p = ng(6, 150, 90, 76, 180); s.add(f.poly(p, "ln")); cizgi(f, s, p[0], p[3], "dash"); s.add(f.polyline([p[0], p[1], p[2], p[3]], "plot"), f.dot(p[0][0], p[0][1], 4), f.dot(p[3][0], p[3][1], 4)); yaz(f, s, 150, p[1][1] + 14, "Ali", { size: 12 }); yaz(f, s, 150, 78, "Ece", { size: 12 }); return s; } }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-cokgen-gunluk", "mat-geometri", 11, 2, [
    // 1: altıgen çardak
    { vars: { j: ar(2, 9) }, where: ["j > 0"],
      text: ["Bir çardağın tabanı, kenarı {=2*j} m olan düzgün altıgendir.", "The floor of a gazebo is a regular hexagon with sides of {=2*j} m.", "Der Boden eines Pavillons ist ein regelmäßiges Sechseck mit der Seitenlänge {=2*j} m."],
      figure: (u, f) => { const s = f.svg(300, 170), p = ng(6, 150, 84, 72, 180); s.add(f.poly(p, "ln")); p.forEach((k) => s.add(f.dot(k[0], k[1], 4))); yaz(f, s, 150, p[1][1] + 15, 2 * u.j + " m"); return s; },
      parts: [M("12 * j", ["Taban kenarına döşenecek süpürgelik kaç m'dir?", "How many metres of skirting go around the floor?", "Wie viele Meter Leiste kommen rings um den Boden?"], "6 · {=2*j} = {=12*j}"),
        M("4 * j", ["Karşılıklı iki direk arasına gerilen en uzun kiriş kaç m'dir?", "How long is the longest beam between two opposite posts in metres?", "Wie lang ist der längste Balken zwischen zwei gegenüberliegenden Pfosten in Metern?"], "2 · {=2*j} = {=4*j}"),
        M("6 * j * j", ["Tabanın alanı k√3 m² ise k kaçtır?", "If the floor area is k√3 m², what is k?", "Ist die Bodenfläche k√3 m², wie groß ist k?"], "6 · {=2*j}²√3 / 4 = {=6*j*j}√3")] },
    // 2: şemsiye telleri
    { vars: { n: v(6, 8, 9, 10, 12, 15), L: ar(40, 70) }, where: [],
      text: ["Bir şemsiyede merkezden çıkan {n} tel eşit açılarla açılıyor ve uçları {n} köşeli düzgün çokgen oluşturuyor. Her tel {L} cm'dir.", "An umbrella has {n} ribs spread at equal angles from the centre; their tips form a regular polygon with {n} vertices. Each rib is {L} cm long.", "Ein Schirm hat {n} Streben, die von der Mitte in gleichen Winkeln ausgehen; ihre Spitzen bilden ein regelmäßiges Vieleck mit {n} Ecken. Jede Strebe ist {L} cm lang."],
      figure: (u, f) => semsiye(f, u.n),
      parts: [M("360 / n", ["Komşu iki tel arasındaki açı kaç derecedir?", "How many degrees is the angle between two neighbouring ribs?", "Wie viel Grad liegen zwischen zwei benachbarten Streben?"], "360° / {n} = {=360/n}°"),
        M("180 - 360 / n", ["Kumaşın kenarının bir köşedeki iç açısı kaç derecedir?", "What is the interior angle of the fabric edge at a vertex in degrees?", "Wie groß ist der Innenwinkel des Stoffrands an einer Ecke in Grad?"], "180° − {=360/n}° = {=180-360/n}°"),
        M("n * (n - 3) / 2", ["Komşu olmayan her iki tel ucu arasına bir ip gerilirse kaç ip gerekir?", "If a thread joins every two non-neighbouring rib tips, how many threads are needed?", "Verbindet ein Faden je zwei nicht benachbarte Strebenspitzen, wie viele Fäden braucht man?"], "{n} · {=n-3} / 2 = {=n*(n-3)/2}")] },
    // 3: tek kesimde yıldız yol
    { vars: { t: v(80, 100, 140, 160, 135, 150, 144, 108), L: ar(3, 9), m: "360 / gcd(t, 360)", w: "t / gcd(t, 360)" }, where: [],
      text: ["Bir çizim robotu {L} cm çizip {t}° sola dönmeyi, başladığı noktaya aynı yöne bakarak ilk kez dönünceye kadar yineliyor.", "A drawing robot draws {L} cm and turns {t}° left, repeating until it first returns to the start facing the same direction.", "Ein Zeichenroboter zeichnet {L} cm und dreht sich um {t}° nach links, bis er erstmals mit gleicher Blickrichtung am Start ankommt."],
      figure: (u, f) => { const s = f.svg(300, 120); s.add(f.polyline([[60, 90], [180, 90]], "ln"), f.arrow(60, 90, 130, 90, "ln", 8), f.dot(60, 90, 4)); const a = (u.t * Math.PI) / 180, q = [180 + 70 * Math.cos(a), 90 - 70 * Math.sin(a)]; cizgi(f, s, [180, 90], q, "ln"); cizgi(f, s, [180, 90], [230, 90], "dash"); yay(f, s, [180, 90], [230, 90], q, 16); yaz(f, s, 206, 106, u.t + "°"); yaz(f, s, 110, 106, u.L + " cm"); return s; },
      parts: [M("m", ["Kaç doğru parçası çizilir?", "How many line segments are drawn?", "Wie viele Strecken werden gezeichnet?"], "{t} · k = 360 · p ⇒ k = {m}"),
        M("w", ["Robot kendi çevresinde toplam kaç tam tur dönmüş olur?", "How many full turns has the robot made about itself in total?", "Wie viele volle Umdrehungen hat der Roboter insgesamt gemacht?"], "{m} · {t}° / 360° = {w}"),
        M("m * L", ["Çizilen yolun toplam uzunluğu kaç cm'dir?", "What is the total length of the drawn path in cm?", "Wie lang ist der gezeichnete Weg insgesamt in cm?"], "{m} · {L} = {=m*L}")] },
    // 4: altıgen masa sırası
    { vars: { m: ar(3, 9), j: ar(3, 9), a: v(40, 50, 60), N: "4 * m + 4 * j + 2" }, where: [],
      text: ["Kenarı {a} cm olan düzgün altıgen masalar, her biri bir sonrakiyle bir kenarı paylaşacak biçimde tek sıra diziliyor. Açıkta kalan her kenara bir kişi oturuyor.", "Tables shaped as regular hexagons with sides of {a} cm are put in a single row, each sharing one side with the next. One person sits at every free side.", "Tische in Form regelmäßiger Sechsecke mit der Seitenlänge {a} cm stehen in einer Reihe, jeder teilt eine Seite mit dem nächsten. An jeder freien Seite sitzt eine Person."],
      figure: (u, f) => { const s = f.svg(300, 100); let x = 30; for (let i = 0; i < 3; i++) { const p = [[x, 24], [x + 28, 8], [x + 56, 24], [x + 56, 58], [x + 28, 74], [x, 58]]; s.add(f.poly(p, "liq"), f.poly(p, "ln")); x += 56; } yaz(f, s, x + 10, 40, "…", { a: "start", size: 16 }); yaz(f, s, 58, 90, u.a + " cm", { size: 12 }); return s; },
      parts: [M("4 * m + 2", ["{m} masaya kaç kişi oturur?", "How many people can sit at {m} tables?", "Wie viele Personen passen an {m} Tische?"], "6 · {m} − 2 · {=m-1} = {=4*m+2}"),
        M("m + j", ["{N} kişinin oturması için kaç masa gerekir?", "How many tables are needed to seat {N} people?", "Wie viele Tische braucht man für {N} Personen?"], "4k + 2 = {N} ⇒ k = {=m+j}"),
        M("(4 * m + 2) * a", ["{m} masalık sıranın dış çevresi kaç cm'dir?", "What is the outer perimeter of the row of {m} tables in cm?", "Wie groß ist der äußere Umfang der Reihe aus {m} Tischen in cm?"], "{=4*m+2} · {a} = {=(4*m+2)*a}")] },
    // 5: altıgen somun ve anahtar
    { vars: { a: ar(4, 18), m: ar(3, 12) }, where: [],
      text: ["Bir somunun üstten görünüşü, kenarı {a} mm olan düzgün altıgendir. Anahtarın ağzı somunun karşılıklı iki kenarını kavrıyor.", "Seen from above, a nut is a regular hexagon with sides of {a} mm. The jaws of a spanner grip two opposite sides of the nut.", "Von oben ist eine Mutter ein regelmäßiges Sechseck mit der Seitenlänge {a} mm. Das Maul eines Schlüssels fasst zwei gegenüberliegende Seiten der Mutter."],
      figure: (u, f) => { const s = f.svg(300, 160), p = ng(6, 150, 80, 56, 180); s.add(f.poly(p, "obj"), f.circle(150, 80, 24, "ln")); const y1 = p[1][1], y2 = p[4][1], ust = Math.min(y1, y2), alt = Math.max(y1, y2); s.add(f.line(80, ust, 232, ust, "ln"), f.line(80, alt, 232, alt, "ln")); yaz(f, s, 150, alt - 13, u.a + " mm", { size: 12 }); return s; },
      parts: [M("a", ["Anahtarın ağız açıklığı k√3 mm ise k kaçtır?", "If the jaw opening is k√3 mm, what is k?", "Ist die Maulweite k√3 mm, wie groß ist k?"], ["Karşılıklı kenarlar arası uzaklık {a}√3 mm olduğundan k = {a}", "The distance between opposite sides is {a}√3 mm, so k = {a}", "Der Abstand gegenüberliegender Seiten ist {a}√3 mm, also k = {a}"]),
        M("2 * a", ["Somunun en uzak iki köşesi arası kaç mm'dir?", "How far apart are the two most distant corners of the nut in mm?", "Wie weit liegen die zwei entferntesten Ecken der Mutter in mm auseinander?"], "2 · {a} = {=2*a}"),
        M("6 * m", ["Anahtar her kavrayışta somunu 60° çevirirse {m} tam tur için kaç kez kavrar?", "If each grip turns the nut by 60°, how many grips are needed for {m} full turns?", "Dreht jeder Griff die Mutter um 60°, wie viele Griffe braucht man für {m} volle Umdrehungen?"], "{m} · 360° / 60° = {=6*m}")] },
  ]);
})();
