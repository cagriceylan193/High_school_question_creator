// FİZİK · Atış hareketleri — ek şablonlar (Maarif 2026, 11. sınıf, FİZ.11.1.2–11.1.3)
//   merdivene yatay atış: ilk düşülen basamak (şekilli, zor), havada çarpışma: yatay atılan ile
//   düşey yukarı atılan top (şekilli, zor), hareketli kamyonetten atış: bağıl hız yargıları,
//   fıskiyelerde menzil–açı (tamamlayıcı açılar) sıralaması, balkondan yukarı atış: konum–zaman
//   grafiği yorumu (yazılı, şekilli).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.  g = 10 m/s².
// Çeldiriciler bilinen yanılgılara karşılık gelir; 'where' koşulları ekranda (yuvarlanmış hâlde)
// hepsinin birbirinden ve doğru cevaptan farklı olmasını sağlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "atis", grade: 11, ...t });
  // ifadeler k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const TRIG = T(
    "(sin 30° = cos 60° = 0,5; sin 37° = cos 53° = 0,6; sin 45° = cos 45° = √2/2; sin 53° = cos 37° = 0,8; sin 60° = cos 30° = √3/2; g = 10 m/s²)",
    "(sin 30° = cos 60° = 0.5; sin 37° = cos 53° = 0.6; sin 45° = cos 45° = √2/2; sin 53° = cos 37° = 0.8; sin 60° = cos 30° = √3/2; g = 10 m/s²)",
    "(sin 30° = cos 60° = 0,5; sin 37° = cos 53° = 0,6; sin 45° = cos 45° = √2/2; sin 53° = cos 37° = 0,8; sin 60° = cos 30° = √3/2; g = 10 m/s²)",
  );

  // ---------- 1) Merdivene yatay atış: ilk düşülen basamak (şekilli, zor) ----------
  // Basamak köşeleri eğimi h/w olan doğru üzerinde. Parabol bu doğruyu x* = 2·v0²·h/(g·w) noktasında keser;
  // r = x*/w = 2·v0²·h/(g·w²) → ilk düşülen basamak n = ⌈r⌉ (r tam sayı değil).  h, w cm cinsinden: r = 20·v0²·h / w².
  add({
    id: "fiz11-atis-merdiven-basamak", level: 3,
    vars: {
      h: { values: [14, 15, 16, 17, 18, 19, 20] },
      w: { values: [24, 25, 26, 27, 28, 29, 30, 32, 35] },
      v0: { min: 1.5, max: 5, step: 0.25 },
      r: "20 * v0 * v0 * h / (w * w)",
      n: "ceil(r)",
      d1: "n - 1",                        // köşe doğrusunu kestiği basamağı aşağı yuvarlamak
      d2: "ceil(sqrt(r))",                // ilk basamağın düşme süresiyle doğrusal oran kurmak
      d3: "ceil(r / 2)",                  // t = 2·v0·tanα/g'deki 2'yi unutmak
      d4: "ceil(r * w * w / (h * h))",    // tanα = w/h almak (h ile w'yi karıştırmak)
    },
    where: ["r - floor(r) >= 0.1", "r - floor(r) <= 0.9", "n >= 3", "n <= 12", "d4 <= 40", "d4 != n", "d4 != n + 1"],
    answer: "n", decimals: 0, unit: "",
    distractors: ["d1", "d2", "d3", "d4", "n + 1", "n - 2", "n + 2"],
    text: T(
      "Uzun bir merdivenin her basamağının yüksekliği {h} cm, genişliği {w} cm'dir. Merdivenin en üst sahanlığının kenarından küçük bir bilye, şekildeki gibi {v0} m/s süratle yatay doğrultuda fırlıyor. Basamaklar sahanlıktan aşağı doğru 1, 2, 3, … diye numaralandığına göre bilye ilk olarak kaçıncı basamağın üzerine düşer? (Hava direnci ve bilyenin boyutu önemsiz, g = 10 m/s²)",
      "Every step of a long staircase is {h} cm high and {w} cm deep. A small marble leaves the edge of the top landing horizontally at {v0} m/s, as shown. The steps are numbered 1, 2, 3, … downwards from the landing. On which step does the marble land first? (Ignore air resistance and the size of the marble, g = 10 m/s²)",
      "Jede Stufe einer langen Treppe ist {h} cm hoch und {w} cm tief. Eine kleine Murmel verlässt die Kante des obersten Treppenabsatzes wie abgebildet waagerecht mit {v0} m/s. Die Stufen sind vom Absatz aus nach unten mit 1, 2, 3, … nummeriert. Auf welcher Stufe landet die Murmel zuerst? (Luftwiderstand und Größe der Murmel vernachlässigbar, g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const sw = 36, sh = (sw * v.h) / v.w, x0 = 96, y0 = 46, N = 6;
      const s = f.svg(36 + x0 + N * sw + 10, Math.round(y0 + N * sh + 34));
      const p = [[14, y0], [x0, y0]];
      for (let i = 1; i <= N; i++) p.push([x0 + (i - 1) * sw, y0 + i * sh], [x0 + i * sw, y0 + i * sh]);
      let nums = "";
      for (let i = 1; i <= N; i++) nums += f.text(x0 + (i - 0.5) * sw, y0 + i * sh - 9, String(i), { cls: "mut" });
      s.add(
        f.polyline(p, "track"),
        f.circle(x0 - 7, y0 - 7, 6),
        f.arrow(x0 - 1, y0 - 7, x0 + 34, y0 - 7, "acc", 8),
        f.text(x0 + 38, y0 - 19, "v_0 = " + f.$("v0") + " m/s", { a: "start" }),
        nums,
        // ölçüler merdivenin altındaki boş bölgede: 3. basamağın yüksekliği ve genişliği
        f.dimV(x0 + 2 * sw - 9, y0 + 2 * sh, y0 + 3 * sh, f.$("h") + " cm", true),
        f.line(x0 + 2 * sw, y0 + 3 * sh + 10, x0 + 3 * sw, y0 + 3 * sh + 10, "thin"),
        f.line(x0 + 2 * sw, y0 + 3 * sh + 5, x0 + 2 * sw, y0 + 3 * sh + 15, "thin"),
        f.line(x0 + 3 * sw, y0 + 3 * sh + 5, x0 + 3 * sw, y0 + 3 * sh + 15, "thin"),
        f.text(x0 + 2 * sw - 5, y0 + 3 * sh + 10, f.$("w") + " cm", { cls: "mut", a: "end" }),
        f.text(x0 + N * sw + 4, y0 + N * sh + 14, "…", { cls: "mut" }),
      );
      return s;
    },
  });

  // ---------- 2) Havada çarpışma: yatay atılan K, düşey yukarı atılan L (şekilli, zor) ----------
  // Aynı anda atılırlar. Yatay: vK·t = d → t = d / vK. Düşey: H − ½gt² = vL·t − ½gt² → H = vL·t.
  // Çarpışma yüksekliği h = H − 5t² = vL·t − 5t².  q = 0: H verilir; q = 1: vL verilir (H verilmez).
  add({
    id: "fiz11-atis-havada-carpisma", level: 3,
    vars: {
      q: { values: [0, 1] },
      t: { values: [1, 2, 3, 4] },
      vK: { values: [4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20] },
      H: { min: 20, max: 120 },
      d: "vK * t",
      vL: "H / t",
      h: "H - 5 * t * t",
      d1: "if(q, vL * t, H - 10 * t * t)",          // q=1: L'nin ivmesini unutmak; q=0: ½'yi unutmak
      d2: "5 * t * t",                              // düşülen yolu yükseklik sanmak
      d3: "if(q, vL * vL / 20, H / 2)",             // "tepede çarpışır" / "ortada buluşur"
      d4: "if(q, vL * t + 5 * t * t, H - 5 * t)",   // işaret hatası / t'nin karesini almamak
      d5: "if(q, vL * t - 10 * t * t, H - d)",      // ½'yi unutmak / yatay yolu düşey düşüş sanmak
    },
    where: [
      "H - 10 * t * t > 0", "H - d > 0", "d <= 60", "q == 0 || vL == round(vL)", "vL <= 40", "h >= 5",
      ...distinct(["h", "d1", "d2", "d3", "d4", "d5"], 0),
    ],
    answer: "h", unit: "m",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "{if:q|Bir kulenin|Yerden {H} m yükseklikteki bir kulenin} tepesinden K topu {vK} m/s süratle yatay olarak atılıyor. Aynı anda, kulenin dibinden {d} m uzaktaki yer noktasına yerleştirilmiş bir atış makinesi, L topunu {if:q|{vL} m/s süratle |}düşey yukarı doğru fırlatıyor. Toplar şekildeki gibi aynı düşey düzlemde hareket ediyor ve havada çarpışıyor. Buna göre çarpışma yerden kaç m yükseklikte olur? (Hava direnci önemsiz, g = 10 m/s²)",
      "Ball K is thrown horizontally at {vK} m/s from the top of a tower{if:q|| {H} m high}. At the same moment a launcher on the ground {d} m from the foot of the tower fires ball L vertically upwards{if:q| at {vL} m/s|}. The balls move in the same vertical plane, as shown, and collide in mid-air. At what height above the ground, in m, do they collide? (Ignore air resistance, g = 10 m/s²)",
      "Von der Spitze eines {if:q||{H} m hohen }Turms wird die Kugel K mit {vK} m/s waagerecht geworfen. Im selben Augenblick schießt eine Wurfmaschine, die {d} m vom Fuß des Turms entfernt am Boden steht, die Kugel L {if:q|mit {vL} m/s |}senkrecht nach oben. Die Kugeln bewegen sich wie abgebildet in derselben senkrechten Ebene und stoßen in der Luft zusammen. In welcher Höhe in m über dem Boden stoßen sie zusammen? (Luftwiderstand vernachlässigbar, g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 224);
      const gy = 186, tx = 64, tw = 26, top = 38, lx = 244;
      s.add(
        f.ground(10, 330, gy),
        f.rect(tx, top, tw, gy - top),
        f.circle(tx + tw + 8, top - 8, 7),
        f.arrow(tx + tw + 16, top - 8, tx + tw + 62, top - 8, "acc", 8),
        f.text(tx + tw + 66, top - 20, "v_K = " + f.$("vK") + " m/s", { a: "start" }),
        f.text(tx + tw + 8, top - 24, "K", { cls: "b" }),
        f.circle(lx, gy - 8, 7),
        f.arrow(lx, gy - 16, lx, gy - 62, "acc", 8),
        f.text(lx + 12, gy - 54, v.q ? "v_L = " + f.$("vL") + " m/s" : "v_L", { a: "start" }),
        f.text(lx - 16, gy - 10, "L", { cls: "b" }),
        f.dimH(tx + tw, lx, gy + 14, f.$("d") + " m", true),
        f.dimV(tx - 12, top, gy, v.q ? "?" : f.$("H") + " m", true),
      );
      return s;
    },
  });

  // ---------- 3) Hareketli kamyonetten düşey atış: bağıl hız yargıları ----------
  // Kamyonete göre düşey u; yere göre ilk hız (V, u) → |v| = √(V² + u²); tepe noktasında yere göre hız V (yatay).
  // Top havada T = 2u/g kalır, yatayda hep V ile gider. Kamyonet sabit hızlıysa top öğrencinin eline düşer;
  // hızlanıyorsa (q=1) geride, yavaşlıyorsa (q=2) önde kalır.
  add({
    id: "fiz11-atis-kamyonet-bagil-yargi", level: 2,
    vars: {
      p: { min: 1, max: 15 },
      V: "pick(p, 8, 6, 12, 5, 12, 9, 15, 8, 16, 12, 20, 15, 24, 24, 21)",
      u: "pick(p, 6, 8, 5, 12, 9, 12, 8, 15, 12, 16, 15, 20, 7, 10, 20)",
      vg: "pick(p, 10, 10, 13, 13, 15, 15, 17, 17, 20, 20, 25, 25, 25, 26, 29)",
      q: { values: [0, 0, 1, 2] },
      a: { values: [1, 1.5, 2, 2.5, 3] },
      s1: { values: [0, 1] }, s3: { values: [0, 1] },
      Tu: "2 * u / 10",
    },
    // yavaşlayan kamyonet top havadayken durmasın
    where: ["q != 2 || V - a * Tu >= 2"],
    statements: [
      { text: T("Yerdeki gözlemciye göre top, yörüngesinin tepe noktasından {if:s1|{V}|0} m/s süratle geçer.", "For the observer on the ground, the ball passes the highest point of its path at {if:s1|{V}|0} m/s.", "Für den Beobachter am Boden durchläuft der Ball den höchsten Punkt seiner Bahn mit {if:s1|{V}|0} m/s."),
        truth: "s1" },
      { text: T("Top, yeniden öğrencinin eline düşer.", "The ball falls back into the student's hand.", "Der Ball fällt wieder in die Hand des Schülers."),
        truth: "q == 0" },
      { text: T("Yerdeki gözlemciye göre topun atıldığı andaki sürati {if:s3|{vg}|{u}} m/s'dir.", "For the observer on the ground, the speed of the ball just after it is thrown is {if:s3|{vg}|{u}} m/s.", "Für den Beobachter am Boden hat der Ball direkt nach dem Abwurf die Geschwindigkeit {if:s3|{vg}|{u}} m/s."),
        truth: "s3" },
    ],
    // yanılgılı öğrenci: tepede sürat 0 sanır, top her durumda ele düşer sanır, yere göre sürati kamyonete göre sürat (u) sanır
    lures: [["1 - s1", "1", "1 - s3"]],
    text: T(
      "Düz ve yatay bir yolda giden bir kamyonetin açık kasasında duran bir öğrenci, elindeki topu kamyonete göre düşey yukarı doğru {u} m/s süratle atıyor. Top atıldığı anda kamyonetin yere göre sürati {V} m/s'dir ve top havadayken kamyonet {if:q == 0|sabit hızla gitmeye devam ediyor|{if:q == 1|{a} m/s² büyüklüğünde ivmeyle hızlanıyor|fren yaparak {a} m/s² büyüklüğünde ivmeyle yavaşlıyor}}. Hava direnci önemsiz olduğuna göre (g = 10 m/s²),",
      "A student standing on the open back of a pick-up truck on a straight, level road throws a ball vertically upwards at {u} m/s relative to the truck. When the ball is thrown, the truck moves at {V} m/s relative to the ground, and while the ball is in the air the truck {if:q == 0|keeps moving at constant velocity|{if:q == 1|speeds up with an acceleration of {a} m/s²|brakes and slows down with a deceleration of {a} m/s²}}. Ignoring air resistance (g = 10 m/s²),",
      "Ein Schüler steht auf der offenen Ladefläche eines Pick-ups auf einer geraden, ebenen Straße und wirft einen Ball relativ zum Fahrzeug mit {u} m/s senkrecht nach oben. Beim Abwurf fährt der Pick-up mit {V} m/s relativ zum Boden; während der Ball in der Luft ist, {if:q == 0|fährt der Pick-up mit konstanter Geschwindigkeit weiter|{if:q == 1|beschleunigt der Pick-up mit {a} m/s²|bremst der Pick-up mit einer Verzögerung von {a} m/s²}}. Ohne Luftwiderstand (g = 10 m/s²) gilt:",
    ),
  });

  // ---------- 4) Fıskiyeler: menzil–açı ilişkisi sıralaması ----------
  // Aynı yükseklikten atış: R = v²·sin2θ / g ; sin2θ = 2·sinθ·cosθ → 30°/60°: √3/2, 37°/53°: 0,96, 45°: 1.
  // Tamamlayıcı açılarda (aynı süratle) menziller eşittir.
  const S2 = (a) => `if(${a} == 45, 1, if(${a} == 37 or ${a} == 53, 0.96, sqrt(3) / 2))`;
  const sg = (x, y) => `if(round(1000 * (${x})) > round(1000 * (${y})), 1, if(round(1000 * (${x})) < round(1000 * (${y})), -1, 0))`;
  add({
    id: "fiz11-atis-fiskiye-menzil-siralama", level: 2,
    vars: {
      aK: { values: [30, 37, 45, 53, 60] }, aL0: { values: [30, 37, 45, 53, 60] }, aM: { values: [30, 37, 45, 53, 60] },
      vK: { values: [6, 8, 10, 12] }, vL0: { values: [6, 8, 10, 12] }, vM: { values: [6, 8, 10, 12] },
      eq: { values: [0, 0, 1] },        // eq = 1: eşit menzilli (tamamlayıcı açı) durumlara izin ver
      tm: { values: [0, 0, 0, 1] },     // tm = 1: K ile L aynı süratle tamamlayıcı açılarla (menzilleri eşit)
      aL: "if(tm, 90 - aK, aL0)", vL: "if(tm, vK, vL0)",
      RK: `vK * vK * ${S2("aK")} / 10`, RL: `vL * vL * ${S2("aL")} / 10`, RM: `vM * vM * ${S2("aM")} / 10`,
      // pairwise işaretler: doğru sıra, "büyük açı → uzak" yanılgısı, "yalnız sürat" yanılgısı
      rKL: sg("RK", "RL"), rKM: sg("RK", "RM"), rLM: sg("RL", "RM"),
      aKL: sg("aK", "aL"), aKM: sg("aK", "aM"), aLM: sg("aL", "aM"),
      wKL: sg("vK", "vL"), wKM: sg("vK", "vM"), wLM: sg("vL", "vM"),
    },
    where: [
      "aK != aL and aK != aM and aL != aM",            // üç farklı açı
      "not (rKL == aKL and rKM == aKM and rLM == aLM)", // açı yanılgısı doğruya denk gelmesin
      "not (rKL == wKL and rKM == wKM and rLM == wLM)", // sürat yanılgısı doğruya denk gelmesin
      "eq == 1 || tm == 1 || (rKL != 0 and rKM != 0 and rLM != 0)",
      "not (rKL == 0 and rKM == 0)",
    ],
    items: { K: "RK", L: "RL", M: "RM" },
    // yanılgı şıkları: "açı büyükse su uzağa gider", "yalnız sürat belirler"
    lures: [{ K: "aK", L: "aL", M: "aM" }, { K: "vK", L: "vL", M: "vM" }],
    symbol: "X",
    text: T(
      "Bir bahçedeki K, L ve M fıskiyelerinin uçları yer seviyesindedir. Su, K fıskiyesinden yatayla {aK}° açı yapacak biçimde {vK} m/s süratle; L fıskiyesinden {aL}° açıyla {vL} m/s süratle; M fıskiyesinden {aM}° açıyla {vM} m/s süratle çıkıyor. Suyun yere düştüğü noktaların fıskiye uçlarına yatay uzaklıkları X<sub>K</sub>, X<sub>L</sub> ve X<sub>M</sub> olduğuna göre bunlar arasındaki ilişki nedir? (Hava direnci önemsiz) " + TRIG.tr,
      "The nozzles of sprinklers K, L and M in a garden are at ground level. Water leaves K at {vK} m/s at {aK}° above the horizontal, L at {vL} m/s at {aL}° and M at {vM} m/s at {aM}°. The horizontal distances from the nozzles to where the water lands are X<sub>K</sub>, X<sub>L</sub> and X<sub>M</sub>. How are they related? (Ignore air resistance) " + TRIG.en,
      "Die Düsen der Rasensprenger K, L und M in einem Garten liegen auf Bodenhöhe. Das Wasser verlässt K mit {vK} m/s unter {aK}° zur Waagerechten, L mit {vL} m/s unter {aL}° und M mit {vM} m/s unter {aM}°. Die waagerechten Abstände der Auftreffpunkte von den Düsen sind X<sub>K</sub>, X<sub>L</sub> und X<sub>M</sub>. Wie verhalten sie sich zueinander? (Luftwiderstand vernachlässigbar) " + TRIG.de,
    ),
  });

  // ---------- 5) Yazılı: balkondan yukarı atış, konum–zaman grafiği (MEB yazılı biçimi, şekilli) ----------
  // y(t) = h0 + v0·t − 5t² ; tepe t1 = v0/g ; h_maks = h0 + 5·t1² = 5·td² ; yere iniş tf = t1 + td.
  QB.add({
    id: "yazili-atis-balkon-grafik",
    subject: "fizik", topic: "atis", grade: 11, level: 2,
    outcome: "FİZ.11.1.2",
    vars: {
      t1: { values: [0.5, 1, 1.5, 2, 2.5, 3] },
      td: { min: 1, max: 6, step: 0.5 },
      h0: "5 * (td * td - t1 * t1)",
      tf: "t1 + td",
      tq: { min: 0.5, max: 8, step: 0.5 },
      v0: "10 * t1",
      hm: "5 * td * td",
      vq: "10 * abs(t1 - tq)",
      vy: "10 * td",
    },
    where: ["h0 >= 5", "h0 <= 60", "tq < tf", "tq != t1"],
    text: T(
      "Bir öğrenci, yerden {h0} m yükseklikteki bir balkondan bir topu düşey yukarı doğru atıyor. Top yükselip geri iniyor ve balkonun hizasından geçerek yere düşüyor. Topun yerden yüksekliğinin zamana göre grafiği şekildeki gibidir; grafikte top {t1} s anında en yüksek noktadadır ve {tf} s anında yere çarpar. Hava direnci önemsiz olduğuna göre (g = 10 m/s²) aşağıdaki soruları cevaplayınız.",
      "A student throws a ball vertically upwards from a balcony {h0} m above the ground. The ball rises, comes back down, passes the level of the balcony and lands on the ground. The graph shows the height of the ball above the ground against time; the ball is at its highest point at t = {t1} s and hits the ground at t = {tf} s. Ignoring air resistance (g = 10 m/s²), answer the following questions.",
      "Ein Schüler wirft einen Ball von einem Balkon in {h0} m Höhe senkrecht nach oben. Der Ball steigt, fällt zurück, passiert die Balkonhöhe und landet auf dem Boden. Das Diagramm zeigt die Höhe des Balls über dem Boden in Abhängigkeit von der Zeit; bei t = {t1} s ist der Ball am höchsten Punkt, bei t = {tf} s trifft er auf den Boden. Ohne Luftwiderstand (g = 10 m/s²): Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 210);
      const pts = [];
      for (let i = 0; i <= 40; i++) { const t = (v.tf * i) / 40; pts.push([t, v.h0 + v.v0 * t - 5 * t * t]); }
      s.add(
        f.graph({
          x: 48, y: 30, w: 220, h: 150, xmax: v.tf, ymax: v.hm * 1.12,
          xticks: [v.t1, v.tf], yticks: [v.h0], pts,
          fx: (t) => f.n(t), fy: (y) => f.n(y),
          xLabel: f.t(T("t (s)", "t (s)", "t (s)")), yLabel: f.t(T("yükseklik (m)", "height (m)", "Höhe (m)")),
        }),
      );
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "m/s", answer: "v0",
        text: T("Topun atılma sürati kaç m/s'dir?", "What is the launch speed of the ball, in m/s?", "Mit welcher Geschwindigkeit in m/s wurde der Ball abgeworfen?"),
        partial: [{ points: 1, text: T("Tepe noktasında hızın sıfır olduğunu (grafiğin eğiminin sıfır olduğunu) belirtir.", "States that the velocity is zero at the highest point (the slope of the graph is zero).", "Gibt an, dass die Geschwindigkeit im höchsten Punkt null ist (Steigung des Graphen null).") }],
        solution: T(
          "Tepe noktasında hız sıfırdır: 0 = v<sub>0</sub> − g·t<sub>1</sub> → v<sub>0</sub> = g·t<sub>1</sub> = 10 · {t1} = {v0} m/s",
          "At the highest point the velocity is zero: 0 = v<sub>0</sub> − g·t<sub>1</sub> → v<sub>0</sub> = g·t<sub>1</sub> = 10 · {t1} = {v0} m/s",
          "Im höchsten Punkt ist die Geschwindigkeit null: 0 = v<sub>0</sub> − g·t<sub>1</sub> → v<sub>0</sub> = g·t<sub>1</sub> = 10 · {t1} = {v0} m/s",
        ),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "hm",
        text: T("Topun yerden en büyük yüksekliği kaç m'dir?", "What is the greatest height of the ball above the ground, in m?", "Welche größte Höhe in m über dem Boden erreicht der Ball?"),
        partial: [{ points: 1, text: T("Balkondan itibaren yükselme miktarını v<sub>0</sub>²/(2g) ya da ½·g·t<sub>1</sub>² ile bulur.", "Finds the rise above the balcony as v<sub>0</sub>²/(2g) or ½·g·t<sub>1</sub>².", "Bestimmt den Anstieg über dem Balkon als v<sub>0</sub>²/(2g) oder ½·g·t<sub>1</sub>².") }],
        solution: T(
          "Balkondan yükselme: ½·g·t<sub>1</sub>² = 5 · {t1}² = {=5*t1*t1} m → h<sub>maks</sub> = {h0} + {=5*t1*t1} = {hm} m. (Sağlama: tepeden yere {=tf-t1} s'de serbest düşer: 5 · {=tf-t1}² = {hm} m.)",
          "Rise above the balcony: ½·g·t<sub>1</sub>² = 5 · {t1}² = {=5*t1*t1} m → h<sub>max</sub> = {h0} + {=5*t1*t1} = {hm} m. (Check: from the top it falls freely for {=tf-t1} s: 5 · {=tf-t1}² = {hm} m.)",
          "Anstieg über dem Balkon: ½·g·t<sub>1</sub>² = 5 · {t1}² = {=5*t1*t1} m → h<sub>max</sub> = {h0} + {=5*t1*t1} = {hm} m. (Probe: Vom höchsten Punkt fällt er {=tf-t1} s frei: 5 · {=tf-t1}² = {hm} m.)",
        ),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "vq",
        text: T("t = {tq} s anında topun sürati kaç m/s'dir?", "What is the speed of the ball at t = {tq} s, in m/s?", "Wie groß ist die Geschwindigkeit des Balls bei t = {tq} s in m/s?"),
        solution: T(
          "v = v<sub>0</sub> − g·t = {v0} − 10 · {tq} = {=v0-10*tq} m/s → sürat {vq} m/s",
          "v = v<sub>0</sub> − g·t = {v0} − 10 · {tq} = {=v0-10*tq} m/s → speed {vq} m/s",
          "v = v<sub>0</sub> − g·t = {v0} − 10 · {tq} = {=v0-10*tq} m/s → Betrag {vq} m/s",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("t = {tq} s anında topun hareket yönü nedir?", "In which direction is the ball moving at t = {tq} s?", "In welche Richtung bewegt sich der Ball bei t = {tq} s?"),
        options: [T("Yukarı", "Upwards", "Nach oben"), T("Aşağı", "Downwards", "Nach unten")],
        answer: "if(tq < t1, 1, 2)",
        solution: T(
          "{tq} s {if:tq < t1|tepe anından ({t1} s) öncedir; grafik yükselmektedir (eğim pozitif): yukarı.|tepe anından ({t1} s) sonradır; grafik alçalmaktadır (eğim negatif): aşağı.}",
          "{tq} s is {if:tq < t1|before the top ({t1} s); the graph is rising (positive slope): upwards.|after the top ({t1} s); the graph is falling (negative slope): downwards.}",
          "{tq} s liegt {if:tq < t1|vor dem Hochpunkt ({t1} s); der Graph steigt (positive Steigung): nach oben.|nach dem Hochpunkt ({t1} s); der Graph fällt (negative Steigung): nach unten.}",
        ),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "vy",
        text: T("Top yere kaç m/s süratle çarpar?", "At what speed, in m/s, does the ball hit the ground?", "Mit welcher Geschwindigkeit in m/s trifft der Ball auf den Boden?"),
        partial: [{ points: 1, text: T("Tepeden yere düşme süresini t<sub>f</sub> − t<sub>1</sub> olarak grafikten okur.", "Reads the fall time from the top to the ground, t<sub>f</sub> − t<sub>1</sub>, from the graph.", "Liest die Fallzeit vom Hochpunkt bis zum Boden, t<sub>f</sub> − t<sub>1</sub>, aus dem Diagramm ab.") }],
        solution: T(
          "Tepeden yere serbest düşme süresi {tf} − {t1} = {=tf-t1} s → v = g·t = 10 · {=tf-t1} = {vy} m/s (ya da v = √(2·g·h<sub>maks</sub>) = √(20 · {hm}) = {vy} m/s)",
          "Free fall from the top to the ground lasts {tf} − {t1} = {=tf-t1} s → v = g·t = 10 · {=tf-t1} = {vy} m/s (or v = √(2·g·h<sub>max</sub>) = √(20 · {hm}) = {vy} m/s)",
          "Der freie Fall vom Hochpunkt zum Boden dauert {tf} − {t1} = {=tf-t1} s → v = g·t = 10 · {=tf-t1} = {vy} m/s (oder v = √(2·g·h<sub>max</sub>) = √(20 · {hm}) = {vy} m/s)",
        ),
      },
      {
        kind: "text",
        text: T("Grafiğin tepe noktasındaki eğiminin fiziksel anlamını açıklayınız. Bir arkadaşınız “tepe noktasında hız sıfır olduğuna göre ivme de sıfırdır” diyor. Bu görüşe katılıp katılmadığınızı gerekçesiyle yazınız.", "Explain the physical meaning of the slope of the graph at its highest point. A classmate says: “Since the velocity is zero at the top, the acceleration is zero there too.” Say whether you agree, with a reason.", "Erkläre die physikalische Bedeutung der Steigung des Graphen im Hochpunkt. Eine Mitschülerin sagt: „Weil die Geschwindigkeit oben null ist, ist dort auch die Beschleunigung null.“ Begründe, ob du zustimmst."),
        model: T(
          "Konum–zaman grafiğinin eğimi hızı verir. Tepe noktasında ({t1} s) teğet yataydır, eğim sıfırdır: top o an durur. Bu görüşe katılmam: topa yalnızca ağırlık etki eder, bu yüzden ivme her an (tepede de) g = 10 m/s², düşey aşağıdır. Hız sıfır olsa da değişmeye devam eder: hemen önce yukarı, hemen sonra aşağıdır. İvme sıfır olsaydı top tepede asılı kalırdı. Grafiğin parabol olması da ivmenin sabit olduğunu gösterir.",
          "The slope of a position–time graph gives the velocity. At the highest point ({t1} s) the tangent is horizontal, the slope is zero: the ball is momentarily at rest. I disagree with the classmate: only the weight acts on the ball, so the acceleration is always (also at the top) g = 10 m/s², vertically down. The velocity is zero but keeps changing: just before it points up, just after it points down. If the acceleration were zero the ball would stay at the top. The parabolic shape of the graph also shows constant acceleration.",
          "Die Steigung eines Ort-Zeit-Diagramms ist die Geschwindigkeit. Im Hochpunkt ({t1} s) ist die Tangente waagerecht, die Steigung null: Der Ball ruht kurz. Ich stimme nicht zu: Auf den Ball wirkt nur die Gewichtskraft, daher ist die Beschleunigung immer (auch oben) g = 10 m/s² senkrecht nach unten. Die Geschwindigkeit ist null, ändert sich aber weiter: kurz davor zeigt sie nach oben, kurz danach nach unten. Wäre die Beschleunigung null, bliebe der Ball oben stehen. Auch die Parabelform des Graphen zeigt eine konstante Beschleunigung.",
        ),
        rubric: [
          { points: 1, text: T("Eğimin hız olduğunu ve tepede sıfır olduğunu belirtir.", "States that the slope is the velocity and that it is zero at the top.", "Gibt an, dass die Steigung die Geschwindigkeit ist und oben null ist.") },
          { points: 2, text: T("İvmenin tepede de g = 10 m/s² (aşağı) olduğunu, görüşe katılmadığını gerekçesiyle yazar.", "States, with a reason, that the acceleration at the top is still g = 10 m/s² (down) and disagrees.", "Begründet, dass die Beschleunigung oben weiterhin g = 10 m/s² (nach unten) ist, und widerspricht.") },
          { points: 1, text: T("Hızın tepede yön değiştirdiğini ya da parabolün sabit ivmeyi gösterdiğini açıklar.", "Explains that the velocity changes direction at the top or that the parabola shows constant acceleration.", "Erklärt, dass die Geschwindigkeit oben die Richtung wechselt oder die Parabel konstante Beschleunigung zeigt.") },
        ],
      },
    ],
  });

  QB.solve({
    "fiz11-atis-merdiven-basamak": {
      tr: [
        "Basamakların köşeleri, sahanlık kenarından başlayan ve eğimi tanα = h / w = {h} / {w} olan bir doğru üzerindedir. Bilye bu doğrunun altına geçtiği yerden sonraki ilk basamağa düşer.",
        "Bilye t anında yatayda x = v<sub>0</sub>·t, düşeyde y = ½·g·t² yol alır. Köşeler doğrusunu kestiği an: y / x = h / w → ½·g·t² = v<sub>0</sub>·t·h / w → t = 2·v<sub>0</sub>·h / (g·w) = 2 · {v0} · {=h/100} / (10 · {=w/100}) = {=2*v0*h/(10*w):3} s.",
        "Bu ana kadar alınan yatay yol x = v<sub>0</sub>·t = {=2*v0*v0*h/(10*w):3} m. Basamak genişliği cinsinden: x / w = 2·v<sub>0</sub>²·h / (g·w²) = {r:2}.",
        "{r:2} tam sayı olmadığından bilye {=n-1}. basamağın köşesini aşar ve {n}. basamağın üzerine düşer. (Sık hatalar: 2 çarpanını unutmak; {r:2} değerini aşağı yuvarlamak; ilk basamaktaki düşme süresiyle doğrusal oran kurmak; tanα'yı w / h almak.)",
      ],
      en: [
        "The corners of the steps lie on a line starting at the edge of the landing with slope tanα = h / w = {h} / {w}. The marble lands on the first step after the point where it passes below this line.",
        "At time t the marble has moved x = v<sub>0</sub>·t horizontally and y = ½·g·t² vertically. It crosses the corner line when y / x = h / w → ½·g·t² = v<sub>0</sub>·t·h / w → t = 2·v<sub>0</sub>·h / (g·w) = 2 · {v0} · {=h/100} / (10 · {=w/100}) = {=2*v0*h/(10*w):3} s.",
        "Horizontal distance up to then: x = v<sub>0</sub>·t = {=2*v0*v0*h/(10*w):3} m. In step depths: x / w = 2·v<sub>0</sub>²·h / (g·w²) = {r:2}.",
        "{r:2} is not a whole number, so the marble clears the corner of step {=n-1} and lands on step {n}. (Common mistakes: dropping the factor 2; rounding {r:2} down; scaling linearly from the fall time over the first step; taking tanα = w / h.)",
      ],
      de: [
        "Die Stufenkanten liegen auf einer Geraden, die an der Kante des Absatzes beginnt und die Steigung tanα = h / w = {h} / {w} hat. Die Murmel landet auf der ersten Stufe nach der Stelle, an der sie unter diese Gerade gelangt.",
        "Zur Zeit t hat die Murmel waagerecht x = v<sub>0</sub>·t und senkrecht y = ½·g·t² zurückgelegt. Sie schneidet die Kantengerade bei y / x = h / w → ½·g·t² = v<sub>0</sub>·t·h / w → t = 2·v<sub>0</sub>·h / (g·w) = 2 · {v0} · {=h/100} / (10 · {=w/100}) = {=2*v0*h/(10*w):3} s.",
        "Waagerechter Weg bis dahin: x = v<sub>0</sub>·t = {=2*v0*v0*h/(10*w):3} m. In Stufentiefen: x / w = 2·v<sub>0</sub>²·h / (g·w²) = {r:2}.",
        "{r:2} ist keine ganze Zahl, also fliegt die Murmel über die Kante von Stufe {=n-1} und landet auf Stufe {n}. (Häufige Fehler: den Faktor 2 vergessen; {r:2} abrunden; linear von der Fallzeit über der ersten Stufe hochrechnen; tanα = w / h nehmen.)",
      ],
    },
    "fiz11-atis-havada-carpisma": {
      tr: [
        "İki top da aynı anda atılır ve havadayken ikisinin de ivmesi g = 10 m/s², aşağı yöndedir; düşeyde ikisi de aynı ½·g·t² kadar “geri kalır”.",
        "Yatayda yalnız K hareket eder: v<sub>K</sub>·t = d → t = {d} / {vK} = {t} s. Çarpışma bu anda olur.",
        "{if:q|L için: h = v<sub>L</sub>·t − ½·g·t² = {vL} · {t} − 5 · {t}² = {=vL*t} − {=5*t*t} = {h} m. (Kulenin yüksekliği de bulunabilir: H = v<sub>L</sub>·t = {H} m.)|K için: h = H − ½·g·t² = {H} − 5 · {t}² = {H} − {=5*t*t} = {h} m. (L'nin sürati de bulunabilir: v<sub>L</sub> = H / t = {vL} m/s.)}",
        "Cevap {h} m. (Sık hatalar: {if:q|L'nin ivmesini unutmak ({=vL*t} m); çarpışmanın L'nin tepe noktasında olduğunu sanmak ({=vL*vL/20} m)|½ çarpanını unutmak; topların yolun ortasında buluştuğunu sanmak; düşülen yolu ({=5*t*t} m) yükseklik sanmak}.)",
      ],
      en: [
        "Both balls are thrown at the same moment and, while in the air, both accelerate at g = 10 m/s² downwards; vertically both “lose” the same ½·g·t².",
        "Only K moves horizontally: v<sub>K</sub>·t = d → t = {d} / {vK} = {t} s. The collision happens at this moment.",
        "{if:q|For L: h = v<sub>L</sub>·t − ½·g·t² = {vL} · {t} − 5 · {t}² = {=vL*t} − {=5*t*t} = {h} m. (The tower height follows too: H = v<sub>L</sub>·t = {H} m.)|For K: h = H − ½·g·t² = {H} − 5 · {t}² = {H} − {=5*t*t} = {h} m. (The speed of L follows too: v<sub>L</sub> = H / t = {vL} m/s.)}",
        "Answer {h} m. (Common mistakes: {if:q|forgetting the acceleration of L ({=vL*t} m); thinking they collide at L's highest point ({=vL*vL/20} m)|dropping the factor ½; thinking the balls meet half-way; taking the fall distance ({=5*t*t} m) as the height}.)",
      ],
      de: [
        "Beide Kugeln werden gleichzeitig geworfen und haben in der Luft beide die Beschleunigung g = 10 m/s² nach unten; senkrecht „verlieren“ beide dieselben ½·g·t².",
        "Waagerecht bewegt sich nur K: v<sub>K</sub>·t = d → t = {d} / {vK} = {t} s. In diesem Augenblick stoßen sie zusammen.",
        "{if:q|Für L: h = v<sub>L</sub>·t − ½·g·t² = {vL} · {t} − 5 · {t}² = {=vL*t} − {=5*t*t} = {h} m. (Auch die Turmhöhe folgt: H = v<sub>L</sub>·t = {H} m.)|Für K: h = H − ½·g·t² = {H} − 5 · {t}² = {H} − {=5*t*t} = {h} m. (Auch die Geschwindigkeit von L folgt: v<sub>L</sub> = H / t = {vL} m/s.)}",
        "Antwort {h} m. (Häufige Fehler: {if:q|die Beschleunigung von L vergessen ({=vL*t} m); annehmen, dass sie sich im höchsten Punkt von L treffen ({=vL*vL/20} m)|den Faktor ½ vergessen; annehmen, dass sie sich auf halber Höhe treffen; den Fallweg ({=5*t*t} m) für die Höhe halten}.)",
      ],
    },
    "fiz11-atis-kamyonet-bagil-yargi": {
      tr: [
        "Top atıldığı anda kamyonetin yatay hızını da taşır. Yere göre ilk hızın bileşenleri: yatay {V} m/s, düşey {u} m/s. Top havadayken yatayda ivme yoktur (yalnız ağırlık etki eder), yatay hız hep {V} m/s kalır.",
        "I. Tepe noktasında düşey hız sıfırdır ama yatay hız {V} m/s'dir; yere göre sürat {V} m/s'dir. → I {if:s1|doğru|yanlış} (tepede süratin 0 olduğunu sanmak sık bir yanılgıdır).",
        "II. Top havada T = 2·u / g = {Tu} s kalır ve yatayda {V} · {Tu} = {=V*Tu} m gider. {if:q == 0|Kamyonet de aynı sürede {=V*Tu} m gider; top öğrencinin eline düşer.|Kamyonet bu sürede {=V*Tu} {if:q == 1|+|−} ½ · {a} · {Tu}² = {=if(q==1, V*Tu + a*Tu*Tu/2, V*Tu - a*Tu*Tu/2):2} m gider; top öğrencinin {if:q == 1|{=a*Tu*Tu/2:2} m gerisine|{=a*Tu*Tu/2:2} m önüne} düşer.} → II {if:q == 0|doğru|yanlış}.",
        "III. Yere göre ilk sürat, iki dik bileşenin bileşkesidir: √({V}² + {u}²) = {vg} m/s. → III {if:s3|doğru|yanlış} (kamyonete göre sürat {u} m/s ile karıştırılmamalı).",
      ],
      en: [
        "When thrown, the ball also carries the truck's horizontal velocity. Its initial velocity relative to the ground has components {V} m/s horizontally and {u} m/s vertically. In the air there is no horizontal acceleration (only the weight acts), so the horizontal velocity stays {V} m/s.",
        "I. At the highest point the vertical velocity is zero but the horizontal velocity is {V} m/s; the speed relative to the ground is {V} m/s. → I is {if:s1|true|false} (thinking the speed is 0 at the top is a common misconception).",
        "II. The ball stays in the air for T = 2·u / g = {Tu} s and travels {V} · {Tu} = {=V*Tu} m horizontally. {if:q == 0|The truck also travels {=V*Tu} m in this time, so the ball falls back into the student's hand.|In this time the truck travels {=V*Tu} {if:q == 1|+|−} ½ · {a} · {Tu}² = {=if(q==1, V*Tu + a*Tu*Tu/2, V*Tu - a*Tu*Tu/2):2} m, so the ball lands {if:q == 1|{=a*Tu*Tu/2:2} m behind|{=a*Tu*Tu/2:2} m in front of} the student.} → II is {if:q == 0|true|false}.",
        "III. The initial speed relative to the ground is the resultant of two perpendicular components: √({V}² + {u}²) = {vg} m/s. → III is {if:s3|true|false} (not to be confused with the speed {u} m/s relative to the truck).",
      ],
      de: [
        "Beim Abwurf übernimmt der Ball auch die waagerechte Geschwindigkeit des Pick-ups. Seine Anfangsgeschwindigkeit relativ zum Boden hat die Komponenten {V} m/s waagerecht und {u} m/s senkrecht. In der Luft gibt es keine waagerechte Beschleunigung (nur die Gewichtskraft wirkt); die waagerechte Geschwindigkeit bleibt {V} m/s.",
        "I. Im höchsten Punkt ist die senkrechte Geschwindigkeit null, die waagerechte aber {V} m/s; relativ zum Boden beträgt die Geschwindigkeit {V} m/s. → I ist {if:s1|richtig|falsch} (zu glauben, sie sei oben 0, ist ein häufiger Irrtum).",
        "II. Der Ball ist T = 2·u / g = {Tu} s in der Luft und legt waagerecht {V} · {Tu} = {=V*Tu} m zurück. {if:q == 0|Der Pick-up fährt in dieser Zeit ebenfalls {=V*Tu} m; der Ball fällt in die Hand des Schülers.|Der Pick-up fährt in dieser Zeit {=V*Tu} {if:q == 1|+|−} ½ · {a} · {Tu}² = {=if(q==1, V*Tu + a*Tu*Tu/2, V*Tu - a*Tu*Tu/2):2} m; der Ball landet {if:q == 1|{=a*Tu*Tu/2:2} m hinter|{=a*Tu*Tu/2:2} m vor} dem Schüler.} → II ist {if:q == 0|richtig|falsch}.",
        "III. Die Anfangsgeschwindigkeit relativ zum Boden ist die Resultierende zweier senkrechter Komponenten: √({V}² + {u}²) = {vg} m/s. → III ist {if:s3|richtig|falsch} (nicht mit der Geschwindigkeit {u} m/s relativ zum Pick-up verwechseln).",
      ],
    },
    "fiz11-atis-fiskiye-menzil-siralama": {
      tr: [
        "Aynı yükseklikten atılan ve aynı yüksekliğe düşen suyun yatay menzili X = v²·sin2θ / g'dir (sin2θ = 2·sinθ·cosθ). 30° ve 60° için sin2θ = √3/2 ≈ 0,87; 37° ve 53° için 2 · 0,6 · 0,8 = 0,96; 45° için 1'dir. Tamamlayıcı açılar (toplamı 90°) aynı süratle aynı menzili verir.",
        "X<sub>K</sub> = {vK}² · {=if(aK==45,1,if(aK==37 or aK==53,0.96,sqrt(3)/2)):3} / 10 = {RK:2} m, X<sub>L</sub> = {vL}² · {=if(aL==45,1,if(aL==37 or aL==53,0.96,sqrt(3)/2)):3} / 10 = {RL:2} m, X<sub>M</sub> = {vM}² · {=if(aM==45,1,if(aM==37 or aM==53,0.96,sqrt(3)/2)):3} / 10 = {RM:2} m.",
        "Menzil hem sürate (karesiyle) hem açıya bağlıdır: açı büyüdükçe menzil büyümez (45°'ten sonra küçülür) ve yalnız sürate bakmak da yetmez. (Sık yanılgılar: “açısı büyük olan daha uzağa düşer”; “sürati büyük olan her zaman daha uzağa düşer”.)",
      ],
      en: [
        "For water launched from and landing at the same height the horizontal range is X = v²·sin2θ / g (sin2θ = 2·sinθ·cosθ). For 30° and 60°, sin2θ = √3/2 ≈ 0.87; for 37° and 53°, 2 · 0.6 · 0.8 = 0.96; for 45° it is 1. Complementary angles (adding up to 90°) give the same range at the same speed.",
        "X<sub>K</sub> = {vK}² · {=if(aK==45,1,if(aK==37 or aK==53,0.96,sqrt(3)/2)):3} / 10 = {RK:2} m, X<sub>L</sub> = {vL}² · {=if(aL==45,1,if(aL==37 or aL==53,0.96,sqrt(3)/2)):3} / 10 = {RL:2} m, X<sub>M</sub> = {vM}² · {=if(aM==45,1,if(aM==37 or aM==53,0.96,sqrt(3)/2)):3} / 10 = {RM:2} m.",
        "The range depends on both the speed (squared) and the angle: a larger angle does not mean a longer range (it gets shorter above 45°), and looking only at the speed is not enough either. (Common misconceptions: “the steeper jet lands farther”; “the faster jet always lands farther”.)",
      ],
      de: [
        "Für Wasser, das auf gleicher Höhe abgeworfen wird und landet, ist die Wurfweite X = v²·sin2θ / g (sin2θ = 2·sinθ·cosθ). Für 30° und 60° ist sin2θ = √3/2 ≈ 0,87; für 37° und 53° 2 · 0,6 · 0,8 = 0,96; für 45° 1. Komplementäre Winkel (Summe 90°) ergeben bei gleicher Geschwindigkeit dieselbe Weite.",
        "X<sub>K</sub> = {vK}² · {=if(aK==45,1,if(aK==37 or aK==53,0.96,sqrt(3)/2)):3} / 10 = {RK:2} m, X<sub>L</sub> = {vL}² · {=if(aL==45,1,if(aL==37 or aL==53,0.96,sqrt(3)/2)):3} / 10 = {RL:2} m, X<sub>M</sub> = {vM}² · {=if(aM==45,1,if(aM==37 or aM==53,0.96,sqrt(3)/2)):3} / 10 = {RM:2} m.",
        "Die Weite hängt von der Geschwindigkeit (quadratisch) und vom Winkel ab: Ein größerer Winkel bedeutet keine größere Weite (über 45° wird sie kleiner), und nur auf die Geschwindigkeit zu schauen reicht auch nicht. (Häufige Irrtümer: „Der steilere Strahl landet weiter“; „Der schnellere Strahl landet immer weiter“.)",
      ],
    },
  });
})();
