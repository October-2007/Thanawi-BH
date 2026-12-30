// بحث ذكي في الرئيسية: يفهم كلام الطالب بلهجته وأخطاءه الإملائية
// ويوصله مباشرة لملف الملخص/الامتحان باسمه أو اسم صاحبه، أو للمادة أو الامتحان أو البث.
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
    "بثوث":"بث","لايف":"بث","مراجعه":"بث","مراجعات":"بث","المراجعه":"بث","المراجعات":"بث","كتب":"كتاب","الكتاب":"كتاب","دروس":"درس","الدروس":"درس",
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
         .replace(/ساعه ذهبيه|الساعه الذهبيه|مراجعه ذهبيه|حصه مراجعه|حصص مراجعه|حصه بث/g, "بث")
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
    var t = String(text || "").replace(/[٠-٩]/g, function (d) {
      return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
    });
    var m = t.match(/([؀-ۿ]{2,4})\s?(\d{3})/);
    return m ? m[1] + m[2] : "";
  }
  function codes() { return typeof SUBJECT_CODES !== "undefined" ? SUBJECT_CODES : []; }
  function examOf(code) {
    if (typeof EXAMS === "undefined") return null;
    for (var i = 0; i < EXAMS.length; i++) if (EXAMS[i][2] === code) return EXAMS[i];
    return null;
  }
  // «مراجعة» عند الطلاب تعني بث الساعة الذهبية
  var GOLDEN_DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  function bahrainNow(override) {
    if (override && override.date) return override;
    try {
      var parts = {};
      new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bahrain", year: "numeric",
        month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
        .formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; });
      return { date: parts.year + "-" + parts.month + "-" + parts.day,
               minutes: Number(parts.hour) * 60 + Number(parts.minute) };
    } catch (e) {
      var d = new Date();
      return { date: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
               String(d.getDate()).padStart(2, "0"), minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function addDaysISO(iso, n) {
    var p = iso.split("-").map(Number);
    return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10);
  }
  function fmtISODate(iso) { var p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  function dayNameISO(iso) {
    var p = iso.split("-").map(Number);
    return GOLDEN_DAYS[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()];
  }
  function goldenTimes(timeText) {
    var ms = String(timeText || "").match(/(\d{1,2}):(\d{2})/g) || [];
    function toMin(t) {
      var m = t.match(/(\d{1,2}):(\d{2})/), h = Number(m[1]);
      if (/ظهرًا|عصرًا|مساءً|ليلًا/.test(timeText) && h < 12) h += 12;
      return h * 60 + Number(m[2]);
    }
    var start = ms.length ? toMin(ms[0]) : 0;
    var end = ms.length > 1 ? toMin(ms[1]) : start + 60;
    if (end <= start) end += 12 * 60;
    return { start: start, end: end };
  }
  function allGolden() {
    if (typeof GOLDEN === "undefined") return [];
    var edits = (typeof SiteAdmin !== "undefined" && SiteAdmin.goldenEdits) ? SiteAdmin.goldenEdits() : {};
    var all = GOLDEN.map(function (g, i) {
      var item = { date: g[0], day: g[1], code: g[2], teacher: g[3], time: g[4], url: g[5] };
      var ed = edits[i];
      if (ed) ["date", "day", "code", "teacher", "time"].forEach(function (f) {
        if (ed[f] != null) item[f] = ed[f];
      });
      return item;
    });
    if (typeof SiteAdmin !== "undefined" && SiteAdmin.goldenExtra) {
      SiteAdmin.goldenExtra().forEach(function (g) {
        all.push({ date: g.date, day: dayNameISO(g.date), code: g.code,
                   teacher: g.teacher, time: g.time, url: g.url });
      });
    }
    all.sort(function (x, y) {
      if (x.date !== y.date) return x.date < y.date ? -1 : 1;
      return goldenTimes(x.time).start - goldenTimes(y.time).start;
    });
    return all;
  }
  function upcomingGolden(code, now) {
    return allGolden().filter(function (g) {
      return (!code || g.code === code) &&
        (g.date > now.date || (g.date === now.date && goldenTimes(g.time).end > now.minutes));
    });
  }
  function goldenOn(date, code, now) {
    return allGolden().filter(function (g) {
      return g.date === date && (!code || g.code === code) &&
        (date > now.date || goldenTimes(g.time).end > now.minutes);
    });
  }
  function describeGolden(g) {
    return g.day + " " + fmtISODate(g.date) + " · " + g.time + (g.teacher ? " · " + g.teacher : "");
  }
  function fileCount(code) {
    if (typeof SUBJECT_FILES === "undefined") return 0;
    return SUBJECT_FILES.filter(function (f) { return f[0] === code; }).length;
  }
  function subjHref(code) { return "?subject=" + encodeURIComponent(code) + "#subjects"; }

  // أسماء ملفات الملخصات والامتحانات السابقة وأصحابها كما هي في اسم الملف/بياناته
  var FILE_ALIASES = {
    "romisaa":"رميساء", "rumaisa":"رميساء", "elhaw":"الحو", "alhaw":"الحو",
    "mahmoud":"محمود", "mustafa":"مصطفى", "basil":"باسل", "alsabody":"الصابودي",
    "wael":"وائل", "aldasogy":"الدسوقي", "abdulillah":"عبدالله", "ali":"علي"
  };
  function fileNorm(s) {
    var t = String(s || "").replace(/[٠-٩]/g, function (d) {
      return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
    }).replace(/([؀-ۿ])(\d)/g, "$1 $2").replace(/(\d)([؀-ۿ])/g, "$1 $2");
    return norm(t).split(" ").map(function (w) { return FILE_ALIASES[w] || w; }).join(" ");
  }
  function fileKind(group, type) {
    if (/^دروس(\s|$)/.test(String(group || "").trim())) return "recording";
    if (/امتحان|اختبار|final exam/i.test(group || "") ||
        /امتحان|إجابة|محاكاة/.test(type || "")) return "exam";
    return "summary";
  }
  function allFiles() {
    var out = [];
    if (typeof SUBJECT_FILES !== "undefined") SUBJECT_FILES.forEach(function (f) {
      out.push({ code: f[0], title: f[1], url: f[2], group: f[3] || "",
                 kind: fileKind(f[3], "") });
    });
    if (typeof ALMANAHJ_FILES !== "undefined") ALMANAHJ_FILES.forEach(function (f) {
      out.push({ code: f.code || "", title: f.title, url: f.url,
                 group: f.type || "", kind: fileKind("", f.type) });
    });
    // ملفات أضافها المشرف/اعتمدها وتننشر للكل
    if (typeof SiteAdmin !== "undefined" && SiteAdmin.subjectFilesExtra) {
      codes().forEach(function (c) {
        ["summary", "exam"].forEach(function (kind) {
          SiteAdmin.subjectFilesExtra(c, kind).forEach(function (f) {
            out.push({ code: c, title: f.title + (f.teacherName ? " · المعلم " + f.teacherName : ""),
                       url: f.url || ("?subject=" + encodeURIComponent(c) + "#subjects"), group: "", kind: kind });
          });
        });
      });
    }
    return out;
  }
  var FILE_GENERIC = { "ابي":1, "اين":1, "كيف":1, "متى":1, "ملخص":1, "امتحان":1,
    "سابق":1, "ملف":1, "رابط":1, "ماده":1, "مفقود":1, "بث":1, "كتاب":1,
    "مطلوبه":1, "مطلوب":1, "حافله":1, "معدل":1, "قروب":1, "واتساب":1,
    "ادمن":1, "في":1, "من":1, "على":1, "الى":1, "عن":1, "مع":1, "او":1,
    "pdf":1, "mp4":1, "ال":1 };
  function fileResults(query, code, wantSummary, wantPast) {
    var toks = fileNorm(query).split(" ").filter(Boolean);
    var codePrefix = code ? norm(code.replace(/\d+$/, "")) : "";
    var codeNum = code ? code.replace(/^\D+/, "") : "";
    var specific = toks.filter(function (tok) {
      return !FILE_GENERIC[tok] && tok !== codePrefix && tok !== codeNum &&
             tok !== norm(code) && tok.length >= 2;
    });
    if (!specific.length) return [];
    var phrase = specific.join(" ");
    var scored = [];
    allFiles().forEach(function (f) {
      if (code && f.code !== code) return;
      var titleNorm = fileNorm(f.title);
      var titleToks = titleNorm.split(" ").filter(Boolean);
      var hay = titleNorm + " " + fileNorm(f.code) + " " + fileNorm(f.group);
      var score = 0, matched = 0;
      specific.forEach(function (tok) {
        var best = 0;
        titleToks.forEach(function (tt) {
          var m = tokenMatch(tok, tt);
          if (m > best) best = m;
          if (tt.length >= 3 && tok.length >= 3 &&
              (tt.indexOf(tok) !== -1 || tok.indexOf(tt) !== -1)) best = Math.max(best, 2);
        });
        if (best) { matched++; score += best * 14; }
      });
      if (!matched) return;
      // سؤال من كلمتين أو أكثر لازم يطابق أغلب كلماته، عشان ما تطلع ملفات غلط
      if (specific.length > 1 && matched < Math.ceil(specific.length * 0.6)) return;
      if (matched === specific.length) score += 45;
      if (phrase.length >= 3 && titleNorm.indexOf(phrase) !== -1) score += 55;
      if (titleNorm.indexOf(specific[0]) === 0) score += 12;
      if (code && f.code === code) score += 35;
      if (wantPast && f.kind === "exam") score += 18;
      if (wantSummary && f.kind === "summary") score += 18;
      if (hay.indexOf(phrase) !== -1 && titleNorm.indexOf(phrase) === -1) score += 8;
      scored.push({ file: f, score: score });
    });
    scored.sort(function (a, b) {
      return b.score - a.score || a.file.title.localeCompare(b.file.title, "ar");
    });
    var seen = {}, out = [];
    scored.forEach(function (x) {
      var k = x.file.code + "|" + fileNorm(x.file.title);
      if (!seen[k]) { seen[k] = 1; out.push(x); }
    });
    return out.slice(0, 5);
  }

  function search(query, nowOverride) {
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
    var wantGoldenWord = has(toks, ["بث", "ذهبيه", "لقاء", "تيمز"]);
    // «متى المراجعة/باجر» بث، و«متى الامتحان» امتحان
    var wantExam = has(toks, ["امتحان", "جدول", "فتره", "موعد"]) ||
      (!wantGoldenWord && has(toks, ["متى", "باجر"]));
    var wantBus = has(toks, ["حافله", "عوده", "ترجع"]);
    var wantGolden = wantGoldenWord;
    var now = bahrainNow(nowOverride);
    var wantTomorrow = has(toks, ["باجر"]);
    var wantToday = has(toks, ["اليوم", "الحين"]);
    var wantGpa = has(toks, ["معدل", "حاسبه", "تراكمي", "فصلي", "درجه"]);
    var wantComplaint = has(toks, ["شكوى", "شكاوى", "مشكله", "ادمن", "مساعده", "ساعدني", "رقم", "تلفون", "هاتف", "صاحب", "تواصل"]);
    var wantGroup = has(toks, ["قروب", "قناه", "انضم", "واتساب"]);
    var wantRating = has(toks, ["تقييم", "نجوم", "تصويت", "تعليق"]);

    // الملف المطابق باسمه أو اسم صاحبه أولًا، ثم بطاقة المادة
    fileResults(query, code, wantSummary, wantPast).forEach(function (x) {
      var f = x.file;
      var kindLabel = f.kind === "exam" ? "امتحان سابق" :
                      f.kind === "recording" ? "تسجيل درس" : "ملخص";
      add(300 + x.score, f.kind === "exam" ? "clipboard" : f.kind === "recording" ? "video" : "file",
        f.title.replace(/\.(pdf|mp4)$/i, ""),
        (f.code || "عام") + " · " + kindLabel +
          (f.group && fileNorm(f.group) !== fileNorm(kindLabel) &&
           f.group !== "ملخصات" && f.group !== "امتحانات سابقة" ? " · " + f.group : ""),
        f.url, true);
    });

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
        add(base + 30, wantBus ? "bus" : "clipboard",
          (wantBus ? "حافلات امتحان " : "امتحان ") + c,
          ex ? ex[1] + " " + ex[0] + " · " + ex[3] + "–" + ex[4] + (ex[5] ? " · +" + ex[5] : "") + " · الحافلات: " + ex[6]
             : "موعد الامتحان والحافلات داخل بطاقة المادة",
          subjHref(c));
      }
      if (wantGolden) {
        var target = wantTomorrow ? addDaysISO(now.date, 1) : wantToday ? now.date : null;
        var dayList = target ? goldenOn(target, c, now) : [];
        var g = upcomingGolden(c, now)[0] || null;
        if (target && dayList.length) {
          dayList.forEach(function (dg) {
            add(base + 34, "star", "مراجعة " + c + (wantTomorrow ? " باجر" : " اليوم"),
              describeGolden(dg), dg.url || "#golden", !!dg.url);
          });
        } else if (target) {
          add(base + 34, "star", "ما فيه مراجعة " + c + (wantTomorrow ? " باجر" : " اليوم"),
            g ? "أقرب بث قادم: " + describeGolden(g) : "ما فيه بث قادم مسجل لهذه المادة",
            g && g.url ? g.url : "#golden", !!(g && g.url));
        } else {
          add(base + 28, "star", "بث الساعة الذهبية " + c,
            g ? describeGolden(g) : "ما فيه بث قادم مسجل لهذه المادة",
            g && g.url ? g.url : "#golden", !!(g && g.url));
        }
      }
      add(base + (wantSummary || wantPast || wantBook || wantLessons ? 26 : 20),
        wantBook ? "school" : wantLessons ? "book" : wantPast ? "clipboard" : "books",
        c + (wantBook ? " — كتاب المادة" : wantLessons ? " — الدروس المطلوبة" :
             wantPast ? " — امتحاناتها السابقة" : wantSummary ? " — ملخصات المادة" : " — بطاقة المادة"),
        (n ? n + " ملف · " : "") + "ملخصات وامتحانات سابقة ودروس مطلوبة وكتاب" +
          (ex ? " · امتحانها " + ex[1] + " " + ex[3] : ""),
        subjHref(c));
    });

    if (wantBus && !top.length)
      add(30, "bus", "أقرب امتحان وأوقات الحافلات", "فترات أقرب امتحان وأوقات عودة الحافلات", "#buses");
    if (wantExam && !top.length)
      add(29, "clipboard", "جدول الامتحانات القادمة", "كل الأيام بالفترات الثلاث والدقائق المضافة والحافلات", "#exams");
    if (wantGolden && !top.length) {
      var gTarget = wantTomorrow ? addDaysISO(now.date, 1) : wantToday ? now.date : null;
      var gDay = gTarget ? goldenOn(gTarget, "", now) : [];
      var g2 = upcomingGolden("", now)[0] || null;
      if (gTarget && gDay.length) {
        gDay.forEach(function (dg) {
          add(34, "star", "مراجعة " + dg.code + (wantTomorrow ? " باجر" : " اليوم"),
            describeGolden(dg), dg.url || "#golden", !!dg.url);
        });
      } else if (gTarget) {
        add(34, "star", "ما فيه مراجعة " + (wantTomorrow ? "باجر" : "اليوم"),
          g2 ? "أقرب بث قادم: " + g2.code + " · " + describeGolden(g2)
             : "ما فيه بثوث قادمة مسجلة في الموقع",
          g2 && g2.url ? g2.url : "#golden", !!(g2 && g2.url));
      } else {
        add(28, "star", "بثوث الساعة الذهبية",
          g2 ? "أقرب بث: " + g2.code + " · " + describeGolden(g2) : "حصص مراجعة أونلاين على Teams",
          g2 && g2.url ? g2.url : "#golden", !!(g2 && g2.url));
      }
    }
    if (wantGpa)
      add(27, "calc", "حاسبة المعدل", "احسب معدلك الفصلي والتراكمي بساعات موادك الصحيحة", "gpa.html");
    if (wantComplaint)
      add(27, "bell", "الشكاوى والمساعدة", "أسئلة شائعة ورد فوري وأرقام الأدمنز على واتساب", "complaints.html");
    if (wantRating)
      add(24, "star", "تقييم الامتحان", "يفتح في نص وقت الامتحان — نجوم وخيارات بحرينية", "#vote");
    if (wantGroup && typeof LINKS !== "undefined") {
      if (has(toks, ["قناه"]))
        add(26, "megaphone", "قناة الواتساب", "قناة ملخصات الثانوي على واتساب", LINKS.channel, true);
      else {
        var lv = has(toks, ["اول", "الاول", "1"]) ? 1 : has(toks, ["ثاني", "الثاني", "2"]) ? 2 :
                 has(toks, ["ثالث", "الثالث", "3"]) ? 3 : 0;
        [[1, "أول"], [2, "ثاني"], [3, "ثالث"]].forEach(function (g) {
          add(g[0] === lv ? 32 : 25, "chat", "قروب " + g[1] + " ثانوي",
            "قروب الواتساب ل" + g[1] + " ثانوي", LINKS.groups[g[0]], true);
        });
        add(24, "megaphone", "قناة الواتساب", "قناة ملخصات الثانوي على واتساب", LINKS.channel, true);
      }
    }
    if (wantLessons && !top.length)
      add(23, "book", "الدروس المطلوبة", "اختر مادتك وشوف دروسها المطلوبة", "#subjects");
    if ((wantSummary || wantPast || wantBook) && !top.length)
      add(22, "books", "المواد وملخصاتها", "اختر مادتك وبتطلع ملفاتها داخل بطاقتها", "#subjects");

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
        none.innerHTML = ((typeof SiteIcons !== "undefined") ? SiteIcons.icon("heart","ic-inline") + " " : "") + "ما لقيت نتيجة أكيدة، جرّب رمز المادة مثل انج101، أو اكتب مشكلتك في الشكاوى والمساعدة.";
        box.appendChild(none);
        var a = document.createElement("a");
        a.className = "ai-search-result"; a.href = "complaints.html";
        a.innerHTML = "<span class=\"ai-search-icon\">" + ((typeof SiteIcons !== "undefined") ? SiteIcons.icon("bell") : "") + "</span><span class=\"ai-search-text\"><b>الشكاوى والمساعدة</b><small>رد فوري وأرقام الأدمنز على واتساب</small></span><span class=\"ai-search-arrow\">←</span>";
        box.appendChild(a);
      }
      list.forEach(function (r) {
        var a = document.createElement("a");
        a.className = "ai-search-result"; a.href = r.href;
        if (r.external) { a.target = "_blank"; a.rel = "noopener"; }
        var icon = document.createElement("span"); icon.className = "ai-search-icon"; icon.innerHTML = (typeof SiteIcons !== "undefined") ? SiteIcons.icon(r.icon) : "";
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
