// FİZİK · Gaz basıncı ve açık manometre — Maarif 2026, 9. sınıf (FİZ.9.3.4 açık hava basıncı):
//   1) farklı sıvılı açık manometrelere bağlı üç gaz deposunda gaz basınçlarının sıralanması (şekilli, order).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// grade: 10 (eski programda gaz basıncı 10. sınıftaydı; TYT kapsamında), Maarif sınıfı _mufredat.js'te 9.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const sgn = (x) => `(((${x}) > 0) - ((${x}) < 0))`;
  const differs = (a, b) => [["K", "L"], ["L", "M"], ["K", "M"]]
    .map(([p, q]) => `${sgn(`${a(p)} - ${a(q)}`)} != ${sgn(`${b(p)} - ${b(q)}`)}`).join(" or ");

  const oc = QB.MAARIF && QB.MAARIF.outcomes["FİZ.9.3.4"];
  if (oc && !oc.en) Object.assign(oc, { en: "Drawing inferences about atmospheric pressure", de: "Schlüsse zum Luftdruck ziehen" });

  // ---------- 1) Üç depo, üç açık manometre (şekilli, order) ----------
  // P_gaz = P_0 + işaret · h · d · g; açık koldaki sıvı yüksekse gaz basıncı açık hava basıncından büyüktür.
  // Yanılgılar: sıvının özkütlesini unutmak (yalnız ± h), seviye farkının hangi kolda olduğunu önemsememek (yalnız h · d).
  const H = { values: [4, 6, 8, 10, 12, 15, 20] };
  const LIQ = { values: [1, 2, 3] };                       // 1 cıva (13,6), 2 su (1), 3 zeytinyağı (0,8)
  const dens = (i) => `pick(${i}, 13.6, 1, 0.8)`;
  QB.add({
    id: "fiz9-basinc-acik-manometre-gaz-siralama", subject: "fizik", topic: "basinc", grade: 10, level: 3,
    outcome: "FİZ.9.3.4", beceri: ["KB2.10"],
    vars: {
      hK: H, hL: H, hM: H, iK: LIQ, iL: LIQ, iM: LIQ,
      uK: { values: [1, -1] }, uL: { values: [1, -1] }, uM: { values: [1, -1] },
      dK: dens("iK"), dL: dens("iL"), dM: dens("iM"),
      pK: "uK * hK * dK", pL: "uL * hL * dL", pM: "uM * hM * dM",
      qK: "uK * hK", qL: "uL * hL", qM: "uM * hM",
      rK: "hK * dK", rL: "hL * dL", rM: "hM * dM",
    },
    where: [
      "iK != iL or iL != iM",
      differs((x) => `p${x}`, (x) => `q${x}`),
      differs((x) => `p${x}`, (x) => `r${x}`),
    ],
    items: { K: "pK", L: "pL", M: "pM" },
    lures: [{ K: "qK", L: "qL", M: "qM" }, { K: "rK", L: "rL", M: "rM" }],
    symbol: "P",
    text: T(
      "Aynı ortamda bulunan K, L ve M gaz depolarının her birine, şekildeki gibi bir kolu açık U borusu (açık manometre) bağlanmıştır. Borulardaki sıvıların cinsi ve iki koldaki sıvı seviyeleri arasındaki fark (h) şekilde verilmiştir. Depolardaki gazların basınçları P<sub>K</sub>, P<sub>L</sub> ve P<sub>M</sub> arasındaki ilişki nedir? (d<sub>cıva</sub> = 13,6 g/cm³, d<sub>su</sub> = 1 g/cm³, d<sub>zeytinyağı</sub> = 0,8 g/cm³)",
      "Gas tanks K, L and M are in the same room; each is connected to a U-tube that is open at one end (an open manometer), as shown. The liquid in each tube and the difference (h) between the liquid levels in the two arms are given in the figure. How are the gas pressures P<sub>K</sub>, P<sub>L</sub> and P<sub>M</sub> in the tanks related? (ρ<sub>mercury</sub> = 13.6 g/cm³, ρ<sub>water</sub> = 1 g/cm³, ρ<sub>olive oil</sub> = 0.8 g/cm³)",
      "Die Gasbehälter K, L und M stehen im selben Raum; an jeden ist wie abgebildet ein einseitig offenes U-Rohr (offenes Manometer) angeschlossen. Die Flüssigkeit in jedem Rohr und der Unterschied (h) der Flüssigkeitsstände in beiden Schenkeln stehen in der Abbildung. Wie verhalten sich die Gasdrücke P<sub>K</sub>, P<sub>L</sub> und P<sub>M</sub>? (ρ<sub>Quecksilber</sub> = 13,6 g/cm³, ρ<sub>Wasser</sub> = 1 g/cm³, ρ<sub>Olivenöl</sub> = 0,8 g/cm³)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 212);
      const NAME = { 1: f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }), 2: f.t({ tr: "su", en: "water", de: "Wasser" }), 3: f.t({ tr: "zeytinyağı", en: "olive oil", de: "Olivenöl" }) };
      const CLS = { 1: "liq3", 2: "liq", 3: "liq2" };
      ["K", "L", "M"].forEach((X, i) => {
        const x0 = 4 + i * 106, h = v["h" + X], up = v["u" + X], liq = v["i" + X];
        const tank = [x0, 30, 40, 44];
        const a1 = x0 + 52, a2 = x0 + 80, w = 10, bot = 160, mid = 118;
        const dh = 2 * h;                                  // piksel cinsinden seviye farkı
        const yl = mid + (up * dh) / 2, yr = mid - (up * dh) / 2;   // sol (depo) kol, sağ (açık) kol
        s.add(f.rect(tank[0], tank[1], tank[2], tank[3], "obj"), f.text(x0 + 20, 52, X, { cls: "b" }));
        s.add(f.rect(a1, yl, w, bot - yl, CLS[liq]), f.rect(a2, yr, w, bot - yr, CLS[liq]), f.rect(a1, bot, a2 + w - a1, 8, CLS[liq]));
        s.add(f.polyline([[x0 + 40, 46], [a1 + w, 46], [a1 + w, bot]]), f.polyline([[x0 + 40, 56], [a1, 56], [a1, bot + 8], [a2 + w, bot + 8], [a2 + w, 30]]));
        s.add(f.polyline([[a1 + w, bot], [a2, bot], [a2, 30]]));
        s.add(f.dashed(a1, yl, a2 + w + 8, yl), f.dashed(a2, yr, a2 + w + 8, yr));
        s.add(f.dimV(a2 + w + 6, Math.min(yl, yr), Math.max(yl, yr), "h", false));
        s.add(f.text(x0 + 66, bot + 22, NAME[liq], { cls: "mut", size: 11 }), f.text(x0 + 66, bot + 38, "h = " + f.n(h) + " cm", { size: 11 }));
      });
      return s;
    },
  });

  QB.solve({
    "fiz9-basinc-acik-manometre-gaz-siralama": {
      tr: [
        "Açık manometrede gazın basıncı, açık koldaki açık hava basıncı ile sıvı sütununun basıncı karşılaştırılarak bulunur: açık koldaki sıvı daha yüksekse P<sub>gaz</sub> = P<sub>0</sub> + h · d · g, daha alçaksa P<sub>gaz</sub> = P<sub>0</sub> − h · d · g. P<sub>0</sub> üç depo için aynıdır; karşılaştırmada P<sub>gaz</sub> − P<sub>0</sub> = ± h · d · g farkı yeterlidir (h metre, d kg/m³, g = 10 N/kg).",
        "K: P<sub>gaz</sub> − P<sub>0</sub> = {if:uK > 0|+|−}({=hK/100:2} m) · ({=1000*dK:0} kg/m³) · (10 N/kg) = {=100*pK:0} Pa",
        "L: P<sub>gaz</sub> − P<sub>0</sub> = {if:uL > 0|+|−}({=hL/100:2} m) · ({=1000*dL:0} kg/m³) · (10 N/kg) = {=100*pL:0} Pa",
        "M: P<sub>gaz</sub> − P<sub>0</sub> = {if:uM > 0|+|−}({=hM/100:2} m) · ({=1000*dM:0} kg/m³) · (10 N/kg) = {=100*pM:0} Pa",
        "(Sık hatalar: sıvıların özkütlelerini hesaba katmamak; açık koldaki seviyenin yüksek mi alçak mı olduğuna bakmadan h · d'yi eklemek.)",
      ],
      en: [
        "In an open manometer the gas pressure is found by comparing it with the atmospheric pressure in the open arm and the pressure of the liquid column: if the liquid is higher in the open arm, P<sub>gas</sub> = P<sub>0</sub> + h · ρ · g; if it is lower, P<sub>gas</sub> = P<sub>0</sub> − h · ρ · g. P<sub>0</sub> is the same for all three tanks, so the difference P<sub>gas</sub> − P<sub>0</sub> = ± h · ρ · g is enough for the comparison (h in metres, ρ in kg/m³, g = 10 N/kg).",
        "K: P<sub>gas</sub> − P<sub>0</sub> = {if:uK > 0|+|−}({=hK/100:2} m) · ({=1000*dK:0} kg/m³) · (10 N/kg) = {=100*pK:0} Pa",
        "L: P<sub>gas</sub> − P<sub>0</sub> = {if:uL > 0|+|−}({=hL/100:2} m) · ({=1000*dL:0} kg/m³) · (10 N/kg) = {=100*pL:0} Pa",
        "M: P<sub>gas</sub> − P<sub>0</sub> = {if:uM > 0|+|−}({=hM/100:2} m) · ({=1000*dM:0} kg/m³) · (10 N/kg) = {=100*pM:0} Pa",
        "(Common mistakes: ignoring the densities of the liquids; adding h · ρ without checking whether the open arm is higher or lower.)",
      ],
      de: [
        "Beim offenen Manometer vergleicht man den Gasdruck mit dem Luftdruck im offenen Schenkel und dem Druck der Flüssigkeitssäule: Steht die Flüssigkeit im offenen Schenkel höher, gilt p<sub>Gas</sub> = p<sub>0</sub> + h · ρ · g; steht sie tiefer, p<sub>Gas</sub> = p<sub>0</sub> − h · ρ · g. p<sub>0</sub> ist für alle drei Behälter gleich; zum Vergleich genügt die Differenz p<sub>Gas</sub> − p<sub>0</sub> = ± h · ρ · g (h in Metern, ρ in kg/m³, g = 10 N/kg).",
        "K: p<sub>Gas</sub> − p<sub>0</sub> = {if:uK > 0|+|−}({=hK/100:2} m) · ({=1000*dK:0} kg/m³) · (10 N/kg) = {=100*pK:0} Pa",
        "L: p<sub>Gas</sub> − p<sub>0</sub> = {if:uL > 0|+|−}({=hL/100:2} m) · ({=1000*dL:0} kg/m³) · (10 N/kg) = {=100*pL:0} Pa",
        "M: p<sub>Gas</sub> − p<sub>0</sub> = {if:uM > 0|+|−}({=hM/100:2} m) · ({=1000*dM:0} kg/m³) · (10 N/kg) = {=100*pM:0} Pa",
        "(Häufige Fehler: die Dichten der Flüssigkeiten nicht berücksichtigen; h · ρ addieren, ohne zu prüfen, ob der offene Schenkel höher oder tiefer steht.)",
      ],
    },
  });
})();
