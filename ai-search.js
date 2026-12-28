// بحث ذكي في الرئيسية: يفهم كلام الطالب بلهجته وأخطاءه الإملائية
// ويوصله مباشرة للمادة أو الامتحان أو الحافلة أو البث أو الحاسبة أو الشكاوى.
// بحث ذكي بقواعد ومطابقة كلمات داخل المتصفح، مو ذكاء اصطناعي حي.
(function () {
  "use strict";
  var SYN = {
    "شلون":"كيف","اشلون":"كيف","ازاي":"كيف","وين":"اين","فين":"اين","وينه":"اين","وينها":"اين",
    "ابي":"ابي","ابغى":"ابي","اريد":"ابي","ودي":"ابي","عايز":"ابي","ابيه":"ابي","ابيها":"ابي",
    "مافي":"مفقود","مافيه":"مفقود","مافيها":"مفقود","ناقص":"مفقود","مايطلع":"مفقود","مايبين":"مفقود",
    "امتحانات":"امتحان","اختبار":"امتحان","اختبارات":"امتحان","الامتحان":"امتحان",
    "ملخصات":"ملخص","الملخص":"ملخص","الملخصات":"ملخص",
    "حافلات":"حافله","الحافلات":"حافله","باص":"حافله","باصات":"حافله","الباص":"حافله",
    "قروبات":"قروب","جروب":"قروب","القروب":"قروب","مجموعه":"قروب",
    "واتس":"واتساب","الواتساب":"واتساب","وتساب":"واتساب",
    "مواد":"ماده","الماده":"ماده","مقرر":"ماده","مقررات":"ماده",
    "ملفات":"ملف","الملف":"ملف","لينك":"رابط","الرابط":"رابط",
    "درجات":"درجه","علامه":"درجه","نتائج":"درجه",
    "بثوث":"بث","لايف":"بث","كتب":"كتاب","الكتاب":"كتاب","دروس":"درس","الدروس":"درس",
    "باجر":"باجر","باكر":"باجر","غدا":"باجر","بكره":"باجر",
    "ادمن":"ادمن","الادمن":"ادمن","مشرف":"ادمن","ادمنز":"ادمن",
    "قناه":"قناه","القناه":"قناه","ساعات":"ساعه","معدلي":"معدل","المعدل":"معدل",
    "انجليزي":"انج","الانجليزي":"انج","انقلش":"انج","english":"انج",
    "رياضيات":"ريض","الرياضيات":"ريض","حساب":"ريض",
    "عربي":"عرب","العربي":"عرب","لغه":"عرب",
    "فيزياء":"فيز","الفيزياء":"فيز","كيمياء":"كيم","الكيمياء":"كيم",
    "احياء":"حيا","الاحياء":"حيا","بيولوجي":"حيا",
    "اقتصاد":"قصد","القصد":"قصد","محاسبه":"محا","اداره":"ادر","تقنيه":"تقن",
    "اجتماعيات":"اجا","جغرافيا":"اجا","تاريخ":"اجا","وطنيه":"وطن","اسريه":"اسر",
    "بدنيه":"بدن","رياضه":"بدن","فنون":"فنو","ماليه":"مال","بنوك":"بنك","جوده":"جود"
  };
  function norm(s) {
    var t = String(s || "").toLowerCase()
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[؟?!.,،؛:()\[\]{}"'«»\-_/\\|@#$%^&*+=<>~`]/g, " ")
      .replace(/(.)\1{2,}/g, "$1").replace(/\s+/g, " ").trim();
    t = t.replace(/ما فيه|ما فيها|ما في|مو موجود|مش موجود|غير موجود|غير متاح|مو متاح/g, "مفقود")
         .replace(/واتس اب/g, "واتساب")
         .replace(/ساعه ذهبيه|الساعه الذهبيه|مراجعه ذهبيه/g, "بث")
         .replace(/دروس مطلوبه|الدروس المطلوبه|الدرس المطلوب/g, "مطلوبه")
         .replace(/امتحانات سابقه|امتحان سابق|اسئله سابقه/g, "سابق");
    return t.split(" ").map(function (w) { return SYN[w] || w; }).join(" ");
  }
  function stem(w) { return w.replace(/^ال/, "").replace(/(ها|هم|كم|نا|ني|تي|ات|ين|ون|ه|ي)$/, ""); }
  function editDist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    var dp = [], i, j;
    for (i = 0; i <= a.length; i++) dp.push([i]);
    for (j = 1; j <= b.length; j++) dp[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    return dp[a.length][b.length];
  }
  function tokenMatch(tok, key) {
    if (tok === key) return 3;
    if (stem(tok) === stem(key) && stem(key).length >= 3) return 2;
    if (key.length >= 4 && editDist(tok, key) <= 1) return 2;
    if (key.length >= 7 && editDist(tok, key) <= 2) return 1;
    if (tok.length >= 3 && key.indexOf(tok) === 0) return 1;
    return 0;
  }
  function has(toks, keys) {
    return keys.some(function (k) {
      var nk = norm(k);
      return toks.some(function (t) { return tokenMatch(t, nk) >= 2; });
    });
  }
  function subjectCode(text) {
    var m = String(text || "").match(/([؀-ۿ]{2,4})\s?(\d{3})/);
    return m ? m[1] + m[2] : "";
  }
  function codes() { return typeof SUBJECT_CODES !== "undefined" ? SUBJECT_CODES : []; }
  function examOf(code) {
    if (typeof EXAMS === "undefined") return null;
    for (var i = 0; i < EXAMS.length; i++) if (EXAMS[i][2] === code) return EXAMS[i];
    return null;
  }
  function goldenOf(code) {
    if (typeof GOLDEN === "undefined") return null;
    var today = new Date().toISOString().slice(0, 10);
    var upcoming = GOLDEN.filter(function (g) { return (!code || g[2] === code) && g[0] >= today; });
    upcoming.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
    return upcoming[0] || null;
  }
  function fileCount(code) {
    if (typeof SUBJECT_FILES === "undefined") return 0;
    return SUBJECT_FILES.filter(function (f) { return f[0] === code; }).length;
  }
  function subjHref(code) { return "?subject=" + encodeURIComponent(code) + "#subjects"; }

  function search(query) {
    var t = norm(query), toks = t.split(" ").filter(Boolean);
    if (!toks.length) return [];
    var code = subjectCode(query);
    var results = [];
    function add(score, icon, title, sub, href, external) {
      results.push({ score: score, icon: icon, title: title, sub: sub, href: href, external: !!external });
    }
    var wantSummary = has(toks, ["ملخص", "مفقود"]);
    var wantPast = has(toks, ["سابق", "نماذج"]);
    var wantBook = has(toks, ["كتاب"]);
    var wantLessons = has(toks, ["مطلوبه", "مطلوب", "ادرس", "مذاكره"]);
    var wantExam = has(toks, ["امتحان", "متى", "جدول", "فتره", "موعد", "باجر"]);
    var wantBus = has(toks, ["حافله", "عوده", "ترجع"]);
    var wantGolden = has(toks, ["بث", "ذهبيه", "لقاء", "تيمز", "مراجعه"]);
    var wantGpa = has(toks, ["معدل", "حاسبه", "تراكمي", "فصلي", "درجه"]);
    var wantComplaint = has(toks, ["شكوى", "شكاوى", "مشكله", "ادمن", "مساعده", "ساعدني", "رقم", "تلفون", "هاتف", "صاحب", "تواصل"]);
    var wantGroup = has(toks, ["قروب", "قناه", "انضم", "واتساب"]);
    var wantRating = has(toks, ["تقييم", "نجوم", "تصويت", "تعليق"]);

    // مواد مطابقة: رمز كامل أو اسم مادة أو خطأ إملائي
    var matched = [];
    codes().forEach(function (c) {
      var score = 0;
      if (code && c === code) score += 50;
      var prefix = c.replace(/\d+$/, ""), num = c.replace(/^\D+/, "");
      toks.forEach(function (tok) {
        score += tokenMatch(tok, norm(prefix)) * 4;
        if (tok === num) score += 8;
        if (norm(c) === tok) score += 40;
      });
      if (score >= 8) matched.push({ code: c, score: score });
    });
    matched.sort(function (a, b) { return b.score - a.score; });
    var top = matched.slice(0, code ? 1 : 4);

    top.forEach(function (m) {
      var c = m.code, ex = examOf(c), n = fileCount(c);
      var base = m.score;
      if (wantExam || wantBus) {
        add(base + 30, wantBus ? "🚌" : "📝",
          (wantBus ? "حافلات امتحان " : "امتحان ") + c,
          ex ? ex[1] + " " + ex[0] + " · " + ex[3] + "–" + ex[4] + (ex[5] ? " · +" + ex[5] : "") + " · الحافلات: " + ex[6]
             : "موعد الامتحان والحافلات داخل بطاقة المادة",
          subjHref(c));
      }
      if (wantGolden) {
        var g = goldenOf(c);
        add(base + 28, "⭐", "بث الساعة الذهبية " + c,
          g ? g[1] + " " + g[0] + " · " + g[4] + " · " + g[3] : "بثوث المراجعة الذهبية",
          g && g[5] ? g[5] : "#golden", !!(g && g[5]));
      }
      add(base + (wantSummary || wantPast || wantBook || wantLessons ? 26 : 20),
        wantBook ? "🏫" : wantLessons ? "📖" : wantPast ? "📝" : "📚",
        c + (wantBook ? " — كتاب المادة" : wantLessons ? " — الدروس المطلوبة" :
             wantPast ? " — امتحاناتها السابقة" : wantSummary ? " — ملخصات المادة" : " — بطاقة المادة"),
        (n ? n + " ملف · " : "") + "ملخصات وامتحانات سابقة ودروس مطلوبة وكتاب" +
          (ex ? " · امتحانها " + ex[1] + " " + ex[3] : ""),
        subjHref(c));
    });

    if (wantBus && !top.length)
      add(30, "🚌", "أقرب امتحان وأوقات الحافلات", "فترات أقرب امتحان وأوقات عودة الحافلات", "#buses");
    if (wantExam && !top.length)
      add(29, "📝", "جدول الامتحانات القادمة", "كل الأيام بالفترات الثلاث والدقائق المضافة والحافلات", "#exams");
    if (wantGolden && !top.length) {
      var g2 = goldenOf("");
      add(28, "⭐", "بثوث الساعة الذهبية",
        g2 ? "أقرب بث: " + g2[2] + " · " + g2[1] + " " + g2[4] + " · " + g2[3] : "حصص مراجعة أونلاين على Teams",
        "#golden");
    }
    if (wantGpa)
      add(27, "🧮", "حاسبة المعدل", "احسب معدلك الفصلي والتراكمي بساعات موادك الصحيحة", "gpa.html");
    if (wantComplaint)
      add(27, "🛎️", "الشكاوى والمساعدة", "أسئلة شائعة ورد فوري وأرقام الأدمنز على واتساب", "complaints.html");
    if (wantRating)
      add(24, "⭐", "تقييم الامتحان", "يفتح في نص وقت الامتحان — نجوم وخيارات بحرينية", "#vote");
    if (wantGroup && typeof LINKS !== "undefined") {
      if (has(toks, ["قناه"]))
        add(26, "📣", "قناة الواتساب", "قناة ملخصات الثانوي على واتساب", LINKS.channel, true);
      else {
        var lv = has(toks, ["اول", "الاول", "1"]) ? 1 : has(toks, ["ثاني", "الثاني", "2"]) ? 2 :
                 has(toks, ["ثالث", "الثالث", "3"]) ? 3 : 0;
        [[1, "أول"], [2, "ثاني"], [3, "ثالث"]].forEach(function (g) {
          add(g[0] === lv ? 32 : 25, "💬", "قروب " + g[1] + " ثانوي",
            "قروب الواتساب ل" + g[1] + " ثانوي", LINKS.groups[g[0]], true);
        });
        add(24, "📣", "قناة الواتساب", "قناة ملخصات الثانوي على واتساب", LINKS.channel, true);
      }
    }
    if (wantLessons && !top.length)
      add(23, "📖", "الدروس المطلوبة", "شرائح الخطة الرسمية لكل مادة", "#lessons");
    if ((wantSummary || wantPast || wantBook) && !top.length)
      add(22, "📚", "المواد وملخصاتها", "اختر مادتك وبتطلع ملفاتها داخل بطاقتها", "#subjects");

    results.sort(function (a, b) { return b.score - a.score; });
    var seen = {}, out = [];
    results.forEach(function (r) {
      var k = r.title + "|" + r.href;
      if (!seen[k]) { seen[k] = 1; out.push(r); }
    });
    return out.slice(0, 6);
  }

  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", function () {
    var input = document.getElementById("ai-search-input");
    var box = document.getElementById("ai-search-results");
    if (!input || !box) return;
    var timer = null, active = -1;
    function render() {
      var q = input.value.trim();
      active = -1;
      if (q.length < 2) { box.hidden = true; box.innerHTML = ""; return; }
      var list = search(q);
      box.innerHTML = "";
      if (!list.length) {
        var none = document.createElement("p");
        none.className = "ai-search-none";
        none.textContent = "ما لقيت نتيجة أكيدة 🙏 جرّب رمز المادة مثل انج101، أو اكتب مشكلتك في الشكاوى والمساعدة.";
        box.appendChild(none);
        var a = document.createElement("a");
        a.className = "ai-search-result"; a.href = "complaints.html";
        a.innerHTML = "<span class=\"ai-search-icon\">🛎️</span><span class=\"ai-search-text\"><b>الشكاوى والمساعدة</b><small>رد فوري وأرقام الأدمنز على واتساب</small></span><span class=\"ai-search-arrow\">←</span>";
        box.appendChild(a);
      }
      list.forEach(function (r) {
        var a = document.createElement("a");
        a.className = "ai-search-result"; a.href = r.href;
        if (r.external) { a.target = "_blank"; a.rel = "noopener"; }
        var icon = document.createElement("span"); icon.className = "ai-search-icon"; icon.textContent = r.icon;
        var text = document.createElement("span"); text.className = "ai-search-text";
        var b = document.createElement("b"); b.textContent = r.title;
        var small = document.createElement("small"); small.textContent = r.sub;
        text.appendChild(b); text.appendChild(small);
        var arrow = document.createElement("span"); arrow.className = "ai-search-arrow"; arrow.textContent = "←";
        a.appendChild(icon); a.appendChild(text); a.appendChild(arrow);
        box.appendChild(a);
      });
      box.hidden = false;
    }
    input.addEventListener("input", function () {
      clearTimeout(timer); timer = setTimeout(render, 120);
    });
    input.addEventListener("keydown", function (ev) {
      var items = box.querySelectorAll(".ai-search-result");
      if (ev.key === "Enter" && items.length) {
        ev.preventDefault();
        (items[active] || items[0]).click();
      } else if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        active = ev.key === "ArrowDown"
          ? Math.min(active + 1, items.length - 1)
          : Math.max(active - 1, 0);
        items.forEach(function (n, i) { n.classList.toggle("active", i === active); });
      } else if (ev.key === "Escape") { box.hidden = true; }
    });
    document.querySelectorAll("[data-ai-example]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        input.value = chip.getAttribute("data-ai-example");
        render(); input.focus();
      });
    });
  });
  if (typeof module !== "undefined" && module.exports) module.exports = { search: search, norm: norm };
})();
