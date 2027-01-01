// وضع المشرف لموقع Thanawi BH
// الدخول: أضف ?admin إلى رابط الموقع، أو اضغط الشعار 5 مرات، أو اضغطه مطوّلًا.
// التعديلات تُحفظ في متصفح المشرف، وتُنشر للكل عبر Firestore إذا سجّل
// المشرف دخوله بحساب Google من اللوحة (انظر FIRESTORE-SETUP-AR.md).
(function () {
  "use strict";

  var CONTENT_KEY = "mlakhasat-content-v1";
  var PASS_KEY = "mlakhasat-admin-pass";
  var SESSION_KEY = "mlakhasat-admin-session";
  // بصمة كلمة السر الافتراضية (PBKDF2) — النص نفسه ما ينحفظ في الكود أبدًا.
  // ذي بوابة واجهة فقط؛ النشر الحقيقي محمي بقواعد Firestore وحساب Google المشرف.
  var DEFAULT_PASSWORD_HASH = "pbkdf2$150000$dGhhbmF3aS1iaC1hZG1pbi12MQ==$lArByAuVXsC18mxdSHzjynatROBUAjTxsTK7o32aR4E=";

  // نصوص ديناميكية تظهر داخل البطاقات والجداول (تُعدّل من لوحة المشرف)
  var LABEL_DEFS = [
    ["pageTitle", "عنوان تبويب المتصفح", "Thanawi BH"],
    ["level1", "اسم المستوى الأول", "أول ثانوي"],
    ["level2", "اسم المستوى الثاني", "ثاني ثانوي"],
    ["level3", "اسم المستوى الثالث", "ثالث ثانوي"],
    ["statSubjects", "إحصائية: المواد", "مادة"],
    ["statExams", "إحصائية: الامتحانات القادمة", "امتحان قادم"],
    ["statLevels", "إحصائية: المستويات", "مستويات دراسية"],
    ["searchPlaceholder", "نص خانة البحث", "ابحث… مثال: ريض364 أو انج"],
    ["resultCount", "سطر عدد النتائج ({n} و {total})", "عرض {n} من {total} مادة"],
    ["showAllSubjects", "زر عرض كل المواد", "عرض كل المواد"],
    ["showFewerSubjects", "زر عرض أقل", "عرض أقل"],
    ["pastExams", "زر الامتحانات الماضية", "الامتحانات الماضية"],
    ["pastBroadcasts", "زر البثوث الماضية", "البثوث الماضية"],
    ["emptyExams", "رسالة لا امتحانات", "لا توجد امتحانات في هذه القائمة."],
    ["from", "كلمة «من» قبل الوقت", "من"],
    ["to", "كلمة «إلى» قبل الوقت", "إلى"],
    ["busReturn", "عبارة عودة الحافلات", "عودة الحافلات"],
    ["busNext", "شريط أقرب امتحان", "أقرب امتحان"],
    ["busNote", "بطاقة الحافلات: ملاحظة", "أوقات عودة الحافلات من المدرسة في ذلك اليوم"],
    ["noUpcoming", "رسالة لا أيام قادمة", "لا توجد أيام امتحانات قادمة مسجلة حاليًا."],
    ["examDate", "بطاقة المادة: موعد الامتحان", "موعد الامتحان"],
    ["noExam", "بطاقة المادة: لا موعد مسجل", "لا يوجد موعد امتحان مسجل لهذه المادة حاليًا."],
    ["markSummaries", "بطاقة المادة: شارة الملخصات", "ملخصات"],
    ["markExam", "بطاقة المادة: شارة الامتحان", "امتحان"],
    ["period1", "جدول الامتحانات: الفترة الأولى", "الفترة الأولى"],
    ["period2", "جدول الامتحانات: الفترة الثانية", "الفترة الثانية"],
    ["period3", "جدول الامتحانات: الفترة الثالثة", "الفترة الثالثة"],
    ["noExtension", "شارة مادة بلا تمديد", "بدون تمديد"],
    ["noPeriodExams", "رسالة فترة بلا امتحان", "لا يوجد امتحان في هذه الفترة"],
    ["subjectOfficialTitle", "بطاقة المادة: عنوان كتاب المادة", "كتاب المادة"],
    ["subjectBookPortal", "بطاقة المادة: قبل عنوان كتاب المادة", "كتاب المادة"],
    ["subjectBookHint", "بطاقة المادة: تلميح فتح الكتاب من edunet", "يفتح من بوابة edunet: اختر المرحلة الثانوية وصفك ومادتك"],
    ["subjectBookActivity", "بطاقة المادة: زر كتاب النشاط", "كتاب النشاط"],
    ["subjectBookExercises", "بطاقة المادة: زر كتاب التمارين", "كتاب التمارين"],
    ["subjectSummariesTitle", "بطاقة المادة: عنوان ملخصات المادة", "ملخصات المادة"],
    ["subjectPastExamsTitle", "بطاقة المادة: عنوان امتحاناتها السابقة", "امتحاناتها السابقة"],
    ["subjectRecordingsTitle", "بطاقة المادة: عنوان تسجيلات الدروس", "تسجيلات الدروس"],
    ["subjectFolderBtn", "بطاقة المادة: زر مجلد المادة", "مجلد المادة"],
    ["subjectFilesSearch", "بطاقة المادة: بحث ملفات المادة", "ابحث في ملفات المادة…"],
    ["subjectNoSummaries", "بطاقة المادة: لا ملخصات للمادة", "لا توجد ملخصات مسجلة لهذه المادة بعد."],
    ["subjectNoPastExams", "بطاقة المادة: لا امتحانات سابقة للمادة", "لا توجد امتحانات سابقة مسجلة لهذه المادة بعد."],
    ["subjectFilesNone", "بطاقة المادة: لا نتائج بحث في ملفاتها", "لا توجد ملفات مطابقة لبحثك في هذه المادة."],
    ["almanahjSource", "بطاقة المادة: مصدر المناهج", "المناهج"],
    ["groupBtnPrefix", "بطاقة المادة: قبل اسم القروب", "قروب"],
    ["goldenUpcoming", "البثوث: القادم منها", "القادم منها"],
    ["joinBroadcast", "زر الانضمام للبث", "انضم للقاء"],
    ["todayBadge", "شارة بث اليوم", "اليوم"],
    ["pastBadge", "شارة البث المنتهي", "انتهى"],
    ["voteDone", "رسالة وصول التقييم", "وصل تقييمك ✅ يعطيك العافية"],
    ["voteMine", "عبارة تقييمك", "تقييمك"],
    ["voteIncomplete", "تنبيه اختيار النجوم", "اختر نجومك أولًا ⭐"],
    ["voteIncompleteMood", "تنبيه اختيار عبارة التقييم", "اختر وحدة من العبارات أولًا 😄"],
    ["voteNoExam", "تنبيه لا امتحان منتهي", "ما فيه امتحان منتهي للحين، ارجع بعد امتحانك 😄"],
    ["voteNoExamsToday", "التقييم: اليوم بلا امتحانات", "اليوم ما فيه امتحانات"],
    ["voteNextExamDay", "التقييم: أقرب يوم امتحانات", "أقرب يوم امتحانات"],
    ["voteNoMoreExams", "التقييم: لا أيام امتحانات جاية", "ما فيه أيام امتحانات جاية في الجدول."],
    ["voteStatsVotes", "نتائج التقييم: عدد الأصوات", "عدد الأصوات"],
    ["voteStatsAvg", "نتائج التقييم: متوسط النجوم", "متوسط النجوم"],
    ["voteStatsTotal", "نتائج التقييم: المجموع", "المجموع"],
    ["voteStatsNone", "نتائج التقييم: لا تقييمات بعد", "ما فيه تقييمات للحين، كن أول واحد يقيّم 😄"],
    ["voteAlready", "رسالة قيّمت من قبل", "قيّمت ذا الامتحان من قبل، صوتك محسوب وما ينحسب مرة ثانية ✅"],
    ["voteCommentsTitle", "التعليقات: زر إظهار/إخفاء التعليقات", "💬 تعليقات الطلاب"],
    ["voteCommentsNone", "التعليقات: لا تعليقات بعد", "ما فيه تعليقات للحين، كن أول واحد يعلّق 😄"],
    ["voteCommentStudent", "التعليقات: اسم صاحب التعليق", "طالب"],
    ["voteCommentMine", "التعليقات: شارة تعليقك", "تعليقك"],
    ["voteLike", "التعليقات: زر لايك", "لايك"],
    ["voteDislike", "التعليقات: زر دس لايك", "دس لايك"],
    ["voteCommentsClosed", "التعليقات: رسالة التعليقات مسكّرة", "🔒 التعليقات مسكّرة الحين من الأدمن"],
    ["voteCommentDelete", "التعليقات: زر حذف الأدمن", "🗑️ امحِ التعليق"],
    ["voteCommentsCloseBtn", "التعليقات: زر تسكير الأدمن", "🔒 سكّر التعليقات"],
    ["voteCommentsOpenBtn", "التعليقات: زر فتح الأدمن", "🔓 افتح التعليقات"],
    ["submitGeneral", "تسليم عام للمصادر", "عام — يظهر في المصادر"],
    ["submitNoTitle", "تنبيه عنوان الملف", "اكتب عنوان الملف أولًا"],
    ["submitNoFile", "تنبيه رفع الملف أو رابطه", "ارفع الملف أو ضع رابطه أولًا"],
    ["submitBadUrl", "تنبيه رابط الملف", "رابط الملف لازم يبدأ بـ https://"],
    ["submitDone", "رسالة وصول الملف", "وصل ملفك ✓ بيظهر في الموقع بعد مراجعة المشرف واعتماده."],
    ["lessonsTitle", "بطاقة المادة: عنوان الدروس المطلوبة", "الدروس المطلوبة"],
    ["lessonsLesson", "جدول الدروس: عمود الدرس", "الدرس"],
    ["lessonsPages", "جدول الدروس: عمود الصفحات", "الصفحات"],
    ["lessonsWeek", "جدول الدروس: عمود الأسبوع", "الأسبوع"],
    ["lessonsUpdated", "الدروس: آخر تحديث", "آخر تحديث"],
    ["lessonsSource", "الدروس: زر مصدر الخطة", "مصدر الخطة"],
    ["lessonsCopy", "الدروس: زر النسخ", "نسخ الدروس"],
    ["lessonsCopied", "الدروس: تم النسخ", "تم النسخ ✓"],
    ["lessonsNone", "الدروس: مادة بلا جدول موثّق", "الدروس المطلوبة في الخطة الدراسية"],
    ["lessonsPlansBtn", "الدروس: زر خطط edunet", "خطط دروس المقررات (edunet)"],
    ["lessonsSlideHint", "الدروس: تلميح تكبير الشريحة", "اضغط الشريحة لتكبيرها"],
    ["lessonsTableFold", "الدروس: عنوان الجدول المطوي", "الجدول النصي للدروس"],
    ["complaintReplyPrefix", "الشكاوى: قبل الرد التلقائي", "الرد التلقائي: "],
    ["complaintReplySuffixV2", "الشكاوى: بعد الرد التلقائي", " — وإذا ما حلّت مشكلتك، تواصل مع الأدمنز على واتساب فوق."],
    ["complaintReplyUnknownV2", "الشكاوى: رد ما أعرف", "ما أعرف جواب ذا بالضبط، عشان ما أجاوبك غلط، كلم الأدمنز على واتساب فوق واذكر مشكلتك واسم المادة إن وجدت، وبيردون عليك بنفسهم."],
    ["complaintReplyShort", "الشكاوى: تنبيه كتابة المشكلة", "اكتب مشكلتك أو سؤالك أول، واذكر اسم المادة إن وجدت، بعدين اضغط «اسأل»."]
  ];

  // روابط قابلة للتعديل (تُطبق على كل زر/بطاقة يستخدم نفس الرابط)
  var LINK_DEFS = [
    ["channel", "رابط قناة الواتساب"],
    ["group1", "رابط قروب أول ثانوي"],
    ["group2", "رابط قروب ثاني ثانوي"],
    ["group3", "رابط قروب ثالث ثانوي"],
    ["allSummaries", "رابط جميع الملخصات"],
    ["allExams", "رابط جميع الامتحانات"],
    ["lessonPlans", "رابط خطط دروس المقررات"],
    ["almanahjPlans", "رابط الخطط الدراسية في المناهج"]
  ];

  // عبارات تقييم الامتحان: خمس فقط، من الأفضل إلى الأسوأ، اختيار واحد
  var VOTE_OPTION_DEFS = [
    ["vote-opt-1", "الأفضل", "ايزييي 😎"],
    ["vote-opt-2", "الثانية", "خلّصت قبل الوقت 🔥"],
    ["vote-opt-3", "الثالثة", "يمشّي الحال 😅"],
    ["vote-opt-4", "الرابعة", "ابي الستر بس 🙏"],
    ["vote-opt-5", "الأسوأ", "متى الإعادة؟ 😭"]
  ];
  var VOTE_TEXT_DEFS = [
    ["vote-title", "عنوان التقييم", "⭐ قيّم امتحانك"],
    ["vote-sub", "نص تحت العنوان", "خلّصت امتحانك؟ شاركنا تقييمك واختر اللي يعبّر عنك 😄"],
    ["vote-exam-label", "عبارة اختيار الامتحان", "الامتحان اللي خلّصته"],
    ["vote-stars-label", "عبارة النجوم", "شنو تقييمك للامتحان؟"],
    ["vote-mood-label", "عبارة الخيارات", "وش صار معاك؟ اختر وحدة بس"],
    ["vote-comment-label", "عبارة التعليق", "تبي تقول شي زيادة؟ (اختياري)"],
    ["vote-submit", "زر إرسال التقييم", "أرسل تقييمي"]
  ];

  // أقسام الشاشة الرئيسية القابلة للتحريك اليدوي بالسحب والإفلات
  var SECTION_DEFS = [
    ["aisearch", "البحث الذكي"], ["channel", "زر قناة الواتساب"], ["banner", "مستطيل البثوث"], ["buses", "الامتحان القادم والحافلات"],
    ["golden", "بثوث المراجعة الذهبية"], ["vote", "تقييم الامتحان"],
    ["levels", "اختر مستواك الدراسي"], ["quick", "الروابط السريعة والإحصائيات"],
    ["subjects", "المواد"], ["lessons", "الدروس المطلوبة"],
    ["exams", "جدول الامتحانات"], ["submit", "سلّم ملفًا للمشرف"],
    ["links", "المصادر والروابط والقوانين"]
  ];
  var EXAM_FIELDS = ["date", "day", "code", "start", "end", "ext", "bus", "color"];
  var GOLDEN_FIELDS = ["date", "day", "code", "teacher", "time"];

  function emptyContent() {
    return { texts: {}, links: {}, labels: {}, goldenExtra: [], voteVersion: 2,
      examEdits: {}, examExtra: [], examDeleted: [], goldenEdits: {}, subjectNames: {}, autoTexts: {}, sectionOrder: [], subjectFilesExtra: [], adminWhatsApp: null };
  }

  var VOTE_KEY_RE = /^vote(-|Comments|Ratings|Done|Mine|Incomplete|NoExam|NoExams|NextExam|NoMore|Stats|Already|Like|Dislike|Emoji|Blocked)/;
  function stripSavedEmoji(key, v) {
    if (typeof v !== "string" || VOTE_KEY_RE.test(key)) return v;
    return (typeof SiteIcons !== "undefined") ? SiteIcons.stripEmoji(v) : v;
  }
  function sanitize(obj) {
    var out = emptyContent();
    if (!obj || typeof obj !== "object") return out;
    ["texts", "links", "labels"].forEach(function (section) {
      var src = obj[section];
      if (!src || typeof src !== "object") return;
      Object.keys(src).forEach(function (k) {
        if (typeof src[k] === "string") out[section][k] = section === "links" ? src[k] : stripSavedEmoji(k, src[k]);
      });
    });
    out.voteVersion = obj.voteVersion === 2 ? 2 : 1;
    // تعديلات جدول الامتحانات وبثوث الساعة الذهبية: مفهرسة برقم الصف في data.js
    [["examEdits", EXAM_FIELDS], ["goldenEdits", GOLDEN_FIELDS]].forEach(function (pair) {
      var src = obj[pair[0]];
      if (!src || typeof src !== "object") return;
      Object.keys(src).forEach(function (k) {
        if (!/^\d+$/.test(k) || !src[k] || typeof src[k] !== "object") return;
        var item = {};
        pair[1].forEach(function (f) {
          if (typeof src[k][f] === "string" && src[k][f].length <= 80) item[f] = src[k][f];
        });
        if (item.date && !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) delete item.date;
        if (item.color && !/^#[0-9a-fA-F]{6}$/.test(item.color)) delete item.color;
        if (Object.keys(item).length) out[pair[0]][k] = item;
      });
    });
    ["subjectNames", "autoTexts"].forEach(function (section) {
      var src = obj[section];
      if (!src || typeof src !== "object") return;
      Object.keys(src).forEach(function (k) {
        if (typeof src[k] === "string" && k.length <= 300 && src[k].length <= 500) {
          out[section][k] = stripSavedEmoji(k, src[k]);
          if (section === "autoTexts") out[section][stripSavedEmoji("", k)] = stripSavedEmoji(k, src[k]);
        }
      });
    });
    if (Array.isArray(obj.sectionOrder)) {
      var known = SECTION_DEFS.map(function (d) { return d[0]; });
      obj.sectionOrder.forEach(function (id) {
        if (known.indexOf(id) !== -1 && out.sectionOrder.indexOf(id) === -1) out.sectionOrder.push(id);
      });
    }
    if (Array.isArray(obj.goldenExtra)) {
      obj.goldenExtra.forEach(function (g) {
        if (!g || typeof g !== "object") return;
        var item = {};
        ["date", "code", "teacher", "time", "url", "color"].forEach(function (k) {
          item[k] = typeof g[k] === "string" ? g[k].trim() : "";
        });
        if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date) || !item.code || !item.time) return;
        if (item.url && item.url.indexOf("https://") !== 0) return;
        if (!/^#[0-9a-fA-F]{6}$/.test(item.color)) item.color = "#c99700";
        out.goldenExtra.push(item);
      });
    }
    if (Array.isArray(obj.examExtra)) {
      obj.examExtra.forEach(function (g) {
        if (!g || typeof g !== "object") return;
        var item = {};
        ["id", "date", "day", "code", "start", "end", "ext", "bus", "color"].forEach(function (k) {
          item[k] = typeof g[k] === "string" ? g[k].trim().slice(0, 80) : "";
        });
        if (!item.id || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) || !item.code || !item.start) return;
        if (item.color && !/^#[0-9a-fA-F]{6}$/.test(item.color)) item.color = "";
        out.examExtra.push(item);
      });
    }
    if (Array.isArray(obj.subjectFilesExtra)) {
      obj.subjectFilesExtra.forEach(function (g) {
        if (!g || typeof g !== "object") return;
        var item = {};
        ["id", "code", "kind", "title", "url", "teacherName", "fileId"].forEach(function (k) {
          item[k] = typeof g[k] === "string" ? g[k].trim() : "";
        });
        item.title = item.title.slice(0, 200); item.url = item.url.slice(0, 1000);
        item.teacherName = item.teacherName.slice(0, 100); item.fileId = item.fileId.slice(0, 60);
        if (!item.id || !item.code || !item.title) return;
        if (item.kind !== "summary" && item.kind !== "exam") return;
        if (item.url.indexOf("https://") !== 0 && !item.fileId) return;
        out.subjectFilesExtra.push(item);
      });
    }
    if (Array.isArray(obj.adminWhatsApp)) {
      out.adminWhatsApp = [];
      obj.adminWhatsApp.forEach(function (g) {
        if (!g || typeof g !== "object") return;
        var item = {
          id: typeof g.id === "string" ? g.id.trim().slice(0, 60) : "",
          name: typeof g.name === "string" ? g.name.trim().slice(0, 60) : "",
          number: typeof g.number === "string" ? g.number.trim().slice(0, 200) : ""
        };
        if (!item.id || !item.number) return;
        if (!item.name) item.name = "أدمن واتساب";
        out.adminWhatsApp.push(item);
      });
    }
    if (Array.isArray(obj.examDeleted)) {
      obj.examDeleted.forEach(function (n) {
        if (Number.isInteger(n) && n >= 0 && out.examDeleted.indexOf(n) === -1) out.examDeleted.push(n);
      });
    }
    return out;
  }

  function validateImport(obj) {
    if (!obj || typeof obj !== "object") return null;
    if (!obj.texts && !obj.links && !obj.labels && !obj.goldenExtra && !obj.voteVersion &&
        !obj.examEdits && !obj.examExtra && !obj.examDeleted && !obj.goldenEdits && !obj.subjectNames && !obj.autoTexts && !obj.sectionOrder && !obj.subjectFilesExtra && !obj.adminWhatsApp) return null;
    return sanitize(obj);
  }

  var hasDOM = typeof document !== "undefined";
  var storage = null;
  try { storage = typeof localStorage !== "undefined" ? localStorage : null; } catch (e) { storage = null; }

  function loadContent() {
    if (!storage) return emptyContent();
    var c;
    try { c = sanitize(JSON.parse(storage.getItem(CONTENT_KEY) || "null")); }
    catch (e) { return emptyContent(); }
    if (c.texts["hero-title"] === "ملخصات الثانوي") delete c.texts["hero-title"];
    if (c.texts["card-channel-title"] === "📣 قناة ملخصات الثانوي") delete c.texts["card-channel-title"];
    if (c.texts["vote-title"] === "⭐ تصويت / تقييم الامتحان") delete c.texts["vote-title"];
    if (c.texts["vote-sub"] && c.texts["vote-sub"].indexOf("صعوبته، كفاية الوقت") >= 0) delete c.texts["vote-sub"];
    if (c.texts["nav-vote"] === "التصويت") delete c.texts["nav-vote"];
    if (c.labels.voteIncomplete === "جاوب على الأسئلة الثلاثة أولًا") delete c.labels.voteIncomplete;
    if (c.labels.voteDone === "وصل تقييمك ✅ شكرًا لك") delete c.labels.voteDone;
    if (c.labels.pageTitle && (c.labels.pageTitle.indexOf("ملخصات الثانوي |") === 0 || c.labels.pageTitle.indexOf("Thanawi BH | ملخصات وامتحانات وجداول") === 0)) delete c.labels.pageTitle;
    if (c.voteVersion !== 2) {
      // ترحيل خيارات التقييم التسعة القديمة إلى الخمس الجديدة (أفضل ← أسوأ)،
      // مع حفظ أي عبارة عدّلها المشرف بنفسه في مكانها الجديد
      var oldDefaults = {
        "vote-opt-1": "متى الإعادة؟ 😭", "vote-opt-2": "ايزييي 😎",
        "vote-opt-3": "ابي الستر بس 🙏", "vote-opt-4": "الوقت ما كفّاني ⏰",
        "vote-opt-5": "صعب بس يمشّي 😅", "vote-opt-6": "الله يستر من النتيجة 🤲",
        "vote-opt-7": "خلّصت قبل الوقت 🔥", "vote-opt-8": "ذبحني آخر سؤال 💀",
        "vote-opt-9": "نسيت كل شي 🫠"
      };
      var keep = {};
      [["vote-opt-2", "vote-opt-1"], ["vote-opt-7", "vote-opt-2"],
       ["vote-opt-5", "vote-opt-3"], ["vote-opt-3", "vote-opt-4"],
       ["vote-opt-1", "vote-opt-5"]].forEach(function (pair) {
        var v = c.texts[pair[0]];
        if (v != null && v !== "" && v !== oldDefaults[pair[0]]) keep[pair[1]] = v;
      });
      Object.keys(oldDefaults).forEach(function (k) { delete c.texts[k]; });
      Object.keys(keep).forEach(function (k) { c.texts[k] = keep[k]; });
      if (c.texts["vote-mood-label"] === "وش صار معاك؟ اختر اللي يناسبك") delete c.texts["vote-mood-label"];
      c.voteVersion = 2;
      try { storage.setItem(CONTENT_KEY, JSON.stringify(c)); } catch (e) {}
    }
    return c;
  }

  var content = loadContent();
  var editing = false;
  var editSnapshot = null; // نسخة ما قبل تعديلات الجلسة، لزر «إلغاء التعديل»
  var saveTimer = null;
  var rerenderTimer = null;

  var publishTimer = null;
  function publishContent(manual) {
    if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) {
      if (manual) toast("قاعدة البيانات غير مربوطة بعد — التعديلات على هذا الجهاز بس");
      return Promise.resolve(false);
    }
    if (!ThanawiDB.isAdminUser(ThanawiDB.currentUser())) {
      if (manual) toast("انحفظ على جهازك — سجّل دخولك بحساب Google من رأس اللوحة عشان يننشر للكل");
      return Promise.resolve(false);
    }
    return ThanawiDB.saveContent(content).then(function () {
      toast("اننشرت تعديلاتك للكل ✓");
      return true;
    }).catch(function () {
      toast("ما اننشرت التعديلات — تأكد من دخول Google وقواعد Firestore");
      return false;
    });
  }
  function schedulePublish() {
    clearTimeout(publishTimer);
    publishTimer = setTimeout(function () { publishContent(false); }, 1200);
  }

  function save() {
    if (!storage) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { storage.setItem(CONTENT_KEY, JSON.stringify(content)); } catch (e) {}
      notifyContentChanged();
      toast("تم الحفظ ✓");
      schedulePublish();
    }, 250);
  }

  // زر «حفظ التعديل» في رأس اللوحة: حفظ فوري على الجهاز + نشر للكل
  function saveEditsNow() {
    clearTimeout(saveTimer);
    clearTimeout(publishTimer);
    try { if (storage) storage.setItem(CONTENT_KEY, JSON.stringify(content)); } catch (e) {}
    editSnapshot = JSON.stringify(content);
    notifyContentChanged();
    publishContent(true);
  }

  // زر «إلغاء التعديل»: يرجّع المحتوى لما كان عليه قبل تعديلات الجلسة
  function cancelEdits() {
    if (!editSnapshot || editSnapshot === JSON.stringify(content)) {
      toast("لا تعديلات جديدة تلغيها");
      return;
    }
    if (!window.confirm("إلغاء تعديلات هذه الجلسة والرجوع لما كان قبلها؟")) return;
    clearTimeout(saveTimer);
    clearTimeout(publishTimer);
    content = sanitize(JSON.parse(editSnapshot));
    try { if (storage) storage.setItem(CONTENT_KEY, JSON.stringify(content)); } catch (e) {}
    // إن كانت التعديلات اننشرت للكل، ننشر الرجوع بعد، ثم نحدّث الصفحة
    publishContent(false).then(function () { location.reload(); });
  }

  function label(key, fallback) {
    if (content.labels[key] != null && content.labels[key] !== "") return content.labels[key];
    for (var i = 0; i < LABEL_DEFS.length; i++) if (LABEL_DEFS[i][0] === key) return LABEL_DEFS[i][2];
    return fallback || "";
  }

  function defaultLink(key) {
    if (typeof LINKS !== "undefined") {
      if (key === "group1") return LINKS.groups[1];
      if (key === "group2") return LINKS.groups[2];
      if (key === "group3") return LINKS.groups[3];
      if (LINKS[key]) return LINKS[key];
    }
    return "";
  }

  function link(key, fallback) {
    if (content.links[key]) return content.links[key];
    return fallback || defaultLink(key);
  }

  function defaultAdminWhatsApp() {
    var list = [];
    [1, 2, 3].forEach(function (n) {
      var number = link("adminWhats" + n);
      if (!number) return;
      list.push({ id: "wa" + n,
        name: content.texts["admin-whatsapp-name" + n] || "أدمن واتساب",
        number: number });
    });
    return list;
  }
  function adminWhatsAppList() {
    var src = Array.isArray(content.adminWhatsApp) ? content.adminWhatsApp : defaultAdminWhatsApp();
    var list = src.map(function (g) { return { id: g.id, name: g.name, number: g.number }; });
    var i1 = -1, i2 = -1;
    list.forEach(function (g, i) {
      var d = String(g.number || "").replace(/\D/g, "");
      if (d.indexOf("32110068") >= 0) i1 = i;
      if (d.indexOf("39190923") >= 0) i2 = i;
    });
    if (i1 >= 0 && i2 >= 0 && i1 < i2) { var t = list[i1]; list[i1] = list[i2]; list[i2] = t; }
    return list;
  }
  function ensureAdminWhatsApp() {
    if (!Array.isArray(content.adminWhatsApp)) content.adminWhatsApp = defaultAdminWhatsApp();
    return content.adminWhatsApp;
  }
  function notifyContentChanged() {
    if (hasDOM) document.dispatchEvent(new CustomEvent("siteadmin-content"));
  }

  var api = {
    label: label,
    link: link,
    goldenExtra: function () { return content.goldenExtra.slice(); },
    examEdits: function () { return content.examEdits; },
    examExtra: function () { return content.examExtra.slice(); },
    examDeleted: function () { return content.examDeleted.slice(); },
    goldenEdits: function () { return content.goldenEdits; },
    subjectName: function (code) { return content.subjectNames[code] || ""; },
    sectionOrder: function () { return content.sectionOrder.slice(); },
    adminWhatsApp: adminWhatsAppList,
    subjectFilesExtra: function (code, kind) {
      return content.subjectFilesExtra.filter(function (g) { return g.code === code && g.kind === kind; });
    },
    onLabelsChanged: null,
    isEditing: function () { return editing; },
    openAdmin: function () {
      if (typeof ThanawiDB !== "undefined" && ThanawiDB.isAdminUser(ThanawiDB.currentUser())) enterAdmin();
      else askPassword();
    },
    _test: { sanitize: sanitize, validateImport: validateImport, LABEL_DEFS: LABEL_DEFS, LINK_DEFS: LINK_DEFS, VOTE_OPTION_DEFS: VOTE_OPTION_DEFS, VOTE_TEXT_DEFS: VOTE_TEXT_DEFS, SECTION_DEFS: SECTION_DEFS }
  };
  if (typeof window !== "undefined") window.SiteAdmin = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (!hasDOM) return;

  // ---------- تطبيق التعديلات المحفوظة على الصفحة ----------
  function applyStatic() {
    document.querySelectorAll("[data-edit]").forEach(function (el) {
      var v = content.texts[el.getAttribute("data-edit")];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-edit-label]").forEach(function (el) {
      el.textContent = label(el.getAttribute("data-edit-label"));
    });
    document.querySelectorAll("[data-link]").forEach(function (el) {
      var v = content.links[el.getAttribute("data-link")];
      if (v) el.setAttribute("href", v);
    });
    var search = document.getElementById("search");
    if (search) search.setAttribute("placeholder", label("searchPlaceholder"));
    document.querySelectorAll("[data-edit-placeholder]").forEach(function (el) {
      var v = content.texts[el.getAttribute("data-edit-placeholder")];
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.title = label("pageTitle");
    applySectionOrder();
    applyAutoTexts(document.body);
  }

  // ---------- ترتيب أقسام الشاشة الرئيسية ----------
  function sectionEls() {
    return Array.prototype.slice.call(document.querySelectorAll("main > [data-section]"));
  }
  function applySectionOrder() {
    var main = document.querySelector("main");
    if (!main) return;
    var els = sectionEls();
    var byId = {};
    els.forEach(function (n) { byId[n.getAttribute("data-section")] = n; });
    // بداية الموقع مثبّتة دائمًا: بحث ← تبويبات ← قناة ← بطاقات القروبات،
    // وترتيب الأقسام المحفوظ من وضع المشرف لا يغيّرها.
    var pinned = ["aisearch", "tabs", "channel", "levels"];
    var rest = content.sectionOrder.filter(function (id) { return pinned.indexOf(id) === -1; })
      .map(function (id) { return byId[id]; }).filter(Boolean);
    els.forEach(function (n) {
      var id = n.getAttribute("data-section");
      if (pinned.indexOf(id) === -1 && rest.indexOf(n) === -1) rest.push(n);
    });
    // الترتيب المتفق عليه دائمًا: المواد ← الدروس المطلوبة ← التقييم،
    // حتى لو الترتيب المحفوظ قديم، فلا يظهر التقييم فوق الدروس المطلوبة.
    if (byId.subjects && (byId.lessons || byId.vote)) {
      rest = rest.filter(function (n) { return n !== byId.lessons && n !== byId.vote; });
      var afterSubjects = [byId.lessons, byId.vote].filter(Boolean);
      rest.splice.apply(rest, [rest.indexOf(byId.subjects) + 1, 0].concat(afterSubjects));
    }
    // التبويبات فوق دائمًا تحت البحث، مهما كان الترتيب المحفوظ أو العرض المختار.
    var anchor = main.querySelector(".view-head");
    pinned.forEach(function (id) {
      if (!byId[id]) return;
      if (anchor && anchor.nextSibling) main.insertBefore(byId[id], anchor.nextSibling);
      else if (anchor) main.appendChild(byId[id]);
      else main.insertBefore(byId[id], main.firstChild);
      anchor = byId[id];
    });
    rest.forEach(function (n) { main.appendChild(n); });
  }
  function saveSectionOrder() {
    content.sectionOrder = sectionEls().map(function (n) { return n.getAttribute("data-section"); });
    save();
    toast("انحفظ ترتيب الأقسام ✓");
  }

  // ---------- تعديل أي كلمة أخرى في الصفحة ----------
  // أي نص ظاهر ما له مفتاح تعديل خاص يصير قابلًا للتعديل في وضع المشرف،
  // وينحفظ باسمه الأصلي في autoTexts فينطبق على كل ظهور له ويننشر للكل.
  var autoApplying = false;
  function autoSkip(node) {
    var p = node.parentElement;
    if (!p) return true;
    if (p.closest(".admin-panel,.admin-fab,.admin-toast,.admin-login-backdrop,.admin-drag-bar,script,style,textarea,select,option,input")) return true;
    if (p.closest("[data-edit],[data-edit-label],[data-exam-field],[data-golden-field],[data-subject-name],.auto-editable")) return true;
    if (p.closest(".vote-comments,.vote-comment-text")) return true; // تعليقات الطلاب مو كلام الموقع
    return false;
  }
  function applyAutoTexts(root) {
    if (!root || !Object.keys(content.autoTexts).length || autoApplying) return;
    autoApplying = true;
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        if (autoSkip(node)) return;
        var trimmed = node.nodeValue.trim();
        if (trimmed && content.autoTexts[trimmed] != null && content.autoTexts[trimmed] !== trimmed) {
          node.nodeValue = node.nodeValue.replace(trimmed, content.autoTexts[trimmed]);
        }
      });
    } finally { autoApplying = false; }
  }
  // لفّ النصوص الحرة في spans قابلة للتحرير أثناء وضع المشرف بس
  function wrapAutoTexts() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var trimmed = node.nodeValue.trim();
      if (!trimmed || autoSkip(node)) return;
      if (/^[\d\s:./%+–—-]+$/.test(trimmed)) return; // أرقام وأوقات وتواريخ لحالها
      var span = document.createElement("span");
      span.className = "auto-editable editable";
      span.setAttribute("data-auto-original", trimmed);
      span.contentEditable = "true";
      span.setAttribute("contenteditable", "true");
      span.spellcheck = false;
      span.textContent = trimmed;
      var parent = node.parentNode;
      var before = node.nodeValue.slice(0, node.nodeValue.indexOf(trimmed));
      var after = node.nodeValue.slice(node.nodeValue.indexOf(trimmed) + trimmed.length);
      if (before) parent.insertBefore(document.createTextNode(before), node);
      parent.insertBefore(span, node);
      if (after) parent.insertBefore(document.createTextNode(after), node);
      parent.removeChild(node);
    });
  }
  function unwrapAutoTexts() {
    document.querySelectorAll(".auto-editable").forEach(function (span) {
      span.replaceWith(document.createTextNode(span.textContent));
    });
  }

  function scheduleRerender() {
    clearTimeout(rerenderTimer);
    rerenderTimer = setTimeout(function () {
      applyStatic();
      if (api.onLabelsChanged) api.onLabelsChanged();
      if (editing) markEditable();
    }, 300);
  }

  // ---------- عناصر واجهة المشرف ----------
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!editing && !panelOpen) return;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "admin-toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1600);
  }

  var panel = null, panelOpen = false, fab = null;
  var showDefaultAdminTool = null;
  var linkInputs = {}, labelInputs = {}, voteTextInputs = {};

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) {
      var lead = (typeof SiteIcons !== "undefined") ? SiteIcons.leadingIcon(text) : null;
      if (lead) {
        n.innerHTML = lead.icon;
        if (lead.rest) n.appendChild(document.createTextNode(lead.rest));
      } else n.textContent = text;
    }
    return n;
  }

  function fieldRow(desc, input) {
    var row = el("label", "admin-field");
    row.appendChild(el("span", null, desc));
    row.appendChild(input);
    return row;
  }

  function buildPanel() {
    panel = el("aside", "admin-panel");
    panel.setAttribute("aria-label", "لوحة المشرف");

    // اللوقو مستطيل فوق الأدوات وفوق كل شي في اللوحة
    var panelLogo = el("img", "admin-panel-logo");
    panelLogo.src = "admin-logo.svg?v=1799845200";
    panelLogo.alt = "ملخصات الثانوي";
    panelLogo.width = 1264; panelLogo.height = 409;
    panel.appendChild(panelLogo);

    var head = el("div", "admin-panel-head");
    var panelTitle = el("strong", "admin-panel-title");
    panelTitle.appendChild(el("span", "admin-panel-title-icon", "🛠️ "));
    panelTitle.appendChild(el("span", "admin-panel-title-text", "وضع المشرف"));
    head.appendChild(panelTitle);
    var closeBtn = el("button", "admin-btn admin-btn-ghost", "إغلاق اللوحة");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", function () { togglePanel(false); });
    head.appendChild(closeBtn);

    // رأس اللوحة: دخول Google ظاهر على طول، وحفظ/إلغاء التعديل جنبه
    var accountRow = el("div", "admin-head-account");
    var googleBtn = el("button", "admin-btn admin-google-btn", "دخول المشرف بحساب Google");
    googleBtn.type = "button"; googleBtn.id = "admin-google-signin";
    var accountLabel = el("span", "admin-account-label", "");
    accountLabel.id = "admin-account-label";
    var googleOutBtn = el("button", "admin-btn admin-btn-ghost", "خروج");
    googleOutBtn.type = "button"; googleOutBtn.id = "admin-google-signout";
    accountRow.appendChild(googleBtn);
    accountRow.appendChild(accountLabel);
    accountRow.appendChild(googleOutBtn);
    head.appendChild(accountRow);

    var headActions = el("div", "admin-head-actions");
    var saveBtn = el("button", "admin-btn", "💾 حفظ التعديل");
    saveBtn.type = "button"; saveBtn.id = "admin-save-edits";
    saveBtn.addEventListener("click", saveEditsNow);
    var cancelBtn = el("button", "admin-btn admin-btn-ghost", "إلغاء التعديل");
    cancelBtn.type = "button"; cancelBtn.id = "admin-cancel-edits";
    cancelBtn.addEventListener("click", cancelEdits);
    headActions.appendChild(saveBtn);
    headActions.appendChild(cancelBtn);
    head.appendChild(headActions);
    panel.appendChild(head);

    function refreshHeadAccount() {
      var user = (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured())
        ? ThanawiDB.currentUser() : null;
      if (user && !user.isAnonymous && ThanawiDB.isAdminUser(user)) {
        googleBtn.hidden = true;
        accountLabel.textContent = "✓ مسجّل كأدمن";
        googleOutBtn.hidden = false;
      } else if (user && !user.isAnonymous) {
        googleBtn.hidden = true;
        accountLabel.textContent = "الحساب الحالي مو حساب الأدمن";
        googleOutBtn.hidden = false;
      } else {
        googleBtn.hidden = false;
        accountLabel.textContent = "";
        googleOutBtn.hidden = true;
      }
    }
    googleBtn.addEventListener("click", function () {
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) {
        toast("قاعدة البيانات غير مربوطة بعد");
        return;
      }
      ThanawiDB.adminSignIn().then(function () {
        refreshHeadAccount(); refreshDbStatus(); loadInbox(); publishContent(false);
      }).catch(function (err) {
        var code = (err && err.code) || "";
        toast(code === "auth/popup-closed-by-user" ? "أُغلقت نافذة Google قبل إكمال الدخول"
          : code === "auth/unauthorized-domain" ? "النطاق غير مصرّح في Firebase"
          : code === "auth/network-request-failed" ? "ما تم دخول Google — تأكد من النت وحاول مرة ثانية"
          : "ما تم دخول Google" + (code ? " (" + code + ")" : ""));
      });
    });
    googleOutBtn.addEventListener("click", function () {
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
      ThanawiDB.signOut().then(function () {
        refreshHeadAccount(); refreshDbStatus(); loadInbox();
      });
    });
    refreshHeadAccount();
    // جهّز Firebase من بدري عشان ضغطة الدخول تفتح Google مباشرة
    if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
      ThanawiDB.init().then(function () {
        refreshHeadAccount(); refreshDbStatus();
        try {
          var authErr = sessionStorage.getItem("thanawi-google-auth-error");
          if (authErr) { sessionStorage.removeItem("thanawi-google-auth-error"); toast("ما تم دخول Google (" + authErr + ")"); }
        } catch (e) {}
      }).catch(function () {});
    }

    var statsBox = el("div", "admin-stats-box");
    statsBox.id = "admin-stats-box";

    var editBtn = el("button", "admin-btn admin-btn-ghost", "الخروج من وضع الإشراف");
    editBtn.type = "button"; editBtn.id = "admin-exit";
    editBtn.addEventListener("click", exitAdmin);
    var exportBtn = el("button", "admin-btn", "تصدير التعديلات");
    exportBtn.type = "button";
    exportBtn.addEventListener("click", exportJSON);
    var importBtn = el("button", "admin-btn", "استيراد التعديلات");
    importBtn.type = "button";
    var fileInput = document.createElement("input");
    fileInput.type = "file"; fileInput.accept = "application/json,.json"; fileInput.hidden = true;
    importBtn.addEventListener("click", function () { fileInput.click(); });
    fileInput.addEventListener("change", function () { importJSON(fileInput.files[0]); fileInput.value = ""; });
    var resetBtn = el("button", "admin-btn admin-btn-danger", "استعادة الافتراضي");
    resetBtn.type = "button";
    resetBtn.addEventListener("click", resetAll);
    headActions.appendChild(editBtn);

    // غير الضروري يوميًا مطوي، وينفتح بضغطة على عنوانه
    var extraBox = el("details", "admin-group admin-extra");
    extraBox.appendChild(el("summary", null, "⚙️ أدوات إضافية"));
    extraBox.appendChild(statsBox);
    var extraActions = el("div", "admin-actions");
    [exportBtn, importBtn, resetBtn, fileInput].forEach(function (n) { extraActions.appendChild(n); });
    extraBox.appendChild(extraActions);
    // «أدوات إضافية» تنضم لتبويب الإعدادات تحت، ما تبان فوق التبويبات

    // قائمة جانبية مثل SIS: بحث فوق، أقسام بسهم، والمفتوح تنفتح أدواته تحته
    var workspace = el("div", "admin-workspace");
    var tabContent = el("div", "admin-tab-content");
    var toolTitle = el("h3", "admin-tool-title");
    tabContent.appendChild(toolTitle);
    var nav = el("nav", "admin-nav admin-side-nav");
    nav.setAttribute("aria-label", "أقسام أدوات المشرف");
    var navSearch = document.createElement("input");
    navSearch.type = "search"; navSearch.className = "admin-nav-search";
    navSearch.placeholder = "ابحث..."; navSearch.setAttribute("aria-label", "بحث في أدوات المشرف");
    nav.appendChild(navSearch);
    var adminTabDefs = [["✏️", "المحتوى", "المحتوى", "admin-cat-content"],
     ["📅", "الامتحانات والبثوث", "الامتحانات", "admin-cat-exams"],
     ["⭐", "التقييم", "التقييم", "admin-cat-vote"],
     ["👥", "الطلاب والنشر", "الطلاب", "admin-cat-students"],
     ["⚙️", "الإعدادات", "الإعدادات", "admin-cat-settings"]];
    var adminSections = {};   // catId -> {btn, sub, tools:[{btn, box, label}]}
    var activeAdminCat = null, activeAdminTool = null;
    function expandSection(id, on) {
      var sec = adminSections[id]; if (!sec) return;
      sec.sub.hidden = !on;
      sec.btn.setAttribute("aria-expanded", on ? "true" : "false");
      sec.btn.classList.toggle("open", on);
    }
    function selectAdminTool(catId, tool) {
      if (!tool) return;
      activeAdminCat = catId; activeAdminTool = tool;
      adminTabDefs.forEach(function (pair) {
        var sec = adminSections[pair[3]];
        if (sec) {
          sec.btn.classList.toggle("active", pair[3] === catId);
          sec.tools.forEach(function (t) {
            t.btn.classList.toggle("active", t === tool);
            if (t.box) { t.box.hidden = t !== tool; t.box.open = t === tool; }
          });
        }
        var cat = panel.querySelector("#" + pair[3]);
        if (cat) cat.hidden = pair[3] !== catId;
      });
      toolTitle.textContent = tool.label;
    }
    // طلب Sayed: لما يختار شي في القائمة يظهر فورًا في الصفحة،
    // وكل أداة/تعديل مربوط بملفه/صفحته الخاصة: أدوات الرئيسية تروح
    // للرئيسية وأدوات الشكاوى لصفحة الشكاوى، في الاتجاهين،
    // في وضع الإشراف (الجلسة محفوظة، فما تنطلب كلمة السر من جديد)،
    // وننزل لقسمه ونبرزه لحظة، واللوحة تبقى مفتوحة.
    // أدوات الإعدادات (كلمة السر/أدوات إضافية) ما لها قسم في صفحة،
    // فتبقى في اللوحة بس.
    var toolPageTarget = {
      "نصوص البطاقات والجداول": ["index.html", "top"],
      "روابط الأزرار والبطاقات": ["index.html", "links"],
      "أرقام الأدمنز على واتساب": ["complaints.html", "admin-whatsapp-list"],
      "جدول الامتحانات والملفات والأقسام": ["index.html", "exams"],
      "إضافة بث ساعة ذهبية": ["index.html", "golden"],
      "العبارات والنجوم": ["index.html", "vote"],
      "التعليقات كاملة حسب المادة": ["index.html", "vote"],
      "كلمات البلاك لست": ["index.html", "vote"],
      "قاعدة البيانات والتسليمات": ["index.html", "submit-file"],
      "شكاوى الطلاب": ["complaints.html", "complaints"]
    };
    function currentPageFile() {
      var file = location.pathname.split("/").pop();
      return file || "index.html";
    }
    function flashPageSection(id) {
      var target = document.getElementById(id || "");
      if (!target) return;
      if (target.tagName === "DETAILS") target.open = true;
      target.hidden = false;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.classList.remove("admin-reveal-flash");
      void target.offsetWidth;
      target.classList.add("admin-reveal-flash");
      setTimeout(function () { target.classList.remove("admin-reveal-flash"); }, 1800);
    }
    function goToToolPage(tool, dest) {
      // نحفظ الأداة المختارة عشان تنفتح هي في اللوحة بعد الوصول لصفحتها
      try { sessionStorage.setItem("thanawi-admin-pending-tool", tool.label); } catch (e) {}
      location.href = dest[0] + "?admin" +
        (/[?&]vote-preview\b/.test(location.search) ? "&vote-preview" : "") +
        "#" + dest[1];
    }
    function revealToolInPage(tool, allowCrossPage) {
      if (!tool) return;
      var dest = toolPageTarget[tool.label];
      if (!dest) return;
      if (dest[0] !== currentPageFile()) {
        // ضغط القسم نفسه ما ينقّل لصفحة ثانية عشان يقدر يختار أداته،
        // والضغط على الأداة نفسها هو اللي يروح لصفحتها
        if (allowCrossPage) goToToolPage(tool, dest);
        return;
      }
      flashPageSection(dest[1]);
    }
    function activateAdminTab(id, focusTab, toolLabel, reveal) {
      var sec = adminSections[id]; if (!sec) return;
      adminTabDefs.forEach(function (pair) { expandSection(pair[3], pair[3] === id); });
      var tool = null;
      sec.tools.forEach(function (t) { if (t.label === toolLabel) tool = t; });
      if (!tool && id === "admin-cat-vote") tool = sec.tools[1] || sec.tools[0]; // التعليقات تبين على طول
      if (!tool) tool = sec.tools[0];
      selectAdminTool(id, tool);
      if (reveal) revealToolInPage(tool);
      if (focusTab) sec.btn.focus();
      panel.scrollTop = 0;
    }
    adminTabDefs.forEach(function (pair) {
      var secWrap = el("div", "admin-nav-section");
      var btn = el("button", "admin-nav-section-btn");
      btn.type = "button";
      btn.id = "admin-tab-" + pair[3].replace("admin-cat-", "");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", pair[1]);
      btn.appendChild(el("span", "admin-tab-icon", pair[0]));
      btn.appendChild(el("span", "admin-nav-section-label", pair[2]));
      btn.appendChild(el("span", "admin-nav-chevron", "›"));
      var sub = el("div", "admin-nav-sub");
      sub.hidden = true;
      btn.addEventListener("click", function () {
        var sec = adminSections[pair[3]];
        if (activeAdminCat === pair[3] && !sec.sub.hidden) { expandSection(pair[3], false); return; }
        activateAdminTab(pair[3], false, activeAdminCat === pair[3] && activeAdminTool ? activeAdminTool.label : null, true);
      });
      secWrap.appendChild(btn); secWrap.appendChild(sub);
      nav.appendChild(secWrap);
      adminSections[pair[3]] = { btn: btn, sub: sub, wrap: secWrap, tools: [] };
    });
    navSearch.addEventListener("input", function () {
      var q = navSearch.value.trim();
      adminTabDefs.forEach(function (pair) {
        var sec = adminSections[pair[3]];
        var secMatch = !q || pair[1].indexOf(q) !== -1;
        var anyTool = false;
        sec.tools.forEach(function (t) {
          var m = secMatch || t.label.indexOf(q) !== -1;
          t.btn.hidden = !m; if (m) anyTool = true;
        });
        sec.wrap.hidden = !anyTool;
        expandSection(pair[3], q ? anyTool : pair[3] === activeAdminCat);
      });
    });
    workspace.appendChild(nav);
    workspace.appendChild(tabContent);
    panel.appendChild(workspace);

    function goToSection(id) {
      // أزرار أقسام الرئيسية من صفحة ثانية تروح للرئيسية في وضع الإشراف
      if (currentPageFile() !== "index.html") {
        goToToolPage({ label: "جدول الامتحانات والملفات والأقسام" }, ["index.html", id]);
        return;
      }
      togglePanel(false);
      var target = document.getElementById(id);
      if (!target) return;
      if (target.tagName === "DETAILS") target.open = true;
      target.hidden = false;
      setTimeout(function () {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }



    // ---------- قاعدة البيانات: نشر التعديلات + تسليمات الزوار ----------
    var dbBox = el("details", "admin-group");
    dbBox.open = true;
    dbBox.appendChild(el("summary", null, "🗄️ قاعدة البيانات والتسليمات"));
    var dbStatus = el("p", "admin-note", "");
    dbBox.appendChild(dbStatus);
    var dbActions = el("div", "admin-actions");
    var dbPublishBtn = el("button", "admin-btn", "نشر تعديلاتي للكل الحين");
    dbPublishBtn.type = "button";
    var dbInboxBtn = el("button", "admin-btn admin-btn-ghost", "تحديث تسليمات الزوار");
    dbInboxBtn.type = "button";
    [dbPublishBtn, dbInboxBtn].forEach(function (b) { dbActions.appendChild(b); });
    dbBox.appendChild(dbActions);
    var dbInbox = el("div", "admin-db-inbox");
    dbBox.appendChild(dbInbox);

    function refreshDbStatus() {
      refreshHeadAccount();
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) {
        dbStatus.textContent = "قاعدة البيانات غير مربوطة بعد (إعداد Firebase ناقص في firebase-config.js) — التقييم والتسليمات والتعديلات على هذا الجهاز بس.";
        return;
      }
      var user = ThanawiDB.currentUser();
      if (ThanawiDB.isAdminUser(user)) {
        dbStatus.textContent = "مربوطة ✓ ومسجّل دخولك كمشرف (" + user.email + ") — تعديلاتك تننشر للكل تلقائيًا، وتسليمات الزوار توصلك هنا.";
      } else if (user && !user.isAnonymous) {
        dbStatus.textContent = "مربوطة، بس حساب Google الحالي مو حساب المشرف — ما تقدر تنشر التعديلات أو تشوف التسليمات.";
      } else {
        dbStatus.textContent = "مربوطة ✓ — سجّل دخولك بحساب Google حق المشرف عشان تننشر تعديلاتك للكل وتوصلك تسليمات الزوار.";
      }
    }
    function renderInbox(list) {
      dbInbox.innerHTML = "";
      if (!list.length) {
        dbInbox.appendChild(el("p", "admin-note", "لا تسليمات من الزوار بعد."));
        return;
      }
      list.forEach(function (sub) {
        var row = el("div", "admin-golden-row");
        var info = el("span", "admin-golden-info",
          sub.title + (sub.subjectCode ? " (" + sub.subjectCode + (sub.kind === "exam" ? " · امتحان سابق" : sub.kind === "summary" ? " · ملخص" : "") + ")" : "") +
          " · " + (sub.status === "approved" ? "معتمد ✓" : sub.status === "rejected" ? "مرفوض ✕" : "بانتظار المراجعة ◷") +
          (sub.teacherName ? " · المعلم: " + sub.teacherName : "") +
          (sub.uploaded ? " · ملف مرفوع" + (sub.fileName ? " (" + sub.fileName + ")" : "") : "") +
          (sub.senderName ? " · من: " + sub.senderName : "") +
          (sub.note ? " · " + sub.note : ""));
        row.appendChild(info);
        var openUrl = sub.url || sub.fileDataUrl || "";
        if (sub.uploaded) {
          var dl = el("button", "admin-btn admin-btn-ghost admin-btn-mini", "تنزيل الملف");
          dl.type = "button";
          dl.addEventListener("click", function () {
            ThanawiDB.downloadUploadedFile(sub.id).then(function (r) {
              var a = document.createElement("a");
              a.href = URL.createObjectURL(r.blob); a.download = r.fileName;
              document.body.appendChild(a); a.click(); a.remove();
            }).catch(function () { toast("ما قدرنا ننزّل الملف"); });
          });
          row.appendChild(dl);
        } else if (openUrl) {
          var open = el("a", "admin-btn admin-btn-ghost admin-btn-mini", sub.url ? "فتح الرابط" : "تنزيل الملف");
          open.href = openUrl;
          if (sub.url) { open.target = "_blank"; open.rel = "noopener"; }
          else open.download = sub.fileName || "submission";
          row.appendChild(open);
        }
        [["اعتماد", "approved"], ["رفض", "rejected"]].forEach(function (pair) {
          var b = el("button", "admin-btn admin-btn-ghost admin-btn-mini", pair[0]);
          b.type = "button";
          b.addEventListener("click", function () {
            (sub.uploaded ? ThanawiDB.updateUploadedFile(sub.id, pair[1])
                          : ThanawiDB.updateSubmission(sub.id, pair[1])).then(function () {
              var fid = (sub.uploaded ? "up-" : "sub-") + sub.id;
              if (pair[1] === "approved" && sub.subjectCode && (sub.kind === "summary" || sub.kind === "exam") && (sub.url || sub.uploaded)) {
                if (!content.subjectFilesExtra.some(function (g) { return g.id === fid; })) {
                  content.subjectFilesExtra.push({ id: fid, code: sub.subjectCode, kind: sub.kind,
                    title: String(sub.title || "").slice(0, 200),
                    url: sub.uploaded ? "" : String(sub.url).slice(0, 1000),
                    teacherName: String(sub.teacherName || "").slice(0, 100),
                    fileId: sub.uploaded ? sub.id : "" });
                  save(); scheduleRerender();
                }
                toast("اعتُمد التسليم ونُشر في المادة ✓");
              } else if (pair[1] === "rejected" && content.subjectFilesExtra.some(function (g) { return g.id === fid; })) {
                content.subjectFilesExtra = content.subjectFilesExtra.filter(function (g) { return g.id !== fid; });
                save(); scheduleRerender();
                toast("رُفض التسليم وانشال من المادة");
              } else {
                toast(pair[1] === "approved" ? "اعتُمد التسليم ✓" : "رُفض التسليم");
              }
              loadInbox();
            }).catch(function () { toast("ما تم التحديث — تأكد من دخول المشرف"); });
          });
          row.appendChild(b);
        });
        dbInbox.appendChild(row);
      });
    }
    function loadInbox() {
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured()) return;
      if (!ThanawiDB.isAdminUser(ThanawiDB.currentUser())) {
        dbInbox.innerHTML = "";
        dbInbox.appendChild(el("p", "admin-note", "تسليمات الزوار تظهر هنا بعد دخول المشرف بحساب Google."));
        return;
      }
      Promise.all([ThanawiDB.listSubmissions(),
                   ThanawiDB.listUploadedFiles ? ThanawiDB.listUploadedFiles() : Promise.resolve([])])
        .then(function (lists) {
          var uploads = lists[1].map(function (u) { u.uploaded = true; return u; });
          renderInbox(uploads.concat(lists[0]));
        }).catch(function () {
        dbInbox.innerHTML = "";
        dbInbox.appendChild(el("p", "admin-note", "ما قدرنا نجلب التسليمات — تأكد من قواعد Firestore."));
      });
    }
    dbPublishBtn.addEventListener("click", function () { publishContent(true); });
    dbInboxBtn.addEventListener("click", loadInbox);
    if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
      ThanawiDB.init().then(function () { refreshDbStatus(); loadInbox(); }).catch(refreshDbStatus);
      ThanawiDB.onAuth(function () { refreshDbStatus(); loadInbox(); });
    }
    refreshDbStatus();
    panel.appendChild(dbBox);


    // ---------- شكاوى الطلاب: يقرأها الأدمن ويرد عليها ----------
    var complaintsBox = el("details", "admin-group");
    complaintsBox.open = true;
    complaintsBox.appendChild(el("summary", null, "🛎️ شكاوى الطلاب"));
    var complaintsBtn = el("button", "admin-btn admin-btn-ghost", "تحديث الشكاوى");
    complaintsBtn.type = "button";
    var complaintsActions = el("div", "admin-actions");
    complaintsActions.appendChild(complaintsBtn);
    complaintsBox.appendChild(complaintsActions);
    var complaintsInbox = el("div", "admin-db-inbox");
    complaintsBox.appendChild(complaintsInbox);

    function renderComplaints(list) {
      complaintsInbox.innerHTML = "";
      if (!list.length) {
        complaintsInbox.appendChild(el("p", "admin-note", "لا شكاوى من الطلاب بعد."));
        return;
      }
      list.forEach(function (c) {
        var row = el("div", "admin-complaint-row");
        row.appendChild(el("p", "admin-note",
          (c.status === "answered" ? "تم الرد ✓" : c.status === "closed" ? "مغلقة ◼" : "بانتظار ردك ◷") +
          " · " + (c.message || "")));
        var replyInput = el("textarea", "admin-complaint-reply");
        replyInput.rows = 2;
        replyInput.maxLength = 2000;
        replyInput.placeholder = "اكتب ردك للطالب هنا";
        replyInput.value = c.adminReply || "";
        row.appendChild(replyInput);
        var btns = el("div", "admin-actions");
        [["أرسل الرد", "answered"], ["أغلق الشكوى", "closed"]].forEach(function (pair) {
          var b = el("button", "admin-btn admin-btn-ghost admin-btn-mini", pair[0]);
          b.type = "button";
          b.addEventListener("click", function () {
            ThanawiDB.replyComplaint(c.id, replyInput.value, pair[1]).then(function () {
              toast(pair[1] === "closed" ? "أُغلقت الشكوى ◼" : "وصل ردك للطالب ✓");
              loadComplaints();
            }).catch(function () { toast("ما تم — تأكد من دخول المشرف بحساب Google"); });
          });
          btns.appendChild(b);
        });
        row.appendChild(btns);
        complaintsInbox.appendChild(row);
      });
    }
    function loadComplaints() {
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured() || !ThanawiDB.listComplaints) return;
      if (!ThanawiDB.isAdminUser(ThanawiDB.currentUser())) {
        complaintsInbox.innerHTML = "";
        complaintsInbox.appendChild(el("p", "admin-note", "شكاوى الطلاب تظهر هنا بعد دخول المشرف بحساب Google."));
        return;
      }
      ThanawiDB.listComplaints().then(renderComplaints).catch(function () {
        complaintsInbox.innerHTML = "";
        complaintsInbox.appendChild(el("p", "admin-note", "ما قدرنا نجلب الشكاوى — تأكد من قواعد Firestore."));
      });
    }
    complaintsBtn.addEventListener("click", loadComplaints);
    if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
      ThanawiDB.init().then(loadComplaints).catch(function () {});
      ThanawiDB.onAuth(loadComplaints);
    }
    panel.appendChild(complaintsBox);

    // ---------- عبارات تقييم الامتحان ----------
    var voteBox = el("details", "admin-group");
    voteBox.open = true;
    voteBox.appendChild(el("summary", null, "⭐ العبارات والنجوم"));
    var voteInputs = voteTextInputs;
    function voteTextValue(def) {
      var v = content.texts[def[0]];
      return v != null && v !== "" ? v : def[2];
    }
    function refreshVoteInputs() {
      VOTE_OPTION_DEFS.concat(VOTE_TEXT_DEFS).forEach(function (def) {
        if (voteInputs[def[0]]) voteInputs[def[0]].value = voteTextValue(def);
      });
    }
    VOTE_OPTION_DEFS.forEach(function (def, idx) {
      var input = document.createElement("input");
      input.type = "text"; input.className = "admin-input";
      input.value = voteTextValue(def);
      input.addEventListener("input", function () {
        content.texts[def[0]] = input.value;
        save(); applyStatic();
      });
      voteInputs[def[0]] = input;
      var row = fieldRow((idx + 1) + " · " + def[1], input);
      var starSel = document.createElement("select");
      starSel.className = "admin-input admin-vote-stars";
      starSel.setAttribute("aria-label", "نجوم العبارة");
      [5,4,3,2,1].forEach(function (n) {
        var o = document.createElement("option");
        o.value = n; o.textContent = "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n) + " " + n;
        starSel.appendChild(o);
      });
      starSel.value = String(5 - idx);
      starSel.addEventListener("change", function () {
        var target = 5 - Number(starSel.value);
        if (target === idx) return;
        var other = VOTE_OPTION_DEFS[target];
        var a = voteTextValue(def), c = voteTextValue(other);
        content.texts[def[0]] = c;
        content.texts[other[0]] = a;
        save(); applyStatic(); refreshVoteInputs();
        panel.querySelectorAll(".admin-vote-stars").forEach(function (sel2, i) {
          sel2.value = String(5 - i);
        });
        toast("تبدّلت نجوم العبارة ✓");
      });
      row.appendChild(starSel);
      voteBox.appendChild(row);
    });
    VOTE_TEXT_DEFS.forEach(function (def) {
      var input = document.createElement("input");
      input.type = "text"; input.className = "admin-input";
      input.value = voteTextValue(def);
      input.addEventListener("input", function () {
        content.texts[def[0]] = input.value;
        save(); applyStatic();
      });
      voteInputs[def[0]] = input;
      voteBox.appendChild(fieldRow(def[1], input));
    });
    var voteResetBtn = el("button", "admin-btn admin-btn-danger", "استعادة عبارات التقييم الافتراضية");
    voteResetBtn.type = "button";
    voteResetBtn.addEventListener("click", function () {
      VOTE_OPTION_DEFS.concat(VOTE_TEXT_DEFS).forEach(function (def) { delete content.texts[def[0]]; });
      save(); applyStatic(); refreshVoteInputs();
      toast("رجعت عبارات التقييم الافتراضية ✓");
    });
    voteBox.appendChild(voteResetBtn);
    panel.appendChild(voteBox);

    // التعليقات كاملة مقسمة حسب المادة + إيقاف التعليقات والتقييمات
    // (app.js يركّب أزرار الإيقاف ويرسم المجموعات داخل الحاويتين)
    var voteCommentsBox = el("details", "admin-group");
    voteCommentsBox.id = "admin-vote-comments-box";
    voteCommentsBox.open = true; // التعليقات تبين على طول، والأدمن يمسح منها
    voteCommentsBox.appendChild(el("summary", null, "💬 التعليقات كاملة حسب المادة"));
    var voteCommentsTools = el("div", "admin-vote-tools");
    voteCommentsTools.id = "admin-vote-comments-tools";
    voteCommentsBox.appendChild(voteCommentsTools);
    var voteGroups = el("div", "admin-vote-groups");
    voteGroups.id = "admin-vote-groups";
    voteGroups.appendChild(el("p", "admin-note", "تظهر تعليقات مواد اليوم هنا."));
    voteCommentsBox.appendChild(voteGroups);
    panel.appendChild(voteCommentsBox);

    // كلمات البلاك لست: أداة مستقلة في اللوحة نفسها، تظهر وتشتغل
    // في كل الصفحات (الرئيسية والشكاوى والحاسبة) دون اعتماد على app.js،
    // وما تظهر للطلاب لأنها داخل لوحة المشرف بس.
    var voteBlacklistBox = el("details", "admin-group");
    voteBlacklistBox.appendChild(el("summary", null, "🚫 كلمات البلاك لست"));
    var voteBlacklistHost = el("div", "admin-vote-blacklist");
    voteBlacklistHost.id = "admin-vote-blacklist";
    var blacklistPreview = /[?&]vote-preview\b/.test(location.search || "");
    var blacklistWords = (typeof ThanawiDB !== "undefined" && ThanawiDB.defaultBlockedWords)
      ? ThanawiDB.defaultBlockedWords.slice() : [];
    var blacklistGoogleAdmin = false;
    function blacklistCanEdit() { return blacklistPreview || blacklistGoogleAdmin; }
    var blacklistNote = el("p", "admin-note", "");
    var blacklistAddRow = el("span", "vote-blocked-words-add");
    var blacklistInput = document.createElement("input");
    blacklistInput.type = "text"; blacklistInput.maxLength = 40;
    blacklistInput.placeholder = "اكتب كلمة";
    blacklistInput.setAttribute("aria-label", "كلمة محظورة جديدة");
    var blacklistAddBtn = el("button", "vote-comments-admin-btn", "ضيف");
    blacklistAddBtn.type = "button";
    blacklistAddRow.appendChild(blacklistInput);
    blacklistAddRow.appendChild(blacklistAddBtn);
    var blacklistList = el("div", "vote-blocked-words-list");
    var blacklistWrap = el("div", "vote-blocked-words");
    blacklistWrap.appendChild(blacklistAddRow);
    blacklistWrap.appendChild(blacklistList);
    voteBlacklistHost.appendChild(blacklistNote);
    voteBlacklistHost.appendChild(blacklistWrap);
    function renderBlacklist() {
      var canEdit = blacklistCanEdit();
      blacklistInput.disabled = !canEdit;
      blacklistAddBtn.disabled = !canEdit;
      blacklistNote.textContent = canEdit
        ? blacklistWords.length + " كلمة محظورة" + (blacklistPreview ? " (معاينة محلية)" : "")
        : "سجّل دخولك بحساب Google من لوحة المشرف عشان تضيف وتحذف الكلمات";
      blacklistList.innerHTML = "";
      if (!blacklistWords.length) {
        blacklistList.appendChild(el("span", "vote-comments-admin-note", "ما فيه كلمات محظورة"));
        return;
      }
      blacklistWords.forEach(function (w, i) {
        var chip = el("span", "vote-blocked-word");
        chip.appendChild(document.createTextNode(w));
        var del = el("button", null, "×");
        del.type = "button"; del.disabled = !canEdit;
        del.setAttribute("aria-label", "احذف الكلمة");
        del.addEventListener("click", function () {
          var next = blacklistWords.slice();
          next.splice(i, 1);
          del.disabled = true;
          saveBlacklist(next).catch(function () {
            renderBlacklist();
            window.alert("ما انحذفت الكلمة — تأكد أنك داخل بحساب Google حق الأدمن");
          });
        });
        chip.appendChild(del);
        blacklistList.appendChild(chip);
      });
    }
    function saveBlacklist(words) {
      var prev = blacklistWords.slice();
      blacklistWords = words.slice();
      renderBlacklist();
      if (blacklistPreview) {
        try {
          var settings = JSON.parse(localStorage.getItem("thanawi-vote-preview-settings") || "{}");
          settings.blockedWords = blacklistWords;
          settings.blockedWordsVersion = (typeof ThanawiDB !== "undefined" &&
            ThanawiDB.blockedWordsVersion) || 2;
          localStorage.setItem("thanawi-vote-preview-settings", JSON.stringify(settings));
        } catch (e) {}
        try {
          window.dispatchEvent(new CustomEvent("thanawi-blocked-words-changed",
            { detail: { words: blacklistWords.slice() } }));
        } catch (e) {}
        return Promise.resolve();
      }
      return ThanawiDB.setBlockedWords(blacklistWords).catch(function (e) {
        blacklistWords = prev; renderBlacklist(); throw e;
      });
    }
    function addBlacklistWord() {
      var word = blacklistInput.value.trim().slice(0, 40);
      if (!word) return;
      if (blacklistWords.indexOf(word) >= 0) { blacklistInput.value = ""; return; }
      blacklistAddBtn.disabled = true;
      saveBlacklist(blacklistWords.concat(word)).then(function () {
        blacklistInput.value = "";
      }).catch(function () {
        renderBlacklist();
        window.alert("ما انضافت الكلمة — تأكد أنك داخل بحساب Google حق الأدمن");
      });
    }
    blacklistAddBtn.addEventListener("click", addBlacklistWord);
    blacklistInput.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") { ev.preventDefault(); addBlacklistWord(); }
    });
    if (blacklistPreview) {
      try {
        var previewSettings = JSON.parse(
          localStorage.getItem("thanawi-vote-preview-settings") || "{}");
        if (Array.isArray(previewSettings.blockedWords)) {
          blacklistWords = previewSettings.blockedWords.slice();
          if (typeof ThanawiDB !== "undefined" && ThanawiDB.mergeDefaultBlockedWords &&
              !(previewSettings.blockedWordsVersion >= ThanawiDB.blockedWordsVersion)) {
            blacklistWords = ThanawiDB.mergeDefaultBlockedWords(blacklistWords);
          }
        }
      } catch (e) {}
    } else if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
      ThanawiDB.subscribeBlockedWords(function (words) {
        blacklistWords = words.slice(); renderBlacklist();
      }, function () {});
    }
    if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
      ThanawiDB.onAuth(function (user) {
        blacklistGoogleAdmin = ThanawiDB.isAdminUser(user); renderBlacklist();
      });
      ThanawiDB.init().then(function () {
        blacklistGoogleAdmin = ThanawiDB.isAdminUser(ThanawiDB.currentUser());
        renderBlacklist();
      }).catch(function () {});
    }
    renderBlacklist();
    voteBlacklistBox.appendChild(voteBlacklistHost);
    panel.appendChild(voteBlacklistBox);

    // ---------- إضافة بثوث ساعة ذهبية يدويًا ----------
    var GOLDEN_PRESETS = ["#c99700", "#1bb26a", "#2277cc", "#ff5400", "#8e44ad", "#c0392b", "#0f766e", "#111111"];
    var goldenBox = el("details", "admin-group");
    goldenBox.open = true;
    goldenBox.appendChild(el("summary", null, "⏰ إضافة بث ساعة ذهبية"));
    function gInput(type, placeholder) {
      var i = document.createElement("input");
      i.type = type; i.className = "admin-input"; i.placeholder = placeholder || "";
      return i;
    }
    var gCode = gInput("text", "مثال: انج101");
    var gTeacher = gInput("text", "اسم المعلم");
    var gDate = gInput("date");
    var gTime = gInput("text", "مثال: 8:00 صباحًا أو 12:00–1:00 ظهرًا");
    var gUrl = gInput("url", "https://teams.microsoft.com/…"); gUrl.dir = "ltr";
    var gColor = gInput("color"); gColor.value = GOLDEN_PRESETS[0]; gColor.className = "admin-input admin-color-input";
    goldenBox.appendChild(fieldRow("المادة / الرمز", gCode));
    goldenBox.appendChild(fieldRow("المعلم", gTeacher));
    goldenBox.appendChild(fieldRow("التاريخ", gDate));
    goldenBox.appendChild(fieldRow("الوقت", gTime));
    goldenBox.appendChild(fieldRow("رابط الانضمام", gUrl));
    goldenBox.appendChild(fieldRow("لون البطاقة", gColor));
    var swatches = el("div", "admin-swatches");
    GOLDEN_PRESETS.forEach(function (c) {
      var b = el("button", "admin-swatch");
      b.type = "button"; b.style.background = c; b.title = c;
      b.setAttribute("aria-label", "لون " + c);
      b.addEventListener("click", function () { gColor.value = c; });
      swatches.appendChild(b);
    });
    goldenBox.appendChild(swatches);
    var gAdd = el("button", "admin-btn", "➕ إضافة البث");
    gAdd.type = "button";
    var gList = el("div", "admin-golden-list");
    function renderGoldenExtraList() {
      gList.innerHTML = "";
      if (!content.goldenExtra.length) {
        gList.appendChild(el("p", "admin-note", "لا بثوث مضافة يدويًا بعد."));
        return;
      }
      content.goldenExtra.forEach(function (g, idx) {
        var row = el("div", "admin-golden-row");
        row.style.borderInlineStart = "6px solid " + g.color;
        var info = el("span", "admin-golden-info",
          g.code + " · " + g.date + " · " + g.time + (g.teacher ? " · " + g.teacher : ""));
        var colorIn = document.createElement("input");
        colorIn.type = "color"; colorIn.value = g.color;
        colorIn.className = "admin-color-mini"; colorIn.title = "تعديل اللون";
        colorIn.addEventListener("input", function () {
          content.goldenExtra[idx].color = colorIn.value;
          row.style.borderInlineStart = "6px solid " + colorIn.value;
          save(); scheduleRerender();
        });
        var del = el("button", "admin-btn admin-btn-danger admin-btn-mini", "حذف");
        del.type = "button";
        del.addEventListener("click", function () {
          content.goldenExtra.splice(idx, 1);
          save(); scheduleRerender(); renderGoldenExtraList(); renderAdminStats();
          toast("انحذف البث ✓");
        });
        row.appendChild(info); row.appendChild(colorIn); row.appendChild(del);
        gList.appendChild(row);
      });
    }
    gAdd.addEventListener("click", function () {
      var item = {
        date: gDate.value, code: gCode.value.trim(), teacher: gTeacher.value.trim(),
        time: gTime.value.trim(), url: gUrl.value.trim(), color: gColor.value
      };
      if (!item.code || !item.date || !item.time) { toast("اكتب المادة والتاريخ والوقت أولًا"); return; }
      if (item.url && item.url.indexOf("https://") !== 0) { toast("رابط الانضمام لازم يبدأ بـ https://"); return; }
      content.goldenExtra.push(item);
      save(); scheduleRerender(); renderGoldenExtraList(); renderAdminStats();
      gCode.value = ""; gTeacher.value = ""; gTime.value = ""; gUrl.value = "";
      toast("انضاف البث ✓");
    });
    goldenBox.appendChild(gAdd);
    goldenBox.appendChild(gList);
    renderGoldenExtraList();
    panel.appendChild(goldenBox);

    var linksBox = el("details", "admin-group");
    linksBox.open = true;
    linksBox.appendChild(el("summary", null, "🔗 روابط الأزرار والبطاقات"));
    LINK_DEFS.forEach(function (def) {
      var input = document.createElement("input");
      input.type = def[0].indexOf("adminWhats") === 0 ? "tel" : "url"; input.dir = "ltr"; input.className = "admin-input";
      input.value = link(def[0]);
      input.addEventListener("input", function () {
        content.links[def[0]] = input.value.trim();
        save(); applyStatic();
      });
      linkInputs[def[0]] = input;
      linksBox.appendChild(fieldRow(def[1], input));
    });
    panel.appendChild(linksBox);

    // ---------- أرقام الأدمنز على واتساب: إضافة / حذف / تعديل الاسم والرقم ----------
    var waBox = el("details", "admin-group");
    waBox.open = true;
    waBox.appendChild(el("summary", null, "📱 أرقام الأدمنز على واتساب"));
    var waList = el("div", "admin-wa-edit-list");
    waBox.appendChild(waList);
    function renderWaEditList() {
      waList.innerHTML = "";
      var list = adminWhatsAppList();
      if (!list.length) waList.appendChild(el("p", "admin-note", "لا أرقام أدمنز بعد — أضف أول رقم تحت."));
      list.forEach(function (g) {
        var row = el("div", "admin-wa-edit-row");
        var nameIn = document.createElement("input");
        nameIn.type = "text"; nameIn.className = "admin-input"; nameIn.value = g.name;
        nameIn.placeholder = "اسم الأدمن"; nameIn.maxLength = 60;
        nameIn.setAttribute("aria-label", "اسم الأدمن");
        var numIn = document.createElement("input");
        numIn.type = "tel"; numIn.className = "admin-input"; numIn.value = g.number;
        numIn.placeholder = "+973 …"; numIn.dir = "ltr"; numIn.maxLength = 200;
        numIn.setAttribute("aria-label", "رقم واتساب الأدمن");
        function applyWa() {
          var items = ensureAdminWhatsApp();
          items.forEach(function (x) {
            if (x.id === g.id) { x.name = nameIn.value.trim() || "أدمن واتساب"; x.number = numIn.value.trim(); }
          });
          save();
        }
        nameIn.addEventListener("input", applyWa);
        numIn.addEventListener("input", applyWa);
        var del = el("button", "admin-btn admin-btn-danger admin-btn-mini", "حذف الرقم");
        del.type = "button";
        del.addEventListener("click", function () {
          if (!window.confirm("حذف رقم " + (g.name || "الأدمن") + " " + g.number + " من صفحة الشكاوى؟")) return;
          content.adminWhatsApp = ensureAdminWhatsApp().filter(function (x) { return x.id !== g.id; });
          save(); renderWaEditList();
          toast("انحذف الرقم ✓");
        });
        row.appendChild(nameIn); row.appendChild(numIn); row.appendChild(del);
        waList.appendChild(row);
      });
    }
    var waNewName = document.createElement("input");
    waNewName.type = "text"; waNewName.className = "admin-input";
    waNewName.placeholder = "اسم الأدمن الجديد"; waNewName.maxLength = 60;
    var waNewNum = document.createElement("input");
    waNewNum.type = "tel"; waNewNum.className = "admin-input"; waNewNum.dir = "ltr";
    waNewNum.placeholder = "+973 …"; waNewNum.maxLength = 200;
    waBox.appendChild(fieldRow("اسم أدمن جديد", waNewName));
    waBox.appendChild(fieldRow("رقم واتساب الجديد", waNewNum));
    var waAdd = el("button", "admin-btn", "➕ إضافة رقم أدمن");
    waAdd.type = "button";
    waAdd.addEventListener("click", function () {
      var number = waNewNum.value.trim();
      if (!number) { toast("اكتب رقم الواتساب أولًا"); waNewNum.focus(); return; }
      ensureAdminWhatsApp().push({
        id: "wa" + Date.now().toString(36) + Math.floor(Math.random() * 9999),
        name: waNewName.value.trim() || "أدمن واتساب", number: number
      });
      waNewName.value = ""; waNewNum.value = "";
      save(); renderWaEditList();
      toast("انضاف رقم الأدمن ✓");
    });
    waBox.appendChild(waAdd);
    renderWaEditList();
    panel.appendChild(waBox);

    var labelsBox = el("details", "admin-group");
    labelsBox.appendChild(el("summary", null, "✏️ نصوص البطاقات والجداول"));
    LABEL_DEFS.forEach(function (def) {
      var input = document.createElement("input");
      input.type = "text"; input.className = "admin-input";
      input.value = label(def[0]);
      input.addEventListener("input", function () {
        content.labels[def[0]] = input.value;
        save(); scheduleRerender();
      });
      labelInputs[def[0]] = input;
      labelsBox.appendChild(fieldRow(def[1], input));
    });
    panel.appendChild(labelsBox);

    var passBox = el("details", "admin-group");
    passBox.appendChild(el("summary", null, "🔑 تغيير كلمة سر المشرف"));
    var passInput = document.createElement("input");
    passInput.type = "password"; passInput.className = "admin-input";
    passInput.placeholder = "كلمة السر الجديدة";
    passBox.appendChild(fieldRow("كلمة السر الجديدة (4 أحرف على الأقل)", passInput));
    var passBtn = el("button", "admin-btn", "حفظ كلمة السر");
    passBtn.type = "button";
    passBtn.addEventListener("click", function () {
      var v = passInput.value.trim();
      if (v.length < 4) { toast("كلمة السر قصيرة"); return; }
      hashPassword(v).then(function (h) {
        try { storage.setItem(PASS_KEY, h); } catch (e) {}
        passInput.value = "";
        toast("تغيّرت كلمة السر ✓");
      }).catch(function () { toast("ما قدرنا نحفظ كلمة السر"); });
    });
    passBox.appendChild(passBtn);
    panel.appendChild(passBox);

    // أدوات تعديل من مكانها في الصفحة
    var pageBox = el("details", "admin-group");
    pageBox.appendChild(el("summary", null, "🗓️ جدول الامتحانات والملفات والأقسام"));
    var pageActions = el("div", "admin-actions");
    [["📝 جدول الامتحانات", "exams"], ["📚 المواد وإضافة ملف", "subjects"],
     ["⠿ تحريك الأقسام", "top"]].forEach(function (pair) {
      var b = el("button", "admin-btn admin-btn-ghost", pair[0]);
      b.type = "button";
      b.addEventListener("click", function () { goToSection(pair[1]); });
      pageActions.appendChild(b);
    });
    pageBox.appendChild(pageActions);
    panel.appendChild(pageBox);

    // ترتيب ساحة العمل في أقسام واضحة، وقسم واحد مفتوح في كل مرة
    var categories = [
      ["admin-cat-content", "المحتوى", [labelsBox, linksBox, waBox]],
      ["admin-cat-exams", "الامتحانات والبثوث", [pageBox, goldenBox]],
      ["admin-cat-vote", "التقييم", [voteBox, voteCommentsBox, voteBlacklistBox]],
      ["admin-cat-students", "الطلاب والنشر", [dbBox, complaintsBox]],
      ["admin-cat-settings", "الإعدادات", [passBox, extraBox]]
    ];
    var adminToolLabels = {
      "admin-cat-content": ["نصوص البطاقات والجداول", "روابط الأزرار والبطاقات", "أرقام الأدمنز على واتساب"],
      "admin-cat-exams": ["جدول الامتحانات والملفات والأقسام", "إضافة بث ساعة ذهبية"],
      "admin-cat-vote": ["العبارات والنجوم", "التعليقات كاملة حسب المادة", "كلمات البلاك لست"],
      "admin-cat-students": ["قاعدة البيانات والتسليمات", "شكاوى الطلاب"],
      "admin-cat-settings": ["تغيير كلمة سر المشرف", "أدوات إضافية"]
    };
    categories.forEach(function (cat) {
      var wrap = el("section", "admin-cat admin-tabpanel");
      wrap.id = cat[0];
      wrap.setAttribute("aria-labelledby", "admin-tab-" + cat[0].replace("admin-cat-", ""));
      var sec = adminSections[cat[0]];
      cat[2].forEach(function (box, i) {
        box.open = false; box.hidden = true; wrap.appendChild(box);
        var label = (adminToolLabels[cat[0]] || [])[i] || cat[1];
        var item = el("button", "admin-nav-item", label);
        item.type = "button";
        var tool = { btn: item, box: box, label: label };
        item.addEventListener("click", function () {
          expandSection(cat[0], true);
          selectAdminTool(cat[0], tool);
          revealToolInPage(tool, true);
          panel.scrollTop = 0;
        });
        sec.tools.push(tool);
        sec.sub.appendChild(item);
      });
      tabContent.appendChild(wrap);
    });
    // طلب Sayed: «أدوات إضافية» هي اللي تظهر في البداية دائمًا،
    // حتى لو كان آخر خيار قبل تسكير اللوحة شي ثاني.
    showDefaultAdminTool = function () {
      navSearch.value = "";
      adminTabDefs.forEach(function (pair) {
        var sec = adminSections[pair[3]];
        if (!sec) return;
        sec.wrap.hidden = false;
        sec.tools.forEach(function (tool) { tool.btn.hidden = false; });
      });
      // إذا وصلنا هنا بانتقال أداة لصفحتها، تنفتح هي وقسمها في الصفحة
      var pending = null;
      try {
        pending = sessionStorage.getItem("thanawi-admin-pending-tool");
        if (pending) sessionStorage.removeItem("thanawi-admin-pending-tool");
      } catch (e) {}
      if (pending) {
        var pendingCat = null;
        adminTabDefs.forEach(function (pair) {
          var sec = adminSections[pair[3]];
          if (sec) sec.tools.forEach(function (tool) {
            if (tool.label === pending) pendingCat = pair[3];
          });
        });
        if (pendingCat) {
          activateAdminTab(pendingCat, false, pending);
          // نمهل رسم الصفحة لحظة ثم ننزل لقسم الأداة ونبرزه
          setTimeout(function () {
            var dest = toolPageTarget[pending];
            if (dest && dest[0] === currentPageFile()) flashPageSection(dest[1]);
          }, 350);
          return;
        }
      }
      activateAdminTab("admin-cat-settings", false, "أدوات إضافية");
    };
    showDefaultAdminTool();

    document.body.appendChild(panel);
  }

  function renderAdminStats() {
    var box = document.getElementById("admin-stats-box");
    if (!box) return;
    function draw(items) {
      box.innerHTML = "";
      box.appendChild(el("strong", null, "📊 إحصائيات المشرف"));
      var ul = el("ul");
      items.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      box.appendChild(ul);
    }
    var tail = "مواد: " + (typeof SUBJECT_CODES !== "undefined" ? SUBJECT_CODES.length : 0) +
      " · امتحانات: " + (typeof EXAMS !== "undefined" ? EXAMS.length : 0) +
      " · بثوث: " + ((typeof GOLDEN !== "undefined" ? GOLDEN.length : 0) + content.goldenExtra.length);
    if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured() || !ThanawiDB.adminStats) {
      draw(["الأرقام الحقيقية تطلع بعد ربط قاعدة البيانات", tail]);
      return;
    }
    draw(["أجلب الأرقام الحقيقية من قاعدة البيانات…", tail]);
    ThanawiDB.adminStats().then(function (s) {
      var pending = (s.pendingSubmissions === null || s.pendingUploads === null)
        ? "ملفات مسلّمة بانتظار المراجعة: تطلع بعد دخول المشرف بحساب Google"
        : "ملفات مسلّمة بانتظار المراجعة: " + (s.pendingSubmissions + s.pendingUploads);
      draw([
        "زوار الموقع: " + s.uniqueVisitors + " زائر · " + s.visits + " زيارة",
        "تقييمات الامتحانات: " + s.votes + " · التعليقات: " + s.comments,
        pending,
        tail
      ]);
    }).catch(function () {
      draw(["تعذّر جلب الأرقام الحقيقية من قاعدة البيانات", tail]);
    });
  }

  function togglePanel(open) {
    if (!panel) buildPanel();
    if (open) {
      if (showDefaultAdminTool) showDefaultAdminTool();
      renderAdminStats();
    }
    panelOpen = open;
    panel.classList.toggle("open", open);
    document.body.classList.toggle("admin-panel-open", open);
    if (fab) fab.hidden = open;
  }

  function showFab() {
    if (!fab) {
      fab = el("button", "admin-fab", "🛠️ المشرف");
      fab.type = "button";
      fab.addEventListener("click", function () { togglePanel(true); });
      document.body.appendChild(fab);
    }
    fab.hidden = panelOpen;
  }

  // ---------- التحرير المباشر ----------
  var EDITABLE_SEL = "[data-edit],[data-edit-label],[data-exam-field],[data-golden-field],[data-subject-name],[data-admin-wa-name],[data-admin-wa-number]";
  function markEditable() {
    document.querySelectorAll(EDITABLE_SEL).forEach(function (n) {
      n.contentEditable = editing ? "true" : "false";
      n.setAttribute("contenteditable", editing ? "true" : "false");
      n.spellcheck = false;
      n.classList.toggle("editable", editing);
    });
    document.querySelectorAll("[data-edit-placeholder]").forEach(function (n) {
      n.classList.toggle("editable-placeholder", editing);
      n.title = editing ? "اضغط لتعديل النص التوضيحي" : "";
    });
    if (editing) { wrapAutoTexts(); showDragBars(); }
    else { unwrapAutoTexts(); hideDragBars(); }
  }

  // ---------- تحريك الأقسام يدويًا بالسحب والإفلات ----------
  function sectionName(id) {
    for (var i = 0; i < SECTION_DEFS.length; i++) if (SECTION_DEFS[i][0] === id) return SECTION_DEFS[i][1];
    return id;
  }
  function showDragBars() {
    sectionEls().forEach(function (sec) {
      if (sec.querySelector(":scope > .admin-drag-bar")) return;
      var bar = el("div", "admin-drag-bar");
      var handle = el("span", "admin-drag-handle", "⠿ " + sectionName(sec.getAttribute("data-section")));
      handle.title = "اسحب القسم لمكانه الجديد";
      var up = el("button", "admin-drag-move", "↑");
      up.type = "button"; up.title = "قدّم القسم";
      var down = el("button", "admin-drag-move", "↓");
      down.type = "button"; down.title = "أخّر القسم";
      up.addEventListener("click", function () {
        var prev = sec.previousElementSibling;
        while (prev && !prev.hasAttribute("data-section")) prev = prev.previousElementSibling;
        if (prev) { sec.parentNode.insertBefore(sec, prev); saveSectionOrder(); }
      });
      down.addEventListener("click", function () {
        var next = sec.nextElementSibling;
        while (next && !next.hasAttribute("data-section")) next = next.nextElementSibling;
        if (next) { sec.parentNode.insertBefore(next, sec); saveSectionOrder(); }
      });
      bar.appendChild(handle); bar.appendChild(up); bar.appendChild(down);
      // في الأقسام المطوية لازم يبقى summary أول عنصر عشان يشتغل الطي
      var summary = sec.tagName === "DETAILS" ? sec.querySelector(":scope > summary") : null;
      if (summary) sec.insertBefore(bar, summary.nextSibling);
      else sec.insertBefore(bar, sec.firstChild);
      handle.addEventListener("pointerdown", function (ev) { startSectionDrag(ev, sec, handle); });
    });
  }
  function hideDragBars() {
    document.querySelectorAll(".admin-drag-bar").forEach(function (b) { b.remove(); });
  }
  function startSectionDrag(ev, sec, handle) {
    ev.preventDefault();
    var main = sec.parentNode;
    var startY = ev.clientY;
    var rect = sec.getBoundingClientRect();
    var placeholder = el("div", "admin-drag-placeholder");
    placeholder.style.height = rect.height + "px";
    main.insertBefore(placeholder, sec);
    sec.classList.add("admin-dragging");
    sec.style.width = rect.width + "px";
    sec.style.left = rect.left + "px";
    sec.style.top = rect.top + "px";
    try { handle.setPointerCapture(ev.pointerId); } catch (e) {}
    function onMove(moveEv) {
      var dy = moveEv.clientY - startY;
      sec.style.transform = "translateY(" + dy + "px)";
      var midY = rect.top + dy + rect.height / 2;
      var siblings = sectionEls().filter(function (n) { return n !== sec; });
      var placed = false;
      for (var i = 0; i < siblings.length; i++) {
        var r = siblings[i].getBoundingClientRect();
        if (midY < r.top + r.height / 2) {
          main.insertBefore(placeholder, siblings[i]);
          placed = true;
          break;
        }
      }
      if (!placed) main.appendChild(placeholder);
    }
    function onUp() {
      handle.removeEventListener("pointermove", onMove);
      handle.removeEventListener("pointerup", onUp);
      handle.removeEventListener("pointercancel", onUp);
      main.insertBefore(sec, placeholder);
      placeholder.remove();
      sec.classList.remove("admin-dragging");
      sec.style.width = ""; sec.style.left = ""; sec.style.top = ""; sec.style.transform = "";
      saveSectionOrder();
    }
    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", onUp);
    handle.addEventListener("pointercancel", onUp);
  }

  var domObserver = null, domTimer = null;
  function watchDom() {
    if (domObserver || typeof MutationObserver === "undefined") return;
    domObserver = new MutationObserver(function () {
      clearTimeout(domTimer);
      domTimer = setTimeout(function () {
        applyAutoTexts(document.body);
        if (editing) markEditable();
      }, 180);
    });
    domObserver.observe(document.body, { childList: true, subtree: true });
  }

  function setEditing(on) {
    if (on && !editSnapshot) editSnapshot = JSON.stringify(content);
    editing = on;
    document.body.classList.toggle("admin-editing", on);
    markEditable();
    notifyContentChanged();
    if (on) toast("اضغط أي كلمة لتعديلها، واسحب ⠿ لتحريك الأقسام");
  }

  function setExamEdit(idx, field, value) {
    if (String(idx).indexOf("x:") === 0) {
      var extra = content.examExtra.filter(function (g) { return g.id === String(idx).slice(2); })[0];
      if (extra) extra[field] = value;
      return;
    }
    if (!content.examEdits[idx]) content.examEdits[idx] = {};
    content.examEdits[idx][field] = value;
  }
  function examCurrentDate(idx) {
    if (String(idx).indexOf("x:") === 0) {
      var extra = content.examExtra.filter(function (g) { return g.id === String(idx).slice(2); })[0];
      return extra ? extra.date : "";
    }
    return (content.examEdits[idx] && content.examEdits[idx].date) ||
      (typeof EXAMS !== "undefined" && EXAMS[idx] ? EXAMS[idx][0] : "");
  }
  function examEditFromEl(t) {
    var field = t.getAttribute("data-exam-field");
    var idx = t.getAttribute("data-exam-index");
    var value = t.textContent.trim();
    if (field === "ext") {
      value = value.replace(/^\+/, "").trim();
      if (!value || value === label("noExtension")) value = "";
      else if (/^\d+$/.test(value)) value = value + " دقيقة";
    }
    if (field === "date") {
      var m = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (m) value = m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
      else if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return; // تاريخ غير مفهوم: لا تحفظ
    }
    // الحافلات واليوم والتاريخ تخص اليوم كله: تنطبق على كل امتحاناته (الأصلية والمضافة)
    if (field === "bus" || field === "day" || field === "date") {
      var origDate = examCurrentDate(idx);
      if (typeof EXAMS !== "undefined") EXAMS.forEach(function (e, i) {
        if (examCurrentDate(i) === origDate) setExamEdit(i, field, value);
      });
      content.examExtra.forEach(function (g) {
        if (g.date === origDate) g[field] = value;
      });
    } else {
      setExamEdit(idx, field, value);
    }
    save();
  }

  // إضافة / حذف / لون امتحان من الشاشة الرئيسية في وضع المشرف
  var EXAM_DAY_NAMES = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  function examDayName(iso) {
    var p = iso.split("-").map(Number);
    return EXAM_DAY_NAMES[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()] || "";
  }
  function addExamInteractive(btn) {
    var date = btn.getAttribute("data-date") || "";
    var start = btn.getAttribute("data-start") || "";
    if (!date) {
      date = window.prompt("تاريخ يوم الاختبار (يوم/شهر/سنة):", "");
      if (date == null) return;
      var m = date.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (m) date = m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast("التاريخ غير مفهوم"); return; }
    }
    var code = window.prompt("اسم المادة (مثال: انج101):", "");
    if (code == null || !code.trim()) return;
    if (!start) {
      start = window.prompt("وقت البداية (مثال: 7:30):", "7:30");
      if (start == null || !start.trim()) return;
    }
    var end = window.prompt("وقت النهاية (مثال: 9:30):", "");
    if (end == null) return;
    var ext = window.prompt("دقائق التمديد المضافة (اتركها فاضية إذا ما فيه):", "");
    if (ext == null) return;
    ext = ext.trim().replace(/^\+/, "");
    if (/^\d+$/.test(ext)) ext = ext + " دقيقة";
    var bus = btn.getAttribute("data-bus") || "";
    if (!bus) {
      bus = window.prompt("أوقات عودة الحافلات (مثال: 10:00 / 1:45):", "10:00 / 1:45") || "";
    }
    content.examExtra.push({
      id: "e" + Date.now().toString(36) + Math.floor(Math.random() * 9999),
      date: date, day: btn.getAttribute("data-day") || examDayName(date),
      code: code.trim(), start: start.trim(), end: end.trim(), ext: ext, bus: bus, color: ""
    });
    save(); scheduleRerender();
    toast("انضاف الاختبار ✓");
  }
  function deleteExamInteractive(btn) {
    var idx = btn.getAttribute("data-exam-delete");
    var code = btn.getAttribute("data-code") || "";
    var date = btn.getAttribute("data-date") || "";
    if (!window.confirm("حذف اختبار " + code + (date ? " يوم " + date : "") + " من الجدول؟")) return;
    if (String(idx).indexOf("x:") === 0) {
      content.examExtra = content.examExtra.filter(function (g) { return g.id !== String(idx).slice(2); });
    } else if (content.examDeleted.indexOf(Number(idx)) === -1) {
      content.examDeleted.push(Number(idx));
    }
    save(); scheduleRerender();
    toast("انحذف الاختبار ✓");
  }
  // إضافة / حذف ملف مادة (ملخصات/امتحانات) من بطاقة المادة في وضع المشرف
  function addSubjectFileInteractive(btn) {
    var code = btn.getAttribute("data-code") || "";
    var kind = btn.getAttribute("data-kind") || "";
    if (!code || (kind !== "summary" && kind !== "exam")) return;
    var title = window.prompt(kind === "summary" ? "اسم ملف الملخص الجديد:" : "اسم ملف الامتحان الجديد:", "");
    if (title == null || !title.trim()) return;
    var url = window.prompt("رابط الملف (يبدأ بـ https://):", "");
    if (url == null) return;
    url = url.trim();
    if (url.indexOf("https://") !== 0) { toast("الرابط لازم يبدأ بـ https://"); return; }
    content.subjectFilesExtra.push({
      id: "f" + Date.now().toString(36) + Math.floor(Math.random() * 9999),
      code: code, kind: kind, title: title.trim().slice(0, 200), url: url.slice(0, 1000)
    });
    save(); scheduleRerender();
    toast("انضاف الملف ✓");
  }
  function deleteSubjectFileInteractive(btn) {
    var id = btn.getAttribute("data-delete-file");
    var title = btn.getAttribute("data-title") || "";
    if (!window.confirm("حذف الملف «" + title + "» من المادة؟")) return;
    content.subjectFilesExtra = content.subjectFilesExtra.filter(function (g) { return g.id !== id; });
    save(); scheduleRerender();
    toast("انحذف الملف ✓");
  }
  document.addEventListener("change", function (ev) {
    if (!editing || !ev.target.classList || !ev.target.classList.contains("exam-color-input")) return;
    setExamEdit(ev.target.getAttribute("data-exam-color"), "color", ev.target.value);
    save(); scheduleRerender();
  });

  document.addEventListener("input", function (ev) {
    if (!editing) return;
    var t = ev.target;
    if (!t.getAttribute) return;
    var waNameId = t.getAttribute("data-admin-wa-name");
    var waNumId = t.getAttribute("data-admin-wa-number");
    if (waNameId || waNumId) {
      ensureAdminWhatsApp().forEach(function (x) {
        if (waNameId && x.id === waNameId) x.name = t.textContent.trim() || "أدمن واتساب";
        if (waNumId && x.id === waNumId) x.number = t.textContent.trim();
      });
      save();
      return;
    }
    var textKey = t.getAttribute("data-edit");
    var labelKey = t.getAttribute("data-edit-label");
    if (textKey) {
      content.texts[textKey] = t.textContent;
      if (voteTextInputs[textKey]) voteTextInputs[textKey].value = t.textContent;
      save();
    }
    if (labelKey) {
      content.labels[labelKey] = t.textContent;
      if (labelInputs[labelKey]) labelInputs[labelKey].value = t.textContent;
      save(); // إعادة الرسم عند الخروج من النص حتى ما يضيع المؤشر
    }
    if (t.getAttribute("data-exam-field")) examEditFromEl(t);
    var goldenField = t.getAttribute("data-golden-field");
    if (goldenField) {
      var gIdx = t.getAttribute("data-golden-index");
      if (!content.goldenEdits[gIdx]) content.goldenEdits[gIdx] = {};
      var gValue = t.textContent.trim();
      if (goldenField === "date") {
        var gm = gValue.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (gm) gValue = gm[3] + "-" + gm[2].padStart(2, "0") + "-" + gm[1].padStart(2, "0");
        else if (!/^\d{4}-\d{2}-\d{2}$/.test(gValue)) gValue = null;
      }
      if (gValue != null) content.goldenEdits[gIdx][goldenField] = gValue;
      save();
    }
    var subjectCode = t.getAttribute("data-subject-name");
    if (subjectCode) {
      var name = t.textContent.trim();
      if (name && name !== subjectCode) content.subjectNames[subjectCode] = name;
      else delete content.subjectNames[subjectCode];
      save();
    }
    var autoOriginal = t.getAttribute("data-auto-original");
    if (autoOriginal) {
      var autoValue = t.textContent.trim();
      if (autoValue && autoValue !== autoOriginal) content.autoTexts[autoOriginal] = autoValue;
      else delete content.autoTexts[autoOriginal];
      save();
    }
  });

  // عند الخروج من أي نص معدّل: إعادة رسم الجداول والأقسام بالتعديلات
  document.addEventListener("focusout", function (ev) {
    if (!editing || !ev.target.getAttribute) return;
    var t = ev.target;
    if (t.getAttribute("data-exam-field") || t.getAttribute("data-golden-field") ||
        t.getAttribute("data-subject-name") || t.getAttribute("data-edit-label") ||
        t.getAttribute("data-auto-original")) {
      scheduleRerender();
    }
  });

  // أثناء التحرير: لا تنقّل ولا أزرار، فقط تعديل النص
  // (إلا فتح بطاقة المادة بالضغط على الشريحة بعيدًا عن اسمها، وإغلاق البطاقة)
  document.addEventListener("click", function (ev) {
    if (!editing) return;
    if (panel && panel.contains(ev.target)) return;
    if (fab && fab.contains(ev.target)) return;
    if (ev.target.closest && ev.target.closest(".admin-drag-bar")) return;
    var waDel = ev.target.closest ? ev.target.closest("[data-admin-wa-delete]") : null;
    if (waDel) {
      ev.preventDefault();
      var waId = waDel.getAttribute("data-admin-wa-delete");
      var waItem = adminWhatsAppList().filter(function (x) { return x.id === waId; })[0];
      if (waItem && window.confirm("حذف رقم " + waItem.name + " " + waItem.number + " من صفحة الشكاوى؟")) {
        content.adminWhatsApp = ensureAdminWhatsApp().filter(function (x) { return x.id !== waId; });
        save(); toast("انحذف الرقم ✓");
      }
      return;
    }
    var waAddBtn = ev.target.closest ? ev.target.closest("[data-admin-wa-add]") : null;
    if (waAddBtn) {
      ev.preventDefault();
      var waName = window.prompt("اسم الأدمن:", "أدمن واتساب");
      if (waName == null) return;
      var waNumber = window.prompt("رقم واتساب بمفتاح الدولة (مثال: +973 3xxx xxxx):", "+973 ");
      if (waNumber == null || !waNumber.trim()) return;
      ensureAdminWhatsApp().push({
        id: "wa" + Date.now().toString(36) + Math.floor(Math.random() * 9999),
        name: waName.trim() || "أدمن واتساب", number: waNumber.trim()
      });
      save(); toast("انضاف رقم الأدمن ✓");
      return;
    }
    var delBtn = ev.target.closest ? ev.target.closest("[data-exam-delete]") : null;
    if (delBtn) { ev.preventDefault(); deleteExamInteractive(delBtn); return; }
    var addBtn = ev.target.closest ? ev.target.closest("[data-add-exam]") : null;
    if (addBtn) { ev.preventDefault(); addExamInteractive(addBtn); return; }
    var delFileBtn = ev.target.closest ? ev.target.closest("[data-delete-file]") : null;
    if (delFileBtn) { ev.preventDefault(); deleteSubjectFileInteractive(delFileBtn); return; }
    var addFileBtn = ev.target.closest ? ev.target.closest("[data-add-file]") : null;
    if (addFileBtn) { ev.preventDefault(); addSubjectFileInteractive(addFileBtn); return; }
    if (ev.target.closest && ev.target.closest(".exam-admin-tools")) return;
    var ph = ev.target.getAttribute && ev.target.getAttribute("data-edit-placeholder");
    if (ph) {
      ev.preventDefault();
      var current = content.texts[ph] != null ? content.texts[ph] : ev.target.getAttribute("placeholder") || "";
      var next = window.prompt("النص التوضيحي داخل الخانة:", current);
      if (next != null) {
        content.texts[ph] = next;
        ev.target.setAttribute("placeholder", next);
        save();
      }
      return;
    }
    var hit = ev.target.closest ? ev.target.closest("a,button,summary") : null;
    if (!hit || hit.id === "dialog-close") return;
    // عناوين الأقسام المطوية تنفتح وتنغلق بضغطة حتى في وضع الإشراف
    // (العنوان نفسه قابل للتحرير، فالطي اليدوي يضمن ما يتعطل)
    if (hit.tagName === "SUMMARY") {
      var fold = hit.parentElement;
      if (fold && fold.tagName === "DETAILS") {
        // يوم امتحان/بث مفتوح: الضغط على اليوم/التاريخ نفسه للتعديل، مو للتسكير
        if (fold.open && ev.target.closest &&
            ((fold.classList.contains("exam-day") && ev.target.closest("[data-exam-field]")) ||
             (fold.classList.contains("golden-day") && ev.target.closest("[data-golden-field]")))) return;
        ev.preventDefault();
        fold.open = !fold.open;
      }
      return;
    }
    if (hit.classList.contains("subject-card") &&
        !ev.target.closest("[data-subject-name],.auto-editable")) return;
    ev.preventDefault();
  }, true);

  document.addEventListener("keydown", function (ev) {
    if (editing && ev.key === "Enter" && ev.target.getAttribute &&
        (ev.target.getAttribute("data-edit") || ev.target.getAttribute("data-edit-label") ||
         ev.target.getAttribute("data-exam-field") || ev.target.getAttribute("data-golden-field") ||
         ev.target.getAttribute("data-subject-name") || ev.target.getAttribute("data-auto-original") ||
         ev.target.getAttribute("data-admin-wa-name") || ev.target.getAttribute("data-admin-wa-number"))) {
      ev.preventDefault();
      ev.target.blur();
    }
  });

  // ---------- الدخول والخروج ----------
  function b64(bytes) {
    var bin = ""; bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  function unb64(str) {
    var bin = atob(str), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function hashPassword(pw, saltBytes, iterations) {
    var salt = saltBytes || crypto.getRandomValues(new Uint8Array(16));
    var iter = iterations || 150000;
    return crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"])
      .then(function (key) {
        return crypto.subtle.deriveBits(
          { name: "PBKDF2", hash: "SHA-256", salt: salt, iterations: iter }, key, 256);
      })
      .then(function (bits) {
        return "pbkdf2$" + iter + "$" + b64(salt) + "$" + b64(new Uint8Array(bits));
      });
  }
  function storedPasswordHash() {
    try {
      var v = storage && storage.getItem(PASS_KEY);
      return v && v.indexOf("pbkdf2$") === 0 ? v : null;
    } catch (e) { return null; }
  }
  // ترحيل صامت: كلمة محفوظة نصيًا من قبل تتحول لبصمة فورًا، ونفس الكلمة تبقى شغالة.
  function migrateStoredPassword() {
    try {
      var v = storage && storage.getItem(PASS_KEY);
      if (v && v.indexOf("pbkdf2$") !== 0 && window.crypto && crypto.subtle) {
        hashPassword(v).then(function (h) {
          try { storage.setItem(PASS_KEY, h); } catch (e) {}
        }).catch(function () {});
      }
    } catch (e) {}
  }
  migrateStoredPassword();
  function verifyPassword(pw) {
    var target = storedPasswordHash() || DEFAULT_PASSWORD_HASH;
    var parts = target.split("$");
    if (parts.length !== 4) return Promise.resolve(false);
    return hashPassword(pw, unb64(parts[2]), parseInt(parts[1], 10))
      .then(function (h) {
        var a = h.split("$")[3], b = parts[3], diff = a.length ^ b.length;
        for (var i = 0; i < Math.min(a.length, b.length); i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return diff === 0;
      })
      .catch(function () { return false; });
  }
  var LOCK_KEY = "mlakhasat-admin-lock";
  function lockRemainingMs() {
    try {
      var v = JSON.parse(localStorage.getItem(LOCK_KEY) || "null");
      if (v && v.until > Date.now()) return v.until - Date.now();
    } catch (e) {}
    return 0;
  }
  function noteFailedAttempt() {
    try {
      var v = JSON.parse(localStorage.getItem(LOCK_KEY) || "null") || { fails: 0, until: 0 };
      v.fails = (v.fails || 0) + 1;
      if (v.fails >= 5) { v.until = Date.now() + 60000; v.fails = 0; }
      localStorage.setItem(LOCK_KEY, JSON.stringify(v));
    } catch (e) {}
  }
  function clearFailedAttempts() {
    try { localStorage.removeItem(LOCK_KEY); } catch (e) {}
  }

  function isLoggedIn() {
    try { return sessionStorage.getItem(SESSION_KEY) === "1"; } catch (e) { return false; }
  }

  function enterAdmin() {
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch (e) {}
    showFab();
    togglePanel(true);
    setEditing(true);
  }

  function exitAdmin() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    setEditing(false);
    togglePanel(false);
    if (fab) fab.hidden = true;
    if (window.history && location.search.indexOf("admin") !== -1) {
      history.replaceState(null, "", location.pathname + location.hash);
    }
  }

  function askPassword() {
    // كلمة السر ما تطلع أول ما يدخل الموقع: تنطلب بس بضغط اللوقو 5 مرات
    // (أو مطوّلًا) أو رابط ?admin، وما تتكرر نافذتها فوق بعضها
    if (document.querySelector(".admin-login-backdrop")) return;
    if (isLoggedIn()) { enterAdmin(); return; }
    var backdrop = el("div", "admin-login-backdrop");
    var box = el("div", "admin-login");
    box.appendChild(el("h3", null, "🔐 دخول المشرف"));
    var input = document.createElement("input");
    input.type = "password"; input.className = "admin-input";
    input.placeholder = "كلمة السر"; input.autocomplete = "current-password";
    var err = el("p", "admin-error", "");
    var row = el("div", "admin-actions");
    var ok = el("button", "admin-btn", "دخول"); ok.type = "button";
    var cancel = el("button", "admin-btn admin-btn-ghost", "إلغاء"); cancel.type = "button";
    function submit() {
      var wait = lockRemainingMs();
      if (wait > 0) {
        err.textContent = "محاولات واجد غلط، انتظر " + Math.ceil(wait / 1000) + " ثانية وحاول مرة ثانية";
        return;
      }
      ok.disabled = true;
      verifyPassword(input.value).then(function (good) {
        ok.disabled = false;
        if (good) { clearFailedAttempts(); backdrop.remove(); enterAdmin(); }
        else {
          noteFailedAttempt();
          err.textContent = lockRemainingMs() > 0
            ? "محاولات واجد غلط، انتظر دقيقة وحاول مرة ثانية"
            : "كلمة السر غير صحيحة";
          input.select();
        }
      });
    }
    ok.addEventListener("click", submit);
    cancel.addEventListener("click", function () { backdrop.remove(); });
    input.addEventListener("keydown", function (ev) { if (ev.key === "Enter") submit(); });
    backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) backdrop.remove(); });
    row.appendChild(ok); row.appendChild(cancel);
    box.appendChild(input); box.appendChild(err); box.appendChild(row);
    backdrop.appendChild(box);
    document.body.appendChild(backdrop);
    input.focus();
  }

  // ---------- تصدير / استيراد / استعادة ----------
  function exportJSON() {
    var blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mlakhasat-content.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function importJSON(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = null;
      try { parsed = validateImport(JSON.parse(String(reader.result))); } catch (e) {}
      if (!parsed) { toast("ملف غير صالح"); return; }
      content = parsed;
      try { storage.setItem(CONTENT_KEY, JSON.stringify(content)); } catch (e) {}
      location.reload();
    };
    reader.readAsText(file);
  }

  function resetAll() {
    if (!window.confirm("استعادة كل النصوص والروابط وجدول الامتحانات وترتيب الأقسام الافتراضي وحذف البثوث المضافة يدويًا؟ كلمة السر لن تتغير.")) return;
    try { storage.removeItem(CONTENT_KEY); } catch (e) {}
    location.reload();
  }

  // ---------- مداخل مخفية ----------
  function initTriggers() {
    var logo = document.querySelector(".logo");
    if (logo) {
      var clicks = 0, clickTimer = null, pressTimer = null, longPressed = false;
      logo.addEventListener("click", function (ev) {
        ev.preventDefault();
        if (longPressed) { longPressed = false; return; }
        clicks++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(function () { clicks = 0; }, 2000);
        if (clicks >= 5) { clicks = 0; ev.preventDefault(); askPassword(); }
      });
      logo.addEventListener("pointerdown", function () {
        pressTimer = setTimeout(function () { longPressed = true; askPassword(); }, 1200);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (type) {
        logo.addEventListener(type, function () { clearTimeout(pressTimer); });
      });
    }
    if (/[?&]admin\b/.test(location.search)) askPassword();
    else if (isLoggedIn()) { showFab(); }
  }

  window.addEventListener("thanawi-visitor-stats", function () {
    if (typeof panelOpen !== "undefined" && panelOpen) renderAdminStats();
  });
  applyStatic();
  initTriggers();
  // حساب الأدمن الموثّق (بريد Sayed) يدخل وضع المشرف دون كلمة سر منفصلة:
  // تظهر له أيقونة المشرف بس، وما تنفتح اللوحة ولا يبدأ التحرير إلا بضغطه.
  if (typeof ThanawiDB !== "undefined" && ThanawiDB.onAuth) {
    ThanawiDB.onAuth(function (user) {
      if (ThanawiDB.isAdminUser(user)) {
        try { sessionStorage.setItem(SESSION_KEY, "1"); } catch (e) {}
        showFab();
      }
    });
    ThanawiDB.init().catch(function () {});
  }
  document.addEventListener("thanawi-admin-signout", function () { exitAdmin(); });
  watchDom();
  if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured()) {
    ThanawiDB.loadContent().then(function (remote) {
      if (!remote) return;
      var clean = sanitize(remote);
      // تعديلات هذا الجهاز المحلية (غير المنشورة) تبقى فوق المنشورة للمشرف
      ["texts", "links", "labels"].forEach(function (section) {
        Object.keys(content[section]).forEach(function (k) { clean[section][k] = content[section][k]; });
      });
      if (content.goldenExtra.length) clean.goldenExtra = content.goldenExtra;
      ["examEdits", "goldenEdits", "subjectNames", "autoTexts"].forEach(function (section) {
        Object.keys(content[section]).forEach(function (k) { clean[section][k] = content[section][k]; });
      });
      if (content.sectionOrder.length) clean.sectionOrder = content.sectionOrder;
      if (content.examExtra.length) clean.examExtra = content.examExtra;
      if (content.examDeleted.length) clean.examDeleted = content.examDeleted;
      if (content.subjectFilesExtra.length) clean.subjectFilesExtra = content.subjectFilesExtra;
      if (Array.isArray(content.adminWhatsApp)) clean.adminWhatsApp = content.adminWhatsApp;
      content = clean;
      applyStatic();
      notifyContentChanged();
      if (api.onLabelsChanged) api.onLabelsChanged();
      if (editing) markEditable();
    }).catch(function () { /* تعذّر الاتصال: يبقى المحلي */ });
  }
})();
