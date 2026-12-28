// قسم الشكاوى والمساعدة: رد تلقائي فوري من الأسئلة الشائعة بمطابقة كلمات
// (رد آلي بقواعد، مو ذكاء اصطناعي حي)، وزر يرسل الشكوى للأدمن عبر
// Firestore ويشوف الطالب رد الأدمن هنا بهوية جهازه المجهولة.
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
    ["شكواي تطلع", "يشوفون شكواي", "خصوصية الشكوى", "شكواي خاصة"]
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
      answer: "إذا مادتك ما فيها ملخص متاح للحين، فالملخص مو موجود عندنا بعد لهذه المادة. تقدر تضيف ملف من بطاقة المادة بزر «إضافة ملف» وبيظهر بعد موافقة الأدمن، أو اختر «أبي أدمن يرد عليّ» واذكر اسم المادة عشان الأدمن يدور لك ملخصها أو يضيفه."
    },
    {
      test: /(رابط|ملف).{0,25}(ما يشتغل|ما يفتح|خربان|معطل|لا يعمل)/,
      answer: "إذا رابط ملف ما يشتغل، اذكر اسم المادة واسم الملف بالضبط. جرّب تحديث الصفحة أولًا، وإذا بقى خربان اختر «أبي أدمن يرد عليّ» عشان الأدمن يصلح الرابط."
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

  function fmtTime(ts) {
    try {
      var d = ts && ts.toDate ? ts.toDate() : null;
      if (!d) return "";
      return d.toLocaleString("ar-BH", { day: "numeric", month: "numeric", hour: "numeric", minute: "2-digit" });
    } catch (e) { return ""; }
  }

  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", function () {
    var textEl = document.getElementById("complaint-text");
    var autoBtn = document.getElementById("complaint-auto");
    var adminBtn = document.getElementById("complaint-admin");
    var replyBox = document.getElementById("complaint-auto-reply");
    var msg = document.getElementById("complaint-msg");
    var mineBox = document.getElementById("complaints-mine");
    var choiceAuto = document.getElementById("complaint-choice-auto");
    var choiceAdmin = document.getElementById("complaint-choice-admin");
    var autoPanel = document.getElementById("complaint-auto-panel");
    var adminPanel = document.getElementById("complaint-admin-panel");
    if (!textEl || !autoBtn || !adminBtn) return;

    // فصل واضح من البداية: الرد التلقائي لا يظهر إلا إذا اختاره الطالب،
    // وطلب الأدمن يرسل مباشرة دون أي رد آلي قبله.
    var mode = "";
    function setMode(next) {
      mode = next;
      if (choiceAuto) choiceAuto.setAttribute("aria-pressed", mode === "auto" ? "true" : "false");
      if (choiceAdmin) choiceAdmin.setAttribute("aria-pressed", mode === "admin" ? "true" : "false");
      if (autoPanel) autoPanel.hidden = mode !== "auto";
      if (adminPanel) adminPanel.hidden = mode !== "admin";
      if (mode !== "auto") replyBox.hidden = true;
      msg.textContent = "";
    }
    if (choiceAuto) choiceAuto.addEventListener("click", function () { setMode("auto"); });
    if (choiceAdmin) choiceAdmin.addEventListener("click", function () { setMode("admin"); });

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

    autoBtn.addEventListener("click", function () {
      var text = textEl.value.trim();
      msg.textContent = "";
      if (!text) { msg.textContent = "اكتب شكواك أو سؤالك أول، بعدين اضغط الرد التلقائي."; textEl.focus(); return; }
      var hit = autoReply(text);
      if (hit) {
        showAuto(hit.a + " — وإذا ما حلّت مشكلتك، اختر «أبي أدمن يرد عليّ» من فوق وبيرد عليك الأدمن بنفسه.", true);
      } else {
        showAuto("ما لقيت جوابًا أكيدًا لسؤالك، وما أبي أجاوبك غلط. اختر «أبي أدمن يرد عليّ» من فوق وبيشوف شكواك الأدمن ويرد عليك هنا بنفسه.", false);
      }
    });

    adminBtn.addEventListener("click", function () {
      var text = textEl.value.trim();
      if (!text) { msg.textContent = "اكتب شكواك أول، بعدين أرسلها للأدمن."; textEl.focus(); return; }
      if (typeof ThanawiDB === "undefined" || !ThanawiDB.isConfigured() || !ThanawiDB.createComplaint) {
        msg.textContent = "إرسال الشكاوى للأدمن يحتاج قاعدة البيانات، وهي مو مربوطة الحين.";
        return;
      }
      adminBtn.disabled = true;
      msg.textContent = "جارٍ إرسال شكواك للأدمن…";
      ThanawiDB.createComplaint(text).then(function () {
        msg.textContent = "وصلت شكواك للأدمن ✅ بيرد عليك هنا في «شكاواي وردود الأدمن» تحت.";
        textEl.value = "";
        replyBox.hidden = true;
      }).catch(function () {
        msg.textContent = "ما وصلت الشكوى — جرّب مرة ثانية بعد شوي.";
      }).then(function () { adminBtn.disabled = false; });
    });

    function renderMine(list) {
      mineBox.innerHTML = "";
      if (!list.length) {
        mineBox.appendChild(el("p", "complaints-empty",
          "ما عندك شكاوى مرسلة للحين. إذا أرسلت شكوى للأدمن بتطلع هنا مع رده."));
        return;
      }
      list.forEach(function (c) {
        var card = el("div", "complaint-card");
        var head = el("div", "complaint-head");
        head.appendChild(el("span", "complaint-status complaint-status-" + (c.status || "pending"),
          c.status === "answered" ? "رد الأدمن ✅" : c.status === "closed" ? "مغلقة 🔒" : "بانتظار رد الأدمن ⏳"));
        var when = fmtTime(c.createdAt);
        if (when) head.appendChild(el("span", "complaint-when", when));
        card.appendChild(head);
        card.appendChild(el("p", "complaint-text", c.message || ""));
        if (c.adminReply) {
          var r = el("div", "complaint-admin-reply");
          r.appendChild(el("b", null, "🙋 رد الأدمن: "));
          r.appendChild(document.createTextNode(c.adminReply));
          card.appendChild(r);
        }
        mineBox.appendChild(card);
      });
    }

    if (typeof ThanawiDB !== "undefined" && ThanawiDB.isConfigured() && ThanawiDB.subscribeMyComplaints) {
      ThanawiDB.subscribeMyComplaints(renderMine, function () {
        mineBox.innerHTML = "";
        mineBox.appendChild(el("p", "complaints-empty", "ما قدرنا نجلب شكاواك الحين — حدّث الصفحة بعد شوي."));
      });
    }
  });
  if (typeof module !== "undefined" && module.exports) module.exports = { autoReply: autoReply, norm: norm };
})();
