// ربط Firestore لموقع Thanawi BH — أصوات التقييم، التعليقات، تسليمات
// الملفات، وتعديلات المشرف. يعمل فقط إذا امتلأ firebase-config.js؛
// غير ذلك يبقى الموقع على الحفظ المحلي (localStorage) كما هو.
(function () {
  "use strict";

  var SDK_VERSION = "10.14.1";
  var cfg = (typeof window !== "undefined" && window.THANAWI_FIREBASE_CONFIG) || {};
  var adminEmail = (typeof window !== "undefined" && window.THANAWI_ADMIN_EMAIL) || "";

  function isPlaceholder(v) {
    return !v || typeof v !== "string" || v.indexOf("PUT_") === 0;
  }
  function isConfigured() {
    return !isPlaceholder(cfg.apiKey) && !isPlaceholder(cfg.appId) &&
      !isPlaceholder(cfg.projectId) && !isPlaceholder(cfg.authDomain);
  }

  var app = null, auth = null, db = null;
  var initPromise = null;
  var redirectPromise = null;
  var authListeners = [];

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("تعذّر تحميل مكتبة Firebase")); };
      document.head.appendChild(s);
    });
  }

  function init() {
    if (!isConfigured()) return Promise.reject(new Error("إعداد Firebase ناقص في firebase-config.js"));
    if (initPromise) return initPromise;
    var base = "https://www.gstatic.com/firebasejs/" + SDK_VERSION + "/";
    initPromise = loadScript(base + "firebase-app-compat.js")
      .then(function () { return loadScript(base + "firebase-auth-compat.js"); })
      .then(function () { return loadScript(base + "firebase-firestore-compat.js"); })
      .then(function () {
        app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(cfg);
        auth = window.firebase.auth();
        db = window.firebase.firestore();
        auth.onAuthStateChanged(function (user) {
          authListeners.forEach(function (cb) { try { cb(user); } catch (e) {} });
        });
        // إكمال دخول Google إذا رجعنا من صفحة اختيار الحساب (redirect على الجوال)
        redirectPromise = auth.getRedirectResult().catch(function (err) {
          try { sessionStorage.setItem("thanawi-google-auth-error", (err && err.code) || "unknown"); } catch (e) {}
          return null;
        });
        return { app: app, auth: auth, db: db };
      })
      .catch(function (err) { initPromise = null; throw err; });
    return initPromise;
  }

  function serverTime() { return window.firebase.firestore.FieldValue.serverTimestamp(); }

  // ---------- قائمة حظر كلمات التعليقات ----------
  // قائمة بداية بكلمات بذيئة شائعة؛ ما تظهر للطلاب، والأدمن يقدر
  // يضيف/يحذف منها من وضع المشرف وتنحفظ القائمة كاملة في Firestore.
  var DEFAULT_BLOCKED_WORDS = [
    // شتائم وإهانات عربية ولهجاتها
    "كلب", "كلبة", "حمار", "حمارة", "بغل", "خنزير", "خنزيرة", "بهيم",
    "غبي", "غبية", "احمق", "حمقاء", "اهبل", "هبلة", "عبيط", "معتوه",
    "خبل", "هطف", "دلوخ", "طرطور", "تافه", "سخيف", "حقير", "حقيرة",
    "خسيس", "نذل", "جبان", "كذاب", "كذابة", "منافق", "خاين", "حرامي",
    "نصاب", "فاشل", "فاشلة", "واطي", "سافل", "منحط", "عديم", "صايع",
    "بلطجي", "عربجي", "شرشوح", "شرشوحة", "وسخ", "وسخة", "قذر", "قذرة",
    "نجس", "زبالة", "قمامة", "عفن", "مقرف", "مقزز", "زفت", "خرا",
    "خراء", "لعين", "ملعون", "يلعن", "لعنة",
    // كلمات بذيئة
    "شرموطة", "قحبة", "عاهرة", "فاجرة", "زانية", "منيوك", "منيوكة",
    "مابون", "خول", "لوطي", "سكس", "نيك", "ينيك", "انيك", "نايك",
    "زب", "كس", "طيز", "قضيب", "فرج", "بظر",
    // «زق» وتصريفاتها صريحةً لأنها حرفان: التكرار والتطويل والتشكيل
    // وتقطيعها بمسافات يطويها التطبيع إليها، دون لقط كلمات بريئة
    // فيها الحرفان مثل رزق ومرزوق وزقاق وزقزقة ويلزق
    "زق", "الزق", "وزق", "زقة", "زقها", "زقك", "زقكم", "زقنا",
    "زقي", "يزق", "تزق", "زقوا",
    // إنجليزي شائع وشتائم مكتوبة بحروف لاتينية
    "fuck", "fucking", "fucker", "motherfucker", "shit", "bullshit",
    "bitch", "bastard", "asshole", "dick", "pussy", "cunt", "whore",
    "slut", "stupid", "idiot", "moron", "dumb", "loser", "jerk",
    "creep", "pervert", "faggot", "nigger", "nigga", "retard",
    "kalb", "himar", "ghabi", "sharmuta", "qahba", "manyook", "khawal",
    "zib", "teez", "wiskh", "haqeer",
    // سبات هندية/أوردو بالحروف اللاتينية
    "madarchod", "bhenchod", "behenchod", "bhanchod", "chutiya",
    "chutiye", "gandu", "gaandu", "haramkhor", "haramzada",
    "haramzadi", "kamina", "kamine", "kaminey", "kutta", "kutte",
    "kutti", "kutiya", "saala", "saali", "randi", "bhadwa", "dalla",
    "lodu", "laude", "lund", "choot", "bhosdi", "bhosdike",
    "bhosdiwala", "tatti", "jhaant", "jhaantu", "bakchod",
    "bakchodi", "chodu", "gaand", "phuddi", "bewakoof", "nalayak",
    "nikamma", "gadha", "suar", "pagal", "besharam", "behaya",
    "ghatiya", "neech", "lafanga", "awara", "badmash", "gunda",
    "dhokebaaz", "kanjar", "kanjari", "chinal", "harami",
    // سبات هندية/أوردو بحروفها
    "मादरचोद", "बहनचोद", "भेनचोद", "चूतिया", "गांडू", "हरामी",
    "हरामखोर", "हरामजादा", "कमीना", "कुत्ता", "कुत्ते", "कुत्ती",
    "साला", "साली", "रंडी", "भड़वा", "लंड", "चूत", "भोसड़ी",
    "झांटू", "बकचोद", "गांड", "फुद्दी", "बेवकूफ", "नालायक",
    "निकम्मा", "गधा", "सूअर", "पागल", "बेशर्म", "घटिया", "नीच",
    "लफंगा", "आवारा", "बदमाश", "गुंडा", "धोखेबाज", "कंजर",
    "टट्टी", "चिनाल",
    "مادرچود", "بہنچود", "چوتیا", "گانڈو", "حرامی", "حرامخور",
    "حرامزادہ", "حرامزادی", "کمینہ", "کتا", "کتی", "سالا", "سالی",
    "رنڈی", "بھڑوا", "لنڈ", "چوت", "بھوسڑی", "جھانٹو", "بکچود",
    "گانڈ", "پھدی", "بیوقوف", "نالائق", "نکما", "گدھا", "سور",
    "پاگل", "بےشرم", "گھٹیا", "نیچ", "لفنگا", "آوارہ", "بدمعاش",
    "غنڈہ", "گنڈا", "دھوکےباز", "کنجر", "کنجری", "ٹٹی", "چنال",
    // سبات هندية مكتوبة بالعربي
    "مادارتشود", "بينتشود", "بهينتشود", "تشوتيا", "تشوتيه",
    "غاندو", "قاندو", "گاندو", "حرامزاده", "كمينه",
    "كمينا", "كتا", "راندي", "بهدوا", "لودو", "لوند", "تشوت",
    "بهوسدي", "بوسدي", "جهانتو", "بكتشود", "فودي", "بيوكوف",
    "نالايك", "نكما", "غدها", "باغال", "بيشرم", "گهتيا", "نيتش",
    "لفنغا", "اوارا", "بدماش", "گوندا", "غوندا", "كنجر", "تتي"
  ];
  // نسخة قائمة البداية: القوائم المحفوظة قبل آخر إضافة (السبات الهندية
  // ثم «زق» وتصريفاتها) تنضم لها الكلمات الجديدة مرة وحدة، وحذف
  // الأدمن بعدها يبقى محفوظًا.
  var BLOCKED_WORDS_VERSION = 3;
  function mergeDefaultBlockedWords(words) {
    var out = (Array.isArray(words) ? words : []).slice();
    DEFAULT_BLOCKED_WORDS.forEach(function (w) {
      if (out.indexOf(w) < 0) out.push(w);
    });
    return out;
  }
  // تطبيع ضد كل طرق التهرب: تكرار الحروف، التقطيع بمسافات أو نقاط
  // أو رموز، التطويل، التشكيل، الهمزات، الحروف اللاتينية، والأرقام
  // والرموز بدل الحروف. ويوحّد حروف الأوردو مع العربية ويبقي حروف
  // الهندي (ديوناغري) كما هي.
  function normalizeBlockedText(text) {
    var t = String(text == null ? "" : text);
    if (t.normalize) t = t.normalize("NFKD");
    t = t.toLowerCase()
      // أرقام عربية/مشرقية/هندية إلى أرقام غربية عشان تنقرأ بدل حروف
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x6F0); })
      .replace(/[\u0966-\u096F]/g, function (d) { return String(d.charCodeAt(0) - 0x966); })
      // حروف لاتينية مزيّفة الشكل (سيريلية/يونانية) وحروف خاصة
      .replace(/[аеорсху]/g, function (c) {
        return { "а": "a", "е": "e", "о": "o", "р": "p", "с": "c", "х": "x", "у": "y" }[c];
      })
      .replace(/[αοριτυχκνμ]/g, function (c) {
        return { "α": "a", "ο": "o", "ρ": "p", "ι": "i", "τ": "t", "υ": "u", "χ": "x", "κ": "k", "ν": "v", "μ": "m" }[c];
      })
      .replace(/ß/g, "ss").replace(/æ/g, "ae").replace(/ø/g, "o")
      .replace(/đ/g, "d").replace(/ł/g, "l").replace(/þ/g, "th")
      // عربيزي بعلامة: 3' غ، 7' خ، 9' ض، 6' ظ
      .replace(/3['`’]/g, "غ").replace(/7['`’]/g, "خ")
      .replace(/9['`’]/g, "ض").replace(/6['`’]/g, "ظ")
      // رموز بدل حروف لاتينية إذا لاصقة بحرف
      .replace(/([a-z0-9])@(?=[a-z0-9])/g, "$1a").replace(/@(?=[a-z])/g, "a")
      .replace(/([a-z0-9])\$(?=[a-z0-9])/g, "$1s").replace(/\$(?=[a-z])/g, "s")
      .replace(/([a-z0-9])!(?=[a-z0-9])/g, "$1i")
      .replace(/([a-z0-9])\+(?=[a-z0-9])/g, "$1t")
      .replace(/([a-z0-9])€(?=[a-z0-9])/g, "$1e").replace(/€(?=[a-z])/g, "e")
      // تشكيل وتطويل وعلامات خفية وهمزات وحروف مشابهة الشكل
      .replace(/[\u0300-\u036F\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200B-\u200F\uFEFF\u00AD]/g, "")
      .replace(/[إأآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ء/g, "")
      .replace(/\u06CC/g, "ي").replace(/[\u06A9\u06AF\u06AD]/g, "ك")
      .replace(/[\u06C1\u06BE\u06D5]/g, "ه").replace(/\u06D2/g, "ي")
      .replace(/\u0686/g, "ج").replace(/\u067E/g, "ب")
      .replace(/[\u06A4\u06A8]/g, "ف").replace(/\u06A7/g, "ق")
      .replace(/\u06C6/g, "و").replace(/\u06CE/g, "ي")
      // نجمة بين حرفين حرف ناقص: fu*k وk*lb، ونقطة أو رمز ثاني
      // بين حرفين ينشال وتلتزق الكلمة: ك.ل.ب
      .replace(/([a-z0-9\u0600-\u06FF\u0900-\u097F])[*#%]+(?=[a-z0-9\u0600-\u06FF\u0900-\u097F])/g, "$1\u0001")
      .replace(/([a-z0-9\u0600-\u06FF\u0900-\u097F])[._~^|/\\:;،؛؟?\-–—=+<>]+(?=[a-z0-9\u0600-\u06FF\u0900-\u097F])/g, "$1")
      .replace(/[^a-z0-9\u0001\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0900-\u097F]+/g, " ")
      .trim();
    return t;
  }
  function collapseRepeats(word) {
    return String(word || "").replace(/(.)\1+/g, "$1");
  }
  function stripAffixes(word) {
    return stripAffixVariants(word)[0] || word;
  }
  // كل احتمالات نزع السوابق واللواحق: كلبهم تنزع هم فتصير كلب،
  // دون ما يسبقها نزع ك فيضيع الأصل
  function stripAffixVariants(word) {
    var prefixes = ["وال", "بال", "كال", "فال", "لل", "ال", "و", "ف", "ب", "ل", "ك"];
    var suffixes = ["هما", "كما", "هم", "هن", "كم", "كن", "ها", "نا", "ني", "ه", "ي", "ك"];
    var seen = {}, queue = [word], out = [];
    while (queue.length) {
      var w = queue.shift();
      if (!w || seen[w]) continue;
      seen[w] = true; out.push(w);
      if (w.length <= 3) continue;
      prefixes.forEach(function (pre) {
        if (w.indexOf(pre) === 0 && w.length - pre.length >= 3) {
          queue.push(w.slice(pre.length));
        }
      });
      suffixes.forEach(function (suf) {
        if (w.slice(-suf.length) === suf && w.length - suf.length >= 3) {
          queue.push(w.slice(0, -suf.length));
        }
      });
    }
    return out;
  }
  // هيكل الكلمة بلا حروف علة: يلقط زيادة ا/و/ي أو حذفها وكتابة
  // العربية بحروف لاتينية. الطيّ الصوتي (ط/ت، ص/س...) للاتيني بس،
  // عشان ما تنحظر كلمات بريئة عربية مثل قلب وغاب.
  function blockedSkeleton(word, fold) {
    var w = collapseRepeats(String(word || "").replace(/[اويaeiou]/g, ""));
    if (w.length > 3 && w.slice(-1) === "ه") w = w.slice(0, -1);
    if (fold) {
      w = w.replace(/ط/g, "ت").replace(/ص/g, "س")
        .replace(/[ظذ]/g, "ز").replace(/ض/g, "د").replace(/ث/g, "س");
    }
    return w;
  }
  // كتابة العربية بحروف لاتينية (فرانكو) ترجع عربية تقريبية
  function transliterateLatin(word) {
    var w = String(word || "")
      .replace(/sh/g, "ش").replace(/kh/g, "خ").replace(/gh/g, "غ")
      .replace(/th/g, "ث").replace(/dh/g, "ذ").replace(/ch/g, "تش")
      .replace(/ph/g, "ف").replace(/ck/g, "ك");
    var map = {
      a: "ا", b: "ب", c: "ك", d: "د", e: "ي", f: "ف", g: "ج",
      h: "ح", i: "ي", j: "ج", k: "ك", l: "ل", m: "م", n: "ن",
      o: "و", p: "ب", q: "ق", r: "ر", s: "س", t: "ت", u: "و",
      v: "ف", w: "و", x: "كس", y: "ي", z: "ز"
    };
    return w.replace(/[a-z]/g, function (c) { return map[c] || c; });
  }
  // أشكال بديلة لمرشح واحد: أرقام عربيزي/ليت، ولاتيني يرجع عربي
  function candidateForms(candidate) {
    var exact = {}, skeletons = [];
    // هيكل اللاتيني ونزع اللواحق للمرشح اللاتيني الأصل بس، عشان رمز
    // مادة مثل انج101 وفيز210 ما يطابق كلمة قصيرة بالغلط؛ أما 7imar
    // فأصله لاتيني فينلقط ولو صار بعد فك الرقم مخلوطًا بالعربي
    var latinOrigin = !/[\u0600-\u06FF]/.test(candidate);
    function addExact(w, fromDigits) {
      w = collapseRepeats(String(w).replace(/\u0001/g, ""));
      if (!w) return;
      exact[w] = true;
      if (!fromDigits || latinOrigin) {
        stripAffixVariants(w).forEach(function (v) { exact[v] = true; });
      }
      if (/[a-z]/.test(w)) {
        var tr = collapseRepeats(transliterateLatin(w));
        exact[tr] = true;
        if (!fromDigits || latinOrigin) {
          stripAffixVariants(tr).forEach(function (v) { exact[v] = true; });
        }
        if (latinOrigin) {
          skeletons.push({ form: blockedSkeleton(tr, true), min: 2, fold: true });
        }
        // لاتيني بلا حروف علة (fck، sht) هيكل كلمة محظورة لاتينية
        if (!/[aeiou]/.test(w)) {
          skeletons.push({ form: w, min: 3, latin: true });
        }
      }
    }
    addExact(candidate);
    if (/[0-9]/.test(candidate)) {
      var arabizi = { "2": "ق", "3": "ع", "4": "ذ", "5": "خ", "6": "ط", "7": "ح", "8": "غ", "9": "ص" };
      var arabizi2 = { "2": "ا", "3": "ع", "4": "ذ", "5": "خ", "6": "ط", "7": "ح", "8": "غ", "9": "ص" };
      var leet = { "0": "o", "1": "i", "2": "z", "3": "e", "4": "a", "5": "s", "6": "g", "7": "t", "8": "b", "9": "g" };
      var leetL = { "0": "o", "1": "l", "2": "z", "3": "e", "4": "a", "5": "s", "6": "g", "7": "t", "8": "b", "9": "g" };
      [arabizi, arabizi2, leet, leetL].forEach(function (map) {
        addExact(candidate.replace(/[0-9]/g, function (d) { return map[d] || ""; }), true);
      });
      addExact(candidate.replace(/[0-9]/g, ""), true);
    }
    // عربي بحروف علة زايدة: كااالب، كيلب — الهيكل بس إذا أطول من
    // الكلمة المحظورة، عشان غاب ما تنحظر بسبّة غبي
    if (/[\u0600-\u06FF]/.test(candidate) && !/[a-z0-9]/.test(candidate)) {
      skeletons.push({
        form: blockedSkeleton(candidate, false), min: 3,
        longerThan: candidate.length
      });
      stripAffixVariants(candidate).forEach(function (stripped) {
        if (stripped !== candidate) {
          skeletons.push({
            form: blockedSkeleton(stripped, false), min: 3,
            longerThan: stripped.length
          });
        }
      });
    }
    return { exact: Object.keys(exact), skeletons: skeletons };
  }
  function containsBlockedWord(text, words) {
    var tokens = normalizeBlockedText(text).split(" ").filter(Boolean)
      .map(collapseRepeats);
    if (!tokens.length) return false;
    var list = (Array.isArray(words) && words.length ? words : DEFAULT_BLOCKED_WORDS)
      .map(function (w) {
        return normalizeBlockedText(w).split(" ").filter(Boolean)
          .map(collapseRepeats).join("");
      }).filter(Boolean);
    var exactSet = {}, skeletonSet = {}, foldSkeletonSet = {}, latinSkeletonSet = {};
    list.forEach(function (blocked) {
      exactSet[blocked] = true;
      var sk = blockedSkeleton(blocked, false);
      if (sk.length >= 3 && !(sk in skeletonSet)) skeletonSet[sk] = blocked.length;
      var fsk = blockedSkeleton(blocked, true);
      if (fsk.length >= 2) foldSkeletonSet[fsk] = true;
      if (/^[a-z]+$/.test(blocked)) {
        var lsk = blocked.replace(/[aeiou]/g, "");
        if (lsk.length >= 3) latinSkeletonSet[lsk] = true;
      }
    });
    // مرشحون: كل كلمة، وكلمات متجاورة ملزقة تلقط التقطيع بمسافات
    // أو رموز «ك ل ب» و«k a l b»، مع طيّ التكرار بعد اللزق
    var candidates = tokens.slice();
    for (var a = 0; a < tokens.length; a++) {
      var acc = "";
      for (var b = a; b < Math.min(tokens.length, a + 16); b++) {
        acc += tokens[b];
        if (b > a) candidates.push(collapseRepeats(acc));
      }
    }
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i].indexOf("\u0001") >= 0) {
        var pattern = new RegExp("^" + candidates[i].split("\u0001")
          .map(function (part) {
            return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          }).join(".?") + "$");
        var patternTr = new RegExp("^" +
          transliterateLatin(candidates[i]).split("\u0001")
            .map(function (part) {
              return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            }).join(".?") + "$");
        for (var q = 0; q < list.length; q++) {
          if (pattern.test(list[q]) || patternTr.test(list[q])) return true;
        }
      }
      var forms = candidateForms(candidates[i]);
      for (var e = 0; e < forms.exact.length; e++) {
        if (exactSet[forms.exact[e]]) return true;
      }
      for (var s = 0; s < forms.skeletons.length; s++) {
        var skel = forms.skeletons[s];
        if (!skel.form || skel.form.length < skel.min) continue;
        if (skel.latin && latinSkeletonSet[skel.form]) return true;
        if (skel.fold && foldSkeletonSet[skel.form]) return true;
        if (skel.longerThan && skel.form in skeletonSet &&
            (skel.longerThan > skeletonSet[skel.form] ||
             (skel.form.length >= 4 &&
              skel.longerThan >= skeletonSet[skel.form]))) return true;
      }
    }
    // كلمة طويلة داخل كلمة ملزقة، دون ما نلقط القصيرة داخل كلمات
    // بريئة (مثل gand داخل Gandhi وsala داخل salaam بعد التكرار)
    return tokens.some(function (token) {
      return list.some(function (blocked) {
        return blocked.length >= 5 && token.indexOf(blocked) >= 0;
      });
    });
  }

  // هوية مجهولة لهذا المتصفح/الجهاز (للعدّاد والحماية)؛ كل إرسال تقييم صوت جديد
  function ensureUser() {
    return init().then(function () {
      if (auth.currentUser) return auth.currentUser;
      return auth.signInAnonymously().then(function (cred) { return cred.user; });
    });
  }


  // ---------- أصوات تقييم الامتحان (نتائجها عامة) ----------
  function subscribeVotes(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("votes").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  function submitVote(vote) {
    return ensureUser().then(function (user) {
      return Promise.all([
        db.collection("siteSettings").doc("comments").get(),
        db.collection("siteSettings").doc("votes").get(),
        db.collection("siteSettings").doc("blockedWords").get()
      ]).then(function (snaps) {
        if (snaps[1].exists && snaps[1].data() && snaps[1].data().closed === true) {
          var e = new Error("votes-closed"); e.code = "votes-closed"; throw e;
        }
        if (snaps[0].exists && snaps[0].data() && snaps[0].data().closed === true) {
          vote = Object.assign({}, vote, { comment: "" });
        }
        var blockedData = snaps[2].exists ? snaps[2].data() : null;
        var blockedWords = blockedData && Array.isArray(blockedData.words)
          ? (blockedData.version >= BLOCKED_WORDS_VERSION
            ? blockedData.words : mergeDefaultBlockedWords(blockedData.words))
          : null;
        if (vote.comment && containsBlockedWord(vote.comment, blockedWords)) {
          var be = new Error("blocked-word"); be.code = "blocked-word"; throw be;
        }
      }).then(function () { return user; });
    }).then(function (user) {
      // صوت واحد لكل شخص/جهاز لكل امتحان: مستند ثابت، والإرسال الثاني لا يُحتسب
      var id = vote.examDate + "_" + vote.examCode + "__" + user.uid;
      var ref = db.collection("votes").doc(id);
      return db.runTransaction(function (tx) {
        return tx.get(ref).then(function (snap) {
          if (snap.exists) {
            var e = new Error("already-voted"); e.code = "already-voted"; throw e;
          }
          var comment = (vote.comment || "").trim();
          /* لما الطالب يرسل رسالة/تعليق يظهر اسم المستخدم وصورته،
             ولما يقيّم تطلع للكل بعد (طلب Sayed 2027-01-01):
             تنأخذ من حسابه المحفوظ على جهازه إذا هو نفس المستخدم،
             والقواعد تتحقق إنها مطابقة لملفه في students عشان ما
             أحد ينتحل اسم غيره. */
          var identity = { username: "", photo: "" };
          try {
            var cached = JSON.parse(localStorage.getItem("thanawi-account-profile") || "null");
            if (cached && cached.uid === user.uid && !user.isAnonymous) {
              identity.username = String(cached.username || "").trim().toLowerCase().slice(0, 20);
              identity.photo = /^data:image\/(jpeg|png|webp);base64,/.test(cached.photo || "")
                ? String(cached.photo).slice(0, 120000) : "";
              if (!/^[a-z0-9_.]{3,20}$/.test(identity.username)) {
                identity = { username: "", photo: "" };
              }
            }
          } catch (e) {}
          tx.set(ref, {
            examKey: vote.examKey, examCode: vote.examCode, examDate: vote.examDate,
            uid: user.uid, stars: vote.stars, mood: vote.mood,
            username: identity.username, photo: identity.photo,
            createdAt: serverTime(), updatedAt: serverTime()
          });
          if (comment) {
            tx.set(db.collection("voteComments").doc(id), {
              examKey: vote.examKey, examCode: vote.examCode, examDate: vote.examDate,
              uid: user.uid, comment: comment.slice(0, 1000),
              username: identity.username, photo: identity.photo,
              stars: vote.stars, mood: vote.mood,
              createdAt: serverTime(), updatedAt: serverTime()
            });
          }
        });
      });
    });
  }


  // ---------- تعليقات الطلاب العامة + لايك/دس لايك ----------
  function subscribeComments(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("voteComments").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  function subscribeReactions(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("commentReactions").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  // لايك/دس لايك واحد لكل شخص على كل تعليق، قابل للتبديل أو الإلغاء (reaction=null)
  function setReaction(commentId, examKey, reaction) {
    return ensureUser().then(function (user) {
      var ref = db.collection("commentReactions").doc(commentId + "__" + user.uid);
      if (!reaction) return ref.delete();
      return ref.get().then(function (snap) {
        if (snap.exists) {
          return ref.update({ reaction: reaction, updatedAt: serverTime() });
        }
        return ref.set({
          commentId: commentId, examKey: examKey, uid: user.uid,
          reaction: reaction, createdAt: serverTime(), updatedAt: serverTime()
        });
      });
    });
  }

  // تفاعل إيموجي واحد بس لكل شخص على كل تعليق، بمستند ثابت
  // <commentId>__<uid>: اختيار إيموجي ثانٍ يبدّل الأول، والضغط على نفسه
  // يلغيه. المستندات القديمة المتعددة <commentId>__<uid>__<emoji> تُمحى
  // عند أول تفاعل جديد لصاحبها، والعرض يحسب واحدًا بس لكل شخص.
  function subscribeEmojiReactions(examKey, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("commentEmojiReactions").where("examKey", "==", examKey)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  // on=true يحط ذا الإيموجي (يبدّل أي إيموجي سابق له على نفس التعليق)،
  // وon=false يلغيه
  function setEmojiReaction(commentId, examKey, emoji, on) {
    return ensureUser().then(function (user) {
      var col = db.collection("commentEmojiReactions");
      var ref = col.doc(commentId + "__" + user.uid);
      return col.where("commentId", "==", commentId).get().then(function (snap) {
        var batch = db.batch();
        snap.forEach(function (doc) {
          var d = doc.data();
          if (d && d.uid === user.uid && doc.id !== ref.id) batch.delete(doc.ref);
        });
        if (!on) {
          batch.delete(ref);
        } else {
          batch.set(ref, {
            commentId: commentId, examKey: examKey, uid: user.uid,
            emoji: emoji, createdAt: serverTime(), updatedAt: serverTime()
          }, { merge: true });
        }
        return batch.commit();
      });
    });
  }

  // حذف تعليق (للأدمن بحساب Google فقط) مع تفاعلاته (لايك/دس لايك وإيموجي)
  function deleteComment(commentId) {
    return init().then(function () {
      if (!isAdminUser(auth.currentUser)) throw new Error("حذف التعليقات للأدمن بحساب Google فقط");
      return Promise.all([
        db.collection("commentReactions").where("commentId", "==", commentId).get(),
        db.collection("commentEmojiReactions").where("commentId", "==", commentId).get()
      ]).then(function (snaps) {
        var batch = db.batch();
        snaps.forEach(function (snap) {
          snap.forEach(function (doc) { batch.delete(doc.ref); });
        });
        batch.delete(db.collection("voteComments").doc(commentId));
        return batch.commit();
      });
    });
  }

  // حذف تقييم كامل (للأدمن بحساب Google فقط) مع تعليقه وتفاعلاته؛
  // ينعكس الحذف على كل الطلاب من اشتراكات Firestore مباشرة.
  function deleteVote(voteId) {
    return init().then(function () {
      if (!isAdminUser(auth.currentUser)) throw new Error("حذف التقييمات للأدمن بحساب Google فقط");
      return Promise.all([
        db.collection("commentReactions").where("commentId", "==", voteId).get(),
        db.collection("commentEmojiReactions").where("commentId", "==", voteId).get()
      ]).then(function (snaps) {
        var batch = db.batch();
        snaps.forEach(function (snap) {
          snap.forEach(function (doc) { batch.delete(doc.ref); });
        });
        batch.delete(db.collection("voteComments").doc(voteId));
        batch.delete(db.collection("votes").doc(voteId));
        return batch.commit();
      });
    });
  }

  // إغلاق/فتح التعليقات أو التقييمات على الموقع كله (حالة عامة في Firestore)
  function subscribeSetting(docId, onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("siteSettings").doc(docId).onSnapshot(function (snap) {
        onData(snap.exists && snap.data() && snap.data().closed === true);
      }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }
  function subscribeCommentSettings(onData, onError) {
    return subscribeSetting("comments", onData, onError);
  }
  function subscribeVoteSettings(onData, onError) {
    return subscribeSetting("votes", onData, onError);
  }

  function setSettingClosed(docId, closed, label) {
    return init().then(function () {
      var user = auth.currentUser;
      if (!isAdminUser(user)) throw new Error(label + " للأدمن بحساب Google فقط");
      return db.collection("siteSettings").doc(docId).set({
        closed: !!closed, updatedAt: serverTime(), updatedBy: user.uid
      });
    });
  }
  function setCommentsClosed(closed) {
    return setSettingClosed("comments", closed, "تسكير التعليقات");
  }
  function setVotesClosed(closed) {
    return setSettingClosed("votes", closed, "إيقاف التقييمات");
  }

  // قائمة الكلمات المحظورة: قراءة عامة عشان تنمنع عند الكل، وكتابة
  // للأدمن بحساب Google فقط. غياب المستند يعني قائمة البداية.
  function subscribeBlockedWords(onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("siteSettings").doc("blockedWords").onSnapshot(function (snap) {
        var data = snap.exists ? snap.data() : null;
        var words = data && Array.isArray(data.words)
          ? data.words.filter(function (w) { return typeof w === "string" && w.trim(); })
          : DEFAULT_BLOCKED_WORDS.slice();
        if (data && !(data.version >= BLOCKED_WORDS_VERSION)) {
          words = mergeDefaultBlockedWords(words);
        }
        onData(words);
      }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }
  function setBlockedWords(words) {
    return init().then(function () {
      var user = auth.currentUser;
      if (!isAdminUser(user)) throw new Error("الكلمات المحظورة للأدمن بحساب Google فقط");
      var clean = [];
      (Array.isArray(words) ? words : []).forEach(function (w) {
        w = String(w == null ? "" : w).trim().slice(0, 40);
        if (w && clean.indexOf(w) < 0 && clean.length < 500) clean.push(w);
      });
      return db.collection("siteSettings").doc("blockedWords").set({
        words: clean, version: BLOCKED_WORDS_VERSION,
        updatedAt: serverTime(), updatedBy: user.uid
      });
    });
  }

  function myUid() {
    return ensureUser().then(function (user) { return user.uid; });
  }

  // ---------- عدّاد الزوار الحقيقي (زيارات + زوار فريدين لكل جهاز) ----------
  function recordVisit() {
    return ensureUser().then(function (user) {
      var visitorRef = db.collection("visitors").doc(user.uid);
      var statsRef = db.collection("siteStats").doc("main");
      return db.runTransaction(function (tx) {
        return Promise.all([tx.get(visitorRef), tx.get(statsRef)]).then(function (snaps) {
          var vSnap = snaps[0], sSnap = snaps[1];
          var now = serverTime();
          if (vSnap.exists) {
            tx.update(visitorRef, { visits: (vSnap.data().visits || 0) + 1, lastSeen: now });
          } else {
            tx.set(visitorRef, { uid: user.uid, visits: 1, firstSeen: now, lastSeen: now });
          }
          if (sSnap.exists) {
            var s = sSnap.data();
            tx.update(statsRef, {
              visits: (s.visits || 0) + 1,
              uniqueVisitors: (s.uniqueVisitors || 0) + (vSnap.exists ? 0 : 1),
              updatedAt: now
            });
          } else {
            tx.set(statsRef, { visits: 1, uniqueVisitors: 1, updatedAt: now });
          }
        });
      });
    });
  }

  function subscribeVisitorStats(onData, onError) {
    var unsub = null, cancelled = false;
    init().then(function () {
      if (cancelled) return;
      unsub = db.collection("siteStats").doc("main").onSnapshot(function (snap) {
        onData(snap.exists ? snap.data() : { visits: 0, uniqueVisitors: 0 });
      }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  // ---------- تسليمات ملفات الزوار (يقرأها المشرف فقط) ----------
  function createSubmission(sub) {
    return ensureUser().then(function (user) {
      var data = {
        title: sub.title.slice(0, 200),
        subjectCode: sub.subjectCode || "",
        kind: (sub.kind === "summary" || sub.kind === "exam") ? sub.kind : "",
        level: sub.level || 0,
        url: sub.url || "",
        fileName: sub.fileName || "",
        fileSize: sub.fileSize || 0,
        fileDataUrl: sub.fileDataUrl || "",
        senderName: (sub.senderName || "").slice(0, 100),
        teacherName: (sub.teacherName || "").slice(0, 100),
        note: (sub.note || "").slice(0, 1000),
        status: "pending",
        uid: user.uid,
        createdAt: serverTime()
      };
      return db.collection("submissions").add(data).then(function (ref) { return ref.id; });
    });
  }

  function listSubmissions() {
    return init().then(function () {
      return db.collection("submissions").orderBy("createdAt", "desc").limit(100).get()
        .then(function (snap) {
          var list = [];
          snap.forEach(function (doc) {
            var d = doc.data(); d.id = doc.id; list.push(d);
          });
          return list;
        });
    });
  }

  function updateSubmission(id, status) {
    return init().then(function () {
      return db.collection("submissions").doc(id).update({
        status: status,
        reviewedAt: serverTime(),
        reviewedBy: auth.currentUser ? auth.currentUser.uid : ""
      });
    });
  }


  // ---------- ملفات مرفوعة من الطلاب (أجزاء في Firestore، حد 5MB) ----------
  // الملف معلّق (pending) ولا يقرأ أجزاءه إلا الأدمن أو صاحبه، وبعد اعتماد
  // الأدمن تصير الأجزاء عامة فينزّله الكل من بطاقة المادة.
  var UPLOAD_CHUNK = 600000;
  function createUploadedFile(meta, base64) {
    return ensureUser().then(function (user) {
      var chunks = [];
      for (var i = 0; i < base64.length; i += UPLOAD_CHUNK) chunks.push(base64.slice(i, i + UPLOAD_CHUNK));
      var data = {
        title: String(meta.title || "").slice(0, 200),
        subjectCode: meta.subjectCode || "",
        kind: (meta.kind === "summary" || meta.kind === "exam") ? meta.kind : "summary",
        teacherName: String(meta.teacherName || "").slice(0, 100),
        fileName: String(meta.fileName || "").slice(0, 200),
        fileType: meta.fileType || "application/octet-stream",
        fileSize: meta.fileSize || 0,
        chunks: chunks.length,
        status: "pending",
        uid: user.uid,
        createdAt: serverTime()
      };
      return db.collection("uploadedFiles").add(data).then(function (ref) {
        var batch = db.batch();
        chunks.forEach(function (part, idx) {
          batch.set(ref.collection("chunks").doc(String(idx)), { uid: user.uid, idx: idx, data: part });
        });
        return batch.commit().then(function () { return ref.id; });
      });
    });
  }

  function listUploadedFiles() {
    return init().then(function () {
      return db.collection("uploadedFiles").orderBy("createdAt", "desc").limit(100).get()
        .then(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var d = doc.data(); d.id = doc.id; list.push(d); });
          return list;
        });
    });
  }

  function updateUploadedFile(id, status) {
    return init().then(function () {
      return db.collection("uploadedFiles").doc(id).update({
        status: status,
        reviewedAt: serverTime(),
        reviewedBy: auth.currentUser ? auth.currentUser.uid : ""
      });
    });
  }

  function downloadUploadedFile(id) {
    return init().then(function () {
      var ref = db.collection("uploadedFiles").doc(id);
      return ref.get().then(function (snap) {
        if (!snap.exists) throw new Error("الملف غير موجود");
        var meta = snap.data();
        return ref.collection("chunks").orderBy("idx").get().then(function (qs) {
          var b64 = "";
          qs.forEach(function (doc) { b64 += doc.data().data || ""; });
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          return { blob: new Blob([bytes], { type: meta.fileType || "application/octet-stream" }),
                   fileName: meta.fileName || meta.title || "file", title: meta.title || "" };
        });
      });
    });
  }

  // ---------- شكاوى الطلاب (خاصة: صاحبها والأدمن فقط) ----------
  function createComplaint(message) {
    return ensureUser().then(function (user) {
      return db.collection("complaints").add({
        uid: user.uid,
        message: String(message || "").trim().slice(0, 2000),
        status: "pending",
        adminReply: "",
        createdAt: serverTime(),
        updatedAt: serverTime()
      }).then(function (ref) { return ref.id; });
    });
  }

  function subscribeMyComplaints(onData, onError) {
    var unsub = null, cancelled = false;
    ensureUser().then(function (user) {
      if (cancelled) return;
      unsub = db.collection("complaints").where("uid", "==", user.uid)
        .onSnapshot(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var x = doc.data(); x.id = doc.id; list.push(x); });
          list.sort(function (a, b) {
            var ta = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
            var tb = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
            return tb - ta;
          });
          onData(list);
        }, function (err) { if (onError) onError(err); });
    }).catch(function (err) { if (onError) onError(err); });
    return function () { cancelled = true; if (unsub) unsub(); };
  }

  function listComplaints() {
    return init().then(function () {
      return db.collection("complaints").orderBy("createdAt", "desc").limit(100).get()
        .then(function (snap) {
          var list = [];
          snap.forEach(function (doc) { var d = doc.data(); d.id = doc.id; list.push(d); });
          return list;
        });
    });
  }

  function replyComplaint(id, reply, status) {
    return init().then(function () {
      if (!isAdminUser(auth.currentUser)) throw new Error("الرد على الشكاوى للأدمن بحساب Google فقط");
      return db.collection("complaints").doc(id).update({
        adminReply: String(reply || "").trim().slice(0, 2000),
        status: status || "answered",
        repliedBy: auth.currentUser.uid,
        updatedAt: serverTime()
      });
    });
  }

  // ---------- تعديلات المشرف (قراءة عامة، كتابة للمشرف فقط) ----------
  function loadContent() {
    return init().then(function () {
      return db.collection("siteContent").doc("main").get().then(function (snap) {
        if (!snap.exists) return null;
        var d = snap.data();
        return d && d.content ? d.content : null;
      });
    });
  }

  function isAdminEmailAddress(email) {
    return !isPlaceholder(adminEmail) &&
      String(email || "").trim().toLowerCase() === adminEmail.toLowerCase();
  }

  function isAdminUser(user) {
    return !!(user && !user.isAnonymous && user.emailVerified &&
      isAdminEmailAddress(user.email));
  }

  function saveContent(content) {
    return init().then(function () {
      var user = auth.currentUser;
      if (!isAdminUser(user)) {
        throw new Error("نشر التعديلات للكل يحتاج دخول المشرف بحساب Google من لوحة المشرف");
      }
      if (JSON.stringify(content).length > 800000) {
        throw new Error("حجم التعديلات كبير جدًا للنشر");
      }
      return db.collection("siteContent").doc("main").set({
        content: content,
        updatedAt: serverTime(),
        updatedBy: user.uid
      });
    });
  }

  // ---------- دخول المشرف بحساب Google ----------
  function adminSignIn() {
    return init().then(function () {
      var provider = new window.firebase.auth.GoogleAuthProvider();
      if (!isPlaceholder(adminEmail)) provider.setCustomParameters({ login_hint: adminEmail });
      // النافذة المنبثقة أولًا حتى على الجوال: الـredirect عبر نطاق
      // firebaseapp.com يفشل بـauth/internal-error لما المتصفح يحجب
      // تخزين الطرف الثالث، والنافذة ما تحتاج ذاك التخزين
      return auth.signInWithPopup(provider).then(function (cred) { return cred.user; })
        .catch(function (err) {
          if (err && (err.code === "auth/popup-blocked" || err.code === "auth/cancelled-popup-request")) {
            return auth.signInWithRedirect(provider).then(function () { return null; });
          }
          throw err;
        });
    });
  }

  // إحصائيات المشرف الحقيقية من Firestore بس، بلا أرقام هذا الجهاز
  function countOf(query) {
    if (query.count) return query.count().get().then(function (s) { return s.data().count; });
    return query.get().then(function (s) { return s.size; });
  }
  function adminStats() {
    return init().then(function () {
      var admin = isAdminUser(auth.currentUser);
      var jobs = [
        db.collection("siteStats").doc("main").get(),
        countOf(db.collection("votes")),
        countOf(db.collection("voteComments")),
        admin ? countOf(db.collection("submissions").where("status", "==", "pending")) : Promise.resolve(null),
        admin ? countOf(db.collection("uploadedFiles").where("status", "==", "pending")) : Promise.resolve(null)
      ];
      return Promise.all(jobs).then(function (r) {
        var s = r[0].exists ? r[0].data() : {};
        return {
          uniqueVisitors: Number(s.uniqueVisitors || 0),
          visits: Number(s.visits || 0),
          votes: r[1], comments: r[2],
          pendingSubmissions: r[3], pendingUploads: r[4]
        };
      });
    });
  }

  function signOut() {
    return init().then(function () { return auth.signOut(); });
  }

  function onAuth(cb) {
    authListeners.push(cb);
    if (auth) cb(auth.currentUser);
  }

  function currentUser() { return auth ? auth.currentUser : null; }

  window.ThanawiDB = {
    isConfigured: isConfigured,
    init: init,
    subscribeVotes: subscribeVotes,
    submitVote: submitVote,
    subscribeComments: subscribeComments,
    deleteComment: deleteComment,
    deleteVote: deleteVote,
    subscribeCommentSettings: subscribeCommentSettings,
    setCommentsClosed: setCommentsClosed,
    subscribeVoteSettings: subscribeVoteSettings,
    setVotesClosed: setVotesClosed,
    defaultBlockedWords: DEFAULT_BLOCKED_WORDS.slice(),
    blockedWordsVersion: BLOCKED_WORDS_VERSION,
    mergeDefaultBlockedWords: mergeDefaultBlockedWords,
    containsBlockedWord: containsBlockedWord,
    subscribeBlockedWords: subscribeBlockedWords,
    setBlockedWords: setBlockedWords,
    subscribeReactions: subscribeReactions,
    setReaction: setReaction,
    subscribeEmojiReactions: subscribeEmojiReactions,
    setEmojiReaction: setEmojiReaction,
    myUid: myUid,
    recordVisit: recordVisit,
    subscribeVisitorStats: subscribeVisitorStats,
    createSubmission: createSubmission,
    listSubmissions: listSubmissions,
    updateSubmission: updateSubmission,
    createUploadedFile: createUploadedFile,
    listUploadedFiles: listUploadedFiles,
    updateUploadedFile: updateUploadedFile,
    downloadUploadedFile: downloadUploadedFile,
    createComplaint: createComplaint,
    subscribeMyComplaints: subscribeMyComplaints,
    listComplaints: listComplaints,
    replyComplaint: replyComplaint,
    loadContent: loadContent,
    saveContent: saveContent,
    adminSignIn: adminSignIn,
    googleRedirectResult: function () { return init().then(function () { return redirectPromise; }); },
    adminStats: adminStats,
    signOut: signOut,
    onAuth: onAuth,
    currentUser: currentUser,
    isAdminUser: isAdminUser,
    isAdminEmailAddress: isAdminEmailAddress,
    adminEmailConfigured: function () { return !isPlaceholder(adminEmail); }
  };
})();
