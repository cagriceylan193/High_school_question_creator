/*
 * Soru motoru (question engine)
 * --------------------------------
 * Şablonları (QB.add ile eklenen) alır ve her öğrenci için aynı kalıpta,
 * farklı sayılarla soru üretir. Aynı öğrenci + aynı sınav kodu her zaman
 * aynı soruları verir (deterministik rastgelelik).
 *
 * Tarayıcıda ve Node'da (tools/check.js) aynı şekilde çalışır.
 */
(function (root) {
  "use strict";

  const CONFIG = root.QB_CONFIG || {};
  const LANGS = CONFIG.languages || ["tr", "en", "de"];
  const LOCALES = { tr: "tr-TR", en: "en-US", de: "de-DE" };

  // Dile göre kişi adları. Her listede aynı sayıda ad olmalı: rastgele seçilen
  // sıra numarası dilden bağımsızdır, böylece dil değişince sayılar değişmez.
  const NAMES = {
    tr: ["Ali", "Ayşe", "Mehmet", "Zeynep", "Can", "Elif", "Emre", "Defne", "Kerem", "Ece", "Mert", "Selin"],
    en: ["Alex", "Emma", "Liam", "Olivia", "Noah", "Mia", "Ethan", "Sophia", "Lucas", "Chloe", "Ryan", "Grace"],
    de: ["Lukas", "Anna", "Felix", "Lea", "Jonas", "Marie", "Paul", "Lena", "Finn", "Emma", "Ben", "Sophie"],
  };

  // Soru tiplerinin dile göre kalıp metinleri.
  const LOC = {
    tr: { only: "Yalnız {a}", and: " ve ", sep: ", ", ask: "yargılarından hangileri doğrudur?", up: "Artar", down: "Azalır", same: "Değişmez" },
    en: { only: "{a} only", and: " and ", sep: ", ", ask: "Which of these statements are true?", up: "Increases", down: "Decreases", same: "No change" },
    de: { only: "Nur {a}", and: " und ", sep: ", ", ask: "Welche dieser Aussagen sind richtig?", up: "Nimmt zu", down: "Nimmt ab", same: "Bleibt gleich" },
  };
  const ROMAN = ["I", "II", "III", "IV", "V"];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function near(x, y) {
    return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x), Math.abs(y));
  }

  // ---------------------------------------------------------------------------
  // Deterministik rastgele sayı üreteci
  // ---------------------------------------------------------------------------
  function hashStr(s) {
    let h = 2166136261 >>> 0;
    for (const ch of s) {
      h ^= ch.codePointAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeRng(...parts) {
    return mulberry32(hashStr(parts.join("␟")));
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(s) {
    return String(s || "").trim().toLocaleLowerCase("tr-TR").replace(/\s+/g, " ");
  }

  // ---------------------------------------------------------------------------
  // Matematik yardımcıları
  // ---------------------------------------------------------------------------
  function round(x, d = 0) {
    const f = Math.pow(10, d);
    return (Math.sign(x) * Math.round(Math.abs(x) * f * (1 + Math.pow(2, -40)))) / f;
  }
  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) [a, b] = [b, a % b];
    return a;
  }
  function lcm(a, b) {
    return a && b ? Math.abs(Math.round(a) * Math.round(b)) / gcd(a, b) : 0;
  }
  function fact(n) {
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }
  function comb(n, k) {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
    return Math.round(r);
  }
  function perm(n, k) {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r *= n - i;
    return r;
  }
  function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  }
  const deg = Math.PI / 180;

  // Şablon ifadelerinde kullanılabilen fonksiyonlar.
  // Trigonometri DERECE ile çalışır (lise konvansiyonu).
  const FUNCS = {
    sqrt: Math.sqrt,
    abs: Math.abs,
    floor: Math.floor,
    ceil: Math.ceil,
    round,
    min: Math.min,
    max: Math.max,
    pow: Math.pow,
    sin: (x) => Math.sin(x * deg),
    cos: (x) => Math.cos(x * deg),
    tan: (x) => Math.tan(x * deg),
    asin: (x) => Math.asin(x) / deg,
    acos: (x) => Math.acos(x) / deg,
    atan: (x) => Math.atan(x) / deg,
    log: Math.log10,
    ln: Math.log,
    exp: Math.exp,
    gcd,
    lcm,
    fact,
    // Asal sayılar (matematik): isprime(n) 1/0, primecount(a, b) ve primesum(a, b) [a, b] aralığında, nextprime(n) n'den büyük ilk asal
    isprime: (n) => (isPrime(n) ? 1 : 0),
    primecount: (a, b) => { let c = 0; for (let i = Math.ceil(a); i <= b; i++) if (isPrime(i)) c++; return c; },
    primesum: (a, b) => { let c = 0; for (let i = Math.ceil(a); i <= b; i++) if (isPrime(i)) c += i; return c; },
    nextprime: (n) => { let i = Math.floor(n) + 1; while (!isPrime(i)) i++; return i; },
    comb,
    perm,
    // pick(i, a, b, c, ...) → i. değer (1'den başlar). Birbirine bağlı
    // değerleri (ör. 3-4-5 üçgeni) birlikte seçmek için kullanılır.
    pick: (i, ...xs) => xs[Math.round(i) - 1],
    // if(koşul, a, b) → koşul doğruysa a, değilse b
    if: (c, a, b) => (c ? a : b),
  };
  const CONSTS = { pi: Math.PI, e: Math.E };

  // ---------------------------------------------------------------------------
  // Güvenli ifade çözümleyici (eval kullanılmaz)
  //   + - * / % ^  ( )  < <= > >= == !=  && || !  and or not
  // ---------------------------------------------------------------------------
  function tokenize(src) {
    const toks = [];
    const re = /\s*(?:(\d+(?:\.\d*)?(?:[eE][+-]?\d+)?|\.\d+)|([A-Za-z_][A-Za-z_0-9]*)|(<=|>=|==|!=|&&|\|\||[-+*/%^(),<>!]))/y;
    let i = 0;
    while (i < src.length) {
      if (/^\s*$/.test(src.slice(i))) break;
      re.lastIndex = i;
      const m = re.exec(src);
      if (!m) throw new Error(`Beklenmeyen karakter "${src.slice(i).trim()[0]}" — ifade: ${src}`);
      i = re.lastIndex;
      if (m[1] !== undefined) toks.push({ t: "num", v: parseFloat(m[1]) });
      else if (m[2] !== undefined) {
        const w = m[2];
        if (w === "and") toks.push({ t: "op", v: "&&" });
        else if (w === "or") toks.push({ t: "op", v: "||" });
        else if (w === "not") toks.push({ t: "op", v: "!" });
        else toks.push({ t: "id", v: w });
      } else toks.push({ t: "op", v: m[3] });
    }
    return toks;
  }

  const compiled = new Map();

  function compile(src) {
    if (typeof src === "number") return () => src;
    src = String(src);
    if (compiled.has(src)) return compiled.get(src);

    const toks = tokenize(src);
    let p = 0;
    const err = (m) => new Error(`${m} — ifade: ${src}`);
    const isOp = (v) => toks[p] && toks[p].t === "op" && toks[p].v === v;
    const expect = (v) => {
      if (!isOp(v)) throw err(`"${v}" bekleniyordu`);
      p++;
    };
    const near = (x, y) => Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x), Math.abs(y));

    function parseOr() {
      let l = parseAnd();
      while (isOp("||")) {
        p++;
        const a = l, b = parseAnd();
        l = (s) => (a(s) || b(s) ? 1 : 0);
      }
      return l;
    }
    function parseAnd() {
      let l = parseCmp();
      while (isOp("&&")) {
        p++;
        const a = l, b = parseCmp();
        l = (s) => (a(s) && b(s) ? 1 : 0);
      }
      return l;
    }
    function parseCmp() {
      let l = parseAdd();
      while (toks[p] && toks[p].t === "op" && ["<", "<=", ">", ">=", "==", "!="].includes(toks[p].v)) {
        const op = toks[p++].v;
        const a = l, b = parseAdd();
        l = (s) => {
          const x = a(s), y = b(s);
          switch (op) {
            case "<": return x < y && !near(x, y) ? 1 : 0;
            case "<=": return x <= y || near(x, y) ? 1 : 0;
            case ">": return x > y && !near(x, y) ? 1 : 0;
            case ">=": return x >= y || near(x, y) ? 1 : 0;
            case "==": return near(x, y) ? 1 : 0;
            default: return near(x, y) ? 0 : 1;
          }
        };
      }
      return l;
    }
    function parseAdd() {
      let l = parseMul();
      while (isOp("+") || isOp("-")) {
        const op = toks[p++].v;
        const a = l, b = parseMul();
        l = op === "+" ? (s) => a(s) + b(s) : (s) => a(s) - b(s);
      }
      return l;
    }
    function parseMul() {
      let l = parseUnary();
      while (isOp("*") || isOp("/") || isOp("%")) {
        const op = toks[p++].v;
        const a = l, b = parseUnary();
        if (op === "*") l = (s) => a(s) * b(s);
        else if (op === "/") l = (s) => a(s) / b(s);
        else l = (s) => { const y = b(s); return ((a(s) % y) + y) % y; };
      }
      return l;
    }
    function parseUnary() {
      if (isOp("-")) { p++; const a = parseUnary(); return (s) => -a(s); }
      if (isOp("+")) { p++; return parseUnary(); }
      if (isOp("!")) { p++; const a = parseUnary(); return (s) => (a(s) ? 0 : 1); }
      return parsePow();
    }
    function parsePow() {
      const b = parsePrimary();
      if (isOp("^")) {
        p++;
        const e = parseUnary();
        return (s) => Math.pow(b(s), e(s));
      }
      return b;
    }
    function parsePrimary() {
      const t = toks[p++];
      if (!t) throw err("İfade eksik");
      if (t.t === "num") { const v = t.v; return () => v; }
      if (t.t === "op" && t.v === "(") { const e = parseOr(); expect(")"); return e; }
      if (t.t === "id") {
        const name = t.v;
        if (isOp("(")) {
          p++;
          const fn = FUNCS[name];
          if (!fn) throw err(`Bilinmeyen fonksiyon "${name}"`);
          const args = [];
          if (!isOp(")")) {
            args.push(parseOr());
            while (isOp(",")) { p++; args.push(parseOr()); }
          }
          expect(")");
          return (s) => fn(...args.map((a) => a(s)));
        }
        return (s) => {
          if (Object.prototype.hasOwnProperty.call(s, name)) {
            const v = s[name];
            if (typeof v !== "number") throw err(`"${name}" bir sayı değil, hesapta kullanılamaz`);
            return v;
          }
          if (name in CONSTS) return CONSTS[name];
          throw err(`Tanımsız değişken "${name}"`);
        };
      }
      throw err(`Beklenmeyen "${t.v}"`);
    }

    const fn = parseOr();
    if (p < toks.length) throw err(`Fazladan "${toks[p].v}"`);
    compiled.set(src, fn);
    return fn;
  }

  function evaluate(src, scope = {}) {
    return compile(src)(scope);
  }

  // ---------------------------------------------------------------------------
  // Sayı biçimlendirme (dile göre ondalık ayırıcı: TR/DE virgül, EN nokta)
  // ---------------------------------------------------------------------------
  function formatNum(v, d, lang) {
    if (typeof v !== "number") return String(v);
    if (!Number.isFinite(v)) return "?";
    const opts = { useGrouping: Math.abs(v) >= 10000 };
    if (d === undefined) opts.maximumFractionDigits = 4;
    else { opts.minimumFractionDigits = 0; opts.maximumFractionDigits = d; }
    const r = d === undefined ? v : round(v, d);
    return new Intl.NumberFormat(LOCALES[lang] || lang, opts).format(r === 0 ? 0 : r).replace("-", "−");
  }

  // Kesir biçimi (matematik): v'yi paydası en çok maxQ olan sadeleştirilmiş p/q'ya çevirir; olmuyorsa null.
  // tol: |v − p/q| için izin (şıklar 6 basamağa yuvarlı tutulur: gösterimde 5e-7). En küçük payda önce denenir.
  function fracParts(v, maxQ = 10000, tol = 1e-9) {
    if (!Number.isFinite(v)) return null;
    for (let q = 1; q <= maxQ; q++) {
      const p = Math.round(v * q);
      if (Math.abs(v - p / q) <= tol * Math.max(1, Math.abs(v))) { const g = gcd(Math.abs(p), q) || 1; return [p / g, q / g]; }
    }
    return null;
  }
  // Polinom yazımı: katsayılar büyük dereceden küçüğe, değişken x
  const SUPD = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function polyString(cs, lang) {
    const deg = cs.length - 1;
    let out = "";
    cs.forEach((c, i) => {
      const k = deg - i;
      if (!c) return;
      const a = Math.abs(c);
      const coef = a === 1 && k > 0 ? "" : formatNum(a, undefined, lang);
      const xs = k === 0 ? "" : k === 1 ? "x" : "x" + [...String(k)].map((d) => SUPD[d]).join("");
      out += out ? (c < 0 ? " − " : " + ") + coef + xs : (c < 0 ? "−" : "") + coef + xs;
    });
    return out || "0";
  }
  // "3/4", "−7/2", tam sayıysa "5"; kesre çevrilemiyorsa ondalık
  function fracString(v, lang) {
    const f = fracParts(v, 1000, 5e-7);
    if (!f) return formatNum(v, 4, lang);
    if (f[1] === 1) return formatNum(f[0], 0, lang);
    return (f[0] < 0 ? "−" : "") + Math.abs(f[0]) + "/" + f[1];
  }

  function decimalsOf(x) {
    const s = String(x);
    if (s.includes("e")) return 4;
    const i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  }

  // ---------------------------------------------------------------------------
  // Şablon kaydı
  // ---------------------------------------------------------------------------
  const templates = [];
  const problems = []; // { id, message }

  function add(tpl) {
    const id = tpl && tpl.id;
    try {
      if (!id) throw new Error("Şablonun 'id' alanı yok");
      if (templates.some((t) => t.id === id)) throw new Error(`Aynı id iki kez kullanılmış: ${id}`);
      if (tpl.scenarios !== undefined) {
        // Kurgulu kalıp: her kurgu, ana şablonla birleştirilince tek başına geçerli bir şablon olmalı
        if (!Array.isArray(tpl.scenarios) || tpl.scenarios.length < 2) throw new Error("'scenarios' en az 2 kurgu içermeli");
        if (tpl.bank) throw new Error("kavram (bank) kalıplarında 'scenarios' kullanılmaz");
        const texts = new Set();
        tpl.scenarios.forEach((sc, i) => {
          const T = scenarioTpl(tpl, i);
          try { validate(T); } catch (e) { throw new Error(`${i + 1}. kurgu: ${e.message}`); }
          const key = LANGS.map((l) => localized(T.text, l)).join("|");
          if (texts.has(key)) throw new Error(`${i + 1}. kurgu: metni başka bir kurguyla aynı (kurgu yalnız sayıyla değişmez)`);
          texts.add(key);
        });
      } else validate(tpl);
      templates.push(tpl);
    } catch (e) {
      problems.push({ id: id || "(adsız)", message: e.message });
    }
  }

  function validate(tpl) {
    {
      // Kavram soruları: soru kökü her varyantın içindedir; 'text' isteğe bağlı giriş cümlesidir
      if (tpl.bank && !tpl.text) tpl.text = { tr: "", en: "", de: "" };
      if (!tpl.text || typeof tpl.text !== "object") throw new Error("'text' alanı yok");
      const kind = kindOf(tpl);
      if (kind !== "kavram") for (const l of LANGS) if (!tpl.text[l]) throw new Error(`'${l}' dilinde metin yok`);
      if (kind === "statements") {
        if (!Array.isArray(tpl.statements) || tpl.statements.length < 2 || tpl.statements.length > 4) throw new Error("'statements' 2-4 yargı içermeli");
        tpl.statements.forEach((st, i) => {
          if (st.truth === undefined) throw new Error(`${i + 1}. yargının 'truth' alanı yok`);
          for (const l of LANGS) if (!localized(st.text, l)) throw new Error(`${i + 1}. yargının '${l}' metni yok`);
        });
        if (tpl.lures && !tpl.lures.every((lu) => Array.isArray(lu) && lu.length === tpl.statements.length)) throw new Error("'lures': her yanılgı, yargı sayısı kadar ifade içermeli");
      } else if (kind === "kavram") {
        // bank: [{ q, right, wrong: [en az 4], why }] — her biri {tr, en, de}
        if (!Array.isArray(tpl.bank) || tpl.bank.length < 2) throw new Error("'bank' en az 2 varyant içermeli");
        const need = (CONFIG.choiceCount ?? 5) - 1;
        tpl.bank.forEach((b, i) => {
          const tag = `${i + 1}. varyant`;
          for (const key of ["q", "right", "why"]) for (const l of LANGS) if (!localized(b[key], l)) throw new Error(`${tag}: '${key}' alanının '${l}' metni yok`);
          if (!Array.isArray(b.wrong) || b.wrong.length < need) throw new Error(`${tag}: en az ${need} yanlış seçenek ('wrong') gerekli`);
          b.wrong.forEach((w, j) => { for (const l of LANGS) if (!localized(w, l)) throw new Error(`${tag}: ${j + 1}. yanlış seçeneğin '${l}' metni yok`); });
        });
      } else if (kind === "ifade") {
        // ifade: [{ t: metin (ör. "3({poly:1,-b})"), f: x'e bağlı ifade (ör. "3*(x - b)") }, …]; ilki doğru
        const need = CONFIG.choiceCount ?? 5;
        if (!Array.isArray(tpl.ifade) || tpl.ifade.length < need) throw new Error(`'ifade' en az ${need} seçenek içermeli (ilki doğru)`);
        tpl.ifade.forEach((o, i) => { if (!o || o.t === undefined || !o.f) throw new Error(`'ifade' ${i + 1}. seçenekte 't' ya da 'f' yok`); });
      } else if (kind === "order") {
        if (!tpl.items || Object.keys(tpl.items).length < 3 || Object.keys(tpl.items).length > 4) throw new Error("'items' 3-4 öğe içermeli");
      } else if (kind === "changes") {
        if (!Array.isArray(tpl.changes) || tpl.changes.length < 1 || tpl.changes.length > 3) throw new Error("'changes' 1-3 öğe içermeli");
      } else if (kind === "yazili") {
        if (!Array.isArray(tpl.parts) || !tpl.parts.length || tpl.parts.length > 6) throw new Error("'parts' 1-6 bölüm içermeli");
        tpl.parts.forEach((pt, i) => {
          const tag = `${i + 1}. bölüm`;
          if (!["number", "select", "text"].includes(pt.kind)) throw new Error(`${tag}: 'kind' number, select veya text olmalı`);
          for (const l of LANGS) if (!localized(pt.text, l)) throw new Error(`${tag}: '${l}' metni yok`);
          if (pt.kind === "number" && pt.answer === undefined) throw new Error(`${tag}: 'answer' yok`);
          if (pt.kind === "select" && !pt.change && !(Array.isArray(pt.options) && pt.answer !== undefined)) throw new Error(`${tag}: 'options' + 'answer' ya da 'change' gerekli`);
          if (pt.kind === "text") {
            if (!pt.model) throw new Error(`${tag}: örnek cevap ('model') yok`);
            if (!Array.isArray(pt.rubric) || !pt.rubric.length) throw new Error(`${tag}: 'rubric' yok`);
            pt.rubric.forEach((r, j) => { for (const l of LANGS) if (!localized(r.text, l)) throw new Error(`${tag}: rubrik ${j + 1} '${l}' metni yok`); });
          }
          // Sayısal bölümde kısmi puan ölçütleri (ör. "Formül doğru yazıldığında 2 puan")
          if (pt.partial) {
            if (pt.kind !== "number") throw new Error(`${tag}: 'partial' yalnızca sayısal bölümde kullanılır`);
            const sum = pt.partial.reduce((s, r) => s + (r.points ?? 1), 0);
            if (sum >= partPoints(tpl, i)) throw new Error(`${tag}: kısmi puanların toplamı bölüm puanından küçük olmalı`);
            pt.partial.forEach((r, j) => { for (const l of LANGS) if (!localized(r.text, l)) throw new Error(`${tag}: kısmi ölçüt ${j + 1} '${l}' metni yok`); });
          }
          if (pt.solution) for (const l of LANGS) if (!localized(pt.solution, l)) throw new Error(`${tag}: çözümün '${l}' metni yok`);
        });
        if (tpl.outcome) {
          const M = globalThis.QB && QB.MAARIF;
          if (!M || !M.outcomes[tpl.outcome]) throw new Error(`'${tpl.outcome}' öğrenme çıktısı questions/_maarif.js içinde yok`);
          for (const b of tpl.beceri || []) if (!M.skills[b]) throw new Error(`'${b}' becerisi questions/_maarif.js içinde yok`);
        }
      } else if (tpl.answer === undefined) throw new Error("'answer' alanı yok");
      if (tpl.level !== undefined && ![1, 2, 3].includes(tpl.level)) throw new Error("'level' 1, 2 veya 3 olmalı");
      if (tpl.figure !== undefined && typeof tpl.figure !== "function") throw new Error("'figure' bir fonksiyon olmalı");
      if (tpl.steps) for (const l of LANGS) if (tpl.steps.tr && !(Array.isArray(tpl.steps[l]) && tpl.steps[l].length === tpl.steps.tr.length)) throw new Error(`'steps': '${l}' adımları yok ya da sayısı Türkçeden farklı`);
    }
  }

  // ---------------------------------------------------------------------------
  // Kurgular (senaryolar): bir kalıbın aynı fizik modelini farklı bağlam, nesne ve şekille soran
  // sürümleri. Şablonda  scenarios: [ { text, figure, ask, vars, where, answer, distractors, unit,
  // parts, statements, steps, … }, … ].  Kurgudaki alanlar ana şablondakinin yerine geçer;
  // 'vars' tümüyle değişir, 'parts' ve 'statements' (aynı uzunluktaysa) madde madde birleştirilir.
  // 'steps' { tr: [], en: [], de: [] } kurguya özel adım adım çözümdür (yoksa cozumler.js).
  // Formüllerde ve SOLVERS'ta 'kurgu' değişkeni kurgunun sırasıdır (1, 2, …).
  // Kurgusuz kalıp tek kurgulu sayılır ve eskisi gibi çalışır.
  // ---------------------------------------------------------------------------
  const SC_CACHE = new WeakMap();
  function scenarioTpl(tpl, i) {
    let arr = SC_CACHE.get(tpl);
    if (!arr) SC_CACHE.set(tpl, (arr = []));
    if (!arr[i]) {
      const sc = tpl.scenarios[i];
      const T = Object.assign({}, tpl, sc);
      delete T.scenarios;
      for (const key of ["parts", "statements"]) {
        if (Array.isArray(tpl[key]) && Array.isArray(sc[key]) && sc[key].length === tpl[key].length) {
          T[key] = tpl[key].map((p, j) => Object.assign({}, p, sc[key][j] || {}));
        }
      }
      T.kurgu = i + 1;
      T.base = tpl;
      arr[i] = T;
    }
    return arr[i];
  }
  function kurguCount(tpl) {
    const b = (tpl && tpl.base) || tpl;
    if (b && Array.isArray(b.scenarios)) return b.scenarios.length;
    return b && Array.isArray(b.bank) ? b.bank.length : 1;   // kavram: her banka varyantı ayrı bir kurgudur
  }
  // Aynı (kalıp, tohum) için kurguların sırası: 0. sürüm ilk kurguyu, 1. sürüm ikincisini … alır;
  // böylece bir testte tekrar eden kalıp, kurgular bitene kadar hep farklı kurguyla gelir.
  function scenarioOrder(tpl, seed) {
    return shuffle(tpl.scenarios.map((_, i) => i), makeRng("kurgu", seed, tpl.id));
  }

  // ---------------------------------------------------------------------------
  // İçerik sürümü. Sorular saklanmaz, (kalıp id + tohum) ile yeniden üretilir; kalıba kurgu ya da
  // kavram varyantı eklenince aynı tohum başka soruya düşmesin diye her sınav bir sürüm taşır:
  //   v1 = 4 Aralık 2026'ya kadar dağıtılan her şey (etiketsiz bağlantı/kayıt/anahtar): kurgular yok
  //        sayılır (ana kalıp; 'v1' alt nesnesi varsa eski tanım), kavram kalıbında yalnız eski
  //        varyantlar, kalıp havuzu ve sınav kurma kuralları eskisi gibi. Dondurulmuş veri:
  //        questions/_surum.js (kalıp listesi, eski varyant sayıları); denetim: tools/uyum.js.
  //   v2 = tüm kurgular ve varyantlar; tekrar eden kalıp kurgu/varyant bitene kadar hep farklı gelir.
  // Etiket: bağlantıda ?surum=2, kayıtlarda 'sv', Hesabım tohumunda "V2:" öneki (tagSeed). Etiketsiz = v1.
  // ---------------------------------------------------------------------------
  const CONTENT_VERSION = 2;
  const FROZEN = {};   // sürüm → { ids: Set, bank: { id: eski varyant sayısı } }
  function freezeVersion(v, data) {
    FROZEN[v] = { ids: data.ids ? new Set(data.ids) : null, bank: Object.assign({}, data.bank) };
  }
  // Kayıttaki/bağlantıdaki etiketi sürüme çevirir: yok ya da geçersiz → 1 (eski)
  function verOf(x) {
    const n = Math.floor(Number(x));
    return n >= 2 ? Math.min(n, CONTENT_VERSION) : 1;
  }
  const verArg = (v) => (v == null ? CONTENT_VERSION : verOf(v));
  // Hesabım kaydının tohumuna sürüm öneki: examSeed küçük harfe çevrildiği için "V2:" hiçbir eski
  // tohumda bulunamaz; böylece bulut kaydının alanları (Firestore kuralları) değişmez.
  function tagSeed(seed, v) {
    v = verArg(v);
    return v === 1 ? String(seed) : "V" + v + ":" + seed;
  }
  // Kâğıt/anahtar başlığında sınav kodu + sürüm ("FİZİK-1 · v2"); v1'de yalnız kod (eskisi gibi)
  function codeLabel(code, v) {
    v = verArg(v);
    return String(code ?? "") + (v > 1 ? " · v" + v : "");
  }
  function untagSeed(s) {
    const m = /^V(\d+):/.exec(String(s || ""));
    return m ? { seed: String(s).slice(m[0].length), ver: verOf(m[1]) } : { seed: String(s || ""), ver: 1 };
  }
  // v1 görünümü: kurgular yok sayılır; kalıpta 'v1' alt nesnesi varsa eski tanım onun üstüne yazılır
  const V1_CACHE = new WeakMap();
  function v1Tpl(tpl) {
    if (!Array.isArray(tpl.scenarios) && !tpl.v1 && typeof tpl.figure !== "function") return tpl;
    let T = V1_CACHE.get(tpl);
    if (!T) {
      T = Object.assign({}, tpl, tpl.v1 || {});
      delete T.scenarios;
      delete T.v1;
      delete T.celdiriciIsaret;   // v1'de yoktu (sonradan eklenen yuvarlama artığı '0' süzgeci); v1 aynen kalır
      // v1 = ad6e2be: şekillerde halo yoktu (ölçü etiketleri, kurgu sahneleri sonradan halo aldı)
      if (typeof T.figure === "function") {
        const fg0 = T.figure;
        T.figure = function (v, f) { return String(fg0.call(this, v, f)).replace(/ class="halo"/g, "").replace(/ halo"/g, '"'); };
      }
      V1_CACHE.set(tpl, T);
    }
    return T;
  }
  function bankLen(tpl, ver) {
    const f = ver === 1 && FROZEN[1] && FROZEN[1].bank[tpl.id];
    return f ? Math.min(f, tpl.bank.length) : tpl.bank.length;
  }
  // Kavram seçeneğinin v2 görünümü: doğru/yanlış seçenek nesnesinde 'v2: {tr,en,de}' varsa v2'de o metin gösterilir
  // (uzunluk dengesi gibi yalnız v2'ye özel düzeltmeler); v1'de seçenek aynen kalır (dondurulmuş içerik).
  function bankVariant(b, ver) {
    if (verArg(ver) === 1) return b;
    const m = (x) => (x && x.v2) || x;
    return Object.assign({}, b, { right: m(b.right), wrong: b.wrong.map(m) });
  }
  function inVersion(tpl, ver) {
    const f = FROZEN[ver];
    return !(f && f.ids) || f.ids.has(tpl.id);
  }

  // ---------------------------------------------------------------------------
  // Soru üretimi
  // ---------------------------------------------------------------------------
  function NameRef(i) { this.i = i; }

  function sampleVar(spec, rng, scope) {
    if (typeof spec === "number") return { v: spec, d: decimalsOf(spec) };
    if (typeof spec === "string") return { v: evaluate(spec, scope) };
    if (Array.isArray(spec)) spec = { values: spec };
    if (spec.type === "name") return { v: new NameRef(Math.floor(rng() * NAMES.tr.length)) };
    if (spec.values) {
      const v = spec.values[Math.floor(rng() * spec.values.length)];
      return { v, d: spec.decimals ?? Math.max(...spec.values.map(decimalsOf)) };
    }
    if ("min" in spec && "max" in spec) {
      const min = evaluate(spec.min, scope);
      const max = evaluate(spec.max, scope);
      const step = spec.step ?? 1;
      const n = Math.floor((max - min) / step + 1e-9);
      if (!(n >= 0)) throw new Error(`Aralık boş: min=${min}, max=${max}`);
      const d = spec.decimals ?? Math.max(decimalsOf(step), decimalsOf(min));
      return { v: round(min + Math.floor(rng() * (n + 1)) * step, d), d };
    }
    throw new Error(`Değişken tanımı anlaşılamadı: ${JSON.stringify(spec)}`);
  }

  // sc: kurgu (kurgulu kalıp) ya da kavram varyantı sırası; ver: içerik sürümü (yoksa en yenisi)
  function generate(tpl, seed, sc, ver) {
    ver = verArg(ver);
    if (ver === 1) { tpl = v1Tpl(tpl); sc = null; }
    if (Array.isArray(tpl.scenarios)) {
      const n = tpl.scenarios.length;
      const i = sc == null ? scenarioOrder(tpl, seed)[0] : ((sc % n) + n) % n;
      return generate(scenarioTpl(tpl, i), seed, null, ver);
    }
    // kavram: sc verilirse o banka varyantı sorulur (verilmezse tohumla rastgele)
    const nBank = Array.isArray(tpl.bank) ? bankLen(tpl, ver) : 0;
    const forcedVariant = nBank && sc != null ? ((sc % nBank) + nBank) % nBank : null;
    const rng = makeRng(seed, tpl.id);
    const where = tpl.where ? [].concat(tpl.where) : [];
    const maxTries = 2000;

    for (let attempt = 0; attempt < maxTries; attempt++) {
      const scope = {};
      const dec = {};
      if (tpl.kurgu) { scope.kurgu = tpl.kurgu; dec.kurgu = 0; }
      for (const [key, spec] of Object.entries(tpl.vars || {})) {
        const { v, d } = sampleVar(spec, rng, scope);
        scope[key] = v;
        if (d !== undefined) dec[key] = d;
        else if (spec && typeof spec === "object" && spec.decimals !== undefined) dec[key] = spec.decimals;
      }
      if (!where.every((w) => evaluate(w, scope))) continue;

      const type = kindOf(tpl);
      const base = { tpl, seed, scope, dec, type, d: 0, ver };

      if (type === "statements") {
        const truth = tpl.statements.map((st) => !!evaluate(st.truth, scope));
        if (!truth.some(Boolean)) continue;
        const answer = truth.map((b, i) => (b ? String(i + 1) : "")).join("");
        const all = subsetKeys(tpl.statements.length);
        const byLen = (a, b) => a.length - b.length || a.localeCompare(b);
        if (!tpl.lures) return { ...base, answer, choices: keyChoices(answer, all, rng, byLen) };
        // lures: yanılgılı öğrencinin her yargıya vereceği doğru/yanlış kararları; doğru cevaptan farklı olmalı ve mutlaka şık olarak çıkar
        const lures = tpl.lures.map((lu) => lu.map((e, i) => (evaluate(e, scope) ? String(i + 1) : "")).join(""));
        if (lures.some((k) => k === answer || k === "")) continue;
        return { ...base, answer, choices: keyChoices(answer, all, rng, byLen, lures) };
      }

      if (type === "order") {
        const labels = Object.keys(tpl.items);
        const vals = labels.map((l) => evaluate(tpl.items[l], scope));
        if (vals.some((v) => !Number.isFinite(v))) continue;
        const answer = orderKey(labels, vals);
        if (!tpl.lures) return { ...base, answer, choices: keyChoices(answer, weakOrders(labels), rng) };
        // lures: yanılgıya dayalı sıralamalar; doğru cevaptan farklı olmalı ve mutlaka şık olarak çıkar
        const lures = tpl.lures.map((lu) => orderKey(labels, labels.map((l) => evaluate(lu[l], scope))));
        if (lures.some((k) => k === answer)) continue;
        return { ...base, answer, choices: keyChoices(answer, weakOrders(labels), rng, null, lures) };
      }

      if (type === "yazili") {
        let bad = false;
        const parts = tpl.parts.map((pt) => {
          if (pt.kind === "number") {
            const a = evaluate(pt.answer, scope);
            if (!Number.isFinite(a) || (pt.kesir && !fracParts(a, 1000))) bad = true;
            return { kind: "number", answer: a, d: pt.decimals ?? (pt.kesir ? 6 : Number.isInteger(round(a, 6)) ? 0 : 2), kesir: !!pt.kesir };
          }
          if (pt.kind === "select") {
            if (pt.change) {
              const b = evaluate(pt.change.before, scope), a = evaluate(pt.change.after, scope);
              return { kind: "select", answer: near(a, b) ? 2 : a > b ? 0 : 1, change: true };
            }
            const k = Math.round(evaluate(pt.answer, scope)) - 1;
            if (!(k >= 0 && k < pt.options.length)) bad = true;
            return { kind: "select", answer: k };
          }
          return { kind: "text" };
        });
        if (bad) continue;
        return { ...base, parts, answer: null };
      }

      if (type === "kavram") {
        const vi0 = Math.floor(rng() * nBank), vi = forcedVariant ?? vi0;
        const b = bankVariant(tpl.bank[vi], ver);
        const n = CONFIG.choiceCount ?? 5;
        const wrong = shuffle(b.wrong.slice(), rng).slice(0, n - 1);
        const choices = shuffle([{ t: b.right, correct: true }, ...wrong.map((t) => ({ t, correct: false }))], rng);
        return { ...base, variant: vi, answer: "v" + vi, choices };
      }

      if (type === "ifade") {
        // Seçenekler x'e bağlı ifadelerdir: doğru seçenek her yanlıştan en az bir denemede farklı değer vermeli
        // ve ekranda hepsi farklı yazılmalı (aynı ifadenin başka yazılışı çeldirici olamaz).
        const n = CONFIG.choiceCount ?? 5;
        const XS = [-2, -1, 0.5, 1, 2, 3, 7];
        const val = (o) => XS.map((x) => evaluate(o.f, Object.assign({}, scope, { x })));
        const vals = tpl.ifade.map(val);
        if (vals.some((v) => v.some((y) => !Number.isFinite(y)))) continue;
        const same = (a, b) => a.every((y, i) => near(y, b[i]));
        const ok = [0];
        for (const i of shuffle(tpl.ifade.map((_, i) => i).slice(1), rng)) {
          if (ok.length >= n) break;
          if (ok.some((j) => same(vals[i], vals[j]))) continue;
          ok.push(i);
        }
        if (ok.length < n) continue;
        const choices = shuffle(ok.map((i) => ({ t: tpl.ifade[i].t, e: i, correct: i === 0 })), rng);
        const shown = choices.map((c) => LANGS.map((l) => fill(localized(c.t, l), { scope, dec }, l)).join("|"));
        if (new Set(shown).size !== shown.length) continue;
        return { ...base, answer: "e0", choices };
      }

      if (type === "changes") {
        const outs = tpl.changes.map((c) => {
          const b = evaluate(c.before, scope), a = evaluate(c.after, scope);
          return near(a, b) ? "same" : a > b ? "up" : "down";
        });
        const answer = outs.join(",");
        return { ...base, answer, choices: keyChoices(answer, changeKeys(tpl.changes.length), rng) };
      }

      const answer = evaluate(tpl.answer, scope);
      if (!Number.isFinite(answer)) continue;
      if (tpl.kesir && !fracParts(answer, 1000)) continue;
      const d = tpl.decimals ?? (tpl.kesir ? 6 : Number.isInteger(round(answer, 6)) ? 0 : 2);
      let choices = null;
      if (type === "mc") choices = buildChoices(tpl, scope, answer, d, rng, ver);
      return { ...base, answer, d, choices };
    }
    throw new Error(`${maxTries} denemede 'where' koşullarını sağlayan sayı bulunamadı`);
  }

  function kindOf(tpl) {
    if (tpl.type) return tpl.type;
    if (tpl.statements) return "statements";
    if (tpl.items) return "order";
    if (tpl.changes) return "changes";
    if (tpl.parts) return "yazili";
    if (tpl.bank) return "kavram";
    if (tpl.ifade) return "ifade";
    return CONFIG.defaultType || "mc";
  }

  function levelOf(tpl) {
    return tpl.level || 1;
  }

  // "1", "2", "12", "123" ... → I, II, I ve II, I, II ve III ...
  function subsetKeys(n) {
    const out = [];
    for (let mask = 1; mask < 1 << n; mask++) {
      let k = "";
      for (let i = 0; i < n; i++) if (mask & (1 << i)) k += String(i + 1);
      out.push(k);
    }
    return out;
  }

  // Değerlere göre sıralama anahtarı: "K > L = M" gibi (eşitler "=" ile)
  function orderKey(labels, vals) {
    const idx = labels.map((_, i) => i).sort((a, b) => vals[b] - vals[a] || a - b);
    const groups = [];
    for (const i of idx) {
      const g = groups[groups.length - 1];
      if (g && near(vals[g[0]], vals[i])) g.push(i);
      else groups.push([i]);
    }
    return groups.map((g) => g.sort((a, b) => a - b).map((i) => labels[i]).join(" = ")).join(" > ");
  }

  // Eşitliklere izin veren tüm sıralamalar: "K > L = M" gibi
  function weakOrders(labels) {
    const res = [];
    const pos = (x) => labels.indexOf(x);
    (function rec(rest, acc) {
      if (!rest.length) {
        res.push(acc.map((g) => g.slice().sort((a, b) => pos(a) - pos(b)).join(" = ")).join(" > "));
        return;
      }
      for (let mask = 1; mask < 1 << rest.length; mask++) {
        const g = rest.filter((_, i) => mask & (1 << i));
        const r = rest.filter((_, i) => !(mask & (1 << i)));
        rec(r, acc.concat([g]));
      }
    })(labels.slice(), []);
    return res;
  }

  function changeKeys(n) {
    let keys = [[]];
    for (let i = 0; i < n; i++) keys = keys.flatMap((k) => ["up", "down", "same"].map((o) => k.concat(o)));
    return keys.map((k) => k.join(","));
  }

  // Doğru anahtar + rastgele seçilmiş yanlış anahtarlar
  function keyChoices(correct, all, rng, sortFn, must) {
    const n = CONFIG.choiceCount ?? 5;
    const forced = must ? [...new Set(must)].filter((k) => k !== correct).slice(0, n - 1) : [];
    const others = forced.concat(shuffle(all.filter((k) => k !== correct && !forced.includes(k)), rng).slice(0, n - 1 - forced.length));
    let list = [correct, ...others];
    list = sortFn ? list.sort(sortFn) : shuffle(list, rng);
    return list.map((k) => ({ k, correct: k === correct }));
  }

  // Cevaba ya da başka bir şıkka %4'ten yakın düşen dolgu şıkkı (opts[from] ve sonrası) uzağa taşır; ör. 1641 nm ↔ 1640 nm.
  // Rastgele sayı tüketmez: diğer şıklar, sıra ve doğru harf aynı kalır (#293).
  // Yazarın çeldiricisi yalnız cevap yuvarlanmışsa ve fark %1'den küçükse taşınır (ör. 22,9 ↔ 23; #354): öğrencinin ara
  // yuvarlaması yanlış şıkka düşebilir. Yakınlık bilerekse kalıba yakinCeldirici: true yazılır.
  const MIN_GAP = 0.04, NEAR_AUTHOR = 0.01;
  function spreadFillers(opts, from, key, keepSign, unit, rounded) {
    const a = opts[0], gap = Math.abs(a) * MIN_GAP;
    if (gap <= unit) return; // en küçük basamak farkı zaten yeterince büyük
    const clear = (v, i) => keepSign(v) && opts.every((o, j) => j === i || Math.abs(o - v) >= gap - unit * 1e-6);
    for (let i = 1; i < opts.length; i++) {
      if (i < from ? !rounded || Math.abs(opts[i] - a) >= Math.abs(a) * NEAR_AUTHOR : clear(opts[i], i)) continue;
      const side = opts[i] < a ? -1 : 1, start = Math.max(Math.abs(opts[i] - a), gap);
      for (let k = 0; k < 60; k++) {
        const dist = start + (gap * k) / 2;
        const v = [side, -side].map((s) => key(a + s * dist)).find((x) => clear(x, i));
        if (v !== undefined) { opts[i] = v; break; }
      }
    }
  }

  function buildChoices(tpl, scope, answer, d, rng, ver) {
    const n = tpl.choices ?? CONFIG.choiceCount ?? 5;
    const key = (x) => round(x, d);
    const opts = [key(answer)];
    const seen = new Set(opts);
    const keepSign = answer > 0 ? (v) => v > 0 : answer < 0 ? (v) => v < 0 : () => true;

    for (const ex of tpl.distractors || []) {
      if (opts.length >= n) break;
      const v = key(evaluate(ex, scope));
      // celdiriciIsaret (yalnız yeni kalıplar): cevapla aynı işaretli olmayan (yuvarlama artığı 0, ters işaret) çeldirici
      // alınmaz; bilinçli "0" çeldirici ifadesi korunur.
      if ((tpl.celdiriciIsaret || (tpl.base && tpl.base.celdiriciIsaret)) && !keepSign(v) && String(ex).trim() !== "0") continue;
      if (tpl.kesir && !fracParts(v, 1000, 5e-7)) continue;
      if (Number.isFinite(v) && !seen.has(v)) { seen.add(v); opts.push(v); }
    }
    // Kesirli kalıp: eksik çeldiriciler cevabın paydasıyla komşu kesirlerden (ondalık artık çıkmaz)
    if (tpl.kesir) {
      const [p0, q0] = fracParts(answer, 1000) || [Math.round(answer), 1];
      for (let k = 1; opts.length < n && k < 400; k++) {
        const v = key((p0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2)) / q0);
        if (!keepSign(v) || seen.has(v)) continue;
        seen.add(v);
        opts.push(v);
      }
    }
    // Yeterli çeldirici yoksa doğru cevaba yakın değerler üret.
    const unit = Math.pow(10, -d);
    const nFixed = opts.length;
    for (let guard = 0; opts.length < n && guard < 400; guard++) {
      const spread = Math.max(unit, Math.abs(answer) * 0.25) * (1 + guard / 20);
      const v = key(answer + (rng() < 0.5 ? -1 : 1) * (unit + rng() * spread));
      if (!keepSign(v) || seen.has(v)) continue;
      seen.add(v);
      opts.push(v);
    }
    if (ver !== 1) {
      const rounded = !tpl.kesir && !(tpl.yakinCeldirici || (tpl.base && tpl.base.yakinCeldirici)) && Math.abs(answer - opts[0]) > 1e-9 * Math.max(1, Math.abs(answer));
      spreadFillers(opts, nFixed, key, keepSign, unit, rounded);
    }
    return shuffle(opts.map((v, i) => ({ v, correct: i === 0 })), rng);
  }

  // ---------------------------------------------------------------------------
  // Metin oluşturma
  //   {x}       → x değişkeni (kendi ondalık sayısıyla)
  //   {x:2}     → x, 2 ondalık
  //   {=a*b}    → hesaplanan ifade
  //   {=a/b:1}  → hesaplanan ifade, 1 ondalık
  // ---------------------------------------------------------------------------
  function fill(text, inst, lang, mark, plain) {
    const wrap = mark ? (s) => `<span class="v">${s}</span>` : (s) => s;
    // {if:koşul|doğruysa|yanlışsa} → koşula göre metin
    // (dallar içinde {x} gibi yer tutucular ve iç içe bir {if:…} kullanılabilir)
    const IF = /\{if:([^{}|]+)\|((?:[^{}|]|\{[^{}]*\})*)\|((?:[^{}|]|\{[^{}]*\})*)\}/g;
    for (let k = 0; k < 4 && text.includes("{if:"); k++) text = text.replace(IF, (m, c, a, b) => (evaluate(c, inst.scope) ? a : b));
    // {poly:a,b,c} → a·x² + b·x + c düzgün işaretlerle ("2x² − x + 3"; 0 terim yazılmaz, 1 katsayı gizlenir)
    text = text.replace(/\{poly:([^{}]+)\}/g, (m, body) => wrap(polyString(body.split(",").map((e) => evaluate(e, inst.scope)), lang)));
    const out = text.replace(/\{(=)?\s*([^{}]+?)\s*(?::(\d+|k))?\}/g, (m, eq, body, dd) => {
      // {=a/b:k} → sadeleştirilmiş kesir (3/4)
      if (dd === "k") return wrap(fracString(eq ? evaluate(body, inst.scope) : inst.scope[body], lang));
      let v, d = dd !== undefined ? Number(dd) : undefined;
      if (eq) v = evaluate(body, inst.scope);
      else {
        if (!Object.prototype.hasOwnProperty.call(inst.scope, body)) throw new Error(`Metinde tanımsız değişken: {${body}}`);
        v = inst.scope[body];
        if (d === undefined) d = inst.dec[body];
      }
      if (v instanceof NameRef) return wrap((NAMES[lang] || NAMES.tr)[v.i]);
      // Sıfırdan farklı küçük değer "0" diye yazılmasın (ör. 8 μT = 0,000008 T); v1 metni dondurulmuş, değişmez
      if (inst.ver !== 1 && typeof v === "number" && Math.abs(v) > 1e-10 && round(v, d ?? 4) === 0) {
        v = Number(v.toPrecision(3));
        d = Math.min(12, 2 - Math.floor(Math.log10(Math.abs(v))));
      }
      return wrap(formatNum(v, d, lang));
    }).replace(NBSP_UNIT, "$1\u00A0").replace(NBSP_TRIG, "$1\u00A0");
    return inst.ver === 1 || plain ? out : scripts(out);
  }
  // Düz yazılmış alt/üst simgeler (x_son, d_{su}, 2^3, 2^(n−1)) <sub>/<sup> olur; HTML etiketlerinin içine dokunmaz.
  const SUB_RE = /(?<=[\p{L}\p{N})])_(?:\{([^{}<>]+)\}|([\p{L}\d]+))/gu;
  const SUP_RE = /(?<=[\p{L}\p{N})])\^(?:\{([^{}<>]+)\}|\(([^()<>]+)\)|([−-]?[\p{L}\d]+))/gu;
  function scripts(html) {
    if (!/[_^]/.test(html)) return html;
    return html.split(/(<[^>]*>)/).map((x, i) => (i % 2 ? x : x
      .replace(SUB_RE, (m, a, b) => `<sub>${a || b}</sub>`)
      .replace(SUP_RE, (m, a, b, c) => `<sup>${a || b || c}</sup>`))).join("");
  }
  // Sayı ile birimi (20 m/s) ve "sin 30°" gibi ifadeleri aynı satırda tutar (dar ekranda
  // "20" bir satırda, "m/s" alt satırda kalmasın). Yalnızca görünümü etkiler.
  const UNITS = "m/s²|m/s|km/sa|km/h|g/cm³|kg/m³|cm³|cm²|mm²|m²|m³|kWh|kPa|cmHg|μC|μF|μJ|N·m|°C|kHz|Hz|km|cm|mm|nm|pm|kg|kJ|kW|eV|cal|mol|lx|cd|Pa|Ω|m|s|N|g|J|W|V|A|T|C";
  const NBSP_UNIT = new RegExp("(\\d(?:</span>)?) (?=(?:" + UNITS + ")(?![\\p{L}\\d]))", "gu");
  const NBSP_TRIG = /(\b(?:sin|cos|tan)) (?=\d)/g;

  function localized(field, lang) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[lang] ?? field.tr ?? "";
  }

  // Şekil: şablondaki figure(v, f) fonksiyonu SVG döndürür (bkz. figures.js).
  function figure(inst, lang) {
    if (typeof inst.tpl.figure !== "function" || !root.QB_FIG) return "";
    const f = Object.create(root.QB_FIG);
    f.lang = lang;
    f.dimHalo = inst.ver !== 1; // v2: ölçü etiketleri halo'lu (v1 şekli birebir kalır)
    f.n = (x, d) => formatNum(x, d, lang);
    f.$ = (key, d) => {
      const v = inst.scope[key];
      if (v instanceof NameRef) return (NAMES[lang] || NAMES.tr)[v.i];
      return formatNum(v, d ?? inst.dec[key], lang);
    };
    f.t = (field) => localized(field, lang);
    f.et = (tr, en, de) => (f.dimHalo ? localized({ tr, en, de }, lang) : tr); // şekil etiketi: v2'de üç dilde, v1'de eskisi gibi Türkçe
    let svg = String(inst.tpl.figure(inst.scope, f));
    // Şekil yazısındaki "2^4", "2^x" → 2⁴, 2ˣ (yalnız v2)
    if (inst.ver !== 1) svg = svg.replace(/\^([\dxnt−]+)(?=[^<>]*<\/)/g, (m, u) => [...u].map((k) => "⁰¹²³⁴⁵⁶⁷⁸⁹ˣⁿᵗ⁻"["0123456789xnt−".indexOf(k)]).join(""));
    // Ekran okuyucular için ad: şekildeki yazılar (ör. "F = 10 N, 37°") — role="img" içeriği okunmaz
    if (/^<svg\b/.test(svg) && !/^<svg[^>]*aria-label=/.test(svg)) {
      const words = [...svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim()).filter(Boolean);
      const name = (FIG_NAME[lang] || FIG_NAME.tr) + (words.length ? ": " + words.join(", ") : "");
      svg = svg.replace(/^<svg\b/, `<svg aria-label="${name.replace(/"/g, "&quot;")}"`);
    }
    return svg;
  }
  const FIG_NAME = { tr: "Soruya ait şekil", en: "Figure for the question", de: "Abbildung zur Aufgabe" };

  // Sorunun parçaları (HTML): metin, şekil (SVG), yargılar ve soru cümlesi.
  // mark = true → değişken değerleri <span class="v"> ile işaretlenir (ana sayfa örneği).
  function renderParts(inst, lang, mark) {
    const tpl = inst.tpl;
    const ask = tpl.ask ? localized(tpl.ask, lang) : tpl.statements ? (LOC[lang] || LOC.tr).ask : "";
    return {
      stem: fill([localized(tpl.text, lang), inst.type === "kavram" ? localized(tpl.bank[inst.variant].q, lang) : ""].filter(Boolean).join(" "), inst, lang, mark),
      figure: figure(inst, lang),
      figureFirst: !!tpl.figureFirst,
      statements: (tpl.statements || []).map((st) => fill(localized(st.text, lang), inst, lang, mark)),
      ask: ask ? fill(ask, inst, lang, mark) : "",
    };
  }

  // Sorunun tam HTML'i
  function render(inst, lang, mark) {
    const p = renderParts(inst, lang, mark);
    let html = `<div class="q-stem">${p.stem}</div>`;
    if (p.figure) {
      const box = `<div class="q-fig">${p.figure}</div>`;
      html = p.figureFirst ? box + html : html + box;
    }
    if (p.statements.length) {
      html += `<ol class="q-stmts">${p.statements.map((st, i) =>
        `<li><span class="roman">${ROMAN[i]}.</span><span>${st}</span></li>`).join("")}</ol>`;
    }
    if (p.ask) html += `<p class="q-ask">${p.ask}</p>`;
    return html;
  }

  function stmtLabel(k, lang) {
    const L = LOC[lang] || LOC.tr;
    const r = [...k].map((d) => ROMAN[Number(d) - 1]);
    if (r.length === 1) return L.only.replace("{a}", r[0]);
    return r.slice(0, -1).join(L.sep) + L.and + r[r.length - 1];
  }

  function orderLabel(inst, k, html) {
    const sym = inst.tpl.symbol;
    const labels = Object.keys(inst.tpl.items);
    return k.split(" ").map((tok) => {
      if (labels.includes(tok)) return sym ? (html ? `${sym}<sub>${tok}</sub>` : `${sym}_${tok}`) : tok;
      return html ? esc(tok) : tok;
    }).join(" ");
  }

  // Şık metni (düz yazı) ve HTML hâli
  function choiceText(inst, i, lang) {
    const c = inst.choices[i];
    const L = LOC[lang] || LOC.tr;
    switch (inst.type) {
      case "statements": return stmtLabel(c.k, lang);
      case "order": return orderLabel(inst, c.k, false);
      case "changes": return c.k.split(",").map((o) => L[o]).join(" / ");
      case "kavram": case "ifade": return fill(localized(c.t, lang), inst, lang, false, true).replace(/<[^>]+>/g, "");
      default: return valueString(inst, c.v, lang);
    }
  }
  function choiceHtml(inst, i, lang) {
    const c = inst.choices[i];
    const L = LOC[lang] || LOC.tr;
    switch (inst.type) {
      case "order": return orderLabel(inst, c.k, true);
      case "changes": return `<span class="chg">${c.k.split(",").map((o) => `<span>${L[o]}</span>`).join("")}</span>`;
      case "kavram": case "ifade": return fill(localized(c.t, lang), inst, lang);
      default: return esc(choiceText(inst, i, lang));
    }
  }
  // --- Açık uçlu (yazılı) sorular -------------------------------------------------
  const PART_LETTERS = "abcdef";
  const CHANGE_KEYS = ["up", "down", "same"];

  function partPoints(tpl, i) {
    const pt = tpl.parts[i];
    if (pt.kind === "text") return pt.rubric.reduce((s, r) => s + (r.points ?? 1), 0);
    return pt.points ?? (pt.kind === "number" ? 2 : 1);
  }
  function maxPoints(inst) {
    if (inst.type !== "yazili") return 1;
    return inst.tpl.parts.reduce((s, _, i) => s + partPoints(inst.tpl, i), 0);
  }
  function partText(inst, i, lang, mark) {
    return fill(localized(inst.tpl.parts[i].text, lang), inst, lang, mark);
  }
  function partOptions(inst, i, lang) {
    const pt = inst.tpl.parts[i];
    if (pt.change) return CHANGE_KEYS.map((k) => (LOC[lang] || LOC.tr)[k]);
    return pt.options.map((o) => fill(localized(o, lang), inst, lang));
  }
  function partUnit(inst, i, lang) {
    return localized(inst.tpl.parts[i].unit, lang);
  }
  function partModel(inst, i, lang) {
    return fill(localized(inst.tpl.parts[i].model, lang), inst, lang);
  }
  function partRubric(inst, i, lang) {
    const pt = inst.tpl.parts[i];
    const list = pt.kind === "text" ? pt.rubric : pt.partial || [];
    return list.map((r) => ({ text: fill(localized(r.text, lang), inst, lang), points: r.points ?? 1 }));
  }
  // Çözüm metni (sayısal/seçmeli bölümler için isteğe bağlı 'solution'; açıklamada örnek cevap)
  function partSolution(inst, i, lang) {
    const pt = inst.tpl.parts[i];
    if (pt.kind === "text") return partModel(inst, i, lang);
    const sol = inst.tpl.steps || SOLUTIONS[inst.tpl.id];
    const src = pt.solution || (sol && sol.parts && sol.parts[i]);
    return src ? fill(localized(src, lang), inst, lang) : "";
  }

  // ---------------------------------------------------------------------------
  // Adım adım çözümler (questions/cozumler.js):
  //   QB.solve({ "şablon-id": { tr: ["1. adım", "2. adım", …], en: […], de: […] } })
  //   Yazılı şablonların maddeleri için: { parts: { 0: { tr, en, de }, … } }
  // Adımlarda soru metnindeki gibi {x}, {=ifade:ondalık} ve {if:koşul|…|…} kullanılabilir.
  // ---------------------------------------------------------------------------
  const SOLUTIONS = {};
  function solve(map) {
    for (const [id, sol] of Object.entries(map)) SOLUTIONS[id] = Object.assign(SOLUTIONS[id] || {}, sol);
  }
  function hasSteps(tpl) {
    const s = tpl.steps || SOLUTIONS[tpl.id];
    if (!(s && Array.isArray(s.tr) && s.tr.length) && Array.isArray(tpl.scenarios)) return tpl.scenarios.every((_, i) => hasSteps(scenarioTpl(tpl, i)));
    return !!(s && Array.isArray(s.tr) && s.tr.length);
  }
  // Doldurulmuş çözüm adımları (HTML dizisi); çözüm yoksa boş dizi
  function solutionSteps(inst, lang) {
    if (inst.error) return [];
    if (inst.type === "kavram") {
      const w = inst.tpl.bank[inst.variant].why;
      const v = (w && (w[lang] || w.tr)) || [];
      return [].concat(v).map((x) => fill(x, inst, lang));
    }
    const s = inst.tpl.steps || SOLUTIONS[inst.tpl.id];
    if (!s) return [];
    const list = (Array.isArray(s[lang]) && s[lang]) || s.tr || [];
    return list.map((x) => fill(x, inst, lang));
  }
  // MEB biçiminde alt madde numarası: 2. sorunun 3. maddesi → "2.3."
  function partLabel(qNo, i) {
    return `${qNo}.${i + 1}.`;
  }
  // Öğrenme çıktısı ve beceriler (yoksa null)
  function outcomeOf(tpl, lang) {
    const M = QB.MAARIF;
    if (!M || !tpl.outcome || !M.outcomes[tpl.outcome]) return null;
    const o = M.outcomes[tpl.outcome];
    const codes = tpl.beceri || o.beceri || [];
    return {
      code: tpl.outcome,
      text: `${tpl.outcome}. ${o[lang] || o.tr}`,
      skills: codes.map((c) => `${c}. ${(M.skills[c] && (M.skills[c][lang] || M.skills[c].tr)) || ""}`),
    };
  }
  /**
   * Sınavdaki açık uçlu bölümlerin puanlarını toplam 100 olacak biçimde tam sayılara dağıtır
   * (en büyük kalan yöntemi). Döndürür: her soru için bölüm puanları dizisi (yazılı değilse null).
   */
  function scale100(items) {
    const raw = [];
    items.forEach((inst, qi) => {
      if (!inst || inst.error || inst.type !== "yazili") return;
      inst.tpl.parts.forEach((_, i) => raw.push({ qi, i, p: partPoints(inst.tpl, i) }));
    });
    const out = items.map((inst) => (inst && !inst.error && inst.type === "yazili" ? inst.tpl.parts.map(() => 0) : null));
    const total = raw.reduce((s, r) => s + r.p, 0);
    if (!total) return out;
    let used = 0;
    // her bölüm en az 1 puan alır; bölüm sayısı 100'ü aşarsa bu mümkün olmadığından alt sınır 0'dır
    const least = raw.length <= 100 ? 1 : 0;
    const rest = raw.map((r) => {
      const exact = (100 * r.p) / total;
      const base = Math.max(least, Math.floor(exact));
      used += base;
      out[r.qi][r.i] = base;
      return { r, frac: exact - Math.floor(exact) };
    });
    rest.sort((a, b) => b.frac - a.frac);
    for (let k = 0; used < 100; k++) { const x = rest[k % rest.length].r; out[x.qi][x.i]++; used++; }
    for (let k = 0; used > 100 && k < rest.length * 100; k++) { const x = rest[rest.length - 1 - (k % rest.length)].r; if (out[x.qi][x.i] > least) { out[x.qi][x.i]--; used--; } }
    return out;
  }
  /**
   * 100 üzerinden sınav puanı (yalnız açık uçlu sorular): her bölümün aldığı oran × tablodaki puanı.
   * Döndürür { total, perQ }: total 0–100 arası tam sayı, perQ her sorunun 0,5'e yuvarlanmış puanı.
   */
  function score100(items, responses) {
    const sc = scale100(items);
    let p = 0;
    const perQ = items.map((inst, qi) => {
      if (!sc[qi]) return null;
      const q = partScores(inst, responses[qi]).reduce((a, v, i) => a + (v / partPoints(inst.tpl, i)) * sc[qi][i], 0);
      p += q;
      return Math.round(q * 2) / 2;
    });
    return { total: Math.max(0, Math.min(100, Math.round(p + 1e-9))), perQ, scale: sc };
  }
  // Bir bölümün doğru cevabı (düz yazı)
  function partAnswer(inst, i, lang) {
    const p = inst.parts[i];
    if (p.kind === "number") {
      const u = partUnit(inst, i, lang);
      return (p.kesir ? fracString(p.answer, lang) : formatNum(p.answer, p.d, lang)) + (u ? " " + u : "");
    }
    if (p.kind === "select") return partOptions(inst, i, lang)[p.answer];
    return partModel(inst, i, lang).replace(/<[^>]+>/g, "");
  }
  // Öğrencinin cevabı: { p: [bölüm cevapları], s: { "2": [true, false] } } (s: rubrikte işaretlenen ölçütler)
  function partScores(inst, resp) {
    const r = resp && typeof resp === "object" ? resp : {};
    const given = r.p || [];
    return inst.tpl.parts.map((pt, i) => {
      const p = inst.parts[i];
      if (p.kind === "number") {
        const max = partPoints(inst.tpl, i);
        const g = gradeNumber(given[i], p.answer, p.d, { tol: pt.tolerance, unit: pt.unit });
        if (g.f >= 1) return max;
        // sonuç yanlışsa: otomatik kısmi puan (tek hata → yarısı) ile işaretlenen kısmi puan
        // ölçütlerinden (ör. formül doğru yazılmış) büyüğü; ikisi toplanmaz
        const ticks = (r.s && r.s[String(i)]) || [];
        const ticked = (pt.partial || []).reduce((s, rb, j) => s + (ticks[j] ? (rb.points ?? 1) : 0), 0);
        return Math.min(max, Math.max(g.f * max, ticked));
      }
      if (p.kind === "select") return given[i] !== null && given[i] !== undefined && Number(given[i]) === p.answer ? partPoints(inst.tpl, i) : 0;
      const ticks = (r.s && r.s[String(i)]) || [];
      return pt.rubric.reduce((s, rb, j) => s + (ticks[j] ? (rb.points ?? 1) : 0), 0);
    });
  }
  function pointsOf(inst, resp) {
    if (inst.type !== "yazili") return isCorrect(inst, resp) ? 1 : 0;
    return partScores(inst, resp).reduce((a, b) => a + b, 0);
  }
  function hasTextParts(inst) {
    return inst.type === "yazili" && inst.tpl.parts.some((p) => p.kind === "text");
  }
  // Soru biçimi: test (seçmeli) ya da açık uçlu
  function formatOf(tpl) {
    const k = kindOf(tpl);
    return k === "yazili" || k === "open" ? "acik" : "test";
  }

  // "Artar / Azalır" sorularında şıkların üstündeki sütun başlıkları
  function choiceHeader(inst, lang) {
    if (inst.type !== "changes") return "";
    return `<span class="chg">${inst.tpl.changes.map((c) => `<span>${localized(c.label, lang)}</span>`).join("")}</span>`;
  }

  function unitFor(inst, lang) {
    return localized(inst.tpl.unit, lang);
  }

  function valueString(inst, v, lang) {
    const u = unitFor(inst, lang);
    return (inst.tpl.kesir ? fracString(v, lang) : formatNum(v, inst.d, lang)) + (u ? " " + u : "");
  }

  const LETTERS = "ABCDEFGHIJ";

  function answerString(inst, lang) {
    if (inst.type === "yazili") {
      return inst.parts.map((p, i) => `(${i + 1}) ${p.kind === "text" ? "…" : partAnswer(inst, i, lang)}`).join("  ");
    }
    if (inst.choices) {
      const i = inst.choices.findIndex((c) => c.correct);
      return `${LETTERS[i]}) ${choiceText(inst, i, lang)}`;
    }
    return valueString(inst, inst.answer, lang);
  }

  // ---------------------------------------------------------------------------
  // Sınav oluşturma ve cevap kontrolü
  // ---------------------------------------------------------------------------
  function examSeed(student, code) {
    return normalize(student) + "|" + normalize(code);
  }

  // config.js'teki activeSubjects listesine göre kullanımda olan şablonlar.
  function active() {
    const subs = CONFIG.activeSubjects;
    // ornek: true → questions/ornekler.js'teki yazım örnekleri; ders açık olsa da sitede çıkmaz
    return subs && subs.length ? templates.filter((t) => subs.includes(t.subject) && !t.ornek) : templates.filter((t) => !t.ornek);
  }

  function topicOf(t) {
    return t.topic || t.subject || "";
  }

  /**
   * Geçmişten kalıp istatistiği: id → { seen, wrong, open }
   * open: kalıbın en son çözümü yanlış (henüz düzeltilmemiş yanlış)
   */
  function practiceStats(history) {
    const st = {};
    const list = (history || []).slice().sort((a, b) => String(a.at || "").localeCompare(String(b.at || "")));
    for (const a of list) {
      // Aynı kalıp bir sınavda birden çok kez geçebilir: biri bile yanlışsa düzeltilmemiş sayılır
      const allOk = {};
      (a.ids || []).forEach((id, i) => {
        const s = (st[id] = st[id] || { seen: 0, wrong: 0, open: false });
        s.seen++;
        const ok = !!(a.ok && a.ok[i]);
        if (!ok) s.wrong++;
        allOk[id] = (allOk[id] ?? true) && ok;
      });
      for (const id of Object.keys(allOk)) st[id].open = !allOk[id];
    }
    return st;
  }
  // Düzeltilmemiş yanlış kalıplar (en çok yanlış yapılan önce)
  function mistakeIds(history, topics) {
    const st = practiceStats(history);
    return Object.keys(st)
      .filter((id) => st[id].open && active().some((t) => t.id === id && (!topics || !topics.length || topics.includes(topicOf(t)))))
      .sort((a, b) => st[b].wrong - st[a].wrong);
  }

  /**
   * ids: yalnızca bu kalıplar (yanlışları tekrar çözme)
   * seen: id → kaç kez görüldüğü; verilirse en az görülen kalıplar önce gelir
   * (aynı kalıpların sürekli çıkmasını önler). Verilmezse seçim yalnızca sınav
   * koduna bağlıdır: öğretmenin sınavında herkes aynı kalıpları görür.
   */
  // Sınıf / sınav grupları: 9, 10, 11, 12 → o sınıfın soruları;
  // TYT → 9–10. sınıf konularından çoktan seçmeli; AYT → 11–12. sınıf konularından çoktan seçmeli.
  // 2026–27: 9, 10 ve 11. sınıflar Maarif programını, 12. sınıf ve YKS 2027 adayları eski (2018)
  // programı izler. Şablonun 'grade' alanı eski programdaki sınıfıdır (TYT/AYT ayrımı buna göre);
  // Maarif'teki sınıfı questions/_mufredat.js'te verilir (0 = Maarif programında yok, yalnız TYT/AYT).
  const GROUPS = ["9", "10", "11", "12", "tyt", "ayt"];
  const CURRICULUM = {};
  function curriculum(map) { Object.assign(CURRICULUM, map); }
  function maarifGrade(tpl) {
    return Object.prototype.hasOwnProperty.call(CURRICULUM, tpl.id) ? CURRICULUM[tpl.id] : Number(tpl.grade) || 0;
  }
  function inGroup(tpl, g) {
    if (!g) return true;
    const gr = Number(tpl.grade);
    if (g === "tyt") return (gr === 9 || gr === 10) && formatOf(tpl) === "test";
    if (g === "ayt") return gr >= 11 && formatOf(tpl) === "test";
    if (g === "12") return maarifGrade(tpl) === 12 || gr === 12;
    return maarifGrade(tpl) === Number(g);
  }
  // Dersler (config.js activeSubjects; boşsa yalnız fizik). Sayfa seçili dersi setSubject ile verir;
  // poolFor(g) yalnız o dersin kalıplarını, poolFor(g, "*") bütün dersleri döndürür.
  // Ders verilmeyen buildExam seçili dersle (varsayılan fizik) kurulur: dersiz eski bağlantılar birebir aynı kalır.
  const SUBJECTS = (CONFIG.activeSubjects && CONFIG.activeSubjects.length ? CONFIG.activeSubjects : ["fizik"]).slice();
  let SUBJECT = SUBJECTS[0];
  function setSubject(s) { if (SUBJECTS.includes(s)) SUBJECT = s; return SUBJECT; }
  function subject() { return SUBJECT; }
  function poolFor(g, s) {
    const sub = s === undefined ? SUBJECT : s;
    return active().filter((t) => inGroup(t, g) && (sub === "*" || !sub || t.subject === sub));
  }

  const NO_REPEAT_MAX = 12;
  // ver: içerik sürümü (yoksa en yenisi). Eski (v1) bağlantı/anahtar/kayıt için ver: 1.
  function buildExam(opt) {
    const ver = verArg(opt && opt.ver);
    opt = Object.assign({}, opt, { subjects: opt && opt.subjects && opt.subjects.length ? opt.subjects : [SUBJECT] });
    return ver === 1 ? buildExamV1(opt) : buildExamV2(opt, ver);
  }

  // v1: canlı sitenin 4 Aralık 2026 (ad6e2be) kuralları birebir; değiştirme (tools/uyum.js denetler).
  function buildExamV1({ student, code, count, subjects, topics, levels, formats, ids, seen, salt, group }) {
    const seed = examSeed(student, code);
    let pool = ids
      ? ids.map((id) => active().find((t) => t.id === id)).filter(Boolean)
      : poolFor(group, "*").filter((t) =>
        inVersion(t, 1) &&
        (!subjects || !subjects.length || subjects.includes(t.subject)) &&
        (!topics || !topics.length || topics.includes(topicOf(t))) &&
        (!levels || !levels.length || levels.includes(levelOf(t))) &&
        (!formats || !formats.length || formats.includes(formatOf(t))));
    if (!ids) pool = shuffle(pool, makeRng("pick", normalize(code), salt || ""));
    if (seen && !ids) {
      // en az görülen önce; eşitlikte karışık sıra korunur
      pool = pool.map((t, i) => [t, i]).sort((a, b) => (seen[a[0].id] || 0) - (seen[b[0].id] || 0) || a[1] - b[1]).map((x) => x[0]);
    }
    if (count) pool = pool.slice(0, count);
    let slots = pool.map((t) => [t, 0]);
    const cache = new Map();
    const variant = (tpl, k) => {
      if (!cache.has(tpl.id)) cache.set(tpl.id, variantMaker(tpl, seed, 1));
      return cache.get(tpl.id)(k);
    };
    if (count && count > NO_REPEAT_MAX && pool.length && pool.length < count) {
      const used = new Map(pool.map((t) => [t.id, 0]));
      let live = pool.filter((t) => { try { variant(t, 0); return true; } catch { return false; } });
      while (slots.length < count && live.length) {
        live = live.filter((t) => {
          if (slots.length >= count) return true;
          const k = used.get(t.id) + 1;
          try { variant(t, k); } catch { return false; } // bu kalıptan farklı soru kalmadı
          used.set(t.id, k);
          slots.push([t, k]);
          return true;
        });
      }
    }
    // Kolaydan zora doğru sırala (aynı seviyede seçim sırası korunur).
    slots = slots.map((s, i) => [s, i]).sort((a, b) => levelOf(a[0][0]) - levelOf(b[0][0]) || a[1] - b[1]).map((x) => x[0]);
    const items = slots.map(([tpl, k]) => {
      try { return variant(tpl, k); }
      catch (e) { return { tpl, seed, error: e.message }; }
    });
    items.info = { requested: count || pool.length, distinct: pool.length, repeated: slots.length > pool.length, ver: 1 };
    return items;
  }

  function buildExamV2({ student, code, count, subjects, topics, levels, formats, ids, seen, salt, group }, ver) {
    const seed = examSeed(student, code);
    const fits = (t, lv) =>
      inVersion(t, ver) &&
      (!subjects || !subjects.length || subjects.includes(t.subject)) &&
      (!topics || !topics.length || topics.includes(topicOf(t))) &&
      (!lv || !levels || !levels.length || levels.includes(levelOf(t))) &&
      (!formats || !formats.length || formats.includes(formatOf(t)));
    const bySeen = (list) => list.map((t, i) => [t, i]).sort((a, b) => (seen[a[0].id] || 0) - (seen[b[0].id] || 0) || a[1] - b[1]).map((x) => x[0]);
    let pool = ids
      ? ids.map((id) => active().find((t) => t.id === id)).filter(Boolean)
      : poolFor(group, "*").filter((t) => fits(t, true));
    // Aynı 'aile' alanına sahip kalıplardan (aynı düzeneğin kolay/orta/zor sürümleri) bir testte yalnız biri girer (yalnız v2).
    const oneOfFamily = (list, taken = new Set()) => list.filter((t) => { if (!t.aile) return true; if (taken.has(t.aile)) return false; taken.add(t.aile); return true; });
    if (!ids) pool = shuffle(pool, makeRng("pick", normalize(code), salt || ""));
    // en az görülen önce; eşitlikte karışık sıra korunur
    if (seen && !ids) pool = bySeen(pool);
    const families = new Set();
    if (!ids) pool = oneOfFamily(pool, families);
    if (count) pool = pool.slice(0, count);
    const long = count && count > NO_REPEAT_MAX && pool.length && pool.length < count;
    // Uzun testte havuz yetmiyorsa kalıp tekrarından önce aynı konunun diğer zorluklarındaki
    // kullanılmamış kalıplar eklenir (kolaydan zora sıralamada yerini alır).
    let widened = 0;
    if (long && !ids && levels && levels.length) {
      let extra = poolFor(group, "*").filter((t) => fits(t, false) && !levels.includes(levelOf(t)));
      extra = shuffle(extra, makeRng("pick", normalize(code), salt || "", "diger-zorluk"));
      if (seen) extra = bySeen(extra);
      pool.forEach((t) => t.aile && families.add(t.aile));
      extra = oneOfFamily(extra, families).slice(0, count - pool.length);
      widened = extra.length;
      pool = pool.concat(extra);
    }
    // Havuz istenen sayıdan küçükse aynı kalıplar farklı kurgu/sayılarla (farklı tohumla) tekrar
    // kullanılır: [şablon, kaçıncı kullanım]. İlk kullanım (0) her zaman eski tohumu kullanır.
    let slots = pool.map((t) => [t, 0]);
    const cache = new Map();
    const variant = (tpl, k) => {
      if (!cache.has(tpl.id)) cache.set(tpl.id, variantMaker(tpl, seed, ver));
      return cache.get(tpl.id)(k);
    };
    // En çok NO_REPEAT_MAX soruluk testte aynı kalıp hiç tekrar edilmez (kullanıcı isteği); havuz küçükse
    // daha az soru gelir ve arayüz bunu bildirir. Daha uzun testlerde kalıplar tekrar edilir:
    // önce kullanılmamış kurgusu kalan kalıplar (her tekrar yeni kurgu), sonra tümü sırayla.
    if (count && count > NO_REPEAT_MAX && pool.length && pool.length < count) {
      const used = new Map(pool.map((t) => [t.id, 0]));
      let live = pool.filter((t) => { try { variant(t, 0); return true; } catch { return false; } });
      const more = (t) => {
        const k = used.get(t.id) + 1;
        try { variant(t, k); } catch { live = live.filter((x) => x !== t); return false; } // bu kalıptan farklı soru kalmadı
        used.set(t.id, k);
        slots.push([t, k]);
        return true;
      };
      // Yeni kurgu önce seçilen zorluktaki kalıplardan, sonra diğer zorluktan eklenenlerden
      for (const tier of [pool.slice(0, pool.length - widened), pool.slice(pool.length - widened)]) {
        let fresh = tier.filter((t) => live.includes(t) && kurguCount(t) > 1);
        while (slots.length < count && fresh.length) {
          fresh = fresh.filter((t) => slots.length >= count || (used.get(t.id) + 1 < kurguCount(t) && more(t)));
        }
      }
      // Kurgular bitince en az kullanılan kalıp önce (eşitlikte seçim sırası): kurgusu bol kalıp,
      // diğerleri aynı sayıya gelmeden kurgu tekrarına düşmez. Kurgusuz havuzda eski sıra aynen korunur.
      while (slots.length < count && live.length) {
        let best = live[0];
        for (const t of live) if (used.get(t.id) < used.get(best.id)) best = t;
        more(best);
      }
    }
    slots = spread(slots);
    const items = slots.map(([tpl, k]) => {
      try { return variant(tpl, k); }
      catch (e) { return { tpl, seed, error: e.message }; }
    });
    // Arayüz için: kaç soru istendi, kaç farklı kalıp vardı (JSON'a girmez)
    items.info = { requested: count || pool.length, distinct: pool.length, repeated: slots.length > pool.length, widened, ver };
    return items;
  }

  // Kolaydan zora sıralar (aynı seviyede seçim sırası korunur). Tekrar eden kalıbın kopyaları
  // seviye içinde olabildiğince aralıklı yerleşir (adım planlaması: kopya sayısı c olan kalıp
  // ~1/c aralıkla gelir; arka arkaya aynı kalıp yalnız kaçınılmazsa). Bir kalıbın kopyaları
  // k = 0, 1, 2 … sırasıyla çıkar (rebuildExam aynı sırayı kurar).
  function spread(slots) {
    const out = [];
    const levelsUsed = [...new Set(slots.map(([t]) => levelOf(t)))].sort((a, b) => a - b);
    for (const lv of levelsUsed) {
      const groups = [];
      const byId = new Map();
      for (const s of slots) {
        if (levelOf(s[0]) !== lv) continue;
        let g = byId.get(s[0].id);
        if (!g) { g = { list: [], first: groups.length, last: -Infinity }; byId.set(s[0].id, g); groups.push(g); }
        g.list.push(s);
      }
      for (const g of groups) { g.list.sort((a, b) => a[1] - b[1]); g.stride = 1 / g.list.length; g.pass = g.stride / 2; g.next = 0; }
      const total = groups.reduce((n, g) => n + g.list.length, 0);
      let prev = null;
      for (let pos = 0; pos < total; pos++) {
        const cand = groups.filter((g) => g.next < g.list.length);
        cand.sort((a, b) => a.pass - b.pass || a.last - b.last || a.first - b.first);
        let g = cand[0];
        if (g === prev && cand.length > 1) g = cand[1];
        // Kalan kopyası, kalan yerin yarısına dayanan kalıp şimdi gelmezse sonda arka arkaya düşer
        const left = total - pos;
        const urgent = cand.filter((c) => c !== prev && 2 * (c.list.length - c.next) > left - 1);
        if (urgent.length) g = urgent.reduce((a, c) => (c.list.length - c.next > a.list.length - a.next ? c : a));
        out.push(g.list[g.next++]);
        g.pass += g.stride;
        g.last = pos;
        prev = g;
      }
    }
    return out;
  }

  // Aynı kalıbın k. farklı sürümü (k = 0 → generate(tpl, seed), eski sınavlarla aynı).
  // Sonrakiler seed~1, seed~2 … tohumlarıyla, metni öncekilerden farklı olanlar arasından seçilir;
  // böylece aynı (şablon, tohum, k) her zaman aynı soruyu verir (öğretmen anahtarı, Hesabım).
  const VARIANT_TRIES = 40;
  // Kurgulu kalıpta k. sürüm, kurgu sırasındaki k. kurguyu kullanır (kurgular bitince başa döner).
  // v1'de (eski) her sürüm yalnız tohumla üretilir (kurgu/varyant sırası yok).
  function variantMaker(tpl, seed, ver) {
    ver = verArg(ver);
    const v1 = ver === 1;
    const list = [], keys = new Set();
    let order = !v1 && Array.isArray(tpl.scenarios) ? scenarioOrder(tpl, seed) : null;
    const bank = !v1 && Array.isArray(tpl.bank) ? bankLen(tpl, ver) : 0;
    let j = 0, misses = 0;
    return function (k) {
      while (list.length <= k) {
        if (misses >= VARIANT_TRIES) throw new Error(`'${tpl.id}' kalıbından ${list.length} farklı soru üretilebiliyor`);
        const s = j === 0 ? seed : seed + "~" + j;
        let inst;
        if (bank && !order) {
          // kavram: ilk sürüm tohumla, sonraki sürümler kullanılmamış varyantlarla
          inst = generate(tpl, s, null, ver);
          const rest = shuffle([...Array(bank).keys()].filter((i) => i !== inst.variant), makeRng("kurgu", seed, tpl.id));
          order = [inst.variant, ...rest];
        } else inst = order ? generate(tpl, s, order[list.length % order.length], ver) : generate(tpl, s, null, ver);
        j++;
        const key = render(inst, "tr") + "|" + JSON.stringify(inst.answer);
        if (keys.has(key)) { misses++; continue; }
        keys.add(key);
        misses = 0;
        list.push(inst);
      }
      return list[k];
    };
  }
  // Kayıtlı bir sınavı (ids + tohum) yeniden üretir; aynı kalıp birden çok kez geçiyorsa sırasıyla
  // 0., 1., 2. sürümü verir (buildExam ile aynı sonuç).
  function rebuildExam(ids, seed, find, ver) {
    const makers = new Map(), seenCount = new Map();
    return ids.map((id) => {
      const tpl = find(id);
      if (!tpl) return { tpl: { id }, missing: true };
      const k = seenCount.get(id) || 0;
      seenCount.set(id, k + 1);
      if (!makers.has(id)) makers.set(id, variantMaker(tpl, seed, ver));
      try { return makers.get(id)(k); } catch (e) { return { tpl, error: e.message }; }
    });
  }

  // ---------------------------------------------------------------------------
  // Öğrenci cevabını okuma ve sayısal puanlama
  //   Okunanlar: "2,5" "2.5" "3/4" "1 1/2" "2^3" "−0,25" "1.234,5" "6 300" "3e5" "3×10^5" "3·10⁵"
  //   "2π" "π/2" "√2" "2√3", öndeki "v =" ve sondaki birim ("12 m/s", "6,3 kJ", "80 km/sa").
  // ---------------------------------------------------------------------------
  const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function supToCaret(s) {
    return s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => "^(" + [...m].map((c) => (c === "⁻" ? "-" : c === "⁺" ? "+" : SUPS.indexOf(c))).join("") + ")");
  }
  const UNIT_START = /[A-Za-zÀ-žΑ-ωµ°%']/u;
  // Cevabı sayı ve birim kısmına ayırır: "v = 12,5 m/s" → { num: "12,5", unit: "m/s" }
  function splitAnswer(str) {
    let s = String(str ?? "").normalize("NFC").replace(/[   ]/g, " ").trim().replace(/[−–—]/g, "-");
    s = s.replace(/^[a-fA-F]\)\s*/, "").replace(/^[≈~]\s*/, "");
    s = s.replace(/^[A-Za-zÀ-žΑ-ω_][\wÀ-žΑ-ω₀-₉']*(\([^)]*\))?\s*[=≈:]\s*[≈~]?\s*/u, "");
    s = s.replace(/[.;!]+$/, "").trim();
    s = supToCaret(s);
    s = s.replace(/(\d)\s*[x×·⋅∙*]\s*(?=\d)/g, "$1*");
    s = s.replace(/(\d)[eE]([-+]?\d)/g, "$1*10^$2");
    s = s.replace(/(^|[^A-Za-z])pi(?![A-Za-z])/gi, "$1π").replace(/sqrt|kök/gi, "√");
    let cut = -1;
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== "π" && UNIT_START.test(s[i]) && /[\dπ]/.test(s.slice(0, i))) { cut = i; break; }
    }
    const num = (cut < 0 ? s : s.slice(0, cut)).trim().replace(/[*/·]+$/, "").trim();
    return { num, unit: cut < 0 ? "" : s.slice(cut).trim() };
  }
  // Öğrenci ifadesi için küçük ve güvenli çözümleyici: + − × ÷ ^ ( ) π √, örtük çarpma (2π, 2√3)
  function evalStudent(src) {
    const toks = src.match(/\d+\.?\d*|\.\d+|[-+*/^()π√]/g);
    if (!toks || toks.join("") !== src) return NaN;
    let p = 0;
    const peek = () => toks[p];
    const startsPrimary = (t) => t !== undefined && (/^[\d.]/.test(t) || t === "π" || t === "√" || t === "(");
    function expr() {
      let v = term();
      while (peek() === "+" || peek() === "-") v = toks[p++] === "+" ? v + term() : v - term();
      return v;
    }
    function term() {
      let v = unary();
      for (;;) {
        if (peek() === "*") { p++; v *= unary(); } else if (peek() === "/") { p++; v /= unary(); } else if (startsPrimary(peek())) v *= power();
        else return v;
      }
    }
    function unary() {
      if (peek() === "-") { p++; return -unary(); }
      if (peek() === "+") { p++; return unary(); }
      return power();
    }
    function power() {
      const b = primary();
      if (peek() === "^") { p++; return Math.pow(b, unary()); }
      return b;
    }
    function primary() {
      const t = toks[p++];
      if (t === undefined) return NaN;
      if (t === "π") return Math.PI;
      if (t === "√") return Math.sqrt(power());
      if (t === "(") { const v = expr(); if (toks[p++] !== ")") return NaN; return v; }
      return /^[\d.]/.test(t) ? Number(t) : NaN;
    }
    const v = expr();
    return p === toks.length && Number.isFinite(v) ? v : NaN;
  }
  // Yazılan sayının hassasiyeti: anlamlı basamak (sf) ve son basamağın değeri (ulp).
  // Kesir, π ve √ gibi ifadeler tamdır (sf = ∞, ulp = 0). Sondaki sıfırlar belirsizdir ("6300": 2 ya da 4 basamak).
  function precisionsOf(c) {
    const m = /^[-+]?(\d*)(?:\.(\d*))?(?:\*10\^\(?([-+]?\d+)\)?)?$/.exec(c);
    if (!m || !(m[1] || m[2])) return [{ sf: Infinity, ulp: 0 }];
    const k = Number(m[3] || 0), dec = (m[2] || "").length;
    const sig = ((m[1] || "") + (m[2] || "")).replace(/^0+/, "");
    if (!sig) return [{ sf: 1, ulp: Math.pow(10, k - dec) }];
    if (m[2] !== undefined) return [{ sf: sig.length, ulp: Math.pow(10, k - dec) }];
    const tz = sig.length - sig.replace(/0+$/, "").length;
    const out = [{ sf: sig.length - tz, ulp: Math.pow(10, k + tz) }];
    if (tz) out.push({ sf: sig.length, ulp: Math.pow(10, k) });
    return out;
  }
  // Sayı kısmının olası okumaları: [{ v, pr: [{ sf, ulp }] }] (binlik ayırıcı belirsizse iki okuma)
  function readNumber(num) {
    let s = num.trim();
    if (!/[\dπ]/.test(s)) return [];
    const mixed = /^([-+]?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s);
    if (mixed) {
      const v = (mixed[1] === "-" ? -1 : 1) * (Number(mixed[2]) + Number(mixed[3]) / Number(mixed[4]));
      return Number.isFinite(v) ? [{ v, pr: [{ sf: Infinity, ulp: 0 }] }] : [];
    }
    s = /^[-+]?\d{1,3}( \d{3})+([.,]\d+)?$/.test(s) ? s.replace(/ /g, "") : s.replace(/\s+/g, "");
    const cands = [];
    const hasDot = s.includes("."), hasComma = s.includes(",");
    if (hasDot && hasComma) {
      // Son gelen ayırıcı ondalıktır, diğeri binlik ayırıcıdır.
      cands.push(s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, ""));
    } else cands.push(s.replace(/,/g, "."));
    // Tek tür ayırıcı ve hep üçlü gruplar ("6.300", "12,500", "1.000.000") binlik ayırıcı da olabilir
    if (/^[-+]?\d{1,3}([.,])\d{3}(\1\d{3})*$/.test(s)) cands.push(s.replace(/[.,]/g, ""));
    return cands.map((c) => ({ v: evalStudent(c), pr: precisionsOf(c) })).filter((r) => Number.isFinite(r.v));
  }
  function parseAnswer(str) {
    const r = readNumber(splitAnswer(str).num);
    return r.length ? r[0].v : NaN;
  }
  function answerReadings(str) {
    return readNumber(splitAnswer(str).num).map((r) => r.v);
  }

  // --- Birimler: SI çarpanı ve boyut [m, kg, s, A, K, rad, °C] ------------------
  const DIM = (m = 0, kg = 0, s = 0, A = 0, K = 0, r = 0, c = 0) => [m, kg, s, A, K, r, c];
  const D_J = DIM(2, 1, -2), D_S = DIM(0, 0, 1), D_M = DIM(1);
  // ön ek alabilen birimler
  const UNIT_BASE = {
    m: [1, D_M], g: [1e-3, DIM(0, 1)], s: [1, D_S], N: [1, DIM(1, 1, -2)], J: [1, D_J], W: [1, DIM(2, 1, -3)], Pa: [1, DIM(-1, 1, -2)],
    Hz: [1, DIM(0, 0, -1)], C: [1, DIM(0, 0, 1, 1)], V: [1, DIM(2, 1, -3, -1)], A: [1, DIM(0, 0, 0, 1)], "Ω": [1, DIM(2, 1, -3, -2)],
    T: [1, DIM(0, 1, -2, -1)], F: [1, DIM(-2, -1, 4, 2)], eV: [1.602176634e-19, D_J], Wh: [3600, D_J], L: [1e-3, DIM(3)], l: [1e-3, DIM(3)],
    cal: [4.184, D_J],
  };
  // ön eksiz birimler ve yazıyla birim adları (tr/en/de)
  const UNIT_WORD = {
    h: [3600, D_S], sa: [3600, D_S], saat: [3600, D_S], std: [3600, D_S], hr: [3600, D_S], hour: [3600, D_S], stunde: [3600, D_S],
    min: [60, D_S], dk: [60, D_S], dak: [60, D_S], dakika: [60, D_S], minute: [60, D_S],
    sn: [1, D_S], sec: [1, D_S], saniye: [1, D_S], second: [1, D_S], sekunde: [1, D_S],
    metre: [1, D_M], meter: [1, D_M], metres: [1, D_M], meters: [1, D_M], santimetre: [0.01, D_M], kilometre: [1000, D_M],
    milimetre: [1e-3, D_M], gram: [1e-3, DIM(0, 1)], gr: [1e-3, DIM(0, 1)], kilogram: [1, DIM(0, 1)], ton: [1000, DIM(0, 1)], t: [1000, DIM(0, 1)],
    newton: [1, DIM(1, 1, -2)], joule: [1, D_J], jul: [1, D_J], watt: [1, DIM(2, 1, -3)], vat: [1, DIM(2, 1, -3)],
    ohm: [1, DIM(2, 1, -3, -2)], volt: [1, DIM(2, 1, -3, -1)], kulon: [1, DIM(0, 0, 1, 1)], coulomb: [1, DIM(0, 0, 1, 1)],
    hertz: [1, DIM(0, 0, -1)], pascal: [1, DIM(-1, 1, -2)], rad: [1, DIM(0, 0, 0, 0, 0, 1)], "°": [Math.PI / 180, DIM(0, 0, 0, 0, 0, 1)],
    "°c": [1, DIM(0, 0, 0, 0, 0, 0, 1)], k: [1, DIM(0, 0, 0, 0, 1)], "%": [0.01, DIM()],
  };
  const PREFIX = { G: 1e9, M: 1e6, k: 1e3, h: 1e2, d: 0.1, c: 0.01, m: 1e-3, "μ": 1e-6, "µ": 1e-6, u: 1e-6, n: 1e-9, p: 1e-12 };
  function unitSymbol(sym) {
    if (UNIT_BASE[sym]) return UNIT_BASE[sym];
    const w = UNIT_WORD[sym] || UNIT_WORD[sym.toLowerCase()];
    if (w && (sym.length > 1 || sym === sym.toLowerCase() || sym === "K")) return w;
    const pf = PREFIX[sym[0]], rest = sym.slice(1);
    if (pf && UNIT_BASE[rest]) return [pf * UNIT_BASE[rest][0], UNIT_BASE[rest][1]];
    return null;
  }
  // "m/s²", "km/sa", "·10⁻¹⁹ C", "N·m" → { f: SI çarpanı, dim, scaled: 10'un kuvvetiyle başlıyor mu }
  const unitCache = new Map();
  function parseUnit(u) {
    u = String(u ?? "").trim();
    if (!u) return null;
    if (unitCache.has(u)) return unitCache.get(u);
    let s = supToCaret(u).replace(/\s+/g, " ").replace(/\.$/, "");
    let f = 1, dim = DIM(), scaled = false, ok = true;
    const sc = /^[·*×x⋅]?\s*10\^\(?([-+]?\d+)\)?\s*/.exec(s);
    if (sc) { f = Math.pow(10, Number(sc[1])); scaled = true; s = s.slice(sc[0].length); }
    s.split("/").forEach((grp, gi) => {
      for (const fac of grp.split(/[·*⋅. ]+/).filter(Boolean)) {
        const m = /^(.+?)(?:\^\(?([-+]?\d+)\)?)?$/.exec(fac);
        const e = (m[2] ? Number(m[2]) : 1) * (gi ? -1 : 1);
        const b = m && unitSymbol(m[1]);
        if (!b) { ok = false; return; }
        f *= Math.pow(b[0], e);
        dim = dim.map((x, j) => x + e * b[1][j]);
      }
    });
    const out = ok && (s.trim() || scaled) ? { f, dim: dim.join(","), scaled } : null;
    unitCache.set(u, out);
    return out;
  }
  // Beklenen birim (tüm dillerdeki yazımlardan çözümlenebilen ilki)
  function expectedUnit(field) {
    if (field == null) return null;
    const list = typeof field === "string" ? [field] : LANGS.map((l) => field[l]).filter(Boolean);
    for (const u of list) { const p = parseUnit(u); if (p) return p; }
    return null;
  }

  // --- Sayısal madde puanı ------------------------------------------------------
  // Doğru cevabın anlamlı basamak sayısı (görünen hassasiyette; tam sayıda sondaki sıfırlar sayılmaz)
  function sigFigs(a, d) {
    // Ekranda gösterilen örnek cevapla aynı basamaklar (formatNum sondaki sıfırları atar).
    let t = Math.abs(round(a, d)).toFixed(d);
    if (t.includes(".")) t = t.replace(/\.?0+$/, "");
    let s = t.replace(".", "").replace(/^0+/, "");
    if (!t.includes(".")) s = s.replace(/0+$/, "");
    return Math.max(1, s.length);
  }
  /**
   * Sayısal cevabı puanlar. Döndürür { f, why }: f = 1 (tam), 0.5 (yarım), 0;
   * why = ok | blank | unread | unit | sign | pow10 | round | wrong.
   * Tam puan: doğru sonuç; birim yazılmışsa doğru çevrilmiş olmalı. Öğrenci en az
   *   min(3, cevabın anlamlı basamağı) anlamlı basamak yazmalı ve kendi son basamağında doğru
   *   yuvarlamalı (bir basamak fazlası yazılmışsa son basamağın kesilmesi ve ‰1 sapma da kabul).
   * Yarım puan (tek hata): birim (sayı doğru, birim yanlış/çevrilmemiş) · işaret · 10'un kuvveti
   *   (×10, ÷100 …) · yuvarlama (fazla kaba ama doğru yuvarlanmış ya da %2 içinde; iki basamaklı
   *   tam sayı cevapta başka bir tam sayı yuvarlama sayılmaz). İki hata birden: 0.
   */
  function gradeNumber(str, a, d, opt = {}) {
    const raw = String(str ?? "").trim();
    if (!raw) return { f: 0, why: "blank" };
    if (!Number.isFinite(a)) return { f: 0, why: "wrong" };
    const { num, unit } = splitAnswer(raw);
    const reads = readNumber(num);
    if (!reads.length) return { f: 0, why: "unread" };
    const need = Math.min(3, sigFigs(a, d ?? 2));
    const tol = opt.tol;
    const E = expectedUnit(opt.unit), S = unit ? parseUnit(unit) : null;
    const eps = (x) => 1e-9 * Math.max(Math.abs(a), Math.abs(x)) + 1e-300;
    // x, öğrencinin son basamağına (ulp) doğru yuvarlanmış mı? Tam yarıda sıfırdan uzağa yuvarlanır.
    const roundsTo = (x, ulp) => {
      const diff = Math.abs(x - a), e = eps(x) + 1e-9 * ulp;
      return diff < 0.5 * ulp - e || (Math.abs(diff - 0.5 * ulp) <= e && Math.abs(x) >= Math.abs(a));
    };
    // x: beklenen birimde değer, ulp ve sf: öğrencinin hassasiyeti
    function full(x, ulp, sf) {
      const diff = Math.abs(x - a), e = eps(x);
      if (diff <= e || (tol != null && diff <= tol + e)) return true;
      if (sf < need) return false;
      if (roundsTo(x, ulp)) return true;
      if (sf >= need + 1 && Math.sign(x) === Math.sign(a) && Math.abs(x) <= Math.abs(a) && diff <= ulp + e) return true;
      return diff <= 1e-3 * Math.abs(a);
    }
    const any = (k, test) => reads.some((r) => r.pr.some((p) => test(r.v * k, p.ulp * Math.abs(k), p.sf)));
    // Öğrencinin sayısını beklenen birime çeviren çarpanlar
    let conv = [];
    if (!unit || !E || !S) conv = [1]; // birim yok, beklenmiyor ya da tanınmıyor: beklenen birimde say
    else if (S.dim === E.dim) conv = [S.f / E.f];
    if (E && E.scaled && !unit) conv.push(1 / E.f); // "·10⁻¹⁹ C" beklenirken "1,6e-19" yazılmış
    if (conv.some((k) => any(k, full))) return { f: 1, why: "ok" };
    if (unit && E && S && any(1, full)) return { f: 0.5, why: "unit" };
    if (a !== 0 && conv.some((k) => any(-k, full))) return { f: 0.5, why: "sign" };
    if (a !== 0) {
      for (const k of conv) for (const r of reads) {
        if (!r.v) continue;
        const k10 = Math.round(Math.log10(Math.abs(a / (r.v * k))));
        if (k10 && Math.abs(k10) <= 12 && any(k * Math.pow(10, k10), full)) return { f: 0.5, why: "pow10" };
      }
    }
    const rounded = (x, ulp, sf) => {
      const diff = Math.abs(x - a);
      if (!x || Math.sign(x) !== Math.sign(a)) return false;
      if (sf < need && roundsTo(x, ulp)) return true;
      if (Number.isInteger(a) && Number.isInteger(round(x, 9)) && Math.abs(a) < 100) return false;
      return a !== 0 && diff <= 0.02 * Math.abs(a) * (1 + 1e-9);
    };
    if (conv.some((k) => any(k, rounded))) return { f: 0.5, why: "round" };
    return { f: 0, why: "wrong" };
  }
  // Açık uçlu sorunun i. maddesinin otomatik değerlendirmesi ({ f, why }; sayısal değilse null)
  function partGrade(inst, i, resp) {
    const pt = inst.tpl.parts[i], p = inst.parts[i];
    if (!p || p.kind !== "number") return null;
    const given = (resp && typeof resp === "object" && resp.p) || [];
    return gradeNumber(given[i], p.answer, p.d, { tol: pt.tolerance, unit: pt.unit });
  }

  // Öğrenciye gösterilecek kısa açıklamanın i18n anahtarı (neden yarım puan / neden okunamadı); yoksa ""
  const WHY_KEYS = { unit: "whyUnit", sign: "whySign", pow10: "whyPow10", round: "whyRound", unread: "whyUnread" };
  function partWhy(inst, i, resp) {
    const g = partGrade(inst, i, resp);
    if (!g || !WHY_KEYS[g.why]) return "";
    if (g.why === "unread") return WHY_KEYS.unread;
    // işaretlenen ölçütler daha çok puan getirdiyse otomatik kısmi puan açıklaması gösterilmez
    return Math.abs(partScores(inst, resp)[i] - g.f * partPoints(inst.tpl, i)) < 1e-9 ? WHY_KEYS[g.why] : "";
  }

  function isCorrect(inst, response) {
    if (inst.type === "yazili") return pointsOf(inst, response) >= maxPoints(inst);
    if (inst.choices) {
      return response !== null && response !== undefined && inst.choices[response] && inst.choices[response].correct;
    }
    return gradeNumber(response, inst.answer, inst.d, { tol: inst.tpl.tolerance, unit: inst.tpl.unit }).f === 1;
  }
  root.QB = {
    LANGS,
    LETTERS,
    NAMES,
    templates,
    problems,
    active,
    topicOf,
    levelOf,
    kindOf,
    formatOf,
    PART_LETTERS,
    partPoints,
    partSolution,
    solve,
    hasSteps,
    solutionSteps,
    SOLUTIONS,
    partLabel,
    outcomeOf,
    scale100,
    score100,
    maxPoints,
    partText,
    partOptions,
    partUnit,
    partModel,
    partRubric,
    partAnswer,
    partScores,
    pointsOf,
    hasTextParts,
    add,
    compile,
    evaluate,
    makeRng,
    normalize,
    formatNum,
    fracParts,
    fracString,
    polyString,
    generate,
    scenarioTpl,
    kurguCount,
    CONTENT_VERSION,
    freezeVersion,
    FROZEN,
    verOf,
    tagSeed,
    untagSeed,
    codeLabel,
    v1Tpl,
    bankLen,
    bankVariant,
    inVersion,
    render,
    renderParts,
    ROMAN,
    localized,
    unitFor,
    valueString,
    answerString,
    choiceText,
    choiceHtml,
    choiceHeader,
    figure,
    esc,
    examSeed,
    practiceStats,
    mistakeIds,
    buildExam,
    rebuildExam,
    GROUPS,
    CURRICULUM,
    curriculum,
    maarifGrade,
    inGroup,
    poolFor,
    SUBJECTS,
    setSubject,
    subject,
    parseAnswer,
    answerReadings,
    splitAnswer,
    parseUnit,
    gradeNumber,
    partGrade,
    partWhy,
    WHY_KEYS,
    isCorrect,
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
