// قسم الشكاوى والمساعدة: رد تلقائي يفهم نية السؤال بالبحريني والعامية
// والأخطاء الإملائية، ويحل أغلب مشاكل الطلاب بخطوات وروابط لأقسام الموقع.
// الرد يطلع بعد ضغط زر «اسأل» مو أثناء الكتابة، والتواصل مع الأدمنز واتساب بس.
// إذا فعلًا ما يعرف يقول ما أعرف ويوجّه لواتساب الأدمنز.
(function () {
  "use strict";

  // ---------- تطبيع النص: همزات، تاء مربوطة، تكرار حروف، مرادفات بحرينية ----------
  var SYN = {
    "شلون": "كيف", "منو": "من", "سوى": "صنع", "سواه": "صنع", "اتصل": "تواصل", "اكلمه": "اكلم", "اشلون": "كيف", "ازاي": "كيف", "شلونك": "كيف",
    "وين": "اين", "فين": "اين", "وينه": "اين", "وينها": "اين",
    "متى": "متى", "امتى": "متى", "متي": "متى",
    "ليش": "ليش", "ليه": "ليش", "لماذا": "ليش", "علاش": "ليش",
    "ابي": "ابي", "ابغى": "ابي", "ابغا": "ابي", "اريد": "ابي", "ودي": "ابي", "عايز": "ابي", "ابيه": "ابي", "ابيها": "ابي",
    "مافي": "مفقود", "مافيه": "مفقود", "مافيها": "مفقود", "مافيش": "مفقود",
    "ناقص": "مفقود", "ناقصه": "مفقود", "مفقود": "مفقود", "غير": "غير",
    "خربان": "عطل", "معطل": "عطل", "مايشتغل": "عطل", "مايفتح": "عطل", "ماينفتح": "عطل", "ماينزل": "عطل",
    "امتحانات": "امتحان", "اختبار": "امتحان", "اختبارات": "امتحان", "الامتحان": "امتحان",
    "ملخصات": "ملخص", "الملخص": "ملخص", "الملخصات": "ملخص",
    "حافلات": "حافله", "الحافلات": "حافله", "باص": "حافله", "باصات": "حافله", "الباص": "حافله",
    "قروبات": "قروب", "جروب": "قروب", "القروب": "قروب", "مجموعه": "قروب",
    "واتس": "واتساب", "الواتساب": "واتساب", "وتساب": "واتساب",
    "مواد": "ماده", "الماده": "ماده", "مقرر": "ماده", "مقررات": "ماده",
    "ملفات": "ملف", "الملف": "ملف", "لينك": "رابط", "الرابط": "رابط", "روابط": "رابط",
    "درجات": "درجه", "علامه": "درجه", "علامات": "درجه", "نتيجه": "درجه", "نتائج": "درجه",
    "بثوث": "بث", "لايف": "بث", "مباشر": "بث",
    "مراجعه": "بث", "مراجعات": "بث", "المراجعه": "بث", "المراجعات": "بث",
    "كتب": "كتاب", "الكتاب": "كتاب",
    "دروس": "درس", "الدروس": "درس",
    "ارسل": "اضيف", "اضيف": "اضيف", "ارفع": "اضيف", "احط": "اضيف", "اضافه": "اضيف", "انشر": "اضيف",
    "باجر": "باجر", "باكر": "باجر", "غدا": "باجر", "بكره": "باجر", "بكرة": "باجر",
    "الحين": "الحين", "الان": "الحين", "هسه": "الحين",
    "عندي": "عندي", "معاي": "عندي", "معي": "عندي",
    "مايطلع": "مفقود", "مايبين": "مفقود", "موظاهر": "مفقود", "مختفي": "مفقود",
    "ادمن": "ادمن", "الادمن": "ادمن", "مشرف": "ادمن", "المشرف": "ادمن", "ادمنز": "ادمن",
    "قناه": "قناه", "القناه": "قناه",
    "ساعات": "ساعه", "الساعات": "ساعه"
  };

  function norm(s) {
    var t = String(s || "").toLowerCase()
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[؟?!.,،؛:()\[\]{}"'«»\-_/\\|@#$%^&*+=<>~`]/g, " ")
      .replace(/(.)\1{2,}/g, "$1")           // تكرار الحروف: ايزيييي -> ايزي
      .replace(/\s+/g, " ").trim();
    // عبارات مركبة قبل تقسيم الكلمات
    t = t.replace(/ما فيه|ما فيها|ما في|مو موجود|مش موجود|غير موجود|غير متاح|مو متاح|مش متاح/g, "مفقود")
         .replace(/ما يشتغل|ما يفتح|ما ينفتح|ما ينزل|ما يطلع|ما يبين|لا يعمل|لا يفتح/g, "عطل")
         .replace(/واتس اب/g, "واتساب")
         .replace(/ساعه ذهبيه|الساعه الذهبيه|حصه مراجعه|حصص مراجعه|حصه بث/g, "بث")
         .replace(/دروس مطلوبه|الدروس المطلوبه|الدرس المطلوب/g, "مطلوبه");
    return t.split(" ").map(function (w) { return SYN[w] || w; }).join(" ");
  }

  function stem(w) {
    w = w.replace(/^ال/, "");
    w = w.replace(/(ها|هم|كم|نا|ني|تي|ته|ات|ين|ون|ه|ي)$/, "");
    return w.length >= 3 ? w : w;
  }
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
    if (key.length >= 4 && editDist(tok, key) <= 1) return 2;        // خطأ إملائي بحرف
    if (key.length >= 7 && editDist(tok, key) <= 2) return 1;        // خطأ بحرفين لكلمة طويلة
    if (tok.length >= 4 && key.indexOf(tok) === 0) return 1;
    return 0;
  }

  function subjectCode(text) {
    var m = String(text || "").match(/([؀-ۿ]{2,4})\s?(\d{3})/);
    return m ? m[1] + m[2] : "";
  }

  var L = {
    subjects: { href: "index.html#subjects", label: "📚 قسم المواد" },
    exams: { href: "index.html#exams", label: "📝 الامتحانات القادمة" },
    lessons: { href: "index.html#subjects", label: "📖 الدروس المطلوبة" },
    golden: { href: "index.html#golden", label: "⭐ بثوث الساعة الذهبية" },
    buses: { href: "index.html#buses", label: "🚌 أقرب امتحان والحافلات" },
    gpa: { href: "gpa.html", label: "🧮 حاسبة المعدل" },
    home: { href: "index.html", label: "🏠 الرئيسية" }
  };
  function subjLink(code) {
    return code ? { href: "index.html?subject=" + encodeURIComponent(code) + "#subjects", label: "📚 بطاقة " + code } : L.subjects;
  }

  // ---------- بثوث الساعة الذهبية: «مراجعة» عند الطلاب تعني البث ----------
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
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
    return d.toISOString().slice(0, 10);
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
  function describeGolden(g) {
    return g.code + " " + g.day + " " + fmtISODate(g.date) + " الساعة " + g.time +
      (g.teacher ? " مع " + g.teacher : "");
  }
  function joinLink(g) {
    return g && g.url ? { href: g.url, label: "⭐ انضم لبث " + g.code, external: true } : null;
  }
  function goldenAnswer(c) {
    var now = bahrainNow(c.now), today = now.date, tomorrow = addDaysISO(today, 1);
    var all = allGolden();
    var upcoming = all.filter(function (g) {
      return g.date > today || (g.date === today && goldenTimes(g.time).end > now.minutes);
    });
    var scoped = c.code ? upcoming.filter(function (g) { return g.code === c.code; }) : upcoming;
    var wantTomorrow = /(^| )باجر( |$)/.test(c.t || "");
    var wantToday = /(^| )(اليوم|الحين)( |$)/.test(c.t || "");
    function dayAnswer(target, label) {
      var dayList = all.filter(function (g) {
        return g.date === target && (!c.code || g.code === c.code) &&
          (target > today || goldenTimes(g.time).end > now.minutes);
      });
      if (dayList.length) {
        return { a: "إيه، فيه مراجعة " + label + " (" + dayNameISO(target) + " " + fmtISODate(target) + "): " +
                 dayList.map(describeGolden).join("، وبعدها ") +
                 ". اضغط «انضم» وقت البث وبيفتح لك Teams.",
                 links: dayList.map(joinLink).filter(Boolean).concat([L.golden]) };
      }
      var next = scoped[0];
      return { a: "لا، ما فيه مراجعة (بث ساعة ذهبية) " + label + " " + dayNameISO(target) + " " +
               fmtISODate(target) + (c.code ? " لمادة " + c.code : "") + ". " +
               (next ? "أقرب بث قادم: " + describeGolden(next) + "."
                     : "وما فيه بثوث قادمة مسجلة بعدها في الموقع."),
               links: [joinLink(next), L.golden].filter(Boolean) };
    }
    if (wantTomorrow) return dayAnswer(tomorrow, "باجر");
    if (wantToday) return dayAnswer(today, "اليوم");
    var next = scoped[0];
    if (!next) {
      return { a: "ما فيه مراجعة (بث ساعة ذهبية) قادمة مسجلة" +
               (c.code ? " لمادة " + c.code : "") + " في الموقع الحين. قائمة البثوث كلها في قسم الساعة الذهبية، وإذا نزل بث جديد بيطلع هناك وفي لافتة الإعلانات فوق الرئيسية.",
               links: [L.golden] };
    }
    var when = next.date === today
      ? (goldenTimes(next.time).start <= now.minutes ? "شغالة الحين" : "اليوم")
      : next.date === tomorrow ? "باجر" : "";
    var after = scoped[1];
    return { a: "أقرب مراجعة قادمة (بث الساعة الذهبية)" + (c.code ? " لمادة " + c.code : "") +
             (when ? " " + when : "") + ": " + describeGolden(next) +
             (after && !c.code ? ". وبعدها: " + describeGolden(after) : "") +
             ". اضغط «انضم» وقت البث وبيفتح لك Teams.",
             links: [joinLink(next), L.golden].filter(Boolean) };
  }

  // كل نية: عبارات قوية + كلمات مفتاحية + جواب بخطوات عملية وروابط
  var INTENTS = [
    { id: "greet", phrases: ["السلام عليكم", "هلا", "مرحبا", "صباح الخير", "مساء الخير", "هاي"],
      keys: ["سلام", "هلا", "مرحبا"],
      ans: function () { return { a: "هلا فيك 👋 اكتب مشكلتك أو سؤالك واضغط «اسأل» وبساعدك خطوة بخطوة. تقدر تسأل عن ملخص مادة، وقت امتحان، حافلة، إضافة ملف، حاسبة المعدل، أو أي شي في الموقع.", links: [L.subjects, L.exams] }; } },
    { id: "thanks", phrases: ["شكرا", "مشكور", "يعطيك العافيه", "جزاك الله"],
      keys: ["شكرا", "مشكور"],
      ans: function () { return { a: "العفو، بالتوفيق في امتحاناتك 🌟 إذا احتجت أي شي ثاني اكتبه هنا أو تواصل مع الأدمنز على واتساب تحت.", links: [] }; } },
    { id: "missing-summary", phrases: ["مفقود ملخص", "ملخص مفقود", "ماده مفقود", "ملخص غير"],
      keys: ["مفقود", "ملخص"],
      need: ["مفقود", "ملخص"],
      ans: function (c) { return { a: "إذا مادتك" + (c.code ? " " + c.code : "") + " ما فيها ملخص متاح للحين، فالملخص مو موجود عندنا بعد لهذه المادة. الحل: ١) افتح بطاقة المادة وشوف «امتحاناتها السابقة» و«الدروس المطلوبة» وكتابها، تفيدك للمراجعة. ٢) إذا عندك ملخص، اضغط «إضافة ملف» داخل بطاقة المادة وحط اسمه ورابطه، وبيظهر بعد موافقة الأدمن. ٣) إذا تبي الأدمن يدور لك ملخص، كلمه على واتساب تحت واذكر اسم المادة.", links: [subjLink(c.code), L.lessons] }; } },
    { id: "add-file", phrases: ["كيف اضيف ملف", "اضيف ملخص", "عندي ملخص", "اريد اضيف", "كيف انشر ملف"],
      keys: ["اضيف", "ملف", "ملخص"],
      need: ["اضيف"],
      ans: function (c) { return { a: "عشان ترسل ملفك: ١) افتح بطاقة المادة من قسم المواد" + (c.code ? " (" + c.code + ")" : "") + ". ٢) انزل لقسم «إضافة ملف للمادة». ٣) حط اسم الملف ورابطه (لازم يبدأ بـ https) واختر نوعه ملخص أو امتحان سابق. ٤) اضغط إرسال للأدمن. الملف ما يظهر للطلاب إلا بعد ما يوافق عليه الأدمن، فإذا ما شفته فورًا هذا طبيعي.", links: [subjLink(c.code)] }; } },
    { id: "file-pending", phrases: ["ملفي مفقود", "اضفت ملف", "وين ملفي", "موافقه الادمن"],
      keys: ["موافقه", "اضفت", "اعتماد", "انتظار"],
      ans: function () { return { a: "الملف اللي تضيفه يروح للأدمن أول، وما يظهر في بطاقة المادة إلا بعد موافقته. إذا مر وقت وما ظهر، يمكن الرابط ما يشتغل أو الأدمن ما شافه بعد. كلم الأدمنز على واتساب تحت واذكر اسم المادة واسم الملف عشان يعتمدونه بسرعة.", links: [L.subjects] }; } },
    { id: "broken", phrases: ["رابط عطل", "ملف عطل", "عطل يفتح", "الرابط عطل"],
      keys: ["عطل", "رابط", "ملف"],
      need: ["عطل"], needAny: ["رابط", "ملف"],
      ans: function (c) { return { a: "إذا رابط أو ملف ما يشتغل: ١) حدّث الصفحة وجرّب مرة ثانية. ٢) جرّب تفتحه من متصفح ثاني أو طفّ مانع الإعلانات. ٣) إذا بقى خربان، كلم الأدمنز على واتساب تحت واذكر اسم المادة" + (c.code ? " (" + c.code + ")" : "") + " واسم الملف بالضبط عشان يصلحون الرابط. وبهالوقت تقدر تستفيد من الدروس المطلوبة وكتاب المادة في بطاقتها.", links: [subjLink(c.code), L.lessons] }; } },
    { id: "find-summary", phrases: ["اين ملخص", "ملخصات ماده", "ابي ملخص", "ادور ملخص"],
      keys: ["ملخص", "اين", "ادور", "ابي"],
      needAny: ["ملخص", "ادور"],
      ans: function (c) { return { a: "ملخصات أي مادة تلقاها داخل بطاقتها: من قسم المواد اختر سنتك وفصلك، واضغط اسم المادة" + (c.code ? " " + c.code : "") + "، وبتطلع ملخصاتها قائمة وحدة مع امتحاناتها السابقة والدروس المطلوبة وكتابها. وإذا تعرف رمز المادة اكتبه في بحث المواد فوق وبتطلع لك فورًا.", links: [subjLink(c.code)] }; } },
    { id: "past-exams", phrases: ["امتحان سابق", "امتحانات سابقه", "اسئله سابقه", "نماذج امتحان"],
      keys: ["سابق", "سابقه", "نماذج"],
      ans: function (c) { return { a: "الامتحانات السابقة داخل بطاقة كل مادة بقسم «امتحاناتها السابقة». افتح المادة" + (c.code ? " " + c.code : "") + " من قسم المواد وبتشوفها مع ملخصاتها. إذا القسم فاضي لهذه المادة، يعني ما عندنا امتحانات سابقة لها بعد، وتقدر تضيف واحد بزر «إضافة ملف» داخل بطاقتها.", links: [subjLink(c.code)] }; } },
    { id: "exam-time", phrases: ["متى امتحان", "وقت امتحان", "امتحان باجر", "جدول امتحان", "فتره امتحان"],
      keys: ["امتحان", "متى", "جدول", "فتره", "باجر", "موعد"],
      ans: function (c) { return { a: "أقرب امتحان يطلع فوق في الرئيسية بفتراته الثلاث: الأولى 7:30، الثانية 9:45، الثالثة 12:00، مع شارة الدقائق المضافة لكل مادة وأوقات الحافلات. والجدول الكامل لكل الأيام في قسم «الامتحانات القادمة». وإذا تبي موعد مادة معينة" + (c.code ? " مثل " + c.code : "") + " افتح بطاقتها وبيطلع موعد امتحانها فوق.", links: [L.buses, L.exams] }; } },
    { id: "bus", phrases: ["وقت حافله", "عوده حافله", "متى حافله"],
      keys: ["حافله", "عوده", "ترجع", "يرجع"],
      ans: function () { return { a: "أوقات عودة الحافلات تطلع مع أقرب امتحان فوق في الرئيسية، وتتغير حسب اليوم وعدد الفترات. افتح الرئيسية وشوف شريط «أقرب امتحان» وبتشوف أوقات الحافلات تحت الفترات. وإذا امتحانك باجر، أوقات حافلات باجر تطلع هناك بعد ما يخلص امتحان اليوم.", links: [L.buses, L.exams] }; } },
    { id: "extension", phrases: ["دقيقه اضافيه", "30 دقيقه", "15 دقيقه", "تمديد"],
      keys: ["تمديد", "اضافيه", "دقيقه"],
      ans: function () { return { a: "شارة «+30 دقيقة» أو «+15 دقيقة» جنب المادة تعني إن التمديد ينضاف فوق وقت نهاية الامتحان الأساسي المكتوب جنب المادة، فالنهاية الفعلية بعد وقت النهاية الأساسي بمقدار التمديد. وإذا مكتوب «بدون تمديد» فالامتحان يخلص بوقت نهايته الأساسي.", links: [L.exams] }; } },
    { id: "rating", phrases: ["تقييم امتحان", "اين تقييم", "ليش تقييم", "كيف اقيم"],
      keys: ["تقييم", "نجوم", "تصويت", "اقيم", "تعليق", "لايك", "ايموجي"],
      ans: function () { return { a: "تقييم الامتحان يفتح في نص وقت الامتحان، ويختفي كاملًا إذا اليوم ما فيه امتحانات أو الامتحان ما وصل نص وقته بعد. إذا فتح: اختر مادة امتحانك، عطها نجوم واختر العبارة اللي تعبر عنك، وتقدر تعلق مرة وحدة. كل طالب يقيّم كل امتحان مرة وحدة بس، والنسب اللي تطلع من كل الطلاب.", links: [L.home] }; } },
    { id: "gpa", phrases: ["حاسبه معدل", "كيف احسب معدلي", "معدل تراكمي", "معدل فصلي"],
      keys: ["معدل", "حاسبه", "تراكمي", "فصلي", "درجه", "ساعه"],
      ans: function () { return { a: "لحساب معدلك: افتح «حاسبة المعدل»، اختر سنتك وفصلك وتخصصك، وبتطلع موادك بساعاتها الصحيحة. حط درجة كل مادة تاخذها وخل الباقي فاضي، وبيطلع معدلك الفصلي فورًا. التراكمي يطلع من الفصل الثاني: زيد معدلاتك الفصلية القديمة وساعاتها في الخطوة الأخيرة وبيحسبه لك موزونًا بالساعات. أول فصل ما فيه تراكمي، بس فصلي.", links: [L.gpa] }; } },
    { id: "group-channel", phrases: ["قروب واتساب", "قناه واتساب", "رابط قروب", "رابط قناه"],
      keys: ["قروب", "قناه", "انضم", "واتساب"],
      ans: function () { return { a: "زر قناة الواتساب في لافتة الإعلانات فوق الرئيسية، وقروب مستواك (أول/ثاني/ثالث ثانوي) يطلع في بطاقة كل مستوى وداخل بطاقة المادة بعد. اضغط الزر وبيفتح لك الواتساب مباشرة.", links: [L.home, L.subjects] }; } },
    { id: "book", phrases: ["كتاب ماده", "اين كتاب", "ابي كتاب"],
      keys: ["كتاب", "الكتروني"],
      ans: function (c) { return { a: "كتاب كل مادة داخل بطاقتها بقسم الكتاب، برابطه المباشر من بوابة edunet الرسمية لأغلب المواد. افتح المادة" + (c.code ? " " + c.code : "") + " من قسم المواد واضغط زر الكتاب. مواد الإنجليزي وبعض المواد ما لها كتاب إلكتروني في البوابة، وبيطلع لك تلميح يشرح شلون توصل له من البوابة.", links: [subjLink(c.code)] }; } },
    { id: "lessons", phrases: ["مطلوبه", "درس مطلوب", "شنو المطلوب", "شنو ادرس"],
      keys: ["مطلوبه", "مطلوب", "ادرس", "مذاكره"],
      ans: function (c) { return { a: "الدروس المطلوبة لكل مادة داخل بطاقتها: شريحة الخطة الرسمية كما هي، وتحتَها الجدول النصي بالدروس والصفحات. افتح المادة" + (c.code ? " " + c.code : "") + " واضغط الشريحة لتكبيرها. ذي هي الدروس اللي يجي منها الامتحان، فركّز عليها أول.", links: [subjLink(c.code), L.lessons] }; } },
    { id: "subject-missing", phrases: ["ماده مفقود", "ماده غير موجود", "ما القى ماده", "ماده مو موجوده"],
      keys: ["مفقود", "ماده"],
      need: ["مفقود", "ماده"],
      ans: function (c) { return { a: "إذا ما لقيت مادتك: ١) اكتب رمزها في بحث المواد" + (c.code ? " مثل " + c.code : "") + " وتأكد من الرمز (مثل انج101 مو انج 101). ٢) جرّب فلتر «الكل» و«كل الفصول» لأن بعض المواد ما تظهر عند اختيار سنة أو فصل معين. ٣) إذا بقى مو موجودة، كلم الأدمنز على واتساب تحت واذكر رمز المادة واسمها عشان يضيفونها.", links: [L.subjects] }; } },
    { id: "golden", phrases: ["بث باجر", "في بث", "متى بث", "بث اليوم", "بث ذهبي", "انضم بث", "رابط بث", "بث انج", "بث ماده", "حصه بث"],
      keys: ["بث", "ذهبيه", "انضم", "لقاء", "تيمز", "باجر", "اليوم"],
      needAny: ["بث", "ذهبيه", "لقاء", "تيمز"],
      ans: goldenAnswer },
    { id: "division", phrases: ["تخصص", "ادبي", "كيم حيا", "فيز ريض", "تجاري", "سنه فصل"],
      keys: ["تخصص", "ادبي", "تجاري", "علمي"],
      ans: function () { return { a: "تقسيمة المواد حسب السنة والفصل والتخصص (أدبي، كيم-حيا، فيز-ريض، تجاري) موجودة في حاسبة المعدل: اختر سنتك وفصلك وتخصصك وبتطلع موادك. وفي قسم المواد تقدر تفلتر بالسنة والفصل. إذا مادتك ما ظهرت، جرّب «الكل» و«كل الفصول».", links: [L.gpa, L.subjects] }; } },
    { id: "site-broken", phrases: ["موقع عطل", "صفحه بيضاء", "موقع بطيء", "موقع ما يفتح"],
      keys: ["موقع", "صفحه", "بطيء", "يعلق", "تحديث", "عطل"],
      need: ["عطل", "موقع"],
      ans: function () { return { a: "إذا الموقع يعلق أو يطلع شكله غلط: ١) حدّث الصفحة. ٢) سكّر التبويب وافتح الرابط من جديد عشان تروح النسخة القديمة المخزنة. ٣) جرّب متصفح ثاني. إذا بقى المشكلة، كلم الأدمنز على واتساب تحت وارسل لهم صورة الشاشة وشنو جهازك.", links: [L.home] }; } },
    { id: "download", phrases: ["كيف انزل ملف", "تنزيل ملخص", "تحميل ملف", "انزل ملخص", "انزل ملف", "احفظ ملخص"],
      keys: ["تنزيل", "تحميل", "انزل", "احفظ"],
      ans: function (c) { return { a: "لتنزيل أي ملخص: افتح بطاقة المادة" + (c.code ? " " + c.code : "") + " واضغط اسم الملف، وبيفتح لك في Google Drive، ومن هناك اضغط زر التنزيل. إذا الملف ما فتح، جرّب تحديث الصفحة أو متصفح ثاني، وإذا بقى خربان كلم الأدمنز على واتساب واذكر اسم المادة والملف.", links: [subjLink(c.code)] }; } },
    { id: "login", phrases: ["تسجيل دخول", "كلمه سر", "حساب طالب"],
      keys: ["دخول", "حساب", "سر", "تسجيل"],
      ans: function () { return { a: "ما تحتاج تسجيل دخول ولا حساب عشان تستخدم الموقع: الملخصات والامتحانات والحاسبة والتقييم كلها مفتوحة للكل. تسجيل الدخول بس للأدمن عشان يعدّل الموقع.", links: [L.home] }; } },
    { id: "study-advice", phrases: ["كيف اذاكر", "خايف امتحان", "متوتر", "ما درست", "ضايع"],
      keys: ["خايف", "متوتر", "اذاكر", "مذاكره", "ضايع", "قلق"],
      ans: function (c) { return { a: "لا تخاف، ابدأ بالأهم: ١) شوف الدروس المطلوبة لمادتك" + (c.code ? " " + c.code : "") + " من بطاقتها، ذي اللي يجي منها الامتحان. ٢) اقرأ ملخص المادة من بطاقتها. ٣) حل امتحان سابق واحد على الأقل وشوف نمط الأسئلة. ٤) إذا فيه بث ساعة ذهبية لمادتك انضم له. وقسّم وقتك: كل مادة جلسة قصيرة وراحة بينها، ونم زين قبل الامتحان.", links: [subjLink(c.code), L.golden] }; } },
    { id: "admin-contact", phrases: ["اكلم ادمن", "رقم ادمن", "ابي ادمن", "تواصل ادمن",
        "رقم تلفون", "رقم هاتف", "رقم الشخص", "صاحب الموقع", "اللي سوى الموقع", "منو صاحب",
        "كيف اتواصل", "شلون اتواصل", "ابي رقم", "رقم الواتساب", "ارقام الادمنز"],
      keys: ["ادمن", "اكلم", "تواصل", "رقم", "تلفون", "هاتف", "شخص", "صاحب", "مؤسس", "واتساب"],
      needAny: ["ادمن", "رقم", "تلفون", "هاتف", "صاحب", "تواصل", "اكلم"],
      ans: function () { return { a: "تقدر تكلم الأدمنز وصاحب الموقع على واتساب من الأزرار تحت مباشرة، أرقامهم موجودة هناك. اذكر مشكلتك واسم المادة إن وجدت عشان يردون عليك بسرعة.", links: [] }; } },
    { id: "generic-help", phrases: ["عندي مشكله", "ساعدني", "ابي مساعده", "في مشكله"],
      keys: ["مشكله", "ساعدني", "مساعده"],
      ans: function () { return { a: "أقدر أساعدك في: ملخص مادة مفقود، شلون ترسل ملف، رابط ما يشتغل، وقت امتحان أو حافلة، التقييم، حاسبة المعدل، القروبات والقناة، الكتاب والدروس المطلوبة، وبثوث الساعة الذهبية. اكتب مشكلتك بتفصيل أكثر واذكر اسم المادة إن وجدت، أو كلم الأدمنز على واتساب تحت.", links: [L.subjects, L.exams] }; } }
  ];

  function autoReply(text, nowOverride) {
    var t = norm(text);
    var toks = t.split(" ").filter(Boolean);
    var code = subjectCode(text);
    var best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var score = 0;
      (it.phrases || []).forEach(function (p) { if (t.indexOf(norm(p)) !== -1) score += 12; });
      var keyHits = {};
      (it.keys || []).forEach(function (k) {
        var nk = norm(k), m = 0;
        toks.forEach(function (tok) { m = Math.max(m, tokenMatch(tok, nk)); });
        if (m > 0) { score += m * 2; keyHits[nk] = true; }
      });
      if (it.need && !it.need.every(function (n) { return keyHits[norm(n)]; })) score = Math.min(score, 2);
      if (it.needAny && !it.needAny.some(function (n) { return keyHits[norm(n)]; })) score = Math.min(score, 2);
      // «مراجعة باجر» بث ساعة ذهبية، مو امتحان: لا يسرقها جواب الامتحانات
      if ((it.id === "exam-time" || it.id === "lessons") &&
          toks.indexOf("بث") !== -1 && toks.indexOf("امتحان") === -1) score = Math.min(score, 2);
      if (score > bestScore) { bestScore = score; best = it; }
    });
    if (best && bestScore >= 4) {
      var r = best.ans({ code: code, text: text, t: t, now: nowOverride });
      return { a: r.a, links: r.links || [], intent: best.id, score: bestScore };
    }
    if (code) {
      return { a: "إذا سؤالك عن مادة " + code + "، افتح بطاقتها وبتشوف ملخصاتها وامتحاناتها السابقة والدروس المطلوبة وكتابها وموعد امتحانها. وإذا مشكلتك غير، اكتبها بتفصيل أكثر أو كلم الأدمنز على واتساب تحت.",
               links: [subjLink(code)], intent: "subject-code", score: 3 };
    }
    return null;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", function () {
    var textEl = document.getElementById("complaint-text");
    var replyBox = document.getElementById("complaint-auto-reply");
    if (!textEl) return;

    // أرقام الأدمنز على واتساب: قائمة قابلة للإضافة والحذف وتعديل الاسم
    // والرقم من وضع المشرف (بالضغط على الزر نفسه أو من اللوحة)، وتننشر للكل.
    function whatsappHref(raw) {
      var v = String(raw || "").trim();
      if (!v) return "";
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(v)) return v;
      var digits = v.replace(/[^0-9]/g, "");
      if (digits.length >= 8 && digits.length <= 15) return "https://wa.me/" + digits;
      return "";
    }
    function displayNumber(raw) {
      var v = String(raw || "").trim();
      var m = v.match(/wa\.me\/(\d+)/);
      var digits = m ? m[1] : v.replace(/[^0-9]/g, "");
      if (digits.length === 11 && digits.indexOf("973") === 0)
        return "+973 " + digits.slice(3, 7) + " " + digits.slice(7);
      return v;
    }
    var WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>';
    function renderAdminWhatsApp() {
      var listEl = document.getElementById("admin-whatsapp-list");
      if (!listEl) return;
      if (listEl.contains(document.activeElement) &&
          document.activeElement.getAttribute &&
          (document.activeElement.getAttribute("data-admin-wa-name") ||
           document.activeElement.getAttribute("data-admin-wa-number"))) return;
      var items = (typeof SiteAdmin !== "undefined" && SiteAdmin.adminWhatsApp)
        ? SiteAdmin.adminWhatsApp() : [];
      var editing = typeof SiteAdmin !== "undefined" && SiteAdmin.isEditing && SiteAdmin.isEditing();
      listEl.innerHTML = "";
      var shown = 0;
      items.forEach(function (g) {
        var href = whatsappHref(g.number);
        if (!href && !editing) return;
        shown++;
        var a = el("a", "admin-wa-card");
        a.href = href || "#";
        a.target = "_blank"; a.rel = "noopener";
        a.setAttribute("aria-label", "تواصل واتساب مع " + g.name + " " + displayNumber(g.number));
        var icon = el("span", "admin-wa-icon");
        icon.innerHTML = WA_ICON;
        var text = el("span", "admin-wa-text");
        var name = el("span", "admin-wa-name", g.name);
        name.setAttribute("data-admin-wa-name", g.id);
        var num = el("span", "admin-wa-number", displayNumber(g.number));
        num.dir = "ltr";
        num.setAttribute("data-admin-wa-number", g.id);
        text.appendChild(name); text.appendChild(num);
        var arrow = el("span", "admin-wa-arrow", "↗");
        arrow.setAttribute("aria-hidden", "true");
        a.appendChild(icon); a.appendChild(text); a.appendChild(arrow);
        if (editing) {
          var wrap = el("span", "admin-wa-wrap");
          wrap.appendChild(a);
          var del = el("button", "admin-wa-delete", "🗑️ حذف الرقم");
          del.type = "button";
          del.setAttribute("data-admin-wa-delete", g.id);
          wrap.appendChild(del);
          listEl.appendChild(wrap);
        } else {
          listEl.appendChild(a);
        }
      });
      if (editing) {
        var add = el("button", "admin-wa-add", "➕ إضافة رقم أدمن");
        add.type = "button";
        add.setAttribute("data-admin-wa-add", "1");
        listEl.appendChild(add);
      }
      var empty = document.getElementById("admin-whatsapp-empty");
      if (empty) empty.hidden = shown > 0 || editing;
    }
    renderAdminWhatsApp();
    document.addEventListener("siteadmin-content", renderAdminWhatsApp);

    function showAuto(text, links) {
      replyBox.hidden = false;
      replyBox.innerHTML = "";
      var prefix = el("b", null,
        (typeof SiteAdmin !== "undefined" && SiteAdmin.label) ? SiteAdmin.label("complaintReplyPrefix") : "🤖 الرد التلقائي: ");
      prefix.setAttribute("data-edit-label", "complaintReplyPrefix");
      replyBox.appendChild(prefix);
      replyBox.appendChild(document.createTextNode(text));
      (links || []).forEach(function (l) {
        replyBox.appendChild(document.createElement("br"));
        var a = el("a", "btn btn-outline", l.label);
        a.href = l.href;
        if (l.external) { a.target = "_blank"; a.rel = "noopener"; }
        a.style.marginTop = ".4rem";
        a.style.display = "inline-block";
        replyBox.appendChild(a);
      });
    }

    // الرد يطلع بعد ما يكتب الطالب شكواه ويضغط زر «اسأل»، مو أثناء الكتابة.
    function askReply() {
      var text = textEl.value.trim();
      if (text.length < 3) {
        showAuto((typeof SiteAdmin !== "undefined" && SiteAdmin.label) ? SiteAdmin.label("complaintReplyShort") : "اكتب مشكلتك أو سؤالك أول، واذكر اسم المادة إن وجدت، بعدين اضغط «اسأل».", []);
        textEl.focus();
        return;
      }
      var hit = autoReply(text);
      if (hit) {
        showAuto(hit.a + ((typeof SiteAdmin !== "undefined" && SiteAdmin.label) ? SiteAdmin.label("complaintReplySuffix") : " — وإذا ما حلّت مشكلتك، تواصل مع الأدمنز على واتساب تحت."), hit.links);
      } else {
        showAuto((typeof SiteAdmin !== "undefined" && SiteAdmin.label) ? SiteAdmin.label("complaintReplyUnknown") : "ما أعرف جواب ذا بالضبط 🙏 عشان ما أجاوبك غلط، كلم الأدمنز على واتساب تحت واذكر مشكلتك واسم المادة إن وجدت، وبيردون عليك بنفسهم.", []);
      }
    }
    var askBtn = document.getElementById("complaint-ask");
    if (askBtn) askBtn.addEventListener("click", askReply);
    textEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) askReply();
    });
  });
  if (typeof module !== "undefined" && module.exports) module.exports = { autoReply: autoReply, norm: norm };
})();
