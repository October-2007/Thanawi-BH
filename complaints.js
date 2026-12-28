// قسم الشكاوى والمساعدة: رد تلقائي فوري من الأسئلة الشائعة بمطابقة كلمات
// (رد آلي بقواعد، مو ذكاء اصطناعي حي)، والتواصل مع الأدمنز على واتساب بس.
(function () {
  "use strict";

  // كلمات مفتاحية قوية لكل سؤال شائع (بنفس ترتيب الأسئلة في الصفحة).
  // تجنّبنا الكلمات العامة مثل «مادة/ملف/وقت» حتى لا يجاوب الرد غلط.
  var FAQ_KEYS = [
    ["وين القى ملخص", "وين ألقى ملخص", "ملخصات مادتي", "ملخصات المادة", "وين الملخصات"],
    ["امتحاني متى", "وقت امتحاني", "أوقات الحافلات", "اوقات الحافلات", "عودة الحافلات", "جدول الامتحانات", "متى الامتحان"],
    ["تقييم الامتحان", "ما يطلع التقييم", "النجوم", "التصويت"],
    ["اضيف ملف", "أضيف ملف", "إضافة ملف", "اضافة ملف", "ارفع ملف", "أرفع ملف", "موافقة الأدمن على الملف"],
    ["حاسبة المعدل", "معدلي الفصلي", "المعدل التراكمي", "احسب معدلي", "أحسب معدلي"],
    ["قروبات الواتساب", "قروب الواتساب", "قناة الواتساب", "قناة ملخصات", "رابط القروب", "رابط القناة"],
    ["رابط ما يشتغل", "رابط ما يفتح", "الرابط خربان", "ملف ما يفتح", "رابط الملف ما"],
    ["اتواصل مع الأدمن", "أتواصل مع الأدمن", "رقم الأدمن", "أرقام الأدمنز", "واتساب الأدمن"]
  ];

  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[ً-ٰٟ]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/\s+/g, " ").trim();
  }

  function faqItems() {
    var items = [];
    if (typeof document === "undefined") return items;
    document.querySelectorAll("#faq-list .faq-item").forEach(function (d) {
      var q = d.querySelector("summary"), a = d.querySelector("p");
      if (q && a) items.push({ q: q.textContent.trim(), a: a.textContent.trim() });
    });
    return items;
  }

  // نوايا محددة تُجاب بجوابها الخاص قبل مطابقة الأسئلة الشائعة
  var INTENTS = [
    {
      // مادة بلا ملخص متاح (شكوى Sayed المصوّرة)
      test: /(ما فيها|مافيها|ما فيه|مافيه|لا يوجد|مو موجود|مش موجود|غير متاح|ناقص|ناقصه).{0,30}(ملخص|ملخصات)|(ملخص|ملخصات).{0,30}(ناقص|ناقصه|غير متاح|مو موجود|مش موجود|ما فيه|مافيه)/,
      answer: "إذا مادتك ما فيها ملخص متاح للحين، فالملخص مو موجود عندنا بعد لهذه المادة. تقدر تضيف ملف من بطاقة المادة بزر «إضافة ملف» وبيظهر بعد موافقة الأدمن، أو تواصل مع الأدمنز على واتساب تحت واذكر اسم المادة عشان يدورون لك ملخصها أو يضيفونه."
    },
    {
      test: /(رابط|ملف).{0,25}(ما يشتغل|ما يفتح|خربان|معطل|لا يعمل)/,
      answer: "إذا رابط ملف ما يشتغل، اذكر اسم المادة واسم الملف بالضبط. جرّب تحديث الصفحة أولًا، وإذا بقى خربان تواصل مع الأدمنز على واتساب تحت عشان يصلحون الرابط."
    }
  ];

  function autoReply(text) {
    var t = norm(text);
    for (var j = 0; j < INTENTS.length; j++) {
      if (INTENTS[j].test.test(t)) return { a: INTENTS[j].answer, intent: true };
    }
    var scores = FAQ_KEYS.map(function (keys) {
      var score = 0;
      keys.forEach(function (k) { if (t.indexOf(norm(k)) !== -1) score += norm(k).length; });
      return score;
    });
    var ranked = scores.map(function (score, i) { return { score: score, i: i }; })
      .sort(function (a, b) { return b.score - a.score; });
    var items = faqItems();
    // ثقة ضعيفة أو تعادل قريب: لا جواب غلط، نعرض الأدمن بدلًا منه
    if (!ranked[0] || ranked[0].score < 8) return null;
    if (ranked[1] && ranked[1].score > 0 && ranked[0].score - ranked[1].score < 4) return null;
    return items[ranked[0].i] || null;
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

    // أرقام الأدمنز على واتساب: الاسم يُعدّل مباشرة من الشاشة، والرقم/الرابط
    // من لوحة المشرف (روابط adminWhats1..3). بلا أرقام تبقى عبارة «بيضيفها الأدمن».
    function whatsappHref(raw) {
      var v = String(raw || "").trim();
      if (!v) return "";
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(v)) return v;
      var digits = v.replace(/[^0-9]/g, "");
      if (digits.length >= 8 && digits.length <= 15) return "https://wa.me/" + digits;
      return "";
    }
    (function renderAdminWhatsApp() {
      var any = false;
      document.querySelectorAll("[data-admin-whatsapp]").forEach(function (a) {
        var raw = (typeof SiteAdmin !== "undefined" && SiteAdmin.link)
          ? SiteAdmin.link(a.getAttribute("data-admin-whatsapp")) : "";
        var href = whatsappHref(raw);
        if (href) { a.setAttribute("href", href); a.hidden = false; any = true; }
        else { a.hidden = true; }
      });
      var empty = document.getElementById("admin-whatsapp-empty");
      if (empty) empty.hidden = any;
      if (typeof module !== "undefined" && module.exports) module.exports = { autoReply: autoReply, norm: norm };
})();

    function showAuto(htmlText, isAnswer) {
      replyBox.hidden = false;
      replyBox.innerHTML = "";
      replyBox.appendChild(el("b", null, isAnswer ? "🤖 الرد التلقائي: " : "🤖 "));
      replyBox.appendChild(document.createTextNode(htmlText));
    }

    // الرد يطلع فورًا أثناء الكتابة بعد توقف قصير، دون خيارات ودون ضغط زر.
    var autoTimer = null;
    function liveAutoReply() {
      var text = textEl.value.trim();
      if (text.length < 4) { replyBox.hidden = true; return; }
      var hit = autoReply(text);
      if (hit) {
        showAuto(hit.a + " — وإذا ما حلّت مشكلتك، تواصل مع الأدمنز على واتساب تحت.", true);
      } else {
        showAuto("ما لقيت جوابًا أكيدًا لسؤالك، وما أبي أجاوبك غلط. تواصل مع الأدمنز على واتساب تحت واذكر مشكلتك.", false);
      }
    }
    textEl.addEventListener("input", function () {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(liveAutoReply, 500);
    });

  });
  if (typeof module !== "undefined" && module.exports) module.exports = { autoReply: autoReply, norm: norm };
})();
