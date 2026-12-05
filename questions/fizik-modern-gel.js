// FİZİK · Modern fizik (fotoelektrik olay) — çeşitlendirme şablonları
// Maarif 2026, 12. sınıf Madde ve Doğası: FİZ.12.4.2 fotoelektrik etki ve foton, FİZ.12.4.3 uygulamaları.
//   dalga boyu değişince durdurma gerilimi (çok adımlı, zor; "gerilim de aynı oranda artar" tuzağı),
//   fotosel akım–gerilim grafiğinden ikinci ışığın dalga boyu (şekilli, zor), şiddet–enerji–eşik yargıları
//   (yanılgılı), üç deneyde durdurma gerilimi sıralaması (yanılgılı), fotoselli kapı (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.  h·c = 1240 eV·nm.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "modern", grade: 12, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  const LAMS = "200, 248, 310, 400, 496, 620";   // 1240/λ = 6,2; 5; 4; 3,1; 2,5; 2 eV

  // ---------- 1) Dalga boyu değişince durdurma gerilimi (çok adımlı, zor) ----------
  // E1 = 1240/λ1 ; W = E1 − e·V1 ; E2 = 1240/λ2 = c·E1 ; V2 = E2 − W.
  add({
    id: "fiz12-modern-dalgaboyu-durdurma-gerilimi", level: 3,
    vars: {
      lam1: { values: [200, 248, 310, 400, 496, 620] },
      E1: "1240 / lam1",
      W: { min: 1.8, max: 4.6, step: 0.1 },
      V1: "E1 - W",
      c: { values: [1.25, 1.5, 2, 2.5, 4] },
      lam2: "lam1 / c", E2: "c * E1",
      V2: "E2 - W",
      d1: "c * V1",          // durdurma geriliminin de aynı oranda arttığını sanmak
      d2: "V1",              // yalnız şiddetin önemli olduğunu sanmak
      d3: "E2",              // bağlanma enerjisini çıkarmamak
      d4: "V1 / c",          // dalga boyuyla doğru orantı kurmak
      d5: "E2 - E1",
    },
    where: ["V1 >= 0.3", "lam2 >= 120", exact("lam2", 0), exact("V2", 2), ...distinct(["V2", "d1", "d2", "d3", "d4"], 2)],
    answer: "V2", decimals: 2, unit: "V",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Bir metal yüzeye dalga boyu {lam1} nm olan ışık düşürüldüğünde sökülen elektronların durdurma (kesme) gerilimi {V1:1} V olarak ölçülüyor. Aynı metal yüzeye dalga boyu {lam2} nm olan ışık düşürülürse durdurma gerilimi kaç volt olur? (h·c = 1240 eV·nm)",
      "When light of wavelength {lam1} nm falls on a metal surface, the stopping voltage of the ejected electrons is measured as {V1:1} V. What will the stopping voltage be, in volts, if light of wavelength {lam2} nm falls on the same surface? (h·c = 1240 eV·nm)",
      "Fällt Licht der Wellenlänge {lam1} nm auf eine Metalloberfläche, beträgt die Gegenspannung (Bremsspannung) der herausgelösten Elektronen {V1:1} V. Wie groß ist die Gegenspannung in Volt, wenn Licht der Wellenlänge {lam2} nm auf dieselbe Oberfläche fällt? (h·c = 1240 eV·nm)",
    ),
  });

  // ---------- 2) Fotosel akım–gerilim grafiği: ikinci ışığın dalga boyu (şekilli, zor) ----------
  // Aynı katot: W = E_K − e·V_K ; E_L = W + e·V_L ; λ_L = 1240 / E_L. Doyma akımları (çizimde farklı yükseklik) yalnız ışık şiddetini gösterir.
  add({
    id: "fiz12-modern-fotosel-iv-grafik-dalgaboyu", level: 3,
    vars: {
      lK: { values: [200, 248, 250, 310, 400, 496, 500, 620] },
      lL: { values: [200, 248, 250, 310, 400, 496, 500, 620] },
      EK: "1240 / lK", EL: "1240 / lL",
      W: { min: 1.8, max: 3.2, step: 0.1 },
      VK: "EK - W", VL: "EL - W",
      IK: { values: [2, 3, 4, 5, 6] }, IL: { values: [2, 3, 4, 5, 6] },
      d1: "lK * VK / VL",               // dalga boyunu durdurma gerilimiyle orantılı sanmak
      d2: "1240 / VL",                  // bağlanma enerjisini unutmak
      d3: "1240 / W",                   // eşik dalga boyu
      d4: "1240 / (EK + VL)",           // W yerine K fotonunun enerjisini eklemek
    },
    where: ["lK != lL", "VK >= 0.3", "VL >= 0.3", "abs(VK - VL) >= 0.3", "IK != IL", ...distinct(["lL", "d1", "d2", "d3", "d4"], 0)],
    answer: "lL", decimals: 0, unit: "nm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Aynı fotoselin katoduna önce K, sonra L ışığı düşürülüyor ve her biri için fotoelektrik akımın anot–katot gerilimine göre grafiği çiziliyor (şekil). K ışığının dalga boyu {lK} nm'dir. Grafiğe göre L ışığının dalga boyu kaç nm'dir? (h·c = 1240 eV·nm)",
      "Light K and then light L fall on the cathode of the same photocell, and for each the photoelectric current is plotted against the anode–cathode voltage (figure). The wavelength of light K is {lK} nm. According to the graph, what is the wavelength of light L, in nm? (h·c = 1240 eV·nm)",
      "Auf die Kathode derselben Fotozelle fällt erst Licht K, dann Licht L; für beide wird der Fotostrom in Abhängigkeit von der Spannung zwischen Anode und Kathode aufgetragen (Abbildung). Licht K hat die Wellenlänge {lK} nm. Welche Wellenlänge in nm hat Licht L laut Diagramm? (h·c = 1240 eV·nm)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 200);
      const ox = 190, oy = 160, sx = 140 / Math.max(v.VK, v.VL) / 1.1, sy = 110 / 6.5;
      const curve = (V0, I0) => {
        const p = [];
        for (let i = 0; i <= 40; i++) {
          const V = -V0 + ((V0 + 3) * i) / 40;
          const I = I0 * Math.min(1, Math.pow((V + V0) / (V0 + 1), 0.7));
          p.push([ox + (V < 0 ? V * sx : V * 40), oy - I * sy]);   // pozitif gerilim tarafı ayrı ölçekte
        }
        return p;
      };
      s.add(
        f.arrow(20, oy, 330, oy), f.arrow(ox, oy + 6, ox, 20),
        f.text(326, oy + 14, "V", { a: "end" }), f.text(ox + 6, 22, "I", { a: "start" }),
        f.polyline(curve(v.VK, v.IK), "plot"), f.polyline(curve(v.VL, v.IL), "track"),
        f.text(ox - v.VK * sx, oy + 14, "−" + f.n(v.VK, 1), { cls: "mut" }),
        f.text(ox - v.VL * sx, oy + 28, "−" + f.n(v.VL, 1), { cls: "mut" }),
        f.dashed(ox - v.VL * sx, oy, ox - v.VL * sx, oy + 20),
        f.text(326, oy - v.IK * sy - 10, "K", { cls: "acc b", a: "end" }),
        f.text(326, oy - v.IL * sy - 10, "L", { cls: "b", a: "end" }),
      );
      return s;
    },
  });

  // ---------- 3) Şiddet, enerji ve eşik yargıları (yanılgılı) ----------
  add({
    id: "fiz12-modern-fotoelektrik-siddet-esik-yargi", level: 2,
    vars: {
      lam: { values: [310, 400, 496] },
      E: "1240 / lam",
      W: { min: 1.8, max: 4.6, step: 0.1 },
      K: "E - W",
      k: { values: [2, 3, 4] },
      lam2: { values: [200, 248, 310, 400, 620, 775, 1000] },
      E2: "1240 / lam2",
      s1: { values: [0, 1] }, s2: { values: [0, 1] },
    },
    where: ["K >= 0.3", "lam2 != lam", "abs(E2 - W) >= 0.2"],
    statements: [
      { text: T("Sökülen elektronların kinetik enerjisi en fazla {if:s1|{K:1}|{E:1}} eV'tur.", "The maximum kinetic energy of the ejected electrons is {if:s1|{K:1}|{E:1}} eV.", "Die maximale kinetische Energie der herausgelösten Elektronen beträgt {if:s1|{K:1}|{E:1}} eV."),
        truth: "s1" },
      { text: T("Işığın şiddeti {k} katına çıkarılırsa sökülen elektronların en büyük kinetik enerjisi {if:s2|değişmez|{k} katına çıkar}.", "If the intensity of the light is increased {k}-fold, the maximum kinetic energy of the ejected electrons {if:s2|does not change|becomes {k} times as large}.", "Wird die Lichtintensität ver-{k}-facht, {if:s2|ändert sich die maximale kinetische Energie der Elektronen nicht|wird die maximale kinetische Energie der Elektronen {k}-mal so groß}."),
        truth: "s2" },
      { text: T("Aynı metale dalga boyu {lam2} nm olan ışık düşürülürse de elektron sökülür.", "Electrons are also ejected if light of wavelength {lam2} nm falls on the same metal.", "Auch mit Licht der Wellenlänge {lam2} nm werden aus demselben Metall Elektronen herausgelöst."),
        truth: "E2 > W" },
    ],
    // L1: ışığın enerjisini doğrudan elektrona veren ve şiddeti enerjiyle karıştıran öğrenci
    // L2: dalga boyu büyük olan ışığı daha enerjik sanan öğrenci
    lures: [["if(s1 == 1 and s2 == 1 and not (E2 > W), 1, 1 - s1)", "1 - s2", "E2 > W"], ["if(s1 == 0 and s2 == 0 and E2 > W, 1, s1)", "s2", "lam2 > lam"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - s1", "1 - s2", "E2 > W"], ["s1", "s2", "lam2 > lam"]],
    },
    text: T(
      "Bağlanma enerjisi (eşik enerjisi) {W} eV olan bir metal yüzeye dalga boyu {lam} nm olan ışık düşürülüyor ve yüzeyden elektron sökülüyor. Buna göre (h·c = 1240 eV·nm),",
      "Light of wavelength {lam} nm falls on a metal surface with a work function of {W} eV, and electrons are ejected. Therefore (h·c = 1240 eV·nm),",
      "Licht der Wellenlänge {lam} nm fällt auf eine Metalloberfläche mit der Austrittsarbeit {W} eV, und es werden Elektronen herausgelöst. Damit gilt (h·c = 1240 eV·nm):",
    ),
  });

  // ---------- 4) Üç deneyde durdurma gerilimi sıralaması (yanılgılı) ----------
  add({
    id: "fiz12-modern-durdurma-gerilimi-siralama", level: 2,
    vars: {
      lK: { values: [200, 248, 310, 400, 496, 620] }, lL: { values: [200, 248, 310, 400, 496, 620] }, lM: { values: [200, 248, 310, 400, 496, 620] },
      WK: { min: 1.8, max: 4.6, step: 0.1 }, WL: { min: 1.8, max: 4.6, step: 0.1 }, WM: { min: 1.8, max: 4.6, step: 0.1 },
      PK: { values: [1, 2, 3, 5, 10] }, PL: { values: [1, 2, 3, 5, 10] }, PM: { values: [1, 2, 3, 5, 10] },
      VK: "1240 / lK - WK", VL: "1240 / lL - WL", VM: "1240 / lM - WM",
    },
    where: ["VK >= 0.2 and VL >= 0.2 and VM >= 0.2", "PK != PL and PK != PM and PL != PM"],
    items: { K: "VK", L: "VL", M: "VM" },
    // yanılgılar: yalnız ışığın enerjisine bakmak; ışığın gücüne (şiddetine) bakmak
    lures: [{ K: "1 / lK", L: "1 / lL", M: "1 / lM" }, { K: "PK", L: "PL", M: "PM" }],
    symbol: "V",
    text: T(
      "Üç fotoelektrik deneyinde şu düzenekler kullanılıyor:<br>K: bağlanma enerjisi {WK} eV olan metale, gücü {PK} mW ve dalga boyu {lK} nm olan ışık;<br>L: bağlanma enerjisi {WL} eV olan metale, gücü {PL} mW ve dalga boyu {lL} nm olan ışık;<br>M: bağlanma enerjisi {WM} eV olan metale, gücü {PM} mW ve dalga boyu {lM} nm olan ışık düşürülüyor.<br>Sökülen elektronların durdurma gerilimleri V<sub>K</sub>, V<sub>L</sub> ve V<sub>M</sub> arasındaki ilişki nedir? (h·c = 1240 eV·nm)",
      "Three photoelectric experiments use the following set-ups:<br>K: light of power {PK} mW and wavelength {lK} nm on a metal with a work function of {WK} eV;<br>L: light of power {PL} mW and wavelength {lL} nm on a metal with a work function of {WL} eV;<br>M: light of power {PM} mW and wavelength {lM} nm on a metal with a work function of {WM} eV.<br>How are the stopping voltages V<sub>K</sub>, V<sub>L</sub> and V<sub>M</sub> of the ejected electrons related? (h·c = 1240 eV·nm)",
      "In drei Versuchen zum Photoeffekt fällt Licht auf Metalle:<br>K: Licht mit {PK} mW Leistung und {lK} nm Wellenlänge auf ein Metall mit {WK} eV Austrittsarbeit;<br>L: Licht mit {PL} mW Leistung und {lL} nm Wellenlänge auf ein Metall mit {WL} eV Austrittsarbeit;<br>M: Licht mit {PM} mW Leistung und {lM} nm Wellenlänge auf ein Metall mit {WM} eV Austrittsarbeit.<br>Wie verhalten sich die Gegenspannungen V<sub>K</sub>, V<sub>L</sub> und V<sub>M</sub> zueinander? (h·c = 1240 eV·nm)",
    ),
  });

  // ---------- 5) Yazılı: fotoselli kapı (MEB yazılı biçimi) ----------
  QB.add({
    id: "yazili-modern-fotoselli-kapi",
    subject: "fizik", topic: "modern", grade: 12, level: 2,
    outcome: "FİZ.12.4.3",
    vars: {
      lam: { values: [248, 310, 400] },
      E: "1240 / lam",
      W: { min: 2.1, max: 2.9, step: 0.1 },
      K: "E - W",
      P: { values: [1, 2, 4, 5, 8] },
      N: "P * 10 / (E * 1.6)",            // ×10¹⁵ foton/s
      lam2: { values: [413, 496, 620, 700] },
      E2: "1240 / lam2",
      cik: "if(E2 > W, 1, 2)",
    },
    where: ["abs(E2 - W) >= 0.15"],
    text: T(
      "Bir mağazanın otomatik kapısında, kapının bir yanındaki kaynaktan çıkan ışık karşı yandaki fotosele düşmektedir. Işık yolu kesilince fotoselden geçen akım durur ve kapı açılır. Kaynak, gücü {P} mW ve dalga boyu {lam} nm olan ışık yaymaktadır; fotoselin katodundaki metalin bağlanma enerjisi {W} eV'tur. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)",
      "In the automatic door of a shop, light from a source on one side of the door falls on a photocell on the other side. When the light path is blocked, the current through the photocell stops and the door opens. The source emits light of power {P} mW and wavelength {lam} nm; the metal of the photocell's cathode has a work function of {W} eV. (h·c = 1240 eV·nm, 1 eV = 1.6·10<sup>−19</sup> J)",
      "Bei der automatischen Tür eines Geschäfts fällt Licht aus einer Quelle auf der einen Seite auf eine Fotozelle auf der anderen Seite. Wird der Lichtweg unterbrochen, hört der Strom durch die Fotozelle auf und die Tür öffnet sich. Die Quelle sendet Licht mit {P} mW Leistung und {lam} nm Wellenlänge aus; das Kathodenmetall der Fotozelle hat die Austrittsarbeit {W} eV. (h·c = 1240 eV·nm, 1 eV = 1,6·10<sup>−19</sup> J)",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "eV", answer: "E", decimals: 1,
        text: T("Kaynağın yaydığı bir fotonun enerjisi kaç eV'tur?", "What is the energy of one photon from the source, in eV?", "Welche Energie in eV hat ein Photon der Quelle?"),
        solution: T("E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV", "E = h·c / λ = 1240 / {lam} = {E:1} eV"),
      },
      {
        kind: "number", points: 2, unit: "eV", answer: "K", decimals: 1,
        text: T("Katottan sökülen elektronların kinetik enerjisi en fazla kaç eV'tur?", "What is the maximum kinetic energy of the electrons ejected from the cathode, in eV?", "Wie groß ist die maximale kinetische Energie der aus der Kathode gelösten Elektronen in eV?"),
        partial: [{ points: 1, text: T("Einstein bağıntısını yazar: E = W + E<sub>k,maks</sub>.", "Writes Einstein's equation: E = W + E<sub>k,max</sub>.", "Schreibt die Einstein-Gleichung: E = W + E<sub>k,max</sub>.") }],
        solution: T("E<sub>k,maks</sub> = E − W = {E:1} − {W} = {K:1} eV", "E<sub>k,max</sub> = E − W = {E:1} − {W} = {K:1} eV", "E<sub>k,max</sub> = E − W = {E:1} − {W} = {K:1} eV"),
      },
      {
        kind: "number", points: 2, unit: "× 10¹⁵", answer: "N", decimals: 2,
        text: T("Kaynak bir saniyede kaç foton yayar? (Cevabı 10¹⁵ cinsinden yazınız.)", "How many photons does the source emit per second? (Give the answer in units of 10¹⁵.)", "Wie viele Photonen sendet die Quelle pro Sekunde aus? (Antwort in Einheiten von 10¹⁵.)"),
        partial: [{ points: 1, text: T("Foton enerjisini joule cinsine çevirir.", "Converts the photon energy to joules.", "Rechnet die Photonenenergie in Joule um.") }],
        solution: T(
          "Bir fotonun enerjisi {E:1} · 1,6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:2}·10<sup>15</sup> foton/s",
          "Energy of one photon: {E:1} · 1.6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:2}·10<sup>15</sup> photons/s",
          "Energie eines Photons: {E:1} · 1,6·10<sup>−19</sup> = {=E*1.6:3}·10<sup>−19</sup> J. N = P / E = {P}·10<sup>−3</sup> / ({=E*1.6:3}·10<sup>−19</sup>) ≈ {N:2}·10<sup>15</sup> Photonen/s",
        ),
      },
      {
        kind: "select", points: 2,
        text: T("Kaynak, dalga boyu {lam2} nm olan ışık yayan bir lambayla değiştirilirse fotoselde elektron sökülür mü?", "If the source is replaced by a lamp emitting light of wavelength {lam2} nm, are electrons ejected in the photocell?", "Werden in der Fotozelle Elektronen herausgelöst, wenn die Quelle durch eine Lampe mit {lam2} nm Wellenlänge ersetzt wird?"),
        options: [T("Evet, sökülür", "Yes, they are ejected", "Ja, sie werden herausgelöst"), T("Hayır, sökülmez", "No, they are not ejected", "Nein, sie werden nicht herausgelöst")],
        answer: "cik",
        solution: T(
          "E = 1240 / {lam2} ≈ {E2:2} eV; bu değer W = {W} eV'tan {if:cik == 1|büyüktür: elektron sökülür.|küçüktür: lamba ne kadar güçlü olursa olsun elektron sökülmez.}",
          "E = 1240 / {lam2} ≈ {E2:2} eV; this is {if:cik == 1|greater than W = {W} eV: electrons are ejected.|less than W = {W} eV: no electrons are ejected, however bright the lamp is.}",
          "E = 1240 / {lam2} ≈ {E2:2} eV; das ist {if:cik == 1|größer als W = {W} eV: Elektronen werden herausgelöst.|kleiner als W = {W} eV: Es werden keine Elektronen herausgelöst, egal wie hell die Lampe ist.}",
        ),
      },
      {
        kind: "text",
        text: T(
          "Bir öğrenci “Kırmızı ışık veren lambanın gücünü çok artırırsak fotosel yine çalışır.” diyor. Bu fotoselin katodu için (W = {W} eV) bu görüşü değerlendiriniz. (Kırmızı ışığın dalga boyu yaklaşık 650 nm'dir.)",
          "A student says: “If we make the red lamp much more powerful, the photocell will work anyway.” Evaluate this claim for this cathode (W = {W} eV). (Red light has a wavelength of about 650 nm.)",
          "Ein Schüler sagt: „Wenn wir die rote Lampe viel stärker machen, funktioniert die Fotozelle trotzdem.“ Beurteile diese Aussage für diese Kathode (W = {W} eV). (Rotes Licht hat eine Wellenlänge von etwa 650 nm.)",
        ),
        model: T(
          "Katılmam. Kırmızı ışığın bir fotonunun enerjisi 1240 / 650 ≈ 1,9 eV'tur; bu, bağlanma enerjisinden ({W} eV) küçüktür. Bir elektron yalnız bir fotonun enerjisini alır; fotonların enerjisi birikmez. Gücü artırmak yalnız foton sayısını artırır, her fotonun enerjisi aynı kalır; bu yüzden hiç elektron sökülmez ve fotosel çalışmaz. Elektron sökmek için frekansı daha büyük (dalga boyu daha küçük) ışık gerekir.",
          "I disagree. One photon of red light has an energy of 1240 / 650 ≈ 1.9 eV, which is less than the work function ({W} eV). An electron absorbs the energy of a single photon; photon energies do not add up. More power only means more photons, each with the same energy, so no electrons are ejected and the photocell does not work. Light of higher frequency (shorter wavelength) is needed.",
          "Ich stimme nicht zu. Ein Photon roten Lichts hat die Energie 1240 / 650 ≈ 1,9 eV, weniger als die Austrittsarbeit ({W} eV). Ein Elektron nimmt die Energie eines einzelnen Photons auf; Photonenenergien addieren sich nicht. Mehr Leistung bedeutet nur mehr Photonen mit jeweils gleicher Energie, daher werden keine Elektronen herausgelöst und die Fotozelle arbeitet nicht. Nötig ist Licht höherer Frequenz (kleinerer Wellenlänge).",
        ),
        rubric: [
          { points: 1, text: T("Kırmızı fotonun enerjisini (≈ 1,9 eV) hesaplayıp W ile karşılaştırır.", "Calculates the red photon energy (≈ 1.9 eV) and compares it with W.", "Berechnet die Energie eines roten Photons (≈ 1,9 eV) und vergleicht sie mit W.") },
          { points: 2, text: T("Gücün yalnız foton sayısını artırdığını, bir elektronun tek bir fotonun enerjisini aldığını açıklar.", "Explains that more power only increases the number of photons and that an electron absorbs the energy of a single photon.", "Erklärt, dass mehr Leistung nur die Zahl der Photonen erhöht und ein Elektron die Energie eines einzelnen Photons aufnimmt.") },
          { points: 1, text: T("Elektron sökmek için daha büyük frekanslı ışık gerektiğini belirtir.", "States that light of a higher frequency is needed.", "Gibt an, dass Licht höherer Frequenz nötig ist.") },
        ],
      },
    ],
  });

  QB.solve({
    "fiz12-modern-dalgaboyu-durdurma-gerilimi": {
      tr: [
        "İlk ışığın foton enerjisi: E<sub>1</sub> = 1240 / {lam1} = {E1:2} eV. Einstein: E<sub>1</sub> = W + e·V<sub>1</sub> → W = {E1:2} − {V1:1} = {W} eV.",
        "İkinci ışık: E<sub>2</sub> = 1240 / {lam2} = {E2:2} eV (dalga boyu {c} kat küçük → enerji {c} kat büyük).",
        "e·V<sub>2</sub> = E<sub>2</sub> − W = {E2:2} − {W} = {V2:2} eV → V<sub>2</sub> = {V2:2} V. (Sık hata: durdurma geriliminin de {c} katına çıktığını sanmak: bağlanma enerjisi değişmez, yalnız foton enerjisi artar.)",
      ],
      en: [
        "Photon energy of the first light: E<sub>1</sub> = 1240 / {lam1} = {E1:2} eV. Einstein: E<sub>1</sub> = W + e·V<sub>1</sub> → W = {E1:2} − {V1:1} = {W} eV.",
        "Second light: E<sub>2</sub> = 1240 / {lam2} = {E2:2} eV (wavelength {c} times smaller → energy {c} times larger).",
        "e·V<sub>2</sub> = E<sub>2</sub> − W = {E2:2} − {W} = {V2:2} eV → V<sub>2</sub> = {V2:2} V. (Common mistake: thinking the stopping voltage also becomes {c} times as large: the work function stays the same, only the photon energy grows.)",
      ],
      de: [
        "Photonenenergie des ersten Lichts: E<sub>1</sub> = 1240 / {lam1} = {E1:2} eV. Einstein: E<sub>1</sub> = W + e·V<sub>1</sub> → W = {E1:2} − {V1:1} = {W} eV.",
        "Zweites Licht: E<sub>2</sub> = 1240 / {lam2} = {E2:2} eV (Wellenlänge {c}-mal kleiner → Energie {c}-mal größer).",
        "e·V<sub>2</sub> = E<sub>2</sub> − W = {E2:2} − {W} = {V2:2} eV → V<sub>2</sub> = {V2:2} V. (Häufiger Fehler: annehmen, die Gegenspannung werde ebenfalls {c}-mal so groß: Die Austrittsarbeit bleibt gleich, nur die Photonenenergie wächst.)",
      ],
    },
    "fiz12-modern-fotosel-iv-grafik-dalgaboyu": {
      tr: [
        "Grafikte akımın sıfır olduğu ters gerilimler durdurma gerilimleridir: V<sub>K</sub> = {VK:1} V, V<sub>L</sub> = {VL:1} V. Doyma akımlarının farklı olması yalnız ışık şiddetlerinin farklı olduğunu gösterir; dalga boyunu belirlemez.",
        "K ışığı: E<sub>K</sub> = 1240 / {lK} = {EK:2} eV → katodun bağlanma enerjisi W = E<sub>K</sub> − e·V<sub>K</sub> = {EK:2} − {VK:1} = {W} eV.",
        "L ışığı: E<sub>L</sub> = W + e·V<sub>L</sub> = {W} + {VL:1} = {EL:2} eV → λ<sub>L</sub> = 1240 / {EL:2} = {lL} nm.",
      ],
      en: [
        "The reverse voltages at which the current drops to zero are the stopping voltages: V<sub>K</sub> = {VK:1} V, V<sub>L</sub> = {VL:1} V. The different saturation currents only show that the intensities differ; they do not determine the wavelength.",
        "Light K: E<sub>K</sub> = 1240 / {lK} = {EK:2} eV → work function of the cathode W = E<sub>K</sub> − e·V<sub>K</sub> = {EK:2} − {VK:1} = {W} eV.",
        "Light L: E<sub>L</sub> = W + e·V<sub>L</sub> = {W} + {VL:1} = {EL:2} eV → λ<sub>L</sub> = 1240 / {EL:2} = {lL} nm.",
      ],
      de: [
        "Die Gegenspannungen, bei denen der Strom null wird, sind die Bremsspannungen: V<sub>K</sub> = {VK:1} V, V<sub>L</sub> = {VL:1} V. Die unterschiedlichen Sättigungsströme zeigen nur verschiedene Intensitäten; sie bestimmen die Wellenlänge nicht.",
        "Licht K: E<sub>K</sub> = 1240 / {lK} = {EK:2} eV → Austrittsarbeit der Kathode W = E<sub>K</sub> − e·V<sub>K</sub> = {EK:2} − {VK:1} = {W} eV.",
        "Licht L: E<sub>L</sub> = W + e·V<sub>L</sub> = {W} + {VL:1} = {EL:2} eV → λ<sub>L</sub> = 1240 / {EL:2} = {lL} nm.",
      ],
    },
    "fiz12-modern-fotoelektrik-siddet-esik-yargi": {
      tr: [
        "Foton enerjisi: E = 1240 / {lam} = {E:2} eV. I. E<sub>k,maks</sub> = E − W = {E:2} − {W} = {K:1} eV → I {if:s1|doğru|yanlış} (bağlanma enerjisi çıkarılmalıdır).",
        "II. Şiddet artınca birim zamanda gelen foton sayısı artar, her fotonun enerjisi değişmez. Sökülen elektron sayısı artar, en büyük kinetik enerji değişmez → II {if:s2|doğru|yanlış}.",
        "III. 1240 / {lam2} = {E2:2} eV; bu değer W = {W} eV'tan {if:E2 > W|büyüktür: elektron sökülür → III doğru.|küçüktür: elektron sökülmez → III yanlış.} (Dalga boyu büyüdükçe foton enerjisi küçülür.)",
      ],
      en: [
        "Photon energy: E = 1240 / {lam} = {E:2} eV. I. E<sub>k,max</sub> = E − W = {E:2} − {W} = {K:1} eV → I is {if:s1|true|false} (the work function must be subtracted).",
        "II. A higher intensity means more photons per second; the energy of each photon stays the same. More electrons are ejected, but the maximum kinetic energy does not change → II is {if:s2|true|false}.",
        "III. 1240 / {lam2} = {E2:2} eV; this is {if:E2 > W|greater than W = {W} eV: electrons are ejected → III is true.|less than W = {W} eV: no electrons are ejected → III is false.} (A longer wavelength means a smaller photon energy.)",
      ],
      de: [
        "Photonenenergie: E = 1240 / {lam} = {E:2} eV. I. E<sub>k,max</sub> = E − W = {E:2} − {W} = {K:1} eV → I ist {if:s1|richtig|falsch} (die Austrittsarbeit muss abgezogen werden).",
        "II. Größere Intensität bedeutet mehr Photonen pro Sekunde; die Energie jedes Photons bleibt gleich. Es werden mehr Elektronen herausgelöst, die maximale kinetische Energie ändert sich nicht → II ist {if:s2|richtig|falsch}.",
        "III. 1240 / {lam2} = {E2:2} eV; das ist {if:E2 > W|größer als W = {W} eV: Elektronen werden herausgelöst → III ist richtig.|kleiner als W = {W} eV: Es werden keine Elektronen herausgelöst → III ist falsch.} (Größere Wellenlänge bedeutet kleinere Photonenenergie.)",
      ],
    },
    "fiz12-modern-durdurma-gerilimi-siralama": {
      tr: [
        "Durdurma gerilimi e·V = E<sub>foton</sub> − W ile bulunur; ışığın gücü (şiddeti) yalnız sökülen elektron sayısını değiştirir.",
        "K: 1240 / {lK} − {WK} = {VK:2} V, L: 1240 / {lL} − {WL} = {VL:2} V, M: 1240 / {lM} − {WM} = {VM:2} V.",
        "Gerilimler bu değerlere göre sıralanır. (Sık yanılgılar: yalnız ışığın enerjisine bakıp metali unutmak; gücü büyük ışığın daha enerjik elektron sökeceğini sanmak.)",
      ],
      en: [
        "The stopping voltage follows from e·V = E<sub>photon</sub> − W; the power (intensity) of the light only changes the number of ejected electrons.",
        "K: 1240 / {lK} − {WK} = {VK:2} V, L: 1240 / {lL} − {WL} = {VL:2} V, M: 1240 / {lM} − {WM} = {VM:2} V.",
        "The voltages are ordered by these values. (Common misconceptions: looking only at the light's energy and forgetting the metal; thinking more powerful light ejects more energetic electrons.)",
      ],
      de: [
        "Die Gegenspannung folgt aus e·V = E<sub>Photon</sub> − W; die Leistung (Intensität) des Lichts ändert nur die Zahl der herausgelösten Elektronen.",
        "K: 1240 / {lK} − {WK} = {VK:2} V, L: 1240 / {lL} − {WL} = {VL:2} V, M: 1240 / {lM} − {WM} = {VM:2} V.",
        "Die Spannungen sind nach diesen Werten geordnet. (Häufige Irrtümer: nur auf die Lichtenergie schauen und das Metall vergessen; meinen, stärkeres Licht löse energiereichere Elektronen heraus.)",
      ],
    },
  });
})();
